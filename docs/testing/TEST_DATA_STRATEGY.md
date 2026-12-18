# Test Data Strategy — Railway Ticket Booking System

**Version:** Test Data Strategy v1.0  
**Status:** Planned  
**Sources:** `docs/database/COLLECTION_SCHEMAS.md`, `INDEX_STRATEGY.md`, `TRANSACTION_STRATEGY.md`, `docs/testing/TEST_STRATEGY.md`, `TEST_CASES.md`  
**Scope note:** Defines synthetic data and isolation rules. Creates no records, collections or fields.

---

## 1. Principles

| ID | Rule |
|---|---|
| TD-01 | Synthetic data only. No real passenger names, emails, phone numbers or card data. |
| TD-02 | Tests run against a dedicated test database (name ends in `_test`); a safety check refuses any other database. |
| TD-03 | Each test run starts from a known state: drop and recreate the test database, then create indexes from `INDEX_STRATEGY.md`. |
| TD-04 | Use only fields defined in `COLLECTION_SCHEMAS.md`; tests never add fields such as holds, seat numbers or refund status. |
| TD-05 | Users are created through Better Auth (sign-up or the admin path), never by hand-writing `account` password hashes. |
| TD-06 | Money is always `{ amountMinor, currency: "BDT" }`. |

---

## 2. Standard fixtures

| Fixture | Contents | Used by |
|---|---|---|
| F-USERS | 2 passengers, 1 operator, 1 admin (`@example.test` emails) | Auth, permission matrix, IDOR |
| F-TRAIN-OPEN | `Dhaka Express EX-101`, Dhaka → Chattogram, `08:30`–`17:45`, fare 850.00 BDT, `confirmedCount: 0` | Search, booking, email |
| F-TRAIN-NEAR-FULL | Same shape, `confirmedCount: 99` | Last-seat race (TC-028) |
| F-TRAIN-FULL | `confirmedCount: 100` | Zero remaining seats (EX-002) |
| F-TRAIN-STRESS | `confirmedCount: 0`, fare 100.00 BDT | 150-way stress (TC-066) |
| F-BOOKING-PENDING | `PENDING_PAYMENT`, quantity 2, two names, unique `providerTransactionId` | Payment tests |
| F-BOOKING-CONFIRMED | `CONFIRMED` with reference, `totalPaid`, `confirmedAt` | History, immutability |
| F-BOOKING-PAID-UNCONFIRMED | `PAID_UNCONFIRMED`, `refundNotice: { code: "REFUND_48H", shownAt }` | Refund text, absence |

Confirmed and paid-unconfirmed fixtures are produced by running the real payment-success transaction with the simulator, so stored state always matches production logic.

---

## 3. Provider simulator data

| Notification | Fields | Expected outcome |
|---|---|---|
| Valid success | `tran_id`, `val_id`, `amount`, `currency=BDT`, `status=VALID`, valid hash | `CONFIRMED` or `PAID_UNCONFIRMED` |
| Duplicate success | Same `tran_id` again | `duplicate: true`, no change |
| Non-success | `status=FAILED` / `CANCELLED` / `UNATTEMPTED` / unknown | `NO_OP` |
| Tampered | Valid fields, wrong hash | `401 PROVIDER_VERIFICATION_FAILED` |
| Unknown transaction | Valid hash, unknown `tran_id` | `200`, anomaly logged |

The simulator signs payloads with test-only credentials. Real sandbox credentials are used only in preview for T-026.

---

## 4. Email

A stub sender records recipient, subject and body in memory for assertions (TC-035–TC-038). No real email is sent in local/CI runs.

---

## 5. Cleanup and safety

- Drop the test database after the run; never delete by query on shared databases.
- Do not log fixture passwords or session tokens.
- Production is never used for automated tests; production smoke (TC-077) uses read-only checks plus a staff login.
