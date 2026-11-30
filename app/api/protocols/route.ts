import { ACCOUNT_COOKIE, isValidRef } from "@/lib/account";
import { getStore } from "@/lib/db";
import { protocolCreateSchema } from "@/lib/schema";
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
  const store = await getStore();
  const protocols = await store.listProtocols(accountRef);
  return Response.json({ protocols });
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
  const parsed = protocolCreateSchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "invalid protocol", issues: parsed.error.issues }, { status: 400 });

  // Only allow slugs that exist in the dataset; discard unknown to avoid invented data.
  const items = parsed.data.items.filter((i) => hasSlug(i.slug));
  const store = await getStore();
  const created = await store.createProtocol(accountRef, parsed.data.name, items);
  return Response.json({ protocol: created }, { status: 201 });
}
