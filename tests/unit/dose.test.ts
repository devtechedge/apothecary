import { describe, expect, it } from "vitest";
import { calcDose, dailyTotals } from "@/lib/dose";
import { getSupplement, listSupplements } from "@/lib/data";

describe("dose math", () => {
  it("applies real elemental fraction for zinc picolinate", () => {
    const s = getSupplement("zinc-picolinate")!;
    const r = calcDose({ supplement: s, amount: 100, unit: "mg", formName: s.forms[0].name });
    expect(r.elementalFraction).toBe(0.15);
    expect(r.effectiveAmount).toBeCloseTo(15, 5);
    expect(r.effectiveUnit).toBe("mg");
  });
  it("does not invent conversion across units", () => {
    const s = getSupplement("collagen-hydrolysate")!;
    const r = calcDose({ supplement: s, amount: 1, unit: "scoop", formName: s.forms[0].name });
    expect(r.effectiveAmount).toBeNull();
    expect(r.indicative).toBe(true);
  });
  it("flags above typical range", () => {
    const s = getSupplement("zinc-picolinate")!;
    const r = calcDose({ supplement: s, amount: 500, unit: "mg", formName: s.forms[0].name });
    expect(r.aboveTypicalRange).toBe(true);
    expect(r.exceedsUpperLimit).toBe(true);
  });
  it("sums daily totals per slug", () => {
    const all = listSupplements();
    const totals = dailyTotals(all, [
      { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "morning", note: "" },
      { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "evening", note: "" },
    ]);
    expect(totals[0].totalEffective).toBe(1200);
  });
});
