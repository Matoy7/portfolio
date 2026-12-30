import { PULSE } from "./pulseTokens";

/**
 * The PULSE section eyebrow — "08 / DASHBOARD". One component for every section
 * the case study builds in React, matching the exported sections' labels
 * (number in accent purple, muted slash, uppercase name).
 */
export function PulseLabel({ number, text, desktop, dark = false }: { number: string; text: string; desktop: boolean; dark?: boolean }) {
  const c = PULSE.color;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: desktop ? 11.073 : 8, lineHeight: desktop ? "41.621px" : "20px", fontFamily: PULSE.font }}>
      <span style={{ color: dark ? c.accentOnDark : c.accentSoft, fontSize: desktop ? 27.747 : 16, fontWeight: 500, letterSpacing: desktop ? "0.5549px" : "0.7px" }}>{number}</span>
      <span style={{ color: dark ? c.slashOnDark : c.slash, fontSize: desktop ? 27.747 : 14 }}>/</span>
      <span style={{ color: dark ? c.bodyOnDark : c.ink, fontSize: desktop ? 28 : 16, fontWeight: 400, letterSpacing: desktop ? "1.6px" : "1.4px", textTransform: "uppercase" }}>{text}</span>
    </div>
  );
}

/** Section numbers — consecutive, identical on desktop and mobile (05 is User Interviews). */
export const PULSE_SECTION = {
  about: "01",
  myRole: "02",
  problem: "03",
  competitors: "04",
  persona: "05",
  keyInsights: "06",
  solution: "07",
  dashboard: "08",
  designConcepts: "09",
  retentions: "10",
  revenue: "11",
  features: "12",
  pulsy: "09", // follows "Pulse in Action" (the sections numbered 09–12 above were removed)
} as const;
