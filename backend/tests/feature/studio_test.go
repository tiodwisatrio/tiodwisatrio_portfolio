package feature_test

import (
	"net/url"
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"
	"go.laravel.com/webtest"
)

func TestStudioWorkflow(t *testing.T) {
	client := tests.New(t, laraveltest.FakeDisk("local"))
	client.Get("/tio-admin/clients").AssertRedirect("/tio-admin")
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	admin.Post("/tio-admin/clients", url.Values{"name": {"Klien Contoh"}}).AssertRedirect("/tio-admin/clients")
	admin.Get("/tio-admin/clients/create").AssertOK().AssertInertia("Admin/Studio").AssertProp("mode", "create")
	admin.Get("/tio-admin/clients/1/edit").AssertOK().AssertInertia("Admin/Studio").AssertProp("mode", "edit")
	admin.Get("/tio-admin/clients/999/edit").AssertNotFound()
	clients, err := model.Query[models.Client]().Get(client.Context())
	if err != nil || len(clients) != 1 {
		t.Fatalf("clients: %v %v", clients, err)
	}
	admin.Post("/tio-admin/projects", url.Values{"client_id": {"1"}, "name": {"Website"}, "status": {"berjalan"}, "price": {"1000000"}}).AssertRedirect("/tio-admin/projects")
	admin.Get("/tio-admin/projects/1").AssertOK().AssertInertia("Admin/ProjectDetail")
	admin.Post("/tio-admin/projects/1/tasks", url.Values{"title": {"Desain"}, "status": {"belum"}}).AssertRedirect("/tio-admin/projects/1")
	admin.Put("/tio-admin/projects/1/tasks/1", url.Values{"title": {"Desain"}, "status": {"selesai"}}).AssertRedirect("/tio-admin/projects/1")
	admin.Get("/tio-admin/projects/999").AssertNotFound()
	admin.Upload("/tio-admin/projects/1/documents", nil, webtest.FakeImage("file", "test.png", 10, 10)).AssertRedirect("/tio-admin/projects/1")
	admin.Get("/tio-admin/projects/1/documents/1").AssertOK()
	client.Get("/tio-admin/projects/1/documents/1").AssertRedirect("/tio-admin")
	admin.From("/tio-admin/projects/1").Upload("/tio-admin/projects/1/documents", nil, webtest.FakeFile("file", "bad.txt", 1)).AssertInvalid("file")
	admin.Post("/tio-admin/invoices", url.Values{"project_id": {"1"}, "number": {"INV-01"}, "amount": {"500000"}, "due_date": {"2026-12-29"}, "status": {"terkirim"}}).AssertRedirect("/tio-admin/invoices")
	admin.Get("/tio-admin/invoices/1").AssertOK().AssertInertia("Admin/Invoice")
	client.Get("/tio-admin/invoices/1").AssertRedirect("/tio-admin")
	admin.Put("/tio-admin/invoices/1", url.Values{"project_id": {"1"}, "number": {"INV-01"}, "amount": {"500000"}, "due_date": {"2026-12-29"}, "status": {"lunas"}}).AssertRedirect("/tio-admin/invoices")
	admin.Get("/tio-admin/invoices/1/edit").AssertOK().AssertProp("mode", "edit")
	admin.From("/tio-admin/invoices/create").Post("/tio-admin/invoices", url.Values{"project_id": {"1"}, "number": {"INV-01"}, "amount": {"100"}, "due_date": {"2026-12-29"}, "status": {"draft"}}).AssertInvalid("number")
	admin.Post("/tio-admin/services", url.Values{"client_id": {"1"}, "name": {"Domain"}, "kind": {"domain"}, "expiry_date": {"2027-01-01"}, "cost": {"100000"}, "status": {"aktif"}}).AssertRedirect("/tio-admin/services")
	admin.Post("/tio-admin/leads", url.Values{"name": {"Prospek"}, "status": {"baru"}, "follow_up_date": {"2026-12-29"}, "business_type": {"Kafe"}, "location": {"Yogyakarta"}, "opportunity": {"Belum punya website"}, "channel": {"whatsapp"}}).AssertRedirect("/tio-admin/leads")
	admin.Get("/tio-admin/find-businesses").AssertOK().AssertInertia("Admin/FindBusinesses")
	client.Get("/tio-admin/find-businesses").AssertRedirect("/tio-admin")
	admin.Post("/tio-admin/templates", url.Values{"name": {"Perkenalan"}, "body": {"Halo {nama}"}}).AssertRedirect("/tio-admin/templates")
	admin.Get("/tio-admin/templates").AssertOK().AssertInertia("Admin/Templates")
	admin.Post("/tio-admin/leads/1/activities", url.Values{"activity_date": {"2026-12-28"}, "channel": {"whatsapp"}, "result": {"merespons"}, "notes": {"Meminta info"}}).AssertRedirect("/tio-admin/leads/1")
	admin.Get("/tio-admin/leads/1").AssertOK().AssertInertia("Admin/LeadDetail")
	client.Get("/tio-admin/leads/1").AssertRedirect("/tio-admin")
	admin.From("/tio-admin/leads").Delete("/tio-admin/leads/1").AssertInvalid("delete")
	admin.Post("/tio-admin/leads", url.Values{"name": {"Prospek lain"}, "status": {"baru"}}).AssertRedirect("/tio-admin/leads")
	admin.Delete("/tio-admin/leads/2/activities/1").AssertNotFound()
	admin.From("/tio-admin/leads/1").Post("/tio-admin/leads/1/activities", url.Values{"activity_date": {"2026-02-30"}, "channel": {"email"}, "result": {"merespons"}}).AssertInvalid("activity_date")
	admin.Delete("/tio-admin/leads/1/activities/1").AssertRedirect("/tio-admin/leads/1")
	admin.Get("/tio-admin/services").AssertOK().AssertInertia("Admin/Management")
	admin.Get("/tio-admin/leads").AssertOK().AssertInertia("Admin/Management")
	admin.From("/tio-admin/services/create").Post("/tio-admin/services", url.Values{"client_id": {"1"}, "name": {"Server"}, "kind": {"hosting"}, "expiry_date": {"2026-02-30"}, "cost": {"0"}, "status": {"aktif"}}).AssertInvalid("expiry_date")
	admin.Post("/tio-admin/projects", url.Values{"client_id": {"1"}, "name": {"Lain"}, "status": {"berjalan"}, "price": {"100"}}).AssertRedirect("/tio-admin/projects")
	admin.Get("/tio-admin/projects/2/documents/1").AssertNotFound()
	admin.Delete("/tio-admin/projects/1/documents/1").AssertRedirect("/tio-admin/projects/1")
	admin.Get("/tio-admin/projects/1/documents/1").AssertNotFound()
	admin.Get("/tio-admin/projects/create").AssertOK().AssertProp("mode", "create")
	admin.Get("/tio-admin/projects/1/edit").AssertOK().AssertProp("mode", "edit")
	admin.Post("/tio-admin/payments", url.Values{"project_id": {"1"}, "amount": {"250000"}, "paid_date": {"2026-12-28"}}).AssertRedirect("/tio-admin/payments")
	admin.Get("/tio-admin/payments/create").AssertOK().AssertProp("mode", "create")
	admin.Get("/tio-admin/payments/1/edit").AssertOK().AssertProp("mode", "edit")
	admin.Post("/tio-admin/payments", url.Values{"project_id": {"1"}, "amount": {"300000"}, "paid_date": {"2026-12-29"}}).AssertRedirect("/tio-admin/payments")
	admin.Get("/tio-admin/dashboard").AssertOK().AssertInertia("Admin/Dashboard").AssertProp("received", 550000).AssertProp("outstanding", 450100)
	admin.Put("/tio-admin/payments/1", url.Values{"project_id": {"1"}, "amount": {"200000"}, "paid_date": {"2026-12-28"}}).AssertRedirect("/tio-admin/payments")
	admin.Get("/tio-admin/dashboard").AssertOK().AssertInertia("Admin/Dashboard").AssertProp("received", 500000).AssertProp("outstanding", 500100)
	admin.From("/tio-admin/payments").Post("/tio-admin/payments", url.Values{"project_id": {"1"}, "amount": {"-1"}, "paid_date": {"2026-12-28"}}).AssertInvalid("amount")
	admin.From("/tio-admin/payments").Post("/tio-admin/payments", url.Values{"project_id": {"1"}, "amount": {"1"}, "paid_date": {"2026-02-30"}}).AssertInvalid("paid_date")
	admin.Get("/tio-admin/projects").AssertOK().AssertInertia("Admin/Studio")
	admin.From("/tio-admin/clients").Delete("/tio-admin/clients/1").AssertInvalid("delete")
	admin.From("/tio-admin/projects").Delete("/tio-admin/projects/1").AssertInvalid("delete")
}

