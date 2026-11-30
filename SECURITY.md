# Security

APOTHECARY is an educational research workbench. It sells nothing and collects no PHI.

## Reporting

Please report security issues privately to devtechedge@gmail.com. Do not open a public issue with exploit details.

## Auth and scoping

- No user accounts, no passwords, no PII. Saved protocols are scoped by an anonymous httpOnly `SameSite=Lax` `Secure`(production) account reference cookie issued by `proxy.ts`.
- `account_ref` is set on insert and filtered on read for every account-scoped record. Two different cookies isolate data.
- No secrets in code or the browser. Database URL and setup token come from environment. The setup/migration route is guarded by a server-side token when a real database is configured.
- No runtime external requests. No secrets in logs.

## Surface

- Server components read; route handlers write; input validated with zod; unknown slugs 404; payloads bounded.
- No injection into SQL beyond parameterized queries in the optional Postgres store.
- Output escaping is handled by React. No dangerous HTML except a static no-flash theme script.
- No payments, no auth provider, no admin backdoor.
- CSRF: mutations use same-site cookie + JSON content type; no cross-site form posts are accepted by handlers.
- Rate limiting is not applied in-app; rely on hosting. Do not treat this as production multi-tenant without a real database and review.

## Dependencies

Dependabot weekly. `npm audit --omit=dev`. No paid provider.

## Not medical advice

Safety output is educational, not clinical. No claim to cure, treat, or diagnose.
