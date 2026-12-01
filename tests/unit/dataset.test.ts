import { describe, expect, it } from "vitest";
import { listSupplements, getSupplement, PRIORITY_SLUGS, SUPPLEMENT_COUNT, SNAPSHOT_DATE } from "@/lib/data";

describe("dataset", () => {
  it("has at least 100 distinct supplements", () => {
    expect(SUPPLEMENT_COUNT).toBeGreaterThanOrEqual(100);
    const slugs = listSupplements().map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("includes the six named priorities first", () => {
    const slugs = listSupplements()
      .slice(0, 6)
      .map((s) => s.slug);
    expect(slugs).toEqual(PRIORITY_SLUGS);
    expect(PRIORITY_SLUGS).toEqual([
      "collagen-hydrolysate",
      "nac",
      "triple-strength-fish-oil",
      "zinc-picolinate",
      "liposomal-glutathione",
      "ghk-cu",
    ]);
  });
  it("has well-formed citations and provenance, review dates", () => {
    for (const s of listSupplements()) {
      expect(s.citations.length).toBeGreaterThan(0);
      for (const c of s.citations) expect(() => new URL(c.url)).not.toThrow();
      expect(() => new URL(s.provenance)).not.toThrow();
      expect(s.lastReviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(s.dose.high).toBeGreaterThanOrEqual(s.dose.low);
    }
  });
  it("only adds rule slugs that exist", async () => {
    const { RULE_SLUGS } = await import("@/lib/rules");
    for (const s of listSupplements()) for (const r of s.ruleSlugs) expect(RULE_SLUGS.has(r)).toBe(true);
  });
  it("unknown slug returns undefined", () => {
    expect(getSupplement("definitely-not-a-supplement")).toBeUndefined();
  });
  it("has a snapshot date", () => expect(SNAPSHOT_DATE).toMatch(/^\d{4}-\d{2}-\d{2}$/));
});
