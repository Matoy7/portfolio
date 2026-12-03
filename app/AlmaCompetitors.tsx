/**
 * Alma case study — Competitor Research.
 *
 * Sits after the Process Flow and before User Interviews on both artboards.
 * Alma's language: the shared Alma section tag (AlmaPill, Main problem's), Sura 700
 * headline, Poppins text, dark brown ink, cream cards on the peach.
 *
 * Logos: the apps' original store icons (imports/AlmaCompetitors/): Oli and
 * Kaora from Google Play (512 px), MomEats and Muka from the App Store
 * (1024 px). All are square, shown at one size with one corner radius.
 *
 * No divider lines (case-study rule). Content is exactly what Yotam supplied.
 */
import Mark from "./Mark";
import AlmaCarousel from "./AlmaCarousel";
import { CASE_STUDY_THEME } from "./caseStudies";
import { AlmaPill, ALMA_PILL, ALMA_BODY } from "./AlmaPill";

const INK = CASE_STUDY_THEME.alma.ink; // #4f2115
const TAG = "rgba(246, 150, 125, 0.36)"; // same soft coral as the My Role stack tags
const CARD = "#fff8f5";
const SURA = "'Sura', sans-serif";
const POPPINS = "'Poppins', sans-serif";
/** Peach at the top, lightening towards User Interviews. */
const BG = "linear-gradient(180deg, rgb(251, 221, 212) 0%, rgb(253, 236, 230) 100%)";

/** Original logo files, keyed by app. Filled in from imports/AlmaCompetitors/ when supplied. */
const LOGOS = import.meta.glob("@/imports/AlmaCompetitors/*.{png,svg,webp,jpg}", { eager: true, import: "default" }) as Record<string, string>;
const logo = (key: string) => Object.entries(LOGOS).find(([p]) => p.split("/").pop()!.split(".")[0].toLowerCase() === `alma-competitor-${key}`)?.[1];

const HEADLINE = ["A Crowded Space", "With a Clear Gap"];
const TITLE_MARK = "#cb654a"; // Alma's title-emphasis coral (as in "menu", "barcode", "Search & fix")

const SUPPORT =
  "I mapped the main apps that help pregnant women check food safety and make informed choices, to understand common patterns, strengths, and opportunities for Alma.";
const APPS = [
  { key: "oli", name: "Oli", desc: "Scan and check food." },
  { key: "momeats", name: "MomEats", desc: "AI menu and planning." },
  { key: "muka", name: "Muka", desc: "Check risks and alternatives." },
  { key: "kaora", name: "Kaora", desc: "Scan, explain, and guide." },
];

/** Mobile artboard height of this section (fixed: the mobile artboard's fixed frame heights include it). */
export const ALMA_COMPETITORS_MOBILE_HEIGHT = 547;


function Logo({ app, size, radius }: { app: (typeof APPS)[number]; size: number; radius: number }) {
  const src = logo(app.key);
  return src ? (
    <img src={src} alt={`${app.name} app icon`} loading="lazy" decoding="async" style={{ width: size, height: size, borderRadius: radius, objectFit: "cover", flexShrink: 0, display: "block" }} />
  ) : (
    <span aria-hidden="true" data-logo-missing={app.key} style={{ width: size, height: size, borderRadius: radius, background: "rgba(246, 150, 125, 0.18)", flexShrink: 0, display: "block" }} />
  );
}

function Card({ app, desktop, fill }: { app: (typeof APPS)[number]; desktop: boolean; fill?: boolean }) {
  return (
    <div
      style={{
        flex: fill ? 1 : undefined,
        background: CARD,
        borderRadius: desktop ? 36 : 22,
        boxShadow: "0 10px 34px rgba(79, 33, 21, 0.05)",
        padding: desktop ? "40px 32px 44px" : "18px 18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: desktop ? 34 : 14,
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: desktop ? 24 : 14 }}>
        <Logo app={app} size={desktop ? 112 : 60} radius={desktop ? 26 : 15} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: desktop ? 12 : 6, minWidth: 0 }}>
          <span style={{ fontFamily: SURA, fontWeight: 700, fontSize: desktop ? 44 : 24, lineHeight: 1.05, color: INK, whiteSpace: "nowrap" }}>{app.name}</span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: TAG,
              color: INK,
              borderRadius: 999,
              height: desktop ? 40 : 26,
              padding: desktop ? "0 18px" : "0 11px",
              fontFamily: POPPINS,
              fontWeight: 500,
              fontSize: desktop ? 18 : 12,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            Direct Competitor
          </span>
        </div>
      </div>
      <p style={{ margin: 0, fontFamily: POPPINS, fontWeight: 600, fontSize: desktop ? 22 : 16, lineHeight: desktop ? "30px" : "22px", color: INK, whiteSpace: "nowrap" }}>{app.desc}</p>
    </div>
  );
}

export function AlmaCompetitorsDesktop() {
  return (
    <section data-name="Competitor Research" className="relative shrink-0 w-full" style={{ backgroundImage: BG, marginBottom: -1 }}>
      <div style={{ padding: "134px 150px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <AlmaPill label="Competitor Research" desktop />
          <h2 style={{ margin: `${ALMA_PILL.gapDesktop}px 0 0`, fontFamily: SURA, fontWeight: 700, fontSize: 92, lineHeight: "95px", color: INK }}>
            {HEADLINE.map((l) => (
              <span key={l} style={{ display: "block", whiteSpace: "nowrap" }}><Mark text={l} word="Crowded" color={TITLE_MARK} /></span>
            ))}
          </h2>
          <p style={{ margin: "40px 0 0", maxWidth: 830, ...ALMA_BODY.desktop }}>{SUPPORT}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28, margin: "84px -40px 0" }}>
          {APPS.map((a) => (
            <Card key={a.key} app={a} desktop />
          ))}
        </div>
      </div>
    </section>
  );
}

export function AlmaCompetitorsMobile() {
  return (
    <section
      data-name="Competitor Research"
      className="relative shrink-0 w-full overflow-hidden"
      style={{ backgroundImage: BG, height: ALMA_COMPETITORS_MOBILE_HEIGHT + 1, marginBottom: -1 }}
    >
      <div style={{ width: 324.755, margin: "0 auto", padding: "52.886px 0 0", display: "flex", flexDirection: "column" }}>
        <AlmaPill label="Competitor Research" desktop={false} />
        <h2 style={{ margin: `${ALMA_PILL.gapMobile}px 0 0`, fontFamily: SURA, fontWeight: 700, fontSize: 30, lineHeight: "34px", color: INK }}>
          {HEADLINE.map((l) => (
            <span key={l} style={{ display: "block" }}><Mark text={l} word="Crowded" color={TITLE_MARK} /></span>
          ))}
        </h2>
        <p style={{ margin: "16px 0 0", ...ALMA_BODY.mobile }}>{SUPPORT}</p>
        <AlmaCarousel label="Competitors" padY={[8, 30]} style={{ marginTop: 28 }}>
          {APPS.map((a) => (
            <Card key={a.key} app={a} desktop={false} fill />
          ))}
        </AlmaCarousel>
      </div>
    </section>
  );
}
