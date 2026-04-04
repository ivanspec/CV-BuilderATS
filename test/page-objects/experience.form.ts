import { Page, Locator } from '@playwright/test';

export class ExperienceForm {
  readonly page: Page;
  readonly addButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addButton = page.getByTestId('experience-add-button');
  }

  getJobTitleInput(index: number): Locator {
    return this.page.getByTestId(`experience-item-${index}-job-title-input`);
  }

  getCompanyInput(index: number): Locator {
    return this.page.getByTestId(`experience-item-${index}-company-input`);
  }

  getStartDateInput(index: number): Locator {
    return this.page.getByTestId(`experience-item-${index}-start-date-input`);
  }

  getEndDateInput(index: number): Locator {
    return this.page.getByTestId(`experience-item-${index}-end-date-input`);
  }

  getCurrentlyWorkingCheckbox(index: number): Locator {
    return this.page.getByTestId(`experience-item-${index}-currently-working-checkbox`);
  }

  getAchievementsTextarea(index: number): Locator {
    return this.page.getByTestId(`experience-item-${index}-achievements-textarea`);
  }

  async addExperience(data: {
    jobTitle: string;
    company: string;
    startDate: string;
    endDate?: string;
    currentlyWorking?: boolean;
    achievements?: string;
  }) {
    // New experiences are added to the BEGINNING of the list (index 0)
    await this.addButton.click();
    
    const jobTitleInput = this.getJobTitleInput(0);
    await jobTitleInput.waitFor({ state: 'visible' });
    
    await jobTitleInput.fill(data.jobTitle);
    await this.getCompanyInput(0).fill(data.company);
    await this.getStartDateInput(0).fill(data.startDate);
    
    if (data.currentlyWorking) {
      await this.getCurrentlyWorkingCheckbox(0).check();
    } else if (data.endDate) {
      await this.getEndDateInput(0).fill(data.endDate);
    }
    
    if (data.achievements) {
      await this.getAchievementsTextarea(0).fill(data.achievements);
    }
  }
}
