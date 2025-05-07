package model

import "os"

type UserInfo struct {
	Password string `json:"password"`
	Login    string `json:"login"`
}

const (
	User  = "user"
	Admin = "admin"
)

var JwtSecret = []byte(os.Getenv("JWT_SECRET"))
