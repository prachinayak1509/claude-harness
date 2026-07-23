# Capabilities Index

---

## Capabilities in This Project

| Capability | File | Phase |
|-----------|------|-------|
| Browse Menu | [browse-menu.md](browse-menu.md) | 1 |
| View Cafe Info (About, Gallery, Location/Hours/Contact) | [view-cafe-info.md](view-cafe-info.md) | 1 |
| Submit Contact Message | [submit-contact-message.md](submit-contact-message.md) | 1 (UI stub) / 2 (real) |
| Admin Authentication | [admin-authentication.md](admin-authentication.md) | 2 |
| Manage Menu Content | [manage-menu-content.md](manage-menu-content.md) | 2 |
| Review Contact Messages | [review-contact-messages.md](review-contact-messages.md) | 2 |

## How to Add a New Capability

Run `/zero-shot-build [description]` on the existing spec. The spec-writer will create a new file in this directory (`<name>.md`, no number prefix), update this index, flag dependencies on existing capabilities, and self-review that it fits the architecture and data model before returning.
