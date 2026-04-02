import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";

export function MinimalistPreview({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  const contactParts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
  ].filter(Boolean);

  return (
    <div
      data-testid="cv-preview-minimalist"
      className="bg-white text-black font-[Helvetica,Arial,sans-serif] p-8 sm:p-12 text-[11px] leading-[1.6] min-h-[297mm] w-full"
      style={{ maxWidth: "210mm" }}
    >
      <header data-testid="preview-header" className="text-center mb-8">
        {personalInfo.fullName && (
          <h1 data-testid="preview-name" className="text-[20px] font-normal uppercase tracking-[0.2em] text-gray-800">
            {personalInfo.fullName}
          </h1>
        )}
        {contactParts.length > 0 && (
          <p data-testid="preview-contact" className="text-[9px] text-gray-400 mt-2 tracking-wide">
            {contactParts.join("     ")}
          </p>
        )}
      </header>

      {summary && (
        <section data-testid="preview-section-summary" className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Profile
          </h2>
          <p data-testid="preview-summary-text" className="text-gray-600 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section data-testid="preview-section-experience" className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} data-testid={`preview-experience-${exp.id}`} className="mb-4 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-medium text-gray-800">
                  {exp.jobTitle || "Untitled Position"}
                </h3>
                <span className="text-[9px] text-gray-400 shrink-0 ml-4">
                  {formatMonthYear(exp.startDate)}
                  {(exp.startDate || exp.endDate || exp.currentlyWorking) && " — "}
                  {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endDate)}
                </span>
              </div>
              {exp.company && (
                <p className="text-[10px] text-gray-500">{exp.company}</p>
              )}
              {exp.achievements.some((a) => a.trim()) && (
                <ul className="mt-1.5 space-y-0.5 pl-4 list-disc">
                  {exp.achievements
                    .filter((a) => a.trim())
                    .map((achievement, idx) => (
                      <li key={idx} className="text-gray-600 text-[10.5px]">
                        {achievement}
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section data-testid="preview-section-education" className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} data-testid={`preview-education-${edu.id}`} className="mb-3 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-medium text-gray-800">
                  {edu.degree || "Untitled Degree"}
                </h3>
                <span className="text-[9px] text-gray-400 shrink-0 ml-4">
                  {edu.startYear}
                  {(edu.startYear || edu.endYear) && " — "}
                  {edu.endYear}
                </span>
              </div>
              <p className="text-[10px] text-gray-500">
                {edu.institution}
                {edu.gpa && ` — GPA: ${edu.gpa}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section data-testid="preview-section-skills" className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Skills
          </h2>
          <p className="text-gray-600">{skills.join("  ·  ")}</p>
        </section>
      )}

      {languages.length > 0 && languages.some((l) => l.name.trim()) && (
        <section data-testid="preview-section-languages">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Languages
          </h2>
          <p className="text-gray-600">
            {languages
              .filter((l) => l.name.trim())
              .map((l) => `${l.name} (${l.proficiency})`)
              .join("  ·  ")}
          </p>
        </section>
      )}
    </div>
  );
}
