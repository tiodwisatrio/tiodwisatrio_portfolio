package migrations

import (
	"context"
	"go.laravel.com/schema"
)

func createProjectTasksTable(ctx context.Context) error {
	return schema.Create(ctx, "project_tasks", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("project_id").Constrained()
		t.String("title")
		t.String("status")
		t.String("due_date").Nullable()
		t.Timestamps()
	})
}
