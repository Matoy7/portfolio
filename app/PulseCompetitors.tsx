/**
 * Pulse case study — "Competitor Analysis" section (desktop + mobile).
 *
 * Sits right after "03 / Problem". Built in the case study's artboard units
 * (desktop 1920px, mobile 375px; CaseStudyLayout scales them to the viewport)
 * using the Problem section's tokens: white background, navy #0c0c1a,
 * purple #7b5cf6, Inter.
 *
 * Content is exactly the reference. Edit the constants below.
 */

/** Section number — Pulse sections are numbered consecutively; update if the order changes. */
export const COMPETITORS_NUMBER = "04";

export const COMPETITORS: {
  name: string;
  category: string;
  text: string;
  /** Monogram shown in the icon tile (brand logos are not reproduced). */
  mark: string;
  tile: "purple" | "dark";
}[] = [
  {
    name: "GameAnalytics",
    category: "Gaming Analytics",
    text: "A specialized gaming analytics platform with retention, funnels, engagement, revenue and technical health.",
    mark: "GA",
    tile: "purple",
  },
  {
    name: "Unity Analytics",
    category: "Gaming Analytics",
    text: "Analytics for Unity games with built-in dashboards for game performance, retention and revenue.",
    mark: "U",
    tile: "dark",
  },
  {
    name: "Amplitude",
    category: "Product Analytics",
    text: "A product analytics platform for user behavior, funnels, cohorts and feature adoption.",
    mark: "A",
    tile: "purple",
  },
  {
    name: "Datadog",
    category: "Monitoring & Errors",
    text: "A monitoring platform for tracking errors, grouping issues, and understanding user impact.",
    mark: "DD",
    tile: "purple",
  },
];

const NAVY = "#0c0c1a";
const PURPLE = "#7b5cf6";
const FONT = "'Inter', sans-serif";
const CARD_BORDER = "#e3dafc";
const CARD_BG = "linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)";
const PILL_BG = "#ece6fe";
const PILL_TEXT = "#3b2391";
const DIVIDER = "#ddd3fb";
const TILE = {
  purple: "linear-gradient(145deg, #8b6cf8 0%, #6220c7 100%)",
  dark: "linear-gradient(145deg, #3a3d4a 0%, #22242e 100%)",
};

function Tile({ c, size, radius, font }: { c: (typeof COMPETITORS)[number]; size: number; radius: number; font: number }) {
  return (
    <div
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: TILE[c.tile],
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        color: "#fff",
        fontWeight: 800,
        fontSize: c.mark.length > 1 ? font : font * 1.15,
        letterSpacing: c.mark.length > 1 ? "-0.02em" : 0,
      }}
    >
      {c.mark}
    </div>
  );
}

function Label({ size }: { size: "desktop" | "mobile" }) {
  const d = size === "desktop";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: d ? 11.073 : 8, lineHeight: d ? "41.621px" : "20px" }}>
      <span style={{ color: PURPLE, fontSize: d ? 27.747 : 16, fontWeight: 500, letterSpacing: d ? "0.5549px" : "0.7px" }}>{COMPETITORS_NUMBER}</span>
      <span style={{ color: NAVY, fontSize: d ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: d ? 28 : 16, letterSpacing: d ? "0.5549px" : "1.4px", textTransform: d ? "none" : "uppercase" }}>
        Competitor Analysis
      </span>
    </div>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const COMPETITORS_DESKTOP_HEIGHT = 1310; // = content height; the desktop thank-you block below is offset by this

export function PulseCompetitorsDesktop() {
  return (
    <section
      data-name="Competitor Analysis"
      style={{ position: "relative", flexShrink: 0, width: "100%", height: COMPETITORS_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY }}
    >
      <div style={{ boxSizing: "border-box", padding: "120px 153.677px 136px" }}>
        <Label size="desktop" />
        <h2 style={{ margin: "59px 0 0", fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.97px", color: NAVY }}>Competitor Analysis</h2>
        <div style={{ width: 120, height: 8, borderRadius: 8, background: PURPLE, marginTop: 30, flexShrink: 0 }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, marginTop: 72 }}>
          {COMPETITORS.map((c) => (
            <div
              key={c.name}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 40,
                padding: "48px 52px",
                border: `2px solid ${CARD_BORDER}`,
                borderRadius: 28,
                background: CARD_BG,
              }}
            >
              <Tile c={c} size={120} radius={26} font={50} />
              <div style={{ alignSelf: "stretch", width: 3, borderRadius: 3, background: DIVIDER, flexShrink: 0, margin: "4px 0" }} />
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 38, lineHeight: "46px", fontWeight: 800, letterSpacing: "-0.8px", color: NAVY }}>{c.name}</p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: 14,
                    padding: "6px 22px",
                    borderRadius: 999,
                    background: PILL_BG,
                    color: PILL_TEXT,
                    fontSize: 22,
                    lineHeight: "30px",
                    fontWeight: 600,
                  }}
                >
                  {c.category}
                </span>
                <p style={{ margin: "18px 0 0", fontSize: 26, lineHeight: "38px", color: "#1c1b33" }}>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
export function PulseCompetitorsMobile() {
  return (
    <section data-name="Competitor Analysis" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ padding: "40px 24px 56px" }}>
        <Label size="mobile" />
        <h2 style={{ margin: "24px 0 0", fontSize: 28, lineHeight: "34px", fontWeight: 800, letterSpacing: "-1px", color: NAVY }}>Competitor Analysis</h2>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: PURPLE, marginTop: 14 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
          {COMPETITORS.map((c) => (
            <div
              key={c.name}
              style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "18px 16px", border: `1px solid ${CARD_BORDER}`, borderRadius: 18, background: CARD_BG }}
            >
              <Tile c={c} size={52} radius={13} font={21} />
              <div style={{ alignSelf: "stretch", width: 2, borderRadius: 2, background: DIVIDER, flexShrink: 0, margin: "2px 0" }} />
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 17, lineHeight: "22px", fontWeight: 800, letterSpacing: "-0.3px", color: NAVY }}>{c.name}</p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: 7,
                    padding: "3px 10px",
                    borderRadius: 999,
                    background: PILL_BG,
                    color: PILL_TEXT,
                    fontSize: 12,
                    lineHeight: "16px",
                    fontWeight: 600,
                  }}
                >
                  {c.category}
                </span>
                <p style={{ margin: "9px 0 0", fontSize: 14, lineHeight: "20px", color: "#1c1b33" }}>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
