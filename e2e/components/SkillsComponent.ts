import type { Page, Locator } from "@playwright/test";
import type { LanguageProficiency } from "../data/cv-types";

/**
 * Represents the Skills form section.
 * Maps to <FormSection testId="skills">.
 */
export class SkillsFormComponent {
  readonly section: Locator;
  readonly toggleBtn: Locator;
  readonly skillInput: Locator;
  readonly addSkillBtn: Locator;
  readonly skillsList: Locator;
  readonly badge: Locator;

  constructor(private readonly page: Page) {
    this.section = page.getByTestId("section-skills");
    this.toggleBtn = page.getByTestId("section-toggle-skills");
    this.skillInput = page.getByTestId("input-skill");
    this.addSkillBtn = page.getByTestId("btn-add-skill");
    this.skillsList = page.getByTestId("skills-list");
    this.badge = page.getByTestId("section-badge-skills");
  }

  skillTag(name: string): Locator {
    return this.page.getByTestId(`skill-tag-${name}`);
  }

  removeSkillBtn(name: string): Locator {
    return this.page.getByTestId(`btn-remove-skill-${name}`);
  }

  async addSkillByButton(skill: string) {
    await this.skillInput.fill(skill);
    await this.addSkillBtn.click();
  }

  async addSkillByEnter(skill: string) {
    await this.skillInput.fill(skill);
    await this.skillInput.press("Enter");
  }

  async removeSkill(name: string) {
    await this.removeSkillBtn(name).click();
  }

  async toggle() {
    await this.toggleBtn.click();
  }
}

/**
 * Represents the Languages form section.
 * Maps to <FormSection testId="languages">.
 */
export class LanguagesFormComponent {
  readonly section: Locator;
  readonly toggleBtn: Locator;
  readonly addLanguageBtn: Locator;
  readonly badge: Locator;

  constructor(private readonly page: Page) {
    this.section = page.getByTestId("section-languages");
    this.toggleBtn = page.getByTestId("section-toggle-languages");
    this.addLanguageBtn = page.getByTestId("btn-add-language");
    this.badge = page.getByTestId("section-badge-languages");
  }

  async addEntry(): Promise<LanguageEntryComponent> {
    await this.addLanguageBtn.click();
    const entries = this.page.locator('[data-testid^="language-entry-"]');
    const count = await entries.count();
    const lastEntry = entries.nth(count - 1);
    const testId = await lastEntry.getAttribute("data-testid");
    const entryId = testId!.replace("language-entry-", "");
    return new LanguageEntryComponent(this.page, entryId);
  }

  async getEntryIds(): Promise<string[]> {
    const entries = this.page.locator('[data-testid^="language-entry-"]');
    const count = await entries.count();
    const ids: string[] = [];
    for (let i = 0; i < count; i++) {
      const testId = await entries.nth(i).getAttribute("data-testid");
      if (testId) ids.push(testId.replace("language-entry-", ""));
    }
    return ids;
  }

  entry(id: string): LanguageEntryComponent {
    return new LanguageEntryComponent(this.page, id);
  }

  async toggle() {
    await this.toggleBtn.click();
  }
}

/**
 * Represents one Language entry.
 * Maps to <div data-testid="language-entry-{id}">.
 */
export class LanguageEntryComponent {
  readonly root: Locator;
  readonly nameInput: Locator;
  readonly proficiencySelect: Locator;
  readonly removeBtn: Locator;

  constructor(
    private readonly page: Page,
    readonly entryId: string
  ) {
    this.root = page.getByTestId(`language-entry-${entryId}`);
    this.nameInput = page.getByTestId(`input-language-${entryId}-name`);
    this.proficiencySelect = page.getByTestId(`select-language-${entryId}-proficiency`);
    this.removeBtn = page.getByTestId(`btn-remove-language-${entryId}`);
  }

  async fill(name: string, proficiency?: LanguageProficiency) {
    await this.nameInput.fill(name);
    if (proficiency) await this.proficiencySelect.selectOption(proficiency);
  }

  async remove() {
    await this.removeBtn.click();
  }
}
