package studio

import (
	"app/models"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
	"time"
)

type InvoiceForm struct {
	ProjectID int64   `json:"project_id"`
	Number    string  `json:"number"`
	Amount    int64   `json:"amount"`
	DueDate   string  `json:"due_date"`
	Status    string  `json:"status"`
	Notes     *string `json:"notes"`
}

func (f *InvoiceForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.ProjectID, rule.Required, rule.Exists("projects", "id")), rule.Field(&f.Number, rule.Required, rule.Max(100)), rule.Field(&f.Amount, rule.Required, rule.Min(1), rule.Max(1000000000000)), rule.Field(&f.DueDate, rule.Required), rule.Field(&f.Status, rule.Required, rule.In("draft", "terkirim", "lunas", "batal")), rule.Field(&f.Notes, rule.Max(5000)))
}

type ServiceForm struct {
	ClientID   int64   `json:"client_id"`
	Name       string  `json:"name"`
	Kind       string  `json:"kind"`
	ExpiryDate string  `json:"expiry_date"`
	Cost       int64   `json:"cost"`
	Status     string  `json:"status"`
	Notes      *string `json:"notes"`
}

func (f *ServiceForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.ClientID, rule.Required, rule.Exists("clients", "id")), rule.Field(&f.Name, rule.Required, rule.Max(255)), rule.Field(&f.Kind, rule.Required, rule.In("domain", "hosting", "maintenance", "lainnya")), rule.Field(&f.ExpiryDate, rule.Required), rule.Field(&f.Cost, rule.Min(0), rule.Max(1000000000000)), rule.Field(&f.Status, rule.Required, rule.In("aktif", "selesai", "nonaktif")), rule.Field(&f.Notes, rule.Max(5000)))
}

type LeadForm struct {
	Phone        *string `json:"phone"`
	Whatsapp     *string `json:"whatsapp"`
	Instagram    *string `json:"instagram"`
	Email        *string `json:"email"`
	BusinessType *string `json:"business_type"`
	Location     *string `json:"location"`
	Website      *string `json:"website"`
	Opportunity  *string `json:"opportunity"`
	Channel      *string `json:"channel"`
	Name         string  `json:"name"`
	Contact      *string `json:"contact"`
	Source       *string `json:"source"`
	Needs        *string `json:"needs"`
	Status       string  `json:"status"`
	FollowUpDate *string `json:"follow_up_date"`
	Notes        *string `json:"notes"`
}

func (f *LeadForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.Phone, rule.Max(255)), rule.Field(&f.Whatsapp, rule.Max(255)), rule.Field(&f.Instagram, rule.Max(255)), rule.Field(&f.Email, rule.Max(255)), rule.Field(&f.BusinessType, rule.Max(255)), rule.Field(&f.Location, rule.Max(255)), rule.Field(&f.Website, rule.Max(2048)), rule.Field(&f.Opportunity, rule.Max(255)), rule.Field(&f.Channel, rule.In("whatsapp", "email", "instagram", "telepon", "langsung", "lainnya")), rule.Field(&f.Name, rule.Required, rule.Max(255)), rule.Field(&f.Contact, rule.Max(255)), rule.Field(&f.Source, rule.Max(255)), rule.Field(&f.Needs, rule.Max(5000)), rule.Field(&f.Status, rule.Required, rule.In("baru", "dihubungi", "penawaran", "menang", "hilang")), rule.Field(&f.Notes, rule.Max(5000)))
}
func validDate(value string) bool { _, err := time.Parse("2006-01-02", value); return err == nil }

