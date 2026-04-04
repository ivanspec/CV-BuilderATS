import { test, expect } from '@playwright/test';
import { AppPage } from '../page-objects/app.page';
import { TEST_DATA, LONG_SUMMARIES, COMPLEX_TEST_DATA } from '../fixtures/cv-data';

test.describe('CV Builder P0 Test Cases', () => {
  let app: AppPage;

  // Global test data is loaded from ../fixtures/cv-data.ts

  test.beforeEach(async ({ page }) => {
    app = new AppPage(page);
    await app.goto();
    // Clear local storage for a clean test run
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('TC-P0-01: E2E Happy Path - Complete CV Generation', async ({ page }) => {
    // 1. Fill Personal Information
    await app.personalInfo.fill(TEST_DATA.personal);

    // 2. Fill Summary
    await app.summary.fill(TEST_DATA.summary);

    // 3. Add Education
    await app.education.addEducation(TEST_DATA.education);

    // 4. Add Experience
    await app.experience.addExperience(TEST_DATA.experience);

    // 5. Add Skill
    await app.skills.addSkill('hard', TEST_DATA.skill);

    // 6. Verify Preview Reflection
    await expect(app.preview.container).toBeVisible();

    // Check core fields in the preview
    await expect(app.preview.container).toContainText(TEST_DATA.personal.fullName);
    await expect(app.preview.container).toContainText(TEST_DATA.personal.jobTitle);
    await expect(app.preview.container).toContainText(TEST_DATA.summary);
    await expect(app.preview.container).toContainText(TEST_DATA.education.degree);
    await expect(app.preview.container).toContainText(TEST_DATA.experience.jobTitle);
    await expect(app.preview.container).toContainText(TEST_DATA.skill);
  });

  test('TC-P0-02: Form State Persistence (Local Storage)', async ({ page }) => {
    const fullName = 'Jane Doe';

    // 1. Fill Personal Information
    await app.personalInfo.fill({ fullName });

    // 2. Reload the page
    await app.reload();

    // 3. Verify that the Personal Information field is still populated
    await expect(app.personalInfo.fullNameInput).toHaveValue(fullName);
  });

  test('TC-P0-03: Skills Visibility Toggle', async ({ page }) => {
    const skillName = 'Tailwind CSS';

    // 1. Add a skill
    await app.skills.addSkill('hard', skillName);

    // 2. Verify it is visible in preview
    await expect(app.preview.container).toContainText(skillName);

    // 3. Toggle visibility off
    await app.skills.toggleVisibility('hard');

    // 4. Verify the skill is NOT in the CV Preview
    // Note: It might still be in the DOM but hidden. 
    // In our implementation, hidden skills are not rendered in the preview list.
    await expect(app.preview.container).not.toContainText(skillName);

    // 5. Toggle visibility back on
    await app.skills.toggleVisibility('hard');

    // 6. Verify the skill IS back in the CV Preview
    await expect(app.preview.container).toContainText(skillName);
  });

  test('TC-P0-04: Complex Data Entry - Large Summary, Multiple Experiences and Skills', async ({ page }) => {
    const longSummary = `${LONG_SUMMARIES.block1}\n${LONG_SUMMARIES.block2}\n${LONG_SUMMARIES.block3}`;
    
    // 1. Fill Large Summary
    await app.personalInfo.fill(TEST_DATA.personal);
    await app.summary.fill(longSummary);

    // 2. Add 3 Experiences
    for (const exp of COMPLEX_TEST_DATA.experiences) {
      await app.experience.addExperience(exp);
    }

    // 3. Add 3 Skills (Hard, Soft, Tools)
    for (const skill of COMPLEX_TEST_DATA.skills) {
      await app.skills.addSkill(skill.category, skill.name);
    }

    // 4. Verify in Preview
    await expect(app.preview.container).toContainText(longSummary);
    for (const exp of COMPLEX_TEST_DATA.experiences) {
      await expect(app.preview.container).toContainText(exp.jobTitle);
    }
    for (const skill of COMPLEX_TEST_DATA.skills) {
      await expect(app.preview.container).toContainText(skill.name);
    }
  });
});
