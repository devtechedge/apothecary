import { ACCOUNT_COOKIE, isValidRef } from "@/lib/account";
import { getStore } from "@/lib/db";
import { adherenceSchema } from "@/lib/schema";
import { hasSlug } from "@/lib/data";

export const dynamic = "force-dynamic";

function accountOf(request: Request): string | null {
  const cookie = request.headers.get("cookie") ?? "";
  const m = cookie
    .split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith(`${ACCOUNT_COOKIE}=`));
  const ref = m ? decodeURIComponent(m.slice(ACCOUNT_COOKIE.length + 1)) : null;
  return isValidRef(ref) ? ref : null;
}

export async function GET(request: Request) {
  const accountRef = accountOf(request);
  if (!accountRef) return Response.json({ error: "no account cookie" }, { status: 401 });
  const protocolId = new URL(request.url).searchParams.get("protocolId") ?? undefined;
  const store = await getStore();
  const entries = await store.listAdherence(accountRef, protocolId);
  return Response.json({ entries });
}

export async function POST(request: Request) {
  const accountRef = accountOf(request);
  if (!accountRef) return Response.json({ error: "no account cookie" }, { status: 401 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }
  const parsed = adherenceSchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "invalid entry", issues: parsed.error.issues }, { status: 400 });
  if (!hasSlug(parsed.data.slug)) return Response.json({ error: "unknown slug" }, { status: 400 });
  const store = await getStore();
  const entry = await store.addAdherence(accountRef, parsed.data);
  return Response.json({ entry }, { status: 201 });
}
