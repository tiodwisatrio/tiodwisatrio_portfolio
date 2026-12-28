package migrations

import (
	"context"
	"go.laravel.com/schema"
)

func addLeadResearch(ctx context.Context) error {
	return schema.Alter(ctx, "leads", func(t *schema.Blueprint) {
		t.String("business_type").Nullable()
		t.String("location").Nullable()
		t.String("website").Nullable()
		t.String("opportunity").Nullable()
		t.String("channel").Nullable()
	})
}
func createLeadActivities(ctx context.Context) error {
	return schema.Create(ctx, "lead_activities", func(t *schema.Blueprint) {
		t.ID()
		t.ForeignID("lead_id").Constrained()
		t.String("activity_date")
		t.String("channel")
		t.String("result")
		t.Text("notes").Nullable()
		t.Timestamps()
	})
}
func createOutreachTemplates(ctx context.Context) error {
	return schema.Create(ctx, "outreach_templates", func(t *schema.Blueprint) { t.ID(); t.String("name"); t.Text("body"); t.Timestamps() })
}
