package studio

import (
	"time"

	"app/models"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

type TaskForm struct {
	Title   string  `json:"title"`
	Status  string  `json:"status"`
	DueDate *string `json:"due_date"`
}

func (f *TaskForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(255)),
		rule.Field(&f.Status, rule.Required, rule.In("belum", "berjalan", "selesai")),
	)
}

func ShowProject(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	client, err := model.Query[models.Client]().Find(r, project.ClientID)
	if err != nil {
		return web.Fail(err)
	}
	tasks, err := model.Query[models.ProjectTask]().WhereEq("project_id", project.ID).OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	payments, err := model.Query[models.Payment]().WhereEq("project_id", project.ID).OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	documents, err := model.Query[models.ProjectDocument]().WhereEq("project_id", project.ID).OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	invoices, err := model.Query[models.Invoice]().WhereEq("project_id", project.ID).OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}
	return inertia.Render("Admin/ProjectDetail", inertia.Props{"project": project, "client": client, "tasks": tasks, "payments": payments, "documents": documents, "invoices": invoices})
}

func StoreTask(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[TaskForm]()
	if err != nil {
		return web.Fail(err)
	}
	if form.DueDate != nil {
		if _, err := time.Parse("2006-01-02", *form.DueDate); err != nil {
			return web.Invalid("due_date", "Tanggal tidak valid.")
		}
	}
	task := models.ProjectTask{ProjectID: project.ID, Title: form.Title, Status: form.Status, DueDate: form.DueDate}
	if err := model.Create(r, &task); err != nil {
		return web.Fail(err)
	}
	return web.RedirectRoute("studio.project", project.ID)
}

func UpdateTask(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	task, err := model.Query[models.ProjectTask]().WhereEq("project_id", project.ID).FromRoute(r, "task")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[TaskForm]()
	if err != nil {
		return web.Fail(err)
	}
	if form.DueDate != nil {
		if _, err := time.Parse("2006-01-02", *form.DueDate); err != nil {
			return web.Invalid("due_date", "Tanggal tidak valid.")
		}
	}
	task.Title = form.Title
	task.Status = form.Status
	task.DueDate = form.DueDate
	if err := model.Save(r, &task); err != nil {
		return web.Fail(err)
	}
	return web.RedirectRoute("studio.project", project.ID)
}

func DeleteTask(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	task, err := model.Query[models.ProjectTask]().WhereEq("project_id", project.ID).FromRoute(r, "task")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &task); err != nil {
		return web.Fail(err)
	}
	return web.RedirectRoute("studio.project", project.ID)
}
