import { getStore } from "@/lib/db";
import { ACCOUNT_COOKIE, isValidRef } from "@/lib/account";
import { getSupplement, SNAPSHOT_DATE } from "@/lib/data";
import { MEDICAL_DISCLAIMER } from "@/lib/rules";
import { protocolToCsv, protocolToJson, protocolToMarkdown } from "@/lib/export";

export const dynamic = "force-dynamic";

function accountOf(request: Request): string | null {
  const cookie = request.headers.get("cookie") ?? "";
  const m = cookie
    .split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith(`${ACCOUNT_COOKIE}=`));
  const ref = m ? decodeURIComponent(m.slice(ACCOUNT_COOKIE.length + 1)) : null;
  return isValidRef(ref) ? ref : null;
}

export async function GET(request: Request) {
  const accountRef = accountOf(request);
  if (!accountRef) return Response.json({ error: "no account cookie" }, { status: 401 });
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  const format = url.searchParams.get("format") ?? "json";
  if (!id) return Response.json({ error: "id required" }, { status: 400 });

  const store = await getStore();
  const protocol = await store.getProtocol(accountRef, id);
  if (!protocol) return Response.json({ error: "not found" }, { status: 404 });

  const nameOf = (slug: string) => getSupplement(slug)?.name ?? slug;

  if (format === "csv") {
    return new Response(protocolToCsv(protocol), {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename="protocol.csv"`,
      },
    });
  }
  if (format === "markdown") {
    return new Response(protocolToMarkdown(protocol, nameOf, MEDICAL_DISCLAIMER), {
      headers: {
        "content-type": "text/markdown; charset=utf-8",
        "content-disposition": `attachment; filename="protocol.md"`,
      },
    });
  }
  return new Response(protocolToJson(protocol), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="protocol.json"`,
    },
  });
}

export async function POST(request: Request) {
  // Export an unsaved protocol passed in the body. account_ref not required for a self-contained read.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }
  const p = body as { name?: string; items?: never[] };
  const protocol = {
    id: "export",
    accountRef: "export",
    name: p.name ?? "protocol",
    items: (p.items ?? []) as never[],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return Response.json({ snapshotDate: SNAPSHOT_DATE, protocol, disclaimer: MEDICAL_DISCLAIMER });
}
