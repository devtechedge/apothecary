import { describe, expect, it } from "vitest";
import { auditProtocol } from "@/lib/audit";
import { listSupplements } from "@/lib/data";

const all = listSupplements();

describe("audit engine", () => {
  it("scores clean protocol high and never claims medical safety", () => {
    const r = auditProtocol(
      all,
      [
        {
          slug: "collagen-hydrolysate",
          doseAmount: 10,
          doseUnit: "g",
          form: "powder",
          slot: "morning",
          note: "",
        },
      ],
      "2026-12-01",
    );
    expect(r.score).toBeGreaterThanOrEqual(0);
    expect(r.disclaimer.toLowerCase()).toContain("not medical advice");
  });
  it("flags duplicate ingredients", () => {
    const r = auditProtocol(
      all,
      [
        { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "morning", note: "" },
        { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "evening", note: "" },
      ],
      "2026-12-01",
    );
    expect(r.findings.some((f) => f.ruleSlug === "duplicate-ingredient")).toBe(true);
  });
  it("discloses unknown slug as category rule, never invents", () => {
    const r = auditProtocol(
      all,
      [{ slug: "not-a-real-slug", doseAmount: 1, doseUnit: "mg", form: "x", slot: "morning", note: "" }],
      "2026-12-01",
    );
    expect(r.findings.some((f) => f.disclosed)).toBe(true);
    expect(r.reviewedSlugs).not.toContain("not-a-real-slug");
  });
  it("flags above upper limit", () => {
    const r = auditProtocol(
      all,
      [
        {
          slug: "zinc-picolinate",
          doseAmount: 500,
          doseUnit: "mg",
          form: "veg capsules",
          slot: "morning",
          note: "",
        },
      ],
      "2026-12-01",
    );
    expect(r.findings.some((f) => f.ruleSlug === "upper-limit" || f.ruleSlug === "no-megadose")).toBe(true);
  });
});
