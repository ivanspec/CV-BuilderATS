import { test, expect } from "../fixtures";
import {
  VALID_EXPORT_PAYLOAD,
  MISSING_VERSION_PAYLOAD,
  MISSING_DATA_PAYLOAD,
  MISSING_PERSONAL_INFO_PAYLOAD,
  MODERN_TEMPLATE_PAYLOAD,
  LEGACY_NO_TEMPLATE_PAYLOAD,
} from "../data/cv-payloads";

test.describe("Feature F2: Import JSON", () => {
  test("Import button is visible and enabled", async ({ builder }) => {
    await expect(builder.header.importBtn).toBeVisible();
    await expect(builder.header.importBtn).toBeEnabled();
  });

  test("importing valid JSON loads data into the form after confirmation", async ({
    builder,
    tmpFile,
  }) => {
    const filePath = tmpFile(VALID_EXPORT_PAYLOAD);
    await builder.header.importFileAndAccept(filePath);
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Jane Doe");
    await expect(builder.personalInfo.emailInput).toHaveValue("jane@example.com");
    await expect(builder.personalInfo.phoneInput).toHaveValue("+1 555-0100");
  });

  test("import shows confirmation dialog before overwriting", async ({
    builder,
    tmpFile,
    page,
  }) => {
    await builder.personalInfo.fill({ fullName: "Original Name" });
    const filePath = tmpFile(VALID_EXPORT_PAYLOAD);

    const dialogPromise = new Promise<string>((resolve) => {
      page.once("dialog", async (d) => {
        resolve(d.message());
        await d.accept();
      });
    });

    await builder.header.importFile(filePath);
    const msg = await dialogPromise;
    expect(msg).toContain("replace your current CV data");
  });

  test("dismissing dialog preserves existing data", async ({ builder, tmpFile }) => {
    await builder.personalInfo.fill({ fullName: "Keep This Name" });
    const filePath = tmpFile(VALID_EXPORT_PAYLOAD);
    await builder.header.importFileAndDismiss(filePath);
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Keep This Name");
  });

  test("rejects file missing version field — shows error", async ({ builder, tmpFile }) => {
    const filePath = tmpFile(MISSING_VERSION_PAYLOAD);
    await builder.header.importFile(filePath);
    await expect(builder.header.importErrorAlert).toBeVisible({ timeout: 5000 });
    await expect(builder.header.importErrorAlert).toContainText("version");
  });

  test("rejects file missing data field — shows error", async ({ builder, tmpFile }) => {
    const filePath = tmpFile(MISSING_DATA_PAYLOAD);
    await builder.header.importFile(filePath);
    await expect(builder.header.importErrorAlert).toBeVisible({ timeout: 5000 });
    await expect(builder.header.importErrorAlert).toContainText("CV data");
  });

  test("rejects file missing personalInfo — shows error", async ({ builder, tmpFile }) => {
    const filePath = tmpFile(MISSING_PERSONAL_INFO_PAYLOAD);
    await builder.header.importFile(filePath);
    await expect(builder.header.importErrorAlert).toBeVisible({ timeout: 5000 });
    await expect(builder.header.importErrorAlert).toContainText("personal info");
  });

  test("rejects invalid JSON — shows error", async ({ builder, tmpFile }) => {
    const filePath = tmpFile("{ broken json }}}");
    // overwrite with invalid string
    const fs = await import("fs");
    fs.writeFileSync(filePath, "{ broken json }}}");
    await builder.header.importFile(filePath);
    await expect(builder.header.importErrorAlert).toBeVisible({ timeout: 5000 });
  });

  test("error alert auto-dismisses after 5s", async ({ builder, tmpFile }) => {
    const filePath = tmpFile(MISSING_VERSION_PAYLOAD);
    await builder.header.importFile(filePath);
    await expect(builder.header.importErrorAlert).toBeVisible({ timeout: 5000 });
    await expect(builder.header.importErrorAlert).not.toBeVisible({ timeout: 7000 });
  });

  test("importing file with templateId restores the template", async ({
    builder,
    tmpFile,
  }) => {
    const filePath = tmpFile(MODERN_TEMPLATE_PAYLOAD);
    await builder.header.importFileAndAccept(filePath);
    await expect(builder.templatePicker.templateBtn("modern")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  test("importing legacy JSON without templateId defaults to Classic", async ({
    builder,
    tmpFile,
  }) => {
    const filePath = tmpFile(LEGACY_NO_TEMPLATE_PAYLOAD);
    await builder.header.importFileAndAccept(filePath);
    await expect(builder.personalInfo.fullNameInput).toHaveValue("Legacy User");
    await expect(builder.templatePicker.templateBtn("classic")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });
});
