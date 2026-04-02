# CV Builder — Test Case Plan

**App:** CV Builder (Next.js 16, React 19, Tailwind v4, `@react-pdf/renderer`)  
**Test runner:** Playwright `@playwright/test` v1.58  
**QA approach:** Risk-based prioritisation · Equivalence Partitioning · Boundary Value Analysis · State Transition · Error Guessing

---

## 1. Scope & Objectives

| In scope | Out of scope |
|---|---|
| All UI features on `/` | Server-side rendering internals |
| localStorage persistence & hydration | `@react-pdf/renderer` PDF rendering fidelity |
| Import / Export JSON contract | Cross-browser (Chromium only for MVP) |
| PDF download trigger & states | Font loading in PDF documents |
| Accessibility (keyboard + axe-core) | Screen reader narration |
| Responsive layout (mobile ↔ desktop) | Performance benchmarking |
| 4-template visual snapshots | Third-party library internals |

---

## 2. Risk Assessment

| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| PDF generation fails silently | Medium | High | P0 |
| Import destroys existing data without warning | Low | Critical | P0 |
| localStorage write fails (quota exceeded) | Low | High | P1 |
| Export produces malformed JSON | Low | High | P1 |
| Form validation allows invalid emails | Medium | Medium | P1 |
| Template switch corrupts preview | Low | High | P1 |
| Duplicate skill silently accepted | Medium | Medium | P2 |
| FormSection collapse hides required fields | Low | Medium | P2 |
| Mobile tab bar loses state on switch | Medium | Low | P2 |
| Character counter shows wrong count | Low | Low | P3 |

---

## 3. Coverage Matrix

### Already covered (existing specs in `origin/first-stage`)

| Feature | Spec file | Coverage |
|---|---|---|
| F1 Export JSON | `export.spec.ts` | Button states, download trigger, filename, structure, template serialisation |
| F2 Import JSON | `import.spec.ts` | Happy path, confirmation dialog, dismiss, schema validation, round-trip |
| F3 Template Picker | `templates.spec.ts` | All 4 templates, default, switching, preview styling, persistence, Clear All reset |
| Regression | `regression.spec.ts` | Page load, branding, empty state, fill→preview, localStorage persistence, Clear All, PDF button enable, Import/Export visible, backward compat |

### Gaps — covered by this plan

| Feature | Section |
|---|---|
| F4 PDF Download | §5.4 |
| F5 Personal Info form validation | §5.5 |
| F6 Summary form | §5.6 |
| F7 Experience form | §5.7 |
| F8 Education form | §5.8 |
| F9 Skills & Languages form | §5.9 |
| F10 FormSection collapsible | §5.10 |
| F11 Mobile tab bar | §5.11 |
| F12 Accessibility | §5.12 |
| F13 Visual regression (snapshots) | §5.13 |
| F14 Edge cases & data normalisation | §5.14 |

---

## 4. Environment Requirements

- Node ≥ 20, `npm ci` installed
- Playwright browsers: `npx playwright install --with-deps chromium`
- Dev server auto-started by `webServer` config (`npm run dev` on port 3000)
- Run: `npm test` (all) · `npm run test:ui` (interactive)
- Viewport: 1280×720 (desktop), 390×844 (mobile — iPhone 14)

---

## 5. Test Cases

> **Key:**  
> `P0` = run on every commit · `P1` = run on every PR · `P2` = run nightly · `P3` = run weekly  
> `[AUTO]` = automatable with Playwright · `[MANUAL]` = manual/exploratory

---

### 5.1 Regression (existing — keep)

Already covered. Restore `e2e/regression.spec.ts` from `origin/first-stage`.

---

### 5.2 Export JSON (existing — keep)

Already covered. Restore `e2e/export.spec.ts` from `origin/first-stage`.

---

### 5.3 Import JSON (existing — keep)

Already covered. Restore `e2e/import.spec.ts` from `origin/first-stage`.

---

### 5.4 Feature F4 — PDF Download

---

#### TC-PDF-01 · PDF button disabled when Full Name is empty `[AUTO]` P0

