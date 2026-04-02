import { test, expect } from "../fixtures";

test.describe("Feature F9: Skills Form", () => {
  test("TC-SKL-01 — pressing Enter adds a skill tag", async ({ builder }) => {
    await builder.skills.addSkillByEnter("TypeScript");
    await expect(builder.skills.skillTag("TypeScript")).toBeVisible();
  });

  test("TC-SKL-02 — clicking Add button adds a skill and clears input", async ({
    builder,
  }) => {
    await builder.skills.addSkillByButton("React");
    await expect(builder.skills.skillTag("React")).toBeVisible();
    await expect(builder.skills.skillInput).toHaveValue("");
  });

  test("TC-SKL-03 — duplicate skill (same case) is rejected", async ({ builder }) => {
    await builder.skills.addSkillByEnter("TypeScript");
    await builder.skills.addSkillByEnter("TypeScript");
    // Only one tag should exist
    await expect(builder.skills.skillTag("TypeScript")).toHaveCount(1);
  });

  test("TC-SKL-04 — duplicate skill (different case) is rejected — case-insensitive", async ({
    builder,
  }) => {
    await builder.skills.addSkillByEnter("typescript");
    await builder.skills.addSkillByEnter("TypeScript");
    const allTags = builder["page"].locator('[data-testid^="skill-tag-"]');
    await expect(allTags).toHaveCount(1);
  });

  test("TC-SKL-05 — empty skill input is ignored", async ({ builder }) => {
    await builder.skills.skillInput.press("Enter");
    const tags = builder["page"].locator('[data-testid^="skill-tag-"]');
    await expect(tags).toHaveCount(0);
  });

  test("TC-SKL-06 — skills appear in CV Preview", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Skills Test" });
    await builder.skills.addSkillByEnter("Python");
    await builder.skills.addSkillByEnter("Docker");
    await expect(builder.preview.panel.getByText("Python")).toBeVisible();
    await expect(builder.preview.panel.getByText("Docker")).toBeVisible();
  });

  test("TC-SKL-07 — removing a skill tag removes it from preview", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Remove Skill" });
    await builder.skills.addSkillByEnter("Python");
    await builder.skills.removeSkill("Python");
    await expect(builder.skills.skillTag("Python")).not.toBeVisible();
    await expect(builder.preview.panel.getByText("Python")).not.toBeVisible();
  });

  test("TC-SKL-08 — Add Language entry with name and proficiency", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Language Test" });
    const lang = await builder.languages.addEntry();
    await lang.fill("French", "Advanced");
    await expect(builder.preview.panel.getByText("French")).toBeVisible();
    await expect(builder.preview.panel.getByText("Advanced")).toBeVisible();
  });

  test("TC-SKL-09 — proficiency dropdown has all 5 levels", async ({ builder }) => {
    const lang = await builder.languages.addEntry();
    for (const level of ["Native", "Fluent", "Advanced", "Intermediate", "Basic"]) {
      await expect(
        lang.proficiencySelect.locator(`option[value="${level}"]`)
      ).toBeAttached();
    }
  });

  test("TC-SKL-10 — removing a language removes it from preview", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Remove Lang" });
    const lang = await builder.languages.addEntry();
    await lang.fill("German", "Fluent");
    await lang.remove();
    await expect(lang.root).not.toBeVisible();
    await expect(builder.preview.panel.getByText("German")).not.toBeVisible();
  });

  test("TC-SKL-11 — language entry with empty name excluded from preview", async ({
    builder,
  }) => {
    await builder.personalInfo.fill({ fullName: "Empty Lang" });
    const lang = await builder.languages.addEntry();
    // leave name blank, just set proficiency
    await lang.proficiencySelect.selectOption("Native");
    const previewText = await builder.preview.panel.innerText();
    // Should not have a blank line or stray "Native" without a language name
    expect(previewText).not.toMatch(/^\s*Native\s*$/m);
  });
});
