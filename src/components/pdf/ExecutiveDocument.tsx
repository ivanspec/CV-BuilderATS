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
    paddingVertical: 15,
    paddingHorizontal: 40,
    marginBottom: 8,
  },
  name: {
    fontSize: 24,
    fontFamily: "Times-Bold",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 11,
    fontFamily: "Times-Roman",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#4B5563",
    marginTop: 12,
    marginBottom: 2,
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    marginTop: 8,
    marginBottom: 6,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  contactText: {
    fontSize: 8.5,
    fontFamily: "Times-Italic",
    color: "#444",
    marginTop: 1, // Offset for Times font alignment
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

  return (
    <Document
      title={`${personalInfo.fullName || "CV"} Resume`}
      author={personalInfo.fullName}
    >
      <Page size="A4" style={s.page}>
        {personalInfo.fullName && (
          <View style={s.nameBand}>
            <Text style={s.name}>{personalInfo.fullName}</Text>
            {personalInfo.jobTitle && (
              <Text style={s.jobTitle}>{personalInfo.jobTitle}</Text>
            )}
          </View>
        )}
        <View style={s.contactRow}>
          {personalInfo.phone && (
            <View style={s.contactItem}>
              <PdfPhoneIcon size={9} color="#444" />
              <Text style={s.contactText}>{personalInfo.phone}</Text>
            </View>
          )}
          {personalInfo.email && (
            <View style={s.contactItem}>
              <PdfMailIcon size={9} color="#444" />
              <Text style={s.contactText}>{personalInfo.email}</Text>
            </View>
          )}
          {personalInfo.linkedin && (
            <View style={s.contactItem}>
              <PdfLinkedInIcon size={9} color="#444" />
              <Text style={s.contactText}>
                {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
              </Text>
            </View>
          )}
          {personalInfo.location && (
            <View style={s.contactItem}>
              <PdfMapPinIcon size={9} color="#444" />
              <Text style={s.contactText}>{personalInfo.location}</Text>
            </View>
          )}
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
