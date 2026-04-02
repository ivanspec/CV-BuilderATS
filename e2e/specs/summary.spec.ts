import { test, expect } from "../fixtures";

test.describe("Feature F6: Summary Form", () => {
  test("TC-SUM-01 — summary text appears in preview", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Summary Test" });
    await builder.summary.fill("Experienced engineer with 10 years in full-stack.");
    await expect(
      builder.preview.panel.getByText(/Experienced engineer/)
    ).toBeVisible();
  });

  test("TC-SUM-02 — character counter increments as user types", async ({ builder }) => {
    await builder.summary.fill("Hello");
    await expect(builder.summary.charCount).toContainText("5");
    await expect(builder.summary.charCount).toContainText("500");
  });

  test("TC-SUM-03 — counter shows over-limit styling at 501 chars", async ({ builder }) => {
    const longText = "a".repeat(501);
    await builder.summary.fill(longText);
    await expect(builder.summary.charCount).toContainText("501");
    // Counter should have a red/warning class when over limit
    await expect(builder.summary.charCount).toHaveClass(/red|text-red/);
  });

  test("TC-SUM-04 — input is not hard-capped at 500 chars (soft limit)", async ({
    builder,
  }) => {
    const text = "a".repeat(510);
    await builder.summary.fill(text);
    await expect(builder.summary.textarea).toHaveValue(text);
  });

  test("TC-SUM-05 — empty summary shows no summary section in preview", async ({
    builder,
  }) => {
    await builder.personalInfo.fill({ fullName: "No Summary" });
    // Summary is empty — preview should not show a visible summary block
    // (The preview only renders sections with content)
    await expect(builder.preview.emptyState).not.toBeVisible(); // name makes preview appear
    const summaryInPreview = builder.preview.panel.getByText(/Professional Summary/i);
    await expect(summaryInPreview).not.toBeVisible();
  });
});
