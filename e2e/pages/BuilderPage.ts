import type { Page } from "@playwright/test";
import { HeaderComponent } from "../components/HeaderComponent";
import { TemplatePickerComponent } from "../components/TemplatePickerComponent";
import { PersonalInfoComponent } from "../components/PersonalInfoComponent";
import { SummaryComponent } from "../components/SummaryComponent";
import { ExperienceFormComponent } from "../components/ExperienceComponent";
import { EducationFormComponent } from "../components/EducationComponent";
import { SkillsFormComponent, LanguagesFormComponent } from "../components/SkillsComponent";
import { PreviewComponent } from "../components/PreviewComponent";
import { MobileTabBarComponent } from "../components/MobileTabBarComponent";
import type { CVData } from "../data/cv-types";

/**
 * Top-level Page Object for the CV Builder application (/).
 *
 * Composes all component objects. Tests should interact with
 * the app only through this page object and its children.
 *
 * Usage:
 *   const builder = new BuilderPage(page);
 *   await builder.goto();
 *   await builder.personalInfo.fill({ fullName: "Jane Doe" });
 *   await builder.preview.panel.getByText("Jane Doe").toBeVisible();
 */
export class BuilderPage {
  readonly header: HeaderComponent;
  readonly templatePicker: TemplatePickerComponent;
  readonly personalInfo: PersonalInfoComponent;
  readonly summary: SummaryComponent;
  readonly experience: ExperienceFormComponent;
  readonly education: EducationFormComponent;
  readonly skills: SkillsFormComponent;
  readonly languages: LanguagesFormComponent;
  readonly preview: PreviewComponent;
  readonly mobileTabBar: MobileTabBarComponent;

  constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.templatePicker = new TemplatePickerComponent(page);
    this.personalInfo = new PersonalInfoComponent(page);
    this.summary = new SummaryComponent(page);
    this.experience = new ExperienceFormComponent(page);
    this.education = new EducationFormComponent(page);
    this.skills = new SkillsFormComponent(page);
    this.languages = new LanguagesFormComponent(page);
    this.preview = new PreviewComponent(page);
    this.mobileTabBar = new MobileTabBarComponent(page);
  }

  /**
   * Navigate to the app and wait until the form landmark is ready.
   * Clears localStorage first to guarantee a clean slate.
   */
  async goto() {
    await this.page.goto("/");
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();
    await this.page.waitForSelector('[aria-label="CV Form"]');
  }

  /**
   * Seed localStorage with a full CVData payload and reload.
   * Use for tests that need pre-populated state without filling forms manually.
   */
  async seedData(data: CVData) {
    await this.page.goto("/");
    await this.page.evaluate((payload) => {
      localStorage.setItem("cv_builder_data", JSON.stringify(payload));
    }, data);
    await this.page.reload();
    await this.page.waitForSelector('[aria-label="CV Form"]');
  }

  /**
   * Seed localStorage with raw JSON string (for normalisation/edge-case tests).
   */
  async seedRawStorage(key: string, value: string) {
    await this.page.goto("/");
    await this.page.evaluate(
      ({ k, v }) => localStorage.setItem(k, v),
      { k: key, v: value }
    );
    await this.page.reload();
    await this.page.waitForSelector('[aria-label="CV Form"]');
  }

  /**
   * Collect and return all browser console errors during a test.
   * Call before actions to start collecting, then assert after.
   */
  collectConsoleErrors(): string[] {
    const errors: string[] = [];
    this.page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    return errors;
  }
}
