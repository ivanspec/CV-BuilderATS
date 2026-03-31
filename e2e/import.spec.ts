import { test, expect } from "@playwright/test";
import path from "path";
import fs from "fs";
import os from "os";
import {
  VALID_EXPORT_PAYLOAD,
  MISSING_VERSION_PAYLOAD,
  MISSING_DATA_PAYLOAD,
  MISSING_PERSONAL_INFO_PAYLOAD,
  MODERN_TEMPLATE_PAYLOAD,
  LEGACY_NO_TEMPLATE_PAYLOAD,
} from "./fixtures/cv-data";

function writeTempJSON(data: unknown, filename = "test-import.json"): string {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-test-"));
  const filePath = path.join(tmpDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data));
  return filePath;
}

test.describe("Feature F2: Import JSON", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForSelector('[aria-label="CV Form"]');
  });

  test("import button is visible and clickable", async ({ page }) => {
    const importBtn = page.getByRole("button", {
      name: "Import CV data from JSON file",
    });
    await expect(importBtn).toBeVisible();
    await expect(importBtn).toBeEnabled();
  });

  test("importing valid JSON loads data into the form after confirmation", async ({
    page,
  }) => {
    const filePath = writeTempJSON(VALID_EXPORT_PAYLOAD);

    page.on("dialog", (dialog) => dialog.accept());

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    await expect(page.getByLabel("Full Name")).toHaveValue("Jane Doe");
    await expect(page.getByLabel("Email")).toHaveValue("jane@example.com");
    await expect(page.getByLabel("Phone")).toHaveValue("+1 555-0100");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("import shows confirmation dialog before overwriting", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Original Name");

    const filePath = writeTempJSON(VALID_EXPORT_PAYLOAD);

    const dialogPromise = new Promise<string>((resolve) => {
      page.on("dialog", async (dialog) => {
        resolve(dialog.message());
        await dialog.accept();
      });
    });

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const dialogMessage = await dialogPromise;
    expect(dialogMessage).toContain("replace your current CV data");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("dismissing confirmation dialog preserves existing data", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Keep This Name");

    const filePath = writeTempJSON(VALID_EXPORT_PAYLOAD);

    page.on("dialog", (dialog) => dialog.dismiss());

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    await page.waitForTimeout(500);
    await expect(page.getByLabel("Full Name")).toHaveValue("Keep This Name");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("rejects file missing version field and shows error", async ({
    page,
  }) => {
    const filePath = writeTempJSON(MISSING_VERSION_PAYLOAD);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const errorAlert = page.locator('[role="alert"].bg-red-50');
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
    await expect(errorAlert).toContainText("version");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("rejects file missing data field and shows error", async ({ page }) => {
    const filePath = writeTempJSON(MISSING_DATA_PAYLOAD);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const errorAlert = page.locator('[role="alert"].bg-red-50');
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
    await expect(errorAlert).toContainText("CV data");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("rejects file missing personalInfo and shows error", async ({
    page,
  }) => {
    const filePath = writeTempJSON(MISSING_PERSONAL_INFO_PAYLOAD);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const errorAlert = page.locator('[role="alert"].bg-red-50');
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
    await expect(errorAlert).toContainText("personal info");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("rejects invalid JSON content and shows error", async ({ page }) => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-test-"));
    const filePath = path.join(tmpDir, "broken.json");
    fs.writeFileSync(filePath, "{ this is not valid json }}}");

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const errorAlert = page.locator('[role="alert"].bg-red-50');
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
    await expect(errorAlert).toContainText("parsed");

    fs.rmSync(tmpDir, { recursive: true });
  });

  test("error message auto-dismisses after timeout", async ({ page }) => {
    const filePath = writeTempJSON(MISSING_VERSION_PAYLOAD);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const errorAlert = page.locator('[role="alert"].bg-red-50');
    await expect(errorAlert).toBeVisible({ timeout: 5000 });
    await expect(errorAlert).not.toBeVisible({ timeout: 7000 });

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("importing file with templateId restores the selected template", async ({
    page,
  }) => {
    const filePath = writeTempJSON(MODERN_TEMPLATE_PAYLOAD);

    page.on("dialog", (dialog) => dialog.accept());

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    const modernBtn = page.getByRole("button", {
      name: "Select Modern template",
    });
    await expect(modernBtn).toHaveAttribute("aria-pressed", "true");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("importing legacy JSON without templateId defaults to classic", async ({
    page,
  }) => {
    const filePath = writeTempJSON(LEGACY_NO_TEMPLATE_PAYLOAD);

    page.on("dialog", (dialog) => dialog.accept());

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    await expect(page.getByLabel("Full Name")).toHaveValue("Legacy User");

    const classicBtn = page.getByRole("button", {
      name: "Select Classic template",
    });
    await expect(classicBtn).toHaveAttribute("aria-pressed", "true");

    fs.rmSync(path.dirname(filePath), { recursive: true });
  });

  test("round-trip: export then import produces identical CV", async ({
    page,
  }) => {
    await page.getByLabel("Full Name").fill("Round Trip");
    await page.getByLabel("Email").fill("round@trip.com");
    await page.getByLabel("Summary").fill("A round trip test");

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
    const exportedJSON = Buffer.concat(chunks).toString("utf-8");

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-roundtrip-"));
    const filePath = path.join(tmpDir, "roundtrip.json");
    fs.writeFileSync(filePath, exportedJSON);

    page.on("dialog", (dialog) => dialog.accept());

    await page.goto("/");
    await page.waitForSelector('[aria-label="CV Form"]');

    await page.evaluate(() => localStorage.clear());
    await page.goto("/");
    await page.waitForSelector('[aria-label="CV Form"]');

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);

    await expect(page.getByLabel("Full Name")).toHaveValue("Round Trip");
    await expect(page.getByLabel("Email")).toHaveValue("round@trip.com");

    fs.rmSync(tmpDir, { recursive: true });
  });
});
