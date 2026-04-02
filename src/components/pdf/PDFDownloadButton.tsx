"use client";

import { useState, useCallback, useEffect } from "react";
import { useCVContext } from "@/context/CVContext";
import { Download, Loader2, AlertCircle } from "lucide-react";

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9 ]/g, "").replace(/\s+/g, "_");
}

export function PDFDownloadButton() {
  const { cvData } = useCVContext();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { fullName } = cvData.personalInfo;
  const isDisabled = !fullName.trim();

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(null), 5000);
    return () => clearTimeout(timer);
  }, [error]);

  const handleDownload = useCallback(async () => {
    if (isDisabled || isGenerating) return;
    setIsGenerating(true);
    setError(null);

    try {
      const [{ pdf }, { CVDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./CVDocument"),
      ]);

      const React = await import("react");
      const doc = React.createElement(CVDocument, { data: cvData });
      const blob = await pdf(doc as Parameters<typeof pdf>[0]).toBlob();

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fullName
        ? `${sanitizeFilename(fullName)}_CV.pdf`
        : "CV.pdf";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
      setError("PDF generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, [cvData, fullName, isDisabled, isGenerating]);

  return (
    <div data-testid="pdf-download-wrapper" className="relative">
      <button
        type="button"
        data-testid="btn-download-pdf"
        onClick={handleDownload}
        disabled={isDisabled || isGenerating}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
        aria-label={isDisabled ? "Enter your name first to enable PDF download" : "Download CV as PDF"}
      >
        {isGenerating ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Download size={16} />
        )}
        {isGenerating ? "Generating..." : "Download PDF"}
      </button>
      {error && (
        <div
          role="alert"
          data-testid="pdf-error-alert"
          className="absolute right-0 top-full mt-2 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700 shadow-md whitespace-nowrap z-50"
        >
          <AlertCircle size={14} className="shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
