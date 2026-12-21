export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: {
    enabled: true,
  },

  modules: ["@nuxt/eslint"],

  eslint: {
    config: {
      stylistic: false,
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,

    tsConfig: {
      compilerOptions: {
        noUncheckedIndexedAccess: true,
        exactOptionalPropertyTypes: true,
        noImplicitOverride: true,
        noImplicitReturns: true,
        noFallthroughCasesInSwitch: true,
        noPropertyAccessFromIndexSignature: true,
        forceConsistentCasingInFileNames: true,
      },
    },

    nodeTsConfig: {
      include: [
        "../tests/**/*.ts",
        "../vitest.config.ts",
        "../playwright.config.ts",
      ],
    },
  },
});
