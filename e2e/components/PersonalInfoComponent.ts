import type { Page, Locator } from "@playwright/test";

/**
 * Represents the Personal Information form section.
 * Maps to <FormSection testId="personal-info">.
 */
export class PersonalInfoComponent {
  readonly section: Locator;
  readonly toggleBtn: Locator;
  readonly content: Locator;

  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly locationInput: Locator;
  readonly linkedinInput: Locator;

  constructor(private readonly page: Page) {
    this.section = page.getByTestId("section-personal-info");
    this.toggleBtn = page.getByTestId("section-toggle-personal-info");
    this.content = page.getByTestId("section-content-personal-info");

    this.fullNameInput = page.getByLabel("Full Name");
    this.emailInput = page.getByLabel("Email");
    this.phoneInput = page.getByLabel("Phone");
    this.locationInput = page.getByLabel("Location");
    this.linkedinInput = page.getByLabel("LinkedIn");
  }

  async fill(data: {
    fullName?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
  }) {
    if (data.fullName !== undefined) await this.fullNameInput.fill(data.fullName);
    if (data.email !== undefined) await this.emailInput.fill(data.email);
    if (data.phone !== undefined) await this.phoneInput.fill(data.phone);
    if (data.location !== undefined) await this.locationInput.fill(data.location);
    if (data.linkedin !== undefined) await this.linkedinInput.fill(data.linkedin);
  }

  async blurFullName() {
    await this.fullNameInput.focus();
    await this.fullNameInput.blur();
  }

  async blurEmail() {
    await this.emailInput.focus();
    await this.emailInput.blur();
  }

  async blurLinkedin() {
    await this.linkedinInput.focus();
    await this.linkedinInput.blur();
  }

  fieldError(fieldName: string): Locator {
    return this.page.locator(`[data-testid="error-${fieldName}"], #${fieldName}-error`);
  }

  async toggle() {
    await this.toggleBtn.click();
  }

  async isExpanded(): Promise<boolean> {
    return (await this.toggleBtn.getAttribute("aria-expanded")) === "true";
  }
}
