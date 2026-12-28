package migrations

import (
	"context"
	"go.laravel.com/schema"
)

func createClientsTable(ctx context.Context) error {
	return schema.Create(ctx, "clients", func(t *schema.Blueprint) {
		t.ID()
		t.String("name")
		t.String("email").Nullable()
		t.String("phone").Nullable()
		t.String("company").Nullable()
		t.Text("notes").Nullable()
		t.Timestamps()
	})
}
func createProjectsTable(ctx context.Context) error {
	return schema.Create(ctx, "projects", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("client_id").Constrained()
		t.String("name")
		t.Text("description").Nullable()
		t.String("status")
		t.BigInteger("price")
		t.String("due_date").Nullable()
		t.Timestamps()
	})
}
func createPaymentsTable(ctx context.Context) error {
	return schema.Create(ctx, "payments", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("project_id").Constrained()
		t.BigInteger("amount")
		t.String("paid_date")
		t.Text("notes").Nullable()
		t.Timestamps()
	})
}
