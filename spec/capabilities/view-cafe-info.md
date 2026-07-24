# Capability: View Cafe Info (About, Gallery, Location/Hours/Contact)

## What It Does
A visitor reads the cafe's story, browses a photo gallery, and finds the address, hours, phone, email, and social links.

## Inputs
| Input | Type | Source | Required |
|-------|------|--------|----------|
| (none - read-only page loads) | - | Browser navigation to `/app`, `/app/gallery`, `/app/location` | - |

## Outputs
| Output | Type | Destination |
|--------|------|-------------|
| Cafe info JSON | JSON (`GET /api/cafe-info`) | React Home/About + Location pages |
| Gallery images | Static bundled placeholder list | React Gallery page |

## External Calls
| System | Operation | On Failure |
|--------|-----------|------------|
| SQLite / static config (via `GET /api/cafe-info`) | Return static about/hours/address/contact content | Return 500 envelope; frontend shows a human error banner + retry button |
| Placeholder image host | Gallery `<img>` load | `onError` swaps to a bundled local fallback placeholder image |

## Business Rules
- Gallery images are a fixed, bundled placeholder set (not owner-managed in this project) - no DB table, no CRUD.
- Hours/address/phone/email/socials all come from one `GET /api/cafe-info` call so the value appears in exactly one place in the UI (no dual-representation).

## Success Criteria
- [ ] `GET /api/cafe-info` returns name/tagline/about/address/hours/phone/email/socials.
- [ ] The Home/About page renders the hero, tagline, and story copy.
- [ ] The Gallery page renders a responsive grid of placeholder images with alt text; a broken image falls back gracefully.
- [ ] The Location/Hours/Contact-info section renders address, hours table, phone (tel: link), email (mailto: link), and social links (open in new tab).
- [ ] All of the above render correctly at both desktop and mobile (375px) widths.
