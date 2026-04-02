import type { Page, Locator } from "@playwright/test";

/**
 * Represents the CV Preview panel (aside[aria-label="CV Preview"]).
 * Used in assertions across many test files.
 */
export class PreviewComponent {
  readonly panel: Locator;
  readonly paper: Locator;
  readonly emptyState: Locator;

  constructor(private readonly page: Page) {
    this.panel = page.locator('[aria-label="CV Preview"]');
    this.paper = page.getByTestId("cv-paper");
    this.emptyState = page.getByText("Your CV preview will appear here");
  }

  async hasText(text: string): Promise<boolean> {
    return await this.panel.getByText(text).isVisible();
  }

  async snapshot(name: string) {
    await expect(this.paper).toHaveScreenshot(name);
  }
}

// Re-export expect so snapshot helper works without extra imports in spec files
import { expect } from "@playwright/test";
