# Access Control Matrix — Railway Ticket Booking System

**Version:** Access Control Matrix v1.0  
**Status:** Design baseline (planning)  
**Sources:** `docs/requirements/SRS.md` §2.2 (PERM-001–PERM-013), `docs/api/API_DESIGN.md` §4, `docs/domain/BUSINESS_RULES.md` §4.3, `docs/security/SECURITY_DESIGN.md`  
**Scope note:** Restates approved permissions per endpoint and screen. Adds no permission.

---

## 1. Capability matrix (from SRS)

| PERM | Capability | Guest | Passenger | Operator | Admin |
|---|---|:-:|:-:|:-:|:-:|
| PERM-001 | Search trains | ✓ | ✓ | ✓ | ✓ |
| PERM-002 | Register passenger account | ✓ | — | — | — |
| PERM-003 | Log in | ✓ | ✓ | ✓ | ✓ |
| PERM-004 | Book tickets | — | ✓ | — | — |
| PERM-005 | View own bookings | — | ✓ | — | — |
| PERM-006 | View all bookings | — | — | ✓ | ✓ |
| PERM-007 | Create/update trains and fares | — | — | ✓ | ✓ |
| PERM-008 | Change train capacity | — | — | — | — |
| PERM-009 | Manage users and roles | — | — | — | ✓ |
| PERM-010 | Manually create/amend bookings | — | — | — | — |
| PERM-011 | Cancel / in-product refund | — | — | — | — |
| PERM-012 | Join waitlist | — | — | — | — |
| PERM-013 | Automatic refund | — | — | — | — |

---

## 2. Endpoint matrix

| Endpoint | Guest | Passenger | Operator | Admin | Denial result | PERM |
|---|:-:|:-:|:-:|:-:|---|---|
| `GET /api/v1/trains` | ✓ | ✓ | ✓ | ✓ | — | 001 |
| `GET /api/v1/trains/{trainId}` | ✓ | ✓ | ✓ | ✓ | — | 001 |
| `GET /api/v1/trains/{trainId}/availability` | ✓ | ✓ | ✓ | ✓ | — | 001 |
| `POST /api/v1/bookings` | 401 | ✓ | 403 | 403 | `UNAUTHENTICATED` / `FORBIDDEN` | 004 |
| `GET /api/v1/bookings` | 401 | Own only | All | All | — | 005, 006 |
| `GET /api/v1/bookings/{bookingId}` | 401 | Own (else 404) | Any | Any | `NOT_FOUND` for other owner | 005, 006 |
| `POST /api/v1/trains` | 401 | 403 | ✓ | ✓ | `FORBIDDEN` | 007 |
| `PATCH /api/v1/trains/{trainId}` | 401 | 403 | ✓ (no capacity) | ✓ (no capacity) | `CAPACITY_CHANGE_FORBIDDEN` for capacity | 007, 008 |
| `POST /api/v1/admin/users` | 401 | 403 | 403 | ✓ | `FORBIDDEN` | 009 |
| `PATCH /api/v1/admin/users/{userId}/role` | 401 | 403 | 403 | ✓ | `FORBIDDEN` | 009 |
| `POST /api/v1/payments/sslcommerz/ipn` | Provider only (verified hash) | | | | `PROVIDER_VERIFICATION_FAILED` | — |
| `POST /api/v1/payments/sslcommerz/callback` | Provider only (verified hash) | | | | `PROVIDER_VERIFICATION_FAILED` | — |
| `/api/auth/*` | Better Auth (register, login, logout, session) | | | | Library responses | 002, 003 |

No endpoint exists for PERM-008 (capacity), PERM-010–PERM-013; their absence is verified by TC-058–TC-065.

---

## 3. Screen access (UX only; server decides)

| Screen | Guest | Passenger | Operator | Admin |
|---|:-:|:-:|:-:|:-:|
| SCR-001–SCR-003 search and train details | ✓ | ✓ | ✓ | ✓ |
| SCR-004 sign in, SCR-005 registration | ✓ | — | — | — |
| SCR-006–SCR-012 booking, payment, outcome, history | — | ✓ | — | — |
| SCR-013 staff landing, SCR-014/015 train management, SCR-016 booking administration | — | — | ✓ | ✓ |
| SCR-017 user and role management | — | — | — | ✓ |

Hidden menus are never a security control; every request is checked on the server (SEC-05).

---

## 4. Enforcement order per request

1. Validate session (or verify provider hash for payment endpoints).
2. Read the persisted role.
3. Check the endpoint matrix above.
4. Check ownership for passenger booking reads.
5. Validate input strictly, then call the application service.
