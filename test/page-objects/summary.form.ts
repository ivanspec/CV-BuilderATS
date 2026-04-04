import { Page, Locator } from '@playwright/test';

export class SummaryForm {
  readonly page: Page;
  readonly textarea: Locator;

  constructor(page: Page) {
    this.page = page;
    this.textarea = page.getByTestId('summary-textarea');
  }

  async fill(summary: string) {
    await this.textarea.fill(summary);
  }
}
