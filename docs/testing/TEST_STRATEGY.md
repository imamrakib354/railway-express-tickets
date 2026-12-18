# Test Strategy — Railway Ticket Booking System

**Version:** Test Strategy v1.0  
**Status:** Draft baseline. Closes the documentation gap noted in `EPICS.md` and `PLAN-D-06`. Final approval by the QA/engineering owner happens in task `T-028`.  
**Sources:** `docs/requirements/SRS.md` v2.0, `USE_CASES.md`, `ACCEPTANCE_CRITERIA.md` (65 ACs), `docs/domain/BUSINESS_RULES.md`, `docs/architecture/SYSTEM_ARCHITECTURE.md`, `docs/api/API_DESIGN.md`, `docs/database/TRANSACTION_STRATEGY.md`, `docs/security/SECURITY_DESIGN.md`  
**Scope note:** This document defines how the MVP is verified. It contains no test code, installs nothing and invents no product behavior. Deferred items (`AMB-*`, `DAMB-001`, `PLAN-D-*`) are verified only as "not implemented".

---

## 1. Objectives

| ID | Objective |
|---|---|
| TS-O-01 | Every one of the 65 acceptance criteria in `ACCEPTANCE_CRITERIA.md` has at least one executable or documented manual test (`TEST_CASES.md`). |
| TS-O-02 | Capacity correctness (BINV-002, NFR-001) is proven under real concurrency against a transaction-capable MongoDB, not mocks. |
| TS-O-03 | Payment idempotency (AC-UC-007-06/07) is proven by replaying the same verified notification. |
| TS-O-04 | The permission matrix PERM-001–PERM-013 is exercised for every actor (Guest, Passenger, Operator, Admin, Provider). |
| TS-O-05 | The exact refund text (FR-030, NFR-009) is asserted character for character. |
| TS-O-06 | Every MVP exclusion (FR-026–FR-029, FR-031) is verified as absent. |

---

## 2. Test levels

| Level | Purpose | Main targets | Proposed tool* |
|---|---|---|---|
| Unit | Pure domain rules | Quantity/name-count rules, money in minor units, Asia/Dhaka formatting, refund-notice constant | Vitest |
| Integration (database) | Real transactions and indexes | Payment-success transaction, `confirmedCount` guard, unique `providerTransactionId`, idempotency key | Vitest + MongoDB Atlas test database (replica set) |
| API / contract | HTTP behavior and envelopes | All `/api/v1` endpoints, error codes, OpenAPI shapes, permission matrix | Vitest + Supertest |
| Provider simulation | SSLCommerz IPN/callback without real payments | Hash verification, success, `NO_OP` statuses, duplicates, unknown transaction | Sandbox simulator (T-029) |
| End-to-end | User journeys in a browser | UC-001–UC-015 screens, exact refund text, absence checks | Playwright |
| Security | Abuse of trust boundaries | Mass assignment, role claims, IDOR, unverified callbacks, secrets in logs | API tests + review checklist |
| UAT | Product owner acceptance | All user stories US-001–US-010 | Manual script (`TEST_PLAN.md` §6) |

\*Tools match the stack the team already knows (TypeScript, Next.js, Express-style API). Final tool choice is confirmed in `T-028`; no dependency is installed by this document.

---

## 3. Coverage policy

1. **AC coverage:** 65/65 ACs mapped in `TEST_CASES.md` §2; a release needs all P0 cases passing.
2. **Invariant coverage:** BINV-001–BINV-026 each map to at least one case (`TEST_CASES.md` §3).
3. **Permission coverage:** a full actor × endpoint matrix from `API_DESIGN.md` §4.3, including `401`, `403` and `404` (IDOR) outcomes.
4. **Absence coverage:** every excluded capability has a negative test (no endpoint, no field, no UI control).
5. **No numeric coverage percentage** is set; AC, invariant and permission coverage are the gates. Performance/accessibility targets stay deferred (AMB-011, PLAN-D-08).

---

## 4. Critical-path tests (release blockers)

| ID | Scenario | Pass condition |
|---|---|---|
| CP-01 | Last-seat race: 1 seat left, 2 verified successes for quantity 1 processed concurrently | Exactly 1 `CONFIRMED`, 1 `PAID_UNCONFIRMED`; `confirmedCount` = 100 |
| CP-02 | Capacity stress: many verified successes for one train | `confirmedCount` never exceeds 100; confirmed ticket sum equals `confirmedCount` |
| CP-03 | Duplicate IPN plus callback for the same `providerTransactionId` | One `payments` record, one confirmation, one email |
| CP-04 | Unverified notification | `401 PROVIDER_VERIFICATION_FAILED`; no database write |
| CP-05 | Non-success provider statuses | `NO_OP`; booking remains `PENDING_PAYMENT`; nothing created |
| CP-06 | Paid-but-unconfirmed | Exact refund text shown; no reference, no email, no refund initiated |
| CP-07 | Permission matrix | Only permitted cells succeed |

---

## 5. Environments and data

| Environment | Database | Provider | Email |
|---|---|---|---|
| Local / CI | Dedicated Atlas test database (transactions required); dropped/reset per run | Provider simulator only | Stubbed sender that records messages |
| Preview | Atlas dev/staging database | SSLCommerz sandbox | Test inbox only |
| Production | Production Atlas | Live SSLCommerz | Real sender (smoke only, no test bookings) |

Test data rules are in `TEST_DATA_STRATEGY.md`. Never run destructive tests against production.

---

## 6. Entry and exit criteria

| Stage | Entry | Exit |
|---|---|---|
| M1 harness | T-002, T-004 complete; this strategy approved (T-028) | Harness resets data, simulator signs notifications, email stub records (T-029) |
| M3 correctness | T-019, T-025 implemented | CP-01–CP-06 pass (T-033) |
| M4 hardening | All feature tasks done | 65/65 AC cases pass, security and absence checks pass (T-031, T-032, T-034, T-037) |
| M5 release | M4 exit met | UAT signed off (T-035); smoke suite passes on production (T-042) |

---

## 7. Defect severity

| Severity | Definition | Release impact |
|---|---|---|
| S1 | Overselling, wrong confirmation, duplicate charge effect, data exposure, auth bypass | Blocks release |
| S2 | Wrong refund text, missing email on confirmation, wrong permission on a non-sensitive path | Blocks release |
| S3 | Display or formatting issue with a workaround | Fix before or after release by decision |
| S4 | Cosmetic | Backlog |

---

## 8. Explicitly not tested as features

Seat holds, cancellation, refund workflow, waitlist, seat class/number, automatic refund, email retry, failure/cancel/pending payment flows (AMB-002) and in-app refund tracking (AMB-013). These are tested only to prove they are **absent**.
