# The Corner Cup - Demo Cafe Website

> **All commands below run from the repo root** (this directory - there is no subdirectory to `cd` into, except where a command explicitly says `cd frontend`).

A public-facing website for a demo/prototype cafe (menu, gallery, about, location/hours/contact, contact form) plus a lightweight password-protected admin page for the owner to manage menu content. Built with a Python/FastAPI backend, SQLite database, and a React (Vite) frontend served from the same origin.

**Current status: Phase 1 complete.** The public site (menu, gallery, about, location/hours/contact-info, and a styled-but-not-yet-wired contact form) is live. The admin page and the contact form's backend wiring land in Phase 2.

## Prerequisites

- Python 3.11+ and [`uv`](https://docs.astral.sh/uv/)
- Node.js 20+ and `pnpm`

## One-time setup

```bash
# from the repo root
cp .env.example .env   # no secrets required for Phase 1 - no LLM/AI key needed
uv sync
uv run alembic upgrade head
uv run alembic current   # should print a revision hash, not blank output
uv run python -m cafe_app.seed   # seeds 4 placeholder categories with menu items
```

```bash
cd frontend
pnpm install
pnpm build
```

## Run the app

```bash
# from the repo root
uv run python -m src
```

Open **http://localhost:8001/app/** in your browser.

- `/app/` - Home / About
- `/app/menu` - categorized menu (real data from the DB)
- `/app/gallery` - photo gallery
- `/app/location` - address, hours, phone, email, socials
- `/app/contact` - contact form (Phase 1: shows a labelled "not receiving messages yet" notice on submit - this is intentional, not a bug; wired for real in Phase 2)

There is no `/app/admin` yet - it is built in Phase 2.

## Running tests

Backend (pytest, against a real SQLite DB - SQLite is this project's production database, so no driver substitution applies):

```bash
uv run pytest tests/ -q
```

Frontend end-to-end (Playwright, against the live single-origin server at `:8001/app/`):

```bash
# one-time browser install
cd frontend
npx playwright install --with-deps chromium

# with the server already running (see "Run the app" above) in another terminal:
cd frontend
npx playwright test tests/e2e/ --reporter=line
```

## Project layout

```
src/cafe_app/           FastAPI app, DB models, config, seed script
  api/                  routers: menu.py, cafe_info.py
  db/                   SQLAlchemy models + session
  domain/                Pydantic response schemas
  observability/        structured stdout request logging
alembic/                 DB migrations (SQLite)
frontend/                 React + Vite + Tailwind SPA (builds to frontend/dist, served at /app)
tests/unit, tests/integration   backend tests (pytest)
frontend/tests/e2e        Playwright smoke tests
spec/                     product/architecture/roadmap spec (source of truth for what's built)
```

## Configuration (`.env`)

See `.env.example` for all variables. None are required to run Phase 1 - defaults work out of the box. `CAFE_SESSION_SECRET_KEY` and `CAFE_DEFAULT_ADMIN_USERNAME`/`CAFE_DEFAULT_ADMIN_PASSWORD` are used starting Phase 2 (admin login) - change the default password after first login once Phase 2 ships.

## What's real vs. stubbed in Phase 1

| Feature | Status |
|---|---|
| Menu (categories + items, photos, prices, descriptions) | **Real** - served from SQLite via `GET /api/menu` |
| Gallery | **Real** - static placeholder photo grid |
| About / Home | **Real** - served via `GET /api/cafe-info` |
| Location / Hours / Contact info | **Real** - served via `GET /api/cafe-info` |
| Contact form | Visually complete + client-validated; submission shows a **clearly-labelled "coming soon" notice** instead of saving (Phase 2 wires this for real) |
| Admin login + menu CRUD + message review | **Not built yet** - Phase 2. No `/admin` route exists in Phase 1. |
