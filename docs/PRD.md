# PRD: CV Builder — ATS-Friendly Resume Generator

**Author:** Product Team
**Status:** Approved
**Last Updated:** 2026-03-31
**Stakeholders:** Engineering, Design, Marketing

---

## 1. Problem Statement

**Who** is affected?
Job seekers — fresh graduates, career switchers, and professionals — who need to create resumes that pass through Applicant Tracking Systems (ATS).

**What** problem are they experiencing?
Most job applicants don't understand ATS formatting rules. They use creative templates with columns, graphics, tables, and icons that look great visually but get rejected or mangled by ATS parsers. This leads to qualified candidates being filtered out before a human ever sees their resume. Existing tools are either too complex (Canva, Word), too expensive (premium resume builders), or produce non-ATS-compliant output.

**Why** does this matter now?
- Over 90% of Fortune 500 companies use ATS to screen resumes
- The job market is increasingly competitive; a well-formatted ATS resume is table stakes
- Free, simple, and ATS-focused resume builders are underserved in the market
- Growing demand for tools that "just work" without design expertise

## 2. Goals & Success Metrics

### Goals
- **Primary:** Enable users to create a professional, ATS-compliant resume in under 10 minutes with zero design knowledge
- **Secondary:** Provide real-time preview so users see exactly what their final PDF will look like

### Success Metrics

| Metric | Current | Target | Timeframe |
|--------|---------|--------|-----------|
| Time to complete first CV | N/A (new product) | < 10 minutes | Launch + 30 days |
| PDF download conversion rate | N/A | > 60% of sessions | Launch + 30 days |
| ATS parse success rate | N/A | > 95% (tested against popular ATS) | Launch |
| Guardrail: Page load time | N/A | < 2 seconds | Ongoing |

## 3. User Stories

| As a... | I want to... | So that... | Priority |
|---------|-------------|------------|----------|
| Job seeker | Fill in my personal info, work experience, education, and skills in a guided form | I can build my CV step-by-step without confusion | Must-have |
| Job seeker | See a real-time preview of my CV as I type | I can verify how my resume looks before downloading | Must-have |
| Job seeker | Download my CV as a PDF | I can submit it to job applications | Must-have |
| Job seeker | Choose from ATS-friendly templates | I can pick a style that fits my industry | Nice-to-have (v1: 1 template) |
| Job seeker | Save my CV data locally | I can come back and edit it later | Must-have |
| Job seeker | Add multiple work experiences and education entries | I can show my full career history | Must-have |
| Job seeker | Reorder sections via drag-and-drop | I can emphasize what matters most for my target role | Nice-to-have |

## 4. Scope

### In Scope (Must-Have — MVP)
- [ ] Guided multi-section form: Personal Info, Summary, Work Experience, Education, Skills, Languages
- [ ] Real-time ATS-friendly CV preview (single-column, clean typography, no graphics)
- [ ] PDF export with proper formatting
- [ ] Local storage persistence (browser localStorage)
- [ ] Responsive design (works on desktop and mobile)
- [ ] Single ATS-optimized template (clean, professional, single-column)

### In Scope (Nice-to-Have — v1.1)
- [ ] Multiple ATS template options
- [ ] Drag-and-drop section reordering
- [ ] Import from LinkedIn / existing PDF
- [ ] Multi-language support (EN/ID)
- [ ] Dark mode

### Out of Scope / Non-Goals
- User accounts / authentication (keep it zero-friction)
- Backend / server-side storage (privacy-first, all data stays in browser)
- Cover letter builder (separate product)
- Job matching / AI suggestions (future phase)
- Payment / premium tier (MVP is fully free)

## 5. Solution Overview

### Proposed Approach
A **client-side single-page application** built with Next.js and TypeScript. All data stays in the browser (localStorage). The app is structured as a form wizard with real-time preview and one-click PDF export.

**Why client-side only?**
- Zero infrastructure cost
- Privacy by default — no user data leaves the browser
- Instant load, no auth friction
- Simplifies MVP scope significantly

### Key User Flows

**Primary Flow — Create & Download CV:**
1. User lands on homepage with clear CTA "Build Your CV"
2. User fills in Personal Information (name, email, phone, location, LinkedIn)
3. User adds Professional Summary
4. User adds Work Experience entries (title, company, dates, bullet points)
5. User adds Education entries (degree, institution, dates, GPA)
6. User adds Skills (categorized: Technical, Soft Skills, Languages)
7. User sees real-time preview updating on the right panel
8. User clicks "Download PDF"
9. PDF is generated client-side and downloaded

