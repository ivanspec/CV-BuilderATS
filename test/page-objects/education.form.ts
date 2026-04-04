import { Page, Locator } from '@playwright/test';

export class EducationForm {
  readonly page: Page;
  readonly addButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addButton = page.getByTestId('education-add-button');
  }

  getDegreeInput(index: number): Locator {
    return this.page.getByTestId(`education-item-${index}-degree-input`);
  }

  getInstitutionInput(index: number): Locator {
    return this.page.getByTestId(`education-item-${index}-institution-input`);
  }

  getStartYearInput(index: number): Locator {
    return this.page.getByTestId(`education-item-${index}-start-year-input`);
  }

  getEndYearInput(index: number): Locator {
    return this.page.getByTestId(`education-item-${index}-end-year-input`);
  }

  getGpaInput(index: number): Locator {
    return this.page.getByTestId(`education-item-${index}-gpa-input`);
  }

  async addEducation(data: {
    degree: string;
    institution: string;
    startYear: string;
    endYear?: string;
    gpa?: string;
  }) {
    // New education entries are added to the BEGINNING of the list (index 0)
    await this.addButton.click();
    
    const degreeInput = this.getDegreeInput(0);
    await degreeInput.waitFor({ state: 'visible' });
    
    await degreeInput.fill(data.degree);
    await this.getInstitutionInput(0).fill(data.institution);
    await this.getStartYearInput(0).fill(data.startYear);
    if (data.endYear) await this.getEndYearInput(0).fill(data.endYear);
    if (data.gpa) await this.getGpaInput(0).fill(data.gpa);
  }
}
