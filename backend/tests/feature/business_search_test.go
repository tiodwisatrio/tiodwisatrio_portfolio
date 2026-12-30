package feature_test

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"app/database/factories"
	"app/tests"
	"go.laravel.com/aitest"
	"go.laravel.com/httpclienttest"
)

const placesSearchURL = "https://places.googleapis.com/v1/places:searchText"
const overpassURL = "https://overpass.example.test/api/interpreter"

func TestBusinessSearch(t *testing.T) {
	t.Setenv("GOOGLE_MAPS_SCRAPER_PATH", "")
	t.Setenv("GOOGLE_MAPS_API_KEY", "test-placeholder")
	client := tests.New(t)
	places := httpclienttest.New(client).PreventStrayRequests().
		Respond(placesSearchURL, httpclienttest.Text(`{"places":[{"id":"example-place","displayName":{"text":"Bengkel Contoh"},"formattedAddress":"Dago, Bandung"}]}`))
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	input := map[string]any{"query": "bengkel motor listrik", "location": "Dago, Bandung"}

	client.PostJSON("/tio-admin/find-businesses/search", input).AssertUnauthorized()
	admin.Get("/tio-admin/find-businesses").AssertOK().AssertInertia("Admin/FindBusinesses").AssertProp("googlePlacesEnabled", true).AssertProp("websiteChecked", false)
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": " "}).AssertStatus(http.StatusUnprocessableEntity)
	admin.PostJSON("/tio-admin/find-businesses/search", input).
		AssertOK().
		AssertJSONCount("businesses", 1).
		AssertJSONPath("businesses.0.id", "example-place").
		AssertJSONPath("businesses.0.displayName.text", "Bengkel Contoh")
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "katering di Bogor"}).AssertOK()

	places.AssertSentCount(2)
	places.AssertSent(func(req *httpclienttest.Request) bool {
		return req.Method == http.MethodPost && req.URL == placesSearchURL &&
			req.HasHeader("X-Goog-Api-Key", "test-placeholder") &&
			req.Data()["textQuery"] == "bengkel motor listrik Dago, Bandung"
	})
	places.AssertSent(func(req *httpclienttest.Request) bool {
		return req.Data()["textQuery"] == "katering di Bogor"
	})
}

func TestBusinessSearchScraper(t *testing.T) {
	t.Setenv("GOOGLE_MAPS_API_KEY", "")
	path := filepath.Join(t.TempDir(), "scraper")
	script := `#!/bin/sh
include_contacts=false
while [ "$#" -gt 0 ]; do
 if [ "$1" = "-email" ]; then include_contacts=true; fi
 if [ "$1" = "-results" ]; then shift; output="$1"; fi
 shift
done
if [ "$include_contacts" = false ]; then
 printf '%s\n' '{"title":"Kafe Contoh","place_id":"place-1","phone":"08123456789"}' > "$output"
 exit 0
fi
printf '%s\n' '{"title":"Kafe Contoh","address":"Indramayu","category":"Kafe","place_id":"place-1","phone":"08123456789","web_site":"https://example.com","emails":["hi@example.com"],"social_links":["https://instagram.com/kafe"]}' > "$output"
`
	if err := os.WriteFile(path, []byte(script), 0700); err != nil {
		t.Fatal(err)
	}
	t.Setenv("GOOGLE_MAPS_SCRAPER_PATH", path)
	client := tests.New(t)
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	admin.Get("/tio-admin/find-businesses").AssertOK().AssertProp("googlePlacesEnabled", true).AssertProp("websiteChecked", true)
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "cafe", "location": "Indramayu"}).
		AssertOK().AssertJSONCount("businesses", 1).
		AssertJSONPath("businesses.0.displayName.text", "Kafe Contoh").
		AssertJSONPath("businesses.0.id", "place-1").
		AssertJSONPath("businesses.0.phone", "08123456789").
		AssertJSONPath("businesses.0.website", "https://example.com").
		AssertJSONPath("businesses.0.instagram", "https://instagram.com/kafe").
		AssertJSONPath("businesses.0.email", "hi@example.com")
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]any{"query": "cafe", "location": "Indramayu", "includeContacts": false}).
		AssertOK().AssertJSONCount("businesses", 1).
		AssertJSONPath("businesses.0.phone", "08123456789").
		AssertJSONMissingPath("businesses.0.email")
}

func TestBusinessSearchScraperReportsBrowserFailure(t *testing.T) {
	t.Setenv("GOOGLE_MAPS_API_KEY", "")
	path := filepath.Join(t.TempDir(), "scraper")
	script := `#!/bin/sh
while [ "$#" -gt 0 ]; do
 if [ "$1" = "-results" ]; then shift; output="$1"; fi
 shift
done
: > "$output"
printf '%s\n' '{"level":"error","status":"failed","message":"browser failed"}' >&2
exit 0
`
	if err := os.WriteFile(path, []byte(script), 0700); err != nil {
		t.Fatal(err)
	}
	t.Setenv("GOOGLE_MAPS_SCRAPER_PATH", path)
	client := tests.New(t)
	user := client.Create(factories.User)
	client.ActingAs(&user).PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "cafe", "location": "Yogyakarta"}).AssertStatus(http.StatusBadGateway)
}

