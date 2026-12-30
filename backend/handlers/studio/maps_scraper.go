package studio

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"go.laravel.com/web"
)

var scraperSlots = make(chan struct{}, 1)

type scraperLog struct {
	tail   string
	failed bool
}

func (l *scraperLog) Write(p []byte) (int, error) {
	text := l.tail + string(p)
	if strings.Contains(text, `"level":"error"`) || strings.Contains(text, `"status":"failed"`) {
		l.failed = true
	}
	if len(text) > 128 {
		text = text[len(text)-128:]
	}
	l.tail = text
	return len(p), nil
}

func searchMapsScraper(r *web.Request, form BusinessSearch, binary string) *web.Response {
	select {
	case scraperSlots <- struct{}{}:
		defer func() { <-scraperSlots }()
	default:
		return businessError(429, "Pencarian lain sedang berjalan. Coba lagi sebentar.")
	}
	dir, err := os.MkdirTemp("", "tiodev-map-search-*")
	if err != nil {
		return businessError(500, "Pencarian tidak dapat dimulai.")
	}
	defer os.RemoveAll(dir)
	query := strings.Join(strings.Fields(form.Query+" "+form.Location), " ")
	input, output := filepath.Join(dir, "query.txt"), filepath.Join(dir, "results.json")
	if err := os.WriteFile(input, []byte(query+"\n"), 0600); err != nil {
		return businessError(500, "Pencarian tidak dapat dimulai.")
	}
	// Leave time to return a response before the route deadline.
	timeout := 25 * time.Second
	args := []string{"-input", input, "-results", output, "-json", "-depth", "1", "-c", "3", "-browser-pool-size", "1", "-pages-per-browser", "3", "-lang", "id", "-exit-on-inactivity", "15s"}
	includeContacts := form.IncludeContacts == nil || *form.IncludeContacts
	if includeContacts {
		args = append(args, "-email")
		timeout = 45 * time.Second
	}
	ctx, cancel := context.WithTimeout(r, timeout)
	defer cancel()
	cmd := exec.CommandContext(ctx, binary, args...)
	cmd.WaitDelay = time.Second
	cmd.Env = []string{"PATH=" + os.Getenv("PATH"), "HOME=" + os.Getenv("HOME"), "TMPDIR=" + os.TempDir(), "DISABLE_TELEMETRY=1"}
	if browserPath := os.Getenv("PLAYWRIGHT_BROWSERS_PATH"); browserPath != "" {
		cmd.Env = append(cmd.Env, "PLAYWRIGHT_BROWSERS_PATH="+browserPath)
	}
	scraperOutput := &scraperLog{}
	cmd.Stdout, cmd.Stderr = scraperOutput, scraperOutput
	if err := cmd.Run(); err != nil {
		if ctx.Err() == context.DeadlineExceeded {
			message := "Pencarian melebihi batas waktu. Coba lagi atau buka Google Maps."
			if includeContacts {
				message = "Pencarian melebihi batas waktu. Coba nonaktifkan pencarian kontak tambahan."
			}
			return businessError(http.StatusGatewayTimeout, message)
		}
		log.Printf("Business search scraper failed: %v", err)
		return businessError(502, "Pencarian Google Maps gagal. Pastikan scraper dan browser terpasang, lalu coba lagi.")
	}
	data, err := os.ReadFile(output)
	if err != nil || len(data) > 5*1024*1024 {
		return businessError(502, "Hasil pencarian tidak dapat dibaca.")
	}
	type scraperPlace struct {
		Title       string   `json:"title"`
		Address     string   `json:"address"`
		Category    string   `json:"category"`
		PlaceID     string   `json:"place_id"`
		Phone       string   `json:"phone"`
		Website     string   `json:"web_site"`
		Emails      []string `json:"emails"`
		SocialLinks []string `json:"social_links"`
	}
	results := []scraperPlace{}
	decoder := json.NewDecoder(bytes.NewReader(data))
	for {
		var raw json.RawMessage
		err := decoder.Decode(&raw)
		if err == io.EOF {
			break
		}
		if err != nil {
			return businessError(502, "Hasil pencarian tidak dapat dibaca.")
		}
		if len(raw) > 0 && raw[0] == '[' {
			var batch []scraperPlace
			if json.Unmarshal(raw, &batch) != nil {
				return businessError(502, "Hasil pencarian tidak dapat dibaca.")
			}
			results = append(results, batch...)
		} else {
			var place scraperPlace
			if json.Unmarshal(raw, &place) != nil {
				return businessError(502, "Hasil pencarian tidak dapat dibaca.")
			}
			results = append(results, place)
		}
	}
	if len(results) == 0 && scraperOutput.failed {
		log.Print("Business search scraper reported a failed job; check browser installation and system dependencies")
		return businessError(502, "Pencarian Google Maps gagal. Periksa instalasi browser dan dependensi server.")
	}
	places := make([]businessSearchPlace, 0, 10)
	for _, result := range results {
		if strings.TrimSpace(result.Title) == "" || strings.TrimSpace(result.PlaceID) == "" {
			continue
		}
		place := businessSearchPlace{ID: result.PlaceID, Address: result.Address, Phone: result.Phone, Website: result.Website}
		place.DisplayName.Text, place.TypeName.Text = result.Title, result.Category
		if len(result.Emails) > 0 {
			place.Email = result.Emails[0]
		}
		for _, candidate := range append(result.SocialLinks, result.Website) {
			parsed, err := url.Parse(candidate)
			if err != nil || (parsed.Scheme != "http" && parsed.Scheme != "https") {
				continue
			}
			host := strings.TrimPrefix(strings.ToLower(parsed.Hostname()), "www.")
			if host == "instagram.com" && place.Instagram == "" {
				place.Instagram = candidate
			}
			if (host == "wa.me" || host == "api.whatsapp.com") && place.Whatsapp == "" {
				place.Whatsapp = candidate
			}
		}
		places = append(places, place)
		if len(places) == 10 {
			break
		}
	}
	return web.JSON(map[string]any{"businesses": places}).WithHeader("Cache-Control", "no-store")
}
