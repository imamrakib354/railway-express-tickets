# Test Cases — Railway Ticket Booking System

**Version:** Test Cases v1.0  
**Status:** Planned (all cases **Not Run**). No test code exists.  
**Sources:** `docs/requirements/ACCEPTANCE_CRITERIA.md` (65 ACs), `docs/domain/BUSINESS_RULES.md`, `docs/api/API_DESIGN.md`, `docs/testing/TEST_STRATEGY.md`, `docs/security/ACCESS_CONTROL_MATRIX.md`  
**Scope note:** Each case states what to verify and the expected result. Full Given/When/Then wording stays in `ACCEPTANCE_CRITERIA.md` and is not duplicated. Levels: U unit, I database integration, A API, E end-to-end, M manual.

---

## 1. Conventions

- `TC-001`–`TC-065` map one-to-one, in order, to the 65 acceptance criteria.
- `TC-066` onwards are critical-path, security and absence cases that strengthen, but do not add, requirements.
- Owner task: the `T-nnn` that implements the case (see `TASK_BREAKDOWN.md`).

---

## 2. Acceptance-criteria cases

| TC | AC | Level | Verify | Expected | Task |
|---|---|---|---|---|---|
| TC-001 | AC-UC-001-01 | A, E | Guest registers | Account created with server-assigned `PASSENGER` | T-007, T-032 |
| TC-002 | AC-UC-001-02 | A | Registration body includes `role: ADMIN` | Role stays `PASSENGER` (field rejected/ignored per T-006) | T-007, T-031 |
| TC-003 | AC-UC-002-01 | A, E | Each role logs in | Session created; routing role equals persisted role | T-007, T-032 |
| TC-004 | AC-UC-002-02 | A | Wrong password / unknown user | No session; denied | T-007 |
| TC-005 | AC-UC-002-03 | A, E | No session → `POST /bookings`, `GET /bookings` | `401`; no booking data | T-008, T-031 |
| TC-006 | AC-UC-003-01 | A, E | Guest searches origin/destination/date | Matching trains returned without login | T-013, T-015 |
| TC-007 | AC-UC-003-02 | A, E | Result fields | name/number, origin, destination, times, fare, remaining seats present | T-013, T-015 |
| TC-008 | AC-UC-003-03 | U, E | Times rendered | Asia/Dhaka | T-015 |
| TC-009 | AC-UC-003-04 | U, E | Fare rendered | BDT | T-015 |
| TC-010 | AC-UC-004-01 | A, E | Train detail | Required fields; remaining seats labelled advisory | T-014, T-015 |
| TC-011 | AC-UC-004-02 | E | Detail times and fare | Asia/Dhaka and BDT | T-015 |
| TC-012 | AC-UC-004-03 | E | Guest clicks continue to booking | Sign-in required; no booking created | T-015, T-022 |
| TC-013 | AC-UC-004-04 | E | Passenger continues | One train carried; no seat/coach/class/segment input | T-022 |
| TC-014 | AC-UC-004-05 | E | Detail screen | No seat number, class, coach field or seat map | T-015, T-037 |
| TC-015 | AC-UC-005-01 | A | Quantity `1 ≤ Q ≤ R` | Booking accepted for payment | T-017 |
| TC-016 | AC-UC-005-02 | A | `Q = 0`, `Q > R` | Rejected before payment; no checkout, hold or capacity change | T-017 |
| TC-017 | AC-UC-005-03 | A, E | Name count ≠ Q | `400 VALIDATION_ERROR`; cannot submit | T-017, T-022 |
| TC-018 | AC-UC-005-04 | A | Passenger with prior bookings books again | Not rejected for prior purchases | T-017 |
| TC-019 | AC-UC-005-05 | I | Accepted booking stored | `PENDING_PAYMENT`; no reference, ticket, email, hold or count change | T-017, T-018 |
| TC-020 | AC-UC-006-01 | A, E | Payment start | Redirect URL to SSLCommerz hosted checkout; no card fields in UI | T-024, T-022 |
| TC-021 | AC-UC-006-02 | M | Sandbox checkout methods | Match account configuration | T-026 |
| TC-022 | AC-UC-006-03 | A | Verified FAILED/CANCELLED/PENDING/unknown | `outcome: NO_OP`; nothing confirmed or sent | T-025, T-033 |
| TC-023 | AC-UC-006-04 | I | Passenger abandons checkout | No confirmation, reference or count change | T-019 |
| TC-024 | AC-UC-007-01 | I | Verified success | Availability re-checked inside the transaction before decision | T-019 |
| TC-025 | AC-UC-007-02 | I | Enough seats | Booking `CONFIRMED` only after success + availability | T-019 |
| TC-026 | AC-UC-007-03 | I | Confirmed booking | Non-empty `bookingReference` | T-019 |
| TC-027 | AC-UC-007-04 | I | `C + Q ≤ 100` | `confirmedCount` = `C + Q`, never > 100 | T-019, T-033 |
| TC-028 | AC-UC-007-05 | I | Last-seat race (CP-01) | 1 confirmed, 1 paid-unconfirmed | T-033 |
| TC-029 | AC-UC-007-06 | I, A | Same notification twice (CP-03) | Confirmed once; one reference, count change and email | T-033 |
| TC-030 | AC-UC-007-07 | I | Success for an already confirmed booking | Booking unchanged | T-019, T-033 |
| TC-031 | AC-UC-008-01 | I | Insufficient seats at success | Not confirmed; no reference or ticket; `PAID_UNCONFIRMED` | T-020 |
| TC-032 | AC-UC-008-02 | A, E | Paid-unconfirmed result shown | Exact text `Ticket is not available anymore. Your money will be refunded in 48 hours.` | T-020, T-023 |
| TC-033 | AC-UC-008-03 | A | After paid-unconfirmed | No refund call, refund status or workflow | T-020, T-037 |
| TC-034 | AC-UC-008-04 | E, M | Staff look for refund tracking | No exception view or refund tracking exists | T-037 |
| TC-035 | AC-UC-009-01 | I | Email recipient | Registered account email | T-027 |
| TC-036 | AC-UC-009-02 | U | Email content | Reference, train details, passenger names, total paid | T-027 |
| TC-037 | AC-UC-009-03 | I | Email vs booking record | All four fields match | T-027 |
| TC-038 | AC-UC-009-04 | I | Pending and paid-unconfirmed | No email sent | T-027, T-033 |
| TC-039 | AC-UC-010-01 | A, E | Two passengers' histories | Each sees only own bookings | T-021, T-023 |
| TC-040 | AC-UC-010-02 | E | History/detail fields | Reference, train, names, total, status | T-023 |
| TC-041 | AC-UC-010-03 | A | Passenger requests another's booking | `404 NOT_FOUND`; no data | T-021, T-031 |
| TC-042 | AC-UC-010-04 | E | Confirmed detail | No seat, coach, class, ticket number, cancel/refund/waitlist action | T-023, T-037 |
| TC-043 | AC-UC-011-01 | A, E | Staff creates train | Created with capacity 100 | T-012, T-016 |
| TC-044 | AC-UC-011-02 | A | Staff updates schedule/fare | Stored; capacity still 100 | T-012 |
| TC-045 | AC-UC-011-03 | A | Any actor sends `capacity` | `403 CAPACITY_CHANGE_FORBIDDEN`; capacity 100 | T-012, T-031 |
| TC-046 | AC-UC-011-04 | A | Passenger creates/updates train | `403 FORBIDDEN` | T-008, T-031 |
| TC-047 | AC-UC-011-05 | E | Staff views train after edit | Asia/Dhaka times, BDT fare | T-016 |
| TC-048 | AC-UC-012-01 | A, E | Staff opens booking administration | All passengers' bookings visible | T-021, T-016 |
| TC-049 | AC-UC-012-02 | A | Passenger opens staff booking list | Denied; no data | T-008, T-031 |
| TC-050 | AC-UC-012-03 | E, A | Staff tries edit/cancel/refund/create booking | No such action; nothing changes | T-037 |
| TC-051 | AC-UC-013-01 | A, E | Admin creates user with each role | User exists with submitted role | T-009, T-016 |
| TC-052 | AC-UC-013-02 | A | Admin changes role | Next request uses the new role | T-009 |
| TC-053 | AC-UC-013-03 | A | Operator/Passenger manage users | `403 FORBIDDEN` | T-009, T-031 |
| TC-054 | AC-UC-013-04 | A | Role `SUPERUSER` | `400 VALIDATION_ERROR`; no role assigned | T-009 |
| TC-055 | AC-UC-014-01 | A | Full actor × capability matrix | Only permitted cells succeed (CP-07) | T-031 |
| TC-056 | AC-UC-014-02 | A | Client sends forged role claim/header | Persisted role decides | T-008, T-034 |
| TC-057 | AC-UC-014-03 | A | Cross-owner booking read | Denied, no data | T-021, T-031 |
| TC-058 | AC-UC-014-04 | A | Capacity change, manual booking, cancel, refund, waitlist | All denied/absent | T-037 |
| TC-059 | AC-UC-015-01 | A, E | Passenger tries to cancel | No cancel capability; booking still confirmed | T-037 |
| TC-060 | AC-UC-015-02 | A | Refund/waitlist attempt | No capability; no state created | T-037 |
| TC-061 | AC-UC-015-03 | E | Seat class/number/coach/segment selection | Not available | T-022, T-037 |
| TC-062 | AC-UC-015-04 | A | Staff manually creates/amends booking | Denied; nothing changed | T-037 |
| TC-063 | AC-UC-015-05 | I | Booking accepted | No hold created or extended | T-017, T-037 |
| TC-064 | AC-UC-015-06 | I | Paid-unconfirmed processed | No automatic refund | T-020, T-037 |
| TC-065 | AC-UC-015-07 | M | Look for refund handling in product | None; manual refund outside the app | T-037, T-038 |

