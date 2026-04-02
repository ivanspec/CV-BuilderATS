import { test, expect } from "../fixtures";
import { FULL_CV_DATA } from "../data/cv-payloads";

test.describe("Feature F14: Edge Cases & Data Normalisation", () => {
  test("TC-EDGE-01 — very long Full Name renders without breaking layout", async ({
    builder,
  }) => {
    const longName =
      "Maximilian Bartholomew Wellington-Harrington III Esq. FRCS MRCP FRCGP FFPH";
    await builder.personalInfo.fill({ fullName: longName });
    await expect(builder.preview.panel.getByText(longName)).toBeVisible();
    // No horizontal overflow: scroll width should equal client width
    const hasOverflow = await builder.preview.paper.evaluate((el) => {
      return el.scrollWidth > el.clientWidth + 5;
    });
    expect(hasOverflow).toBe(false);
  });

  test("TC-EDGE-03 — XSS-like characters in name render as text, no alert fires", async ({
    builder,
    page,
  }) => {
    let alertFired = false;
    page.on("dialog", () => {
      alertFired = true;
    });

    await builder.personalInfo.fill({ fullName: "<script>alert('xss')</script>" });
    await page.waitForTimeout(500);

    expect(alertFired).toBe(false);
    // The raw string should appear escaped as text
    const previewHTML = await builder.preview.panel.innerHTML();
    expect(previewHTML).not.toContain("<script>");
  });

  test("TC-EDGE-04 — emoji in fields render correctly", async ({ builder }) => {
    await builder.personalInfo.fill({ fullName: "Alex 🚀 Johnson" });
    await builder.summary.fill("Passionate about 🤖 AI");
    await expect(builder.preview.panel.getByText(/Alex.*Johnson/)).toBeVisible();
  });

  test("TC-EDGE-05 — unknown templateId in localStorage normalises to classic", async ({
    builder,
  }) => {
    await builder.seedRawStorage(
      "cv_builder_data",
      JSON.stringify({ ...FULL_CV_DATA, templateId: "nonexistent" })
    );
    await expect(
      builder.templatePicker.templateBtn("classic")
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("TC-EDGE-06 — unknown language proficiency normalises to Intermediate", async ({
    builder,
    page,
  }) => {
    await builder.seedRawStorage(
      "cv_builder_data",
      JSON.stringify({
        ...FULL_CV_DATA,
        languages: [{ id: "x", name: "German", proficiency: "Expert" }],
      })
    );
    // The language entry should show Intermediate (fallback)
    const entries = page.locator('[data-testid^="language-entry-"]');
    const entryCount = await entries.count();
    expect(entryCount).toBeGreaterThan(0);
    const select = entries.first().locator("select");
    await expect(select).toHaveValue("Intermediate");
  });

  test("TC-EDGE-07 — experience missing achievements array gets default empty bullet", async ({
    builder,
    page,
  }) => {
    await builder.seedRawStorage(
      "cv_builder_data",
      JSON.stringify({
        ...FULL_CV_DATA,
        experiences: [
          { id: "exp-test", jobTitle: "Dev", company: "Corp", startDate: "2020-01", endDate: "", currentlyWorking: false },
          // no achievements key
        ],
      })
    );
    const bullet = page.getByTestId("input-experience-exp-test-achievement-0");
    await expect(bullet).toBeVisible();
    await expect(bullet).toHaveValue("");
  });

  test("TC-EDGE-09 — corrupted localStorage loads default empty state without crash", async ({
    builder,
    page,
  }) => {
    const errors = builder.collectConsoleErrors();
    await page.evaluate(() =>
      localStorage.setItem("cv_builder_data", "INVALID{JSON")
    );
    await page.reload();
    await page.waitForSelector('[aria-label="CV Form"]');

    await expect(builder.personalInfo.fullNameInput).toHaveValue("");
    expect(errors.filter((e) => !e.includes("favicon") && !e.includes("SyntaxError"))).toHaveLength(0);
  });

  test("TC-EDGE-08 — adding 20 skills does not break layout", async ({ builder }) => {
    for (let i = 1; i <= 20; i++) {
      await builder.skills.addSkillByEnter(`Skill${i}`);
    }
    const tags = builder["page"].locator('[data-testid^="skill-tag-"]');
    await expect(tags).toHaveCount(20);

    // Layout should not overflow
    const hasOverflow = await builder["page"].getByTestId("form-panel").evaluate((el) => {
      return el.scrollWidth > el.clientWidth + 5;
    });
    expect(hasOverflow).toBe(false);
  });
});
