import { ACCOUNT_COOKIE, isValidRef } from "@/lib/account";
import { getStore } from "@/lib/db";
import { protocolUpdateSchema } from "@/lib/schema";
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

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const accountRef = accountOf(request);
  if (!accountRef) return Response.json({ error: "no account cookie" }, { status: 401 });
  const { id } = await params;
  const store = await getStore();
  const p = await store.getProtocol(accountRef, id);
  if (!p) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json({ protocol: p });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const accountRef = accountOf(request);
  if (!accountRef) return Response.json({ error: "no account cookie" }, { status: 401 });
  const { id } = await params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }
  const parsed = protocolUpdateSchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "invalid protocol", issues: parsed.error.issues }, { status: 400 });
  const patch: { name?: string; items?: never[] } = {};
  if (parsed.data.name != null) patch.name = parsed.data.name;
  if (parsed.data.items != null) {
    (patch as { items?: unknown }).items = parsed.data.items.filter((i) => hasSlug(i.slug));
  }
  const store = await getStore();
  const updated = await store.updateProtocol(accountRef, id, patch as never);
  if (!updated) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json({ protocol: updated });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const accountRef = accountOf(request);
  if (!accountRef) return Response.json({ error: "no account cookie" }, { status: 401 });
  const { id } = await params;
  const store = await getStore();
  const ok = await store.deleteProtocol(accountRef, id);
  return Response.json({ deleted: ok }, { status: ok ? 200 : 404 });
}