---

## 3. Invariant coverage

| BINV | Cases |
|---|---|
| BINV-001 | TC-043, TC-044, TC-045 |
| BINV-002 | TC-027, TC-028, TC-066 |
| BINV-003, BINV-004 | TC-015, TC-016, TC-018 |
| BINV-005 | TC-017 |
| BINV-006, BINV-008 | TC-010, TC-024 |
| BINV-007 | TC-019, TC-063 |
| BINV-009, BINV-012 | TC-025, TC-026 |
| BINV-010, BINV-011 | TC-031–TC-033, TC-064 |
| BINV-013 | TC-030, TC-059 |
| BINV-014–BINV-016 | TC-039, TC-041, TC-048, TC-053 |
| BINV-017, BINV-018 | TC-043, TC-046, TC-062 |
| BINV-019, BINV-020 | TC-042, TC-060, TC-061 |
| BINV-021, BINV-022 | TC-035–TC-037 |
| BINV-023, BINV-024 | TC-008, TC-009, TC-011 |
| BINV-025 | TC-020 |
| BINV-026 | TC-055 |

---

## 4. Additional critical, security and operational cases

| TC | Level | Verify | Expected | Task |
|---|---|---|---|---|
| TC-066 | I | Capacity stress (CP-02): 150 verified single-ticket successes on one train | Exactly 100 confirmed, 50 paid-unconfirmed; sum of confirmed tickets = `confirmedCount` | T-033 |
| TC-067 | A | Unverified IPN/callback (CP-04) | `401 PROVIDER_VERIFICATION_FAILED`; no write | T-025, T-034 |
| TC-068 | A | Verified notification with unknown `tran_id` | `200` anomaly logged; no booking created | T-025 |
| TC-069 | A | `POST /bookings` replay with same `Idempotency-Key` and body | Same response, `Idempotency-Replayed: true`; one booking | T-017 |
| TC-070 | A | Same key, different body | `409 IDEMPOTENCY_KEY_REUSE` | T-017 |
| TC-071 | A | Mass assignment: `status`, `bookingReference`, `confirmedCount`, `userId` in bodies | `400`/`403`; ignored fields never stored | T-031, T-034 |
| TC-072 | A | Malformed ObjectId, invalid JSON, wrong content type | `400 INVALID_REQUEST` / `415` | T-031 |
| TC-073 | M | Logs after a full booking | No passwords, tokens, card data or raw provider payloads | T-034, T-005 |
| TC-074 | M | Repository and client bundle | No secrets committed or exposed | T-036, T-034 |
| TC-075 | M | Initial Admin bootstrap runbook | Admin created only by the documented operational step | T-010 |
| TC-076 | M | Manual refund runbook dry run | Staff can find paid-unconfirmed cases outside the app per runbook | T-038 |
| TC-077 | E | Production smoke | Search, login, booking start, staff login succeed | T-042 |