```
Preconditions: Fresh page (localStorage cleared)
Steps:
  1. Navigate to /
  2. Ensure Full Name field is empty
  3. Locate the "Download CV as PDF" button
Expected: Button is disabled
```

---

#### TC-PDF-02 · PDF button enabled after entering Full Name `[AUTO]` P0

```
Preconditions: Fresh page
Steps:
  1. Navigate to /
  2. Fill "Full Name" with "Jane Doe"
  3. Locate the "Download CV as PDF" button
Expected: Button is enabled
```

---

#### TC-PDF-03 · PDF button shows loading state while generating `[AUTO]` P1

```
Preconditions: Full Name filled
Steps:
  1. Set up download interception via page.waitForEvent("download")
  2. Click "Download CV as PDF"
  3. Immediately assert button text / aria-label transitions
Expected: Button shows a loading indicator (disabled, text changes) before download resolves
```

---

#### TC-PDF-04 · Clicking PDF button triggers a file download `[AUTO]` P0

```
Preconditions: Full Name = "PDF Test User"
Steps:
  1. Listen for "download" event
  2. Click "Download CV as PDF"
  3. Await the download object
Expected:
  - suggestedFilename() matches "PDF_Test_User_CV.pdf" (or similar name pattern)
  - File is non-zero bytes
```

---

#### TC-PDF-05 · PDF download filename uses Full Name with spaces replaced `[AUTO]` P1

```
Preconditions: Full Name = "Alice Van Der Berg"
Steps:
  1. Click "Download CV as PDF"
Expected: suggestedFilename() contains "Alice" and has no unencoded spaces (e.g. "Alice_Van_Der_Berg_CV.pdf")
```

---

#### TC-PDF-06 · PDF error state clears after 5 seconds `[MANUAL]` P2

```
Preconditions: Simulate a PDF generation failure (network throttle or mocked error)
Steps:
  1. Force an error in pdf() generation
  2. Click the button
  3. Wait for error message to appear
  4. Wait 6 seconds
Expected: Error message disappears automatically
```

---

#### TC-PDF-07 · PDF button is disabled during loading (no double-click) `[AUTO]` P1

```
Preconditions: Full Name filled
Steps:
  1. Click "Download CV as PDF" rapidly twice
Expected: Only one download is triggered; button is disabled after first click
```

---

### 5.5 Feature F5 — Personal Info Form Validation

---

#### TC-PI-01 · Required field: Full Name shows error on blur when empty `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Click into Full Name field
  2. Tab out without entering text
Expected: Validation error visible near Full Name field (e.g. "Name is required")
```

---

#### TC-PI-02 · Required field: Email shows error on blur when empty `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Click into Email field
  2. Tab out without entering text
Expected: Validation error visible near Email field
```

---

#### TC-PI-03 · Email field rejects invalid format `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Fill Email with "not-an-email"
  2. Tab out
Expected: Inline error message indicating invalid email format
```

---

#### TC-PI-04 · Email field accepts valid format `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Fill Email with "user@example.com"
  2. Tab out
Expected: No error shown
```

---

#### TC-PI-05 · LinkedIn field rejects non-URL value `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Fill LinkedIn with "not a url"
  2. Tab out
Expected: Inline error message indicating invalid URL
```

---

#### TC-PI-06 · LinkedIn field accepts valid HTTPS URL `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Fill LinkedIn with "https://linkedin.com/in/janedoe"
  2. Tab out
Expected: No error shown
```

---

#### TC-PI-07 · LinkedIn field is optional — no error when left blank `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Leave LinkedIn empty
  2. Tab through it
Expected: No error shown
```

---

#### TC-PI-08 · Personal info updates reflect live in CV preview `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Fill Full Name: "Preview Name"
  2. Fill Email: "preview@test.com"
  3. Fill Location: "Paris, France"
Expected:
  - Preview panel (aria-label="CV Preview") shows "Preview Name"
  - Preview shows "preview@test.com"
  - Preview shows "Paris, France"
