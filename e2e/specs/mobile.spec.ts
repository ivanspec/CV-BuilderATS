import { test, expect } from "../fixtures";

// All tests in this file target the mobile viewport project
test.use({ viewport: { width: 390, height: 844 } });

test.describe("Feature F11: Mobile Tab Bar", () => {
  test("TC-MOB-01 — mobile layout shows tab bar", async ({ builder }) => {
    await expect(builder.mobileTabBar.tabBar).toBeVisible();
  });

  test("TC-MOB-02 — switching to Preview tab shows CV preview", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Mobile Test" });
    await builder.mobileTabBar.switchToPreview();
    await expect(builder.preview.panel).toBeVisible();
    // Form panel should be hidden in mobile preview mode
    await expect(builder.mobileTabBar.formPanel).toBeHidden();
  });

  test("TC-MOB-03 — switching back to Edit tab shows the form", async ({ builder }) => {
    await builder.mobileTabBar.switchToPreview();
    await builder.mobileTabBar.switchToEdit();
    await expect(builder.mobileTabBar.formPanel).toBeVisible();
  });

  test("TC-MOB-04 — active tab has blue styling", async ({ builder }) => {
    // Default: edit tab is active
    await expect(builder.mobileTabBar.editTab).toHaveClass(/text-blue-600/);

    await builder.mobileTabBar.switchToPreview();
    await expect(builder.mobileTabBar.previewTab).toHaveClass(/text-blue-600/);
    await expect(builder.mobileTabBar.editTab).not.toHaveClass(/text-blue-600/);
  });
});

test.describe("Responsive layout — Desktop", () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test("TC-MOB-05 — desktop layout shows both panels simultaneously", async ({ builder }) => {
    await expect(builder.mobileTabBar.formPanel).toBeVisible();
    await expect(builder.preview.panel).toBeVisible();
  });
});
