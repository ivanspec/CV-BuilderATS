import type { CVData, ExportPayload } from "./cv-types";

/** Full, valid CVData stored in localStorage format */
export const FULL_CV_DATA: CVData = {
  personalInfo: {
    fullName: "Jane Doe",
    email: "jane@example.com",
    phone: "+1 555-0100",
    location: "New York, NY",
    linkedin: "https://linkedin.com/in/janedoe",
  },
  summary:
    "Experienced software engineer with 8 years in full-stack development.",
  experiences: [
    {
      id: "exp-1",
      jobTitle: "Senior Engineer",
      company: "Acme Corp",
      startDate: "2020-01",
      endDate: "",
      currentlyWorking: true,
      achievements: [
        "Led migration of monolith to microservices",
        "Reduced API latency by 40%",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.S. Computer Science",
      institution: "MIT",
      startYear: "2014",
      endYear: "2018",
      gpa: "3.8",
    },
  ],
  skills: ["TypeScript", "React", "Node.js"],
  languages: [
    { id: "lang-1", name: "English", proficiency: "Native" },
    { id: "lang-2", name: "Spanish", proficiency: "Intermediate" },
  ],
  templateId: "classic",
};

/** Export payload wrapper — used for import/export spec files */
export const VALID_EXPORT_PAYLOAD: ExportPayload = {
  version: "1.0",
  exportedAt: "2026-03-31T10:00:00.000Z",
  data: FULL_CV_DATA,
};

export const MODERN_TEMPLATE_PAYLOAD: ExportPayload = {
  ...VALID_EXPORT_PAYLOAD,
  data: { ...FULL_CV_DATA, templateId: "modern" },
};

export const LEGACY_NO_TEMPLATE_PAYLOAD = {
  version: "1.0",
  exportedAt: "2026-03-31T10:00:00.000Z",
  data: {
    personalInfo: {
      fullName: "Legacy User",
      email: "legacy@example.com",
      phone: "",
      location: "",
      linkedin: "",
    },
    summary: "Legacy data without templateId field",
    experiences: [],
    education: [],
    skills: ["Python"],
    languages: [],
    // intentionally no templateId
  },
};

/** Invalid payloads for validation error tests */
export const MISSING_VERSION_PAYLOAD = {
  data: { personalInfo: { fullName: "Test" } },
};

export const MISSING_DATA_PAYLOAD = {
  version: "1.0",
  exportedAt: "2026-03-31T10:00:00.000Z",
};

export const MISSING_PERSONAL_INFO_PAYLOAD = {
  version: "1.0",
  exportedAt: "2026-03-31T10:00:00.000Z",
  data: { summary: "No personal info here" },
};

/** Data with only a name — minimum required to enable PDF & Export */
export const MINIMAL_CV_DATA: CVData = {
  personalInfo: {
    fullName: "Minimal User",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
  },
  summary: "",
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  templateId: "classic",
};
