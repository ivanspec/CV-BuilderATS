export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  achievements: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
  gpa: string;
}

export type LanguageProficiency =
  | "Native"
  | "Fluent"
  | "Advanced"
  | "Intermediate"
  | "Basic";

export interface Language {
  id: string;
  name: string;
  proficiency: LanguageProficiency;
}

export type TemplateId = "classic" | "modern" | "minimalist" | "executive";

export interface Skills {
  hard: string[];
  soft: string[];
  tools: string[];
  visible: {
    hard: boolean;
    soft: boolean;
    tools: boolean;
  };
}

export const TEMPLATE_IDS: TemplateId[] = [
  "classic",
  "modern",
  "minimalist",
  "executive",
];

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: Skills;
  languages: Language[];
  templateId: TemplateId;
}

export interface ExportPayload {
  version: "1.0";
  exportedAt: string;
  data: CVData;
}

export const EMPTY_PERSONAL_INFO: PersonalInfo = {
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
};

export const INITIAL_CV_DATA: CVData = {
  personalInfo: { ...EMPTY_PERSONAL_INFO },
  summary: "",
  experiences: [],
  education: [],
  skills: {
    hard: [],
    soft: [],
    tools: [],
    visible: {
      hard: true,
      soft: true,
      tools: true,
    },
  },
  languages: [],
  templateId: "classic",
};

export function createExperience(): Experience {
  return {
    id: crypto.randomUUID(),
    jobTitle: "",
    company: "",
    startDate: "",
    endDate: "",
    currentlyWorking: false,
    achievements: "",
  };
}

export function createEducation(): Education {
  return {
    id: crypto.randomUUID(),
    degree: "",
    institution: "",
    startYear: "",
    endYear: "",
    gpa: "",
  };
}

export function createLanguage(): Language {
  return {
    id: crypto.randomUUID(),
    name: "",
    proficiency: "Intermediate",
  };
}
