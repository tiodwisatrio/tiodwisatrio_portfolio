package migrations

import (
	"context"
	"go.laravel.com/schema"
)

func addLeadContactDetails(ctx context.Context) error {
	return schema.Alter(ctx, "leads", func(t *schema.Blueprint) {
		t.String("phone").Nullable()
		t.String("whatsapp").Nullable()
		t.String("instagram").Nullable()
		t.String("email").Nullable()
	})
}
