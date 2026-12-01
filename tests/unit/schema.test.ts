import { describe, expect, it } from "vitest";
import { protocolCreateSchema, adherenceSchema, protocolItemSchema } from "@/lib/schema";

describe("schema", () => {
  it("accepts valid protocol", () => {
    const r = protocolCreateSchema.safeParse({
      name: "x",
      items: [{ slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "morning", note: "" }],
    });
    expect(r.success).toBe(true);
  });
  it("rejects bad slug and negative dose", () => {
    expect(protocolItemSchema.safeParse({ slug: "BAD SLUG", doseAmount: -1, doseUnit: "mg" }).success).toBe(
      false,
    );
  });
  it("rejects unknown slot", () => {
    expect(
      adherenceSchema.safeParse({
        protocolId: "p",
        date: "2026-12-01",
        slot: "nope",
        slug: "nac",
        taken: true,
      }).success,
    ).toBe(false);
  });
  it("rejects bad date", () => {
    expect(
      adherenceSchema.safeParse({
        protocolId: "p",
        date: "12/01/2026",
        slot: "morning",
        slug: "nac",
        taken: true,
      }).success,
    ).toBe(false);
  });
});
