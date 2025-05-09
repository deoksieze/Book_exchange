package model

type UserInfo struct {
	Password string `json:"password"`
	Login    string `json:"login"`
}

const (
	User  = "USER"
	Admin = "ADMIN"
)

var JwtSecret = "53f1b8199f16148f085103e30346f431c84c89b974008841c17137ac9795d4da"
