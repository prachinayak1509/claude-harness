# Capability: Browse Menu

## What It Does
A visitor views the full cafe menu grouped by category, each item showing name, price, description, and photo.

## Inputs
| Input | Type | Source | Required |
|-------|------|--------|----------|
| (none - read-only page load) | - | Browser navigation to `/app/menu` | - |

## Outputs
| Output | Type | Destination |
|--------|------|-------------|
| Categorized menu JSON | JSON (`GET /api/menu`) | React Menu page |
| Rendered menu page | HTML/DOM | Visitor's browser |

## External Calls
| System | Operation | On Failure |
|--------|-----------|------------|
| SQLite (via SQLAlchemy) | SELECT categories + items ordered by `display_order` | Return 500 envelope; frontend shows a human error banner + retry button |
| Placeholder image host | `<img>` load | `onError` swaps to a bundled local fallback placeholder image |

## Business Rules
- Only `is_available = true` items are returned/shown.
- Items are grouped by category and both categories and items are sorted by `display_order`.
- Zero categories is a valid state, not an error - render the "Menu coming soon" empty state.
- Price is stored as integer cents and rendered as `$X.YY`.

## Success Criteria
- [ ] `GET /api/menu` returns all seeded categories with their available items, correctly ordered.
- [ ] The Menu page renders every category as a section and every item as a card with name, price, description, and photo.
- [ ] A menu item with no/broken `image_url` renders the fallback placeholder image, never a broken-image icon.
- [ ] With zero categories, the page shows the "Menu coming soon" empty state, not a blank page or a crash.
- [ ] The page is fully readable and usable at both a desktop width and a narrow (375px) mobile width.
