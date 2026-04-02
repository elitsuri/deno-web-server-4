# deno-web-server

> Deno Web Server: Secure web server built with Deno, Oak, and PostgreSQL

## ✨ Features
- JWT authentication with access + refresh tokens
- Role-based access control (admin/user)
- Full CRUD with pagination, search, and filtering
- Premium responsive UI with dark/light mode
- Real-time validation and error handling
- Docker Compose for one-command startup
- Comprehensive README with API documentation
- Database migrations with Alembic/Flyway

## 🧰 Tech Stack
TypeScript, Bun, Elysia, PostgreSQL, Drizzle ORM

## 🏗️ Architecture
Three-tier architecture: TypeScript, Bun backend, React/TypeScript frontend, PostgreSQL database. Containerized with Docker.

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- SQLite / PostgreSQL

### Setup

```bash
# Clone the repository
git clone https://github.com/elitsuri/deno-web-server
cd deno-web-server

# Copy environment variables
cp .env.example .env
```

### Run

```bash
docker compose up --build
```
