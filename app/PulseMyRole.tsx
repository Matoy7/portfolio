import { useState } from "react";

/**
 * Pulse case study — "My Role" section (desktop + mobile).
 *
 * Sits between "01 / About" and "03 / Problem". Desktop is built on the 1920
 * artboard (CaseStudyLayout scales it), with geometry and colours measured
 * from the approved reference (1774px wide → ×1.082).
 *
 * Six areas show only their titles; the description reveals on hover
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
const DESC = "#4b4870";
const PURPLE = "#5b0de6";
const CARD_BORDER = "#ebe0fc";
const HOVER_BG = "#f5effd";
const META_BG = "#f6f0fd";
const META_SEP = "#d2c1f6";
const BLOB = "#f0e6fd";
const FONT = "'Inter', sans-serif";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", margin: 0, ...s });

function Crumb({ size }: { size: number }) {
  return (
    <p style={{ margin: 0, fontSize: size, lineHeight: 1.2, color: NAVY, whiteSpace: "nowrap" }}>
      <span style={{ color: PURPLE, fontWeight: 500 }}>{MY_ROLE_NUMBER}</span> / My Role
    </p>
  );
}

/** One area: title only by default; description slides in when active. */
function Area({
  a,
  active,
  d,
  onEnter,
  onLeave,
  onTap,
}: {
  a: (typeof MY_ROLE_AREAS)[number];
  active: boolean;
  d: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  onTap: () => void;
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onTap}
      style={{
        boxSizing: "border-box",
        minHeight: d ? 135 : 64,
        padding: d ? "0 48px" : "0 18px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        border: `${d ? 2 : 1.5}px solid ${CARD_BORDER}`,
        borderRadius: d ? 30 : 18,
        background: active ? HOVER_BG : "#fff",
        boxShadow: active ? `0 ${d ? 10 : 6}px ${d ? 30 : 18}px rgba(123, 92, 246, 0.14)` : "none",
        transition: `background-color 300ms ${EASE}, box-shadow 300ms ${EASE}`,
        cursor: "default",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <p style={{ margin: 0, paddingTop: active ? (d ? 22 : 14) : 0, fontSize: d ? 49 : 22, lineHeight: d ? "58px" : "28px", fontWeight: 400, letterSpacing: d ? "-0.6px" : "-0.2px", color: NAVY, transition: `padding-top 350ms ${EASE}` }}>
        {a.title}
      </p>
      <div
        style={{
          maxHeight: active ? (d ? 110 : 70) : 0,
          opacity: active ? 1 : 0,
          transform: active ? "translateY(0)" : "translateY(6px)",
          overflow: "hidden",
          transition: `max-height 350ms ${EASE}, opacity 300ms ${EASE} ${active ? "60ms" : "0ms"}, transform 350ms ${EASE}`,
        }}
      >
        <p style={{ margin: d ? "6px 0 24px" : "4px 0 14px", fontSize: d ? 29 : 15, lineHeight: d ? "40px" : "21px", color: DESC }}>{a.text}</p>
      </div>
    </div>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const MY_ROLE_DESKTOP_HEIGHT = 960; // fixed so the desktop thank-you block offset stays exact

export function PulseMyRoleDesktop() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section
      data-name="My Role"
      style={{ position: "relative", flexShrink: 0, width: "100%", height: MY_ROLE_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY, overflow: "hidden" }}
    >
      <div aria-hidden style={abs({ left: 2000 - 520, top: -180 - 341, width: 1040, height: 682, borderRadius: "50%", background: BLOB })} />
      <div aria-hidden style={abs({ left: 60 - 380, top: 1245 - 380, width: 760, height: 760, borderRadius: "50%", background: BLOB })} />

      <div style={abs({ left: 262, top: 52 })}>
        <Crumb size={31} />
      </div>

      <h2 style={abs({ left: 95, top: 253, fontSize: 97, lineHeight: "89px", fontWeight: 400, letterSpacing: "-1.6px", color: NAVY })}>
        {MY_ROLE_HEADING[0]}
        <br />
        <span style={{ color: PURPLE }}>{MY_ROLE_HEADING[1]}</span>
      </h2>
      <div style={abs({ left: 97, top: 474, width: 101, height: 9, borderRadius: 9, background: PURPLE })} />

      {/* Role / Duration / Tools */}
      <div style={abs({ left: 63, top: 564, width: 633, height: 147, borderRadius: 49, background: META_BG })}>
        {MY_ROLE_DETAILS.map((d, i) => (
          <div key={d.label} style={abs({ left: [34, 278, 443][i], top: 29 })}>
            <p style={{ margin: 0, fontSize: 19, lineHeight: "24px", fontWeight: 600, textTransform: "uppercase", color: PURPLE }}>{d.label}</p>
            <p style={{ margin: "6px 0 0", fontSize: 24, lineHeight: "34px", fontWeight: 400, color: NAVY }}>
              {d.value.map((v, j) => (
                <span key={j} style={{ display: "block", whiteSpace: "nowrap" }}>{v}</span>
              ))}
            </p>
          </div>
        ))}
        {[242, 410].map((x) => (
          <div key={x} aria-hidden style={abs({ left: x, top: 29, width: 2, height: 87, background: META_SEP })} />
        ))}
      </div>

      {/* six areas — 2 columns × 3 rows */}
      <div
        style={abs({ left: 747, top: 222, width: 1116, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 45, rowGap: 42, alignItems: "stretch" })}
        onMouseLeave={() => setActive(null)}
      >
        {MY_ROLE_AREAS.map((a, i) => (
          <Area
            key={a.title}
            a={a}
            d
            active={active === i}
            onEnter={() => setActive(i)}
            onLeave={() => setActive((cur) => (cur === i ? null : cur))}
            onTap={() => setActive(i)}
          />
        ))}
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
        <Crumb size={16} />
        <h2 style={{ margin: "26px 0 0", fontSize: 46, lineHeight: "46px", fontWeight: 400, letterSpacing: "-1px", color: NAVY }}>
          {MY_ROLE_HEADING[0]}
          <br />
          <span style={{ color: PURPLE }}>{MY_ROLE_HEADING[1]}</span>
        </h2>
        <div style={{ width: 48, height: 5, borderRadius: 5, background: PURPLE, marginTop: 18 }} />

        <div style={{ marginTop: 24, padding: "15px 14px", borderRadius: 22, background: META_BG, display: "grid", gridTemplateColumns: "1.15fr 0.8fr 1.1fr" }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div key={d.label} style={{ minWidth: 0, padding: i === 0 ? "0 8px 0 0" : "0 0 0 10px", borderLeft: i === 0 ? "none" : `1.5px solid ${META_SEP}` }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: "14px", fontWeight: 600, textTransform: "uppercase", color: PURPLE }}>{d.label}</p>
              <p style={{ margin: "4px 0 0", fontSize: 13, lineHeight: "18px", fontWeight: 400, color: NAVY }}>
                {d.value.map((v, j) => (
                  <span key={j} style={{ display: "block" }}>{v}</span>
                ))}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 28 }}>
          {MY_ROLE_AREAS.map((a, i) => (
            <Area key={a.title} a={a} d={false} active={open === i} onTap={() => setOpen((cur) => (cur === i ? null : i))} />
          ))}
        </div>
      </div>
    </section>
  );
}
