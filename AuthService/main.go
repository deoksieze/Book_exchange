package main

import (
	"context"
	"database/sql"
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/yourname/AuthService/handlers"

	_ "github.com/jackc/pgx/v5/stdlib"
)

type Server struct {
	server *http.Server
	router *http.ServeMux
	addres string
	db     *sql.DB
}

func main() {
	// const dsn = "postgres://myuser:mypassword@localhost:5432/mydatabase?sslmode=disable"
	// const address = "localhost:5000"

	const address = ":5000"
	dsn := fmt.Sprintf(
		"host=%s port=%s user=%s password=%s dbname=%s sslmode=disable",
		os.Getenv("DB_HOST"),
		os.Getenv("DB_PORT"),
		os.Getenv("DB_USER"),
		os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_NAME"),
	)

	go gracefullShutdown()

	r := http.NewServeMux()
	db, err := setUpDB(dsn)
	if err != nil {
		panic(err)
	}
	defer db.Close()

	s := Server{
		addres: address,
		router: r,
		db:     db,
	}

	s.setupRoutes()
	s.startServer()
}

func gracefullShutdown() {
	sigChannel := make(chan os.Signal, 1)

	signal.Notify(sigChannel, syscall.SIGTERM, syscall.SIGINT)
	<-sigChannel

	fmt.Println("Shutting down Server")
	os.Exit(0)
}

func setUpDB(dsn string) (*sql.DB, error) {
	db, err := sql.Open("pgx", dsn)
	if err != nil {
		return nil, fmt.Errorf("ошибка открытия БД: %w", err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	// Проверяем соединение простым запросом с использованием контекста
	if err := db.PingContext(ctx); err != nil {
		return nil, fmt.Errorf("не удалось подключиться к БД: %w", err)
	}
	fmt.Println("Успешно подключились к PostgreSQL!")

	queryCreateType := `
	DO $$ 
	BEGIN
		IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
			CREATE TYPE user_role AS ENUM ('USER', 'ADMIN');
		END IF;
	END$$;`

	queryCreateTable := `
	CREATE TABLE IF NOT EXISTS users_auth (
		id SERIAL PRIMARY KEY,
		login TEXT NOT NULL,
		password TEXT NOT NULL,
		role user_role NOT NULL
	);`

	_, err = db.ExecContext(ctx, queryCreateType)
	if err != nil {
		return nil, fmt.Errorf("ошибка создания enum: %w", err)
	}

	_, err = db.ExecContext(ctx, queryCreateTable)
	if err != nil {
		return nil, fmt.Errorf("ошибка создания таблицы: %w", err)
	}
	fmt.Println("Таблица users готова")

	return db, nil
}

func (s *Server) setupRoutes() {
	fmt.Println("Setting up Routes...")

	s.router.HandleFunc("POST /auth/register", s.wrapHandler(handlers.Register))
	s.router.HandleFunc("POST /auth/login", s.wrapHandler(handlers.Login))

	fmt.Println("Routes have been successfully set up")
}

func (s *Server) wrapHandler(handler func(http.ResponseWriter, *http.Request, *sql.DB)) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		handler(w, r, s.db)
	}
}

func (s *Server) startServer() {
	fmt.Println("Starting server...")
	s.server = &http.Server{
		Addr:    s.addres,
		Handler: enableCORS(s.router),
	}
	s.server.ListenAndServe()
}

func enableCORS(h http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		h.ServeHTTP(w, r)
	})
}
