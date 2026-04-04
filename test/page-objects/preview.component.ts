import { Page, Locator } from '@playwright/test';

export class PreviewComponent {
  readonly page: Page;
  readonly container: Locator;

  constructor(page: Page) {
    this.page = page;
    this.container = page.getByTestId('cv-preview-container');
  }

  async getSkillTag(category: 'hard' | 'soft' | 'tools', skill: string): Promise<Locator> {
    const formattedSkill = skill.toLowerCase().replace(/\s+/g, '-');
    return this.page.getByTestId(`skill-tag-${category}-${formattedSkill}`);
  }

  // We can use text-based matching for the rest of the preview content
  async hasText(text: string): Promise<boolean> {
    return await this.container.getByText(text).isVisible();
  }

  async getText(text: string): Promise<Locator> {
    return this.container.getByText(text, { exact: true });
  }
}
