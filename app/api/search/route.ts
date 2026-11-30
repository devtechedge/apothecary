import { listSupplements, SNAPSHOT_DATE } from "@/lib/data";
import { searchSupplements } from "@/lib/search";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("query") ?? url.searchParams.get("q") ?? "";
  const limit = Math.min(Number(url.searchParams.get("limit") ?? "20") || 20, 200);
  const results = searchSupplements(listSupplements(), { query, limit });
  return Response.json({ snapshotDate: SNAPSHOT_DATE, query, count: results.length, results });
}
