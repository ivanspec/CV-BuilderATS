"use client";

import { useCVContext } from "@/context/CVContext";
import { Input } from "@/components/ui/Input";
import { FormSection } from "@/components/ui/FormSection";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import type { ChangeEvent } from "react";
import type { Education } from "@/types/cv";

function EducationEntry({
  education,
  index,
  onUpdate,
  onRemove,
}: {
  education: Education;
  index: number;
  onUpdate: (data: Partial<Education>) => void;
  onRemove: () => void;
}) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onUpdate({ [e.target.name]: e.target.value });
  }

  return (
    <div
      className="relative border border-gray-200 rounded-lg p-4 bg-gray-50/50"
      data-testid={`education-item-${index}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Degree"
            name="degree"
            placeholder="Bachelor of Computer Science"
            value={education.degree}
            onChange={handleChange}
            required
            className="sm:col-span-2"
            data-testid={`education-item-${index}-degree-input`}
          />
          <Input
            label="Institution"
            name="institution"
            placeholder="University of Indonesia"
            value={education.institution}
            onChange={handleChange}
            required
            className="sm:col-span-2"
            data-testid={`education-item-${index}-institution-input`}
          />
          <Input
            label="Start Year"
            name="startYear"
            placeholder="2018"
            value={education.startYear}
            onChange={handleChange}
            data-testid={`education-item-${index}-start-year-input`}
          />
          <Input
            label="End Year"
            name="endYear"
            placeholder="2022"
            value={education.endYear}
            onChange={handleChange}
            data-testid={`education-item-${index}-end-year-input`}
          />
          <Input
            label="GPA"
            name="gpa"
            placeholder="3.85 / 4.00"
            value={education.gpa}
            onChange={handleChange}
            hint="Optional — leave blank to hide"
            data-testid={`education-item-${index}-gpa-input`}
          />
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          aria-label={`Remove ${education.degree || "education"}`}
          data-testid={`education-item-${index}-remove-button`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export function EducationForm() {
  const { cvData, dispatch } = useCVContext();

  return (
    <FormSection
      title="Education"
      icon={<GraduationCap size={18} />}
      badge={cvData.education.length > 0 ? `${cvData.education.length}` : undefined}
      dataTestId="education-section"
    >
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => dispatch({ type: "ADD_EDUCATION" })}
          className="flex items-center gap-2 w-full justify-center rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
          data-testid="education-add-button"
        >
          <Plus size={16} />
          Add Education
        </button>

        {cvData.education.map((edu, index) => (
          <EducationEntry
            key={edu.id}
            education={edu}
            index={index}
            onUpdate={(data) =>
              dispatch({
                type: "UPDATE_EDUCATION",
                payload: { id: edu.id, data },
              })
            }
            onRemove={() =>
              dispatch({ type: "REMOVE_EDUCATION", payload: edu.id })
            }
          />
        ))}
      </div>
    </FormSection>
  );
}
