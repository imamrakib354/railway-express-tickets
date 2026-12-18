# Test Plan — Railway Ticket Booking System

**Version:** Test Plan v1.0  
**Status:** Planned. No test has been executed.  
**Sources:** `docs/testing/TEST_STRATEGY.md`, `TEST_CASES.md`, `TEST_DATA_STRATEGY.md`, `docs/planning/TASK_BREAKDOWN.md`, `docs/planning/MILESTONES.md`  
**Scope note:** Schedules test work against milestones M1–M5. It does not change scope, estimates or task dependencies.

---

## 1. Test work by milestone

| Milestone | Test tasks | Cases executed | Gate |
|---|---|---|---|
| M1 Foundation | T-028 approve strategy, T-029 harness/simulator | Harness self-checks only | Data reset, simulator signing and email stub work |
| M2 Core slice | Feature tasks run their unit/API cases | TC-001–TC-019, TC-043–TC-054 (API level) | No S1/S2 open in identity, catalog, booking submission |
| M3 Correctness | T-033 concurrency/idempotency | TC-020–TC-038, TC-066–TC-070 | CP-01–CP-06 pass |
| M4 Hardening | T-030, T-031, T-032, T-034, T-037 | All 77 cases | 65/65 AC cases pass; security and absence pass |
| M5 Release | T-035 UAT, T-042 smoke | UAT script §6, TC-077 | Product owner sign-off; production smoke green |

---

## 2. Execution order inside a milestone

1. Unit → database integration → API → end-to-end → manual.
2. Run critical-path cases (CP-01–CP-07) on every change to `availability`, `booking` or `payment`.
3. Rerun the full permission matrix (TC-055) after any change to roles or endpoints.

---

## 3. Responsibilities

| Role | Responsibility |
|---|---|
| Developer | Writes unit/API/integration tests with each feature task |
| QA/engineering lead (`PLAN-D-06` owner) | Approves this plan, owns E2E/security suites and defect triage |
| Product owner | Runs UAT, signs off M5 |

---

## 4. Defect handling

- Log defect ID, case ID, severity (`TEST_STRATEGY.md` §7), environment and steps.
- S1/S2 block milestone exit. Fix, rerun the failing case and the related critical-path cases.
- Never change an expected result to make a test pass; changing expectations requires an approved requirement change.

---

## 5. Reporting

Per milestone: cases run/passed/failed/blocked, open defects by severity, AC coverage (x/65), and any case blocked by an external dependency (sandbox credentials, Atlas access, email domain).

---

## 6. UAT script (T-035)

| Step | User story | Action | Expected |
|---|---|---|---|
| 1 | US-002 | Register a passenger, log in | Passenger home; no staff menus |
| 2 | US-001 | Search a seeded route/date | Trains with BDT fares, Dhaka times, remaining seats |
| 3 | US-003 | Book 2 tickets with 2 names | Redirect to SSLCommerz sandbox |
| 4 | US-004 | Pay successfully | Booking confirmed with reference |
| 5 | US-005 | Check inbox | Email matches booking |
| 6 | US-006 | Open history | Only own bookings |
| 7 | US-004 | Sold-out simulation (seeded train at 99 + two payers) | One confirmed, one sees exact refund text |
| 8 | US-007 | Operator creates/edits a train; tries capacity | Saved; capacity change rejected |
| 9 | US-008 | Operator views all bookings | All visible; no edit/cancel actions |
| 10 | US-009 | Admin creates a user and changes a role | Role applied on next request |
| 11 | US-010 | Look for cancel, refund, waitlist, seat selection | None exist |

---

## 7. Risks

| Risk | Mitigation |
|---|---|
| No transaction-capable test database | Provision Atlas test database at M1 (T-004, T-041) |
| SSLCommerz sandbox access delayed (`PLAN-D-04`) | Use the simulator for M3; T-026 replay verification waits for credentials |
| Email provider undecided (`PLAN-D-05`) | Email stub until decision |
| Flaky concurrency tests | Use deterministic seeds and assert final database state, not timing |
