package dashboard

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	admin := models.CurrentUser(r)

	return inertia.Render("Admin/Dashboard", inertia.Props{
		"name":  admin.Name,
		"email": admin.Email,
	})
}
