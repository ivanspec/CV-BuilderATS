import type { CVData, ExportPayload } from "@/types/cv";
import { normalizeCVData } from "@/lib/storage";

type ImportResult =
  | { success: true; data: CVData }
  | { success: false; error: string };

export function parseAndValidateCVJSON(fileContent: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(fileContent);
  } catch {
    return { success: false, error: "Invalid JSON file. The file could not be parsed." };
  }

  if (typeof parsed !== "object" || parsed === null) {
    return { success: false, error: "Invalid file format. Expected a JSON object." };
  }

  const payload = parsed as Partial<ExportPayload>;

  if (!payload.version || typeof payload.version !== "string") {
    return {
      success: false,
      error: "Missing or invalid version field. This doesn't look like a CV Builder export.",
    };
  }

  if (!payload.data || typeof payload.data !== "object") {
    return {
      success: false,
      error: "Missing CV data. The file structure is invalid.",
    };
  }

  const rawData = payload.data as Partial<CVData>;

  if (!rawData.personalInfo || typeof rawData.personalInfo !== "object") {
    return {
      success: false,
      error: "Missing personal info section. The CV data is incomplete.",
    };
  }

  const normalized = normalizeCVData(rawData);
  return { success: true, data: normalized };
}
