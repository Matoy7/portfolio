/**
 * Pulse case study — "My Role" section (desktop + mobile).
 *
 * Sits between "01 / About" and "03 / Problem". Built in the case study's
 * artboard units (desktop 1920px, mobile 375px; CaseStudyLayout scales them).
 * Desktop geometry and colours are measured from the approved reference
 * (1671px wide → ×1.149 to the 1920 artboard).
 *
 * Edit the content constants below.
 */

// ───────────────────────── editable content ─────────────────────────
export const MY_ROLE_HEADING: [string, string] = ["End-to-End", "Ownership"];

export const MY_ROLE_INTRO =
  "I led the end-to-end design of Pulse, from research and product thinking to UX and final UI, working closely with development.";

export const MY_ROLE_AREAS: { title: string; text: string }[] = [
  { title: "Research", text: "User needs, market and competitor analysis." },
  { title: "Product & UX", text: "Information architecture, user flows and key journeys." },
  { title: "UI Design", text: "Design system, high-fidelity screens and data visualization." },
  { title: "Prototyping", text: "Interactive flows and key scenarios." },
  { title: "Collaboration", text: "Working with developers and product stakeholders." },
  { title: "Iteration", text: "Design improvements based on feedback." },
];

/** Each value is one or more lines. */
export const MY_ROLE_DETAILS: { label: string; value: string[] }[] = [
  { label: "Role", value: ["Product &", "UX/UI Designer"] },
  { label: "Duration", value: ["8 Weeks"] },
  { label: "Tools", value: ["Claude, Figma", "GPT, Gemini"] },
];

/** Section number — Pulse sections are numbered consecutively; update if the order changes. */
export const MY_ROLE_NUMBER = "02";
// ─────────────────────────────────────────────────────────────────────

// colours sampled from the reference
const NAVY = "#14123c";
const DESC = "#4a4868";
const PURPLE = "#5b0de6";
const LABEL_PURPLE = "#7b5cf6"; // section-number purple used by every Pulse section label
const RULE = "#c3a6f8";
const INFO_BG = "#f8f2fd";
const INFO_SEP = "#dacdf2";
const BLOB_TOP = "#f2e9fd";
const BLOB_BOTTOM = "#e3cdfc";
const FONT = "'Inter', sans-serif";

const num = (i: number) => String(i + 1).padStart(2, "0");

function Label({ desktop }: { desktop: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: desktop ? 11.073 : 8, lineHeight: desktop ? "41.621px" : "20px" }}>
      <span style={{ color: LABEL_PURPLE, fontSize: desktop ? 27.747 : 16, fontWeight: 500, letterSpacing: desktop ? "0.5549px" : "0.7px" }}>{MY_ROLE_NUMBER}</span>
      <span style={{ color: "#b9b4cf", fontSize: desktop ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: desktop ? 28 : 16, letterSpacing: desktop ? "0.5549px" : "1.4px", textTransform: desktop ? "none" : "uppercase" }}>My Role</span>
    </div>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const MY_ROLE_DESKTOP_HEIGHT = 1081; // fixed so the desktop thank-you block offset stays exact

const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", margin: 0, ...s });

