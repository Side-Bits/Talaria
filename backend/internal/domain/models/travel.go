package models

import (
	"time"
)

type Travel struct {
	ID        	int64     	`json:"id"`
	Name      	string    	`json:"name"`
	StartDate 	time.Time 	`json:"start_date"`
	EndDate   	time.Time 	`json:"end_date"`
	Finished  	bool      	`json:"finished"`
	Description string   	`json:"description"`
	Image       string   	`json:"image"`
}

type TravelParticipant struct {
	ID       int64  `json:"id_user"`
	Username string `json:"username"`
	Image    string `json:"image"`
}
