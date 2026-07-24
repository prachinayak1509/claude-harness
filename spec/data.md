# Data Model

---

## Storage Technology

SQLite (file-based), accessed via SQLAlchemy 2.0 (declarative `Mapped` models) and versioned with Alembic migrations. Chosen because it is the user's stated preference and fits the "low-cost hosting, small local-cafe traffic" constraint - no separate DB server to run.

## Entities

### Entity: Category

Groups menu items (e.g. Coffee, Pastries, Breakfast, Lunch). Phase 1: seeded read-only. Phase 2: owner-managed via admin CRUD.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | integer | yes | Primary key |
| name | string(80) | yes | Category name, unique |
| display_order | integer | yes | Sort order on the public menu page (default 0) |
| created_at | datetime | yes | Row creation timestamp |
| updated_at | datetime | yes | Last-modified timestamp |

### Entity: MenuItem

A single menu item shown under its category.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | integer | yes | Primary key |
| category_id | integer (FK -> Category.id) | yes | Category this item belongs to |
| name | string(120) | yes | Item name |
| description | text | no | Short description shown under the name |
| price_cents | integer | yes | Price in integer cents (avoids float rounding; rendered as `$X.YY`) |
| image_url | string(500) | no | Placeholder/stock photo URL; null renders the fallback placeholder |
| is_available | boolean | yes | Default true; false items are hidden from the public menu |
| display_order | integer | yes | Sort order within its category (default 0) |
| created_at | datetime | yes | Row creation timestamp |
| updated_at | datetime | yes | Last-modified timestamp |

### Entity: ContactMessage (Phase 2)

A message submitted via the public contact form.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | integer | yes | Primary key |
| name | string(120) | yes | Sender's name |
| email | string(255) | yes | Sender's email (format-validated) |
| message | text | yes | Message body (1-2000 chars) |
| created_at | datetime | yes | Submission timestamp |

### Entity: AdminUser (Phase 2)

A cafe-owner admin account. At least one is seeded on first run.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | integer | yes | Primary key |
| username | string(60) | yes | Unique login handle |
| password_hash | string(255) | yes | bcrypt hash - never plaintext, never logged |
| created_at | datetime | yes | Row creation timestamp |

### Relationships

- `Category` 1 --- N `MenuItem` (a category has many items; deleting a category is blocked or cascades per admin UX decision - Phase 2 blocks delete while items exist and surfaces an inline error, forcing the owner to reassign/delete items first).
- `MenuItem.category_id` is a required foreign key - a menu item always belongs to exactly one category.
- `ContactMessage` and `AdminUser` have no foreign-key relationships to other entities.

## Data Lifecycle

- `Category` / `MenuItem`: created by the Phase-1 seed script (placeholder demo data) and thereafter fully owner-managed via Phase-2 admin CRUD. No automatic archival - the owner deletes what they no longer want.
- `ContactMessage`: created by a public form submission; never updated; never automatically deleted (the owner can review/clear via a future phase - not in scope now).
- `AdminUser`: the default account is seeded once on first `alembic upgrade head` + app boot if no admin user exists yet; the owner is expected to change the password via the documented default credentials (no in-app "change password" flow in Phase 2 - noted as a future improvement).

## Sensitive Data

- `AdminUser.password_hash` - bcrypt hash only, never the plaintext password; never logged; never returned by any API response.
- `ContactMessage.email` - visitor PII; only ever readable via the authenticated `/api/admin/messages` route, never exposed on a public endpoint.
- The admin session cookie is signed (not just an opaque flag) using a `SESSION_SECRET_KEY` from `.env`, never hardcoded, never logged.
