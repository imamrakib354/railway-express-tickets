# Security Design — Railway Ticket Booking System

**Version:** Security Design v1.0  
**Status:** Design baseline (planning). No security control is implemented yet.  
**Sources:** `docs/requirements/SRS.md` v2.0 (PERM-001–013, NFR-002, NFR-007), `docs/domain/BUSINESS_RULES.md`, `docs/architecture/SYSTEM_ARCHITECTURE.md`, ADR-0005/0006/0009, `docs/api/API_DESIGN.md`, `docs/database/TRANSACTION_STRATEGY.md`  
**Scope note:** Security controls and threat model only. Controls apply approved decisions; no new product behavior, dependency or infrastructure is introduced. Deferred items (AMB-011 rate limits/audit, AMB-013 refund tracking) stay deferred.

---

## 1. Assets

| ID | Asset | Why it matters |
|---|---|---|
| AS-01 | Train capacity (`trains.confirmedCount`) | Overselling breaks BINV-002 |
| AS-02 | Booking records and passenger names | Personal data; owner-only for passengers |
| AS-03 | Payment facts (`payments`, `providerTransactionId`) | Money correctness and idempotency |
| AS-04 | Sessions and password hashes (Better Auth) | Account takeover |
| AS-05 | Roles (`user.role`) | Privilege escalation |
| AS-06 | Secrets (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `SSLCOMMERZ_*`, `EMAIL_API_KEY`) | Full system compromise |

---

## 2. Trust boundaries

```mermaid
flowchart LR
    B["Browser (untrusted)"] -->|"HTTPS /api/* via Vercel rewrite"| W["Next.js client (Vercel)"]
    W -->|"HTTPS /api/v1, session cookie"| S["API server (Vercel)"]
    P["SSLCommerz (verified by hash)"] -->|"IPN / callback"| S
    S --> D[("MongoDB Atlas")]
    S --> E["Email provider"]
```

The client is never trusted for role, ownership, price, capacity, payment status or booking state.

---

## 3. Threat model

| ID | Threat | Target | Control |
|---|---|---|---|
| TH-01 | Two payments race for the last seats | AS-01 | SEC-10 |
| TH-02 | Replayed or duplicated IPN/callback | AS-03 | SEC-11 |
| TH-03 | Forged payment notification | AS-01, AS-03 | SEC-09 |
| TH-04 | Passenger reads another passenger's booking (IDOR) | AS-02 | SEC-04 |
| TH-05 | User sends `role`, `status`, `capacity`, `confirmedCount`, `bookingReference` | AS-05, AS-01 | SEC-05, SEC-06 |
| TH-06 | Forged client-side role claim | AS-05 | SEC-03 |
| TH-07 | Cross-site request using the session cookie | AS-02, AS-05 | SEC-07 |
| TH-08 | NoSQL injection through query/body objects | All data | SEC-06 |
| TH-09 | Secrets or personal data in logs, errors or Git | AS-04, AS-06 | SEC-13, SEC-14 |
| TH-10 | Card data handled by our app | Card data | SEC-08 |
| TH-11 | Stored XSS through names or train fields | Users | SEC-12 |
| TH-12 | Unauthorized initial Admin creation | AS-05 | SEC-15 |

---

## 4. Controls

### Authentication and authorization
| ID | Control | Source |
|---|---|---|
| SEC-01 | Better Auth email/password with its MongoDB adapter; passwords hashed by the library; no custom crypto | ADR-0005 |
| SEC-02 | Server-side session validation on every `/api/v1` request; secure, HTTP-only cookies in production | Architecture §8.1 |
| SEC-03 | Role read from the persisted `user.role` (server-owned `additionalFields`, `input: false`); client role claims ignored | AC-UC-014-02 |
| SEC-04 | Passenger ownership enforced from session `userId`; another user's booking returns `404 NOT_FOUND` | API §4.3, BINV-014 |
| SEC-05 | Endpoint permission matrix enforced in every handler before the application service (`ACCESS_CONTROL_MATRIX.md`) | FR-025, NFR-002 |

### Input and data integrity
| ID | Control | Source |
|---|---|---|
| SEC-06 | Strict Zod validation of path, query and body; unknown fields rejected; filters built only from validated scalars (no raw objects into MongoDB queries) | API §5.2 |
| SEC-07 | Same-origin `/api/*` routing through Vercel rewrites; if domains differ, explicit CORS allowlist, SameSite cookies and CSRF protection | Architecture §4.2, ADR-0001 |
| SEC-08 | SSLCommerz hosted checkout only; no card data collected, stored or logged | NFR-007, ADR-0006 |
| SEC-09 | IPN/callback hash verification before any write; unverified → `401 PROVIDER_VERIFICATION_FAILED` | API §4.4 |
| SEC-10 | Payment-success transaction with conditional `confirmedCount + quantity <= capacity` update | `TRANSACTION_STRATEGY.md` §6 |
| SEC-11 | Unique `providerTransactionId` (payments) and `Idempotency-Key` (bookings) make replays no-ops | `INDEX_STRATEGY.md`, §7 of transaction strategy |
| SEC-12 | React text rendering only; email templates escape every dynamic value | Screen specs, notification module |

### Operations
| ID | Control | Source |
|---|---|---|
| SEC-13 | Structured logs with request ID; never log passwords, tokens, card data, raw provider payloads or unnecessary passenger data | Architecture §11.1, ADR-0009 |
| SEC-14 | Secrets only in Vercel environment variables; never in Git or the client bundle | Architecture §12.4 |
| SEC-15 | Initial Admin created only by the documented operational bootstrap (T-010); no bootstrap endpoint | AMB-009 |
| SEC-16 | Safe error envelope: stable codes, no stack traces or provider internals | API §5.3 |

---

## 5. Deferred security items

| Item | Status |
|---|---|
| Rate limiting and abuse controls | Deferred under AMB-011; Better Auth defaults only |
| Audit log | Deferred under AMB-011 |
| Email verification, password reset | Out of MVP |
| Sentry | Optional (PLAN-D-11) |

---

## 6. Verification

| Control | Test cases |
|---|---|
| SEC-03–SEC-05 | TC-005, TC-041, TC-046, TC-049, TC-053, TC-055–TC-057 |
| SEC-06 | TC-002, TC-045, TC-071, TC-072 |
| SEC-08 | TC-020 |
| SEC-09 | TC-067, TC-068 |
| SEC-10, SEC-11 | TC-028, TC-029, TC-066, TC-069, TC-070 |
| SEC-12 | TC-036 (escaping review) |
| SEC-13, SEC-14 | TC-073, TC-074 |
| SEC-15 | TC-075 |

Owner tasks: T-008 (enforcement), T-025 (provider verification), T-034 (security verification), T-036 (secrets).