```

---

#### TC-PI-09 · Special characters render correctly in preview `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Fill Full Name: "José Müller-Ó'Brien"
  2. Fill Location: "São Paulo, Brazil"
Expected: Preview shows exact characters without escaping or garbling
```

---

### 5.6 Feature F6 — Summary Form

---

#### TC-SUM-01 · Summary text appears in preview `[AUTO]` P1

```
Preconditions: Full Name filled (to show non-empty preview)
Steps:
  1. Fill Summary with "Experienced engineer with 10 years..."
Expected: Text appears in CV Preview under the summary/profile section
```

---

#### TC-SUM-02 · Character counter increments as user types `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Click into Summary textarea
  2. Type "Hello"
Expected: Character counter shows "5 / 500"
```

---

#### TC-SUM-03 · Character counter shows over-limit styling at 500+ chars `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Paste 501 characters into Summary
Expected: Counter displays 501/500 with red/warning styling
```

---

#### TC-SUM-04 · Summary does not truncate input at 500 chars (soft limit only) `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Type 510 characters into Summary
Expected: All 510 characters accepted; textarea value length is 510
```

---

#### TC-SUM-05 · Empty summary shows no summary section in preview `[AUTO]` P2

```
Preconditions: Full Name filled, Summary empty
Steps:
  1. Inspect CV Preview
Expected: Summary/Profile section is absent or shows placeholder (not an empty section header)
```

---

### 5.7 Feature F7 — Experience Form

---

#### TC-EXP-01 · Add Experience button adds a new entry `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Click "Add Experience" (or equivalent button)
Expected: A new experience entry form appears with empty fields
```

---

#### TC-EXP-02 · Filling experience fields shows them in preview `[AUTO]` P1

```
Preconditions: Experience entry open
Steps:
  1. Fill Job Title: "Software Engineer"
  2. Fill Company: "Acme Corp"
Expected: CV Preview shows "Software Engineer" at "Acme Corp"
```

---

#### TC-EXP-03 · "Currently Working" checkbox clears End Date and hides it `[AUTO]` P1

```
Preconditions: Experience entry open
Steps:
  1. Fill Start Date
  2. Fill End Date: "2024-06"
  3. Check "Currently Working"
Expected:
  - End Date field is hidden or disabled
  - Preview shows "Present" (or no end date)
```

---

#### TC-EXP-04 · Unchecking "Currently Working" restores End Date field `[AUTO]` P2

```
Preconditions: "Currently Working" is checked
Steps:
  1. Uncheck "Currently Working"
Expected: End Date field reappears and is editable
```

---

#### TC-EXP-05 · Achievement bullets: initial entry has one empty bullet `[AUTO]` P2

```
Preconditions: New experience entry created
Steps:
  1. Inspect achievement list
Expected: Exactly one empty achievement input is present
```

---

#### TC-EXP-06 · Adding text to achievement bullet allows adding another `[AUTO]` P2

```
Preconditions: Experience entry with one achievement
Steps:
  1. Type "Led migration to microservices" in first bullet
  2. Click "Add" or press Enter
Expected: A second achievement input appears
```

---

#### TC-EXP-07 · Removing the only achievement bullet keeps one empty row `[AUTO]` P2

```
Preconditions: Experience entry with one non-empty achievement
Steps:
  1. Click remove on the only achievement bullet
Expected: One empty achievement row remains (not zero)
```

---

#### TC-EXP-08 · Removing an experience entry removes it from preview `[AUTO]` P1

```
Preconditions: One experience entry filled
Steps:
  1. Click remove/delete on the entry
Expected: Experience disappears from the form and from CV Preview
```

---

#### TC-EXP-09 · Multiple experience entries appear in order `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Add experience "First Job" at "Company A"
  2. Add experience "Second Job" at "Company B"
Expected: Preview shows both, with "First Job" before "Second Job" (insertion order preserved)
```

---

#### TC-EXP-10 · Date formatting: start + end date formats as "Month YYYY – Month YYYY" `[AUTO]` P2

```
Preconditions: Experience with startDate "2020-01", endDate "2023-06"
Steps:
  1. Inspect CV Preview experience section
