import { test, expect } from "../fixtures";

test.describe("Feature F3: Template Picker", () => {
  test("all 4 templates are shown", async ({ builder }) => {
    for (const id of ["classic", "modern", "minimalist", "executive"] as const) {
      await expect(builder.templatePicker.templateBtn(id)).toBeVisible();
    }
  });

  test("Classic is selected by default", async ({ builder }) => {
    expect(await builder.templatePicker.getActiveTemplateId()).toBe("classic");
    await expect(builder.templatePicker.templateBtn("modern")).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  test("clicking a template switches the active selection", async ({ builder }) => {
    await builder.templatePicker.selectTemplate("modern");
    await expect(builder.templatePicker.templateBtn("modern")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(builder.templatePicker.templateBtn("classic")).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  test("switching to Modern updates the preview styling", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Preview Test" });
    await builder.templatePicker.selectTemplate("modern");
    const h1 = builder.preview.panel.locator("h1").first();
    await expect(h1).not.toHaveClass(/uppercase/);
  });

  test("switching to Executive shows serif font class", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Exec Test" });
    await builder.templatePicker.selectTemplate("executive");
    const serifEl = builder.preview.panel.locator("div[class*='serif']").first();
    await expect(serifEl).toBeVisible();
  });

  test("template selection persists across reload", async ({ builder, page }) => {
    await builder.personalInfo.fill({ fullName: "Persist Test" });
    await builder.templatePicker.selectTemplate("executive");
    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');
    await expect(builder.templatePicker.templateBtn("executive")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  test("can cycle through all templates without errors", async ({ builder }) => {
    const errors = builder.collectConsoleErrors();
    await builder.personalInfo.fill({ fullName: "Cycle Test" });

    for (const id of ["modern", "minimalist", "executive", "classic"] as const) {
      await builder.templatePicker.selectTemplate(id);
      await expect(builder.templatePicker.templateBtn(id)).toHaveAttribute(
        "aria-pressed",
        "true"
      );
    }
    expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
  });

  test("Clear All resets template to Classic", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Clear Test" });
    await builder.templatePicker.selectTemplate("modern");
    await builder.header.clickClearAll();
    await expect(builder.templatePicker.templateBtn("classic")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  test("each template shows description text", async ({ builder }) => {
    await expect(builder.templatePicker.picker.getByText("Traditional layout")).toBeVisible();
    await expect(builder.templatePicker.picker.getByText("Contemporary style")).toBeVisible();
    await expect(builder.templatePicker.picker.getByText("Ultra-clean design")).toBeVisible();
    await expect(builder.templatePicker.picker.getByText("Bold serif typography")).toBeVisible();
  });
});
