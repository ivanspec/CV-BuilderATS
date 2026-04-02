import type { Page, Locator } from "@playwright/test";

export type TemplateId = "classic" | "modern" | "minimalist" | "executive";

/**
 * Represents the TemplatePicker widget.
 * Maps to <div data-testid="template-picker">.
 */
export class TemplatePickerComponent {
  readonly picker: Locator;

  constructor(private readonly page: Page) {
    this.picker = page.getByTestId("template-picker");
  }

  templateBtn(id: TemplateId): Locator {
    return this.page.getByTestId(`template-option-${id}`);
  }

  async selectTemplate(id: TemplateId) {
    await this.templateBtn(id).click();
  }

  async getActiveTemplateId(): Promise<TemplateId | null> {
    const ids: TemplateId[] = ["classic", "modern", "minimalist", "executive"];
    for (const id of ids) {
      const pressed = await this.templateBtn(id).getAttribute("aria-pressed");
      if (pressed === "true") return id;
    }
    return null;
  }
}
