/**
 * The portfolio's case studies — one source of truth for the case-study
 * navigation. Routes, titles, tags and cover images are the same ones the
 * homepage cards use (HomePage / MobileHome).
 */
import imgPulseCard from "@/imports/Frame13/b408d64d475512d56275485cd8a85bf540ac8e83.png";
import imgAlmaCard from "@/imports/Frame13/fde8b98f3f8528432f9f6c69d09f5bccf388e844.png";
import imgCurioCard from "@/imports/Frame13/c51554de7237f51893371d0ee285af660281af21.png";

export type CaseStudyId = "pulse" | "alma" | "curio";

export const CASE_STUDIES: { id: CaseStudyId; title: string; tags: string[]; cover: string }[] = [
  { id: "pulse", title: "Pulse", tags: ["Dashboard", "B2B"], cover: imgPulseCard },
  { id: "alma", title: "Alma", tags: ["Mobile App", "B2C"], cover: imgAlmaCard },
  { id: "curio", title: "Curio", tags: ["E-Commerce", "B2C"], cover: imgCurioCard },
];
