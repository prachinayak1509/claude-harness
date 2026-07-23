# Capability: Admin Authentication (Phase 2)

## What It Does
The cafe owner logs into `/admin` with a username + password (individually hashed, not a single shared password); the session persists across visits until logout.

## Inputs
| Input | Type | Source | Required |
|-------|------|--------|----------|
| username | string | Login form | yes |
| password | string | Login form | yes |

## Outputs
| Output | Type | Destination |
|--------|------|-------------|
| Signed session cookie | HTTP cookie | Browser (persists across visits) |
| Auth confirmation | JSON (`POST /api/admin/login`, `GET /api/admin/session`) | React admin app (route guard) |

## External Calls
| System | Operation | On Failure |
|--------|-----------|------------|
| SQLite | SELECT AdminUser by username; bcrypt verify | 401 with a generic "invalid username or password" message (never reveal which field was wrong) |

## Business Rules
- Passwords are stored only as bcrypt hashes; the plaintext is never logged, echoed, or persisted.
- On first `alembic upgrade head` + app boot, if zero `AdminUser` rows exist, seed exactly one default admin account; the default username/password is documented in the README and `.env.example` (as a placeholder value, not a real secret) so the owner knows to change it.
- Session cookie is signed with a `SESSION_SECRET_KEY` from `.env` (never hardcoded); logging out clears it; all `/api/admin/*` routes except `/login` require a valid session.

## Success Criteria
- [ ] Logging in with the seeded default credentials succeeds and sets a session cookie.
- [ ] Reloading the page (or a new browser tab to the same session) keeps the owner logged in - session persists across visits.
- [ ] Logging in with wrong credentials returns 401 with a generic inline error, never revealing which field was wrong.
- [ ] Visiting a protected admin page while logged out redirects to the login page.
- [ ] Logging out clears the session; a subsequent protected request is rejected with 401.
