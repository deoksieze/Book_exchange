package handlers

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/yourname/AuthService/model"

	"github.com/golang-jwt/jwt"
	"golang.org/x/crypto/bcrypt"
)

func Register(w http.ResponseWriter, r *http.Request, db *sql.DB) {
	var user model.UserInfo

	err := decodeJson(r.Body, &user)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if strings.TrimSpace(user.Login) == "" || strings.TrimSpace(user.Password) == "" {
		http.Error(w, "Title and Passwords caanot be empty", http.StatusBadRequest)
		return
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(user.Password), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, "ошибка при хэшировании пароля", http.StatusInternalServerError)
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	role := model.User
	if user.Login == "admin" {
		role = model.Admin
	}

	var userID int64
	err = db.QueryRowContext(ctx, `
    INSERT INTO users_auth (login, password, role)
    VALUES ($1, $2, $3)
    RETURNING id;`, user.Login, hashedPassword, role).Scan(&userID)
	if err != nil {
		http.Error(w, fmt.Sprintf("ошибка при создании пользователя: %v", err), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]any{
		"status": "registered",
		"id":     userID,
	})

}

func Login(w http.ResponseWriter, r *http.Request, db *sql.DB) {
	var creds model.UserInfo

	err := decodeJson(r.Body, &creds)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if strings.TrimSpace(creds.Login) == "" || strings.TrimSpace(creds.Password) == "" {
		http.Error(w, "Login and Password cannot be empty", http.StatusBadRequest)
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	var storedHashedPassword string
	var userID int
	var role string

	err = db.QueryRowContext(ctx, `
        SELECT id, password, role FROM users_auth WHERE login = $1
    `, creds.Login).Scan(&userID, &storedHashedPassword, &role)

	if err == sql.ErrNoRows {
		http.Error(w, "Invalid credentials", http.StatusUnauthorized)
		return
	} else if err != nil {
		http.Error(w, "Database error", http.StatusInternalServerError)
		return
	}

	err = bcrypt.CompareHashAndPassword([]byte(storedHashedPassword), []byte(creds.Password))
	if err != nil {
		http.Error(w, "Invalid credentials", http.StatusUnauthorized)
		return
	}

	// Генерация JWT
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": userID,
		"role":    strings.ToUpper(role),
		"exp":     time.Now().Add(24 * time.Hour).Unix(),
	})

	secret := []byte(model.JwtSecret)
	tokenString, err := token.SignedString(secret)
	if err != nil {
		http.Error(w, "Could not generate token", http.StatusInternalServerError)
		return
	}

	fmt.Println(tokenString)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"token": tokenString,
	})
}

func decodeJson(rbody io.ReadCloser, data *model.UserInfo) error {
	defer rbody.Close()

	body, err := io.ReadAll(rbody)
	if err != nil {
		return err
	}

	if len(body) == 0 {
		return fmt.Errorf("bad Request: invalid JSON format, empty JSON")
	}

	if !json.Valid(body) {
		return fmt.Errorf("bad Request: invalid JSON format")
	}

	if err := json.Unmarshal([]byte(body), &data); err != nil {
		return fmt.Errorf("bad Request: couldn't decode JSON")
	}

	return nil
}
