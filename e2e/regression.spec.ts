import { test, expect } from "@playwright/test";

test.describe("Regression: Existing features still work", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');
  });

  test("page loads without errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');
    await page.waitForTimeout(1000);

    expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
  });

  test("header displays CV Builder branding", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "CV Builder" })).toBeVisible();
  });

  test("empty state shows preview placeholder", async ({ page }) => {
    await expect(
      page.getByText("Your CV preview will appear here")
    ).toBeVisible();
  });

  test("filling name shows preview content", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Test User");

    const preview = page.locator('[aria-label="CV Preview"]');
    await expect(preview.getByText("Test User")).toBeVisible();
  });

  test("data persists in localStorage across reload", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Persistent User");
    await page.getByLabel("Email").fill("persist@test.com");

    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');

    await expect(page.getByLabel("Full Name")).toHaveValue("Persistent User");
    await expect(page.getByLabel("Email")).toHaveValue("persist@test.com");
  });

  test("Clear All wipes all data after confirmation", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Delete Me");
    await page.getByLabel("Email").fill("delete@me.com");

    page.on("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: /Clear All/i }).click();

    await expect(page.getByLabel("Full Name")).toHaveValue("");
    await expect(page.getByLabel("Email")).toHaveValue("");
  });

  test("Clear All does nothing when dismissed", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Keep Me");

    page.on("dialog", (dialog) => dialog.dismiss());
    await page.getByRole("button", { name: /Clear All/i }).click();

    await expect(page.getByLabel("Full Name")).toHaveValue("Keep Me");
  });

  test("PDF download button is disabled without a name", async ({ page }) => {
    const pdfBtn = page.getByRole("button", { name: /Download/i });
    await expect(pdfBtn).toBeDisabled();
  });

  test("PDF download button becomes enabled after entering name", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("PDF Test");
    const pdfBtn = page.getByRole("button", { name: "Download CV as PDF" });
    await expect(pdfBtn).toBeEnabled();
  });

  test("Import and Export buttons are visible in header", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Import CV data from JSON file" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Export CV data as JSON" })
    ).toBeVisible();
  });

  test("backward compatibility: localStorage without templateId loads as classic", async ({
    page,
  }) => {
    await page.evaluate(() => {
      const legacyData = {
        personalInfo: {
          fullName: "Legacy User",
          email: "legacy@test.com",
          phone: "",
          location: "",
          linkedin: "",
        },
        summary: "",
        experiences: [],
        education: [],
        skills: [],
        languages: [],
      };
      localStorage.setItem("cv_builder_data", JSON.stringify(legacyData));
    });

    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');

    await expect(page.getByLabel("Full Name")).toHaveValue("Legacy User");
    await expect(
      page.getByRole("button", { name: "Select Classic template" })
    ).toHaveAttribute("aria-pressed", "true");
  });
});
