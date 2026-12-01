/**
 * Pulse case study — "My Role" section (desktop + mobile).
 *
 * Sits between "01 / About" (Product Overview) and "03 / Problem".
 * Built in the case study's own artboard units (desktop 1920px, mobile 375px
 * wide; the artboards are scaled to the viewport by CaseStudyLayout).
 * White version: white background, deep navy text, Pulse purple accents,
 * Inter — no gradients or decorative wave.
 *
 * CONTENT IS DRAFT — edit the constants below. Nothing here is confirmed
 * project fact yet; it mirrors the reference copy and is to be validated.
 */

// ───────────────────────── editable content ─────────────────────────
export const MY_ROLE_INTRO =
  "I led the end-to-end design of Pulse, from research and product thinking to UX and final UI, working closely with development.";

type IconName = "search" | "layers" | "pen" | "play" | "users" | "sparkles" | "user" | "calendar";

export const MY_ROLE_AREAS: { icon: IconName; title: string; text: string }[] = [
  { icon: "search", title: "Research", text: "User needs, market and competitor analysis" },
  { icon: "layers", title: "Product & UX", text: "Information architecture, user flows and key journeys" },
  { icon: "pen", title: "UI Design", text: "Design system, high-fidelity screens and data visualization" },
  { icon: "play", title: "Prototyping", text: "Interactive flows and key scenarios" },
  { icon: "users", title: "Collaboration", text: "Working with developers and product stakeholders" },
  { icon: "sparkles", title: "Iteration", text: "Design improvements based on feedback" },
];

export const MY_ROLE_DETAILS: { icon: IconName; label: string; value: string }[] = [
  { icon: "user", label: "Role", value: "Product & UX/UI Designer" },
  { icon: "calendar", label: "Duration", value: "8 weeks" },
  { icon: "layers", label: "Tools", value: "Claude, Google Stitch, Figma Make, GPT, Gemini and Grok Bot" },
];
/** Section number — Pulse sections are numbered consecutively; update if the order changes. */
export const MY_ROLE_NUMBER = "02";
// ─────────────────────────────────────────────────────────────────────

const NAVY = "#13103a"; // deep navy (not black)
const SUB = "#4a4766"; // secondary navy/gray
const PURPLE = "#6220c7"; // Pulse primary — icons, underline
const LABEL_PURPLE = "#7b5cf6"; // section-number purple, same as the other Pulse sections
const TILE_BG = "#f3effe"; // very light purple icon background
const BORDER = "#e4dafb"; // subtle light-purple card border
const DIVIDER = "#ece6fb";
const FONT = "'Inter', sans-serif";

