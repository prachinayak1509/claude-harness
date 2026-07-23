# Roadmap

---

## What This Project Does

A public-facing, responsive website for a generic/demo cafe: a categorized menu with photos/prices/descriptions, a photo gallery, an about/story page, location/hours/contact info, and a contact form. A lightweight password-protected admin page lets the cafe owner manage menu content (categories + items, including photos) and review submitted contact messages. This is a prototype/demo for small local-cafe traffic - good enough to show and iterate on, not hardened for production scale.

## Who Uses It

- **Visitors** (public, no login) - browse the menu, look at photos, read the cafe's story, find hours/location/contact info, and send a message via the contact form.
- **Cafe owner/admin** (username + password login) - logs into `/admin`, adds/edits/deletes menu categories and items (name, price, description, photo), and reviews contact messages submitted by visitors.

## Core Problem Being Solved

Replaces a cafe having no web presence (or a static, unmaintainable one) with a simple site the owner can keep current without touching code - update the menu and see visitor messages from one lightweight admin page.

## Success Criteria

- [ ] A visitor can view the full menu grouped by category, each item showing name, price, description, and photo (or a graceful fallback placeholder if the photo fails).
- [ ] A visitor can view the gallery, about/story, and location/hours/contact-info pages, and they render correctly and attractively on both desktop and mobile widths.
- [ ] A visitor can submit the contact form (name, email, message) and the message is stored and later visible to the admin; a honeypot field silently discards bot submissions.
- [ ] The owner can log in with a username + password (not a single shared password), stay logged in across visits, and fully manage menu categories/items (create/edit/delete, including photo and category assignment).
- [ ] The owner can view all submitted contact messages in the admin page.
- [ ] Empty/loading/error states are handled gracefully everywhere (e.g. "Menu coming soon" instead of a blank page; inline validation errors on forms).
## What This Project Does NOT Do (Out of Scope)

- No table reservations or booking of any kind.
- No online payments or ordering/checkout.
- No email sending (contact messages are stored and viewed in admin only - no outbound email).
- No multi-tenant support (one cafe, one admin realm).
- No public user accounts / visitor login - only the single admin realm authenticates.
- No image upload pipeline in Phase 1 - Phase 2 admin CRUD accepts an image URL (see the Assumed note in architecture.md) rather than building file-upload storage, to keep the demo scope tight.
- No production-hardening (rate limiting infra, CDN, horizontal scaling) - this is a demo/prototype for a few hundred visits/day.

## Key Constraints

- Stack is fixed by the user: Python + FastAPI backend, SQLite database, React (Vite) frontend.
- No LLM/AI dependency - this is a plain content + CRUD site. No `.env` LLM key is required.
- Must look great on mobile (responsive) - this is explicitly called out by the user as non-negotiable.
- Low-cost / low-infra hosting target - SQLite file DB, no external services required to run.
> **Assumed:** Menu item and gallery photos are placeholder/stock-style image URLs (e.g. Unsplash source URLs) - there is no real cafe, so no real photography exists. This is explicit in the brief.

## Phases of Development

> Phase 1 is the smallest first-time-right user-testable win: the full public site (menu, gallery, about, location/hours/contact-info, contact-form UI) rendering real, DB-backed menu content, responsive and polished on desktop and mobile. The contact form's backend wiring and the entire admin page (login + CRUD + message review) are visually-absent in Phase 1 (not exposed at all, not a visible stub) and are built for real in Phase 2 - nothing in Phase 1 looks unfinished because the not-yet-built admin surface simply is not linked anywhere in the public UI.

### Phase 1 - Public Cafe Site (menu, gallery, about, info)

- **Goal:** A visitor opens the site and can browse the categorized menu (real data from the DB, with photos/prices/descriptions), view the photo gallery, read the about/story page, see location/hours/contact-info, and see a fully-styled (non-functional-yet) contact form - all responsive and polished on desktop + mobile.
- **Independent slices (parallel build units):**
  - `backend-menu-api` (backend) - SQLAlchemy models (Category, MenuItem), Alembic initial migration, seed script with realistic placeholder cafe data (4 categories x 3-5 items each with placeholder photo URLs), `GET /api/menu` (categories with nested items) and `GET /api/cafe-info` (static about/hours/address/phone/email/socials content) endpoints, FastAPI app factory + static-file mount for the built frontend at `/app`, structured stdout request logging. Deps: none.
  - `frontend-public-site` (frontend) - Vite + React app: Home/About page, Menu page (fetches `GET /api/menu`, groups by category, renders price/description/photo with onError fallback placeholder image, and a friendly "Menu coming soon" empty state), Gallery page (static placeholder image grid), Location/Hours/Contact-info section, Contact page with a real-looking form (name/email/message + hidden honeypot field) that is visually complete and inline-validates client-side but shows a clearly-labelled "We are not receiving messages yet - check back soon" notice instead of submitting (Phase 2 wires the POST). Warm cafe visual style (typography, color palette), fully responsive, Tailwind. Playwright e2e smoke. Deps: `backend-menu-api` is a fixed API contract (spec/api.md) both slices build against concurrently; frontend does not wait for a live server to start building.
