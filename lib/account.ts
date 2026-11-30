// Account scoping. account_ref on every record; httpOnly cookie issued by proxy.
export const ACCOUNT_COOKIE = "apothecary_account_ref";

const REF_RE = /^[a-zA-Z0-9_-]{8,64}$/;

export function isValidRef(ref: string | undefined | null): ref is string {
  return typeof ref === "string" && REF_RE.test(ref);
}

export function generateRef(): string {
  // 16 random bytes -> 32 hex chars. No PII.
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function normalizeRef(ref: string | undefined | null): string {
  return isValidRef(ref) ? ref : generateRef();
}
