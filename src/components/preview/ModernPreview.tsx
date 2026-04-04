import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";
import { Mail, Phone, MapPin, MousePointer2 } from "lucide-react";

export function ModernPreview({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  return (
    <div
      className="bg-white text-black font-[Helvetica,Arial,sans-serif] p-8 sm:p-10 text-[11px] leading-[1.45] min-h-[297mm] w-full"
      style={{ maxWidth: "210mm" }}
    >
      <header className="mb-6 flex justify-between items-start">
        <div>
          {personalInfo.fullName && (
            <h1 className="text-[26px] font-bold text-gray-900 leading-tight">
              {personalInfo.fullName}
            </h1>
          )}
          {personalInfo.jobTitle && (
            <p className="text-[14px] text-gray-700 font-medium mt-1">
              {personalInfo.jobTitle}
            </p>
          )}
          <div className="h-[2px] w-12 bg-blue-600 mt-3" />
        </div>

        <div className="flex flex-col items-end gap-1.5 text-right">
          {personalInfo.phone && (
            <div className="flex items-center gap-2 text-gray-700">
              <span className="text-[10px]">{personalInfo.phone}</span>
              <Phone size={12} className="text-gray-900" />
            </div>
          )}
          {personalInfo.email && (
            <div className="flex items-center gap-2 text-gray-700">
              <span className="text-[10px]">{personalInfo.email}</span>
              <Mail size={12} className="text-gray-900" />
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-2 text-gray-700">
              <span className="text-[10px]">
                {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
              </span>
              <MousePointer2 size={12} className="text-gray-900" />
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2 text-gray-700">
              <span className="text-[10px]">{personalInfo.location}</span>
              <MapPin size={12} className="text-gray-900" />
            </div>
          )}
        </div>
      </header>

      {summary && (
        <section className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Work Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} className="mb-3 last:mb-0">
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
              {exp.achievements.trim() && (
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
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2 last:mb-0">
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

      {(skills.visible.hard || skills.visible.soft || skills.visible.tools) && (
        <section className="mb-4">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-2">
            Skills
          </h2>
          <div className="space-y-3">
            {[
              { label: "Hard Skills", items: skills.hard, show: skills.visible.hard },
              { label: "Soft Skills", items: skills.soft, show: skills.visible.soft },
              { label: "Tools", items: skills.tools, show: skills.visible.tools },
            ]
              .filter((cat) => cat.show && cat.items.length > 0)
              .map((cat, i) => (
                <div key={i}>
                  <p className="text-[9px] font-bold text-gray-400 uppercase mb-1.5 tracking-tight">
                    {cat.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-700 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {languages.length > 0 && languages.some((l) => l.name.trim()) && (
        <section>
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