func TestLeadContactDetails(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	admin := client.ActingAs(&user)
	admin.Post("/tio-admin/leads", url.Values{
		"name": {"Kafe Contoh"}, "status": {"baru"}, "contact": {"Kontak lama"},
		"phone": {"021123456"}, "whatsapp": {"08123456789"},
		"instagram": {"@kafecontoh"}, "email": {"halo@example.com"},
	}).AssertRedirect("/tio-admin/leads")
	leads, err := model.Query[models.Lead]().Get(client.Context())
	if err != nil || len(leads) != 1 {
		t.Fatalf("leads: %v %v", leads, err)
	}
	lead := leads[0]
	if lead.Contact == nil || *lead.Contact != "Kontak lama" || lead.Phone == nil || *lead.Phone != "021123456" || lead.Whatsapp == nil || *lead.Whatsapp != "08123456789" || lead.Instagram == nil || *lead.Instagram != "@kafecontoh" || lead.Email == nil || *lead.Email != "halo@example.com" {
		t.Fatalf("contact details were not saved: %+v", lead)
	}
	admin.Put("/tio-admin/leads/1", url.Values{"name": {"Kafe Contoh"}, "status": {"baru"}, "contact": {"Kontak lama"}, "phone": {"021123456"}, "whatsapp": {"08123456789"}, "instagram": {"@kafecontoh"}, "email": {"baru@example.com"}}).AssertRedirect("/tio-admin/leads")
	updated, err := model.Query[models.Lead]().Find(client.Context(), lead.ID)
	if err != nil || updated.Email == nil || *updated.Email != "baru@example.com" || updated.Contact == nil || *updated.Contact != "Kontak lama" {
		t.Fatalf("updated lead: %+v, %v", updated, err)
	}
	admin.Get("/tio-admin/leads/1").AssertOK().AssertProp("lead.email", "baru@example.com")
}
