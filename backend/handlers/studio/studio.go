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

type ClientForm struct {
	Name    string  `json:"name"`
	Email   *string `json:"email"`
	Phone   *string `json:"phone"`
	Company *string `json:"company"`
	Notes   *string `json:"notes"`
}

func (f *ClientForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.Name, rule.Required, rule.Max(255)), rule.Field(&f.Email, rule.Email, rule.Max(255)), rule.Field(&f.Phone, rule.Max(40)), rule.Field(&f.Company, rule.Max(255)), rule.Field(&f.Notes, rule.Max(5000)))
}

type ProjectForm struct {
	ClientID    int64   `json:"client_id"`
	Name        string  `json:"name"`
	Description *string `json:"description"`
	Status      string  `json:"status"`
	Price       int64   `json:"price"`
	DueDate     *string `json:"due_date"`
}

func (f *ProjectForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.ClientID, rule.Required, rule.Exists("clients", "id")), rule.Field(&f.Name, rule.Required, rule.Max(255)), rule.Field(&f.Description, rule.Max(5000)), rule.Field(&f.Status, rule.Required, rule.In("perencanaan", "berjalan", "selesai", "ditunda")), rule.Field(&f.Price, rule.Min(0), rule.Max(1000000000000)))
}

type PaymentForm struct {
	ProjectID int64   `json:"project_id"`
	Amount    int64   `json:"amount"`
	PaidDate  string  `json:"paid_date"`
	Notes     *string `json:"notes"`
}

func (f *PaymentForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.ProjectID, rule.Required, rule.Exists("projects", "id")), rule.Field(&f.Amount, rule.Required, rule.Min(1), rule.Max(1000000000000)), rule.Field(&f.PaidDate, rule.Required), rule.Field(&f.Notes, rule.Max(5000)))
}
func Index(page string) web.Handler {
	return render(page, "index")
}

func Create(page string) web.Handler {
	return render(page, "create")
}

func Edit(page string) web.Handler {
	return render(page, "edit")
}

func render(page, mode string) web.Handler {
	return func(r *web.Request) *web.Response {
		clients := []models.Client{}
		projects := []models.Project{}
		payments := []models.Payment{}
		var err error
		if mode == "index" || page == "projects" || page == "payments" {
			clients, err = model.Query[models.Client]().OrderBy("name").Get(r)
			if err != nil {
				return web.Fail(err)
			}
		}
		if mode == "index" || page == "payments" {
			projects, err = model.Query[models.Project]().OrderByDesc("id").Get(r)
			if err != nil {
				return web.Fail(err)
			}
		}
		if mode == "index" {
			payments, err = model.Query[models.Payment]().OrderByDesc("id").Get(r)
			if err != nil {
				return web.Fail(err)
			}
		}
		var editing any
		if mode == "edit" {
			switch page {
			case "clients":
				editing, err = model.FromRoute[models.Client](r)
			case "projects":
				editing, err = model.FromRoute[models.Project](r)
			case "payments":
				editing, err = model.FromRoute[models.Payment](r)
			}
			if err != nil {
				return web.Fail(err)
			}
		}
		return inertia.Render("Admin/Studio", inertia.Props{"page": page, "mode": mode, "editing": editing, "clients": clients, "projects": projects, "payments": payments})
	}
}
func SaveClient(r *web.Request) *web.Response {
	f, err := r.Validate[ClientForm]()
	if err != nil {
		return web.Fail(err)
	}
	var item models.Client
	if r.PathValue("client") != "" {
		item, err = model.FromRoute[models.Client](r)
		if err != nil {
			return web.Fail(err)
		}
	}
	item.Name = f.Name
	item.Email = f.Email
	item.Phone = f.Phone
	item.Company = f.Company
	item.Notes = f.Notes
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/clients")
}
func SaveProject(r *web.Request) *web.Response {
	f, err := r.Validate[ProjectForm]()
	if err != nil {
		return web.Fail(err)
	}
	if f.DueDate != nil {
		if _, err = time.Parse("2006-01-02", *f.DueDate); err != nil {
			return web.Invalid("due_date", "Tanggal tidak valid.")
		}
	}
	var item models.Project
	if r.PathValue("project") != "" {
		item, err = model.FromRoute[models.Project](r)
		if err != nil {
			return web.Fail(err)
		}
	}
	item.ClientID = f.ClientID
	item.Name = f.Name
	item.Description = f.Description
	item.Status = f.Status
	item.Price = f.Price
	item.DueDate = f.DueDate
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/projects")
}
func SavePayment(r *web.Request) *web.Response {
	f, err := r.Validate[PaymentForm]()
	if err != nil {
		return web.Fail(err)
	}
	if _, err = time.Parse("2006-01-02", f.PaidDate); err != nil {
		return web.Invalid("paid_date", "Tanggal tidak valid.")
	}
	var item models.Payment
	if r.PathValue("payment") != "" {
		item, err = model.FromRoute[models.Payment](r)
		if err != nil {
			return web.Fail(err)
		}
	}
	item.ProjectID = f.ProjectID
	item.Amount = f.Amount
	item.PaidDate = f.PaidDate
	item.Notes = f.Notes
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/payments")
}
func DeleteClient(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Client](r)
	if err != nil {
		return web.Fail(err)
	}
	exists, err := model.Query[models.Project]().WhereEq("client_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Klien masih memiliki proyek.")
	}
	exists, err = model.Query[models.Service]().WhereEq("client_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Klien masih memiliki layanan.")
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/clients")
}
func DeleteProject(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	exists, err := model.Query[models.Payment]().WhereEq("project_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Proyek masih memiliki pembayaran.")
	}
	exists, err = model.Query[models.Invoice]().WhereEq("project_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Proyek masih memiliki invoice.")
	}
	exists, err = model.Query[models.ProjectTask]().WhereEq("project_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Proyek masih memiliki tugas.")
	}
	exists, err = model.Query[models.ProjectDocument]().WhereEq("project_id", item.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if exists {
		return web.Invalid("delete", "Proyek masih memiliki dokumen.")
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/projects")
}
func DeletePayment(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Payment](r)
	if err != nil {
		return web.Fail(err)
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/payments")
}
