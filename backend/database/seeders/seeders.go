package seeders

import (
	"context"
	"errors"
	"os"
	"strings"

	laravel "go.laravel.com"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "admin", Run: admin, WithoutEvents: true},
}

func admin(ctx context.Context) error {
	name := strings.TrimSpace(os.Getenv("ADMIN_NAME"))
	email := strings.ToLower(strings.TrimSpace(os.Getenv("ADMIN_EMAIL")))
	plainPassword := os.Getenv("ADMIN_PASSWORD")

	if name == "" {
		name = "Administrator"
	}
	if email == "" || plainPassword == "" {
		return errors.New("ADMIN_EMAIL and ADMIN_PASSWORD must be set before seeding the admin")
	}

	password, err := hash.Make(ctx, plainPassword)
	if err != nil {
		return err
	}

	_, _, err = model.FirstOrCreate[models.User](ctx,
		db.Values{"email": email},
		db.Values{"name": name, "password": password},
	)

	return err
}
