import { describe, expect, it } from "vitest";
import { useNuxtApp } from "#app";

describe("Nuxt environment", () => {
  it("should provide a DOM", () => {
    expect(typeof document).toBe("object");
  });

  it("should provide a Nuxt application", () => {
    const nuxtApp = useNuxtApp();

    expect(nuxtApp).toBeDefined();
  });
});
