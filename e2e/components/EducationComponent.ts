import type { Page, Locator } from "@playwright/test";

/**
 * Represents one Education entry.
 * Maps to <div data-testid="education-entry-{id}">.
 */
export class EducationEntryComponent {
  readonly root: Locator;
  readonly degreeInput: Locator;
  readonly institutionInput: Locator;
  readonly startYearInput: Locator;
  readonly endYearInput: Locator;
  readonly gpaInput: Locator;
  readonly removeBtn: Locator;

  constructor(
    private readonly page: Page,
    readonly entryId: string
  ) {
    this.root = page.getByTestId(`education-entry-${entryId}`);
    this.degreeInput = page.getByTestId(`input-education-${entryId}-degree`);
    this.institutionInput = page.getByTestId(`input-education-${entryId}-institution`);
    this.startYearInput = page.getByTestId(`input-education-${entryId}-startYear`);
    this.endYearInput = page.getByTestId(`input-education-${entryId}-endYear`);
    this.gpaInput = page.getByTestId(`input-education-${entryId}-gpa`);
    this.removeBtn = page.getByTestId(`btn-remove-education-${entryId}`);
  }

  async fill(data: {
    degree?: string;
    institution?: string;
    startYear?: string;
    endYear?: string;
    gpa?: string;
  }) {
    if (data.degree !== undefined) await this.degreeInput.fill(data.degree);
    if (data.institution !== undefined) await this.institutionInput.fill(data.institution);
    if (data.startYear !== undefined) await this.startYearInput.fill(data.startYear);
    if (data.endYear !== undefined) await this.endYearInput.fill(data.endYear);
    if (data.gpa !== undefined) await this.gpaInput.fill(data.gpa);
  }

  async remove() {
    await this.removeBtn.click();
  }
}

/**
 * Represents the Education form section.
 * Maps to <FormSection testId="education">.
 */
export class EducationFormComponent {
  readonly section: Locator;
  readonly toggleBtn: Locator;
  readonly content: Locator;
  readonly addBtn: Locator;
  readonly badge: Locator;

  constructor(private readonly page: Page) {
    this.section = page.getByTestId("section-education");
    this.toggleBtn = page.getByTestId("section-toggle-education");
    this.content = page.getByTestId("section-content-education");
    this.addBtn = page.getByTestId("btn-add-education");
    this.badge = page.getByTestId("section-badge-education");
  }

  async addEntry(): Promise<EducationEntryComponent> {
    await this.addBtn.click();
    const entries = this.page.locator('[data-testid^="education-entry-"]');
    const count = await entries.count();
    const lastEntry = entries.nth(count - 1);
    const testId = await lastEntry.getAttribute("data-testid");
    const entryId = testId!.replace("education-entry-", "");
    return new EducationEntryComponent(this.page, entryId);
  }

  async getEntryIds(): Promise<string[]> {
    const entries = this.page.locator('[data-testid^="education-entry-"]');
    const count = await entries.count();
    const ids: string[] = [];
    for (let i = 0; i < count; i++) {
      const testId = await entries.nth(i).getAttribute("data-testid");
      if (testId) ids.push(testId.replace("education-entry-", ""));
    }
    return ids;
  }

  entry(id: string): EducationEntryComponent {
    return new EducationEntryComponent(this.page, id);
  }

  async toggle() {
    await this.toggleBtn.click();
  }

  async isExpanded(): Promise<boolean> {
    return (await this.toggleBtn.getAttribute("aria-expanded")) === "true";
  }
}
