# Repository Structure — Railway Ticket Booking System

**Version:** Repository Structure v1.0  
**Status:** Approved layout. Folders exist as empty `.gitkeep` scaffolds; no code, manifests or configuration exist yet.  
**Sources:** `docs/architecture/SYSTEM_ARCHITECTURE.md` §4 and §6, ADR-0001/0002/0003/0010, `docs/api/API_DESIGN.md` §9  
**Scope note:** Defines where code will live. Framework initialization and dependencies belong to task `T-002`.

---

## 1. Decisions

| Decision | Choice |
|---|---|
| Deployables | Two Vercel projects: Next.js client in `web/`, TypeScript API server in `api/` (ADR-0001, ADR-0010) |
| Documentation | Everything under `docs/` |
| Server layering | Mandatory: API handler → one application service → domain module(s) → repository/adapter (ADR-0003) |
| Server modules | `identity`, `catalog`, `availability`, `booking`, `payment`, `notification`, `admin`, `platform` (MOD-001–MOD-008) |
| Shared contracts | Zod schemas shared by client and server are specified; the shared package location is decided in `T-003` |
| Agent instructions | One root `AGENTS.md` |

---

## 2. Tree

```text
railway-express-tickets/
├── AGENTS.md
├── README.md
├── .agents/skills/           Agent skills (frontend-design)
├── .opencode/                OpenCode project config (empty)
├── docs/                     Approved documentation
├── api/                      TypeScript API server (Vercel project 2)
│   └── src/
│       ├── api/              HTTP handlers: parse, validate (Zod), check session/role, call one service, map errors
│       ├── application/      Use-case services: orchestration and transaction boundaries
│       ├── modules/
│       │   ├── identity/     Better Auth integration, role lookup
│       │   ├── catalog/      Trains, search, fares
│       │   ├── availability/ Remaining seats, atomic capacity decision
│       │   ├── booking/      Booking lifecycle, references, history
│       │   ├── payment/      Checkout, notification verification, idempotency
│       │   ├── notification/ Confirmation email content
│       │   ├── admin/        Staff workflows, user/role management
│       │   └── platform/     Cross-cutting module concerns, contracts
│       ├── infrastructure/
│       │   ├── mongodb/      Client, repositories, indexes
│       │   ├── sslcommerz/   Provider adapter
│       │   └── email/        Email provider adapter
│       └── platform/
│           ├── config/       Environment validation
│           └── logging/      Structured logger, request IDs
└── web/                      Next.js client (Vercel project 1)
    ├── public/
    └── src/
        ├── app/              App Router routes for SCR-001–SCR-017
        ├── components/ui/    shadcn components
        └── lib/              API client, auth client, formatting helpers
```

Tests and manifests are added by `T-002` and `T-029` in the locations those tasks approve.

---

## 3. Dependency rules

```mermaid
flowchart LR
    UI["web/src/app"] -->|"HTTPS /api/v1"| H["api/src/api handlers"]
    H --> S["api/src/application services"]
    S --> M["api/src/modules"]
    M --> R["api/src/infrastructure (mongodb, sslcommerz, email)"]
    R --> X[("Atlas / SSLCommerz / Email")]
```

1. Handlers never contain business rules (API Design §9).
2. Domain modules import no UI code and no provider SDKs.
3. MongoDB access lives only in `infrastructure/mongodb` repositories.
4. `web/` never imports from `api/`; communication is HTTP only.
5. Availability and payment decisions are server-only.
