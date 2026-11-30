import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

// Guarded setup/migration route. Requires a server-side token when a real database is configured.
export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) {
    return Response.json({
      ok: true,
      note: "no database configured; deterministic demo fallback active",
      migrated: false,
    });
  }
  const expected = process.env.SETUP_TOKEN;
  const provided = request.headers.get("x-setup-token");
  if (!expected || provided !== expected) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  await getStore(); // applies DDL when Postgres is configured
  return Response.json({ ok: true, migrated: true });
}
