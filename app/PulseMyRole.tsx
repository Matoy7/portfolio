/**
 * Pulse case study — "My Role" section (desktop + mobile).
 *
 * Sits between "01 / About" (Product Overview) and "02 / Problem".
 * Built in the case study's own artboard units (desktop 1920px, mobile 375px
 * wide; the artboards are scaled to the viewport by CaseStudyLayout) and in
 * Pulse's existing tokens: navy #0c0425, lavender #aa96fc, violet #7b5cf6,
 * body #e6e6fd, Inter.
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
  { icon: "layers", label: "Tools", value: "Figma, FigJam" },
];
/** Section number — Pulse sections are numbered consecutively; update if the order changes. */
export const MY_ROLE_NUMBER = "02";
// ─────────────────────────────────────────────────────────────────────

const NAVY = "#0c0425";
const LAVENDER = "#aa96fc";
const VIOLET = "#7b5cf6";
const BODY = "#e6e6fd";
const MUTED = "#b4aed6";
const FONT = "'Inter', sans-serif";

/** Lucide icon paths (ISC), inlined — the project has no icon package. */
function Icon({ name, size, color = LAVENDER, stroke = 1.75 }: { name: IconName; size: number; color?: string; stroke?: number }) {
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

/** Soft violet glow + the light "wave" from the reference, purely decorative. */
function Atmosphere({ waveW, waveH, waveScale }: { waveW: number; waveH: number; waveScale: number }) {
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 55% 60% at 0% 0%, rgba(123,92,246,0.22), transparent 70%)`,
        }}
      />
      <svg
        width={waveW}
        height={waveH}
        viewBox="0 0 600 200"
        preserveAspectRatio="none"
        style={{ position: "absolute", right: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id={`mr-wave-${waveScale}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={VIOLET} stopOpacity="0" />
            <stop offset="0.45" stopColor="#9a6bff" stopOpacity="0.95" />
            <stop offset="1" stopColor={VIOLET} stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id={`mr-fill-${waveScale}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={VIOLET} stopOpacity="0.28" />
            <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
          </linearGradient>
          <filter id={`mr-glow-${waveScale}`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation={6 * waveScale} />
          </filter>
        </defs>
        <path d="M0 200 C 150 200, 210 190, 260 120 C 310 50, 420 40, 600 80 L600 200 Z" fill={`url(#mr-fill-${waveScale})`} />
        <path d="M0 200 C 150 200, 210 190, 260 120 C 310 50, 420 40, 600 80" fill="none" stroke={`url(#mr-wave-${waveScale})`} strokeWidth={10 * waveScale} filter={`url(#mr-glow-${waveScale})`} />
        <path d="M0 200 C 150 200, 210 190, 260 120 C 310 50, 420 40, 600 80" fill="none" stroke={`url(#mr-wave-${waveScale})`} strokeWidth={2.5 * waveScale} />
      </svg>
    </div>
  );
}

const PANEL_BG = "rgba(255,255,255,0.035)";
const PANEL_BORDER = "1px solid rgba(170,150,252,0.16)";
const TILE_BG = "rgba(123,92,246,0.20)";

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const MY_ROLE_DESKTOP_HEIGHT = 1040;

export function PulseMyRoleDesktop() {
  return (
    <section
      data-name="My Role"
      style={{
        position: "relative",
        flexShrink: 0,
        width: "100%",
        height: MY_ROLE_DESKTOP_HEIGHT,
        background: NAVY,
        fontFamily: FONT,
        color: BODY,
      }}
    >
      <Atmosphere waveW={1020} waveH={190} waveScale={1} />

      <div
        style={{
          position: "relative",
          height: "100%",
          boxSizing: "border-box",
          padding: "136px 153.68px 120px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* top: heading + intro | responsibilities panel */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 88 }}>
          <div style={{ width: 540, flexShrink: 0, paddingTop: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11.073, lineHeight: "35.987px", letterSpacing: "0.4798px" }}>
              <span style={{ color: LAVENDER, fontSize: 27.75, fontWeight: 500 }}>{MY_ROLE_NUMBER}</span>
              <span style={{ color: "#3a3a5c", fontSize: 23.991 }}>/</span>
              <span style={{ color: BODY, fontSize: 28 }}>My Role</span>
            </div>
            <h2 style={{ margin: "59px 0 0", fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.4326px", color: "#fff" }}>
              My Role
            </h2>
            <div style={{ width: 100, height: 6, borderRadius: 6, background: VIOLET, marginTop: 34 }} />
            <p style={{ margin: "52px 0 0", fontSize: 28, lineHeight: "44px", letterSpacing: "0.2768px", color: BODY, opacity: 0.86 }}>
              {MY_ROLE_INTRO}
            </p>
          </div>

          <div
            style={{
              flex: 1,
              background: PANEL_BG,
              border: PANEL_BORDER,
              borderRadius: 32,
              padding: "52px 56px",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              columnGap: 44,
            }}
          >
            {MY_ROLE_AREAS.map((a, i) => (
              <div
                key={a.title}
                style={{
                  padding: i < 3 ? "0 0 44px" : "44px 0 0",
                  borderBottom: i < 3 ? "1px solid rgba(170,150,252,0.14)" : "none",
                }}
              >
                <div style={{ width: 76, height: 76, borderRadius: 20, background: TILE_BG, display: "grid", placeItems: "center" }}>
                  <Icon name={a.icon} size={38} />
                </div>
                <p style={{ margin: "26px 0 0", fontSize: 30, lineHeight: "38px", fontWeight: 700, color: "#fff", letterSpacing: "-0.3px" }}>{a.title}</p>
                <p style={{ margin: "8px 0 0", fontSize: 23, lineHeight: "32px", color: MUTED }}>{a.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* bottom: project details */}
        <div style={{ display: "flex", alignItems: "stretch" }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div
              key={d.label}
              style={{
                display: "flex",
                gap: 22,
                alignItems: "flex-start",
                padding: i === 0 ? "0 64px 0 0" : "0 64px",
                borderLeft: i === 0 ? "none" : "1px solid rgba(170,150,252,0.22)",
              }}
            >
              <div style={{ paddingTop: 2 }}>
                <Icon name={d.icon} size={38} color="#9d7dff" stroke={1.9} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 26, lineHeight: "34px", fontWeight: 700, color: "#fff" }}>{d.label}</p>
                <p style={{ margin: "4px 0 0", fontSize: 24, lineHeight: "32px", color: MUTED }}>{d.value}</p>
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
    <section
      data-name="My Role"
      style={{
        position: "relative",
        flexShrink: 0,
        width: "100%",
        background: NAVY,
        fontFamily: FONT,
        color: BODY,
      }}
    >
      <Atmosphere waveW={240} waveH={64} waveScale={0.5} />

      <div style={{ position: "relative", padding: "40px 24px 104px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, lineHeight: "20px" }}>
          <span style={{ color: LAVENDER, fontSize: 16, fontWeight: 500, letterSpacing: "0.7px" }}>{MY_ROLE_NUMBER}</span>
          <span style={{ color: "#3a3a5c", fontSize: 14 }}>/</span>
          <span style={{ color: BODY, fontSize: 16, letterSpacing: "1.4px", textTransform: "uppercase" }}>My Role</span>
        </div>
        <h2 style={{ margin: "24px 0 0", fontSize: 32, lineHeight: "38px", fontWeight: 800, letterSpacing: "-1px", color: "#fff" }}>My Role</h2>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: VIOLET, marginTop: 14 }} />
        <p style={{ margin: "18px 0 0", fontSize: 16, lineHeight: "24px", color: BODY, opacity: 0.86 }}>{MY_ROLE_INTRO}</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
          {MY_ROLE_AREAS.map((a) => (
            <div
              key={a.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 14px",
                background: PANEL_BG,
                border: PANEL_BORDER,
                borderRadius: 14,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 11, background: TILE_BG, display: "grid", placeItems: "center", flexShrink: 0 }}>
                <Icon name={a.icon} size={20} />
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 15, lineHeight: "20px", fontWeight: 700, color: "#fff" }}>{a.title}</p>
                <p style={{ margin: "2px 0 0", fontSize: 13, lineHeight: "18px", color: MUTED }}>{a.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", marginTop: 28 }}>
          {MY_ROLE_DETAILS.map((d, i) => (
            <div
              key={d.label}
              style={{
                display: "flex",
                gap: 7,
                alignItems: "flex-start",
                padding: i === 0 ? "0 8px 0 0" : "0 0 0 10px",
                borderLeft: i === 0 ? "none" : "1px solid rgba(170,150,252,0.22)",
                minWidth: 0,
              }}
            >
              <div style={{ paddingTop: 1 }}>
                <Icon name={d.icon} size={17} color="#9d7dff" stroke={1.9} />
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 13, lineHeight: "17px", fontWeight: 700, color: "#fff" }}>{d.label}</p>
                <p style={{ margin: "2px 0 0", fontSize: 12, lineHeight: "16px", color: MUTED }}>{d.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
