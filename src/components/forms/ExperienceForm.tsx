"use client";

import { useCVContext } from "@/context/CVContext";
import { Input } from "@/components/ui/Input";
import { FormSection } from "@/components/ui/FormSection";
import { Briefcase, Plus, Trash2 } from "lucide-react";
import type { ChangeEvent } from "react";
import type { Experience } from "@/types/cv";

function ExperienceEntry({
  experience,
  index,
  onUpdate,
  onRemove,
}: {
  experience: Experience;
  index: number;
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


  return (
    <div
      className="relative border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50/50"
      data-testid={`experience-item-${index}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Job Title"
            name="jobTitle"
            placeholder="Software Engineer"
            value={experience.jobTitle}
            onChange={handleChange}
            required
            data-testid={`experience-item-${index}-job-title-input`}
          />
          <Input
            label="Company"
            name="company"
            placeholder="Acme Corp"
            value={experience.company}
            onChange={handleChange}
            required
            data-testid={`experience-item-${index}-company-input`}
          />
          <Input
            label="Start Date"
            name="startDate"
            type="month"
            value={experience.startDate}
            onChange={handleChange}
            required
            data-testid={`experience-item-${index}-start-date-input`}
          />
          <div>
            <Input
              label="End Date"
              name="endDate"
              type="month"
              value={experience.currentlyWorking ? "" : experience.endDate}
              onChange={handleChange}
              disabled={experience.currentlyWorking}
              data-testid={`experience-item-${index}-end-date-input`}
            />
            <label className="flex items-center gap-2 mt-2 cursor-pointer">
              <input
                type="checkbox"
                name="currentlyWorking"
                checked={experience.currentlyWorking}
                onChange={handleChange}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                data-testid={`experience-item-${index}-currently-working-checkbox`}
              />
              <span className="text-xs text-gray-600">Currently working here</span>
            </label>
          </div>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          aria-label={`Remove ${experience.jobTitle || "experience"}`}
          data-testid={`experience-item-${index}-remove-button`}
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 block">
          Achievements / Responsibilities
        </label>
        <textarea
          name="achievements"
          value={experience.achievements}
          onChange={(e) => onUpdate({ achievements: e.target.value })}
          placeholder="Led a team of 5 engineers to deliver...&#10;Reduced latency by 40%...&#10;Mentored 3 junior developers..."
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-sans leading-relaxed"
          data-testid={`experience-item-${index}-achievements-textarea`}
        />
        <p className="text-[10px] text-gray-500 italic">
          Tip: Each new line will be shown as a bullet point in the preview.
        </p>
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
      badge={cvData.experiences.length > 0 ? `${cvData.experiences.length}` : undefined}
      dataTestId="experience-section"
    >
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => dispatch({ type: "ADD_EXPERIENCE" })}
          className="flex items-center gap-2 w-full justify-center rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
          data-testid="experience-add-button"
        >
          <Plus size={16} />
          Add Experience
        </button>

        {cvData.experiences.map((exp, index) => (
          <ExperienceEntry
            key={exp.id}
            experience={exp}
            index={index}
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
      </div>
    </FormSection>
  );
}
