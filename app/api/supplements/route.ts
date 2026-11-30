import { listIndex, listSupplements, SNAPSHOT_DATE, SUPPLEMENT_COUNT } from "@/lib/data";
import { searchSupplements } from "@/lib/search";
import { searchQuerySchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const params = Object.fromEntries(url.searchParams.entries());
  const parsed = searchQuerySchema.safeParse(params);
  if (!parsed.success) {
    return Response.json({ error: "invalid query", issues: parsed.error.issues }, { status: 400 });
  }
  const results = searchSupplements(listSupplements(), parsed.data);
  return Response.json({
    snapshotDate: SNAPSHOT_DATE,
    total: SUPPLEMENT_COUNT,
    count: results.length,
    results: results.map((s) => ({
      slug: s.slug,
      name: s.name,
      category: s.category,
      categorySlug: s.categorySlug,
      evidenceGrade: s.evidenceGrade,
      summary: s.summary,
      safetyFlags: s.safetyFlags,
      priority: s.priority,
    })),
    index: parsed.data.limit === 0 ? listIndex() : undefined,
  });
}
