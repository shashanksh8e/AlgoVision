# AlgoVision

A premium full-stack DSA learning platform with real-time visualizations, step-by-step tracing, rich educational content, and JWT-authenticated progress tracking.

![AlgoVision](https://img.shields.io/badge/React-18-61DAFB) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791)

## Features

- **10 curated algorithms**: Bubble, Merge, Quick, Selection, Insertion Sort; Binary & Linear Search; BFS, DFS, Dijkstra
- **Premium UI**: Dark theme, glassmorphism, Framer Motion animations
- **Visualizers**: Play / Pause / Step / Restart, speed control, custom input
- **Education**: What/why/applications, step-by-step guides, dry runs, complexity analysis
- **Auth & progress**: JWT signup/login, dashboard, completed topics, recently viewed

## Tech Stack

| Layer      | Technology                          |
|-----------|--------------------------------------|
| Frontend  | React, Vite, Tailwind CSS, Framer Motion |
| Backend   | Python FastAPI                       |
| Database  | PostgreSQL                           |
| Auth      | JWT (python-jose + bcrypt)           |

## Project Structure

```
algo/
├── frontend/          # React + Vite app
├── backend/           # FastAPI API
├── docker-compose.yml # Local PostgreSQL
└── README.md
```

## Quick Start (Local)

### 1. Database

```bash
docker compose up -d
```

### 2. Backend

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
copy .env.example .env   # Windows
# cp .env.example .env   # macOS/Linux
```

By default, `.env` uses **SQLite** (`sqlite:///./algovision.db`) so you can run without Docker. For PostgreSQL, start Docker and set `DATABASE_URL` to the Postgres connection string in `.env`.

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs: http://localhost:8000/docs

### 3. Frontend

```bash
cd frontend
npm install
copy .env.example .env   # optional; Vite proxy handles /api in dev
npm run dev
```

Open http://localhost:5173

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SECRET_KEY` | JWT signing secret |
| `CORS_ORIGINS` | Comma-separated frontend URLs |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend URL (empty in dev uses Vite proxy) |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register |
| POST | `/api/auth/login/json` | Login (JSON body) |
| GET | `/api/auth/me` | Current user |
| GET | `/api/progress/dashboard` | Dashboard stats |
| PUT | `/api/progress` | Update progress |
| POST | `/api/progress/view/{id}` | Record recent view |

## Deployment

### Frontend → Vercel

1. Import the `frontend` folder as a Vercel project
2. Set `VITE_API_URL` to your Render API URL (e.g. `https://algovision-api.onrender.com`)
3. Build command: `npm run build`, Output: `dist`

### Backend → Render

1. Create a **PostgreSQL** database on Render
2. Create a **Web Service** from `backend/`
3. Set environment variables:
   - `DATABASE_URL` (from Render Postgres)
   - `SECRET_KEY` (generate a strong random string)
   - `CORS_ORIGINS` = your Vercel URL
4. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

See `backend/render.yaml` for a blueprint reference.

### Database

Tables are created automatically on API startup via SQLAlchemy. Manual schema: `backend/schema.sql`.

## Algorithms

| ID | Topic |
|----|-------|
| `bubble-sort` | Sorting |
| `merge-sort` | Sorting |
| `quick-sort` | Sorting |
| `selection-sort` | Sorting |
| `insertion-sort` | Sorting |
| `binary-search` | Searching |
| `linear-search` | Searching |
| `bfs` | Graph traversal |
| `dfs` | Graph traversal |
| `dijkstra` | Shortest path |

## License

MIT — portfolio and educational use.
"# AlgoVision" 
