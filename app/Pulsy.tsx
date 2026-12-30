import type { CSSProperties } from "react";

/**
 * Pulsy — the Pulse AI assistant mascot. One drawing, used everywhere
 * (Hero dashboard, the live walkthrough, the floating assistant button).
 *
 * Geometry follows the reference: rounded head with a thick outline, ear cups
 * on both sides, a white face, two pill eyes and a pulse waveform for a mouth.
 * Everything purple is the one Pulse purple (PULSY_PURPLE); the face is white.
 * Vector, so it stays sharp at any size.
 */
export const PULSY_PURPLE = "#6220c7"; // = PULSE.accent

const HEAD =
  "M468 420C520 272 620 232 768 232C916 232 1016 272 1066 420L1068 560C1068 702 1000 815 868 815L668 815C536 815 468 702 468 560Z";
const FACE =
  "M510 528C510 384 604 300 768 300C932 300 1026 384 1026 528L1026 562C1026 690 968 750 848 750L688 750C568 750 510 690 510 562Z";
const EAR_L = "M478 424C446 410 382 420 367 504L367 588C382 668 446 682 478 668Z";
const EAR_R = "M1058 424C1090 410 1154 420 1169 504L1169 588C1154 668 1090 682 1058 668Z";
const MOUTH = "M583 610H683L708 650L762 539L812 676L846 610H951";

export function Pulsy({ size, color = PULSY_PURPLE, face = "#fff", style, title }: { size: number | string; color?: string; face?: string; style?: CSSProperties; title?: string }) {
  return (
    <svg
      viewBox="355 222 826 604"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ width: size, height: "auto", display: "block", overflow: "visible", ...style }}
    >
      <path d={EAR_L} fill={color} />
      <path d={EAR_R} fill={color} />
      <path d={HEAD} fill={color} />
      <path d={FACE} fill={face} />
      <rect x="657" y="412" width="43" height="112" rx="21.5" fill={color} />
      <rect x="833" y="412" width="43" height="112" rx="21.5" fill={color} />
      <path d={MOUTH} fill="none" stroke={color} strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── the assistant inside the app (screen pixels of the 1920 × 1566 app area) ──
const u = (n: number) => `calc(${n} * 100cqw / 1920)`;
const THEME_MS = 380;

const LOOK = {
  light: { surface: "#fff", border: "#ece8f8", ink: "#1e293b", muted: "#64748b", shadow: "rgba(60, 30, 140, 0.18)" },
  dark: { surface: "rgb(23,34,52)", border: "rgb(48,58,84)", ink: "rgb(226,232,240)", muted: "rgb(148,155,165)", shadow: "rgba(0,0,0,0.5)" },
};

/**
 * Floating assistant button, fixed to the app's bottom-left corner (over the
 * empty foot of the sidebar), with Pulsy's insight bubble above it.
 * Render inside a container-query box the size of the app area.
 */
export function PulsyAssistant({ insight, show, dark = false }: { insight?: string; show: boolean; dark?: boolean }) {
  const t = dark ? LOOK.dark : LOOK.light;
  const tr = `background-color ${THEME_MS}ms ease, border-color ${THEME_MS}ms ease, color ${THEME_MS}ms ease, box-shadow ${THEME_MS}ms ease`;
  const on = show && !!insight;
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* insight bubble */}
      <div
        style={{
          position: "absolute",
          left: u(30),
          bottom: u(140),
          width: u(262),
          boxSizing: "border-box",
          padding: `${u(18)} ${u(20)} ${u(20)}`,
          borderRadius: u(20),
          background: t.surface,
          border: `${u(1.5)} solid ${t.border}`,
          boxShadow: `0 ${u(14)} ${u(36)} ${t.shadow}`,
          color: t.ink,
          fontFamily: "'Inter', sans-serif",
          opacity: on ? 1 : 0,
          transform: on ? "none" : `translateY(${u(10)}) scale(0.98)`,
          transformOrigin: "bottom left",
          transition: `opacity 260ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1), ${tr}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: u(10), marginBottom: u(10) }}>
          <Pulsy size={u(30)} />
          <span style={{ fontSize: u(19), fontWeight: 700 }}>Pulsy</span>
          <span style={{ fontSize: u(15), fontWeight: 500, color: t.muted, transition: tr }}>AI insight</span>
        </div>
        <div style={{ fontSize: u(17), lineHeight: 1.45, fontWeight: 500 }}>{insight}</div>
        {/* tail towards the button */}
        <div style={{ position: "absolute", left: u(30), bottom: u(-9), width: u(16), height: u(16), background: t.surface, borderRight: `${u(1.5)} solid ${t.border}`, borderBottom: `${u(1.5)} solid ${t.border}`, transform: "rotate(45deg)", transition: tr }} />
      </div>
      {/* floating button */}
      <div
        style={{
          position: "absolute",
          left: u(30),
          bottom: u(30),
          width: u(86),
          height: u(86),
          borderRadius: "50%",
          background: t.surface,
          border: `${u(2)} solid ${t.border}`,
          boxShadow: `0 ${u(10)} ${u(28)} ${t.shadow}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: tr,
        }}
      >
        <Pulsy size={u(58)} />
      </div>
    </div>
  );
}

/** Pulsy's line for each screen — taken from that screen's own insights. */
export const PULSY_INSIGHTS: Record<string, string> = {
  dashboard: "Retention rate is up 3.4% in the last 24 hours.",
  retentions: "Players who completed the tutorial in their first session had 3.2x higher 30-day retention.",
  players: "Peak concurrent users fall between 6–8 PM UTC — 41% of daily active users.",
  features: "Players who use Battle Pass have 2.8x higher D30 retention than non-users.",
  revenue: "Battle Pass users spend 40% more in total lifetime revenue than non-subscribers.",
};
