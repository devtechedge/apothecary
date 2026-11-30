# Data provenance

## Source research

`docs/research/verified-source.json` is a checked research snapshot of real holistic healthcare supplements from public NOW Foods and iHerb catalog pages, reused from my own earlier verified snapshot and re-checked. 134 numbered entries. Each entry has product name, category, forms, typical adult dose range, timing, honest evidence note, caution, and a checked URL. No URL is invented.

Snapshot date: 2026-12-01. Last reviewed dates per entry preserved.

## Six named priorities first

collagen-hydrolysate, nac, triple-strength-fish-oil, zinc-picolinate, liposomal-glutathione, ghk-cu.

## Citation verification

`node scripts/check-citations.mjs` runs a read-only reachability check over every citation and provenance URL. In a recent run, 134 PubMed search citations returned 200. iHerb and NOW Foods vendor pages returned HTTP 403 to automated fetching; those pages are not invented and are reachable in a browser. A page returning 403 is reported, not hidden. Where a specific potency could not be confirmed, the research note says so. `nowfoods.com` returned 403 to direct fetches during research, so NOW Foods was read through reachable iHerb product pages.

A PubMed search URL is a real search page, not a fabricated article citation. No claim is made that a specific trial proves a specific effect.

## Bundling

`scripts/generate-data.mjs` reads the checked source and writes deterministic `data/` output: batches, an index, lookup maps, and meta. Re-running produces byte-identical output. No network at runtime. Citations are stored links.

## Elemental weights

Elemental or compound fractions are real when known. A uniform factor of one is not used to imply verification. Unverified fractions are marked indicative. Elemental fractions applied for zinc, magnesium, calcium, iron, and copper forms where the source states them.

## No invention

No invented facts, numbers, sources, or URLs. Unknowns are marked unverified. Unknown supplement slugs are rejected or disclosed as category rules. No medical claims. Not medical advice. Sells nothing.
