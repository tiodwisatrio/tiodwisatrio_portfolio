package studio

import (
	"app/models"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

type ActivityForm struct {
	ActivityDate string  `json:"activity_date"`
	Channel      string  `json:"channel"`
	Result       string  `json:"result"`
	Notes        *string `json:"notes"`
}

func (f *ActivityForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.ActivityDate, rule.Required), rule.Field(&f.Channel, rule.Required, rule.In("whatsapp", "email", "instagram", "telepon", "langsung", "lainnya")), rule.Field(&f.Result, rule.Required, rule.In("belum_ada_respons", "merespons", "minta_penawaran", "menjadi_klien")), rule.Field(&f.Notes, rule.Max(5000)))
}

type TemplateForm struct {
	Name string `json:"name"`
	Body string `json:"body"`
}

func (f *TemplateForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.Name, rule.Required, rule.Max(255)), rule.Field(&f.Body, rule.Required, rule.Max(5000)))
}
func ShowLead(r *web.Request) *web.Response {
	lead, err := model.FromRoute[models.Lead](r)
	if err != nil {
		return web.Fail(err)
	}
	activities, err := model.Query[models.LeadActivity]().WhereEq("lead_id", lead.ID).OrderByDesc("activity_date").OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	templates, err := model.Query[models.OutreachTemplate]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	return inertia.Render("Admin/LeadDetail", inertia.Props{"lead": lead, "activities": activities, "templates": templates})
}
func StoreLeadActivity(r *web.Request) *web.Response {
	lead, err := model.FromRoute[models.Lead](r)
	if err != nil {
		return web.Fail(err)
	}
	f, err := r.Validate[ActivityForm]()
	if err != nil {
		return web.Fail(err)
	}
	if !validDate(f.ActivityDate) {
		return web.Invalid("activity_date", "Tanggal tidak valid.")
	}
	item := models.LeadActivity{LeadID: lead.ID, ActivityDate: f.ActivityDate, Channel: f.Channel, Result: f.Result, Notes: f.Notes}
	if err = model.Create(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.RedirectRoute("studio.lead", lead.ID)
}
func DeleteLeadActivity(r *web.Request) *web.Response {
	lead, err := model.FromRoute[models.Lead](r)
	if err != nil {
		return web.Fail(err)
	}
	item, err := model.Query[models.LeadActivity]().WhereEq("lead_id", lead.ID).FromRoute(r, "activity")
	if err != nil {
		return web.Fail(err)
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.RedirectRoute("studio.lead", lead.ID)
}
func Templates(r *web.Request) *web.Response {
	items, err := model.Query[models.OutreachTemplate]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	return inertia.Render("Admin/Templates", inertia.Props{"items": items})
}
func SaveTemplate(r *web.Request) *web.Response {
	f, err := r.Validate[TemplateForm]()
	if err != nil {
		return web.Fail(err)
	}
	var item models.OutreachTemplate
	if r.PathValue("template") != "" {
		item, err = model.FromRoute[models.OutreachTemplate](r, "template")
		if err != nil {
			return web.Fail(err)
		}
	}
	item.Name = f.Name
	item.Body = f.Body
	if item.ID == 0 {
		err = model.Create(r, &item)
	} else {
		err = model.Save(r, &item)
	}
	if err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/templates")
}
func DeleteTemplate(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.OutreachTemplate](r, "template")
	if err != nil {
		return web.Fail(err)
	}
	if err = model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/tio-admin/templates")
}
func FindBusinesses(*web.Request) *web.Response {
	return inertia.Render("Admin/FindBusinesses", inertia.Props{})
}
