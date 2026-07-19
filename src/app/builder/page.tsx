"use client";

import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";
import { CVProvider } from "@/context/CVContext";
import { PersonalInfoForm } from "@/components/forms/PersonalInfoForm";
import { SummaryForm } from "@/components/forms/SummaryForm";
import { ExperienceForm } from "@/components/forms/ExperienceForm";
import { EducationForm } from "@/components/forms/EducationForm";
import { SkillsForm } from "@/components/forms/SkillsForm";
import { CVPreview } from "@/components/preview/CVPreview";
import { TemplatePicker } from "@/components/ui/TemplatePicker";
import { ImportButton } from "@/components/ui/ImportButton";
import { ExportButton } from "@/components/ui/ExportButton";
import { PDFDownloadButton } from "@/components/pdf/PDFDownloadButton";

function BuilderContent() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between h-14 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <div className="w-px h-6 bg-gray-200" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <FileText size={16} className="text-white" />
              </div>
              <span className="font-semibold text-gray-900 text-sm">
                CV Builder
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <ImportButton />
            <ExportButton />
            <PDFDownloadButton />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-[1800px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-0 lg:divide-x lg:divide-gray-200">
        {/* Left: Forms */}
        <div className="overflow-y-auto max-h-[calc(100vh-56px)]">
          <div className="p-4 sm:p-6 space-y-4 max-w-3xl mx-auto lg:mx-0">
            <TemplatePicker />
            <PersonalInfoForm />
            <SummaryForm />
            <ExperienceForm />
            <EducationForm />
            <SkillsForm />
          </div>
        </div>

        {/* Right: Preview */}
        <div className="bg-gray-100 overflow-y-auto max-h-[calc(100vh-56px)]">
          <div className="p-4 sm:p-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <CVPreview />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function BuilderPage() {
  return (
    <CVProvider>
      <BuilderContent />
    </CVProvider>
  );
}
