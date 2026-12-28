package feature_test

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"app/database/factories"
	"app/tests"
	"go.laravel.com/aitest"
)

func TestBusinessSearchAndAnalysis(t *testing.T) {
	var query string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			t.Error("expected POST")
		}
		if err := r.ParseForm(); err != nil {
			t.Error(err)
		}
		query = r.Form.Get("data")
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprint(w, `{"elements":[{"type":"node","id":42,"tags":{"name":"Kafe Contoh","phone":"081234","addr:city":"Kota Contoh"}}]}`)
	}))
	defer server.Close()
	t.Setenv("OSM_OVERPASS_URL", server.URL)
	t.Setenv("COMMANDCODE_API_KEY", "test-placeholder")
	client := tests.New(t)
	fake := aitest.New(client).PreventStrayPrompts().Respond(aitest.Text("ANALISIS:\nPerlu verifikasi.\nDRAF:\nHalo."))
	user := client.Create(factories.User)
	input := map[string]any{"location": "Kota Contoh", "category": "cafe"}
	client.PostJSON("/tio-admin/find-businesses/search", input).AssertUnauthorized()
	admin := client.ActingAs(&user)
	admin.PostJSON("/tio-admin/find-businesses/search", input).AssertOK().AssertJSONCount("businesses", 1).AssertJSONPath("businesses.0.name", "Kafe Contoh").AssertJSONPath("businesses.0.website", "")
	if !strings.Contains(query, `"amenity"="cafe"`) || !strings.Contains(query, `Kota Contoh`) {
		t.Fatalf("unexpected query: %s", query)
	}
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]any{"location": "Kota Contoh", "category": "unknown"}).AssertStatus(http.StatusUnprocessableEntity)
	admin.PostJSON("/tio-admin/find-businesses/analyze", map[string]any{"name": "Kafe Contoh", "category": "cafe", "location": "Kota Contoh", "address": "", "contact": "", "website": "", "osm_url": "https://www.openstreetmap.org/node/42"}).AssertOK().AssertJSONPath("analysis", "Perlu verifikasi.").AssertJSONPath("draft", "Halo.")
	fake.AssertPromptedCount(1)
}

func TestBusinessSearchUnavailable(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { http.Error(w, "unavailable", http.StatusGatewayTimeout) }))
	defer server.Close()
	t.Setenv("OSM_OVERPASS_URL", server.URL)
	t.Setenv("COMMANDCODE_API_KEY", "")
	client := tests.New(t)
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	admin.PostJSON("/tio-admin/find-businesses/search", map[string]any{"location": "Kota Contoh", "category": "cafe"}).AssertStatus(http.StatusBadGateway)
	admin.PostJSON("/tio-admin/find-businesses/analyze", map[string]any{"name": "Kafe", "category": "cafe", "location": "Kota Contoh"}).AssertServiceUnavailable()
}
