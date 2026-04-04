import { Page } from '@playwright/test';
import { PersonalInfoForm } from './personalInfo.form';
import { SummaryForm } from './summary.form';
import { ExperienceForm } from './experience.form';
import { EducationForm } from './education.form';
import { SkillsForm } from './skills.form';
import { PreviewComponent } from './preview.component';

export class AppPage {
  readonly page: Page;
  readonly personalInfo: PersonalInfoForm;
  readonly summary: SummaryForm;
  readonly experience: ExperienceForm;
  readonly education: EducationForm;
  readonly skills: SkillsForm;
  readonly preview: PreviewComponent;

  constructor(page: Page) {
    this.page = page;
    this.personalInfo = new PersonalInfoForm(page);
    this.summary = new SummaryForm(page);
    this.experience = new ExperienceForm(page);
    this.education = new EducationForm(page);
    this.skills = new SkillsForm(page);
    this.preview = new PreviewComponent(page);
  }

  async goto() {
    await this.page.goto('/');
  }

  async reload() {
    await this.page.reload();
  }
}
