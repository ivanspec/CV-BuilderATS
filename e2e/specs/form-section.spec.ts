import { test, expect } from "../fixtures";

test.describe("Feature F10: FormSection Collapsible", () => {
  test("TC-FS-01 — Personal Info section is open by default", async ({ builder }) => {
    expect(await builder.personalInfo.isExpanded()).toBe(true);
    await expect(builder.personalInfo.content).toBeVisible();
  });

  test("TC-FS-02 — clicking toggle collapses the section", async ({ builder }) => {
    await builder.personalInfo.toggle();
    expect(await builder.personalInfo.isExpanded()).toBe(false);
    await expect(builder.personalInfo.content).not.toBeVisible();
  });

  test("TC-FS-03 — clicking toggle again re-opens the section", async ({ builder }) => {
    await builder.personalInfo.toggle(); // collapse
    await builder.personalInfo.toggle(); // re-open
    expect(await builder.personalInfo.isExpanded()).toBe(true);
    await expect(builder.personalInfo.content).toBeVisible();
  });

  test("TC-FS-04 — Experience section toggle works", async ({ builder }) => {
    await builder.experience.toggle();
    expect(await builder.experience.isExpanded()).toBe(false);
    await builder.experience.toggle();
    expect(await builder.experience.isExpanded()).toBe(true);
  });

  test("TC-FS-05 — Education section toggle works", async ({ builder }) => {
    await builder.education.toggle();
    expect(await builder.education.isExpanded()).toBe(false);
    await builder.education.toggle();
    expect(await builder.education.isExpanded()).toBe(true);
  });

  test("TC-FS-badge — Experience badge increments when items are added", async ({
    builder,
  }) => {
    await builder.experience.addEntry();
    await expect(builder.experience.badge).toHaveText("1");
    await builder.experience.addEntry();
    await expect(builder.experience.badge).toHaveText("2");
  });

  test("Skills badge increments when skills are added", async ({ builder }) => {
    await builder.skills.addSkillByEnter("React");
    await expect(builder.skills.badge).toHaveText("1");
    await builder.skills.addSkillByEnter("Vue");
    await expect(builder.skills.badge).toHaveText("2");
  });
});