func ShowInvoice(r *web.Request) *web.Response {
	invoice, err := model.FromRoute[models.Invoice](r)
	if err != nil {
		return web.Fail(err)
	}
	project, err := model.Query[models.Project]().Find(r, invoice.ProjectID)
	if err != nil {
		return web.Fail(err)
	}
	client, err := model.Query[models.Client]().Find(r, project.ClientID)
	if err != nil {
		return web.Fail(err)
	}
	return inertia.Render("Admin/Invoice", inertia.Props{"invoice": invoice, "project": project, "client": client})
}
func Management(page, mode string) web.Handler {
	return func(r *web.Request) *web.Response {
		clients, err := model.Query[models.Client]().OrderBy("name").Get(r)
		if err != nil {
			return web.Fail(err)
		}
		projects, err := model.Query[models.Project]().OrderBy("name").Get(r)
		if err != nil {
			return web.Fail(err)
		}
		props := inertia.Props{"page": page, "mode": mode, "clients": clients, "projects": projects, "editing": nil, "today": time.Now().In(time.FixedZone("WIB", 7*60*60)).Format("2006-01-02")}
		if mode == "index" {
			switch page {
			case "invoices":
				props["items"], err = model.Query[models.Invoice]().OrderByDesc("id").Get(r)
			case "services":
				props["items"], err = model.Query[models.Service]().OrderByDesc("id").Get(r)
			case "leads":
				props["items"], err = model.Query[models.Lead]().OrderByDesc("id").Get(r)
				if err == nil {
					props["activities"], err = model.Query[models.LeadActivity]().Get(r)
				}
			}
		} else if mode == "edit" {
			switch page {
			case "invoices":
				props["editing"], err = model.FromRoute[models.Invoice](r)
			case "services":
				props["editing"], err = model.FromRoute[models.Service](r)
			case "leads":
				props["editing"], err = model.FromRoute[models.Lead](r)
			}
		}
		if err != nil {
			return web.Fail(err)
		}
		return inertia.Render("Admin/Management", props)
	}
}
func SaveInvoice(r *web.Request) *web.Response {
	f, err := r.Validate[InvoiceForm]()
	if err != nil {
		return web.Fail(err)
	}
	if !validDate(f.DueDate) {
		return web.Invalid("due_date", "Tanggal tidak valid.")
	}
	var item models.Invoice
	if r.PathValue("invoice") != "" {
		item, err = model.FromRoute[models.Invoice](r)
		if err != nil {
			return web.Fail(err)
		}
	}
	query := model.Query[models.Invoice]().WhereEq("number", f.Number)
	if item.ID != 0 {
		query = query.Where("id", "!=", item.ID)
	}
	exists, err := query.Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("number", "Nomor invoice sudah digunakan.")
	}
	item.ProjectID = f.ProjectID
	item.Number = f.Number
	item.Amount = f.Amount
	item.DueDate = f.DueDate
	item.Status = f.Status
	item.Notes = f.Notes
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/invoices")
}
func SaveService(r *web.Request) *web.Response {
	f, err := r.Validate[ServiceForm]()
	if err != nil {
		return web.Fail(err)
	}
	if !validDate(f.ExpiryDate) {
		return web.Invalid("expiry_date", "Tanggal tidak valid.")
	}
	var item models.Service
	if r.PathValue("service") != "" {
		item, err = model.FromRoute[models.Service](r)
		if err != nil {
			return web.Fail(err)
		}
	}
	item.ClientID = f.ClientID
	item.Name = f.Name
	item.Kind = f.Kind
	item.ExpiryDate = f.ExpiryDate
	item.Cost = f.Cost
	item.Status = f.Status
	item.Notes = f.Notes
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/services")
}
func SaveLead(r *web.Request) *web.Response {
	f, err := r.Validate[LeadForm]()
	if err != nil {
		return web.Fail(err)
	}
	if f.FollowUpDate != nil && !validDate(*f.FollowUpDate) {
		return web.Invalid("follow_up_date", "Tanggal tidak valid.")
	}
	var item models.Lead
	if r.PathValue("lead") != "" {
		item, err = model.FromRoute[models.Lead](r)
		if err != nil {
			return web.Fail(err)
		}
	}
	item.Name = f.Name
	item.BusinessType = f.BusinessType
	item.Location = f.Location
	item.Website = f.Website
	item.Opportunity = f.Opportunity
	item.Channel = f.Channel
	item.Contact = f.Contact
	item.Phone, item.Whatsapp, item.Instagram, item.Email = f.Phone, f.Whatsapp, f.Instagram, f.Email
	item.Source = f.Source
	item.Needs = f.Needs
	item.Status = f.Status
	item.FollowUpDate = f.FollowUpDate
	item.Notes = f.Notes
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/leads")
}
func DeleteInvoice(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Invoice](r)
	if err != nil {
		return web.Fail(err)
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/invoices")
}
func DeleteService(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Service](r)
	if err != nil {
		return web.Fail(err)
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/services")
}
func DeleteLead(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Lead](r)
	if err != nil {
		return web.Fail(err)
	}
	exists, err := model.Query[models.LeadActivity]().WhereEq("lead_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Prospek masih memiliki riwayat outreach.")
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/leads")
}