Expected: Shows "Jan 2020 – Jun 2023" (or localised equivalent via formatMonthYear)
```

---

### 5.8 Feature F8 — Education Form

---

#### TC-EDU-01 · Add Education button adds a new entry `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Click "Add Education"
Expected: New education entry form appears with empty fields
```

---

#### TC-EDU-02 · Filling education fields shows them in preview `[AUTO]` P1

```
Preconditions: Education entry open
Steps:
  1. Fill Degree: "B.S. Computer Science"
  2. Fill Institution: "MIT"
Expected: CV Preview shows "B.S. Computer Science" at "MIT"
```

---

#### TC-EDU-03 · GPA field is optional — no error when blank `[AUTO]` P2

```
Preconditions: Degree + Institution filled, GPA empty
Steps:
  1. Inspect preview
Expected: GPA line absent from preview (not shown as blank/0)
```

---

#### TC-EDU-04 · Removing education entry removes it from preview `[AUTO]` P1

```
Preconditions: One education entry filled
Steps:
  1. Click remove on entry
Expected: Education disappears from form and CV Preview
```

---

#### TC-EDU-05 · Start/End year appear in preview `[AUTO]` P2

```
Preconditions: Education with startYear "2014", endYear "2018"
Steps:
  1. Inspect CV Preview education section
Expected: Shows "2014 – 2018"
```

---

### 5.9 Feature F9 — Skills & Languages Form

---

#### TC-SKL-01 · Typing a skill and pressing Enter adds it as a tag `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Click into skill input
  2. Type "TypeScript"
  3. Press Enter
Expected: "TypeScript" tag appears in the skills list
```

---

#### TC-SKL-02 · Clicking "Add" button adds the skill `[AUTO]` P1

```
Preconditions: "React" typed in skill input
Steps:
  1. Click the "Add" (or "+") button
Expected: "React" tag appears; input clears
```

---

#### TC-SKL-03 · Duplicate skill (same case) is rejected silently `[AUTO]` P1

```
Preconditions: "TypeScript" already in skills list
Steps:
  1. Type "TypeScript"
  2. Press Enter
Expected: No second "TypeScript" tag added; input may clear
```

---

#### TC-SKL-04 · Duplicate skill (different case) is rejected — case-insensitive dedup `[AUTO]` P1

```
Preconditions: "typescript" already in skills list
Steps:
  1. Type "TypeScript"
  2. Press Enter
Expected: No duplicate tag; deduplication is case-insensitive
```

---

#### TC-SKL-05 · Empty skill input is ignored `[AUTO]` P2

```
Preconditions: Skill input is blank
Steps:
  1. Press Enter
Expected: No empty tag added; skill list unchanged
```

---

#### TC-SKL-06 · Skills appear in CV Preview `[AUTO]` P1

```
Preconditions: Skills "Python", "Docker" added
Steps:
  1. Inspect CV Preview skills section
Expected: Both "Python" and "Docker" visible
```

---

#### TC-SKL-07 · Removing a skill tag removes it from preview `[AUTO]` P1

```
Preconditions: "Python" tag exists
Steps:
  1. Click remove (×) on "Python" tag
Expected: Tag removed from form; "Python" no longer in CV Preview
```

---

#### TC-SKL-08 · Add Language entry with name and proficiency `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Click "Add Language"
  2. Fill name: "French"
  3. Select proficiency: "Advanced"
Expected: "French – Advanced" (or equivalent) appears in CV Preview
```

---

#### TC-SKL-09 · Language proficiency options include all 5 levels `[AUTO]` P2

```
Preconditions: Language entry open
Steps:
  1. Open proficiency dropdown/select
Expected: Options include Native, Fluent, Advanced, Intermediate, Basic
```

---

#### TC-SKL-10 · Removing a language removes it from preview `[AUTO]` P2

```
Preconditions: "French" language entry exists
Steps:
  1. Click remove on "French" language entry
