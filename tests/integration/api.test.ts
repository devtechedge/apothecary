import { describe, expect, it } from "vitest";
import { GET as health } from "@/app/api/health/route";
import { GET as supplements } from "@/app/api/supplements/route";
import { GET as supplementBySlug } from "@/app/api/supplements/[slug]/route";
import { POST as audit } from "@/app/api/protocol/audit/route";
import { GET as listProtocols, POST as createProtocol } from "@/app/api/protocols/route";
import { generateRef } from "@/lib/account";

function req(url: string, init?: RequestInit & { cookie?: string }) {
  const headers = new Headers(init?.headers);
  if (init?.cookie) headers.set("cookie", init.cookie);
  return new Request(url, { ...init, headers });
}

describe("API", () => {
  it("health", async () => {
    const r = await health();
    expect(r.status).toBe(200);
    expect((await r.json()).supplements).toBeGreaterThanOrEqual(100);
  });
  it("list supplements bounded + invalid query 400", async () => {
    const ok = await supplements(req("http://x/api/supplements?limit=5"));
    expect((await ok.json()).count).toBe(5);
    const bad = await supplements(req("http://x/api/supplements?limit=-3"));
    expect(bad.status).toBe(400);
  });
  it("unknown slug 404", async () => {
    const r = await supplementBySlug(req("http://x/api/supplements/nope"), {
      params: Promise.resolve({ slug: "nope" }),
    });
    expect(r.status).toBe(404);
  });
  it("known slug 200", async () => {
    const r = await supplementBySlug(req("http://x/api/supplements/nac"), {
      params: Promise.resolve({ slug: "nac" }),
    });
    expect(r.status).toBe(200);
  });
  it("audit rejects invalid + bounds", async () => {
    const bad = await audit(
      req("http://x/api/protocol/audit", {
        method: "POST",
        body: "{",
        headers: { "content-type": "application/json" },
      }),
    );
    expect(bad.status).toBe(400);
    const ok = await audit(
      req("http://x/api/protocol/audit", {
        method: "POST",
        body: JSON.stringify({ items: [{ slug: "nac", doseAmount: 600, doseUnit: "mg" }] }),
        headers: { "content-type": "application/json" },
      }),
    );
    expect(ok.status).toBe(200);
  });
  it("large payload bounded", async () => {
    const items = Array.from({ length: 5000 }, () => ({ slug: "nac", doseAmount: 1, doseUnit: "mg" }));
    const r = await audit(
      req("http://x/api/protocol/audit", {
        method: "POST",
        body: JSON.stringify({ items }),
        headers: { "content-type": "application/json" },
      }),
    );
    expect(r.status).toBe(400); // max 200
  });

  it("account scoping isolates two cookies + no cookie 401", async () => {
    const a = generateRef();
    const b = generateRef();
    const noCookie = await listProtocols(req("http://x/api/protocols"));
    expect(noCookie.status).toBe(401);

    const created = await createProtocol(
      req("http://x/api/protocols", {
        method: "POST",
        body: JSON.stringify({ name: "A", items: [] }),
        headers: { "content-type": "application/json" },
        cookie: `apothecary_account_ref=${a}`,
      }),
    );
    expect(created.status).toBe(201);

    const listA = await (
      await listProtocols(req("http://x/api/protocols", { cookie: `apothecary_account_ref=${a}` }))
    ).json();
    const listB = await (
      await listProtocols(req("http://x/api/protocols", { cookie: `apothecary_account_ref=${b}` }))
    ).json();
    expect(listA.protocols.length).toBeGreaterThanOrEqual(1);
    expect(listB.protocols.length).toBe(0);
    expect(listA.protocols[0].accountRef).toBe(a);
  });
});
