# API

---

## API Style

REST (JSON over HTTP), served by FastAPI. Every response uses the envelope `{"data": ..., "error": null}` on success or `{"data": null, "error": {"code": ..., "message": ...}}` on failure (per `harness/patterns/project-layout.md` `api/_common.py` convention).

## Endpoints (Phase 1 - real)

### `GET /api/menu`

**Purpose:** Return every visible category with its available menu items, ordered for the public menu page.

**Request:** none (no query params in Phase 1).

**Response:**
```json
{
  "data": {
    "categories": [
      {
        "id": 1,
        "name": "Coffee",
        "items": [
          {
            "id": 10,
            "name": "Cappuccino",
            "description": "Double espresso, steamed milk, deep foam.",
            "price": 4.50,
            "image_url": "https://images.unsplash.com/photo-...",
            "is_available": true
          }
        ]
      }
    ]
  },
  "error": null
}
```

**Error cases:**
| Status | Condition |
|--------|-----------|
| 500 | Database unreachable/corrupt |

Note: an empty `categories: []` array is a valid 200 response (not an error) - the frontend renders the "Menu coming soon" empty state for it.

### `GET /api/cafe-info`

**Purpose:** Return static about/hours/location/contact placeholder content for the About and Location/Hours/Contact sections.

**Response:**
```json
{
  "data": {
    "name": "The Corner Cup",
    "tagline": "Your neighborhood cafe",
    "about": "Founded in ... (placeholder story copy)",
    "address": "123 Placeholder St, Sample City, ST 00000",
    "hours": [{"day": "Mon-Fri", "open": "07:00", "close": "18:00"}, {"day": "Sat-Sun", "open": "08:00", "close": "16:00"}],
    "phone": "(555) 010-0100",
    "email": "hello@example-cafe.test",
    "socials": {"instagram": "https://instagram.com/example", "facebook": "https://facebook.com/example"}
  },
  "error": null
}
```

**Error cases:**
| Status | Condition |
|--------|-----------|
| 500 | Unexpected server error |

## Endpoints (Phase 2 - to be built)

### `POST /api/contact`

**Purpose:** Store a visitor's contact-form submission; silently discard spam via a honeypot field.

**Request:**
```json
{
  "name": "string, 1-120 chars, required",
  "email": "string, valid email format, required",
  "message": "string, 1-2000 chars, required",
  "website": "string, optional honeypot - must arrive empty; a non-empty value is silently accepted (200) but never stored"
}
```

**Response:**
```json
{"data": {"submitted": true}, "error": null}
```

**Error cases:**
| Status | Condition |
|--------|-----------|
| 422 | Missing/invalid name, email, or message (per-field inline error messages) |
| 500 | Database write failure |

### `POST /api/admin/login`

**Request:** `{"username": "string", "password": "string"}`
**Response:** `{"data": {"username": "string"}, "error": null}` + sets a signed session cookie
**Error cases:** 401 invalid credentials; 422 missing fields

### `POST /api/admin/logout`

**Response:** `{"data": {"logged_out": true}, "error": null}` + clears the session cookie

### `GET /api/admin/session`

**Response:** `{"data": {"username": "string"}, "error": null}` if authenticated; `{"data": null, "error": {"code": "UNAUTHENTICATED", "message": "..."}}` (401) otherwise

### `POST /api/admin/categories` / `PUT /api/admin/categories/{id}` / `DELETE /api/admin/categories/{id}`

**Purpose:** Create/edit/delete a category (auth required).
**Request (POST/PUT):** `{"name": "string, 1-80 chars", "display_order": "int, optional"}`
**Error cases:** 401 not authenticated; 422 invalid name; 409 delete blocked while items reference the category; 404 unknown id

### `POST /api/admin/menu-items` / `PUT /api/admin/menu-items/{id}` / `DELETE /api/admin/menu-items/{id}`

**Purpose:** Create/edit/delete a menu item, including category assignment and photo URL (auth required).
**Request (POST/PUT):** `{"category_id": "int", "name": "string 1-120", "description": "string <=1000, optional", "price": "number > 0", "image_url": "string url, optional", "is_available": "bool, default true", "display_order": "int, optional"}`
**Error cases:** 401 not authenticated; 422 invalid field (inline per-field messages); 404 unknown category_id or item id

### `GET /api/admin/messages`

**Purpose:** List all submitted contact messages, newest first (auth required).
**Response:** `{"data": {"messages": [{"id": 1, "name": "...", "email": "...", "message": "...", "created_at": "..."}]}, "error": null}`
**Error cases:** 401 not authenticated

## Authentication

Phase 1: none (all public read routes). Phase 2: the `/api/admin/*` routes require a valid signed session cookie set by `POST /api/admin/login` (Starlette `SessionMiddleware`, secret from `.env`). Public routes (`/api/menu`, `/api/cafe-info`, `/api/contact`) never require authentication.
