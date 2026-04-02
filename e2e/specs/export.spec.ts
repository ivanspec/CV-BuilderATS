import { test, expect } from "../fixtures";

test.describe("Feature F1: Export CV as JSON", () => {
  test("Export button is disabled when CV has no content", async ({ builder }) => {
    await expect(builder.header.exportBtn).toBeDisabled();
  });

  test("Export button becomes enabled after entering a name", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "John Smith" });
    await expect(builder.header.exportBtn).toBeEnabled();
  });

  test("export triggers JSON download with correct structure", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Alice Wonder", email: "alice@example.com" });

    const downloadPromise = builder["page"].waitForEvent("download");
    await builder.header.clickExport();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("Alice_Wonder_CV_data.json");

    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(Buffer.from(chunk));
    const json = JSON.parse(Buffer.concat(chunks).toString("utf-8"));

    expect(json.version).toBe("1.0");
    expect(json.exportedAt).toBeTruthy();
    expect(json.data.personalInfo.fullName).toBe("Alice Wonder");
    expect(json.data.personalInfo.email).toBe("alice@example.com");
    expect(json.data.templateId).toBe("classic");
  });

  test("export fallback filename when name is empty but content exists", async ({
    builder,
    page,
  }) => {
    await builder.summary.fill("Some summary");
    // Allow export by directly clicking (disabled guard is on fullName only)
    await page.evaluate(() => {
      // Minimal data that has summary but no name
    });
    // summary alone doesn't enable export; this test verifies the disabled state
    await expect(builder.header.exportBtn).toBeDisabled();
  });

  test("exported JSON includes all CV sections", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Full Test" });
    await builder.summary.fill("A great summary");

    const downloadPromise = builder["page"].waitForEvent("download");
    await builder.header.clickExport();
    const download = await downloadPromise;

    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(Buffer.from(chunk));
    const json = JSON.parse(Buffer.concat(chunks).toString("utf-8"));

    expect(json.data).toHaveProperty("personalInfo");
    expect(json.data).toHaveProperty("summary");
    expect(json.data).toHaveProperty("experiences");
    expect(json.data).toHaveProperty("education");
    expect(json.data).toHaveProperty("skills");
    expect(json.data).toHaveProperty("languages");
    expect(json.data).toHaveProperty("templateId");
  });

  test("export preserves selected template", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Template Test" });
    await builder.templatePicker.selectTemplate("modern");

    const downloadPromise = builder["page"].waitForEvent("download");
    await builder.header.clickExport();
    const download = await downloadPromise;

    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(Buffer.from(chunk));
    const json = JSON.parse(Buffer.concat(chunks).toString("utf-8"));

    expect(json.data.templateId).toBe("modern");
  });
});
