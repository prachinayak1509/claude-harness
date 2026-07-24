# Architecture

---

## System Overview

A single FastAPI backend serves both the JSON API and the built React (Vite) frontend as static files (single-origin deployment: `http://localhost:8001/app/`). SQLite is the only datastore. Visitors hit the public pages (menu, gallery, about, contact-info, contact form); the cafe owner authenticates into `/admin` (Phase 2) to manage menu content and read contact messages. There is no LLM/agent framework in this project - it is a plain content + CRUD site.

## Component Map

```
Browser (React SPA, built by Vite, served at /app)
    |  fetch("/api/...")
    v
FastAPI app (src/cafe_app)
    |-- api/menu.py         -> GET /api/menu
    |-- api/cafe_info.py    -> GET /api/cafe-info
    |-- api/contact.py      -> POST /api/contact                 (Phase 2)
    |-- api/admin_auth.py   -> POST/GET /api/admin/login|logout|session  (Phase 2)
    |-- api/admin_menu.py   -> CRUD /api/admin/categories|menu-items      (Phase 2)
    |-- api/admin_messages.py -> GET /api/admin/messages                  (Phase 2)
    v
SQLAlchemy models (db/models.py) <-> SQLite file (cafe.db)
```

## Layers

| Layer | Responsibility |
|-------|----------------|
| `api/` | FastAPI routers - request/response envelope, validation, auth dependency |
| `domain/` | Pydantic schemas for request/response bodies (typed boundary) |
| `db/` | SQLAlchemy 2.0 models + session factory |
| `auth/` | Password hashing + session-cookie auth (Phase 2) |
| `config/` | Pydantic Settings (env-driven config) |
| `observability/` | Structured stdout request/response logging |

## Data Flow

1. Trigger: a visitor's browser requests `http://localhost:8001/app/menu`.
2. The static SPA shell loads, then the Menu page component calls `GET /api/menu`.
3. FastAPI queries `Category` + `MenuItem` rows (ordered by `display_order`) and returns a nested JSON envelope.
4. The SPA renders categories and items; a missing/broken photo falls back to a placeholder image client-side.
5. Output: the rendered, categorized menu page.

(Phase 2 adds: contact-form submission -> `POST /api/contact` -> `ContactMessage` row; admin login -> session cookie -> protected CRUD/read routes.)

## External Dependencies

| Dependency | Purpose | Failure Mode |
|------------|---------|--------------|
| SQLite (file DB) | All persistence | App logs the DB error and the affected route returns a friendly 500 JSON envelope; app does not crash |
| Placeholder image CDN (e.g. Unsplash source URLs) | Menu/gallery photos | Client-side `onError` swaps to a local fallback placeholder image - never a broken-image icon |

## Stack

- **Language:** Python 3.12 (backend), TypeScript (frontend)
- **Project framework:** None - this is a plain CRUD/content site, no LLM or agent graph
- **LLM provider + model:** None - no AI/LLM feature in this project (explicitly out of scope per the brief)
- **Backend:** FastAPI
- **Database + ORM:** SQLite + SQLAlchemy 2.0 (declarative, `Mapped` types) + Alembic migrations
- **Frontend:** React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + React Router
- **Dependency management:** uv (Python) / pnpm (TypeScript)

| Key library | Version | Purpose |
|-------------|---------|---------|
| fastapi | ^0.115 | HTTP API framework |
| sqlalchemy | ^2.0 | ORM |
| alembic | ^1.13 | migrations |
| pydantic-settings | ^2.6 | env-driven config |
| passlib[bcrypt] | ^1.7 | admin password hashing (Phase 2) |
| itsdangerous | ^2.2 | signed session cookies (Phase 2, via Starlette SessionMiddleware) |
| react | ^19 | frontend UI |
| react-router-dom | ^6 | client-side routing |
| vite | ^6 | frontend build/dev server |
| tailwindcss | ^4 | utility CSS |
| @playwright/test | latest | headless E2E smoke tests |

**Avoid:** no ORM repository-pattern indirection (direct SQLAlchemy queries in route handlers per `harness/patterns/code.md`); no raw SQL strings (ORM column expressions only); no server-rendered templates (this is a pure SPA + JSON API); no file-upload storage in Phase 2 (image URLs only, per the `> **Assumed:**` in `spec/roadmap.md`).

> **Assumed:** SQLite is used as-is (a single file, `cafe.db`) with no separate "test" database engine swap - tests run against a temporary SQLite file per test session, which IS the production driver (no PostgreSQL substitution concern applies here, since SQLite is the user's chosen production DB).

> **Assumed:** Session-cookie auth (Starlette `SessionMiddleware`, signed with a secret from `.env`) is used for the admin realm rather than JWT - it is the simplest mechanism that satisfies "stay logged in across visits" for a low-traffic single-admin demo.

## Deployment Model

A single long-running process: `uv run python -m src` starts the FastAPI app (Uvicorn) on port 8001, which serves `GET /api/*` JSON routes and mounts the Vite-built static frontend (`frontend/dist`) at `/app`. SQLite lives at a path configured via `.env` (`DATABASE_URL=sqlite:///./cafe.db`). No external services required.