func TestBusinessSearchFree(t *testing.T) {
	t.Setenv("GOOGLE_MAPS_SCRAPER_PATH", "")
	t.Setenv("GOOGLE_MAPS_API_KEY", "")
	t.Setenv("OSM_OVERPASS_URL", overpassURL)
	client := tests.New(t)
	overpass := httpclienttest.New(client).PreventStrayRequests().
		Respond(overpassURL, httpclienttest.Text(`{"elements":[{"id":42,"type":"node","tags":{"name":"Dapur Contoh","craft":"caterer","addr:street":"Jalan Contoh","phone":"08123456789","website":"https://example.com"}}]}`))
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)

	admin.Get("/tio-admin/find-businesses").AssertOK().AssertInertia("Admin/FindBusinesses").AssertProp("googlePlacesEnabled", false).AssertProp("websiteChecked", true)
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "katering"}).AssertStatus(http.StatusUnprocessableEntity)
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "katering", "location": "Kota Bandung"}).
		AssertOK().AssertJSONPath("businesses.0.displayName.text", "Dapur Contoh").
		AssertJSONPath("businesses.0.sourceUrl", "https://www.openstreetmap.org/node/42").
		AssertJSONPath("businesses.0.phone", "08123456789").
		AssertJSONPath("businesses.0.website", "https://example.com")
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "Studio Keramik", "location": "Kota Bandung"}).AssertOK()

	overpass.AssertSentCount(2)
	overpass.AssertSent(func(req *httpclienttest.Request) bool {
		query, _ := req.Data()["data"].(string)
		return req.Method == http.MethodPost && strings.Contains(query, "Kota Bandung") && strings.Contains(query, `["craft"="caterer"]`)
	})
	overpass.AssertSent(func(req *httpclienttest.Request) bool {
		query, _ := req.Data()["data"].(string)
		return strings.Contains(query, `["name"~"studio.*keramik",i]`)
	})
}

func TestBusinessAnalysis(t *testing.T) {
	t.Setenv("COMMANDCODE_API_KEY", "test-placeholder")
	client := tests.New(t)
	fake := aitest.New(client).PreventStrayPrompts().Respond(
		aitest.Text("```json\n"+`{"analysis":"Perlu verifikasi.","opportunity":"Katalog jasa","next_step":"Tanyakan alur penawaran.","draft":"Halo."}`+"\n```"),
		aitest.Text(`{"analysis":"Perlu verifikasi."}`),
	)
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	input := map[string]any{
		"name": "Bengkel Contoh", "business_type": "Bengkel motor listrik",
		"website_status": "unknown", "channel": "email", "context": "Butuh formulir penawaran.",
		"contact": "data-yang-tidak-dikirim",
	}

	client.PostJSON("/tio-admin/find-businesses/analyze", input).AssertUnauthorized()
	admin.PostJSON("/tio-admin/find-businesses/analyze", map[string]string{"channel": "email"}).AssertStatus(http.StatusUnprocessableEntity)
	admin.PostJSON("/tio-admin/find-businesses/analyze", input).AssertOK().
		AssertJSONPath("analysis", "Perlu verifikasi.").
		AssertJSONPath("opportunity", "Katalog jasa").
		AssertJSONPath("next_step", "Tanyakan alur penawaran.").
		AssertJSONPath("draft", "Halo.")
	admin.PostJSON("/tio-admin/find-businesses/analyze", input).AssertStatus(http.StatusBadGateway)

	fake.AssertPromptedCount(2)
	fake.AssertPromptedText("Butuh formulir penawaran.")
}

func TestBusinessProvidersUnavailable(t *testing.T) {
	t.Setenv("GOOGLE_MAPS_SCRAPER_PATH", "")
	t.Setenv("GOOGLE_MAPS_API_KEY", "")
	t.Setenv("COMMANDCODE_API_KEY", "")
	client := tests.New(t)
	places := httpclienttest.New(client).PreventStrayRequests().
		Respond(placesSearchURL, httpclienttest.Status(http.StatusServiceUnavailable))
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	query := map[string]string{"query": "bengkel motor listrik"}

	admin.PostJSON("/tio-admin/find-businesses/search", query).AssertStatus(http.StatusUnprocessableEntity)
	admin.PostJSON("/tio-admin/find-businesses/analyze", map[string]string{"name": "Bengkel Contoh"}).AssertServiceUnavailable()
	places.AssertNothingSent()

	t.Setenv("GOOGLE_MAPS_API_KEY", "test-placeholder")
	admin.PostJSON("/tio-admin/find-businesses/search", query).AssertStatus(http.StatusBadGateway)
	places.AssertSentCount(1)
}

func TestBusinessSearchScraperIntegration(t *testing.T) {
	path := os.Getenv("SCRAPER_INTEGRATION_PATH")
	if path == "" {
		t.Skip("set SCRAPER_INTEGRATION_PATH to test a locally installed scraper")
	}
	t.Setenv("GOOGLE_MAPS_API_KEY", "")
	t.Setenv("GOOGLE_MAPS_SCRAPER_PATH", path)
	client := tests.New(t)
	user := client.Create(factories.User)
	client.ActingAs(&user).PostJSON("/tio-admin/find-businesses/search", map[string]string{"query": "cafe", "location": "Indramayu"}).AssertOK()
}
