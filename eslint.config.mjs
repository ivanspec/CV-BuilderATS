import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import playwright from "eslint-plugin-playwright";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Apply Playwright recommended rules ONLY to test files
    ...playwright.configs["flat/recommended"],
    files: ["test/e2e/**/*.{test,spec}.{js,ts}"],
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "playwright/no-skipped-test": "warn", // Warn instead of error for skips
      "playwright/no-force-option": "warn",  // Encourage cleaner actions
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "test/playwright-report/**",
    "test/test-results/**",
  ]),
]);

export default eslintConfig;
