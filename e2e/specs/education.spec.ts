import { test, expect } from "../fixtures";

test.describe("Feature F8: Education Form", () => {
  test("TC-EDU-01 — Add Education button creates a new entry", async ({ builder }) => {
    const entry = await builder.education.addEntry();
    await expect(entry.root).toBeVisible();
  });

  test("TC-EDU-02 — filling degree and institution shows them in preview", async ({
    builder,
  }) => {
    const entry = await builder.education.addEntry();
    await entry.fill({ degree: "B.S. Computer Science", institution: "MIT" });
    await expect(builder.preview.panel.getByText("B.S. Computer Science")).toBeVisible();
    await expect(builder.preview.panel.getByText("MIT")).toBeVisible();
  });

  test("TC-EDU-03 — GPA field is optional, no error when blank", async ({ builder }) => {
    const entry = await builder.education.addEntry();
    await entry.fill({ degree: "B.S. CS", institution: "University X" });
    // GPA left empty — should not show "0" or placeholder in preview
    const previewText = await builder.preview.panel.innerText();
    expect(previewText).not.toContain("0 / 4.00");
  });

  test("TC-EDU-04 — removing education entry removes it from the form and preview", async ({
    builder,
  }) => {
    const entry = await builder.education.addEntry();
    await entry.fill({ degree: "Temp Degree", institution: "Temp U" });
    await entry.remove();
    await expect(entry.root).not.toBeVisible();
    await expect(builder.preview.panel.getByText("Temp Degree")).not.toBeVisible();
  });

  test("TC-EDU-05 — start and end years appear in preview", async ({ builder }) => {
    const entry = await builder.education.addEntry();
    await entry.fill({
      degree: "B.Sc. Engineering",
      institution: "Tech University",
      startYear: "2014",
      endYear: "2018",
    });
    const previewText = await builder.preview.panel.innerText();
    expect(previewText).toContain("2014");
    expect(previewText).toContain("2018");
  });

  test("education badge increments when entries are added", async ({ builder }) => {
    await builder.education.addEntry();
    await expect(builder.education.badge).toHaveText("1");
  });
});
