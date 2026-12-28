package studio

import (
	"app/models"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

type DocumentForm struct {
	File *web.Upload `json:"file"`
}

func (f *DocumentForm) Rules() validation.Rules {
	return validation.For(f, rule.Field(&f.File, rule.Required, rule.Mimes("pdf", "png", "jpg", "jpeg", "docx", "xlsx"), rule.Max(10240)))
}
func StoreDocument(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[DocumentForm]()
	if err != nil {
		return web.Fail(err)
	}
	disk := storage.Use("local")
	path, err := form.File.Store(r, disk, "project-documents")
	if err != nil {
		return web.Fail(err)
	}
	doc := models.ProjectDocument{ProjectID: project.ID, Name: form.File.Name, Path: path}
	if err = model.Create(r, &doc); err != nil {
		_ = disk.Delete(r, path)
		return web.Fail(err)
	}
	return web.RedirectRoute("studio.project", project.ID)
}
func DownloadDocument(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	doc, err := model.Query[models.ProjectDocument]().WhereEq("project_id", project.ID).FromRoute(r, "document")
	if err != nil {
		return web.Fail(err)
	}
	return web.DiskDownload(storage.Use("local"), doc.Path, doc.Name)
}
func DeleteDocument(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.Project](r)
	if err != nil {
		return web.Fail(err)
	}
	doc, err := model.Query[models.ProjectDocument]().WhereEq("project_id", project.ID).FromRoute(r, "document")
	if err != nil {
		return web.Fail(err)
	}
	if err = model.Delete(r, &doc); err != nil {
		return web.Fail(err)
	}
	if err = storage.Use("local").Delete(r, doc.Path); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "message", "Dokumen dihapus.")
	return web.RedirectRoute("studio.project", project.ID)
}
