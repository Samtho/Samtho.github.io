/** Las secciones de la pagina, en orden. */
export const SECTIONS = [
  "overview",
  "about",
  "achievements",
  "apps",
  "capabilities",
  "method",
  "mis-skills",
  "timeline",
  "tools",
  "faq",
  "contact",
] as const;
export type SectionId = (typeof SECTIONS)[number];
