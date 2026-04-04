"use client";

import { useState, useCallback } from "react";
import { useCVContext } from "@/context/CVContext";
import { Input } from "@/components/ui/Input";
import { FormSection } from "@/components/ui/FormSection";
import { User } from "lucide-react";
import type { ChangeEvent, FocusEvent } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidUrl(value: string): boolean {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

type FieldErrors = Partial<Record<string, string>>;

export function PersonalInfoForm() {
  const { cvData, dispatch } = useCVContext();
  const { personalInfo } = cvData;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    dispatch({
      type: "SET_PERSONAL_INFO",
      payload: { [name]: value },
    });
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  }

  const validateField = useCallback(
    (name: string, value: string): string | undefined => {
      switch (name) {
        case "fullName":
          return value.trim() ? undefined : "Full name is required";
        case "jobTitle":
          return value.trim() ? undefined : "Job title is required";
        case "email":
          if (!value.trim()) return "Email is required";
          if (!EMAIL_RE.test(value)) return "Please enter a valid email address";
          return undefined;
        case "linkedin":
          if (value.trim() && !isValidUrl(value))
            return "Please enter a valid URL (e.g. https://linkedin.com/in/...)";
          return undefined;
        default:
          return undefined;
      }
    },
    []
  );

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  return (
    <FormSection
      title="Personal Information"
      icon={<User size={18} />}
      dataTestId="personal-info-section"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          name="fullName"
          placeholder="John Doe"
          value={personalInfo.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.fullName}
          required
          data-testid="personal-info-full-name-input"
        />
        <Input
          label="Job Title / Role"
          name="jobTitle"
          placeholder="Senior QA | SDET"
          value={personalInfo.jobTitle}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.jobTitle}
          required
          data-testid="personal-info-job-title-input"
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="john@example.com"
          value={personalInfo.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          required
          data-testid="personal-info-email-input"
        />
        <Input
          label="Phone"
          name="phone"
          type="tel"
          placeholder="+62 812 3456 7890"
          value={personalInfo.phone}
          onChange={handleChange}
          data-testid="personal-info-phone-input"
        />
        <Input
          label="Location"
          name="location"
          placeholder="Jakarta, Indonesia"
          value={personalInfo.location}
          onChange={handleChange}
          data-testid="personal-info-location-input"
        />
        <Input
          label="LinkedIn"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/johndoe"
          value={personalInfo.linkedin}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.linkedin}
          hint={!errors.linkedin ? "Full URL to your LinkedIn profile" : undefined}
          className="sm:col-span-2"
          data-testid="personal-info-linkedin-input"
        />
      </div>
    </FormSection>
  );
}
