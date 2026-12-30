package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_sessions_table", Run: createSessionsTable},
	{Name: "0001_01_01_000002_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000003_create_jobs_table", Run: createJobsTable},
	{Name: "2026_12_28_000001_create_clients", Run: createClientsTable},
	{Name: "2026_12_28_000002_create_projects", Run: createProjectsTable},
	{Name: "2026_12_28_000003_create_payments", Run: createPaymentsTable},
	{Name: "2026_12_28_000004_create_project_tasks", Run: createProjectTasksTable},
	{Name: "2026_12_28_000005_create_invoices", Run: createInvoices},
	{Name: "2026_12_28_000006_create_services", Run: createServices},
	{Name: "2026_12_28_000007_create_leads", Run: createLeads},
	{Name: "2026_12_28_000008_create_project_documents", Run: createProjectDocuments},
	{Name: "2026_12_28_000009_add_lead_research", Run: addLeadResearch},
	{Name: "2026_12_28_000010_create_lead_activities", Run: createLeadActivities},
	{Name: "2026_12_28_000011_create_outreach_templates", Run: createOutreachTemplates},
	{Name: "2026_12_30_000012_add_lead_contact_details", Run: addLeadContactDetails},
}
