import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // All test files live in specs/
  testDir: "./specs",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ["html", { outputFolder: "reports/html", open: "never" }],
    ["list"],
  ],

  // Shared defaults for every test
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  // Snapshot config — disable animations to avoid flaky diffs
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01,
      animations: "disabled",
    },
  },

  // Screenshot / snapshot artefacts stored inside e2e/
  snapshotDir: "./reports/test-results/snapshots",
  outputDir: "./reports/test-results",

  projects: [
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1920, height: 1080 },
      },
    },
  ],

  // Auto-start the Next.js dev server before the suite
  webServer: {
    command: "npm run dev",
    cwd: "../",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
