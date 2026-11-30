# Contributing

Thanks for helping improve APOTHECARY.

## Rules

- No em dashes in public text. No audience words. No AI disclosure unless policy requires it.
- No invented facts, numbers, sources, or URLs. Every citation must be reachable. Unverified items are marked.
- No medical claims. Not medical advice. Sells nothing.
- Strict TypeScript, no `any`. Conventional commit subjects. One concern per commit. Stage explicit paths. No force push. No rewriting shared history.
- Re-run `npm run generate-data` and confirm byte-identical output.

## Workflow

1. Fork and branch.
2. `npm ci`
3. `npm run generate-data`
4. `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`
5. Open a pull request. Required check must pass. Branch protection applies.

## Data

Supplement changes go through `docs/research/verified-source.json`, then regenerate. Add rule slugs only when the slug exists.
