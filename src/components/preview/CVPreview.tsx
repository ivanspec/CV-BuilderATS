"use client";

import { useCVContext } from "@/context/CVContext";
import { ClassicPreview } from "./ClassicPreview";
import { ModernPreview } from "./ModernPreview";
import { MinimalistPreview } from "./MinimalistPreview";
import { ExecutivePreview } from "./ExecutivePreview";
import type { TemplateId, CVData } from "@/types/cv";
import type { ComponentType } from "react";

const PREVIEW_MAP: Record<TemplateId, ComponentType<{ data: CVData }>> = {
  classic: ClassicPreview,
  modern: ModernPreview,
  minimalist: MinimalistPreview,
  executive: ExecutivePreview,
};

function hasContent(data: CVData): boolean {
  return !!(
    data.personalInfo.fullName ||
    data.summary ||
    data.experiences.length > 0 ||
    data.education.length > 0 ||
    data.skills.length > 0 ||
    data.languages.some((l) => l.name.trim())
  );
}

export function CVPreview() {
  const { cvData } = useCVContext();

  if (!hasContent(cvData)) {
    return (
      <div data-testid="preview-empty-state" className="flex items-center justify-center h-full text-gray-400 text-sm text-center p-8">
        <div>
          <p className="text-lg font-medium text-gray-300 mb-2">
            Your CV preview will appear here
          </p>
          <p>Start filling in the form on the left to see your CV take shape.</p>
        </div>
      </div>
    );
  }

  const Preview = PREVIEW_MAP[cvData.templateId] ?? ClassicPreview;
  return <Preview data={cvData} />;
}
