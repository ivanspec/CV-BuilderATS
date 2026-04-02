"use client";

import { useCVContext } from "@/context/CVContext";
import { TEMPLATES } from "@/templates/registry";
import type { TemplateId } from "@/types/cv";
import { Layout } from "lucide-react";

const STYLE_HINTS: Record<TemplateId, { accent: string; font: string }> = {
  classic: { accent: "border-gray-800", font: "font-[Helvetica,sans-serif]" },
  modern: { accent: "border-blue-600", font: "font-[Helvetica,sans-serif]" },
  minimalist: { accent: "border-gray-300", font: "font-[Helvetica,sans-serif]" },
  executive: { accent: "border-gray-900", font: "font-serif" },
};

export function TemplatePicker() {
  const { cvData, dispatch } = useCVContext();
  const current = cvData.templateId;

  return (
    <div data-testid="template-picker" className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <button
        type="button"
        data-testid="template-picker-header"
        className="w-full flex items-center gap-2 px-4 py-3 text-left"
        aria-expanded="true"
      >
        <Layout size={16} className="text-gray-500" />
        <span className="text-sm font-semibold text-gray-900">Template</span>
      </button>
      <div data-testid="template-picker-grid" className="px-4 pb-4 grid grid-cols-2 gap-2">
        {TEMPLATES.map((t) => {
          const isActive = current === t.id;
          const hint = STYLE_HINTS[t.id];
          return (
            <button
              key={t.id}
              type="button"
              data-testid={`template-option-${t.id}`}
              onClick={() => dispatch({ type: "SET_TEMPLATE", payload: t.id })}
              className={`group relative flex flex-col items-center rounded-lg border-2 p-3 transition-all text-center ${
                isActive
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
              aria-pressed={isActive}
              aria-label={`Select ${t.name} template`}
            >
              <div
                className={`w-full h-12 rounded border-t-4 bg-gray-50 mb-2 ${hint.accent}`}
              >
                <div className="px-2 pt-1.5">
                  <div className={`h-1.5 w-8 bg-gray-300 rounded-sm mx-auto mb-1 ${hint.font}`} />
                  <div className="h-1 w-12 bg-gray-200 rounded-sm mx-auto mb-0.5" />
                  <div className="h-1 w-10 bg-gray-200 rounded-sm mx-auto" />
                </div>
              </div>
              <span className={`text-xs font-medium ${isActive ? "text-blue-700" : "text-gray-700"}`}>
                {t.name}
              </span>
              <span className="text-[10px] text-gray-400 leading-tight mt-0.5">
                {t.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
