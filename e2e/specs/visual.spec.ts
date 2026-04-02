import { test, expect } from "../fixtures";
import { FULL_CV_DATA } from "../data/cv-payloads";
import type { TemplateId } from "../data/cv-types";

/**
 * Visual regression tests — captures preview snapshots for all 4 templates.
 *
 * Run once to create baselines:   npm run test:update-snapshots
 * Run normally to compare:        npm test -- specs/visual.spec.ts
 *
 * Snapshots are stored in: e2e/snapshots/
 */

test.describe("Feature F13: Visual Regression — Template Snapshots", () => {
  test("TC-VIS-01 — empty state matches baseline", async ({ builder }) => {
    await expect(builder.preview.paper).toHaveScreenshot("empty-state.png");
  });

  const templates: TemplateId[] = ["classic", "modern", "minimalist", "executive"];

  for (const templateId of templates) {
    test(`TC-VIS — ${templateId} template with full data matches baseline`, async ({
      builder,
    }) => {
      await builder.seedData({ ...FULL_CV_DATA, templateId });
      // Wait for preview to settle
      await builder["page"].waitForTimeout(300);
      await expect(builder.preview.paper).toHaveScreenshot(`${templateId}-full.png`);
    });
  }
});
