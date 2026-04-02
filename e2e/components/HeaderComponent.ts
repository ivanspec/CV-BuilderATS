import type { Page, Locator } from "@playwright/test";

/**
 * Represents the sticky app header.
 * Maps to the <header data-testid="app-header"> element in page.tsx.
 */
export class HeaderComponent {
  readonly header: Locator;
  readonly title: Locator;
  readonly importBtn: Locator;
  readonly exportBtn: Locator;
  readonly clearAllBtn: Locator;
  readonly downloadPdfBtn: Locator;
  readonly pdfErrorAlert: Locator;
  readonly importErrorAlert: Locator;

  constructor(private readonly page: Page) {
    this.header = page.getByTestId("app-header");
    this.title = page.getByTestId("header-title");
    this.importBtn = page.getByTestId("btn-import");
    this.exportBtn = page.getByRole("button", { name: "Export CV data as JSON" });
    this.clearAllBtn = page.getByTestId("btn-clear-all");
    this.downloadPdfBtn = page.getByTestId("btn-download-pdf");
    this.pdfErrorAlert = page.getByTestId("pdf-error-alert");
    this.importErrorAlert = page.getByTestId("import-error-alert");
  }

  async clickImport() {
    await this.importBtn.click();
  }

  async clickExport() {
    await this.exportBtn.click();
  }

  async clickClearAll() {
    this.page.on("dialog", (d) => d.accept());
    await this.clearAllBtn.click();
  }

  async clickClearAllAndDismiss() {
    this.page.on("dialog", (d) => d.dismiss());
    await this.clearAllBtn.click();
  }

  async clickDownloadPdf() {
    await this.downloadPdfBtn.click();
  }

  async importFile(filePath: string) {
    const fileInput = this.page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);
  }

  async importFileAndAccept(filePath: string) {
    this.page.once("dialog", (d) => d.accept());
    const fileInput = this.page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);
  }

  async importFileAndDismiss(filePath: string) {
    this.page.once("dialog", (d) => d.dismiss());
    const fileInput = this.page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);
  }
}
