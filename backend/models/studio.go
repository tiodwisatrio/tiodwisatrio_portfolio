package models

import "time"

type Client struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Email     *string   `json:"email"`
	Phone     *string   `json:"phone"`
	Company   *string   `json:"company"`
	Notes     *string   `json:"notes"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Project struct {
	ID          int64     `json:"id"`
	ClientID    int64     `json:"client_id"`
	Name        string    `json:"name"`
	Description *string   `json:"description"`
	Status      string    `json:"status"`
	Price       int64     `json:"price"`
	DueDate     *string   `json:"due_date"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type Payment struct {
	ID        int64     `json:"id"`
	ProjectID int64     `json:"project_id"`
	Amount    int64     `json:"amount"`
	PaidDate  string    `json:"paid_date"`
	Notes     *string   `json:"notes"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// ProjectTask records a concrete piece of work for a project.
type ProjectTask struct {
	ID        int64     `json:"id"`
	ProjectID int64     `json:"project_id"`
	Title     string    `json:"title"`
	Status    string    `json:"status"`
	DueDate   *string   `json:"due_date"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Invoice struct {
	ID        int64     `json:"id"`
	ProjectID int64     `json:"project_id"`
	Number    string    `json:"number"`
	Amount    int64     `json:"amount"`
	DueDate   string    `json:"due_date"`
	Status    string    `json:"status"`
	Notes     *string   `json:"notes"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
type Service struct {
	ID         int64     `json:"id"`
	ClientID   int64     `json:"client_id"`
	Name       string    `json:"name"`
	Kind       string    `json:"kind"`
	ExpiryDate string    `json:"expiry_date"`
	Cost       int64     `json:"cost"`
	Status     string    `json:"status"`
	Notes      *string   `json:"notes"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}
type Lead struct {
	Phone        *string   `json:"phone"`
	Whatsapp     *string   `json:"whatsapp"`
	Instagram    *string   `json:"instagram"`
	Email        *string   `json:"email"`
	BusinessType *string   `json:"business_type"`
	Location     *string   `json:"location"`
	Website      *string   `json:"website"`
	Opportunity  *string   `json:"opportunity"`
	Channel      *string   `json:"channel"`
	ID           int64     `json:"id"`
	Name         string    `json:"name"`
	Contact      *string   `json:"contact"`
	Source       *string   `json:"source"`
	Needs        *string   `json:"needs"`
	Status       string    `json:"status"`
	FollowUpDate *string   `json:"follow_up_date"`
	Notes        *string   `json:"notes"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

type ProjectDocument struct {
	ID        int64     `json:"id"`
	ProjectID int64     `json:"project_id"`
	Name      string    `json:"name"`
	Path      string    `json:"-"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type LeadActivity struct {
	ID           int64     `json:"id"`
	LeadID       int64     `json:"lead_id"`
	ActivityDate string    `json:"activity_date"`
	Channel      string    `json:"channel"`
	Result       string    `json:"result"`
	Notes        *string   `json:"notes"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}
type OutreachTemplate struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Body      string    `json:"body"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
