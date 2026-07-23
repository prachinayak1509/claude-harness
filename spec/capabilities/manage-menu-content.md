# Capability: Manage Menu Content (Phase 2)

## What It Does
The authenticated owner creates, edits, and deletes menu categories and items, including category assignment and photo URL.

## Inputs
| Input | Type | Source | Required |
|-------|------|--------|----------|
| Category name, display_order | form fields | Admin Categories form | name required |
| Item name, description, price, image_url, category_id, is_available, display_order | form fields | Admin Menu Items form | name, price, category_id required |

## Outputs
| Output | Type | Destination |
|--------|------|-------------|
| Created/updated/deleted `Category`/`MenuItem` rows | DB rows | SQLite |
| CRUD confirmation | JSON (`/api/admin/categories`, `/api/admin/menu-items`) | Admin dashboard (success toast / inline errors) |

## External Calls
| System | Operation | On Failure |
|--------|-----------|------------|
| SQLite | INSERT/UPDATE/DELETE Category, MenuItem | 422 inline field errors on invalid input; 409 on delete-category-with-items; 404 on unknown id |

## Business Rules
- All CRUD routes require an authenticated session (see Admin Authentication).
- Deleting a category that still has menu items is blocked (409) with a clear inline message telling the owner to reassign/delete items first.
- Price is entered as a decimal amount in the UI and stored as integer cents server-side.
- A change made in the admin dashboard is immediately reflected on the public Menu page (same DB, no cache).

## Success Criteria
- [ ] The owner can create a new category and it appears (in order) on the public Menu page.
- [ ] The owner can create a menu item under a category with a photo URL, and it appears correctly formatted (price, description, photo) on the public Menu page.
- [ ] The owner can edit an existing item's name/price/description/photo/category and the public Menu page reflects the change.
- [ ] The owner can delete a menu item and it disappears from the public Menu page.
- [ ] Deleting a category that still has items is blocked with an inline "reassign or delete items first" message.
- [ ] Submitting invalid input (empty name, non-positive price, unknown category) shows an inline per-field error and does not write a row.
