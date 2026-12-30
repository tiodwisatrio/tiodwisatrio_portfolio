package routes

import (
	"net/http"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/dashboard"
	"app/handlers/sessions"
	"app/handlers/studio"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", func(*web.Request) *web.Response {
		return web.Redirect("/tio-admin")
	})

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/tio-admin", sessions.Create).Name("login")
		route.Post("/tio-admin", sessions.Store)
	})

	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/tio-admin/dashboard", dashboard.Show).Name("dashboard")
		route.Post("/tio-admin/logout", sessions.Destroy)
		route.Get("/tio-admin/invoices", studio.Management("invoices", "index"))
		route.Get("/tio-admin/invoices/create", studio.Management("invoices", "create"))
		route.Get("/tio-admin/invoices/{invoice}", studio.ShowInvoice)
		route.Get("/tio-admin/invoices/{invoice}/edit", studio.Management("invoices", "edit"))
		route.Post("/tio-admin/invoices", studio.SaveInvoice)
		route.Put("/tio-admin/invoices/{invoice}", studio.SaveInvoice)
		route.Delete("/tio-admin/invoices/{invoice}", studio.DeleteInvoice)
		route.Get("/tio-admin/services", studio.Management("services", "index"))
		route.Get("/tio-admin/services/create", studio.Management("services", "create"))
		route.Get("/tio-admin/services/{service}/edit", studio.Management("services", "edit"))
		route.Post("/tio-admin/services", studio.SaveService)
		route.Put("/tio-admin/services/{service}", studio.SaveService)
		route.Delete("/tio-admin/services/{service}", studio.DeleteService)
		route.Get("/tio-admin/leads", studio.Management("leads", "index"))
		route.Get("/tio-admin/leads/create", studio.Management("leads", "create"))
		route.Get("/tio-admin/leads/{lead}", studio.ShowLead).Name("studio.lead")
		route.Post("/tio-admin/leads/{lead}/activities", studio.StoreLeadActivity)
		route.Delete("/tio-admin/leads/{lead}/activities/{activity}", studio.DeleteLeadActivity)
		route.Get("/tio-admin/templates", studio.Templates)
		route.Post("/tio-admin/templates", studio.SaveTemplate)
		route.Put("/tio-admin/templates/{template}", studio.SaveTemplate)
		route.Delete("/tio-admin/templates/{template}", studio.DeleteTemplate)
		route.Get("/tio-admin/find-businesses", studio.FindBusinesses)
		route.Post("/tio-admin/find-businesses/search", studio.SearchBusinesses).Timeout(50 * time.Second)
		route.Post("/tio-admin/find-businesses/analyze", studio.AnalyzeBusiness).Timeout(50 * time.Second)
		route.Get("/tio-admin/leads/{lead}/edit", studio.Management("leads", "edit"))
		route.Post("/tio-admin/leads", studio.SaveLead)
		route.Put("/tio-admin/leads/{lead}", studio.SaveLead)
		route.Delete("/tio-admin/leads/{lead}", studio.DeleteLead)
		route.Get("/tio-admin/clients", studio.Index("clients"))
		route.Get("/tio-admin/clients/create", studio.Create("clients"))
		route.Get("/tio-admin/clients/{client}/edit", studio.Edit("clients"))
		route.Post("/tio-admin/clients", studio.SaveClient)
		route.Put("/tio-admin/clients/{client}", studio.SaveClient)
		route.Delete("/tio-admin/clients/{client}", studio.DeleteClient)
		route.Get("/tio-admin/projects", studio.Index("projects"))
		route.Get("/tio-admin/projects/{project}", studio.ShowProject).Name("studio.project")
		route.Post("/tio-admin/projects/{project}/documents", studio.StoreDocument)
		route.Get("/tio-admin/projects/{project}/documents/{document}", studio.DownloadDocument)
		route.Delete("/tio-admin/projects/{project}/documents/{document}", studio.DeleteDocument)
		route.Post("/tio-admin/projects/{project}/tasks", studio.StoreTask)
		route.Put("/tio-admin/projects/{project}/tasks/{task}", studio.UpdateTask)
		route.Delete("/tio-admin/projects/{project}/tasks/{task}", studio.DeleteTask)
		route.Get("/tio-admin/projects/create", studio.Create("projects"))
		route.Get("/tio-admin/projects/{project}/edit", studio.Edit("projects"))
		route.Post("/tio-admin/projects", studio.SaveProject)
		route.Put("/tio-admin/projects/{project}", studio.SaveProject)
		route.Delete("/tio-admin/projects/{project}", studio.DeleteProject)
		route.Get("/tio-admin/payments", studio.Index("payments"))
		route.Get("/tio-admin/payments/create", studio.Create("payments"))
		route.Get("/tio-admin/payments/{payment}/edit", studio.Edit("payments"))
		route.Post("/tio-admin/payments", studio.SavePayment)
		route.Put("/tio-admin/payments/{payment}", studio.SavePayment)
		route.Delete("/tio-admin/payments/{payment}", studio.DeletePayment)
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
