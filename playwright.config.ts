import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env["CI"]);
const port = 43127;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",

  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,

  ...(isCI && { workers: 1 }),

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL,

    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",

    locale: "fr-FR",
    timezoneId: "Europe/Paris",
    colorScheme: "dark",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
  ],

  webServer: {
    command: `pnpm dev --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
