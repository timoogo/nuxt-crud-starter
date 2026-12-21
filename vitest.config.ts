import { defineVitestProject } from "@nuxt/test-utils/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      enabled: false,
      clean: true,
      reportOnFailure: true,
      reportsDirectory: "./coverage",
      reporter: ["text", "html", "lcov"],

      include: ["app/**/*.{ts,vue}", "server/**/*.ts", "shared/**/*.ts"],

      exclude: [
        "**/*.d.ts",
        "**/*.test.ts",
        "**/*.spec.ts",
        "**/types/**",
        "app/components/ui/**",
      ],
    },

    projects: [
      {
        test: {
          name: "unit",
          environment: "node",
          include: ["tests/unit/**/*.test.ts"],
        },
      },

      await defineVitestProject({
        test: {
          name: "integration",
          environment: "nuxt",
          include: ["tests/nuxt/**/*.test.ts"],
        },
      }),
    ],
  },
});
