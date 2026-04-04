"use client";

import { useState, type KeyboardEvent, type ChangeEvent } from "react";
import { useCVContext } from "@/context/CVContext";
import { FormSection } from "@/components/ui/FormSection";
import { Wrench, X, Plus, Trash2, Languages, Eye, EyeOff } from "lucide-react";
import type { Language, LanguageProficiency, Skills } from "@/types/cv";

const PROFICIENCY_OPTIONS: LanguageProficiency[] = [
  "Native",
  "Fluent",
  "Advanced",
  "Intermediate",
  "Basic",
];

function LanguageEntry({
  language,
  index,
  onUpdate,
  onRemove,
}: {
  language: Language;
  index: number;
  onUpdate: (data: Partial<Language>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center gap-2" data-testid={`language-item-${index}`}>
      <input
        type="text"
        value={language.name}
        onChange={(e) => onUpdate({ name: e.target.value })}
        placeholder="English"
        className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        aria-label="Language name"
        data-testid={`language-item-${index}-name-input`}
      />
      <select
        value={language.proficiency}
        onChange={(e) =>
          onUpdate({ proficiency: e.target.value as LanguageProficiency })
        }
        className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        aria-label={`Proficiency level for ${language.name || "language"}`}
        data-testid={`language-item-${index}-proficiency-select`}
      >
        {PROFICIENCY_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={onRemove}
        className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
        aria-label={`Remove ${language.name || "language"}`}
        data-testid={`language-item-${index}-remove-button`}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

function SkillCategory({
  title,
  category,
  skills,
  visible,
  onAdd,
  onRemove,
  onToggle,
}: {
  title: string;
  category: keyof Omit<Skills, "visible">;
  skills: string[];
  visible: boolean;
  onAdd: (category: "hard" | "soft" | "tools", skill: string) => void;
  onRemove: (category: "hard" | "soft" | "tools", skill: string) => void;
  onToggle: (category: "hard" | "soft" | "tools") => void;
}) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    onAdd(category, input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div
      className="space-y-3 p-3 bg-white border border-gray-100 rounded-lg"
      data-testid={`skills-category-${category}`}
    >
      <div className="flex items-center justify-between border-b border-gray-50 pb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => onToggle(category)}
          className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-medium transition-colors ${
            visible
              ? "text-blue-600 bg-blue-50 hover:bg-blue-100"
              : "text-gray-400 bg-gray-50 hover:bg-gray-100"
          }`}
          data-testid={`skills-category-visibility-toggle-${category}`}
        >
          {visible ? (
            <>
              <Eye size={12} /> Visible
            </>
          ) : (
            <>
              <EyeOff size={12} /> Hidden
            </>
          )}
        </button>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Add ${title.toLowerCase()}...`}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          data-testid={`skills-category-input-${category}`}
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!input.trim()}
          className="inline-flex items-center gap-1 rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          data-testid={`skills-category-add-button-${category}`}
        >
          <Plus size={12} />
          Add
        </button>
      </div>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2.5 py-1 text-[11px] text-gray-700 border border-gray-200"
              data-testid={`skill-tag-${category}-${skill.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {skill}
              <button
                type="button"
                onClick={() => onRemove(category, skill)}
                className="ml-0.5 rounded-full p-0.5 hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label={`Remove ${skill}`}
                data-testid={`skill-remove-button-${category}-${skill.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <X size={10} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function SkillsForm() {
  const { cvData, dispatch } = useCVContext();

  const handleAddSkill = (category: "hard" | "soft" | "tools", skill: string) => {
    dispatch({ type: "ADD_SKILL", payload: { category, skill } });
  };

  const handleRemoveSkill = (category: "hard" | "soft" | "tools", skill: string) => {
    dispatch({ type: "REMOVE_SKILL", payload: { category, skill } });
  };

  const handleToggle = (category: "hard" | "soft" | "tools") => {
    dispatch({ type: "TOGGLE_SKILLS_VISIBILITY", payload: category });
  };

  const totalSkillsCount =
    (cvData.skills?.hard?.length || 0) +
    (cvData.skills?.soft?.length || 0) +
    (cvData.skills?.tools?.length || 0);

  return (
    <>
      <FormSection
        title="Skills"
        icon={<Wrench size={18} />}
        badge={totalSkillsCount > 0 ? `${totalSkillsCount}` : undefined}
        dataTestId="skills-section"
      >
        <div className="space-y-4 pt-1">
          <SkillCategory
            title="Hard Skills"
            category="hard"
            skills={cvData.skills.hard}
            visible={cvData.skills.visible.hard}
            onAdd={handleAddSkill}
            onRemove={handleRemoveSkill}
            onToggle={handleToggle}
          />
          <SkillCategory
            title="Soft Skills"
            category="soft"
            skills={cvData.skills.soft}
            visible={cvData.skills.visible.soft}
            onAdd={handleAddSkill}
            onRemove={handleRemoveSkill}
            onToggle={handleToggle}
          />
          <SkillCategory
            title="Tools"
            category="tools"
            skills={cvData.skills.tools}
            visible={cvData.skills.visible.tools}
            onAdd={handleAddSkill}
            onRemove={handleRemoveSkill}
            onToggle={handleToggle}
          />
        </div>
      </FormSection>

      <FormSection
        title="Languages"
        icon={<Languages size={18} />}
        defaultOpen={cvData.languages.length > 0}
        badge={cvData.languages.length > 0 ? `${cvData.languages.length}` : undefined}
        dataTestId="languages-section"
      >
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => dispatch({ type: "ADD_LANGUAGE" })}
            className="flex items-center gap-2 w-full justify-center rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
            data-testid="language-add-button"
          >
            <Plus size={16} />
            Add Language
          </button>

          {cvData.languages.map((lang, index) => (
            <LanguageEntry
              key={lang.id}
              language={lang}
              index={index}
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
        </div>
      </FormSection>
    </>
  );
}
