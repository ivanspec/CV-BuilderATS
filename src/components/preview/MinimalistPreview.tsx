import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";
import { Mail, Phone, MapPin, MousePointer2 } from "lucide-react";

export function MinimalistPreview({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  return (
    <div
      className="bg-white text-black font-[Helvetica,Arial,sans-serif] p-8 sm:p-12 text-[11px] leading-[1.6] min-h-[297mm] w-full"
      style={{ maxWidth: "210mm" }}
    >
      <header className="text-center mb-10">
        {personalInfo.fullName && (
          <h1 className="text-[22px] font-light uppercase tracking-[0.3em] text-gray-800">
            {personalInfo.fullName}
          </h1>
        )}
        {personalInfo.jobTitle && (
          <p className="text-[11px] text-gray-400 mt-2 uppercase tracking-[0.2em] font-light italic">
            {personalInfo.jobTitle}
          </p>
        )}
        <div className="flex justify-center flex-wrap gap-x-8 gap-y-2 mt-5 text-[9px] text-gray-400 uppercase tracking-widest">
          {personalInfo.phone && (
            <div className="flex items-center gap-1.5 font-light">
              <Phone size={10} className="text-gray-300" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.email && (
            <div className="flex items-center gap-1.5 font-light">
              <Mail size={10} className="text-gray-300" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1.5 font-light">
              <MousePointer2 size={10} className="text-gray-300" />
              <span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1.5 font-light">
              <MapPin size={10} className="text-gray-300" />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {summary && (
        <section className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Profile
          </h2>
          <p className="text-gray-600 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} className="mb-4 last:mb-0">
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
              {exp.achievements.trim() && (
                <ul className="mt-1.5 space-y-0.5 pl-4 list-disc">
                  {exp.achievements
                    .split("\n")
                    .filter((a) => a.trim())
                    .map((achievement, idx) => (
                      <li key={idx} className="text-gray-600 text-[10.5px]">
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
        <section className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3 last:mb-0">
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

      {(skills.visible.hard || skills.visible.soft || skills.visible.tools) && (
        <section className="mb-6">
          <h2 className="text-[11px] uppercase tracking-[0.15em] text-gray-400 mb-3">
            Skills
          </h2>
          <div className="space-y-4">
            {[
              { label: "Hard Skills", items: skills.hard, show: skills.visible.hard },
              { label: "Soft Skills", items: skills.soft, show: skills.visible.soft },
              { label: "Tools", items: skills.tools, show: skills.visible.tools },
            ]
              .filter((cat) => cat.show && cat.items.length > 0)
              .map((cat, i) => (
                <div key={i}>
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest mb-1.5 font-light">
                    {cat.label}
                  </p>
                  <p className="text-gray-600">{cat.items.join("  ·  ")}</p>
                </div>
              ))}
          </div>
        </section>
      )}

      {languages.length > 0 && languages.some((l) => l.name.trim()) && (
        <section>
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
