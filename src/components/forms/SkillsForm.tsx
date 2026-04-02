"use client";

import { useState, type KeyboardEvent, type ChangeEvent } from "react";
import { useCVContext } from "@/context/CVContext";
import { FormSection } from "@/components/ui/FormSection";
import { Wrench, X, Plus, Trash2, Languages } from "lucide-react";
import type { Language, LanguageProficiency } from "@/types/cv";

const PROFICIENCY_OPTIONS: LanguageProficiency[] = [
  "Native",
  "Fluent",
  "Advanced",
  "Intermediate",
  "Basic",
];

function LanguageEntry({
  language,
  onUpdate,
  onRemove,
}: {
  language: Language;
  onUpdate: (data: Partial<Language>) => void;
  onRemove: () => void;
}) {
  return (
    <div data-testid={`language-entry-${language.id}`} className="flex items-center gap-2">
      <input
        type="text"
        data-testid={`input-language-${language.id}-name`}
        value={language.name}
        onChange={(e) => onUpdate({ name: e.target.value })}
        placeholder="English"
        className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        aria-label="Language name"
      />
      <select
        data-testid={`select-language-${language.id}-proficiency`}
        value={language.proficiency}
        onChange={(e) =>
          onUpdate({ proficiency: e.target.value as LanguageProficiency })
        }
        className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        aria-label={`Proficiency level for ${language.name || "language"}`}
      >
        {PROFICIENCY_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <button
        type="button"
        data-testid={`btn-remove-language-${language.id}`}
        onClick={onRemove}
        className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
        aria-label={`Remove ${language.name || "language"}`}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

export function SkillsForm() {
  const { cvData, dispatch } = useCVContext();
  const [skillInput, setSkillInput] = useState("");

  function handleAddSkill() {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    dispatch({ type: "ADD_SKILL", payload: trimmed });
    setSkillInput("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  }

  return (
    <>
      <FormSection
        title="Skills"
        icon={<Wrench size={18} />}
        testId="skills"
        badge={cvData.skills.length > 0 ? `${cvData.skills.length}` : undefined}
      >
        <div>
          <label
            htmlFor="skill-input"
            data-testid="label-skill-input"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Add a skill
          </label>
          <div className="flex gap-2">
            <input
              id="skill-input"
              type="text"
              data-testid="input-skill"
              value={skillInput}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setSkillInput(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="e.g. React, Python, Project Management"
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="button"
              data-testid="btn-add-skill"
              onClick={handleAddSkill}
              disabled={!skillInput.trim()}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Plus size={14} />
              Add
            </button>
          </div>
        </div>

        {cvData.skills.length > 0 && (
          <div
            data-testid="skills-list"
            className="flex flex-wrap gap-2"
            role="list"
            aria-label="Added skills"
          >
            {cvData.skills.map((skill) => (
              <span
                key={skill}
                data-testid={`skill-tag-${skill}`}
                role="listitem"
                className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700 border border-blue-200"
              >
                {skill}
                <button
                  type="button"
                  data-testid={`btn-remove-skill-${skill}`}
                  onClick={() =>
                    dispatch({ type: "REMOVE_SKILL", payload: skill })
                  }
                  className="ml-0.5 rounded-full p-0.5 hover:bg-blue-200 transition-colors"
                  aria-label={`Remove ${skill}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </FormSection>

      <FormSection
        title="Languages"
        icon={<Languages size={18} />}
        testId="languages"
        defaultOpen={cvData.languages.length > 0}
        badge={cvData.languages.length > 0 ? `${cvData.languages.length}` : undefined}
      >
        <div className="space-y-3">
          {cvData.languages.map((lang) => (
            <LanguageEntry
              key={lang.id}
              language={lang}
              onUpdate={(data) =>
                dispatch({
                  type: "UPDATE_LANGUAGE",
                  payload: { id: lang.id, data },
                })
              }
              onRemove={() =>
                dispatch({ type: "REMOVE_LANGUAGE", payload: lang.id })
              }
            />
          ))}
          <button
            type="button"
            data-testid="btn-add-language"
            onClick={() => dispatch({ type: "ADD_LANGUAGE" })}
            className="flex items-center gap-2 w-full justify-center rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
          >
            <Plus size={16} />
            Add Language
          </button>
        </div>
      </FormSection>
    </>
  );
}
