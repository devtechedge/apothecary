# APOTHECARY

An independent holistic healthcare supplements research workbench and personal protocol ledger. Not a storefront, not a clinical formulary printout, not an evidence game, not procurement, not a patient record. Educational only, not medical advice. Sells nothing.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://apothecary-phi.vercel.app)
[![CI](https://github.com/devtechedge/apothecary/actions/workflows/ci.yml/badge.svg)](https://github.com/devtechedge/apothecary/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## Live Demo

**https://apothecary-phi.vercel.app**

> **Status:** Production alias READY, HTTP 200, API routes alive. Data is a checked deterministic snapshot (2026-12-01), no runtime network calls, nothing sold. Saved protocols in demo mode are in-memory and reset on cold start; optional Postgres when DATABASE_URL is set. No PHI. Not medical advice. Six named priorities first: collagen hydrolysate, NAC, triple strength fish oil, zinc picolinate, liposomal glutathione, GHK-Cu.

---

## Screenshots

| Overview                                  | Evidence detail                                       |
| ----------------------------------------- | ----------------------------------------------------- |
| ![Overview](docs/screenshots/01-home.png) | ![Evidence detail](docs/screenshots/02-monograph.png) |

| Protocol ledger                                      |
| ---------------------------------------------------- |
| ![Protocol ledger](docs/screenshots/03-protocol.png) |

---

## Features

- 134 evidence-graded holistic healthcare supplements. At least 100. Unique slugs. Six named priorities first.
- Honest evidence rubric, real elemental weights (indicative when unverified), sourcing, safety, interactions, review dates. No invented facts or URLs.
- Research any supplement: mechanism, dose range, upper limit, timing, forms, cautions, citations.
- Compare up to 4 side by side.
- Build a personal daily protocol. Deterministic audit with disclosed rules. Timing schedule. Adherence and outcome notes. JSON/CSV/Markdown export. Printable report.
- Fullstack server API. Account scoping by anonymous httpOnly account reference. Unknown slug 404. Validated input. Bounded payloads.
- Day and night. Overlay scrollbars. Keyboard. Screen-reader. Reduced motion. 320px. Print. No external requests. No medical claims.

---

## Tech Stack

| Layer      | Technology                                                                   |
| ---------- | ---------------------------------------------------------------------------- |
| Framework  | Next.js 16 App Router, React 19                                              |
| Language   | TypeScript 5 strict                                                          |
| Styling    | Tailwind CSS 4, custom tokens, self-hosted fonts                             |
| Data       | Deterministic generated snapshot; optional Postgres; in-memory demo fallback |
| Validation | zod 4                                                                        |
| Tests      | Vitest, Playwright (1 worker), axe-ready                                     |
| Hosting    | Vercel                                                                       |
| CI         | GitHub Actions                                                               |

---

## Quick Start

```bash
npm ci
npm run generate-data
npm run dev
```

Build and verify:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Optional persistence: set `DATABASE_URL`. Optional `NEXT_PUBLIC_SITE_URL`. Optional `SETUP_TOKEN` for the guarded setup route. No secrets are required for the public demo.

---

## Scripts

`generate-data`, `prebuild`, `lint`, `typecheck`, `test`, `test:e2e`, `check-citations`, `screenshots`, `build`, `start`.

---

## Data and sourcing

See `docs/research/PROVENANCE.md` and `docs/BUILD_BRIEF.md`. Deterministic generator `scripts/generate-data.mjs`. Byte-identical re-runs. No runtime network. Citations are stored links. Not medical advice.

---

## License

MIT. See [LICENSE](LICENSE).
