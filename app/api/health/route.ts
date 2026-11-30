import { PERSISTENCE_NOTE } from "@/lib/db";
import { SNAPSHOT_DATE, SUPPLEMENT_COUNT } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    status: "ok",
    app: "apothecary",
    snapshotDate: SNAPSHOT_DATE,
    supplements: SUPPLEMENT_COUNT,
    sellsNothing: true,
    medicalAdvice: false,
    persistence: PERSISTENCE_NOTE,
    time: new Date().toISOString(),
  });
}
