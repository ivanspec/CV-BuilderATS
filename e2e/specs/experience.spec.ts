import { test, expect } from "../fixtures";

test.describe("Feature F7: Experience Form", () => {
  test("TC-EXP-01 — Add Experience button creates a new entry", async ({ builder }) => {
    const entry = await builder.experience.addEntry();
    await expect(entry.root).toBeVisible();
  });

  test("TC-EXP-02 — filling experience fields shows them in preview", async ({ builder }) => {
    const entry = await builder.experience.addEntry();
    await entry.fill({ jobTitle: "Software Engineer", company: "Acme Corp" });
    await expect(builder.preview.panel.getByText("Software Engineer")).toBeVisible();
    await expect(builder.preview.panel.getByText("Acme Corp")).toBeVisible();
  });

  test("TC-EXP-03 — Currently Working checkbox clears End Date", async ({ builder }) => {
    const entry = await builder.experience.addEntry();
    await entry.fill({ startDate: "2020-01", endDate: "2024-06" });
    await entry.currentlyWorkingCheckbox.check();
    await expect(entry.endDateInput).toBeDisabled();
  });

  test("TC-EXP-04 — unchecking Currently Working restores End Date field", async ({
    builder,
  }) => {
    const entry = await builder.experience.addEntry();
    await entry.currentlyWorkingCheckbox.check();
    await expect(entry.endDateInput).toBeDisabled();
    await entry.currentlyWorkingCheckbox.uncheck();
    await expect(entry.endDateInput).toBeEnabled();
  });

  test("TC-EXP-05 — new entry starts with one empty achievement bullet", async ({
    builder,
  }) => {
    const entry = await builder.experience.addEntry();
    const firstBullet = entry.achievementInput(0);
    await expect(firstBullet).toBeVisible();
    await expect(firstBullet).toHaveValue("");
    // Only one bullet — remove button should not be visible for a single item
    await expect(entry.removeAchievementBtn(0)).not.toBeVisible();
  });

  test("TC-EXP-06 — filling a bullet and clicking Add creates a second", async ({
    builder,
  }) => {
    const entry = await builder.experience.addEntry();
    await entry.fillAchievement(0, "Led migration to microservices");
    await entry.addAchievement();
    await expect(entry.achievementInput(1)).toBeVisible();
  });

  test("TC-EXP-07 — removing the only achievement bullet keeps one empty row", async ({
    builder,
  }) => {
    const entry = await builder.experience.addEntry();
    await entry.fillAchievement(0, "Some work");
    await entry.addAchievement();
    // Now two bullets — remove the first
    await entry.removeAchievementBtn(0).click();
    // Still one bullet remains
    await expect(entry.achievementInput(0)).toBeVisible();
  });

  test("TC-EXP-08 — removing an experience entry removes it from the form", async ({
    builder,
  }) => {
    const entry = await builder.experience.addEntry();
    await entry.fill({ jobTitle: "Temp Job", company: "Temp Co" });
    await entry.remove();
    await expect(entry.root).not.toBeVisible();
    await expect(builder.preview.panel.getByText("Temp Job")).not.toBeVisible();
  });

  test("TC-EXP-09 — multiple entries appear in insertion order", async ({ builder }) => {
    const e1 = await builder.experience.addEntry();
    await e1.fill({ jobTitle: "First Job", company: "Company A" });
    const e2 = await builder.experience.addEntry();
    await e2.fill({ jobTitle: "Second Job", company: "Company B" });

    const previewText = await builder.preview.panel.innerText();
    expect(previewText.indexOf("First Job")).toBeLessThan(
      previewText.indexOf("Second Job")
    );
  });

  test("TC-EXP-10 — experience badge increments when entries are added", async ({
    builder,
  }) => {
    await builder.experience.addEntry();
    await expect(builder.experience.badge).toHaveText("1");
    await builder.experience.addEntry();
    await expect(builder.experience.badge).toHaveText("2");
  });
});
