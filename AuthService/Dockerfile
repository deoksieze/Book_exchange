FROM golang:1.24.1 as builder

WORKDIR /app
COPY . .
RUN go mod tidy
RUN go build -o auth-service main.go

FROM debian:bookworm-slim
WORKDIR /app
COPY --from=builder /app/auth-service .
EXPOSE 5000
ENTRYPOINT ["./auth-service"]
