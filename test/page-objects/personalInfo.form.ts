import { Page, Locator } from '@playwright/test';

export class PersonalInfoForm {
  readonly page: Page;
  readonly fullNameInput: Locator;
  readonly jobTitleInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly locationInput: Locator;
  readonly linkedinInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput = page.getByTestId('personal-info-full-name-input');
    this.jobTitleInput = page.getByTestId('personal-info-job-title-input');
    this.emailInput = page.getByTestId('personal-info-email-input');
    this.phoneInput = page.getByTestId('personal-info-phone-input');
    this.locationInput = page.getByTestId('personal-info-location-input');
    this.linkedinInput = page.getByTestId('personal-info-linkedin-input');
  }

  async fill(data: {
    fullName?: string;
    jobTitle?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
  }) {
    if (data.fullName) await this.fullNameInput.fill(data.fullName);
    if (data.jobTitle) await this.jobTitleInput.fill(data.jobTitle);
    if (data.email) await this.emailInput.fill(data.email);
    if (data.phone) await this.phoneInput.fill(data.phone);
    if (data.location) await this.locationInput.fill(data.location);
    if (data.linkedin) await this.linkedinInput.fill(data.linkedin);
  }
}
