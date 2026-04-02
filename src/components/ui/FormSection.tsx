"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface FormSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  badge?: string;
  testId?: string;
}

export function FormSection({
  title,
  icon,
  children,
  defaultOpen = true,
  badge,
  testId,
}: FormSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <fieldset
      data-testid={testId ? `section-${testId}` : undefined}
      className="border border-gray-200 rounded-xl bg-white overflow-hidden"
    >
      <legend className="sr-only">{title}</legend>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        data-testid={testId ? `section-toggle-${testId}` : undefined}
        className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600 shrink-0">
          {icon}
        </span>
        <span className="flex-1 font-semibold text-gray-900">{title}</span>
        {badge && (
          <span
            data-testid={testId ? `section-badge-${testId}` : undefined}
            className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full"
          >
            {badge}
          </span>
        )}
        <ChevronDown
          size={18}
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div
          data-testid={testId ? `section-content-${testId}` : undefined}
          className="px-5 pb-5 pt-1 space-y-4"
        >
          {children}
        </div>
      )}
    </fieldset>
  );
}
