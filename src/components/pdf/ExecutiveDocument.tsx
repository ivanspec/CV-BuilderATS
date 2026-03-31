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

const s = StyleSheet.create({
  page: {
    fontFamily: "Times-Roman",
    fontSize: 10,
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 40,
    color: "#1a1a1a",
    lineHeight: 1.4,
  },
  nameBand: {
    backgroundColor: "#F9FAFB",
    marginHorizontal: -40,
    paddingVertical: 10,
    paddingHorizontal: 40,
    marginBottom: 6,
  },
  name: {
    fontSize: 24,
    fontFamily: "Times-Bold",
    textAlign: "center",
    letterSpacing: 1,
  },
  contactRow: {
    fontSize: 9,
    textAlign: "center",
    color: "#555",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: "Times-Bold",
    textTransform: "uppercase",
    borderBottomWidth: 2,
    borderBottomColor: "#1F2937",
    paddingBottom: 2,
    marginBottom: 8,
    marginTop: 10,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 1,
  },
  entryTitle: { fontSize: 11, fontFamily: "Times-Bold" },
  entryDate: { fontSize: 9, fontFamily: "Times-Bold", color: "#444" },
  entrySubtitle: { fontSize: 10, fontFamily: "Times-Italic", color: "#555", marginBottom: 3 },
  bulletRow: { flexDirection: "row", paddingLeft: 12, marginBottom: 2 },
  bullet: { width: 10, fontSize: 10 },
  bulletText: { flex: 1, fontSize: 10, color: "#444" },
  paragraph: { fontSize: 10, color: "#444", marginBottom: 2 },
  entryBlock: { marginBottom: 8 },
});

export function ExecutiveDocument({ data }: { data: CVData }) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;

  const contactParts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
  ].filter(Boolean);

  return (
    <Document
      title={`${personalInfo.fullName || "CV"} Resume`}
      author={personalInfo.fullName}
    >
      <Page size="A4" style={s.page}>
        {personalInfo.fullName && (
          <View style={s.nameBand}>
            <Text style={s.name}>{personalInfo.fullName}</Text>
          </View>
        )}
        {contactParts.length > 0 && (
          <Text style={s.contactRow}>{contactParts.join("  |  ")}</Text>
        )}

        {summary ? (
          <View>
            <Text style={s.sectionTitle}>Professional Summary</Text>
            <Text style={s.paragraph}>{summary}</Text>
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
                  .filter((a) => a.trim())
                  .map((a, i) => (
                    <View key={i} style={s.bulletRow}>
                      <Text style={s.bullet}>•</Text>
                      <Text style={s.bulletText}>{a}</Text>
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

        {skills.length > 0 && (
          <View>
            <Text style={s.sectionTitle}>Skills</Text>
            <Text style={s.paragraph}>{skills.join(", ")}</Text>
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
