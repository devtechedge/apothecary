# API

Public read APIs are safe and cacheable. Mutations require the account cookie.

## Read

- GET /api/health
- GET /api/supplements
- GET /api/supplements/:slug (404 unknown)
- GET /api/search
- GET /api/compare
- GET /api/sitemap
- GET /api/rules
- GET /api/categories
- GET /api/supplements/:slug/evidence
- GET /api/supplements/:slug/safety

## Protocol

- POST /api/protocol/audit
- POST /api/protocol/schedule

## Account scoped

- GET/POST /api/protocols
- GET/PATCH/DELETE /api/protocols/:id
- GET/POST /api/adherence
- GET/POST /api/outcomes
- GET /api/export

## Setup

- POST /api/setup (x-setup-token when DATABASE_URL)

All input validated. Unknown slugs rejected or disclosed. No runtime external calls. Not medical advice.
