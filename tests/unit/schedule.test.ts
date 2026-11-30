import { describe, expect, it } from "vitest";
import { buildSchedule } from "@/lib/schedule";
import { listSupplements } from "@/lib/data";

const all = listSupplements();

describe("schedule", () => {
  it("orders slots deterministically and is honest", () => {
    const s = buildSchedule(
      all,
      [
        { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "evening", note: "" },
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
    expect(s.entries[0].slot).not.toBe("evening");
    expect(s.disclaimer.toLowerCase()).toContain("not medical advice");
    expect(s.snapshotDate).toBe("2026-12-01");
  });
  it("skips unknown slugs", () => {
    const s = buildSchedule(
      all,
      [{ slug: "nope", doseAmount: 1, doseUnit: "mg", form: "x", slot: "morning", note: "" }],
      "2026-12-01",
    );
    expect(s.entries).toHaveLength(0);
  });
});
