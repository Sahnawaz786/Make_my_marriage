# Agent Guide — Make My Marriage

Read this before changing code. Keep replies short unless the user asks for depth.

## What this product is

Indian wedding OS for one family workspace. Admins/Managers plan the wedding; guests use secure links (no accounts).

**Docs (source of truth):**

- `doc/PRD.md`
- `doc/SYSTEM_DESIGN.md`
- `doc/DATABASE_DESIGN.md`
- `doc/API_DESIGN.md`
- `doc/PROJECT_STATUS.md` ← progress + backlog

## Repo state

- Active branch: `dev` (pushed to GitHub)
- Code today: **scaffold only** — models + helpers + page placeholders
- No auth flows, no feature APIs, no R2/Resend/Places wired yet
- Package name: `make-my-marriage`

## Stack

TypeScript · Next.js 15 App Router · Mongoose/MongoDB · Zod · Tailwind · Vitest  
Integrations planned: Cloudflare R2, Resend, Google Places, Vercel Cron, YouTube embed

## Layout

```text
src/app/           # UI + route handlers
src/modules/       # domain models/services (auth, wedding, …)
src/server/        # shared db, env, http, auth helpers
doc/               # product + design docs
```

## Hard rules (do not invent against these)

1. **Wedding is tenant.** Never trust client `weddingId`. Derive from session → membership.
2. Queries for wedding-owned data: always `_id + weddingId`. Cross-tenant → `404`.
3. Roles: `ADMIN` | `MANAGER`. Only Admin mutates members. Never allow zero Admins.
4. One user → one wedding (V1). Unique `userId` on memberships.
5. Guests have no accounts. Access via high-entropy tokens.
6. Money = integer **paise**. Dates: wedding date is `YYYY-MM-DD`.
7. Events/vendors: **archive**. Tasks/guests/expenses: hard delete. Wedding: soft delete.
8. Photos: binaries in R2 only; browser uploads via signed URL; confirm separately.
9. Bulk email: create `email_jobs`, process with cron — don’t send hundreds inline.
10. No Redis/microservices/WhatsApp API/budgets/marketplace in V1.

## Token storage

| Secret | Store |
|---|---|
| Session, password reset, member invite | Hash only |
| Guest invitation, gallery | Stable raw high-entropy secret; never log; exclude from normal CRUD |

Scaffold already uses `Wedding.gallery.token` (raw). Older DB “hash gallery token” text is outdated.

## Response / API conventions

- Success resource: `{ data }`
- Lists: `{ data, pagination }`
- Actions: `{ success: true }` preferred
- Errors: `{ error: { code, message, details? } }` via `AppError` + `fail()`
- Cookie session name (planned): `mmm_session`

## Existing code to reuse

- `src/server/db/connection.ts` — pooled mongoose connect
- `src/server/env.ts` — Zod env parse
- `src/server/http/errors.ts`, `response.ts`
- `src/server/auth/password.ts`, `email.ts` (`normalizeEmail`)
- Models under `src/modules/auth/models`, `src/modules/wedding/models`

## Implementation order

Follow PRD phases in `doc/PROJECT_STATUS.md`. Next concrete work: **Foundation auth + wedding create + members**.

## Working style for this repo

- User asked to avoid token waste: be concise.
- Prefer small diffs; no speculative abstractions.
- Do not commit secrets (`.env.local`).
- Commit/push only when user asks.
- Do not silently reverse locked product decisions; if docs conflict, note it and ask.

## Open product decisions

1. Email verification in V1? (docs: none; recommended: before create/join wedding)
2. Guest CSV import in V1? (PRD mentions import; API missing — recommended yes)
3. Guest/gallery secrets at rest: raw (current docs/scaffold) vs encrypt+hash lookup (recommended stronger)

Update `doc/PROJECT_STATUS.md` when a phase/task completes.
