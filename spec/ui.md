# UI

---

## UI Type

Responsive public web site (React SPA, served as a static build at `/app`) plus a password-protected admin dashboard (Phase 2, under `/app/admin`).

## Views / Screens

### Screen: Home / About

**Purpose:** First impression - warm cafe branding, short story, links into Menu/Gallery/Contact.
**Key elements:** Hero section (placeholder photo + tagline from `GET /api/cafe-info`), short "our story" copy, nav to other pages, footer with hours/address summary.
**Actions available:** Navigate to Menu, Gallery, Contact.

### Screen: Menu

**Purpose:** Browse the categorized menu.
**Key elements:** One section per category (from `GET /api/menu`), each item as a card: photo (with `onError` fallback placeholder), name, price, description. Loading skeleton while fetching; "Menu coming soon" empty state if `categories` is empty; human error message + retry button on fetch failure.
**Actions available:** Scroll/browse only in Phase 1 (no filtering/search - out of scope for Phase 1).

### Screen: Gallery

**Purpose:** Show the cafe's ambiance/interior/food via placeholder photos.
**Key elements:** Responsive image grid (static placeholder image list bundled with the frontend - not DB-backed, per the brief's admin scope), each image with alt text.
**Actions available:** None beyond viewing (no lightbox required for Phase 1).

### Screen: Location / Hours / Contact-info

**Purpose:** Practical info - where, when, how to reach the cafe.
**Key elements:** Address, hours table, phone, email, social links - all from `GET /api/cafe-info`.
**Actions available:** Click-to-call/email links; social links open in a new tab.

### Screen: Contact

**Purpose:** Let a visitor send a message.
**Key elements:** Form (name, email, message) with a visually-hidden honeypot field (`website`, `aria-hidden`, tab-index -1, off-screen via CSS - never `display:none` alone, so real spam bots that check computed style are still caught but screen-reader users are unaffected); client-side inline validation (required fields, email format, message length).
**Actions available (Phase 1):** Fill in the form; on submit, client-side validation runs, then a clearly-labelled banner reads "We're not receiving messages yet - check back soon!" instead of a network call - so a visitor is never left wondering if it worked or broke.
**Actions available (Phase 2):** Real submit to `POST /api/contact`; success state ("Thanks - we'll get back to you") or inline field errors on 422.

### Screen: Admin Login (Phase 2)

**Purpose:** Owner authentication.
**Key elements:** Username + password fields, inline error on invalid credentials, "stay logged in" is automatic (session cookie persists across visits until logout).
**Actions available:** Log in; on success, redirect to the admin dashboard.

### Screen: Admin Dashboard (Phase 2)

**Purpose:** Manage menu content and review messages.
**Key elements:** Category list (create/edit/delete, inline validation, delete blocked with a clear message while items exist), menu-item list per category (create/edit/delete with photo URL + category picker, inline validation), a Messages tab listing submitted contact messages newest-first.
**Actions available:** Full CRUD on categories/items; view messages; log out.

## Error States

- **Empty:** "Menu coming soon - check back soon!" (Menu page, zero categories); "No messages yet" (Admin Messages tab).
- **Loading:** skeleton placeholder cards on Menu/Gallery while fetching; disabled submit button + spinner on form submit.
- **Error:** human-readable banner ("Couldn't load the menu right now - please try again") with a retry action; inline per-field validation errors on both the Contact form and admin forms (never a raw stack trace or generic "Error").
- **Ideal:** fully populated menu/gallery/about/contact-info pages; a submitted contact message confirmed; admin CRUD operations confirmed with a success toast.

## Tech Stack

React 19 + TypeScript + Vite 6, React Router for client-side navigation, Tailwind CSS v4 for styling (warm cafe palette: cream/off-white background, deep brown + terracotta accents, a serif display font for headings paired with a clean sans body font), served as a static build mounted by FastAPI at `/app` (single-origin: `http://localhost:8001/app/`). Playwright for headless E2E smoke tests (`frontend/tests/e2e/`).
