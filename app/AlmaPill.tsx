/**
 * Alma section tag — the one pill every Alma section uses (Main problem,
 * My Role, Competitor Research, User Interviews, Insights, Our Solution).
 *
 * Values are Main problem's, exactly as exported from Figma:
 *   desktop  442 × 88, fully rounded, Poppins 700 30px, label centred
 *   mobile   42.144px tall, 26.44px side padding (hugs its label), Poppins 700 16px
 *   colours  #f6967d fill, #4f2115 label (same on light and dark sections)
 *   spacing  the headline sits ALMA_PILL.gapDesktop / gapMobile below the pill
 */
import type { CSSProperties } from "react";
import { CASE_STUDY_THEME } from "./caseStudies";

export const ALMA_PILL = {
  fill: "#f6967d",
  text: CASE_STUDY_THEME.alma.ink, // #4f2115
  font: "'Poppins', sans-serif",
  weight: 700,
  sizeDesktop: 30,
  sizeMobile: 16,
  widthDesktop: 442,
  heightDesktop: 88,
  heightMobile: 42.144,
  padMobile: 26.44,
  /** Pill → headline. */
  gapDesktop: 60,
  gapMobile: 26.443,
} as const;

export function AlmaPill({ label, desktop, style }: { label: string; desktop: boolean; style?: CSSProperties }) {
  const P = ALMA_PILL;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-start",
        flexShrink: 0,
        boxSizing: "border-box",
        background: P.fill,
        borderRadius: 999,
        width: desktop ? P.widthDesktop : undefined,
        height: desktop ? P.heightDesktop : P.heightMobile,
        padding: desktop ? 0 : `0 ${P.padMobile}px`,
        ...style,
      }}
    >
      <span style={{ fontFamily: P.font, fontWeight: P.weight, fontSize: desktop ? P.sizeDesktop : P.sizeMobile, lineHeight: 1, color: P.text, whiteSpace: "nowrap" }}>
        {label}
      </span>
    </span>
  );
}

/**
 * Alma body text — Main problem's supporting paragraph, exactly as exported:
 *   desktop  Poppins 700 22px / 30.236px      mobile  Poppins 400 16px / 18.18px
 *   colour   #4f2115, normal letter spacing, no text transform
 */
export const ALMA_BODY = {
  desktop: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 22, lineHeight: "30.236px", letterSpacing: "normal", color: CASE_STUDY_THEME.alma.ink },
  mobile: { fontFamily: "'Poppins', sans-serif", fontWeight: 400, fontSize: 16, lineHeight: "18.18px", letterSpacing: "normal", color: CASE_STUDY_THEME.alma.ink },
} satisfies Record<"desktop" | "mobile", CSSProperties>;
