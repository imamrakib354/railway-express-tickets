# Sprint Plan — Railway Ticket Booking System

**Version:** Sprint Plan v1.0  
**Status:** Proposed. Scope-based sprints; no dates until team throughput is calibrated (`PLAN-D-07`).  
**Sources:** `TASK_BREAKDOWN.md` §2.1, `DEPENDENCY_MAP.md`, `MILESTONES.md`, `PROJECT_TIMELINE.md`  
**Scope note:** Groups existing tasks into ordered sprints. Adds no tasks, changes no estimates.

---

## 1. Sprint summary

| Sprint | Milestone | Tasks | Points | Increment |
|---|---|---|---:|---|
| S0 | M0 | T-001 | 3 | Decision log; `PLAN-D` owners named |
| S1 | M1 | T-002, T-036, T-003, T-004, T-005, T-028, T-041, T-029, T-040 | 29 | Two deployables build and deploy to preview; Atlas schema and indexes; test harness |
| S2 | M2 (part 1) | T-006, T-010, T-007, T-008, T-009, T-011, T-012, T-013, T-014 | 31 | Auth, roles, permission layer, train APIs, search and availability APIs |
| S3 | M2 (part 2) | T-018, T-015, T-016, T-017 | 16 | Public/staff screens; pending booking submission |
| S4 | M3 | T-019, T-020, T-024, T-022, T-025, T-027, T-026, T-033 | 35 | Checkout, verified IPN, atomic confirmation, refund notice, email, race/replay tests |
| S5 | M4 | T-021, T-023, T-030, T-031, T-034, T-037, T-038, T-039, T-032 | 33 | History/outcome UI, full test suites, runbooks, monitoring |
| S6 | M5 | T-035, T-042, T-043 | 9 | UAT sign-off and production release |
| **Total** | | **43 tasks** | **156** | |

Task order within a sprint follows dependencies (`DEPENDENCY_MAP.md`).

---

## 2. Sprint goals and exit checks

| Sprint | Exit check |
|---|---|
| S0 | Every `PLAN-D` item resolved or deferred with an owner (G0) |
| S1 | Both apps build in CI; Atlas test database supports transactions; `TEST_STRATEGY.md` approved (G1) |
| S2 | Login per role works; TC-055 passes for implemented endpoints |
| S3 | Guest search → passenger booking submission works end to end; booking stays `PENDING_PAYMENT` |
| S4 | CP-01–CP-06 pass; exact refund text verified (G3) |
| S5 | 65/65 AC cases pass; security and absence checks pass (G4) |
| S6 | UAT signed; smoke green; rollback rehearsed (G5) |

---

## 3. Converting points to time

Sprint length = sprint points ÷ calibrated team throughput `v` (points per week), measured after S1. Until then, sprints are ordered scope, not dates.
