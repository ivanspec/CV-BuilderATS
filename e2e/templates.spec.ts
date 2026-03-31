import { test, expect } from "@playwright/test";

test.describe("Feature F3: Template Picker", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForSelector('[aria-label="CV Form"]');
  });

  test("template picker shows all 4 templates", async ({ page }) => {
    for (const name of ["Classic", "Modern", "Minimalist", "Executive"]) {
      await expect(
        page.getByRole("button", { name: `Select ${name} template` })
      ).toBeVisible();
    }
  });

  test("Classic template is selected by default", async ({ page }) => {
    const classicBtn = page.getByRole("button", {
      name: "Select Classic template",
    });
    await expect(classicBtn).toHaveAttribute("aria-pressed", "true");

    const modernBtn = page.getByRole("button", {
      name: "Select Modern template",
    });
    await expect(modernBtn).toHaveAttribute("aria-pressed", "false");
  });

  test("clicking a template switches the active selection", async ({
    page,
  }) => {
    const modernBtn = page.getByRole("button", {
      name: "Select Modern template",
    });
    await modernBtn.click();
    await expect(modernBtn).toHaveAttribute("aria-pressed", "true");

    const classicBtn = page.getByRole("button", {
      name: "Select Classic template",
    });
    await expect(classicBtn).toHaveAttribute("aria-pressed", "false");
  });

  test("switching to Modern template updates the preview styling", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Preview Test");

    await page
      .getByRole("button", { name: "Select Modern template" })
      .click();

    const preview = page.locator('[aria-label="CV Preview"]');
    await expect(preview.locator("h1").first()).not.toHaveClass(/uppercase/);
  });

  test("switching to Minimalist template updates the preview styling", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Minimal Test");
    await page.getByLabel("Summary").fill("Testing minimalist layout");

    await page
      .getByRole("button", { name: "Select Minimalist template" })
      .click();

    const preview = page.locator('[aria-label="CV Preview"]');
    const sectionHeader = preview.locator("h2").first();
    await expect(sectionHeader).toBeVisible();
    const letterSpacing = await sectionHeader.evaluate(
      (el) => getComputedStyle(el).letterSpacing
    );
    expect(parseFloat(letterSpacing)).toBeGreaterThan(0);
  });

  test("switching to Executive template shows serif font class", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Exec Test");

    await page
      .getByRole("button", { name: "Select Executive template" })
      .click();

    const preview = page.locator('[aria-label="CV Preview"]');
    const templateRoot = preview.locator("div[class*='serif']").first();
    await expect(templateRoot).toBeVisible();
  });

  test("template selection persists across page reload", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Persist Test");

    await page
      .getByRole("button", { name: "Select Executive template" })
      .click();
    await expect(
      page.getByRole("button", { name: "Select Executive template" })
    ).toHaveAttribute("aria-pressed", "true");

    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');

    await expect(
      page.getByRole("button", { name: "Select Executive template" })
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("can switch through all templates without errors", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Cycle Test");
    await page.getByLabel("Summary").fill("Testing all templates");

    const templates = ["Modern", "Minimalist", "Executive", "Classic"];
    for (const name of templates) {
      await page
        .getByRole("button", { name: `Select ${name} template` })
        .click();
      await expect(
        page.getByRole("button", { name: `Select ${name} template` })
      ).toHaveAttribute("aria-pressed", "true");
    }

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    await page.waitForTimeout(500);
    expect(
      consoleErrors.filter((e) => !e.includes("favicon"))
    ).toHaveLength(0);
  });

  test("Clear All resets template to classic", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Clear Test");
    await page
      .getByRole("button", { name: "Select Modern template" })
      .click();

    page.on("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: /Clear All/i }).click();

    await expect(
      page.getByRole("button", { name: "Select Classic template" })
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("each template shows its description text", async ({ page }) => {
    await expect(page.getByText("Traditional layout")).toBeVisible();
    await expect(page.getByText("Contemporary style")).toBeVisible();
    await expect(page.getByText("Ultra-clean design")).toBeVisible();
    await expect(page.getByText("Bold serif typography")).toBeVisible();
  });
});