Expected: Entry removed from form and preview
```

---

#### TC-SKL-11 · Language entry with empty name is excluded from preview `[AUTO]` P2

```
Preconditions: Language entry with empty name, proficiency "Native"
Steps:
  1. Inspect CV Preview
Expected: No blank language line in preview
```

---

### 5.10 Feature F10 — FormSection Collapsible

---

#### TC-FS-01 · FormSection is open by default `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Inspect any form section (e.g. "Personal Information")
  2. Check toggle button aria-expanded
Expected: aria-expanded="true"; content is visible
```

---

#### TC-FS-02 · Clicking toggle collapses the section `[AUTO]` P2

```
Preconditions: Section open
Steps:
  1. Click the collapse/toggle button on a FormSection
Expected:
  - aria-expanded="false"
  - Section content is hidden/collapsed
```

---

#### TC-FS-03 · Clicking toggle again re-opens the section `[AUTO]` P2

```
Preconditions: Section collapsed
Steps:
  1. Click toggle button again
Expected:
  - aria-expanded="true"
  - Section content is visible again
```

---

#### TC-FS-04 · Badge/count updates when items are added `[AUTO]` P3

```
Preconditions: Experience section with badge showing count
Steps:
  1. Add one experience entry
  2. Check badge on "Experience" FormSection header
Expected: Badge count increments (e.g. shows "1")
```

---

### 5.11 Feature F11 — Mobile Tab Bar

---

#### TC-MOB-01 · Mobile layout shows tab bar, not two-column layout `[AUTO]` P2

```
Preconditions: Viewport set to 390×844 (iPhone 14)
Steps:
  1. Navigate to /
Expected:
  - Tab bar with "Form" and "Preview" tabs is visible
  - Only one panel visible at a time (not side by side)
```

---

#### TC-MOB-02 · Switching to Preview tab shows CV preview `[AUTO]` P2

```
Preconditions: Mobile viewport; on Form tab
Steps:
  1. Fill Full Name: "Mobile Test"
  2. Click "Preview" tab
Expected: CV Preview panel is visible and shows "Mobile Test"; Form panel is hidden
```

---

#### TC-MOB-03 · Switching back to Form tab shows the form `[AUTO]` P2

```
Preconditions: Mobile viewport; on Preview tab
Steps:
  1. Click "Form" tab
Expected: Form panel is visible; Preview panel is hidden
```

---

#### TC-MOB-04 · Active tab has visible selected state `[AUTO]` P3

```
Preconditions: Mobile viewport
Steps:
  1. Click "Form" tab; inspect aria-pressed or active class
  2. Click "Preview" tab; inspect
Expected: Active tab has aria-pressed="true" or equivalent visual/accessible indicator
```

---

#### TC-MOB-05 · Desktop layout shows both panels simultaneously `[AUTO]` P2

```
Preconditions: Viewport 1280×720
Steps:
  1. Navigate to /
Expected:
  - Form column and Preview column both visible
  - No tab bar rendered (or tab bar hidden/inactive)
```

---

### 5.12 Accessibility

---

#### TC-A11Y-01 · Page has no critical axe-core violations `[AUTO]` P1

```
Preconditions: Full page loaded with some data
Steps:
  1. Load / with a typical data set (name, email, summary, 1 experience)
  2. Run AxeBuilder({ page }).analyze()
Expected: results.violations is empty (or only P3-level informational notices)
```

---

#### TC-A11Y-02 · All form fields have accessible labels `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Run axe scoped to the form region
  2. Or: assert each visible input/textarea has an associated <label> via getByLabel
Expected: No "label" rule violations; every field reachable by getByLabel(...)
```

---

#### TC-A11Y-03 · Keyboard: Tab order traverses form top-to-bottom `[MANUAL]` P2

```
Preconditions: Fresh page
Steps:
  1. Click into page
  2. Repeatedly press Tab
Expected: Focus moves through Full Name → Email → Phone → Location → LinkedIn → Summary → ... in logical order; focus indicator always visible
```

---

#### TC-A11Y-04 · Keyboard: Clear All can be triggered with Enter `[AUTO]` P2

```
Preconditions: Focus on Clear All button
Steps:
  1. Press Enter
