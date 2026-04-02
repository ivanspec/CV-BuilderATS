"use client";

import { useCallback } from "react";
import { useCVContext } from "@/context/CVContext";
import { exportCVToJSON } from "@/lib/export";
import { Upload } from "lucide-react";

export function ExportButton() {
  const { cvData } = useCVContext();

  const hasContent = !!(
    cvData.personalInfo.fullName ||
    cvData.summary ||
    cvData.experiences.length > 0 ||
    cvData.education.length > 0 ||
    cvData.skills.length > 0 ||
    cvData.languages.some((l) => l.name.trim())
  );

  const handleExport = useCallback(() => {
    exportCVToJSON(cvData);
  }, [cvData]);

  return (
    <button
      type="button"
      data-testid="btn-export"
      onClick={handleExport}
      disabled={!hasContent}
      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      aria-label="Export CV data as JSON"
    >
      <Upload size={14} />
      <span className="hidden sm:inline">Export</span>
    </button>
  );
}
