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
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 40,
    color: "#1a1a1a",
    lineHeight: 1.45,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  jobTitle: {
    fontSize: 10,
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#666",
    marginBottom: 24,
    marginTop: 12
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  contactText: {
    fontSize: 8,
    color: "#555",
    marginTop: 1, // Align with icon
  },
  headerDivider: {
    borderBottomWidth: 1,
    borderBottomColor: "#222",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    borderBottomWidth: 0.5,
    borderBottomColor: "#888",
    paddingBottom: 3,
    marginBottom: 8,
    marginTop: 10,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 1,
  },
  entryTitle: { fontSize: 11, fontWeight: "bold" },
  entryDate: { fontSize: 9, color: "#555" },
  entrySubtitle: { fontSize: 10, fontStyle: "italic", color: "#444", marginBottom: 3 },
  bulletRow: { flexDirection: "row", paddingLeft: 12, marginBottom: 2 },
  bullet: { width: 10, fontSize: 10 },
  bulletText: { flex: 1, fontSize: 10 },
  paragraph: { fontSize: 10, marginBottom: 2 },
  entryBlock: { marginBottom: 8 },
});

export function ClassicDocument({ data }: { data: CVData }) {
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
                <Icon size={8} color="#666" />
                <Text style={s.contactText}>{text}</Text>
              </View>
            ) : null
          )}
        </View>
        <View style={s.headerDivider} />

        {summary ? (
          <View>
            <Text style={s.sectionTitle}>Professional Summary</Text>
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
            <Text style={s.sectionTitle}>Work Experience</Text>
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
            <View style={{ gap: 4 }}>
              {[
                { label: "Hard Skills", items: skills.hard, show: skills.visible.hard },
                { label: "Soft Skills", items: skills.soft, show: skills.visible.soft },
                { label: "Tools", items: skills.tools, show: skills.visible.tools },
              ]
                .filter((cat) => cat.show && cat.items.length > 0)
                .map((cat, i) => (
                  <View key={i} style={{ flexDirection: "row", gap: 5 }}>
                    <Text style={{ fontSize: 9, fontWeight: "bold", color: "#374151", minWidth: 70 }}>
                      {cat.label}:
                    </Text>
                    <Text style={[s.paragraph, { flex: 1 }]}>
                      {cat.items.join(", ")}
                    </Text>
                  </View>
                ))}
            </View>
          </View>
        )}

        {languages.length > 0 && languages.some((l) => l.name.trim()) && (
          <View>
            <Text style={s.sectionTitle}>Languages</Text>
            <Text style={s.paragraph}>
              {languages
                .filter((l) => l.name.trim())
                .map((l) => `${l.name} (${l.proficiency})`)
                .join(", ")}
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
