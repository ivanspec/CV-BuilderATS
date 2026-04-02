import type { Page, Locator } from "@playwright/test";

/**
 * Represents the Summary form section.
 * Maps to <FormSection testId="summary"> / <SummaryForm>.
 */
export class SummaryComponent {
  readonly section: Locator;
  readonly toggleBtn: Locator;
  readonly content: Locator;
  readonly textarea: Locator;
  readonly charCount: Locator;

  constructor(private readonly page: Page) {
    this.section = page.getByTestId("section-summary");
    this.toggleBtn = page.getByTestId("section-toggle-summary");
    this.content = page.getByTestId("section-content-summary");
    this.textarea = page.getByLabel("Professional Summary");
    this.charCount = page.getByTestId("char-count-summary");
  }

  async fill(text: string) {
    await this.textarea.fill(text);
  }

  async type(text: string) {
    await this.textarea.pressSequentially(text);
  }

  async clear() {
    await this.textarea.clear();
  }

  async toggle() {
    await this.toggleBtn.click();
  }

  async isExpanded(): Promise<boolean> {
    return (await this.toggleBtn.getAttribute("aria-expanded")) === "true";
  }
}
