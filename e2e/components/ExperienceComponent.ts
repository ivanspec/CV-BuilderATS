import type { Page, Locator } from "@playwright/test";

/**
 * Represents one Experience entry inside the Experience form section.
 * The `entryId` is the dynamic UUID assigned by the reducer.
 */
export class ExperienceEntryComponent {
  readonly root: Locator;
  readonly jobTitleInput: Locator;
  readonly companyInput: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly currentlyWorkingCheckbox: Locator;
  readonly removeBtn: Locator;
  readonly addAchievementBtn: Locator;

  constructor(
    private readonly page: Page,
    readonly entryId: string
  ) {
    this.root = page.getByTestId(`experience-entry-${entryId}`);
    this.jobTitleInput = page.getByTestId(`input-experience-${entryId}-jobTitle`);
    this.companyInput = page.getByTestId(`input-experience-${entryId}-company`);
    this.startDateInput = page.getByTestId(`input-experience-${entryId}-startDate`);
    this.endDateInput = page.getByTestId(`input-experience-${entryId}-endDate`);
    this.currentlyWorkingCheckbox = page.getByTestId(`input-experience-${entryId}-currentlyWorking`);
    this.removeBtn = page.getByTestId(`btn-remove-experience-${entryId}`);
    this.addAchievementBtn = page.getByTestId(`btn-add-achievement-${entryId}`);
  }

  achievementInput(index: number): Locator {
    return this.page.getByTestId(`input-experience-${this.entryId}-achievement-${index}`);
  }

  removeAchievementBtn(index: number): Locator {
    return this.page.getByTestId(`btn-remove-achievement-${this.entryId}-${index}`);
  }

  async fill(data: {
    jobTitle?: string;
    company?: string;
    startDate?: string;
    endDate?: string;
    currentlyWorking?: boolean;
  }) {
    if (data.jobTitle !== undefined) await this.jobTitleInput.fill(data.jobTitle);
    if (data.company !== undefined) await this.companyInput.fill(data.company);
    if (data.startDate !== undefined) await this.startDateInput.fill(data.startDate);
    if (data.endDate !== undefined && !data.currentlyWorking)
      await this.endDateInput.fill(data.endDate);
    if (data.currentlyWorking !== undefined) {
      const checked = await this.currentlyWorkingCheckbox.isChecked();
      if (data.currentlyWorking !== checked)
        await this.currentlyWorkingCheckbox.click();
    }
  }

  async fillAchievement(index: number, text: string) {
    await this.achievementInput(index).fill(text);
  }

  async addAchievement() {
    await this.addAchievementBtn.click();
  }

  async remove() {
    await this.removeBtn.click();
  }
}

/**
 * Represents the Work Experience form section.
 * Maps to <FormSection testId="experience">.
 */
export class ExperienceFormComponent {
  readonly section: Locator;
  readonly toggleBtn: Locator;
  readonly content: Locator;
  readonly addBtn: Locator;
  readonly badge: Locator;

  constructor(private readonly page: Page) {
    this.section = page.getByTestId("section-experience");
    this.toggleBtn = page.getByTestId("section-toggle-experience");
    this.content = page.getByTestId("section-content-experience");
    this.addBtn = page.getByTestId("btn-add-experience");
    this.badge = page.getByTestId("section-badge-experience");
  }

  async addEntry(): Promise<ExperienceEntryComponent> {
    await this.addBtn.click();
    // The new entry root elements inside the section
    const entries = this.page.locator('[data-testid^="experience-entry-"]');
    const count = await entries.count();
    const lastEntry = entries.nth(count - 1);
    const testId = await lastEntry.getAttribute("data-testid");
    const entryId = testId!.replace("experience-entry-", "");
    return new ExperienceEntryComponent(this.page, entryId);
  }

  async getEntryIds(): Promise<string[]> {
    const entries = this.page.locator('[data-testid^="experience-entry-"]');
    const count = await entries.count();
    const ids: string[] = [];
    for (let i = 0; i < count; i++) {
      const testId = await entries.nth(i).getAttribute("data-testid");
      if (testId) ids.push(testId.replace("experience-entry-", ""));
    }
    return ids;
  }

  entry(id: string): ExperienceEntryComponent {
    return new ExperienceEntryComponent(this.page, id);
  }

  async toggle() {
    await this.toggleBtn.click();
  }

  async isExpanded(): Promise<boolean> {
    return (await this.toggleBtn.getAttribute("aria-expanded")) === "true";
  }
}
