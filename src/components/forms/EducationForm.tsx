"use client";

import { useCVContext } from "@/context/CVContext";
import { Input } from "@/components/ui/Input";
import { FormSection } from "@/components/ui/FormSection";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import type { ChangeEvent } from "react";
import type { Education } from "@/types/cv";

function EducationEntry({
  education,
  onUpdate,
  onRemove,
}: {
  education: Education;
  onUpdate: (data: Partial<Education>) => void;
  onRemove: () => void;
}) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onUpdate({ [e.target.name]: e.target.value });
  }

  return (
    <div
      data-testid={`education-entry-${education.id}`}
      className="relative border border-gray-200 rounded-lg p-4 bg-gray-50/50"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Degree"
            name="degree"
            data-testid={`input-education-${education.id}-degree`}
            placeholder="Bachelor of Computer Science"
            value={education.degree}
            onChange={handleChange}
            required
            className="sm:col-span-2"
          />
          <Input
            label="Institution"
            name="institution"
            data-testid={`input-education-${education.id}-institution`}
            placeholder="University of Indonesia"
            value={education.institution}
            onChange={handleChange}
            required
            className="sm:col-span-2"
          />
          <Input
            label="Start Year"
            name="startYear"
            data-testid={`input-education-${education.id}-startYear`}
            placeholder="2018"
            value={education.startYear}
            onChange={handleChange}
          />
          <Input
            label="End Year"
            name="endYear"
            data-testid={`input-education-${education.id}-endYear`}
            placeholder="2022"
            value={education.endYear}
            onChange={handleChange}
          />
          <Input
            label="GPA"
            name="gpa"
            data-testid={`input-education-${education.id}-gpa`}
            placeholder="3.85 / 4.00"
            value={education.gpa}
            onChange={handleChange}
            hint="Optional — leave blank to hide"
          />
        </div>
        <button
          type="button"
          data-testid={`btn-remove-education-${education.id}`}
          onClick={onRemove}
          className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          aria-label={`Remove ${education.degree || "education"}`}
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
      testId="education"
      badge={cvData.education.length > 0 ? `${cvData.education.length}` : undefined}
    >
      <div className="space-y-4">
        {cvData.education.map((edu) => (
          <EducationEntry
            key={edu.id}
            education={edu}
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
        <button
          type="button"
          data-testid="btn-add-education"
          onClick={() => dispatch({ type: "ADD_EDUCATION" })}
          className="flex items-center gap-2 w-full justify-center rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
        >
          <Plus size={16} />
          Add Education
        </button>
      </div>
    </FormSection>
  );
}
