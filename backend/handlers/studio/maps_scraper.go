package studio

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"go.laravel.com/web"
)

var scraperSlots = make(chan struct{}, 1)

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
	ctx, cancel := context.WithTimeout(r, 90*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, binary, "-input", input, "-results", output, "-json", "-depth", "1", "-c", "1", "-lang", "id", "-exit-on-inactivity", "30s")
	cmd.Env = []string{"PATH=" + os.Getenv("PATH"), "HOME=" + os.Getenv("HOME"), "TMPDIR=" + os.TempDir(), "DISABLE_TELEMETRY=1"}
	if browserPath := os.Getenv("PLAYWRIGHT_BROWSERS_PATH"); browserPath != "" {
		cmd.Env = append(cmd.Env, "PLAYWRIGHT_BROWSERS_PATH="+browserPath)
	}
	if err := cmd.Run(); err != nil {
		log.Printf("Business search scraper failed: %v", err)
		return businessError(502, "Pencarian Google Maps gagal. Pastikan scraper dan browser terpasang, lalu coba lagi.")
	}
	data, err := os.ReadFile(output)
	if err != nil || len(data) > 5*1024*1024 {
		return businessError(502, "Hasil pencarian tidak dapat dibaca.")
	}
	type scraperPlace struct {
		Title    string `json:"title"`
		Address  string `json:"address"`
		Category string `json:"category"`
		PlaceID  string `json:"place_id"`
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
	places := make([]businessSearchPlace, 0, 10)
	for _, result := range results {
		if strings.TrimSpace(result.Title) == "" || strings.TrimSpace(result.PlaceID) == "" {
			continue
		}
		place := businessSearchPlace{ID: result.PlaceID, Address: result.Address}
		place.DisplayName.Text, place.TypeName.Text = result.Title, result.Category
		places = append(places, place)
		if len(places) == 10 {
			break
		}
	}
	return web.JSON(map[string]any{"businesses": places}).WithHeader("Cache-Control", "no-store")
}
