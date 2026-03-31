# Improvement Plan: Export/Import & Multi-Template

**Author:** Product Team
**Date:** 2026-03-31
**Status:** Proposed
**Baseline:** CV Builder v0.1.0 (MVP — single template, localStorage only, PDF export)

---

## 1. Problem Statement

Users currently have **no way to back up, transfer, or share** the CV data they create. All data lives in `localStorage`, which is volatile — clearing the browser, switching devices, or using incognito mode means losing everything. The PRD itself flagged this as a medium-likelihood/medium-impact risk with the mitigation: *"add Export JSON backup option."*

Additionally, the app ships with **one template**. Users in different industries (tech, finance, academia, creative) expect style options. Competitors like Resume.io and Novoresume offer 5-20+ templates. A single template limits perceived value and repeat usage.

**Evidence:**
- PRD Risk #3 explicitly calls out localStorage data loss
- PRD Nice-to-Have already lists "Multiple ATS template options"
- 75% of resumes are rejected by ATS before human review — template variety helps users optimize for different ATS parsers

---

## 2. Features Overview

| # | Feature | Problem It Solves | Size |
|---|---------|-------------------|------|
| F1 | **Export CV as JSON** | Data loss, no backup, no portability | S |
| F2 | **Import JSON & restore CV** | Can't transfer data between devices/browsers | S |
| F3 | **Additional ATS templates** (3 new) | Single template limits appeal; users need industry-appropriate styles | M |

---

## 3. Prioritization (ICE Score)

Using ICE because detailed reach data is unavailable at this stage.

| Feature | Impact (1-10) | Confidence (1-10) | Ease (1-10) | ICE Score | Priority |
|---------|---------------|-------------------|-------------|-----------|----------|
| F1: Export JSON | 8 | 9 | 9 | **648** | P0 |
| F2: Import JSON | 8 | 9 | 8 | **576** | P0 |
| F3: More templates | 7 | 8 | 5 | **280** | P1 |