Expected: Confirm dialog opens (same as mouse click)
```

---

#### TC-A11Y-05 · Keyboard: Import can be triggered with Enter `[AUTO]` P2

```
Preconditions: Focus on Import button
Steps:
  1. Press Enter / Space
Expected: File picker is triggered (or input is focused)
```

---

#### TC-A11Y-06 · CV Preview region has aria-label `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Check page.locator('[aria-label="CV Preview"]').count()
Expected: Exactly 1 element with aria-label="CV Preview"
```

---

#### TC-A11Y-07 · CV Form region has aria-label `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Check page.locator('[aria-label="CV Form"]').count()
Expected: Exactly 1 element with aria-label="CV Form"
```

---

#### TC-A11Y-08 · Color contrast — no contrast violations (automated) `[AUTO]` P2

```
Preconditions: Page loaded with content
Steps:
  1. Run AxeBuilder({ page }).withRules(["color-contrast"]).analyze()
Expected: No violations
```

---

### 5.13 Visual Regression (Snapshots)

> Run with `npx playwright test --update-snapshots` to establish baselines.  
> Commit baseline screenshots to git. Use `animations: "disabled"` in config.

---

#### TC-VIS-01 · Classic template snapshot — empty state `[AUTO]` P3

```
Preconditions: Fresh page (localStorage cleared)
Steps:
  1. Navigate to /
  2. Snapshot page.locator('[aria-label="CV Preview"]')
Expected: Matches baseline "classic-empty.png"
```

---

#### TC-VIS-02 · Classic template snapshot — full data `[AUTO]` P2

```
Preconditions: Load VALID_EXPORT_PAYLOAD via localStorage, templateId="classic"
Steps:
  1. Snapshot CV Preview
Expected: Matches baseline "classic-full.png"
```

---

#### TC-VIS-03 · Modern template snapshot — full data `[AUTO]` P2

```
Preconditions: VALID_EXPORT_PAYLOAD with templateId="modern"
Steps:
  1. Snapshot CV Preview
Expected: Matches baseline "modern-full.png"
```

---

#### TC-VIS-04 · Minimalist template snapshot — full data `[AUTO]` P2

```
Preconditions: VALID_EXPORT_PAYLOAD with templateId="minimalist"
Steps:
  1. Snapshot CV Preview
Expected: Matches baseline "minimalist-full.png"
```

---

#### TC-VIS-05 · Executive template snapshot — full data `[AUTO]` P2

```
Preconditions: VALID_EXPORT_PAYLOAD with templateId="executive"
Steps:
  1. Snapshot CV Preview
Expected: Matches baseline "executive-full.png"
```

---

### 5.14 Edge Cases & Data Normalisation

---

#### TC-EDGE-01 · Very long Full Name renders without breaking layout `[AUTO]` P2

```
Preconditions: Fresh page
Steps:
  1. Fill Full Name with 80 characters: "Maximilian Bartholomew Wellington-Harrington III Esq. FRCS MRCP FRCGP FFPH"
Expected: Preview does not overflow container; text wraps or truncates gracefully
```

---

#### TC-EDGE-02 · Very long Summary (500+ chars) renders in preview `[AUTO]` P2

```
Preconditions: Full Name filled
Steps:
  1. Paste 600 characters into Summary
Expected: Preview shows summary text; no layout breakage
```

---

#### TC-EDGE-03 · XSS-like characters in name field render as text, not HTML `[AUTO]` P1

```
Preconditions: Fresh page
Steps:
  1. Fill Full Name: "<script>alert('xss')</script>"
Expected: Preview shows the literal string, no script executes, no alert fires
```

---

#### TC-EDGE-04 · Emoji in fields render correctly `[AUTO]` P3

```
Preconditions: Fresh page
Steps:
  1. Fill Full Name: "Alex 🚀 Johnson"
  2. Fill Summary: "Passionate about 🤖 AI"
