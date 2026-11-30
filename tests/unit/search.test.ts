import { describe, expect, it } from "vitest";
import { searchSupplements, compareSupplements, fuzzyScore } from "@/lib/search";
import { listSupplements } from "@/lib/data";

const all = listSupplements();

describe("search", () => {
  it("finds named priorities", () => {
    expect(searchSupplements(all, { query: "zinc picolinate" })[0].slug).toBe("zinc-picolinate");
    expect(searchSupplements(all, { query: "GHK" }).some((s) => s.slug === "ghk-cu")).toBe(true);
  });
  it("filters preserving query", () => {
    const out = searchSupplements(all, { query: "zinc", categorySlug: "minerals" });
    expect(out.every((s) => s.categorySlug === "minerals")).toBe(true);
  });
  it("compares up to 4", () => {
    expect(compareSupplements(all, ["nac", "zinc-picolinate", "ghk-cu"]).length).toBe(3);
  });
  it("fuzzy subsequence", () => {
    expect(fuzzyScore("zn", "zinc")).toBeGreaterThan(0);
    expect(fuzzyScore("zz", "zinc")).toBe(0);
  });
});
