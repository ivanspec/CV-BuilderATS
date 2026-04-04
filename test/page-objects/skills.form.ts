import { Page, Locator } from '@playwright/test';

export class SkillsForm {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getSkillInput(category: 'hard' | 'soft' | 'tools'): Locator {
    return this.page.getByTestId(`skills-category-input-${category}`);
  }

  getAddButton(category: 'hard' | 'soft' | 'tools'): Locator {
    return this.page.getByTestId(`skills-category-add-button-${category}`);
  }

  getVisibilityToggle(category: 'hard' | 'soft' | 'tools'): Locator {
    return this.page.getByTestId(`skills-category-visibility-toggle-${category}`);
  }

  async addSkill(category: 'hard' | 'soft' | 'tools', skill: string) {
    await this.getSkillInput(category).fill(skill);
    await this.getAddButton(category).click();
  }

  async toggleVisibility(category: 'hard' | 'soft' | 'tools') {
    await this.getVisibilityToggle(category).click();
  }
}
