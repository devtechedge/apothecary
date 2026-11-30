import { getSupplement } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSupplement(slug);
  if (!s) return Response.json({ error: "not found", slug }, { status: 404 });
  return Response.json({
    slug: s.slug,
    name: s.name,
    evidenceGrade: s.evidenceGrade,
    evidenceNote: s.evidenceNote,
    mechanism: s.mechanism,
    citations: s.citations,
    lastReviewed: s.lastReviewed,
    snapshotDate: s.snapshotDate,
    disclaimer: "Educational only, not medical advice.",
  });
}
