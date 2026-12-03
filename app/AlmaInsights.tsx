/**
 * Alma case study — Insights (tag + three cards; no section headline).
 *
 * Sits after User Interviews and before Our Solution on both artboards.
 * Alma's language: the shared Alma section tag (AlmaPill, Main problem's), Sura 700 headings, Poppins body, dark brown ink,
 * cream cards like the competitor cards. The three line icons are VectorCraft
 * exports (imports/AlmaInsights/) in Alma's accent coral.
 *
 * The light background meets the dark Our Solution section below with a
 * clean edge. No divider lines (case-study rule).
 * Content is exactly what Yotam supplied.
 */
import AlmaCarousel from "./AlmaCarousel";
import iconScan from "@/imports/AlmaInsights/scan.svg";
import iconContext from "@/imports/AlmaInsights/context.svg";
import iconPersonal from "@/imports/AlmaInsights/personal.svg";
import { CASE_STUDY_THEME } from "./caseStudies";
import { AlmaPill, ALMA_PILL, ALMA_BODY } from "./AlmaPill";

const INK = CASE_STUDY_THEME.alma.ink; // #4f2115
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
export const ALMA_INSIGHTS_MOBILE_HEIGHT = 361;


function Lines({ lines, style }: { lines: string[]; style: React.CSSProperties }) {
  return (
    <p style={{ margin: 0, ...style }}>
      {lines.map((l) => (
        <span key={l} style={{ display: "block", whiteSpace: "nowrap" }}>{l}</span>
      ))}
    </p>
  );
}

function Card({ item, desktop, fill }: { item: (typeof INSIGHTS)[number]; desktop: boolean; fill?: boolean }) {
  return (
    <div
      style={{
        flex: fill ? 1 : undefined,
        background: CARD,
        borderRadius: desktop ? 40 : 22,
        boxShadow: "0 10px 34px rgba(79, 33, 21, 0.05)",
        padding: desktop ? "48px 40px 52px" : "20px 20px 24px",
        minWidth: 0,
      }}
    >
      {/* two-line title on the left, its icon tile on the right, centred on it */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: desktop ? 18 : 14 }}>
        <Lines
          lines={item.title}
          style={{ fontFamily: SURA, fontWeight: 700, fontSize: desktop ? 50 : 24, lineHeight: desktop ? "56px" : "28px", color: INK }}
        />
        <span
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            width: desktop ? 84 : 56,
            height: desktop ? 78 : 52,
            borderRadius: desktop ? 22 : 15,
            background: TILE,
          }}
        >
          <img src={item.icon} alt="" style={{ height: desktop ? 44 : 29, width: "auto", display: "block" }} />
        </span>
      </div>
      <Lines
        lines={item.body}
        style={{ marginTop: desktop ? 28 : 14, ...(desktop ? ALMA_BODY.desktop : ALMA_BODY.mobile), fontWeight: 400 }}
      />
    </div>
  );
}

export function AlmaInsightsDesktop() {
  return (
    <section data-name="Insights" className="relative shrink-0 w-full" style={{ backgroundImage: BG, marginBottom: -1 }}>
      <div style={{ padding: "134px 150px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <AlmaPill label="Insights" desktop />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, margin: `${ALMA_PILL.gapDesktop}px -40px 0` }}>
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
        <AlmaPill label="Insights" desktop={false} />
        <AlmaCarousel label="Insights" padY={[8, 30]} style={{ marginTop: ALMA_PILL.gapMobile }}>
          {INSIGHTS.map((it) => (
            <Card key={it.title.join(" ")} item={it} desktop={false} fill />
          ))}
        </AlmaCarousel>
      </div>
    </section>
  );
}
