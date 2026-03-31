import { test, expect } from "@playwright/test";

test.describe("Feature F1: Export CV as JSON", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForSelector('[aria-label="CV Form"]');
  });

  test("export button is disabled when CV has no content", async ({ page }) => {
    const exportBtn = page.getByRole("button", {
      name: "Export CV data as JSON",
    });
    await expect(exportBtn).toBeVisible();
    await expect(exportBtn).toBeDisabled();
  });

  test("export button becomes enabled after entering name", async ({
    page,
  }) => {
    const exportBtn = page.getByRole("button", {
      name: "Export CV data as JSON",
    });
    await expect(exportBtn).toBeDisabled();

    await page.getByLabel("Full Name").fill("John Smith");
    await expect(exportBtn).toBeEnabled();
  });

  test("export triggers a JSON file download with correct structure", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Alice Wonder");
    await page.getByLabel("Email").fill("alice@example.com");

    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Export CV data as JSON" })
      .click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("Alice_Wonder_CV_data.json");

    const content = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of content) {
      chunks.push(Buffer.from(chunk));
    }
    const json = JSON.parse(Buffer.concat(chunks).toString("utf-8"));

    expect(json.version).toBe("1.0");
    expect(json.exportedAt).toBeTruthy();
    expect(json.data.personalInfo.fullName).toBe("Alice Wonder");
    expect(json.data.personalInfo.email).toBe("alice@example.com");
    expect(json.data.templateId).toBe("classic");
  });

  test("export filename falls back to CV_data.json when name is empty but has other content", async ({
    page,
  }) => {
    await page.getByLabel("Summary").fill("Some summary text");

    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Export CV data as JSON" })
      .click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("CV_data.json");
  });

  test("exported JSON includes all CV sections", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Full Test");
    await page.getByLabel("Summary").fill("A great summary");

    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Export CV data as JSON" })
      .click();
    const download = await downloadPromise;

    const content = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of content) {
      chunks.push(Buffer.from(chunk));
    }
    const json = JSON.parse(Buffer.concat(chunks).toString("utf-8"));

    expect(json.data).toHaveProperty("personalInfo");
    expect(json.data).toHaveProperty("summary");
    expect(json.data).toHaveProperty("experiences");
    expect(json.data).toHaveProperty("education");
    expect(json.data).toHaveProperty("skills");
    expect(json.data).toHaveProperty("languages");
    expect(json.data).toHaveProperty("templateId");
  });

  test("export preserves selected template in JSON", async ({ page }) => {
    await page.getByLabel("Full Name").fill("Template Test");
    await page
      .getByRole("button", { name: "Select Modern template" })
      .click();

    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Export CV data as JSON" })
      .click();
    const download = await downloadPromise;

    const content = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of content) {
      chunks.push(Buffer.from(chunk));
    }
    const json = JSON.parse(Buffer.concat(chunks).toString("utf-8"));

    expect(json.data.templateId).toBe("modern");
  });
});
