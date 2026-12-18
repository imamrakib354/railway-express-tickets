# Project Execution Plan — Railway Ticket Booking System

**Version:** Execution Plan v1.0  
**Status:** Proposed for approval. No task has started.  
**Sources:** `EPICS.md`, `TASK_BREAKDOWN.md` (43 tasks, 156 points), `DEPENDENCY_MAP.md`, `MILESTONES.md` (M0–M5), `PROJECT_TIMELINE.md`, `SPRINT_PLAN.md`, `docs/testing/TEST_STRATEGY.md`, `docs/security/SECURITY_DESIGN.md`  
**Scope note:** How the approved backlog is executed. Task scope, estimates and dependencies stay in `TASK_BREAKDOWN.md`, which is the single source of task status.

---

## 1. Objective

Deliver the MVP defined in `SRS.md` §7.1 — passenger search, registration/login, multi-ticket named booking, SSLCommerz payment, atomic confirmation at payment success with the exact refund notice, confirmation email, history, staff train management, booking visibility and admin role management — as two Vercel deployables backed by MongoDB Atlas.

---

## 2. Document map

| Need | Document |
|---|---|
| Behavior | `requirements/SRS.md`, `USE_CASES.md`, `ACCEPTANCE_CRITERIA.md`, `domain/BUSINESS_RULES.md` |
| Screens | `design/USER_FLOWS.md`, `SCREEN_SPECIFICATIONS.md`, `DESIGN_PROMPTS.md` |
| Structure | `architecture/SYSTEM_ARCHITECTURE.md`, `ADR/`, `REPOSITORY_STRUCTURE.md` |
| Data | `database/DATABASE_DESIGN.md`, `COLLECTION_SCHEMAS.md`, `INDEX_STRATEGY.md`, `TRANSACTION_STRATEGY.md` |
| HTTP | `api/API_DESIGN.md`, `openapi.yaml` |
| Security | `security/SECURITY_DESIGN.md`, `ACCESS_CONTROL_MATRIX.md` |
| Testing | `testing/TEST_STRATEGY.md`, `TEST_PLAN.md`, `TEST_CASES.md`, `TEST_DATA_STRATEGY.md` |
| Delivery | `planning/EPICS.md`, `TASK_BREAKDOWN.md`, `DEPENDENCY_MAP.md`, `MILESTONES.md`, `PROJECT_TIMELINE.md`, `SPRINT_PLAN.md` |

---

## 3. Phases

| Phase | Milestone | Tasks | Points | Outcome |
|---|---|---|---:|---|
| Decide | M0 | T-001 | 3 | `PLAN-D-01`–`PLAN-D-12` resolved or owned |
| Foundation | M1 | T-002–T-005, T-028, T-029, T-036, T-040, T-041 | 29 | Two deployables, contracts, Atlas schema/indexes, harness, secrets, pipelines |
| Core slice | M2 | T-006–T-018 | 47 | Identity, roles, catalog, availability, staff screens, pending booking |
| Correctness | M3 | T-019, T-020, T-022, T-024–T-027, T-033 | 35 | Checkout, verified IPN, atomic confirmation, refund notice, email, race/replay proof |
| Hardening | M4 | T-021, T-023, T-030–T-032, T-034, T-037–T-039 | 33 | History/outcome UI, full AC suite, security and absence checks, runbooks |
| Release | M5 | T-035, T-042, T-043 | 9 | UAT, smoke rehearsal, production release with rollback |

---

## 4. Workflow per task

1. Pick the next task whose dependencies are Done (`DEPENDENCY_MAP.md`).
2. Read `AGENTS.md`, the task card and only the documents it links.
3. Write a short plan: files, behavior, test cases (`TEST_CASES.md`) and checks.
4. Get approval before starting the task.
5. Implement on a short-lived `task/T-nnn-short-name` branch.
6. Run the task's tests; never change expected results to make tests pass.
7. Review the diff; update the task status in `TASK_BREAKDOWN.md`.
8. Report results, evidence and open risks; do not start the next task automatically.

Statuses: Not Started → Ready → In Progress → In Review → Done; Blocked at any point.

---

## 5. Definition of Ready / Done

**Ready:** dependencies Done; related `PLAN-D` items resolved; acceptance criteria and test cases identified; credentials available if needed.

**Done:** task DoD in `TASK_BREAKDOWN.md` met; linked test cases pass; no open S1/S2 defect; secrets absent from code and logs; status updated.

---

## 6. Quality gates

| Gate | When | Evidence |
|---|---|---|
| G0 Decisions | End M0 | `PLAN-D` log with owners |
| G1 Foundation | End M1 | Builds, Atlas transactions available, indexes created, harness green |
| G2 Authorization | End M2 | Permission matrix (TC-055) passes for implemented endpoints |
| G3 Correctness | End M3 | CP-01–CP-06 pass (`TEST_STRATEGY.md` §4) |
| G4 Acceptance | End M4 | 65/65 AC cases pass; security and absence checks pass |
| G5 Release | M5 | UAT sign-off, smoke green, rollback rehearsed |

---

## 7. Top risks

| Risk | Mitigation |
|---|---|
| Overselling under concurrency | T-019 transaction design + T-033 race tests before any release |
| Duplicate or forged provider notifications | Unique transaction id, hash verification (T-025), replay tests |
| `PLAN-D-01` dated-service ambiguity | Resolve in M0 before T-004/T-011/T-013 |
| Sandbox credentials late (`PLAN-D-04`) | Simulator for M3; sandbox replay (T-026) when available |
| Unknown team capacity (`PLAN-D-07`) | Plan by points; convert to dates only after calibration |
