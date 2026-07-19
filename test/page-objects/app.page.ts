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
    await this.page.goto('/builder');
  }

  async reload() {
    await this.page.reload();
  }

  async importData(filePath: string) {
    const dialogPromise = this.page.waitForEvent('dialog');
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    
    await this.page.getByTestId('import-button').click();
    
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
    
    const dialog = await dialogPromise;
    await dialog.accept();

    // Give it a moment to update the state
    await this.page.waitForTimeout(500);
  }

  async exportData() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByTestId('export-button').click();
    return await downloadPromise;
  }

  async downloadPDF() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByTestId('download-pdf-button').click();
    return await downloadPromise;
  }
}
