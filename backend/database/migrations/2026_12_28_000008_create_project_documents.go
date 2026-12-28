package migrations

import (
	"context"
	"go.laravel.com/schema"
)

func createProjectDocuments(ctx context.Context) error {
	return schema.Create(ctx, "project_documents", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("project_id").Constrained()
		t.String("name")
		t.String("path")
		t.Timestamps()
	})
}
