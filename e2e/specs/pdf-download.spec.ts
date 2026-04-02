import { test, expect } from "../fixtures";

test.describe("Feature F4: PDF Download", () => {
  test("TC-PDF-01 — button is disabled when Full Name is empty", async ({ builder }) => {
    await expect(builder.header.downloadPdfBtn).toBeDisabled();
  });

  test("TC-PDF-02 — button is enabled after entering Full Name", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Jane Doe" });
    await expect(builder.header.downloadPdfBtn).toBeEnabled();
  });

  test("TC-PDF-03 — button shows loading state while generating", async ({ builder, page }) => {
    await builder.personalInfo.fill({ fullName: "Loading Test" });

    // Intercept download so we can inspect the button mid-generation
    const downloadPromise = page.waitForEvent("download");
    await builder.header.clickDownloadPdf();

    // Check button transitions to generating state
    await expect(builder.header.downloadPdfBtn).toContainText("Generating...");
    await downloadPromise; // let it complete
  });

  test("TC-PDF-04 — clicking PDF button triggers a file download", async ({ builder, page }) => {
    await builder.personalInfo.fill({ fullName: "PDF Test User" });

    const downloadPromise = page.waitForEvent("download");
    await builder.header.clickDownloadPdf();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/PDF_Test_User_CV\.pdf/);
  });

  test("TC-PDF-05 — filename uses sanitised Full Name", async ({ builder, page }) => {
    await builder.personalInfo.fill({ fullName: "Alice Van Der Berg" });

    const downloadPromise = page.waitForEvent("download");
    await builder.header.clickDownloadPdf();
    const download = await downloadPromise;

    const filename = download.suggestedFilename();
    expect(filename).toMatch(/Alice/);
    expect(filename).not.toContain(" "); // no raw spaces
    expect(filename).toMatch(/\.pdf$/);
  });

  test("TC-PDF-07 — button is disabled during generation (no double trigger)", async ({
    builder,
    page,
  }) => {
    await builder.personalInfo.fill({ fullName: "Double Click Test" });

    const downloadPromise = page.waitForEvent("download");
    // Rapid double-click
    await builder.header.downloadPdfBtn.dblclick();

    await expect(builder.header.downloadPdfBtn).toBeDisabled();
    await downloadPromise;
  });
});
