import { expect, test } from "@playwright/test";

test.describe("Application", () => {
  test("should successfully load the homepage", async ({ page }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);

    await expect(page.locator("#__nuxt")).toBeVisible();
  });
});
