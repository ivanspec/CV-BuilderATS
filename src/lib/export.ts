import type { CVData, ExportPayload } from "@/types/cv";

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9 ]/g, "").replace(/\s+/g, "_");
}

export function exportCVToJSON(cvData: CVData): void {
  const payload: ExportPayload = {
    version: "1.0",
    exportedAt: new Date().toISOString(),
    data: cvData,
  };

  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = url;
  const name = cvData.personalInfo.fullName.trim();
  anchor.download = name
    ? `${sanitizeFilename(name)}_CV_data.json`
    : "CV_data.json";
  anchor.click();

  URL.revokeObjectURL(url);
}
