import { describe, expect, it } from "vitest";

describe("Unit environment", () => {
  it("should run without a DOM", () => {
    expect("document" in globalThis).toBe(false);
  });
});
