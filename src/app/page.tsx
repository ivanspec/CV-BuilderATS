"use client";

import { useState } from "react";
import { CVProvider, useCVContext } from "@/context/CVContext";
import { PersonalInfoForm } from "@/components/forms/PersonalInfoForm";
import { SummaryForm } from "@/components/forms/SummaryForm";
import { ExperienceForm } from "@/components/forms/ExperienceForm";
import { EducationForm } from "@/components/forms/EducationForm";
import { SkillsForm } from "@/components/forms/SkillsForm";
import { CVPreview } from "@/components/preview/CVPreview";
import { PDFDownloadButton } from "@/components/pdf/PDFDownloadButton";
import { ExportButton } from "@/components/ui/ExportButton";
import { ImportButton } from "@/components/ui/ImportButton";
import { TemplatePicker } from "@/components/ui/TemplatePicker";
import { FileText, Eye, PenLine, RotateCcw } from "lucide-react";

function Header() {
  const { handleClearAll } = useCVContext();

  return (
    <header data-testid="app-header" className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
        <div data-testid="header-logo" className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 text-white">
            <FileText size={18} />
          </div>
          <div>
            <h1 data-testid="header-title" className="text-lg font-bold text-gray-900 leading-tight">
              CV Builder
            </h1>
            <p data-testid="header-subtitle" className="text-[11px] text-gray-500 leading-none hidden sm:block">
              ATS-Friendly Resume Generator
            </p>
          </div>
        </div>
        <div data-testid="header-actions" className="flex items-center gap-1 sm:gap-2">
          <ImportButton />
          <ExportButton />
          <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block" />
          <button
            type="button"
            data-testid="btn-clear-all"
            onClick={() => {
              if (window.confirm("Are you sure you want to clear all data? This action cannot be undone.")) {
                handleClearAll();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">Clear All</span>
          </button>
          <PDFDownloadButton />
        </div>
      </div>
    </header>
  );
}

function MobileTabBar({
  activeTab,
  onTabChange,
}: {
  activeTab: "form" | "preview";
  onTabChange: (tab: "form" | "preview") => void;
}) {
  return (
    <div data-testid="mobile-tab-bar" className="builder-tabs sticky top-16 z-20 bg-white border-b border-gray-200">
      <button
        type="button"
        data-testid="tab-edit"
        onClick={() => onTabChange("form")}
        className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
          activeTab === "form"
            ? "text-blue-600 border-b-2 border-blue-600"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        <PenLine size={16} />
        Edit
      </button>
      <button
        type="button"
        data-testid="tab-preview"
        onClick={() => onTabChange("preview")}
        className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
          activeTab === "preview"
            ? "text-blue-600 border-b-2 border-blue-600"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        <Eye size={16} />
        Preview
      </button>
    </div>
  );
}

function BuilderLayout() {
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");

  return (
    <div className="flex flex-col flex-1">
      <Header />
      <MobileTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <main data-testid="builder-main" className="builder-main flex-1 max-w-[1600px] mx-auto w-full flex">
        {/* Form Panel */}
        <section
          data-testid="form-panel"
          className={`builder-form flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 ${
            activeTab === "preview" ? "builder-form-hidden" : ""
          }`}
          aria-label="CV Form"
        >
          <TemplatePicker />
          <PersonalInfoForm />
          <SummaryForm />
          <ExperienceForm />
          <EducationForm />
          <SkillsForm />

          <div data-testid="privacy-note" className="py-4 text-center">
            <p data-testid="privacy-note-text" className="text-xs text-gray-400">
              Your data is saved automatically in your browser. No data is sent to any server.
            </p>
          </div>
        </section>

        {/* Preview Panel */}
        <aside
          data-testid="preview-panel"
          className={`builder-preview flex-1 overflow-y-auto preview-scroll bg-gray-100 border-l border-gray-200 ${
            activeTab === "preview" ? "!block" : ""
          }`}
          aria-label="CV Preview"
        >
          <div className="p-4 sm:p-6 lg:p-8 flex justify-center">
            <div data-testid="cv-paper" className="cv-paper w-full max-w-[210mm] bg-white rounded-sm">
              <CVPreview />
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <CVProvider>
      <BuilderLayout />
    </CVProvider>
  );
}
