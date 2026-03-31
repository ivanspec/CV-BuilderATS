import type { TemplateId } from "@/types/cv";

export interface TemplateInfo {
  id: TemplateId;
  name: string;
  description: string;
}

export const TEMPLATES: TemplateInfo[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional layout with centered header and clean dividers",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Contemporary style with accent color and tight spacing",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Ultra-clean design with generous whitespace",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Bold serif typography for senior professionals",
  },
];
