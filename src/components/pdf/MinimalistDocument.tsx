"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { CVData } from "@/types/cv";
import { formatMonthYear } from "@/lib/date";
import {
  PdfPhoneIcon,
  PdfMailIcon,
  PdfMapPinIcon,
  PdfLinkedInIcon,
} from "./icons";

const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    paddingTop: 44,
    paddingBottom: 44,
    paddingHorizontal: 48,
    color: "#374151",
    lineHeight: 1.55,
  },
  name: {
    fontSize: 18,
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 4,
    color: "#374151",
    marginBottom: 6,
  },
  jobTitle: {
    fontSize: 9,
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 2.5,
    color: "#6B7280",
    marginBottom: 20
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    marginBottom: 24,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  contactText: {
    fontSize: 7.5,
    color: "#9CA3AF",
    letterSpacing: 0.5,
    marginTop: 1, // Vertical alignment fix
  },
  sectionTitle: {
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 2.5,
    color: "#9CA3AF",
    marginBottom: 8,
    marginTop: 14,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 1,
  },
  entryTitle: { fontSize: 11, color: "#374151" },
  entryDate: { fontSize: 8, color: "#9CA3AF" },
  entrySubtitle: { fontSize: 9, color: "#6B7280", marginBottom: 3 },
  bulletRow: { flexDirection: "row", paddingLeft: 12, marginBottom: 2 },
  bullet: { width: 10, fontSize: 9 },
  bulletText: { flex: 1, fontSize: 9.5, color: "#6B7280" },
  paragraph: { fontSize: 10, color: "#6B7280", marginBottom: 2 },
  entryBlock: { marginBottom: 10 },
});

export function MinimalistDocument({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  return (
    <Document
      title={`${personalInfo.fullName || "CV"} Resume`}
      author={personalInfo.fullName}
    >
      <Page size="A4" style={s.page}>
        {personalInfo.fullName && (
          <Text style={s.name}>{personalInfo.fullName}</Text>
        )}
        {personalInfo.jobTitle && (
          <Text style={s.jobTitle}>{personalInfo.jobTitle}</Text>
        )}
        <View style={s.contactRow}>
          {[
            { icon: PdfPhoneIcon, text: personalInfo.phone },
            { icon: PdfMailIcon, text: personalInfo.email },
            { 
              icon: PdfLinkedInIcon, 
              text: personalInfo.linkedin?.replace(/^https?:\/\/(www\.)?/, "") 
            },
            { icon: PdfMapPinIcon, text: personalInfo.location },
          ].map(({ icon: Icon, text }, i) => 
            text ? (
              <View key={i} style={s.contactItem}>
                <Icon size={8} color="#9CA3AF" />
                <Text style={s.contactText}>{text}</Text>
              </View>
            ) : null
          )}
        </View>

        {summary ? (
          <View>
            <Text style={s.sectionTitle}>Profile</Text>
            {summary.split("\n").map((line, i) =>
              line.trim() ? (
                <Text key={i} style={s.paragraph}>
                  {line}
                </Text>
              ) : (
                <View key={i} style={{ height: 8 }} />
              )
            )}
          </View>
        ) : null}

        {experiences.length > 0 && (
          <View>
            <Text style={s.sectionTitle}>Experience</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={s.entryBlock} wrap={false}>
                <View style={s.entryHeader}>
                  <Text style={s.entryTitle}>
                    {exp.jobTitle || "Untitled Position"}
                  </Text>
                  <Text style={s.entryDate}>
                    {formatMonthYear(exp.startDate)}
                    {(exp.startDate || exp.endDate || exp.currentlyWorking) && " — "}
                    {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endDate)}
                  </Text>
                </View>
                {exp.company && (
                  <Text style={s.entrySubtitle}>{exp.company}</Text>
                )}
                {exp.achievements
                  .split("\n")
                  .filter((a) => a.trim())
                  .map((a, i) => (
                    <View key={i} style={s.bulletRow}>
                      <Text style={s.bullet}>•</Text>
                      <Text style={s.bulletText}>{a.trim()}</Text>
                    </View>
                  ))}
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View>
            <Text style={s.sectionTitle}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={s.entryBlock} wrap={false}>
                <View style={s.entryHeader}>
                  <Text style={s.entryTitle}>
                    {edu.degree || "Untitled Degree"}
                  </Text>
                  <Text style={s.entryDate}>
                    {edu.startYear}
                    {(edu.startYear || edu.endYear) && " — "}
                    {edu.endYear}
                  </Text>
                </View>
                <Text style={s.entrySubtitle}>
                  {edu.institution}
                  {edu.gpa ? ` — GPA: ${edu.gpa}` : ""}
                </Text>
              </View>
            ))}
          </View>
        )}

        {(skills.visible.hard || skills.visible.soft || skills.visible.tools) && (
          <View>
            <Text style={s.sectionTitle}>Skills</Text>
            {[
              { label: "Hard Skills", items: skills.hard, show: skills.visible.hard },
              { label: "Soft Skills", items: skills.soft, show: skills.visible.soft },
              { label: "Tools", items: skills.tools, show: skills.visible.tools },
            ]
              .filter((cat) => cat.show && cat.items.length > 0)
              .map((cat, i) => (
                <View key={i} style={{ marginBottom: 6 }}>
                  <Text style={{ fontSize: 8, color: "#9ca3af", textTransform: "uppercase", marginBottom: 2, letterSpacing: 1 }}>
                    {cat.label}
                  </Text>
                  <Text style={s.paragraph}>{cat.items.join("  ·  ")}</Text>
                </View>
              ))}
          </View>
        )}

        {languages.length > 0 && languages.some((l) => l.name.trim()) && (
          <View>
            <Text style={s.sectionTitle}>Languages</Text>
            <Text style={s.paragraph}>
              {languages
                .filter((l) => l.name.trim())
                .map((l) => `${l.name} (${l.proficiency})`)
                .join("  ·  ")}
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
