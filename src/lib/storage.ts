import type {
  CVData,
  Experience,
  Education,
  Language,
  LanguageProficiency,
  TemplateId,
} from "@/types/cv";
import { INITIAL_CV_DATA, TEMPLATE_IDS } from "@/types/cv";

const STORAGE_KEY = "cv_builder_data";

const VALID_PROFICIENCIES: LanguageProficiency[] = [
  "Native",
  "Fluent",
  "Advanced",
  "Intermediate",
  "Basic",
];

export function normalizeExperience(raw: Partial<Experience>): Experience {
  let achievements = "";
  if (typeof raw.achievements === "string") {
    achievements = raw.achievements;
  } else if (Array.isArray(raw.achievements)) {
    achievements = (raw.achievements as unknown[]).filter((a): a is string => typeof a === "string").join("\n");
  }

  return {
    id: typeof raw.id === "string" ? raw.id : crypto.randomUUID(),
    jobTitle: typeof raw.jobTitle === "string" ? raw.jobTitle : "",
    company: typeof raw.company === "string" ? raw.company : "",
    startDate: typeof raw.startDate === "string" ? raw.startDate : "",
    endDate: typeof raw.endDate === "string" ? raw.endDate : "",
    currentlyWorking: typeof raw.currentlyWorking === "boolean" ? raw.currentlyWorking : false,
    achievements,
  };
}

export function normalizeEducation(raw: Partial<Education>): Education {
  return {
    id: typeof raw.id === "string" ? raw.id : crypto.randomUUID(),
    degree: typeof raw.degree === "string" ? raw.degree : "",
    institution: typeof raw.institution === "string" ? raw.institution : "",
    startYear: typeof raw.startYear === "string" ? raw.startYear : "",
    endYear: typeof raw.endYear === "string" ? raw.endYear : "",
    gpa: typeof raw.gpa === "string" ? raw.gpa : "",
  };
}

export function normalizeLanguage(raw: Partial<Language>): Language {
  const proficiency =
    typeof raw.proficiency === "string" &&
      VALID_PROFICIENCIES.includes(raw.proficiency as LanguageProficiency)
      ? (raw.proficiency as LanguageProficiency)
      : "Intermediate";

  return {
    id: typeof raw.id === "string" ? raw.id : crypto.randomUUID(),
    name: typeof raw.name === "string" ? raw.name : "",
    proficiency,
  };
}

function normalizeTemplateId(raw: unknown): TemplateId {
  if (typeof raw === "string" && TEMPLATE_IDS.includes(raw as TemplateId)) {
    return raw as TemplateId;
  }
  return "classic";
}

export function normalizeCVData(parsed: Partial<CVData>): CVData {
  return {
    personalInfo: {
      ...INITIAL_CV_DATA.personalInfo,
      ...parsed.personalInfo,
    },
    summary:
      typeof parsed.summary === "string"
        ? parsed.summary
        : INITIAL_CV_DATA.summary,
    experiences: Array.isArray(parsed.experiences)
      ? parsed.experiences.map((e) => normalizeExperience(e as Partial<Experience>))
      : [],
    education: Array.isArray(parsed.education)
      ? parsed.education.map((e) => normalizeEducation(e as Partial<Education>))
      : [],
    skills: (function normalizeSkills() {
      const rawSkills = parsed.skills as unknown;
      // If it's an array (old version)
      if (Array.isArray(rawSkills)) {
        return {
          hard: rawSkills.filter((s): s is string => typeof s === "string"),
          soft: [],
          tools: [],
          visible: { hard: true, soft: true, tools: true },
        };
      }
      // If it's the new object structure
      const skillObj = rawSkills as Record<string, unknown> | null;
      return {
        hard: Array.isArray(skillObj?.hard) ? (skillObj!.hard as unknown[]).filter((s): s is string => typeof s === "string") : [],
        soft: Array.isArray(skillObj?.soft) ? (skillObj!.soft as unknown[]).filter((s): s is string => typeof s === "string") : [],
        tools: Array.isArray(skillObj?.tools) ? (skillObj!.tools as unknown[]).filter((s): s is string => typeof s === "string") : [],
        visible: {
          hard: (skillObj?.visible as Record<string, boolean> | undefined)?.hard !== false,
          soft: (skillObj?.visible as Record<string, boolean> | undefined)?.soft !== false,
          tools: (skillObj?.visible as Record<string, boolean> | undefined)?.tools !== false,
        },
      };
    })(),
    languages: Array.isArray(parsed.languages)
      ? parsed.languages.map((l) => normalizeLanguage(l as Partial<Language>))
      : [],
    templateId: normalizeTemplateId(parsed.templateId),
  };
}

export function loadCVData(): CVData {
  if (typeof window === "undefined") return INITIAL_CV_DATA;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CV_DATA;
    const parsed = JSON.parse(raw) as Partial<CVData>;
    return normalizeCVData(parsed);
  } catch {
    return INITIAL_CV_DATA;
  }
}

export function saveCVData(data: CVData): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage full or unavailable — fail silently
  }
}

export function clearCVData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
