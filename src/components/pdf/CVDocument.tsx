"use client";

import type { CVData, TemplateId } from "@/types/cv";
import type { ComponentType } from "react";
import { ClassicDocument } from "./ClassicDocument";
import { ModernDocument } from "./ModernDocument";
import { MinimalistDocument } from "./MinimalistDocument";
import { ExecutiveDocument } from "./ExecutiveDocument";

const DOCUMENT_MAP: Record<TemplateId, ComponentType<{ data: CVData }>> = {
  classic: ClassicDocument,
  modern: ModernDocument,
  minimalist: MinimalistDocument,
  executive: ExecutiveDocument,
};

export function CVDocument({ data }: { data: CVData }) {
  const Doc = DOCUMENT_MAP[data.templateId] ?? ClassicDocument;
  return <Doc data={data} />;
}
