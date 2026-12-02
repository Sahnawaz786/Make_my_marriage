# Make My Marriage

Collaborative Indian wedding management platform.

## Stack

- Next.js (App Router) + TypeScript
- MongoDB Atlas + Mongoose
- Zod
- Cloudflare R2, Resend, Google Places, Vercel Cron

## Docs

See [`doc/`](./doc/) for PRD, System Design, Database Design, and API Design.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Health check: `GET /api/health`

## Source layout

```text
src/
  app/                 # Next.js routes (dashboard, public, guest, API)
  modules/             # Domain models + services by bounded context
  server/              # Shared infra (db, auth helpers, http)
```

## Scaffold decisions locked so far

- Gallery tokens stored as stable raw secrets (same class as guest invitation tokens)
- Password hashing uses Node `scrypt` for V1
- Email verification still deferred unless product decision changes
