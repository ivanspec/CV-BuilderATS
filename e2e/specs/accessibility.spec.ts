import { test, expect } from "../fixtures";
import { FULL_CV_DATA } from "../data/cv-payloads";

test.describe("Feature F12: Accessibility", () => {
  test("TC-A11Y-06 — CV Preview region has aria-label", async ({ builder }) => {
    await expect(
      builder["page"].locator('[aria-label="CV Preview"]')
    ).toHaveCount(1);
  });

  test("TC-A11Y-07 — CV Form region has aria-label", async ({ builder }) => {
    await expect(
      builder["page"].locator('[aria-label="CV Form"]')
    ).toHaveCount(1);
  });

  test("TC-A11Y-02 — all primary form fields are reachable by label", async ({ builder }) => {
    await expect(builder.personalInfo.fullNameInput).toBeVisible();
    await expect(builder.personalInfo.emailInput).toBeVisible();
    await expect(builder.personalInfo.phoneInput).toBeVisible();
    await expect(builder.personalInfo.locationInput).toBeVisible();
    await expect(builder.personalInfo.linkedinInput).toBeVisible();
  });

  test("TC-A11Y-04 — Clear All is keyboard-triggerable (Enter key)", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Keyboard Test" });
    builder["page"].once("dialog", (d) => d.dismiss());
    await builder.header.clearAllBtn.focus();
    await builder.header.clearAllBtn.press("Enter");
    // Data should remain since we dismissed
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Keyboard Test");
  });

  test("TC-A11Y — template buttons have aria-pressed attribute", async ({ builder }) => {
    for (const id of ["classic", "modern", "minimalist", "executive"] as const) {
      const btn = builder.templatePicker.templateBtn(id);
      const pressed = await btn.getAttribute("aria-pressed");
      expect(pressed === "true" || pressed === "false").toBe(true);
    }
  });

  test("TC-A11Y — PDF download button has descriptive aria-label when disabled", async ({
    builder,
  }) => {
    const label = await builder.header.downloadPdfBtn.getAttribute("aria-label");
    expect(label).toContain("Enter your name first");
  });

  test("TC-A11Y — FormSection toggle buttons have aria-expanded", async ({ builder }) => {
    const toggles = [
      builder.personalInfo.toggleBtn,
      builder.experience.toggleBtn,
      builder.education.toggleBtn,
    ];
    for (const toggle of toggles) {
      const expanded = await toggle.getAttribute("aria-expanded");
      expect(expanded === "true" || expanded === "false").toBe(true);
    }
  });

  test("TC-A11Y — import error alert uses role=alert", async ({ builder, tmpFile }) => {
    // Trigger a validation error
    const filePath = tmpFile({ data: { personalInfo: { fullName: "t" } } });
    await builder.header.importFile(filePath);
    const alert = builder["page"].locator('[role="alert"][data-testid="import-error-alert"]');
    await expect(alert).toBeVisible({ timeout: 5000 });
  });

  test("TC-A11Y — skills list has accessible role=list", async ({ builder }) => {
    await builder.skills.addSkillByEnter("Python");
    await expect(builder.skills.skillsList).toHaveAttribute("role", "list");
  });
});