/** Lucide icon paths (ISC), inlined — the project has no icon package. */
function Icon({ name, size, color = PURPLE, stroke = 1.75 }: { name: IconName; size: number; color?: string; stroke?: number }) {
  const p = { fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, JSX.Element> = {
    search: (<><circle cx="11" cy="11" r="8" {...p} /><path d="m21 21-4.3-4.3" {...p} /></>),
    layers: (
      <>
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" {...p} />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" {...p} />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" {...p} />
      </>
    ),
    pen: (<><path d="M12 20h9" {...p} /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" {...p} /></>),
    play: <path d="M6 3l14 9-14 9V3z" {...p} />,
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" {...p} />
        <circle cx="9" cy="7" r="4" {...p} />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" {...p} />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" {...p} />
      </>
    ),
    sparkles: (
      <>
        <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" {...p} />
        <path d="M20 3v4" {...p} /><path d="M22 5h-4" {...p} />
      </>
    ),
    user: (<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" {...p} /><circle cx="12" cy="7" r="4" {...p} /></>),
    calendar: (
      <>
        <path d="M8 2v4" {...p} /><path d="M16 2v4" {...p} />
        <rect width="18" height="18" x="3" y="4" rx="2" {...p} />
        <path d="M3 10h18" {...p} /><path d="M8 14h.01" {...p} /><path d="M12 14h.01" {...p} /><path d="M16 14h.01" {...p} />
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden style={{ display: "block", flexShrink: 0 }}>
      {paths[name]}
    </svg>
  );
}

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
// Side margins match the other Pulse sections (153.68px ≈ 8%). Of the content
// width: left column 38%, gap 5%, right card 57%.
export const MY_ROLE_DESKTOP_HEIGHT = 990; // fixed so the desktop thank-you block offset stays exact

export function PulseMyRoleDesktop() {
  return (
    <section
      data-name="My Role"
      style={{ position: "relative", flexShrink: 0, width: "100%", height: MY_ROLE_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY }}
    >
      <div style={{ boxSizing: "border-box", padding: "112px 153.68px 0" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "5%" }}>
          {/* left column — 38% */}
          <div style={{ flex: "0 0 38%", minWidth: 0 }}>
            <Label desktop />
            <h2 style={{ margin: "64px 0 0", fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.4326px", color: NAVY }}>My Role</h2>
            <div style={{ width: 100, height: 5, borderRadius: 5, background: PURPLE, marginTop: 34 }} />
            <p style={{ margin: "56px 0 0", maxWidth: 520, fontSize: 28, lineHeight: 1.5, color: NAVY }}>{MY_ROLE_INTRO}</p>
          </div>

          {/* right column — 57%: responsibilities card */}
          <div
            style={{
              flex: "0 0 57%",
              minWidth: 0,
              boxSizing: "border-box",
              marginTop: 40,
              padding: "44px 48px",
              border: `2px solid ${BORDER}`,
              borderRadius: 32,
              background: "#fff",
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              columnGap: 40,
            }}
          >
            {MY_ROLE_AREAS.flatMap((a, i) => {
              const cell = (
                <div key={a.title} style={{ padding: i < 3 ? "0 0 28px" : "28px 0 0" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 16, background: TILE_BG, display: "grid", placeItems: "center" }}>
                    <Icon name={a.icon} size={32} />
                  </div>
                  <p style={{ margin: "18px 0 0", fontSize: 26, lineHeight: "32px", fontWeight: 700, color: NAVY, letterSpacing: "-0.3px" }}>{a.title}</p>
                  <p style={{ margin: "6px 0 0", fontSize: 22, lineHeight: "30px", color: SUB }}>{a.text}</p>
                </div>
              );
              // one continuous divider between the two rows
              return i === 2 ? [cell, <div key="divider" style={{ gridColumn: "1 / -1", height: 2, background: DIVIDER }} />] : [cell];
            })}
          </div>
        </div>

        {/* project details — Role 35% / Duration 20% / Tools 45% */}
        <div style={{ display: "flex", marginTop: 84, width: "100%" }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div
              key={d.label}
              style={{
                flex: `0 0 ${[35, 20, 45][i]}%`,
                boxSizing: "border-box",
                display: "flex",
                gap: 22,
                alignItems: "flex-start",
                padding: i === 0 ? "0 40px 0 0" : "0 40px",
                borderLeft: i === 0 ? "none" : `2px solid ${DIVIDER}`,
              }}
            >
              <div style={{ paddingTop: 2 }}>
                <Icon name={d.icon} size={40} stroke={1.8} />
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 28, lineHeight: "36px", fontWeight: 700, color: NAVY }}>{d.label}</p>
                <p style={{ margin: "6px 0 0", fontSize: 24, lineHeight: "32px", color: SUB, whiteSpace: i === 2 ? "normal" : "nowrap" }}>{d.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
export function PulseMyRoleMobile() {
  return (
    <section data-name="My Role" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ padding: "40px 24px 48px" }}>
        <Label desktop={false} />
        <h2 style={{ margin: "24px 0 0", fontSize: 32, lineHeight: "38px", fontWeight: 800, letterSpacing: "-1px", color: NAVY }}>My Role</h2>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: PURPLE, marginTop: 14 }} />
        <p style={{ margin: "18px 0 0", fontSize: 16, lineHeight: 1.5, color: NAVY }}>{MY_ROLE_INTRO}</p>

        {/* responsibilities — 2-column grid inside one card */}
        <div
          style={{
            marginTop: 24,
            padding: "20px 16px",
            border: `1.5px solid ${BORDER}`,
            borderRadius: 20,
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            columnGap: 14,
            rowGap: 20,
          }}
        >
          {MY_ROLE_AREAS.map((a) => (
            <div key={a.title} style={{ minWidth: 0 }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: TILE_BG, display: "grid", placeItems: "center" }}>
                <Icon name={a.icon} size={20} />
              </div>
              <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: "20px", fontWeight: 700, color: NAVY }}>{a.title}</p>
              <p style={{ margin: "3px 0 0", fontSize: 13, lineHeight: "18px", color: SUB }}>{a.text}</p>
            </div>
          ))}
        </div>

        {/* project details — stacked */}
        <div style={{ display: "flex", flexDirection: "column", marginTop: 20 }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div
              key={d.label}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 2px", borderTop: i === 0 ? "none" : `1px solid ${DIVIDER}` }}
            >
              <Icon name={d.icon} size={22} stroke={1.8} />
              <p style={{ margin: 0, fontSize: 15, lineHeight: "20px", fontWeight: 700, color: NAVY, width: 76, flexShrink: 0 }}>{d.label}</p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: "20px", color: SUB, minWidth: 0 }}>{d.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Dark (About, #0c0425) → white (My Role / Problem) transition band. Eased stops so it reads as a soft fade, using only the two existing section colors. */
const FADE = "linear-gradient(180deg, #0c0425 0%, #2e2744 18%, #6d687c 38%, #b1afb9 58%, #e2e1e5 78%, #ffffff 100%)";
export const ABOUT_FADE_DESKTOP_HEIGHT = 240;
export function AboutToLightDesktop() {
  return <div aria-hidden data-name="About fade" style={{ flexShrink: 0, width: "100%", height: ABOUT_FADE_DESKTOP_HEIGHT + 2, marginTop: -2, position: "relative", background: FADE }} />;
}
export function AboutToLightMobile() {
  return <div aria-hidden data-name="About fade" style={{ flexShrink: 0, width: "100%", height: 104, marginTop: -32, position: "relative", background: FADE /* starts over the 31px gap the mobile About export leaves below itself */ }} />;
}
