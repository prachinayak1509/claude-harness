# Capability: Submit Contact Message

## What It Does
A visitor sends a name/email/message via the public contact form; the message is stored for the admin to review. A hidden honeypot field silently discards bot submissions.

## Inputs
| Input | Type | Source | Required |
|-------|------|--------|----------|
| name | string (1-120 chars) | Contact form | yes |
| email | string (valid email format) | Contact form | yes |
| message | string (1-2000 chars) | Contact form | yes |
| website (honeypot) | string, expected empty | Hidden form field | no (bots that fill it are silently dropped) |

## Outputs
| Output | Type | Destination |
|--------|------|-------------|
| `ContactMessage` row | DB row | SQLite |
| Submission confirmation | JSON (`POST /api/contact`) | React Contact page (success/error UI state) |

## External Calls
| System | Operation | On Failure |
|--------|-----------|------------|
| SQLite (via SQLAlchemy) | INSERT ContactMessage | Return 500 envelope; frontend shows a human error banner, form values preserved |

## Business Rules
- Phase 1: the form is visually complete and client-side validated, but shows a clearly-labelled "not receiving messages yet" notice instead of calling the API - this is the one intentional Phase-1 stub.
- Phase 2: real submission. If `website` (honeypot) is non-empty, respond 200 as if successful but do NOT write a row (never reveal to the bot that it was caught).
- Server-side validates name/email/message even though the client also validates (never trust client-only validation).

## Success Criteria
- [ ] Phase 1: submitting valid input shows the labelled "not receiving messages yet" notice; no network call is made; the notice is clearly not an error/bug.
- [ ] Phase 2: submitting valid input stores a `ContactMessage` row and shows a success state.
- [ ] Phase 2: a non-empty honeypot field returns success but no row is written.
- [ ] Phase 2: missing/invalid name, email, or message returns 422 with per-field inline errors, and the UI displays them next to the offending field.
