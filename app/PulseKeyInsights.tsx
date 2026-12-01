/**
 * Pulse case study — "Key Insights" section (desktop + mobile).
 * Sits right before the Solution section. Same tokens as My Role /
 * Competitor Analysis (white, deep navy, Pulse purple, Inter).
 * Content is exactly the reference; edit the constants below.
 */

/** Section number — consecutive with the other Pulse sections (desktop / mobile differ by the mobile-only Persona label). */
export const KEY_INSIGHTS_NUMBER_DESKTOP = "05";
export const KEY_INSIGHTS_NUMBER_MOBILE = "06";

export const KEY_INSIGHTS: { title: string; text: string }[] = [
  { title: "Clarity", text: "Give a quick, focused view of game performance before diving into details." },
  { title: "Context", text: "Make data meaningful with trends, time range and relevant comparisons." },
  { title: "Journey", text: "Reveal what players do, where they drop off and how they progress." },
  { title: "Prioritization", text: "Focus on the issues that have the biggest impact on players." },
];

const NAVY = "#13103a";
const PURPLE = "#6220c7";
const LABEL_PURPLE = "#7b5cf6";
const TILE_BG = "#f3effe";
const BORDER = "#e4dafb";
const DIVIDER = "#ddd3fb";
const FONT = "'Inter', sans-serif";

function Label({ desktop }: { desktop: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: desktop ? 11.073 : 8, lineHeight: desktop ? "41.621px" : "20px" }}>
      <span style={{ color: LABEL_PURPLE, fontSize: desktop ? 27.747 : 16, fontWeight: 500, letterSpacing: desktop ? "0.5549px" : "0.7px" }}>
        {desktop ? KEY_INSIGHTS_NUMBER_DESKTOP : KEY_INSIGHTS_NUMBER_MOBILE}
      </span>
      <span style={{ color: "#b9b4cf", fontSize: desktop ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: desktop ? 28 : 16, letterSpacing: desktop ? "0.5549px" : "1.4px", textTransform: desktop ? "none" : "uppercase" }}>Key Insights</span>
    </div>
  );
}

export const KEY_INSIGHTS_DESKTOP_HEIGHT = 1160; // fixed so the desktop thank-you block offset stays exact

export function PulseKeyInsightsDesktop() {
  return (
    <section data-name="Key Insights" style={{ position: "relative", flexShrink: 0, width: "100%", height: KEY_INSIGHTS_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ boxSizing: "border-box", padding: "112px 153.68px 0" }}>
        <Label desktop />
        <h2 style={{ margin: "56px 0 0", fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.4326px", color: NAVY }}>Key Insights</h2>
        <div style={{ width: 120, height: 7, borderRadius: 7, background: PURPLE, marginTop: 34 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 70 }}>
          {KEY_INSIGHTS.map((k, i) => (
            <div key={k.title} style={{ display: "flex", alignItems: "center", padding: "22px 36px", border: `2px solid ${BORDER}`, borderRadius: 28, background: "linear-gradient(180deg,#fff 0%,#fbf9ff 100%)" }}>
              <div style={{ width: 96, height: 88, borderRadius: 18, background: TILE_BG, display: "grid", placeItems: "center", flexShrink: 0, color: PURPLE, fontSize: 44, fontWeight: 700 }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div style={{ width: 3, height: 62, borderRadius: 3, background: DIVIDER, margin: "0 44px 0 40px", flexShrink: 0 }} />
              <p style={{ margin: 0, width: 390, flexShrink: 0, fontSize: 52, lineHeight: "62px", fontWeight: 800, letterSpacing: "-1.6px", color: NAVY }}>{k.title}</p>
              <p style={{ margin: 0, fontSize: 26, lineHeight: "38px", color: NAVY }}>{k.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PulseKeyInsightsMobile() {
  return (
    <section data-name="Key Insights" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ padding: "40px 24px 56px" }}>
        <Label desktop={false} />
        <h2 style={{ margin: "24px 0 0", fontSize: 32, lineHeight: "38px", fontWeight: 800, letterSpacing: "-1px", color: NAVY }}>Key Insights</h2>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: PURPLE, marginTop: 14 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
          {KEY_INSIGHTS.map((k, i) => (
            <div key={k.title} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "16px", border: `1.5px solid ${BORDER}`, borderRadius: 18, background: "linear-gradient(180deg,#fff 0%,#fbf9ff 100%)" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: TILE_BG, display: "grid", placeItems: "center", flexShrink: 0, color: PURPLE, fontSize: 18, fontWeight: 700 }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: "2px 0 0", fontSize: 19, lineHeight: "24px", fontWeight: 800, letterSpacing: "-0.4px", color: NAVY }}>{k.title}</p>
                <p style={{ margin: "5px 0 0", fontSize: 14, lineHeight: "20px", color: "#4a4766" }}>{k.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
