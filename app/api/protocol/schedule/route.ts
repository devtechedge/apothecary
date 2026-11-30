import { listSupplements, SNAPSHOT_DATE } from "@/lib/data";
import { buildSchedule } from "@/lib/schedule";
import { scheduleRequestSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }
  const parsed = scheduleRequestSchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "invalid items", issues: parsed.error.issues }, { status: 400 });
  const schedule = buildSchedule(listSupplements(), parsed.data.items, SNAPSHOT_DATE);
  return Response.json(schedule);
}
