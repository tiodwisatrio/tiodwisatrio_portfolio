package migrations

import (
	"context"
	"go.laravel.com/schema"
)

func createInvoices(ctx context.Context) error {
	return schema.Create(ctx, "invoices", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("project_id").Constrained()
		t.String("number").Unique()
		t.BigInteger("amount")
		t.String("due_date")
		t.String("status")
		t.Text("notes").Nullable()
		t.Timestamps()
	})
}
func createServices(ctx context.Context) error {
	return schema.Create(ctx, "services", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("client_id").Constrained()
		t.String("name")
		t.String("kind")
		t.String("expiry_date")
		t.BigInteger("cost")
		t.String("status")
		t.Text("notes").Nullable()
		t.Timestamps()
	})
}
func createLeads(ctx context.Context) error {
	return schema.Create(ctx, "leads", func(t *schema.Blueprint) {
		t.ID()
		t.String("name")
		t.String("contact").Nullable()
		t.String("source").Nullable()
		t.Text("needs").Nullable()
		t.String("status")
		t.String("follow_up_date").Nullable()
		t.Text("notes").Nullable()
		t.Timestamps()
	})
}
