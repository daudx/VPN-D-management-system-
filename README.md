# VPN Management App

A hybrid application with a FastAPI backend (running in Docker) and a React frontend (running locally).

## Project Structure

- **backend/**: FastAPI application (Python)
- **frontend/**: React application (Vite)
- **docker-compose.yml**: Orchestrates the Backend and PostgreSQL database.

## Prerequisites

- Docker Desktop installed and running.
- Node.js (for running the frontend locally).

## How to Run

### 1. Start Backend & Database (Docker)

Run the following command in the root directory:

```bash
docker compose up -d backend postgres
```

The backend API will be available at `http://localhost:8000`.
Documentation: `http://localhost:8000/docs`.

### 2. Start Frontend (Local)

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install  # only the first time
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### 3. Login

Use the following default credentials to log in:
- **Email:** `admin@vpn.local`
- **Password:** `admin123`

## Development Notes

- **Backend Changes**: If you modify backend code, the Docker container uses volumes so many changes will reload automatically. If you add new dependencies, rebuild:
  ```bash
  docker compose build backend
  docker compose up -d backend
  ```

- **Frontend Changes**: Changes to the frontend code will hot-reload instantly since it's running locally.