Expected: Emojis render in both form and preview without errors
```

---

#### TC-EDGE-05 · localStorage with unknown templateId normalises to "classic" `[AUTO]` P1

```
Preconditions: Manually write to localStorage
Steps:
  1. page.evaluate(() => localStorage.setItem("cv_builder_data", JSON.stringify({
       personalInfo: { fullName: "Test" }, templateId: "nonexistent", ...
     })))
  2. Reload page
Expected: Template falls back to "classic" without console errors
```

---

#### TC-EDGE-06 · localStorage with unknown language proficiency normalises to "Intermediate" `[AUTO]` P2

```
Preconditions: Manually inject storage data with proficiency "Expert"
Steps:
  1. Write data with languages: [{ id: "x", name: "German", proficiency: "Expert" }]
  2. Reload
Expected: Proficiency shows "Intermediate" (default); no crash
```

---

#### TC-EDGE-07 · Experience entry with missing achievements array gets default empty bullet `[AUTO]` P2

```
Preconditions: Inject storage with experience missing "achievements" field
Steps:
  1. Reload page
Expected: Experience entry shows with one empty achievement input; no crash
```

---

#### TC-EDGE-08 · Adding 20+ skills does not break layout `[AUTO]` P3

```
Preconditions: Fresh page
Steps:
  1. Add 20 skills via Enter key
Expected: All tags visible; page layout remains intact
```

---

#### TC-EDGE-09 · Page handles corrupted localStorage gracefully `[AUTO]` P1

```
Preconditions: None
Steps:
  1. page.evaluate(() => localStorage.setItem("cv_builder_data", "INVALID{JSON"))
  2. Reload page
Expected: App loads with default empty state; no unhandled error thrown; no white screen
```

---

#### TC-EDGE-10 · Import of valid payload with extra unknown fields is accepted `[AUTO]` P2

```
Preconditions: VALID_EXPORT_PAYLOAD extended with { data: { unknownField: "surprise" } }
Steps:
  1. Import the file
  2. Accept confirmation
Expected: Import succeeds; known fields loaded correctly; unknown fields silently ignored
```

---

## 6. Recommended Spec File Structure

```
e2e/
├── fixtures/
│   └── cv-data.ts          # shared payloads (restore from git)
├── regression.spec.ts       # restore from git
├── export.spec.ts           # restore from git
├── import.spec.ts           # restore from git
├── templates.spec.ts        # restore from git
├── pdf-download.spec.ts     # TC-PDF-*  (new)
├── personal-info.spec.ts    # TC-PI-*   (new)
├── summary.spec.ts          # TC-SUM-*  (new)
├── experience.spec.ts       # TC-EXP-*  (new)
├── education.spec.ts        # TC-EDU-*  (new)
├── skills.spec.ts           # TC-SKL-*  (new)
├── form-section.spec.ts     # TC-FS-*   (new)
├── mobile.spec.ts           # TC-MOB-*  (new)
├── accessibility.spec.ts    # TC-A11Y-* (new)
├── visual.spec.ts           # TC-VIS-*  (new)
├── edge-cases.spec.ts       # TC-EDGE-* (new)
└── test-case-plan.md        # this file
```

---

## 7. Automation Priority Order

| Sprint | Specs to implement | Reason |
|---|---|---|
| 1 | `pdf-download`, `personal-info`, `experience`, `edge-cases` (TC-EDGE-03, -05, -09) | Highest defect risk; untested critical path |
| 2 | `skills`, `education`, `accessibility` | Core features + legal/a11y obligation |
| 3 | `summary`, `form-section`, `mobile` | Lower risk; fast to write |
| 4 | `visual` | Baseline snapshots require stable UI first |

---

## 8. Entry / Exit Criteria

**Entry (start testing):**
- `npm run dev` starts without errors
- `npx playwright test` infra executes at least one test successfully

**Exit (release gate):**
- All P0 tests pass
- All P1 tests pass
- Zero new axe-core violations introduced
- No console errors on page load
- Round-trip import/export integrity verified
