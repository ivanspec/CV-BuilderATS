import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";
import { Mail, Phone, MapPin, MousePointer2 } from "lucide-react";

export function ExecutivePreview({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  return (
    <div
      className="bg-white text-black font-[Georgia,serif] p-8 sm:p-10 text-[11px] leading-[1.4] min-h-[297mm] w-full"
      style={{ maxWidth: "210mm" }}
    >
      <header className="text-center mb-6 pb-2">
        {personalInfo.fullName && (
          <div className="bg-gray-50 py-4 px-6 -mx-8 sm:-mx-10 border-b border-gray-200">
            <h1 className="text-[28px] font-bold text-gray-900 tracking-wide">
              {personalInfo.fullName}
            </h1>
            {personalInfo.jobTitle && (
              <p className="text-[14px] font-medium text-gray-500 mt-1 uppercase tracking-[0.2em]">
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
        )}
        <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mt-4 text-[10px] text-gray-600 italic">
          {personalInfo.phone && (
            <div className="flex items-center gap-1.5">
              <Phone size={12} className="text-gray-400" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.email && (
            <div className="flex items-center gap-1.5">
              <Mail size={12} className="text-gray-400" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1.5">
              <MousePointer2 size={12} className="text-gray-400" />
              <span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="text-gray-400" />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {summary && (
        <section className="mb-4">
          <h2 className="text-[14px] font-bold uppercase text-gray-900 border-b-2 border-gray-800 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[14px] font-bold uppercase text-gray-900 border-b-2 border-gray-800 pb-1 mb-2">
            Work Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} className="mb-3 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-bold text-gray-900">
                  {exp.jobTitle || "Untitled Position"}
                </h3>
                <span className="text-[10px] font-semibold text-gray-700 shrink-0 ml-4">
                  {formatMonthYear(exp.startDate)}
                  {(exp.startDate || exp.endDate || exp.currentlyWorking) && " — "}
                  {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endDate)}
                </span>
              </div>
              {exp.company && (
                <p className="text-[11px] text-gray-600 italic">{exp.company}</p>
              )}
              {String(exp.achievements || "").trim() && (
                <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                  {exp.achievements
                    .split("\n")
                    .filter((a) => a.trim())
                    .map((achievement, idx) => (
                      <li key={idx} className="text-gray-700">
                        {achievement.trim()}
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[14px] font-bold uppercase text-gray-900 border-b-2 border-gray-800 pb-1 mb-2">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-bold text-gray-900">
                  {edu.degree || "Untitled Degree"}
                </h3>
                <span className="text-[10px] font-semibold text-gray-700 shrink-0 ml-4">
                  {edu.startYear}
                  {(edu.startYear || edu.endYear) && " — "}
                  {edu.endYear}
                </span>
              </div>
              <p className="text-[11px] text-gray-600 italic">
                {edu.institution}
                {edu.gpa && ` — GPA: ${edu.gpa}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {(skills.visible.hard || skills.visible.soft || skills.visible.tools) && (
        <section className="mb-4">
          <h2 className="text-[14px] font-bold uppercase text-gray-900 border-b-2 border-gray-800 pb-1 mb-2">
            Skills
          </h2>
          <div className="space-y-2">
            {[
              { label: "Hard Skills", items: skills.hard, show: skills.visible.hard },
              { label: "Soft Skills", items: skills.soft, show: skills.visible.soft },
              { label: "Tools", items: skills.tools, show: skills.visible.tools },
            ]
              .filter((cat) => cat.show && cat.items.length > 0)
              .map((cat, i) => (
                <div key={i}>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                    {cat.label}
                  </p>
                  <p className="text-gray-700 leading-snug">
                    {cat.items.join(", ")}
                  </p>
                </div>
              ))}
          </div>
        </section>
      )}

      {languages.length > 0 && languages.some((l) => l.name.trim()) && (
        <section>
          <h2 className="text-[14px] font-bold uppercase text-gray-900 border-b-2 border-gray-800 pb-1 mb-2">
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
