import { describe, expect, it } from "vitest";
import { generateRef, isValidRef, normalizeRef } from "@/lib/account";

describe("account", () => {
  it("generates valid 32-hex refs", () => {
    const r = generateRef();
    expect(r).toMatch(/^[a-f0-9]{32}$/);
    expect(isValidRef(r)).toBe(true);
  });
  it("rejects invalid", () => expect(isValidRef("short")).toBe(false));
  it("normalizes", () => expect(normalizeRef("bad")).toMatch(/^[a-f0-9]{32}$/));
});
