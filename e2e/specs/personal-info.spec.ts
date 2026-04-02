import { test, expect } from "../fixtures";

test.describe("Feature F5: Personal Info Form Validation", () => {
  test("TC-PI-01 — Full Name shows error on blur when empty", async ({ builder }) => {
    await builder.personalInfo.blurFullName();
    // error message should appear near the Full Name field
    await expect(
      builder["page"].getByText("Full name is required")
    ).toBeVisible();
  });

  test("TC-PI-02 — Email shows error on blur when empty", async ({ builder }) => {
    await builder.personalInfo.blurEmail();
    await expect(
      builder["page"].getByText("Email is required")
    ).toBeVisible();
  });

  test("TC-PI-03 — Email rejects invalid format", async ({ builder }) => {
    await builder.personalInfo.fill({ email: "not-an-email" });
    await builder.personalInfo.blurEmail();
    await expect(
      builder["page"].getByText("Please enter a valid email address")
    ).toBeVisible();
  });

  test("TC-PI-04 — Email accepts valid format", async ({ builder }) => {
    await builder.personalInfo.fill({ email: "user@example.com" });
    await builder.personalInfo.blurEmail();
    await expect(
      builder["page"].getByText("Please enter a valid email address")
    ).not.toBeVisible();
  });

  test("TC-PI-05 — LinkedIn rejects non-URL value", async ({ builder }) => {
    await builder.personalInfo.fill({ linkedin: "not a url" });
    await builder.personalInfo.blurLinkedin();
    await expect(
      builder["page"].getByText(/Please enter a valid URL/)
    ).toBeVisible();
  });

  test("TC-PI-06 — LinkedIn accepts valid HTTPS URL", async ({ builder }) => {
    await builder.personalInfo.fill({ linkedin: "https://linkedin.com/in/janedoe" });
    await builder.personalInfo.blurLinkedin();
    await expect(
      builder["page"].getByText(/Please enter a valid URL/)
    ).not.toBeVisible();
  });

  test("TC-PI-07 — LinkedIn is optional, no error when left blank", async ({ builder }) => {
    await builder.personalInfo.blurLinkedin();
    await expect(
      builder["page"].getByText(/Please enter a valid URL/)
    ).not.toBeVisible();
  });

  test("TC-PI-08 — Personal info updates reflect live in preview", async ({ builder }) => {
    await builder.personalInfo.fill({
      fullName: "Preview Name",
      email: "preview@test.com",
      location: "Paris, France",
    });
    await expect(builder.preview.panel.getByText("Preview Name")).toBeVisible();
    await expect(builder.preview.panel.getByText("preview@test.com")).toBeVisible();
    await expect(builder.preview.panel.getByText("Paris, France")).toBeVisible();
  });

  test("TC-PI-09 — Special characters render correctly in preview", async ({ builder }) => {
    await builder.personalInfo.fill({
      fullName: "José Müller-Ó'Brien",
      location: "São Paulo, Brazil",
    });
    await expect(
      builder.preview.panel.getByText("José Müller-Ó'Brien")
    ).toBeVisible();
    await expect(
      builder.preview.panel.getByText("São Paulo, Brazil")
    ).toBeVisible();
  });
});
