package dashboard

import (
	"app/models"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"
	"sort"
	"strconv"
	"time"
)

func Show(r *web.Request) *web.Response {
	clients, err := model.Query[models.Client]().Count(r)
	if err != nil {
		return web.Fail(err)
	}
	active, err := model.Query[models.Project]().WhereEq("status", "berjalan").Count(r)
	if err != nil {
		return web.Fail(err)
	}
	projects, err := model.Query[models.Project]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	payments, err := model.Query[models.Payment]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	invoices, err := model.Query[models.Invoice]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	services, err := model.Query[models.Service]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	leads, err := model.Query[models.Lead]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	tasks, err := model.Query[models.ProjectTask]().Get(r)
	if err != nil {
		return web.Fail(err)
	}
	paid := map[int64]int64{}
	var received int64
	for _, p := range payments {
		paid[p.ProjectID] += p.Amount
		received += p.Amount
	}
	var outstanding int64
	for _, p := range projects {
		if p.Price > paid[p.ID] {
			outstanding += p.Price - paid[p.ID]
		}
	}
	admin := models.CurrentUser(r)
	today := time.Now().In(time.FixedZone("WIB", 7*60*60))
	cutoff := today.AddDate(0, 0, 30).Format("2006-01-02")
	type reminder struct {
		Kind   string `json:"kind"`
		Name   string `json:"name"`
		Date   string `json:"date"`
		Status string `json:"status"`
		URL    string `json:"url"`
	}
	reminders := []reminder{}
	for _, item := range invoices {
		if item.Status == "terkirim" && item.DueDate <= cutoff {
			reminders = append(reminders, reminder{"Invoice", item.Number, item.DueDate, item.Status, "/tio-admin/invoices/" + strconv.FormatInt(item.ID, 10)})
		}
	}
	for _, item := range services {
		if item.Status == "aktif" && item.ExpiryDate <= cutoff {
			reminders = append(reminders, reminder{"Layanan", item.Name, item.ExpiryDate, item.Status, "/tio-admin/services"})
		}
	}
	for _, item := range leads {
		if item.FollowUpDate != nil && *item.FollowUpDate <= cutoff && item.Status != "menang" && item.Status != "hilang" {
			reminders = append(reminders, reminder{"Prospek", item.Name, *item.FollowUpDate, item.Status, "/tio-admin/leads/" + strconv.FormatInt(item.ID, 10)})
		}
	}
	for _, item := range projects {
		if item.DueDate != nil && *item.DueDate <= cutoff && item.Status != "selesai" {
			reminders = append(reminders, reminder{"Proyek", item.Name, *item.DueDate, item.Status, "/tio-admin/projects/" + strconv.FormatInt(item.ID, 10)})
		}
	}
	for _, item := range tasks {
		if item.DueDate != nil && *item.DueDate <= cutoff && item.Status != "selesai" {
			reminders = append(reminders, reminder{"Tugas", item.Title, *item.DueDate, item.Status, "/tio-admin/projects/" + strconv.FormatInt(item.ProjectID, 10)})
		}
	}
	sort.Slice(reminders, func(i, j int) bool { return reminders[i].Date < reminders[j].Date })
	return inertia.Render("Admin/Dashboard", inertia.Props{"name": admin.Name, "email": admin.Email, "clients": clients, "active": active, "received": received, "outstanding": outstanding, "today": today.Format("2006-01-02"), "reminders": reminders})
}
