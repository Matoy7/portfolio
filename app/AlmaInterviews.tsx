/**
 * Alma case study — User Interviews.
 *
 * Replaces the two old persona blocks (Ayala, Shir) on both artboards with one
 * editorial composition on Alma's original restaurant photograph
 * (c427900d…png, placed exactly as the old "persona 1" block placed it).
 * Text sits on the photo; a warm dark overlay deepens towards the text side
 * only, with a soft transition (no panels, no dividers, no boxes).
 *
 * Desktop: woman on the left, text column on the right.
 * Mobile: the photo (same crop as the old mobile persona) at the top, fading
 *         into the photo's own dark brown, with the text below it.
 *
 * Content is exactly what Yotam supplied (the interview quote was removed at
 * his request).
 */
import imgPhoto from "@/imports/CaseStudyDesktop-1/c427900d4e4e0c1b60ff85f655b76b66b2ef3dd2.png";
import { CASE_STUDY_THEME } from "./caseStudies";

const INK = CASE_STUDY_THEME.alma.ink; // #4f2115, pill text
const PILL = "#f6967d"; // Alma's section pill
const HEAD = "#fde5de"; // Alma's cream on photos
const BODY = "#f6ebe5";
const DARK = "24, 11, 6"; // warm near-black taken from the photo's shadows
const SURA = "'Sura', sans-serif";
const POPPINS = "'Poppins', sans-serif";

const HEADLINE = ["24 Interviews.", "Real Insights."];
const SUPPORT =
  "I interviewed 24 pregnant women to understand how they navigate food safety during pregnancy, where conflicting information creates uncertainty, and what they need to make confident decisions.";

/** Mobile artboard height of this section (fixed: the mobile artboard's fixed frame heights are adjusted by it). */
export const ALMA_INTERVIEWS_MOBILE_HEIGHT = 610;
/** Heights of the two old mobile persona blocks this section replaces (Frame21 + Frame22). */
export const ALMA_OLD_PERSONAS_MOBILE_HEIGHT = 590.833 + 543.738;

function Pill({ desktop }: { desktop: boolean }) {
  return (
    <span
      style={{
        alignSelf: "flex-start",
        display: "inline-flex",
        alignItems: "center",
        background: PILL,
        color: INK,
        borderRadius: 999,
        height: desktop ? 58 : 34,
        padding: desktop ? "0 36px" : "0 18px",
        fontFamily: POPPINS,
        fontWeight: 700,
        fontSize: desktop ? 23 : 13,
        letterSpacing: desktop ? "0.6px" : "0.4px",
        lineHeight: 1,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      User Interviews
    </span>
  );
}

export function AlmaInterviewsDesktop() {
  return (
    <section data-name="User Interviews" className="relative shrink-0 w-full overflow-clip" style={{ height: 900, marginBottom: -1 }}>
      {/* Original photograph, placed exactly as the old persona 1 block placed it */}
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <img alt="" className="absolute h-full left-[0.01%] max-w-none top-[-0.02%] w-[130.61%]" src={imgPhoto} />
      </div>
      {/* Warm overlay: light over the woman, deepening behind the text */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(${DARK},0.08) 0%, rgba(${DARK},0.10) 36%, rgba(${DARK},0.42) 49%, rgba(${DARK},0.66) 60%, rgba(${DARK},0.74) 74%, rgba(${DARK},0.76) 100%)`,
        }}
      />
      <div style={{ position: "absolute", left: 1089, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Pill desktop />
        <h2 style={{ margin: "34px 0 0", fontFamily: SURA, fontWeight: 700, fontSize: 104, lineHeight: "100px", letterSpacing: "-0.5px", color: HEAD }}>
          {HEADLINE.map((l) => (
            <span key={l} style={{ display: "block", whiteSpace: "nowrap" }}>{l}</span>
          ))}
        </h2>
        <p style={{ margin: "40px 0 0", fontFamily: POPPINS, fontWeight: 500, fontSize: 27, lineHeight: "37.5px", color: BODY, maxWidth: 740 }}>{SUPPORT}</p>
      </div>
    </section>
  );
}

/** Height of the photo area on mobile (the old mobile persona crop, scaled up slightly). */
const M_PHOTO_H = 370;

export function AlmaInterviewsMobile() {
  return (
    <section
      data-name="User Interviews"
      className="relative shrink-0 w-full overflow-hidden"
      style={{ height: ALMA_INTERVIEWS_MOBILE_HEIGHT + 1, marginBottom: -1, background: `rgb(${DARK})` }}
    >
      <div aria-hidden className="absolute left-0 top-0 w-full pointer-events-none overflow-hidden" style={{ height: M_PHOTO_H }}>
        {/* the old mobile persona crop (968 × 354.7, left-anchored), scaled to this box's height */}
        <img alt="" className="absolute max-w-none" style={{ left: "0.11%", top: 0, width: 968 * (M_PHOTO_H / 354.7), height: M_PHOTO_H }} src={imgPhoto} />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `linear-gradient(180deg, rgba(${DARK},0.05) 0%, rgba(${DARK},0.12) 45%, rgba(${DARK},0.7) 78%, rgb(${DARK}) 100%)` }}
        />
      </div>
      <div style={{ position: "relative", width: 324.755, margin: "0 auto", paddingTop: M_PHOTO_H - 64, display: "flex", flexDirection: "column" }}>
        <Pill desktop={false} />
        <h2 style={{ margin: "16px 0 0", fontFamily: SURA, fontWeight: 700, fontSize: 34, lineHeight: "36px", color: HEAD }}>
          {HEADLINE.map((l) => (
            <span key={l} style={{ display: "block" }}>{l}</span>
          ))}
        </h2>
        <p style={{ margin: "16px 0 0", fontFamily: POPPINS, fontWeight: 500, fontSize: 15, lineHeight: "22px", color: BODY }}>{SUPPORT}</p>
      </div>
    </section>
  );
}
