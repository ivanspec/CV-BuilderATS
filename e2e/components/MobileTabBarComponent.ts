import type { Page, Locator } from "@playwright/test";

/**
 * Represents the mobile tab bar.
 * Maps to <div data-testid="mobile-tab-bar">.
 */
export class MobileTabBarComponent {
  readonly tabBar: Locator;
  readonly editTab: Locator;
  readonly previewTab: Locator;
  readonly formPanel: Locator;
  readonly previewPanel: Locator;

  constructor(private readonly page: Page) {
    this.tabBar = page.getByTestId("mobile-tab-bar");
    this.editTab = page.getByTestId("tab-edit");
    this.previewTab = page.getByTestId("tab-preview");
    this.formPanel = page.getByTestId("form-panel");
    this.previewPanel = page.getByTestId("preview-panel");
  }

  async switchToEdit() {
    await this.editTab.click();
  }

  async switchToPreview() {
    await this.previewTab.click();
  }

  async activeTab(): Promise<"form" | "preview" | null> {
    const editClasses = await this.editTab.getAttribute("class");
    if (editClasses?.includes("text-blue-600")) return "form";
    const previewClasses = await this.previewTab.getAttribute("class");
    if (previewClasses?.includes("text-blue-600")) return "preview";
    return null;
  }
}
