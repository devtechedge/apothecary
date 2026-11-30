import { CATEGORIES, listSupplements, SNAPSHOT_DATE } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const counts = new Map<string, number>();
  for (const s of listSupplements()) counts.set(s.categorySlug, (counts.get(s.categorySlug) ?? 0) + 1);
  return Response.json({
    snapshotDate: SNAPSHOT_DATE,
    categories: CATEGORIES.map((c) => ({ slug: c, count: counts.get(c) ?? 0 })),
  });
}
