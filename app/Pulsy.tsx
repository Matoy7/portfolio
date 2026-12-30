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

export type PulsyMood = "idle" | "thinking" | "responding";

/** Subtle expression changes (same drawing): thinking = softened eyes and a pulse
 * travelling along the waveform; responding = the waveform gently "speaks". */
const MOOD_CSS = `
.pulsy-eye { transform-box: fill-box; transform-origin: center; transition: transform 260ms ease; }
.pulsy-thinking .pulsy-eye { transform: scaleY(0.58); }
.pulsy-mouth { transform-box: fill-box; transform-origin: center; }
.pulsy-thinking .pulsy-mouth { stroke-dasharray: 160 40; animation: pulsy-travel 1.1s linear infinite; }
.pulsy-responding .pulsy-mouth { animation: pulsy-speak 0.7s ease-in-out infinite alternate; }
@keyframes pulsy-travel { to { stroke-dashoffset: -200; } }
@keyframes pulsy-speak { from { transform: scaleY(1); } to { transform: scaleY(0.6); } }
@media (prefers-reduced-motion: reduce) { .pulsy-mouth { animation: none !important; } }
`;

export function Pulsy({ size, color = PULSY_PURPLE, face = "#fff", style, title, mood = "idle" }: { size: number | string; color?: string; face?: string; style?: CSSProperties; title?: string; mood?: PulsyMood }) {
  return (
    <svg
      viewBox="355 222 826 604"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
      className={mood === "idle" ? undefined : `pulsy-${mood}`}
      style={{ width: size, height: typeof size === "number" ? (size * 604) / 826 : `calc(${size} * 604 / 826)`, flexShrink: 0, display: "block", overflow: "visible", ...style }}
    >
      <style>{MOOD_CSS}</style>
      <path d={EAR_L} fill={color} />
      <path d={EAR_R} fill={color} />
      <path d={HEAD} fill={color} />
      <path d={FACE} fill={face} />
      <rect className="pulsy-eye" x="657" y="412" width="43" height="112" rx="21.5" fill={color} />
      <rect className="pulsy-eye" x="833" y="412" width="43" height="112" rx="21.5" fill={color} />
      <path className="pulsy-mouth" d={MOUTH} fill="none" stroke={color} strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" pathLength={200} />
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
 * Floating assistant button with Pulsy's face, fixed to the app's bottom-left
 * corner (over the empty foot of the sidebar), with a small "Ask" tag under it.
 * Render inside a container-query box the size of the app area.
 */
export function PulsyAssistant({ dark = false, left = 30, bottom = 28 }: { dark?: boolean; left?: number; bottom?: number }) {
  const t = dark ? LOOK.dark : LOOK.light;
  const tr = `background-color ${THEME_MS}ms ease, border-color ${THEME_MS}ms ease, box-shadow ${THEME_MS}ms ease`;
  const D = 86; // button diameter
  return (
    <div aria-hidden style={{ position: "absolute", left: u(left), bottom: u(bottom), width: u(D), height: u(D + 22), pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: u(D),
          height: u(D),
          boxSizing: "border-box",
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
        <Pulsy size={u(56)} style={{ marginTop: u(-6) }} />
      </div>
      {/* "Ask" tag */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 0,
          transform: "translateX(-50%)",
          height: u(30),
          padding: `0 ${u(14)}`,
          borderRadius: u(15),
          background: PULSY_PURPLE,
          color: "#fff",
          fontFamily: "'Inter', sans-serif",
          fontSize: u(16),
          fontWeight: 600,
          letterSpacing: u(0.2),
          display: "flex",
          alignItems: "center",
          boxShadow: `0 0 0 ${u(3)} ${t.surface}`,
          transition: `box-shadow ${THEME_MS}ms ease`,
          whiteSpace: "nowrap",
        }}
      >
        Ask
      </div>
    </div>
  );
}
