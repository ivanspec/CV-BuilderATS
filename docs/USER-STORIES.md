# User Stories: CV Builder — ATS-Friendly Resume Generator

**Author:** Product Team
**Date:** 2026-03-31
**Related PRD:** [docs/PRD.md](PRD.md)

---

## Epic Summary

**Epic:** CV Builder MVP
**Goal:** Enable job seekers to create, preview, and download ATS-compliant resumes in under 10 minutes
**Target users:** Job seekers (fresh graduates, professionals, career switchers)

---

## Stories

### Story 1: Fill in Personal Information

**As a** job seeker,
**I want to** enter my name, email, phone, location, and LinkedIn URL,
**So that** my contact details appear correctly at the top of my CV.

**Priority:** Must-have
**Estimate:** S

**Acceptance Criteria:**
- [ ] Given I am on the CV form, when I fill in name/email/phone/location/LinkedIn fields, then the preview updates in real time
- [ ] Given I leave a required field empty (name, email), when I try to proceed, then I see a validation error
- [ ] Given I enter an invalid email format, when the field loses focus, then I see a format error message
- [ ] Given I enter a LinkedIn URL, when it's not a valid URL, then I see a validation error

---

### Story 2: Write Professional Summary

**As a** job seeker,
**I want to** write a short professional summary / objective,
**So that** recruiters quickly understand my value proposition.

**Priority:** Must-have
**Estimate:** XS

**Acceptance Criteria:**
- [ ] Given I am on the summary section, when I type in the textarea, then the preview updates in real time
- [ ] Given my summary exceeds 500 characters, when I keep typing, then I see a character count warning
- [ ] Given the summary field is empty, when I download the PDF, then the summary section is omitted from the CV

---

### Story 3: Add Work Experience Entries

**As a** job seeker,
**I want to** add multiple work experience entries with job title, company, dates, and bullet point achievements,
**So that** I can showcase my professional history.

**Priority:** Must-have
**Estimate:** M

**Acceptance Criteria:**
- [ ] Given I am on the experience section, when I click "Add Experience", then a new empty experience form appears
- [ ] Given I fill in job title, company, start date, and end date, when the preview renders, then I see the entry formatted correctly
- [ ] Given I check "Currently working here", when the form updates, then the end date field is disabled and shows "Present"
- [ ] Given I have multiple entries, when I view the preview, then they appear in reverse chronological order
- [ ] Given I want to remove an entry, when I click the delete button, then the entry is removed and the preview updates
- [ ] Given I add bullet points for achievements, when the preview renders, then they appear as a bulleted list

---

### Story 4: Add Education Entries

**As a** job seeker,
**I want to** add my education history with degree, institution, dates, and optional GPA,
**So that** my academic qualifications are visible.

**Priority:** Must-have
**Estimate:** S

**Acceptance Criteria:**
- [ ] Given I am on the education section, when I click "Add Education", then a new empty education form appears
- [ ] Given I fill in degree, institution, start year, and end year, when the preview renders, then I see the entry formatted
- [ ] Given I enter a GPA, when the preview renders, then GPA appears next to the degree
- [ ] Given GPA field is empty, when the preview renders, then no GPA line is shown
- [ ] Given I have multiple entries, when I view the preview, then they appear in reverse chronological order

---

### Story 5: Add Skills

**As a** job seeker,
**I want to** add my technical skills, soft skills, and language proficiencies,
**So that** ATS can keyword-match my skills to job requirements.

**Priority:** Must-have
**Estimate:** S

**Acceptance Criteria:**
- [ ] Given I am on the skills section, when I type a skill and press Enter or click Add, then the skill appears as a tag/chip
- [ ] Given I have added skills, when the preview renders, then skills appear as a comma-separated list (ATS-friendly)
- [ ] Given I want to remove a skill, when I click the X on a skill tag, then it is removed
- [ ] Given I want to add languages, when I add a language with proficiency level, then it appears in the Languages section

---

### Story 6: Real-Time CV Preview

**As a** job seeker,
**I want to** see a live preview of my CV as I fill in the form,
**So that** I can verify the layout before downloading.

**Priority:** Must-have
**Estimate:** M

**Acceptance Criteria:**
- [ ] Given I am on any form section, when I type or change a field, then the preview panel updates within 300ms
- [ ] Given I am on desktop, when the page loads, then the form is on the left and preview is on the right (side-by-side)
- [ ] Given I am on mobile, when I want to see the preview, then I can toggle between form and preview views
- [ ] Given the CV content exceeds one page, when the preview renders, then page breaks are shown clearly

---

### Story 7: Download PDF

**As a** job seeker,
**I want to** download my completed CV as a PDF file,
**So that** I can attach it to job applications.

**Priority:** Must-have
**Estimate:** S

**Acceptance Criteria:**
- [ ] Given I have filled in at least name and one section, when I click "Download PDF", then a PDF file downloads
- [ ] Given the PDF is generated, when I open it in any PDF reader, then formatting matches the preview
- [ ] Given the PDF is generated, when I test it with an ATS parser, then all text is extractable and sections are recognized
- [ ] Given the PDF is generated, when I check the file size, then it is under 200KB
- [ ] Given the PDF filename, when it downloads, then it is named "{FirstName}_{LastName}_CV.pdf"

---

### Story 8: Persist Data Locally

**As a** job seeker,
**I want to** have my CV data automatically saved in my browser,
**So that** I can return later and continue editing without re-entering everything.

**Priority:** Must-have
**Estimate:** S

**Acceptance Criteria:**
- [ ] Given I enter data in any field, when I close and reopen the browser, then all my data is still there
- [ ] Given I want to start fresh, when I click "Clear All Data", then all fields are reset and localStorage is cleared
- [ ] Given localStorage is cleared by the browser, when I open the app, then I see empty form fields (graceful fallback)

---

## Story Map

```
User Activity:  [Create CV]                              [Manage CV]
                    │                                        │
User Tasks:    [Fill Info] [Add Exp] [Add Edu] [Add Skills] [Preview] [Download] [Save/Load]
                 │           │         │          │            │          │           │
Stories:        S1          S3        S4         S5           S6         S7          S8
                    S2
               ─────────────────────── MVP Release ───────────────────────
                                    [Templates] [Reorder] [Import]
               ─────────────────────── v1.1 Release ──────────────────────
```

---

## Definition of Done

- [ ] All acceptance criteria pass
- [ ] Works on Chrome, Firefox, Safari, Edge
- [ ] Responsive on mobile (375px+) and desktop
- [ ] No console errors
- [ ] PDF output tested with ATS parser
- [ ] Lighthouse performance score > 90
- [ ] localStorage persistence verified

---

## Dependencies

| Story | Depends On | Status |
|-------|-----------|--------|
| S6 (Preview) | S1-S5 (all form stories) | Parallel development possible |
| S7 (PDF Download) | S6 (Preview template) | Blocked until preview template exists |
| S8 (Persistence) | S1-S5 (form state structure) | Can start after state model defined |

---

*When stories exceed M size, break them down further before sprint planning.*
