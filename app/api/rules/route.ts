import { RULES } from "@/lib/rules";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ count: RULES.length, rules: RULES });
}
