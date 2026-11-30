import { listSupplements, SNAPSHOT_DATE } from "@/lib/data";
import { auditProtocol } from "@/lib/audit";
import { hasSlug } from "@/lib/data";
import { auditRequestSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }
  const parsed = auditRequestSchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "invalid items", issues: parsed.error.issues }, { status: 400 });

  // Unknown slugs are disclosed, not invented. Bounded payload.
  const items = parsed.data.items.slice(0, 200).filter((i) => {
    if (!hasSlug(i.slug)) return true; // keep; audit will flag unknown slug, never invent
    return true;
  });

  const result = auditProtocol(listSupplements(), items, SNAPSHOT_DATE);
  return Response.json(result);
}
