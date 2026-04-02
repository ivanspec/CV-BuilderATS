"use client";

import { useCVContext } from "@/context/CVContext";
import { Input } from "@/components/ui/Input";
import { FormSection } from "@/components/ui/FormSection";
import { Briefcase, Plus, Trash2 } from "lucide-react";
import type { ChangeEvent } from "react";
import type { Experience } from "@/types/cv";

function ExperienceEntry({
  experience,
  onUpdate,
  onRemove,
}: {
  experience: Experience;
  onUpdate: (data: Partial<Experience>) => void;
  onRemove: () => void;
}) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      onUpdate({
        [name]: checked,
        ...(checked ? { endDate: "" } : {}),
      });
    } else {
      onUpdate({ [name]: value });
    }
  }

  function handleAchievementChange(index: number, value: string) {
    const next = [...experience.achievements];
    next[index] = value;
    onUpdate({ achievements: next });
  }

  function handleAddAchievement() {
    onUpdate({ achievements: [...experience.achievements, ""] });
  }

  function handleRemoveAchievement(index: number) {
    const next = experience.achievements.filter((_, i) => i !== index);
    onUpdate({ achievements: next.length === 0 ? [""] : next });
  }

  return (
    <div
      data-testid={`experience-entry-${experience.id}`}
      className="relative border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50/50"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Job Title"
            name="jobTitle"
            data-testid={`input-experience-${experience.id}-jobTitle`}
            placeholder="Software Engineer"
            value={experience.jobTitle}
            onChange={handleChange}
            required
          />
          <Input
            label="Company"
            name="company"
            data-testid={`input-experience-${experience.id}-company`}
            placeholder="Acme Corp"
            value={experience.company}
            onChange={handleChange}
            required
          />
          <Input
            label="Start Date"
            name="startDate"
            data-testid={`input-experience-${experience.id}-startDate`}
            type="month"
            value={experience.startDate}
            onChange={handleChange}
            required
          />
          <div>
            <Input
              label="End Date"
              name="endDate"
              data-testid={`input-experience-${experience.id}-endDate`}
              type="month"
              value={experience.currentlyWorking ? "" : experience.endDate}
              onChange={handleChange}
              disabled={experience.currentlyWorking}
            />
            <label
              data-testid={`label-experience-${experience.id}-currentlyWorking`}
              className="flex items-center gap-2 mt-2 cursor-pointer"
            >
              <input
                type="checkbox"
                name="currentlyWorking"
                data-testid={`input-experience-${experience.id}-currentlyWorking`}
                checked={experience.currentlyWorking}
                onChange={handleChange}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs text-gray-600">Currently working here</span>
            </label>
          </div>
        </div>
        <button
          type="button"
          data-testid={`btn-remove-experience-${experience.id}`}
          onClick={onRemove}
          className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          aria-label={`Remove ${experience.jobTitle || "experience"}`}
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="space-y-2">
        <p
          data-testid={`achievements-label-${experience.id}`}
          className="text-sm font-medium text-gray-700"
        >
          Achievements / Responsibilities
        </p>
        {experience.achievements.map((achievement, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="text-gray-300 text-sm">•</span>
            <input
              type="text"
              data-testid={`input-experience-${experience.id}-achievement-${idx}`}
              value={achievement}
              onChange={(e) => handleAchievementChange(idx, e.target.value)}
              placeholder="Led a team of 5 engineers to deliver..."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label={`Achievement ${idx + 1}`}
            />
            {experience.achievements.length > 1 && (
              <button
                type="button"
                data-testid={`btn-remove-achievement-${experience.id}-${idx}`}
                onClick={() => handleRemoveAchievement(idx)}
                className="p-1 rounded text-gray-400 hover:text-red-500 transition-colors"
                aria-label={`Remove achievement ${idx + 1}`}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          data-testid={`btn-add-achievement-${experience.id}`}
          onClick={handleAddAchievement}
          className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          + Add bullet point
        </button>
      </div>
    </div>
  );
}

export function ExperienceForm() {
  const { cvData, dispatch } = useCVContext();

  return (
    <FormSection
      title="Work Experience"
      icon={<Briefcase size={18} />}
      testId="experience"
      badge={cvData.experiences.length > 0 ? `${cvData.experiences.length}` : undefined}
    >
      <div className="space-y-4">
        {cvData.experiences.map((exp) => (
          <ExperienceEntry
            key={exp.id}
            experience={exp}
            onUpdate={(data) =>
              dispatch({
                type: "UPDATE_EXPERIENCE",
                payload: { id: exp.id, data },
              })
            }
            onRemove={() =>
              dispatch({ type: "REMOVE_EXPERIENCE", payload: exp.id })
            }
          />
        ))}
        <button
          type="button"
          data-testid="btn-add-experience"
          onClick={() => dispatch({ type: "ADD_EXPERIENCE" })}
          className="flex items-center gap-2 w-full justify-center rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
        >
          <Plus size={16} />
          Add Experience
        </button>
      </div>
    </FormSection>
  );
}
