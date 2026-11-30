# Architecture

APOTHECARY is a Next.js 16 App Router fullstack app.

## Runtime rules

- Server components read; route handlers write. Pages claiming current data are force dynamic.
- No runtime network request. Citations are stored links. Fonts are self-hosted once at build time. No external requests.
- Data is a checked snapshot generated deterministically. No runtime database for reads.

## Layers

1. Types and evidence rubric (`lib/types.ts`, `lib/rules.ts`).
2. Deterministic dataset (`scripts/generate-data.mjs`, `docs/research/verified-source.json`, `data/`).
3. Pure logic (`lib/search.ts`, `lib/dose.ts`, `lib/schedule.ts`, `lib/audit.ts`, `lib/export.ts`).
4. Validation (`lib/schema.ts`, zod).
5. Account scoping (`lib/account.ts`, `proxy.ts`, `lib/db.ts`).
6. API routes (`app/api/...`).
7. Pages and components (`app/...`).

## Account scoping

`account_ref` on every account-scoped record, set on insert and filtered on read, httpOnly cookie issued by `proxy.ts`. No PHI.

## Persistence

`lib/db.ts` exposes a store. Default in-memory deterministic demo fallback (labelled honestly). Optional Postgres when `DATABASE_URL` is set; DDL applied on connect and via a token-guarded setup route. `pg` used only server-side.

## Theme and chrome

Day/night via `data-theme`, no-flash bootstrap, `useSyncExternalStore`. Overlay hover-reveal scrollbars. Reduced motion. Print stylesheet. 320px safe. Skip link. Focus visible.

## Deployment

Vercel Next.js preset. No output standalone on Vercel. Node aligned. No runtime external calls.
