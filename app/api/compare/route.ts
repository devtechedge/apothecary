import { listSupplements, SNAPSHOT_DATE } from "@/lib/data";
import { compareSupplements } from "@/lib/search";
import { compareQuerySchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const raw = (url.searchParams.get("slugs") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const parsed = compareQuerySchema.safeParse({ slugs: raw });
  if (!parsed.success)
    return Response.json({ error: "provide 1 to 4 slugs", issues: parsed.error.issues }, { status: 400 });
  const results = compareSupplements(listSupplements(), parsed.data.slugs);
  return Response.json({ snapshotDate: SNAPSHOT_DATE, count: results.length, results });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }
  const parsed = compareQuerySchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "provide 1 to 4 slugs", issues: parsed.error.issues }, { status: 400 });
  const results = compareSupplements(listSupplements(), parsed.data.slugs);
  return Response.json({ snapshotDate: SNAPSHOT_DATE, count: results.length, results });
}