export function PulseMyRoleDesktop() {
  const cols = [848, 1382];
  const rows = [173, 455, 742];
  return (
    <section
      data-name="My Role"
      style={{ position: "relative", flexShrink: 0, width: "100%", height: MY_ROLE_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY, overflow: "hidden" }}
    >
      {/* soft lavender shapes, top-right and bottom-left */}
      <div aria-hidden style={abs({ left: 1980 - 534, top: -150 - 324, width: 534 * 2, height: 324 * 2, borderRadius: "50%", background: BLOB_TOP })} />
      <div aria-hidden style={abs({ left: 115 - 414, top: 1436 - 414, width: 414 * 2, height: 414 * 2, borderRadius: "50%", background: BLOB_BOTTOM })} />

      <div style={abs({ left: 123, top: 79 })}>
        <Label desktop />
      </div>

      <h2 style={abs({ left: 120, top: 193, fontSize: 111, lineHeight: "103px", fontWeight: 800, letterSpacing: "-4.4px", color: NAVY })}>
        {MY_ROLE_HEADING[0]}
        <br />
        <span style={{ color: PURPLE }}>{MY_ROLE_HEADING[1]}</span>
      </h2>
      <div style={abs({ left: 124, top: 440, width: 128, height: 9, borderRadius: 9, background: PURPLE })} />
      <p style={abs({ left: 124, top: 488, width: 490, fontSize: 36, lineHeight: "52px", color: NAVY, letterSpacing: "-0.2px" })}>{MY_ROLE_INTRO}</p>

      {/* Role / Duration / Tools */}
      <div style={abs({ left: 86, top: 808, width: 662, height: 160, borderRadius: 46, background: INFO_BG })}>
        {MY_ROLE_DETAILS.map((d, i) => (
          <div key={d.label} style={abs({ left: [37, 289, 468][i], top: 32 })}>
            <p style={{ margin: 0, fontSize: 18, lineHeight: "22px", fontWeight: 800, letterSpacing: "0.3px", textTransform: "uppercase", color: PURPLE }}>{d.label}</p>
            <p style={{ margin: "10px 0 0", fontSize: 25, lineHeight: "35px", fontWeight: 800, letterSpacing: "-0.4px", color: NAVY }}>
              {d.value.map((v, j) => (
                <span key={j} style={{ display: "block", whiteSpace: "nowrap" }}>{v}</span>
              ))}
            </p>
          </div>
        ))}
        {[249, 429].map((x) => (
          <div key={x} aria-hidden style={abs({ left: x, top: 37, width: 2, height: 88, background: INFO_SEP })} />
        ))}
      </div>

      {/* six responsibility areas, 2 columns × 3 rows */}
      {MY_ROLE_AREAS.map((a, i) => {
        const x = cols[i % 2];
        const y = rows[Math.floor(i / 2)];
        return (
          <div key={a.title} style={abs({ left: x, top: y, width: 480 })}>
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <span style={{ fontSize: 40, lineHeight: "32px", fontWeight: 800, color: PURPLE, letterSpacing: "-0.5px" }}>{num(i)}</span>
              <span aria-hidden style={{ width: 322, height: 2, background: RULE, display: "block" }} />
            </div>
            <p style={{ margin: "19px 0 0", fontSize: 60, lineHeight: "64px", fontWeight: 800, letterSpacing: "-2px", color: NAVY }}>{a.title}</p>
            <p style={{ margin: "6px 0 0", width: 470, fontSize: 31, lineHeight: "38px", letterSpacing: "-0.2px", color: DESC }}>{a.text}</p>
          </div>
        );
      })}
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
export function PulseMyRoleMobile() {
  return (
    <section data-name="My Role" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", right: -150, top: -120, width: 300, height: 200, borderRadius: "50%", background: BLOB_TOP }} />
      <div aria-hidden style={{ position: "absolute", left: -120, bottom: -150, width: 220, height: 190, borderRadius: "50%", background: BLOB_BOTTOM }} />

      <div style={{ position: "relative", padding: "40px 24px 56px" }}>
        <Label desktop={false} />
        <h2 style={{ margin: "24px 0 0", fontSize: 40, lineHeight: "42px", fontWeight: 800, letterSpacing: "-1.6px", color: NAVY }}>
          {MY_ROLE_HEADING[0]}
          <br />
          <span style={{ color: PURPLE }}>{MY_ROLE_HEADING[1]}</span>
        </h2>
        <div style={{ width: 48, height: 5, borderRadius: 5, background: PURPLE, marginTop: 18 }} />
        <p style={{ margin: "20px 0 0", fontSize: 17, lineHeight: "26px", color: NAVY }}>{MY_ROLE_INTRO}</p>

        <div style={{ marginTop: 24, padding: "16px 14px", borderRadius: 22, background: INFO_BG, display: "grid", gridTemplateColumns: "1.15fr 0.75fr 1.15fr" }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div key={d.label} style={{ minWidth: 0, padding: i === 0 ? "0 8px 0 0" : "0 0 0 10px", borderLeft: i === 0 ? "none" : `1.5px solid ${INFO_SEP}` }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: "14px", fontWeight: 800, letterSpacing: "0.3px", textTransform: "uppercase", color: PURPLE }}>{d.label}</p>
              <p style={{ margin: "5px 0 0", fontSize: 13, lineHeight: "17px", fontWeight: 800, color: NAVY }}>
                {d.value.map((v, j) => (
                  <span key={j} style={{ display: "block" }}>{v}</span>
                ))}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 34 }}>
          {MY_ROLE_AREAS.map((a, i) => (
            <div key={a.title}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 20, lineHeight: "20px", fontWeight: 800, color: PURPLE }}>{num(i)}</span>
                <span aria-hidden style={{ flex: 1, height: 1.5, background: RULE, display: "block" }} />
              </div>
              <p style={{ margin: "12px 0 0", fontSize: 26, lineHeight: "30px", fontWeight: 800, letterSpacing: "-0.8px", color: NAVY }}>{a.title}</p>
              <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: "21px", color: DESC }}>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
