"use client";

import { useCVContext } from "@/context/CVContext";
import { Textarea } from "@/components/ui/Textarea";
import { FormSection } from "@/components/ui/FormSection";
import { FileText } from "lucide-react";

const MAX_CHARS = 1000;

export function SummaryForm() {
  const { cvData, dispatch } = useCVContext();

  return (
    <FormSection
      title="Professional Summary"
      icon={<FileText size={18} />}
      dataTestId="summary-section"
    >
      <Textarea
        label="Summary"
        placeholder="Experienced software engineer with 5+ years in full-stack development, specializing in React and Node.js. Proven track record of delivering scalable applications..."
        value={cvData.summary}
        onChange={(e) =>
          dispatch({ type: "SET_SUMMARY", payload: e.target.value })
        }
        charCount={{ current: cvData.summary.length, max: MAX_CHARS }}
        rows={4}
        data-testid="summary-textarea"
      />
    </FormSection>
  );
}
