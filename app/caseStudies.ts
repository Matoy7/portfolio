/**
 * The portfolio's case studies — one source of truth for the case-study
 * navigation. Routes, titles, tags and cover images are the same ones the
 * homepage cards use (HomePage / MobileHome).
 */
import imgPulseCard from "@/imports/Frame13/b408d64d475512d56275485cd8a85bf540ac8e83.png";
import imgAlmaCard from "@/imports/Frame13/fde8b98f3f8528432f9f6c69d09f5bccf388e844.png";
import imgCurioCard from "@/imports/Frame13/c51554de7237f51893371d0ee285af660281af21.png";

export type CaseStudyId = "pulse" | "alma" | "curio";

/**
 * Each case study's own colours (taken from its artboards), used by the shared
 * chrome — the Back to Portfolio button and the "More case studies" strip.
 *   ink     button fill / titles        accent  edge ring / hover highlight
 *   surface thumbnail backdrop / chips  muted   eyebrow + metadata text
 *   accentText  hover colour for titles (accent darkened where needed for 4.5:1 on white)
 */
export type CaseStudyTheme = { ink: string; accent: string; accentText: string; ring: string; surface: string; muted: string; line: string };

export const CASE_STUDY_THEME: Record<CaseStudyId, CaseStudyTheme> = {
  // Pulse — navy ink + purple (app/pulseTokens)
  pulse: { ink: "#14123c", accent: "#6220c7", accentText: "#6220c7", ring: "rgba(198,184,255,0.32)", surface: "#f3effd", muted: "#6b6390", line: "#efebfb" },
  // Alma — deep brown ink + terracotta on warm cream
  alma: { ink: "#4f2115", accent: "#cb654a", accentText: "#a24e38", ring: "rgba(251,203,190,0.45)", surface: "#fef0e8", muted: "#8a5a4c", line: "#fbe3d8" },
  // Curio — deep navy ink + muted gold
  curio: { ink: "#12243e", accent: "#c5b266", accentText: "#2d415f", ring: "rgba(197,178,102,0.5)", surface: "#f7f4ef", muted: "#5a6b85", line: "#ece6d8" },
};

export const CASE_STUDIES: { id: CaseStudyId; title: string; tags: string[]; cover: string }[] = [
  { id: "pulse", title: "Pulse", tags: ["Dashboard", "B2B"], cover: imgPulseCard },
  { id: "alma", title: "Alma", tags: ["Mobile App", "B2C"], cover: imgAlmaCard },
  { id: "curio", title: "Curio", tags: ["E-Commerce", "B2C"], cover: imgCurioCard },
];