**Recommendation:** Ship F1 + F2 together (they're a natural pair), then F3 immediately after.

---

## 4. Feature F1 — Export CV as JSON

### Problem
Users have no way to save their CV data outside the browser. If localStorage is cleared (browser update, manual clear, incognito), all work is lost.

### Proposed Solution
Add an "Export JSON" button in the header toolbar. Clicking it serializes `CVData` into a `.json` file and triggers a browser download. The file is human-readable and includes a schema version for future compatibility.

### Target Users
All CV Builder users, especially those who:
- Use multiple devices
- Want to back up their data
- Want to share CV data with others (e.g., career coaches)

### Scope

**Must-have:**
- Export button in header (next to existing PDF download button)
- Serialize full `CVData` object to JSON
- Include metadata: `exportedAt` (ISO timestamp), `version` (schema version string, e.g. `"1.0"`)
- Trigger browser file download as `{fullName}_CV_data.json` (or `CV_data.json` if no name)
- Consistent with existing `sanitizeFilename` logic in `PDFDownloadButton`

**Nice-to-have:**
- Toast/notification confirming successful export
- Option to copy JSON to clipboard

**Non-goals:**
- Cloud storage / server upload
- Export to other formats (YAML, XML, CSV)
- Encrypting the exported file

### Technical Approach

```
1. Define export schema type:
   ExportPayload = { version: string; exportedAt: string; data: CVData }

2. Create utility: src/lib/export.ts
   - exportCVToJSON(cvData: CVData): void
     → JSON.stringify with 2-space indent
     → Create Blob (application/json)
     → Trigger download via <a> element (same pattern as PDFDownloadButton)

3. Create component: src/components/ui/ExportButton.tsx
   - Reads cvData from context
   - Disabled when no meaningful content (same logic as CVPreview's hasContent)
   - Calls exportCVToJSON on click

4. Add ExportButton to header in src/app/page.tsx
```

### Success Criteria

| Metric | Target | Timeframe |
|--------|--------|-----------|
| Export produces valid JSON matching CVData schema | 100% | At launch |
| File download works on Chrome, Firefox, Safari, Edge | Pass | At launch |
| Guardrail: Existing PDF export unaffected | No regressions | Ongoing |

### Effort Estimate
**Size:** S (< 1 week)
**Files touched:** ~4 (new utility, new component, page layout, types)

---

## 5. Feature F2 — Import JSON & Restore CV

### Problem
Users who exported their data (or received a JSON file) need a way to load it back into the builder. This also enables device-to-device transfer and crash recovery.

### Proposed Solution
Add an "Import JSON" button that opens a file picker. The app validates the selected file against the `CVData` schema, then loads it into state (replacing current data after user confirmation).

### Scope

**Must-have:**
- Import button in header toolbar
- File picker restricted to `.json` files
- Validate file structure:
  - Must have `version` and `data` fields
  - `data` must conform to `CVData` shape (personal info, experiences, education, skills, languages)
  - Reuse normalization logic from `loadCVData()` in `src/lib/storage.ts`
- Confirmation dialog before overwriting: *"This will replace your current CV data. Continue?"*
- On confirm: dispatch `LOAD_DATA` action, which also persists to localStorage
- Clear error messaging for invalid files (wrong format, corrupt JSON, missing fields)

**Nice-to-have:**
- Merge mode (append imported experiences/education instead of replace)
- Preview of imported data before confirming
- Drag-and-drop file import onto the page

**Non-goals:**
- Import from PDF, DOCX, or LinkedIn
- Import from URL / remote file
- Auto-detect and migrate between schema versions (v1 only supports `"1.0"`)

### Technical Approach

```
1. Create utility: src/lib/import.ts
   - parseAndValidateCVJSON(fileContent: string): { success: true; data: CVData } | { success: false; error: string }
     → JSON.parse with try/catch
     → Validate version field exists
     → Validate data shape (structural checks, not Zod — consistent with current codebase)
     → Run through existing normalization (fix missing IDs, clamp proficiency values)

2. Create component: src/components/ui/ImportButton.tsx
   - Hidden <input type="file" accept=".json">
   - On file selected: FileReader → parseAndValidateCVJSON
   - On valid: show confirmation dialog (simple confirm() or custom modal)
   - On confirm: dispatch LOAD_DATA with validated data
   - On invalid: show error message

3. Add ImportButton to header in src/app/page.tsx
```

### Success Criteria

| Metric | Target | Timeframe |
|--------|--------|-----------|
| Round-trip fidelity: Export → Import produces identical CV | 100% | At launch |
| Rejects malformed JSON with clear error | 100% | At launch |
| Guardrail: Existing localStorage data not corrupted on failed import | No data loss | Ongoing |

### Effort Estimate
**Size:** S (1 week)
**Files touched:** ~4 (new utility, new component, page layout, possibly storage.ts refactor for shared normalization)

---

## 6. Feature F3 — Additional ATS Templates

### Problem
The app has one template ("Classic"). Users across different industries want style variation while maintaining ATS compliance. This is the most common "nice-to-have" request and is called out in the PRD.

### Proposed Solution
Add 3 new ATS-compliant template designs. Users select a template from a picker, and both the preview and PDF output update accordingly. All templates remain single-column and ATS-safe.

### Template Designs

Based on research of 2026 ATS-friendly resume trends and industry best practices:

| Template | Style | Best For | Visual Characteristics |
|----------|-------|----------|----------------------|
| **Classic** (existing) | Traditional | All industries | Centered name, horizontal rules, serif-feel headings, standard spacing |
| **Modern** | Clean contemporary | Tech, startups, marketing | Left-aligned name, accent color line (single muted blue), slightly larger section headers, tighter spacing |
| **Minimalist** | Ultra-clean | Design, consulting, academia | All-caps thin section headers, generous whitespace, no horizontal rules, monochrome |
| **Executive** | Bold professional | Senior roles, finance, management | Bold name with subtle background strip, uppercase section headers with bottom border, compact layout, dates right-aligned prominently |

**All templates must comply with ATS rules:**
- Single-column, top-to-bottom flow
- Standard section headings
- No images, icons, or graphics
- Standard fonts (Helvetica, Arial, Times New Roman, Calibri)
- Proper heading hierarchy
- Bullet points using standard characters
- Contact info as plain text

### Scope

**Must-have:**
- Template picker UI (e.g., thumbnail cards or named selector in header/sidebar)
- 3 new templates (Modern, Minimalist, Executive) — both preview (HTML) and PDF renderers
- Selected template persisted in localStorage (add `templateId` field to stored data)
- Default to "Classic" for existing users (backward compatible)

**Nice-to-have:**
- Template thumbnail previews in the picker
- Accent color customization per template
- Template preview with sample data before selection

**Non-goals:**
- Custom template builder / editor
- Templates with two columns, sidebars, or graphics
- User-uploaded custom templates
- Different templates per PDF page

### Technical Approach

```
1. Extend data model: src/types/cv.ts
   - Add TemplateId type: "classic" | "modern" | "minimalist" | "executive"
   - Add templateId to CVData (default: "classic")
   - Update INITIAL_CV_DATA

2. Template registry: src/templates/registry.ts
   - Map of templateId → { name, description, previewComponent, pdfComponent }

3. Preview templates: src/components/preview/
   - Refactor CVPreview.tsx into template-aware wrapper
   - Create: ClassicPreview.tsx (extract current), ModernPreview.tsx, MinimalistPreview.tsx, ExecutivePreview.tsx
   - Each receives CVData as props (not from context — wrapper handles context)

4. PDF templates: src/components/pdf/
   - Refactor CVDocument.tsx into template-aware wrapper
   - Create: ClassicDocument.tsx (extract current), ModernDocument.tsx, MinimalistDocument.tsx, ExecutiveDocument.tsx
   - Each receives CVData as props

5. Template picker: src/components/ui/TemplatePicker.tsx
   - Grid/list of template options
   - Dispatches SET_TEMPLATE action
   - Shown in sidebar or as a modal/dropdown from header

6. Update CVContext:
   - Add SET_TEMPLATE action
   - Include templateId in LOAD_DATA / CLEAR_ALL

7. Update storage.ts:
   - Handle templateId in load/save/normalization
   - Default to "classic" if missing (backward compat)

8. Update PDFDownloadButton:
   - Pass templateId to select correct PDF document component
```

### Template Visual Specifications

**Modern:**
- Font: Helvetica (same family, slightly different sizing)
- Name: 24px, bold, left-aligned, no uppercase
- Accent: Single thin line (color: #2563EB blue) under name
- Section headers: 13px, bold, uppercase, #2563EB color text, no underline
- Spacing: Tighter than Classic (0.5rem between sections)
- Contact: Left-aligned, pipe-separated, below name

**Minimalist:**
- Font: Helvetica Light weight feel (thinner font-weight)
- Name: 20px, regular weight, uppercase, generous letter-spacing (0.2em)
- Section headers: 11px, all-caps, letter-spacing 0.15em, light gray (#6B7280), no border
- Spacing: Generous (1.5rem between sections)
- Contact: Centered below name, small text, no pipes — spaces only
- No horizontal rules anywhere

**Executive:**
- Font: Times New Roman / Georgia (serif)
- Name: 26px, bold, centered, with subtle light-gray background band
- Section headers: 14px, bold, uppercase, thick bottom border (2px #1F2937)
- Dates: Right-aligned, slightly bolder than Classic
- Contact: Centered, slightly larger than Classic
- Tighter line-height for content (1.4)

### Success Criteria

| Metric | Target | Timeframe |
|--------|--------|-----------|
| All 4 templates pass ATS parse test (top 5 ATS tools) | > 95% parse rate | At launch |
| Template selection persists across sessions | 100% | At launch |
| Preview matches PDF output for each template | Visual parity | At launch |
| Guardrail: Page load time | < 2 seconds (unchanged) | Ongoing |

### Effort Estimate
**Size:** M (2-3 weeks)
**Files touched:** ~15+ (types, context, storage, 4 preview components, 4 PDF components, template picker, page layout, registry)

---

## 7. Implementation Roadmap

### Phase 1: Export + Import (Week 1-2)

| Task | Depends On | Est. | Owner |
|------|-----------|------|-------|
| Define `ExportPayload` type with version field | — | 0.5d | Eng |
| Build `exportCVToJSON` utility | ExportPayload type | 0.5d | Eng |
| Build `ExportButton` component + add to header | Export utility | 0.5d | Eng |
| Build `parseAndValidateCVJSON` utility | ExportPayload type | 1d | Eng |
| Refactor normalization from storage.ts into shared helper | — | 0.5d | Eng |
| Build `ImportButton` component + confirmation dialog | Parse utility | 1d | Eng |
| Add Import/Export buttons to header layout | Components ready | 0.5d | Eng |
| Test round-trip: export → clear → import → verify | All above | 0.5d | QA |
| Cross-browser testing (Chrome, Firefox, Safari, Edge) | All above | 0.5d | QA |

### Phase 2: Multi-Template (Week 3-5)

| Task | Depends On | Est. | Owner |
|------|-----------|------|-------|
| Add `TemplateId` type + update `CVData` model | — | 0.5d | Eng |
| Update CVContext: `SET_TEMPLATE` action | Type changes | 0.5d | Eng |
| Update storage.ts: persist/load templateId | Type changes | 0.5d | Eng |
| Create template registry architecture | Type changes | 0.5d | Eng |
| Extract current template → `ClassicPreview` + `ClassicDocument` | Registry | 1d | Eng |
| Build `ModernPreview` + `ModernDocument` | Registry | 1.5d | Eng |
| Build `MinimalistPreview` + `MinimalistDocument` | Registry | 1.5d | Eng |
| Build `ExecutivePreview` + `ExecutiveDocument` | Registry | 1.5d | Eng |
| Build `TemplatePicker` UI component | Registry | 1d | Eng |
| Integrate picker into page layout | Picker + templates | 0.5d | Eng |
| Update Export/Import to include templateId | Phase 1 + types | 0.5d | Eng |
| ATS parse testing for all templates | All templates | 1d | QA |
| Cross-browser + PDF visual parity testing | All templates | 1d | QA |

---

## 8. Data Model Changes

### Current `CVData`

```typescript
interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: string[];
  languages: Language[];
}
```

### Updated `CVData` (after all features)

```typescript
type TemplateId = "classic" | "modern" | "minimalist" | "executive";

interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: string[];
  languages: Language[];
  templateId: TemplateId;  // NEW — defaults to "classic"
}

interface ExportPayload {
  version: "1.0";
  exportedAt: string;       // ISO 8601
  data: CVData;
}
```

### localStorage Backward Compatibility
- On load: if `templateId` is missing, default to `"classic"`
- Existing users see no change until they explicitly switch templates

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Imported JSON from tampered/malicious source | Medium | Medium | Strict structural validation; never `eval()`; sanitize all string fields |
| Schema version drift (future CVData changes break old exports) | Low (short-term) | High (long-term) | Version field in export; migration logic when importing older versions |
| PDF rendering differences between templates | Medium | High | Shared base styles; test each template on top 5 ATS parsers |
| Template picker increases page load (more components) | Low | Low | Dynamic imports for non-selected templates; code-split PDF components |
| Preview-PDF visual mismatch across templates | Medium | Medium | Use mirrored style constants between HTML and @react-pdf/renderer |

---

## 10. Non-Goals (Explicitly Out of Scope)

- **User accounts / auth** — privacy-first, all data stays in browser
- **Cloud sync / backup** — JSON export covers the portability need
- **Import from PDF / DOCX / LinkedIn** — complex parsing, separate initiative
- **Custom template editor** — users pick from predefined options
- **Paid templates / premium tier** — all templates are free
- **Template marketplace** — not a platform play

---

## 11. Success Metrics (Overall)

| Metric | Current | Target | Timeframe |
|--------|---------|--------|-----------|
| Export JSON usage rate | N/A | > 30% of sessions with completed CV | Launch + 30 days |
| Import JSON usage rate | N/A | > 10% of returning sessions | Launch + 30 days |
| Template switch rate | N/A (1 template) | > 40% of users try a non-default template | Launch + 30 days |
| Guardrail: PDF download conversion rate | > 60% (target) | No decrease | Ongoing |
| Guardrail: Page load time | < 2s | < 2s (unchanged) | Ongoing |

---

## 12. Open Questions

| Question | Owner | Due Date | Resolution |
|----------|-------|----------|------------|
| Should import support merging data vs. full replace? | Product | Before F2 dev | v1: Replace only. Merge is nice-to-have for v1.1 |
| Should we validate the JSON schema version strictly or be lenient? | Engineering | Before F2 dev | Strict on structure, lenient on version (warn if unknown) |
| Should template picker be in the header, sidebar, or a dedicated step? | Product/Design | Before F3 dev | Recommend: collapsible section above the form panels |
| Do we need template-specific accent color customization in v1? | Product | Before F3 dev | No — ship fixed styles first, color picker in v1.1 |

---

*Want me to refine any section, adjust scope, or break this into implementation tasks?*
