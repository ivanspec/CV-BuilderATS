import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";
import { Mail, Phone, MapPin, MousePointer2 } from "lucide-react";

export function ClassicPreview({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  return (
    <div
      className="bg-white text-black font-[Helvetica,Arial,sans-serif] p-8 sm:p-10 text-[11px] leading-[1.5] min-h-[297mm] w-full"
      style={{ maxWidth: "210mm" }}
    >
      <header className="text-center mb-6 pb-4 border-b border-gray-800">
        {personalInfo.fullName && (
          <h1 className="text-[24px] font-bold tracking-wide uppercase text-gray-900">
            {personalInfo.fullName}
          </h1>
        )}
        {personalInfo.jobTitle && (
          <p className="text-[12px] font-medium uppercase tracking-widest text-gray-600 mt-1">
            {personalInfo.jobTitle}
          </p>
        )}
        <div className="flex justify-center flex-wrap gap-x-5 gap-y-1.5 mt-3 text-[10px] text-gray-700">
          {personalInfo.phone && (
            <div className="flex items-center gap-1.5">
              <Phone size={11} className="text-gray-900" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.email && (
            <div className="flex items-center gap-1.5">
              <Mail size={11} className="text-gray-900" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1.5">
              <MousePointer2 size={11} className="text-gray-900" />
              <span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={11} className="text-gray-900" />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {summary && (
        <section className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-800 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-1 mb-2">
            Work Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} className="mb-3 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-bold text-gray-900">
                  {exp.jobTitle || "Untitled Position"}
                </h3>
                <span className="text-[10px] text-gray-600 shrink-0 ml-4">
                  {formatMonthYear(exp.startDate)}
                  {(exp.startDate || exp.endDate || exp.currentlyWorking) && " — "}
                  {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endDate)}
                </span>
              </div>
              {exp.company && (
                <p className="text-[11px] text-gray-700 italic">{exp.company}</p>
              )}
              {String(exp.achievements || "").trim() && (
                <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                  {exp.achievements
                    .split("\n")
                    .filter((a) => a.trim())
                    .map((achievement, idx) => (
                      <li key={idx} className="text-gray-800">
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
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-1 mb-2">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="text-[12px] font-bold text-gray-900">
                  {edu.degree || "Untitled Degree"}
                </h3>
                <span className="text-[10px] text-gray-600 shrink-0 ml-4">
                  {edu.startYear}
                  {(edu.startYear || edu.endYear) && " — "}
                  {edu.endYear}
                </span>
              </div>
              <p className="text-[11px] text-gray-700 italic">
                {edu.institution}
                {edu.gpa && ` — GPA: ${edu.gpa}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {(skills.visible.hard || skills.visible.soft || skills.visible.tools) && (
        <section className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-1 mb-2">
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
                <div key={i} className="flex gap-2">
                  <span className="font-bold text-gray-700 min-w-20">{cat.label}:</span>
                  <span className="text-gray-800">{cat.items.join(", ")}</span>
                </div>
              ))}
          </div>
        </section>
      )}

      {languages.length > 0 && languages.some((l) => l.name.trim()) && (
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-1 mb-2">
            Languages
          </h2>
          <p className="text-gray-800">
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
