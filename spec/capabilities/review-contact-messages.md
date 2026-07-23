# Capability: Review Contact Messages (Phase 2)

## What It Does
The authenticated owner views all messages visitors have submitted via the public contact form, newest first.

## Inputs
| Input | Type | Source | Required |
|-------|------|--------|----------|
| (none - authenticated page load) | - | Admin dashboard Messages tab | - |

## Outputs
| Output | Type | Destination |
|--------|------|-------------|
| List of `ContactMessage` rows | JSON (`GET /api/admin/messages`) | Admin dashboard Messages tab |

## External Calls
| System | Operation | On Failure |
|--------|-----------|------------|
| SQLite | SELECT ContactMessage ORDER BY created_at DESC | 500 envelope; admin UI shows a human error banner + retry |

## Business Rules
- Requires an authenticated session (see Admin Authentication) - contact messages (visitor PII: name/email) are never exposed on any public route.
- Zero messages is a valid state - render a "No messages yet" empty state, not a blank page.

## Success Criteria
- [ ] A message submitted via the public Contact form (Phase 2) appears in the admin Messages tab, newest first.
- [ ] With zero messages, the tab shows a "No messages yet" empty state.
- [ ] Requesting `GET /api/admin/messages` while logged out returns 401 and the UI redirects to login.
