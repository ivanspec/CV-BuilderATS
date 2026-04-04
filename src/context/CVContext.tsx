"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
  type Dispatch,
} from "react";
import {
  CVData,
  INITIAL_CV_DATA,
  PersonalInfo,
  Experience,
  Education,
  Language,
  TemplateId,
  createExperience,
  createEducation,
  createLanguage,
} from "@/types/cv";
import { loadCVData, saveCVData, clearCVData } from "@/lib/storage";

// ── Actions ──────────────────────────────────────────────

type CVAction =
  | { type: "SET_PERSONAL_INFO"; payload: Partial<PersonalInfo> }
  | { type: "SET_SUMMARY"; payload: string }
  | { type: "ADD_EXPERIENCE" }
  | {
    type: "UPDATE_EXPERIENCE";
    payload: { id: string; data: Partial<Experience> };
  }
  | { type: "REMOVE_EXPERIENCE"; payload: string }
  | { type: "ADD_EDUCATION" }
  | {
    type: "UPDATE_EDUCATION";
    payload: { id: string; data: Partial<Education> };
  }
  | { type: "REMOVE_EDUCATION"; payload: string }
  | { type: "ADD_SKILL"; payload: { category: "hard" | "soft" | "tools"; skill: string } }
  | { type: "REMOVE_SKILL"; payload: { category: "hard" | "soft" | "tools"; skill: string } }
  | { type: "TOGGLE_SKILLS_VISIBILITY"; payload: "hard" | "soft" | "tools" }
  | { type: "ADD_LANGUAGE" }
  | {
    type: "UPDATE_LANGUAGE";
    payload: { id: string; data: Partial<Language> };
  }
  | { type: "REMOVE_LANGUAGE"; payload: string }
  | { type: "SET_TEMPLATE"; payload: TemplateId }
  | { type: "LOAD_DATA"; payload: CVData }
  | { type: "CLEAR_ALL" };

// ── Reducer ──────────────────────────────────────────────

function cvReducer(state: CVData, action: CVAction): CVData {
  switch (action.type) {
    case "SET_PERSONAL_INFO":
      return {
        ...state,
        personalInfo: { ...state.personalInfo, ...action.payload },
      };

    case "SET_SUMMARY":
      return { ...state, summary: action.payload };

    case "ADD_EXPERIENCE":
      return {
        ...state,
        experiences: [createExperience(), ...state.experiences],
      };

    case "UPDATE_EXPERIENCE":
      return {
        ...state,
        experiences: state.experiences.map((exp) =>
          exp.id === action.payload.id
            ? { ...exp, ...action.payload.data }
            : exp
        ),
      };

    case "REMOVE_EXPERIENCE":
      return {
        ...state,
        experiences: state.experiences.filter(
          (exp) => exp.id !== action.payload
        ),
      };

    case "ADD_EDUCATION":
      return {
        ...state,
        education: [createEducation(), ...state.education],
      };

    case "UPDATE_EDUCATION":
      return {
        ...state,
        education: state.education.map((edu) =>
          edu.id === action.payload.id
            ? { ...edu, ...action.payload.data }
            : edu
        ),
      };

    case "REMOVE_EDUCATION":
      return {
        ...state,
        education: state.education.filter(
          (edu) => edu.id !== action.payload
        ),
      };

    case "ADD_SKILL": {
      const { category, skill } = action.payload;
      const trimmedSkill = skill.trim();
      if (!trimmedSkill || state.skills[category].some((s) => s.toLowerCase() === trimmedSkill.toLowerCase()))
        return state;
      return {
        ...state,
        skills: {
          ...state.skills,
          [category]: [...state.skills[category], trimmedSkill],
        },
      };
    }

    case "REMOVE_SKILL": {
      const { category, skill } = action.payload;
      return {
        ...state,
        skills: {
          ...state.skills,
          [category]: state.skills[category].filter((s) => s !== skill),
        },
      };
    }

    case "TOGGLE_SKILLS_VISIBILITY":
      return {
        ...state,
        skills: {
          ...state.skills,
          visible: {
            ...state.skills.visible,
            [action.payload]: !state.skills.visible[action.payload],
          },
        },
      };

    case "ADD_LANGUAGE":
      return {
        ...state,
        languages: [...state.languages, createLanguage()],
      };

    case "UPDATE_LANGUAGE":
      return {
        ...state,
        languages: state.languages.map((lang) =>
          lang.id === action.payload.id
            ? { ...lang, ...action.payload.data }
            : lang
        ),
      };

    case "REMOVE_LANGUAGE":
      return {
        ...state,
        languages: state.languages.filter(
          (lang) => lang.id !== action.payload
        ),
      };

    case "SET_TEMPLATE":
      return { ...state, templateId: action.payload };

    case "LOAD_DATA":
      return action.payload;

    case "CLEAR_ALL":
      return { ...INITIAL_CV_DATA };

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────

interface CVContextValue {
  cvData: CVData;
  dispatch: Dispatch<CVAction>;
  handleClearAll: () => void;
  isHydrated: boolean;
}

const CVContext = createContext<CVContextValue | null>(null);

export function CVProvider({ children }: { children: ReactNode }) {
  const [cvData, dispatch] = useReducer(cvReducer, INITIAL_CV_DATA);
  const [isHydrated, setIsHydrated] = useReducer(() => true, false);

  useEffect(() => {
    const saved = loadCVData();
    dispatch({ type: "LOAD_DATA", payload: saved });
    setIsHydrated();
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    saveCVData(cvData);
  }, [cvData, isHydrated]);

  const handleClearAll = useCallback(() => {
    clearCVData();
    dispatch({ type: "CLEAR_ALL" });
  }, []);

  return (
    <CVContext.Provider value={{ cvData, dispatch, handleClearAll, isHydrated }}>
      {children}
    </CVContext.Provider>
  );
}

export function useCVContext(): CVContextValue {
  const ctx = useContext(CVContext);
  if (!ctx) {
    throw new Error("useCVContext must be used within a CVProvider");
  }
  return ctx;
}
