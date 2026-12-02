# Project Status — Make My Marriage

**Last updated:** 2026-12-02  
**Branch:** `dev`  
**Remote:** https://github.com/Sahnawaz786/Make_my_marriage/tree/dev  
**Current state:** Scaffold + Stitch homepage. No feature APIs implemented yet.

---

## Done

- [x] Product docs: PRD, System Design, Database Design, API Design (`doc/`)
- [x] Phase 1: documentation discovery + cross-doc gap analysis (chat)
- [x] Phase 2: project analysis + discussion kickoff (chat)
- [x] Next.js 15 + TypeScript + Tailwind scaffold
- [x] Shared server helpers: Mongo connection, env Zod schema, HTTP errors/responses
- [x] Auth crypto helpers: scrypt password hash, token create/hash
- [x] Foundation models: User, Session, Wedding, Membership
- [x] Route placeholders: `/`, `/app`, `/invite/[token]`, `/gallery/[token]`, `/w/[slug]`, `/api/health`
- [x] Vitest + password helper tests
- [x] `.env.example`, README, `.gitignore`
- [x] `dev` branch created and pushed

---

## Major task backlog (PRD order)

### Phase 1 — Foundation
- [ ] Auth APIs: signup, login, logout, me, forgot/reset password
- [ ] Session cookie auth middleware
- [ ] Wedding create / get / patch
- [ ] Wedding Members: invite, accept, list, role change, remove
- [ ] Dashboard aggregation API + shell UI
- [ ] Decide email verification for V1 (open — see Decisions)

### Phase 2 — Planning
- [ ] Events CRUD (archive, not hard delete)
- [ ] Tasks CRUD + filters (`mine`, status, priority, event)
- [ ] Dashboard upcoming events/tasks UI

### Phase 3 — Guests
- [ ] Guest CRUD
- [ ] Stable invitation link retrieval
- [ ] Public invite page + RSVP API
- [ ] RSVP summary
- [ ] Email send / bulk send / reminders (EmailJobs + Vercel Cron)
- [ ] WhatsApp share button (client deep-link only)
- [ ] Guest CSV import (recommended for V1; not in API yet)

### Phase 4 — Financial & vendors
- [ ] Expenses CRUD + summary (paise / INR)
- [ ] My Vendors CRUD (archive)
- [ ] Google Places discovery + add-from-place

### Phase 5 — Wedding experience
- [ ] Website settings + themes + publish
- [ ] Public website `/w/:slug`
- [ ] Livestream YouTube config
- [ ] Cover image uploads (deferred in docs)

### Phase 6 — Memories
- [ ] Organiser photo upload (R2 signed URL + confirm + READY lifecycle)
- [ ] Photo list / download / delete (tombstone)
- [ ] Gallery settings + stable gallery URL + QR
- [ ] Public/guest gallery view + upload

### Phase 7 — Production readiness
- [ ] Full error handling, security review, rate limits
- [ ] Responsive polish, performance, testing
- [ ] Deployment (Vercel + Atlas + R2 + Resend + Cron)
- [ ] Monitoring (intentionally light for MVP)

---

## Doc cleanup still owed

- [ ] Reconcile gallery token: store **raw** stable token (API) vs `tokenHash` (old DB Decision 9)
- [ ] Freeze task default sort (dueDate ASC vs newest-first)
- [ ] Canonicalize Photo schema (`uploadKey`, `PENDING|READY|DELETED`) into main DB section
- [ ] Add `GET /api/photos/:photoId/download` to API inventory
- [ ] Freeze expense + vendor category enums
- [ ] Write Application/Module Architecture doc
- [ ] Write Frontend Architecture, Security Design, Deployment Design

---

## Decisions locked so far

| Topic | Decision |
|---|---|
| Architecture | Modular monolith, Next.js full-stack, REST |
| DB | MongoDB Atlas + Mongoose; Wedding = tenant |
| Auth | Custom email/password + server sessions + HttpOnly cookie |
| Password hash | Node `scrypt` (V1) |
| Gallery token | Stable **raw** secret (scaffold model uses `gallery.token`) |
| Guest invite token | Stable raw secret on Guest (API exception) |
| Money | Integer paise |
| Hosting | Vercel |
| Email | Resend; bulk via MongoDB jobs + Cron |
| Vendor discovery | Google Places via backend |
| Livestream | YouTube embed only |
| Email verification | Still open — docs say none; architect recommended verify before wedding create/join |

---

## Intentionally out of V1

Multi-wedding per user, planner accounts, budgets, marketplace payments, WhatsApp/SMS APIs, realtime collab, AI, custom domains, Redis/BullMQ, microservices.
