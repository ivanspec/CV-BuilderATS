import { test, expect } from "../fixtures";

test.describe("Regression: Core app stability", () => {
  test("page loads without console errors", async ({ builder, page }) => {
    const errors = builder.collectConsoleErrors();
    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');
    await page.waitForTimeout(1000);
    expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
  });

  test("header shows CV Builder branding", async ({ builder }) => {
    await expect(builder.header.title).toHaveText("CV Builder");
  });

  test("empty state shows preview placeholder", async ({ builder }) => {
    await expect(builder.preview.emptyState).toBeVisible();
  });

  test("filling Full Name updates the preview live", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Test User" });
    await expect(builder.preview.panel.getByText("Test User")).toBeVisible();
  });

  test("data persists in localStorage across reload", async ({ builder, page }) => {
    await builder.personalInfo.fill({ fullName: "Persistent User", email: "p@test.com" });
    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Persistent User");
    await expect(builder.personalInfo.emailInput).toHaveValue("p@test.com");
  });

  test("Clear All wipes all data after confirmation", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Delete Me", email: "del@me.com" });
    await builder.header.clickClearAll();
    await expect(builder.personalInfo.fullNameInput).toHaveValue("");
    await expect(builder.personalInfo.emailInput).toHaveValue("");
  });

  test("Clear All does nothing when dismissed", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Keep Me" });
    await builder.header.clickClearAllAndDismiss();
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Keep Me");
  });

  test("PDF button is disabled without a name", async ({ builder }) => {
    await expect(builder.header.downloadPdfBtn).toBeDisabled();
  });

  test("PDF button becomes enabled after entering a name", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "PDF Test" });
    await expect(builder.header.downloadPdfBtn).toBeEnabled();
  });

  test("Import and Export buttons are visible", async ({ builder }) => {
    await expect(builder.header.importBtn).toBeVisible();
    await expect(builder.header.exportBtn).toBeVisible();
  });

  test("backward compat: localStorage without templateId loads as Classic", async ({
    builder,
    page,
  }) => {
    await page.evaluate(() => {
      localStorage.setItem(
        "cv_builder_data",
        JSON.stringify({
          personalInfo: { fullName: "Legacy User", email: "l@t.com", phone: "", location: "", linkedin: "" },
          summary: "",
          experiences: [],
          education: [],
          skills: [],
          languages: [],
        })
      );
    });
    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Legacy User");
    await expect(builder.templatePicker.templateBtn("classic")).toHaveAttribute("aria-pressed", "true");
  });
});