**Secondary Flow — Edit Existing CV:**
1. User returns to the app
2. Previous data auto-loads from localStorage
3. User edits sections as needed
4. User downloads updated PDF

### ATS Compliance Rules (Built Into Templates)
- Single-column layout (no multi-column parsing issues)
- Standard section headings (Experience, Education, Skills)
- No images, icons, or graphics
- No tables for layout (tables used only for structured data)
- Standard fonts (system fonts that map to Arial/Helvetica/Times)
- Proper heading hierarchy (H1 for name, H2 for sections)
- Bullet points using standard characters
- Dates in standard format (MMM YYYY)
- Contact info as plain text (not in headers/footers)

## 6. Technical Considerations

- **Framework:** Next.js 14+ (App Router) with TypeScript
- **Styling:** Tailwind CSS for rapid UI development
- **PDF Generation:** `@react-pdf/renderer` for client-side PDF generation
- **State Management:** React Context + useReducer (lightweight, no Redux needed)
- **Persistence:** localStorage with JSON serialization
- **Form Handling:** React Hook Form + Zod validation
- **Dependencies:** Zero backend dependencies — fully static deployable
- **Deployment target:** Vercel / Netlify / any static host

### Constraints
- PDF must be < 200KB for email-friendly size
- Must work offline after initial load (PWA-ready architecture)
- All rendering must be client-side (no server-side PDF generation)

## 7. Effort Estimate

| Component | Size | Notes |
|-----------|------|-------|
| Frontend — Form & State | M | Multi-section form with validation, localStorage |
| Frontend — CV Preview | M | Real-time preview matching PDF output |
| Frontend — PDF Export | S | Using @react-pdf/renderer |
| Design / UI | S | Single template, Tailwind-based, responsive |
| QA / Testing | S | Manual testing + ATS parser validation |

**Total estimated effort:** M (2-4 weeks for solo developer)

## 8. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| PDF rendering inconsistencies across browsers | Medium | High | Use @react-pdf/renderer (consistent output); test on Chrome, Firefox, Safari |
| ATS parsers vary widely — can't guarantee 100% compatibility | Medium | High | Follow industry best practices; test with top 5 ATS tools (Lever, Greenhouse, Workday, Taleo, iCIMS) |
| localStorage data loss (browser clear) | Medium | Medium | Warn users; add "Export JSON" backup option |
| Mobile form UX complexity | Low | Medium | Progressive disclosure; collapsible sections |

## 9. Launch Plan

### Rollout Strategy
- [ ] Soft launch: deploy to Vercel, share with 10-20 beta testers
- [ ] Collect feedback on form UX and PDF quality
- [ ] GA launch with landing page and social sharing

### Launch Checklist
- [ ] Engineering sign-off (all must-haves complete)
- [ ] PDF tested against top 5 ATS parsers
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile responsive testing
- [ ] Performance audit (Lighthouse > 90)
- [ ] SEO meta tags and Open Graph configured

## 10. Open Questions

| Question | Owner | Due Date | Resolution |
|----------|-------|----------|------------|
| Should we support multiple pages or enforce single-page CVs? | Product | Before dev start | v1: Support multi-page, recommend single-page |
| Do we need analytics tracking for MVP? | Product | Before launch | Yes — minimal: page views, PDF downloads, section completion |

---

## Appendix

### ATS Best Practices Reference
- [Jobscan ATS Guide](https://www.jobscan.co/applicant-tracking-systems)
- [Harvard Resume Guide](https://ocs.fas.harvard.edu/files/ocs/files/hes-resume-cover-letter-guide.pdf)
- Standard ATS-safe fonts: Arial, Calibri, Cambria, Garamond, Georgia, Helvetica, Times New Roman

### Competitive Landscape
| Tool | ATS-Focused | Free Tier | Simplicity | Client-Side |
|------|------------|-----------|------------|-------------|
| Canva | No | Limited | Medium | No |
| Novoresume | Partial | Limited | Medium | No |
| Resume.io | Yes | No (paid) | High | No |
| **CV Builder (Ours)** | **Yes** | **Fully Free** | **High** | **Yes** |
