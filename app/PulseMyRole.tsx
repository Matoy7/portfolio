import { useState } from "react";
import { RoleCard, GRID_DESKTOP as G, GRID_MOBILE as GM } from "./PulseRoleBento";

const M_SCALE = 327 / GM.width;
const M_HEIGHT = 6 * GM.cellH + 5 * GM.gap;

/**
 * Pulse case study — "My Role" section (desktop + mobile).
 *
 * Sits between "01 / About" and "03 / Problem". Desktop is built on the 1920
 * artboard (CaseStudyLayout scales it), with geometry and colours measured
 * from the approved reference (1774px wide → ×1.082).
 *
 * Six identical cells show only their titles; the description reveals on hover
 * (desktop) or tap (mobile). Edit the content constants below.
 */

// ───────────────────────── editable content ─────────────────────────
export const MY_ROLE_HEADING: [string, string] = ["End-to-End", "Ownership"];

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
const PURPLE = "#5b0de6";
const META_BG = "#f6f0fd";
const META_SEP = "#d2c1f6";
const BLOB = "#f0e6fd";
const FONT = "'Inter', sans-serif";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", margin: 0, ...s });

/** Same label as every other Pulse section ("01 / About", "03 / Problem" …). */
function Label({ desktop }: { desktop: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: desktop ? 11.073 : 8, lineHeight: desktop ? "41.621px" : "20px" }}>
      <span style={{ color: "#7b5cf6", fontSize: desktop ? 27.747 : 16, fontWeight: 500, letterSpacing: desktop ? "0.5549px" : "0.7px" }}>{MY_ROLE_NUMBER}</span>
      <span style={{ color: "#b9b4cf", fontSize: desktop ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: desktop ? 28 : 16, letterSpacing: desktop ? "0.5549px" : "1.4px", textTransform: desktop ? "none" : "uppercase" }}>My Role</span>
    </div>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const MY_ROLE_DESKTOP_HEIGHT = 830; // fixed so the desktop thank-you block offset stays exact

export function PulseMyRoleDesktop() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section
      data-name="My Role"
      style={{ position: "relative", flexShrink: 0, width: "100%", height: MY_ROLE_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY, overflow: "hidden" }}
    >
      <div aria-hidden style={abs({ left: 2000 - 520, top: -180 - 341, width: 1040, height: 682, borderRadius: "50%", background: BLOB })} />
      <div aria-hidden style={abs({ left: 60 - 380, top: 1115 - 380, width: 760, height: 760, borderRadius: "50%", background: BLOB })} />

      <div style={abs({ left: 153.68, top: 112 })}>
        <Label desktop />
      </div>

      <h2 style={abs({ left: 95, top: 253, fontSize: 97, lineHeight: "92px", fontWeight: 800, letterSpacing: "-3.4px", color: NAVY })}>
        {MY_ROLE_HEADING[0]}
        <br />
        <span style={{ color: PURPLE }}>{MY_ROLE_HEADING[1]}</span>
      </h2>
      <div style={abs({ left: 97, top: 474, width: 101, height: 9, borderRadius: 9, background: PURPLE })} />

      {/* Role / Duration / Tools */}
      <div style={abs({ left: 63, top: 564, width: 633, height: 147, borderRadius: 49, background: META_BG })}>
        {MY_ROLE_DETAILS.map((d, i) => (
          <div key={d.label} style={abs({ left: [34, 266, 456][i], top: 26 })}>
            <p style={{ margin: 0, fontSize: 27, lineHeight: "32px", fontWeight: 800, letterSpacing: "-0.3px", color: PURPLE }}>{d.label}</p>
            <p style={{ margin: "6px 0 0", fontSize: 22, lineHeight: "31px", fontWeight: 400, color: NAVY }}>
              {d.value.map((v, j) => (
                <span key={j} style={{ display: "block", whiteSpace: "nowrap" }}>{v}</span>
              ))}
            </p>
          </div>
        ))}
        {[236, 426].map((x) => (
          <div key={x} aria-hidden style={abs({ left: x, top: 29, width: 2, height: 87, background: META_SEP })} />
        ))}
      </div>

      {/* six areas — bento grid */}
      <div onMouseLeave={() => setActive(null)}>
        {MY_ROLE_AREAS.map((a, i) => {
          const x = (i % G.cols) * (G.cellW + G.gap);
          const y = Math.floor(i / G.cols) * (G.cellH + G.gap);
          return (
            <div key={a.title} style={abs({ left: G.left + x, top: G.top + y })}>
              <RoleCard
                index={i}
                title={a.title}
                text={a.text}
                w={G.cellW}
                h={G.cellH}
                pad={G.pad}
                titleSize={G.titleSize}
                descSize={G.descSize}
                indexSize={G.indexSize}
                active={active === i}
                handlers={{
                  onMouseEnter: () => setActive(i),
                  onMouseLeave: () => setActive((cur) => (cur === i ? null : cur)),
                  onClick: () => setActive(i),
                }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
export function PulseMyRoleMobile() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section data-name="My Role" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", right: -150, top: -130, width: 300, height: 210, borderRadius: "50%", background: BLOB }} />
      <div aria-hidden style={{ position: "absolute", left: -130, bottom: -160, width: 240, height: 210, borderRadius: "50%", background: BLOB }} />

      <div style={{ position: "relative", padding: "40px 24px 56px" }}>
        <Label desktop={false} />
        <h2 style={{ margin: "26px 0 0", fontSize: 44, lineHeight: "46px", fontWeight: 800, letterSpacing: "-1.6px", color: NAVY }}>
          {MY_ROLE_HEADING[0]}
          <br />
          <span style={{ color: PURPLE }}>{MY_ROLE_HEADING[1]}</span>
        </h2>
        <div style={{ width: 48, height: 5, borderRadius: 5, background: PURPLE, marginTop: 18 }} />

        <div style={{ marginTop: 24, padding: "15px 14px", borderRadius: 22, background: META_BG, display: "grid", gridTemplateColumns: "1.15fr 0.8fr 1.1fr" }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div key={d.label} style={{ minWidth: 0, padding: i === 0 ? "0 8px 0 0" : "0 0 0 10px", borderLeft: i === 0 ? "none" : `1.5px solid ${META_SEP}` }}>
              <p style={{ margin: 0, fontSize: 14, lineHeight: "18px", fontWeight: 800, color: PURPLE }}>{d.label}</p>
              <p style={{ margin: "4px 0 0", fontSize: 12, lineHeight: "17px", fontWeight: 400, color: NAVY }}>
                {d.value.map((v, j) => (
                  <span key={j} style={{ display: "block" }}>{v}</span>
                ))}
              </p>
            </div>
          ))}
        </div>

        {/* same cells, one column, scaled from design units to the 327px column */}
        <div style={{ position: "relative", width: 327, height: M_HEIGHT * M_SCALE, marginTop: 28 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: GM.width, height: M_HEIGHT, transform: `scale(${M_SCALE})`, transformOrigin: "top left" }}>
            {MY_ROLE_AREAS.map((a, i) => {
              return (
                <div key={a.title} style={{ position: "absolute", left: 0, top: i * (GM.cellH + GM.gap) }}>
                  <RoleCard
                    index={i}
                    title={a.title}
                    text={a.text}
                    w={GM.width}
                    h={GM.cellH}
                    pad={GM.pad}
                    titleSize={GM.titleSize}
                    descSize={GM.descSize}
                    indexSize={GM.indexSize}
                    active={open === i}
                    handlers={{ onClick: () => setOpen((cur) => (cur === i ? null : i)) }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
