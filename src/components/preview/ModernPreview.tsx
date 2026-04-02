import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";

export function ModernPreview({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  const contactParts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
  ].filter(Boolean);

  return (
    <div
      data-testid="cv-preview-modern"
      className="bg-white text-black font-[Helvetica,Arial,sans-serif] p-8 sm:p-10 text-[11px] leading-[1.45] min-h-[297mm] w-full"
      style={{ maxWidth: "210mm" }}
    >
      <header data-testid="preview-header" className="mb-5">
        {personalInfo.fullName && (
          <h1 data-testid="preview-name" className="text-[24px] font-bold text-gray-900 leading-tight">
            {personalInfo.fullName}
          </h1>
        )}
        <div className="h-[2px] w-16 bg-blue-600 mt-2 mb-2" />
        {contactParts.length > 0 && (
          <p data-testid="preview-contact" className="text-[10px] text-gray-500">
            {contactParts.join("  |  ")}
          </p>
        )}
      </header>

      {summary && (
        <section data-testid="preview-section-summary" className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Professional Summary
          </h2>
          <p data-testid="preview-summary-text" className="text-gray-700 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section data-testid="preview-section-experience" className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Work Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} data-testid={`preview-experience-${exp.id}`} className="mb-3 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-bold text-gray-900">
                  {exp.jobTitle || "Untitled Position"}
                </h3>
                <span className="text-[10px] text-gray-500 shrink-0 ml-4">
                  {formatMonthYear(exp.startDate)}
                  {(exp.startDate || exp.endDate || exp.currentlyWorking) && " — "}
                  {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endDate)}
                </span>
              </div>
              {exp.company && (
                <p className="text-[11px] text-gray-600 font-medium">{exp.company}</p>
              )}
              {exp.achievements.some((a) => a.trim()) && (
                <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                  {exp.achievements
                    .filter((a) => a.trim())
                    .map((achievement, idx) => (
                      <li key={idx} className="text-gray-700">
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
        <section data-testid="preview-section-education" className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} data-testid={`preview-education-${edu.id}`} className="mb-2 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-bold text-gray-900">
                  {edu.degree || "Untitled Degree"}
                </h3>
                <span className="text-[10px] text-gray-500 shrink-0 ml-4">
                  {edu.startYear}
                  {(edu.startYear || edu.endYear) && " — "}
                  {edu.endYear}
                </span>
              </div>
              <p className="text-[11px] text-gray-600 font-medium">
                {edu.institution}
                {edu.gpa && ` — GPA: ${edu.gpa}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section data-testid="preview-section-skills" className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-700 rounded"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {languages.length > 0 && languages.some((l) => l.name.trim()) && (
        <section data-testid="preview-section-languages">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Languages
          </h2>
          <p className="text-gray-700">
            {languages
              .filter((l) => l.name.trim())
              .map((l) => `${l.name} (${l.proficiency})`)
              .join(", ")}
          </p>
        </section>
      )}
    </div>
  );
}
