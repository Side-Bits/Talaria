package repositories

import (
	"context"

	"talaria/internal/domain/models"
	"talaria/internal/pkgs/database"
)

type ActivityRepository struct {
	db database.DBExecutor
}

func NewActivityRepository(db database.DBExecutor) *ActivityRepository {
	return &ActivityRepository{db: db}
}

func (r *ActivityRepository) GetActivities(ctx context.Context, travelID int64) ([]models.Activity, error) {
	var activities []models.Activity

	rows, err := r.db.Query(ctx, `
		SELECT a.id_activity,
			a.id_travel,
			a.id_category,
			a.name,
			a.description,
			a.location,
			a.start_date,
			a.end_date,
			a.price,
			DENSE_RANK() OVER (ORDER BY (a.start_date AT TIME ZONE 'UTC')::date) AS day
		FROM activities a
		WHERE id_travel = $1
			AND a.id_status IS DISTINCT FROM -1
		ORDER BY end_date ASC
	`, travelID)
	if err != nil {
		return nil, err
	}

	defer rows.Close()

	for rows.Next() {
		var activity models.Activity
		if err := rows.Scan(
			&activity.ID,
			&activity.Id_travel,
			&activity.Id_category,
			&activity.Name,
			&activity.Description,
			&activity.Location,
			&activity.StartDate,
			&activity.EndDate,
			&activity.Price,
			&activity.Day,
		); err != nil {
			return nil, err
		}
		activities = append(activities, activity)
	}

	return activities, rows.Err()
}

func (r *ActivityRepository) CreateActivity(ctx context.Context, activity models.Activity) (int64, error) {
	query := `
        INSERT INTO activities (id_travel, id_category, name, description, location, start_date, end_date)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id_activity
	`

	var id_activity int64

	err := r.db.QueryRow(
		ctx, query,
		activity.Id_travel,
		activity.Id_category,
		activity.Name,
		activity.Description,
		activity.Location,
		activity.StartDate,
		activity.EndDate,
	).Scan(&id_activity)

	return id_activity, err
}

func (r *ActivityRepository) AddClientActivities(ctx context.Context, id_activity int64, userID int64) error {
	query := `
        INSERT INTO clients_activities (id_activity, id_user)
        VALUES ($1, $2)
	`

	_, err := r.db.Exec(ctx, query, id_activity, userID)

	return err
}

func (r *ActivityRepository) GetActivity(ctx context.Context, userID int64, travelID int64, activityID int64) (models.Activity, error) {
	query := `
		SELECT
			a.id_activity,
			a.id_travel,
			a.id_category,
			a.name,
			a.description,
			a.location,
			a.start_date,
			a.end_date,
			a.price,
			NOW() > a.end_date AS finished
		FROM activities a
			INNER JOIN clients_activities ca ON ca.id_activity = a.id_activity
		WHERE ca.id_user = $1 AND a.id_travel = $2 AND a.id_activity = $3
			AND a.id_status IS DISTINCT FROM -1
	`

	var activity models.Activity
	err := r.db.QueryRow(ctx, query, userID, travelID, activityID).Scan(
		&activity.ID,
		&activity.Id_travel,
		&activity.Id_category,
		&activity.Name,
		&activity.Description,
		&activity.Location,
		&activity.StartDate,
		&activity.EndDate,
		&activity.Price,
		&activity.Finished,
	)

	return activity, err
}

func (r *ActivityRepository) DeleteActivity(ctx context.Context, travelID int64, activityID int64) error {
	query := `
		UPDATE activities a
		SET id_status = -1
		WHERE a.id_travel = $1 AND
			a.id_activity = $2
	`
	_, err := r.db.Exec(ctx, query, travelID, activityID)

	return err
}

func (r *ActivityRepository) DeleteActivitiesByTravel(ctx context.Context, travelID int64) error {
	query := `
		UPDATE activities
		SET id_status = -1
		WHERE id_travel = $1
	`
	_, err := r.db.Exec(ctx, query, travelID)

	return err
}