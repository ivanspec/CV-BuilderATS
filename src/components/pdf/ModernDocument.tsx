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

const ACCENT = "#2563EB";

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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  headerLeft: {
    flex: 1,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 13,
    color: "#444",
    marginTop: 10
  },
  accentLine: {
    width: 36,
    height: 2,
    backgroundColor: ACCENT,
    marginTop: 8,
  },
  headerRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  contactText: {
    fontSize: 9,
    color: "#444",
    marginTop: 1, // Slight offset to align with icon
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: ACCENT,
    marginBottom: 6,
    marginTop: 10,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 1,
  },
  entryTitle: { fontSize: 11, fontWeight: "bold" },
  entryDate: { fontSize: 9, color: "#666" },
  entrySubtitle: { fontSize: 10, color: "#555", marginBottom: 3 },
  bulletRow: { flexDirection: "row", paddingLeft: 12, marginBottom: 2 },
  bullet: { width: 10, fontSize: 10 },
  bulletText: { flex: 1, fontSize: 10, color: "#444" },
  paragraph: { fontSize: 10, color: "#444", marginBottom: 2 },
  entryBlock: { marginBottom: 7 },
  skillChip: {
    fontSize: 9,
    backgroundColor: "#F3F4F6",
    color: "#444",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 2,
    marginRight: 4,
    marginBottom: 3,
  },
  skillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});

export function ModernDocument({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  return (
    <Document
      title={`${personalInfo.fullName || "CV"} Resume`}
      author={personalInfo.fullName}
    >
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View style={s.headerLeft}>
            {personalInfo.fullName && (
              <Text style={s.name}>{personalInfo.fullName}</Text>
            )}
            {personalInfo.jobTitle && (
              <Text style={s.jobTitle}>{personalInfo.jobTitle}</Text>
            )}
            <View style={s.accentLine} />
          </View>

          <View style={s.headerRight}>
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
                  <Icon size={9} color="#000" />
                  <Text style={s.contactText}>{text}</Text>
                </View>
              ) : null
            )}
          </View>
        </View>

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
            {[
              { label: "Hard Skills", items: skills.hard, show: skills.visible.hard },
              { label: "Soft Skills", items: skills.soft, show: skills.visible.soft },
              { label: "Tools", items: skills.tools, show: skills.visible.tools },
            ]
              .filter((cat) => cat.show && cat.items.length > 0)
              .map((cat, i) => (
                <View key={i} style={{ marginBottom: 6 }}>
                  <Text style={{ fontSize: 7, fontWeight: "bold", color: "#666", textTransform: "uppercase", marginBottom: 2 }}>
                    {cat.label}
                  </Text>
                  <View style={s.skillsRow}>
                    {cat.items.map((skill, idx) => (
                      <Text key={idx} style={s.skillChip}>{skill}</Text>
                    ))}
                  </View>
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
                .join(", ")}
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
