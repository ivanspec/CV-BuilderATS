# QA Automation Plan for CV Builder

## Objective
Implement robust web automation for the CV Builder application to ensure critical user flows are functioning properly. The automation will serve as a safety net against regressions.

## Tools & Architecture
- **Framework:** Playwright (TypeScript/JavaScript)
- **Architecture:** Page Object Model (POM)
- **Reporting:** Playwright HTML Reporter

## P0 Test Cases (Critical Path)
P0 test cases cover the core functionality of the CV Builder. If these fail, the core product is broken.

1. **TC-P0-01: E2E Happy Path - Complete CV Generation**
   - **Description:** User can fill out personal info, summary, add one experience, add one education, add skills, and successfully see the preview/download the CV.
   - **Steps:**
     1. Navigate to the CV Builder.
     2. Fill in Personal Information (Name, Email, Phone, Job Title).
     3. Fill in Summary.
     4. Add an Education entry (Degree, School, Dates).
     5. Add an Experience entry (Role, Company, Dates, Description).
     6. Add a Skill.
     7. Verify that all inputted data is reflected in the CV Preview.
     8. (Optional) Verify the PDF generation button works.

2. **TC-P0-02: Form State Persistence (Local Storage)**
   - **Description:** User data should persist upon page reload.
   - **Steps:**
     1. Navigate to the CV Builder.
     2. Fill out Personal Information.
     3. Reload the page.
     4. Verify that the Personal Information fields are still populated.

3. **TC-P0-03: Skills Visibility Toggle**
   - **Description:** User can toggle the visibility of specific skills and it reflects on the preview.
   - **Steps:**
     1. Navigate to CV Builder, go to Skills section.
     2. Add a Hard Skill.
     3. Toggle visibility off.
     4. Verify the skill is NOT in the CV Preview.
     5. Toggle visibility on.
     6. Verify the skill IS in the CV Preview.

## Page Object Model (POM) Structure

The proposed directory structure for the Playwright automation:

```text
tests/
  e2e/                   # E2E test scripts
    cv_builder_p0.spec.ts 
  page-objects/          # Page Object classes
    app.page.ts          # Main application page (wraps others)
    personalInfo.form.ts # Personal Info section
    summary.form.ts      # Summary section
    experience.form.ts   # Experience section
    education.form.ts    # Education section
    skills.form.ts       # Skills section
    preview.component.ts # The CV Preview section
  fixtures/              # Test data fixtures
  playwright.config.ts   # Playwright configuration
```

### Proposed Page Object Examples

#### `page-objects/app.page.ts`
This will be the main entry point to access different forms and components.
```typescript
import { Page } from '@playwright/test';
import { PersonalInfoForm } from './personalInfo.form';
import { SummaryForm } from './summary.form';

export class AppPage {
  readonly page: Page;
  readonly personalInfo: PersonalInfoForm;
  readonly summary: SummaryForm;

  constructor(page: Page) {
    this.page = page;
    this.personalInfo = new PersonalInfoForm(page);
    this.summary = new SummaryForm(page);
  }

  async goto() {
    await this.page.goto('/');
  }
}
```

#### `page-objects/personalInfo.form.ts`
```typescript
import { Page, Locator } from '@playwright/test';

export class PersonalInfoForm {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  
  // Assuming test IDs are added like data-testid="input-firstName"
  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('input-firstName');
    this.lastNameInput = page.getByTestId('input-lastName');
    this.emailInput = page.getByTestId('input-email');
    this.phoneInput = page.getByTestId('input-phone');
  }

  async fillPersonalInfo(data: { firstName: string, lastName: string, email: string, phone: string }) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
  }
}
```
