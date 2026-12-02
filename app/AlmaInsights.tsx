/**
 * Alma case study — Insights ("What I Learned").
 *
 * Sits after User Interviews and before Our Solution on both artboards.
 * Alma's language: the coral uppercase pill (as in User Interviews and
 * Competitor Research), Sura 700 headings, Poppins body, dark brown ink,
 * cream cards like the competitor cards. The three line icons are VectorCraft
 * exports (imports/AlmaInsights/) in Alma's accent coral.
 *
 * The background ends on Our Solution's first colour, rgb(251, 221, 212), so
 * the two sections join without a seam. No divider lines (case-study rule).
 * Content is exactly what Yotam supplied.
 */
import iconScan from "@/imports/AlmaInsights/scan.svg";
import iconContext from "@/imports/AlmaInsights/context.svg";
import iconPersonal from "@/imports/AlmaInsights/personal.svg";
import { CASE_STUDY_THEME } from "./caseStudies";

const INK = CASE_STUDY_THEME.alma.ink; // #4f2115
const PILL = "#f6967d"; // Alma's coral section pill
const TILE = "rgba(246, 150, 125, 0.22)"; // icon tile: the pill coral, softened
const CARD = "#fff8f5"; // same as the competitor cards
const SURA = "'Sura', sans-serif";
const POPPINS = "'Poppins', sans-serif";
const BG = "linear-gradient(180deg, rgb(253, 238, 233) 0%, rgb(251, 221, 212) 100%)";

const INSIGHTS = [
  { icon: iconScan, title: ["Scanning", "Is the Baseline"], body: ["Most apps already offer some", "form of food scanning."] },
  { icon: iconContext, title: ["Context", "Builds Trust"], body: ["Users need a clear explanation", "of the risk, not just a yes or no."] },
  { icon: iconPersonal, title: ["Personalization", "Fits the User"], body: ["Support for individual needs,", "like diabetes or other conditions."] },
];

/** Mobile artboard height of this section (fixed: the mobile artboard's fixed frame heights include it). */
export const ALMA_INSIGHTS_MOBILE_HEIGHT = 908;

function SectionPill({ desktop }: { desktop: boolean }) {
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
      Insights
    </span>
  );
}

function Lines({ lines, style }: { lines: string[]; style: React.CSSProperties }) {
  return (
    <p style={{ margin: 0, ...style }}>
      {lines.map((l) => (
        <span key={l} style={{ display: "block", whiteSpace: "nowrap" }}>{l}</span>
      ))}
    </p>
  );
}

function Card({ item, desktop }: { item: (typeof INSIGHTS)[number]; desktop: boolean }) {
  return (
    <div
      style={{
        background: CARD,
        borderRadius: desktop ? 40 : 22,
        boxShadow: "0 10px 34px rgba(79, 33, 21, 0.05)",
        padding: desktop ? "52px 48px 60px" : "20px 20px 24px",
        minWidth: 0,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: desktop ? 120 : 56,
          height: desktop ? 112 : 52,
          borderRadius: desktop ? 30 : 15,
          background: TILE,
        }}
      >
        <img src={item.icon} alt="" style={{ height: desktop ? 62 : 29, width: "auto", display: "block" }} />
      </span>
      <Lines
        lines={item.title}
        style={{ marginTop: desktop ? 22 : 14, fontFamily: SURA, fontWeight: 700, fontSize: desktop ? 50 : 24, lineHeight: desktop ? "56px" : "28px", color: INK }}
      />
      <Lines
        lines={item.body}
        style={{ marginTop: desktop ? 28 : 12, fontFamily: POPPINS, fontWeight: 400, fontSize: desktop ? 26 : 15, lineHeight: desktop ? "39px" : "22px", color: INK }}
      />
    </div>
  );
}

export function AlmaInsightsDesktop() {
  return (
    <section data-name="Insights" className="relative shrink-0 w-full" style={{ backgroundImage: BG, marginBottom: -1 }}>
      <div style={{ padding: "134px 150px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <SectionPill desktop />
          <h2 style={{ margin: "34px 0 0", fontFamily: SURA, fontWeight: 700, fontSize: 92, lineHeight: "95px", color: INK, whiteSpace: "nowrap" }}>What I Learned</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, margin: "84px -40px 0" }}>
          {INSIGHTS.map((it) => (
            <Card key={it.title.join(" ")} item={it} desktop />
          ))}
        </div>
      </div>
    </section>
  );
}

export function AlmaInsightsMobile() {
  return (
    <section
      data-name="Insights"
      className="relative shrink-0 w-full overflow-hidden"
      style={{ backgroundImage: BG, height: ALMA_INSIGHTS_MOBILE_HEIGHT + 1, marginBottom: -1 }}
    >
      <div style={{ width: 324.755, margin: "0 auto", padding: "52.886px 0 0", display: "flex", flexDirection: "column" }}>
        <SectionPill desktop={false} />
        <h2 style={{ margin: "16px 0 0", fontFamily: SURA, fontWeight: 700, fontSize: 30, lineHeight: "34px", color: INK }}>What I Learned</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
          {INSIGHTS.map((it) => (
            <Card key={it.title.join(" ")} item={it} desktop={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
