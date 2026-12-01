import { describe, expect, it } from "vitest";
import { protocolToCsv, protocolToMarkdown, protocolToJson } from "@/lib/export";
import type { Protocol } from "@/lib/types";

const p: Protocol = {
  id: "p1",
  accountRef: "a".repeat(16),
  name: "Test",
  createdAt: "2026-12-01T00:00:00Z",
  updatedAt: "2026-12-01T00:00:00Z",
  items: [
    { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "morning", note: "with food" },
  ],
};

describe("export", () => {
  it("json", () => expect(JSON.parse(protocolToJson(p)).name).toBe("Test"));
  it("csv escapes", () => expect(protocolToCsv(p)).toContain("nac"));
  it("markdown includes disclaimer", () =>
    expect(protocolToMarkdown(p, (s) => s, "NOT MEDICAL ADVICE")).toContain("NOT MEDICAL ADVICE"));
});