- **Key surfaces / files:**
  - Backend: `src/cafe_app/db/models.py`, `src/cafe_app/db/session.py`, `src/cafe_app/config/settings.py`, `src/cafe_app/api/menu.py`, `src/cafe_app/api/cafe_info.py`, `src/cafe_app/api/_common.py`, `src/cafe_app/api/__init__.py`, `src/cafe_app/seed.py`, `alembic/versions/0001_initial.py`, `tests/unit/`, `tests/integration/test_menu_api.py`
  - Frontend: `frontend/src/pages/*`, `frontend/src/components/*`, `frontend/src/api/client.ts`, `frontend/src/App.tsx`, `frontend/tests/e2e/smoke.spec.ts`
- **Gate command:** `uv run alembic upgrade head && uv run pytest tests/ -q` (backend), plus `cd frontend && pnpm build && npx playwright test tests/e2e/ --reporter=line` (frontend, run against the single-origin `uv run python -m src` server at `http://localhost:8001/app/`)
- **How the user tests it (handoff seed):** Run `uv run alembic upgrade head`, then `uv run python -m src.cafe_app.seed` once to seed placeholder menu data, then `cd frontend && pnpm build`, then `uv run python -m src` from the project root, then open `http://localhost:8001/app/`. Click through Home, Menu (see 4 categories with real priced items and photos), Gallery, and Contact - everything renders styled on desktop and at a narrow (mobile) width. Submitting the contact form shows the labelled "not receiving messages yet" notice (this is the one intentional non-functional stub - clearly labelled, never looks broken). There is no admin link anywhere in Phase 1 - that page does not exist yet.
### Phase 2 - Contact Backend + Admin (auth, menu CRUD, message review)

- **Goal:** The contact form actually stores messages, and the owner can log into `/admin`, manage menu categories/items (create/edit/delete, with photo + category assignment), and view submitted contact messages - turning Phase 1's labelled contact-form stub into a real feature and adding the admin realm end-to-end.
- **Independent slices (parallel build units):**
  - `backend-contact-and-auth` (backend) - ContactMessage + AdminUser models, Alembic migration, `POST /api/contact` (honeypot spam check, validation, stores message), password hashing (passlib/bcrypt), session-cookie auth (`POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/session`), first-run seed of one default admin account (documented in README/.env.example), `GET /api/admin/messages`. Deps: none (extends Phase 1's DB session/settings, does not touch Phase 1 files).
  - `backend-menu-crud` (backend) - authenticated create/update/delete routes for `/api/admin/categories` and `/api/admin/menu-items` (create/edit/delete + category re-assignment + photo URL), input validation with inline error messages. Deps: `backend-contact-and-auth` (needs the session-auth dependency to protect these routes).
  - `frontend-contact-wiring` (frontend) - wires the existing Phase-1 contact form to `POST /api/contact` with real inline validation errors and a real success/error state (replaces the Phase-1 "coming soon" notice). Deps: none beyond the fixed spec/api.md contract.
  - `frontend-admin` (frontend) - `/admin` login page (session persists via cookie across visits), protected admin dashboard: menu category/item management (list/create/edit/delete forms with inline validation) and a contact-messages list view. Deps: `backend-contact-and-auth` + `backend-menu-crud` for the live contract (frontend builds against the fixed spec/api.md contract concurrently, then is gated together with the backend slices once both sides land).
- **Key surfaces / files:**
  - Backend: `src/cafe_app/db/models.py` (extend), `src/cafe_app/auth/*`, `src/cafe_app/api/contact.py`, `src/cafe_app/api/admin_auth.py`, `src/cafe_app/api/admin_menu.py`, `src/cafe_app/api/admin_messages.py`, `alembic/versions/0002_contact_admin.py`, `tests/integration/test_contact_api.py`, `tests/integration/test_admin_auth.py`, `tests/integration/test_admin_crud.py`
  - Frontend: `frontend/src/pages/ContactPage.tsx` (extend), `frontend/src/pages/admin/*`, `frontend/src/api/adminClient.ts`, `frontend/tests/e2e/admin.spec.ts`
- **Gate command:** `uv run alembic upgrade head && uv run pytest tests/ -q` (backend), plus `cd frontend && pnpm build && npx playwright test tests/e2e/ --reporter=line` (frontend, single-origin `:8001/app/`)
- **How the user tests it (handoff seed):** Rebuild frontend, restart the server, open `http://localhost:8001/app/contact` and submit a message (real validation + success state). Open `http://localhost:8001/app/admin`, log in with the seeded default credentials (documented in README), add/edit/delete a menu item and category, and see the just-submitted contact message listed. Log out and back in - session behavior is correct (protected pages redirect to login when logged out).
