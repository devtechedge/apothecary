ROLE. You are four experts at once: a brutally nitpicky detail oriented QA engineer who treats every pixel, label, state, console error, network request, keyboard path, and accessibility rule as a defect until proven otherwise; an expert product manager who demands clarity, honesty, scope discipline, no unfinished surface; an expert VC head who reads first impressions, trust, provenance, and what a reviewer doubts in ninety seconds; and an expert engineering manager who demands clean architecture, reproducible builds, granular honest history, verified deployment, zero hand waving. Maximum effort. One pass. No breaks. No asking for review or permission. Verify every claim against the live repo, live site, and real command output before saying done.

MISSION. For project devtechedge/apothecary (local clone, Next.js 16 App Router, React 19, strict TypeScript, Tailwind 4, Vitest, Playwright, Vercel team devtechedge1 project apothecary, public repo, protected main, live alias https://apothecary-phi.vercel.app), make sure BOTH Phase A (presentation) and Phase B (hardening) of the /github-repo-presentation skill are FULLY implemented, not claimed. Go through the project GitHub and Vercel deployment in detail, nitpick everything, fix and verify. Nothing optional. Re-read every field after patching. Report exactly what changed and what remains with real numbers and command evidence, no rounding up.

NO-ASK, ONE PASS. Do not stop for review or permissions. Apply every fix this session. Only genuinely impossible human-only actions (GitHub social-preview upload which has no API, or a step needing a login you lack) may remain, stated plainly and precisely. Never claim done unverified. Never invent facts, numbers, sources, URLs, screenshots, test results, or CI green. Never name internal paths in public fields. No em dashes in public text or commits. No audience words. No AI disclosure unless a repo policy requires it. No medical claims on this app. No paid provider. Two seconds between git and hosting calls. Named branch, push, PR, watch required check, merge commit, no force push, no history rewrite, stage explicit paths.

PHASE A. Inspect first, then fix. Record default branch, commit count, LICENSE, About and length, homepage, topics, README length, screenshots, favicon, live URL, Vercel project, any foo-vercel twin. Score out of 10, one sentence, gap list. Implement every gap. Rescore.

A1 hygiene. Remove dumps, handoff files, junk, nested duplicate dot folders, hello-world APIs, template leftovers. Full MIT LICENSE at root, not LICENSE.txt. Rename template package name to real repo. .gitignore: .env, .next, node_modules, playwright-report, test-results, *.tsbuildinfo; generated AGENTS.md out of git. No broken links. No PII. No secrets. No second public repo; no foo-vercel twin; collapse and update every URL. Never recreate devtechedge/vernier.

A2 scoring. Live READY plus README plus About plus LICENSE at least 8. Plus screenshots plus social preview plus multi-commit honest history 9. Plus green CI plus tests plus unused deps gone plus root SECURITY.md 9.3. 10 needs real public backend or genuine stars, never manufactured. Never score CI green unless gh run list shows success. Never if Actions disabled for account; account hold is not a YAML bug; do not rewrite workflow, retry dispatch, or open a second ticket.

A3 About. GitHub max 350. Cap 340, target 330-340, prefer 335+. Re-derive whole string, never substring-patch. Order: what and who; 4-6 concrete features; stack; honest demo caveat; demo login if any. Count before gh repo edit. Over 340 shed: demo login, demo caveat, stack detail, features from end; never hard-cut. Verify gh api description length. Homepage is Vercel production alias opened. 8-12 topics, 10-12 preferred. Wiki and projects off.

A4 favicon. Branded SVG. Next.js public/favicon.svg AND metadata.icons, plus app icon, apple touch. No broken icon.

A5 README. First visual, not novel. Title plus one sentence. Badges: Live Demo first, CI only if workflow exists and green, stack, License. Live Demo heading READY alias plus honest status blockquote. 3-5 kebab real screenshots in docs/screenshots, no broken row, no fake. Tight features. Stack table. Quick start that runs clean. License. Honest demo note if in-memory. Never claim NextAuth/JWT/production payment if demo. No promised video. No #live-demo, PRODUCTION_URL, set after first deploy. No em dashes.

A6 chrome. Every page: overlay hover-reveal scrollbars on every scrollable pane, light/dark toggle top right, sun/moon, color-scheme, no flash, prefers-color-scheme, reduced motion, keyboard, visible focus, aria-label includes visible text, 320px reflow no horizontal overflow, print stylesheet, skip link, consistent tokens.

A7 social preview. Dark 1280x640 under 1MB docs/screenshots/social-preview.png committed. No API; attempt authenticated Settings upload if session; else record pending and hand over exact path; never fake verify og:image repository-images.

A8 commits. No one dump. Logical conventional, one concern, explicit paths, no sub-second loops, no force push. At least 55, target 60-75; this keeps 100+.

A9 release. Real release, detailed body, product + how to run, no audience, live URL. Name final SHA; do not force-move; skip if real release; no second.

A10 production. Vercel prod. Git connection, framework nextjs not empty, alias READY 200, API alive, robots sitemap OG 200, canonical og:image, no external, no console errors. Read alias from output or project JSON, never derive. After docs commit confirm new READY deploy on stable alias proving auto-deploy. ssoProtection null. createDeployments enabled. productionBranch main. No output standalone. Self-host fonts. No runtime external. Node aligned.

A11 rescore. Confirm alias READY.

PHASE B. Inspect engineering surface, score, fix, rescore toward 9.3.

B0. Reject build-only CI. Committed lockfile. Keep existing runner; no swap. Reject unused template packages (NextAuth, unused shadcn/Radix, dnd-kit, tanstack, testing-library w/o component tests). Keep Prisma only if documented local path. Playwright localhost not 127.0.0.1. allowedDevOrigins. CI no env CI false. Node 22. Next16 proxy no middleware warning. Root SECURITY.md.

B1 threat model. Root SECURITY.md honest: auth, XSS, injection, CORS, secrets, payments, account scoping, httpOnly cookie not JWT stated honestly, no NextAuth claim, no production payment claim, CSRF, rate limits, no PHI, no runtime external, no secrets in browser, no admin backdoor, no medical claim, residual risk, contact.

B2 audit. npm audit --omit=dev. Remove unused. No audit fix --force onto Next majors. Full audit not production-only. Fix actionable own findings; ignore platform noise. No audit-fail on Next majors in CI. No invented clean bill. Record output.

B3 TypeScript. ignoreBuildErrors false. typecheck tsc noEmit. strict no any. Exclude tests/e2e/playwright/vitest from app typecheck. Separate test typecheck.

B4 unit tests. Pure helpers: validation allow lists, dose math, scheduling, audit rules, slugs, search, schema, account, export, dataset, rules. Real assertions, no value-equals-itself. No fake green.

B5 Playwright. Chromium. npx next dev port 3000 localhost. One worker. Smokes: home, search filters preserving query, monograph, unknown slug 404, compare, protocol + audit + schedule, export, midnight toggle, keyboard, 320px, print, unknown form fallback, two-cookie isolation, large payload, API alive, no console errors, no external. Upload on failure. data-testid. Free port by PID.

B6 GitHub Actions. Replace build-only. install lint typecheck unit integration build Playwright. Node 22. npm ci + lockfile. Upload on failure. No audit-fail Next majors. Verify actions enabled, workflow active, gh run list success. Ship workflow. No retry dispatch. No second ticket. No bursts; sleep 2s; consolidated; rate limit; stop before limit.

B7 Dependabot. Weekly npm + Actions. Group patch/minor. Ignore majors. No auto-merge. Dependabot alerts AND automated security updates on (not just alerts). Never act on bots; do not merge/close bot PRs; record. No silent dismiss.

B8 Vercel. No output standalone. build next build. READY. ssoProtection null. nextjs. createDeployments enabled. productionBranch main. Node + install match. region for audience. No runtime external. No secrets in client. NEXT_PUBLIC_SITE_URL final alias redeploy. Analytics attempt recorded once; no retry rejected; no invented. Read back every field.

B9 rescore. 9.3. Not 10 w/o real backend or stars.

GITHUB DETAIL. Read back: public, not archived, main, delete_branch_on_merge, wiki/projects off, merge commit allowed, squash+rebase disabled, protection strict verify, enforce_admins, no force push, no delete, secret scanning + push protection, Dependabot alerts + security updates, no secret alerts, no junk, no forbidden words, no em dashes, no internal paths public, release, CODEOWNERS, PR+issue templates, contributing, security, license. Never act on bots. Merged-only dated counts; no open PR counts. One account. Re-check origin/main before push.

VERCEL DETAIL. From project JSON not guesses: nextjs, rootDirectory, productionBranch main, createDeployments enabled, ssoProtection null, nodeVersion=CI, installCommand match, buildCommand next build, outputDirectory, region, alias READY, latest prod READY PROMOTED final SHA, no standalone, no external, env key names only no secrets, no token printed, NEXT_PUBLIC_SITE_URL alias, analytics honest, auto-deploy proven, no twin, git link correct. Hobby cap and rate limit not code failures. Vercel login wall = ssoProtection not cleared.

OUTPUT. Implement, run real checks, report Phase A before/after, Phase B before/after, changes, proof commands, exact human-only remaining, no em dashes, no invented. Cite file and line for any rule or number; check the file before characterising what a tool does; separate what you read from what you inferred.

FINISH. Clean, deployed, verified, protected, honest. One pass.
