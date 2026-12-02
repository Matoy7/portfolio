import portrait from "@/imports/Desktop-1/46283dad642eb849156ac0852dab9650b70789b3.png";
import { PULSE } from "./pulseTokens";
import { PulseLabel, PULSE_SECTION } from "./PulseLabel";

/**
 * Pulse case study — "05 / User Interviews" (desktop + mobile).
 *
 * The research is the story: "15 Interviews. Real Insights." leads, the
 * research line sits under it, and Daniel's quote follows as a smaller,
 * supporting human voice. Daniel's original portrait (unaltered asset) fills
 * the right side on desktop and gets its own block on mobile, so text never
 * sits on his face. All text is live HTML.
 */

export const INTERVIEWS_HEADLINE = { number: "15", line1: " Interviews.", line2: "Real Insights." };
export const INTERVIEWS_TEXT = "I interviewed 15 Product Managers in the gaming industry to understand their biggest challenges, frustrations, and needs firsthand.";
export const PERSONA_QUOTE: [string, string, string] = ["I can see the numbers.", "Understanding what they mean", "is the hard part."];
export const PERSONA_NAME = "Daniel Cohen";
export const PERSONA_ROLE = "34 • Product Manager at Nova Arena Studios";

const C = PULSE.color;
const FONT = PULSE.font;
const MUTED_WHITE = "rgba(255,255,255,0.86)";
const QUOTE_MARK = "rgba(123,92,246,0.25)"; // the oversized “ — kept subtle, as before

function Headline({ size, line }: { size: number; line: number }) {
  return (
    <h2 style={{ margin: 0, fontSize: size, lineHeight: `${line}px`, fontWeight: 800, letterSpacing: `${-size * 0.035}px`, color: C.onDark }}>
      <span style={{ color: C.accentOnDark, fontWeight: 900 }}>{INTERVIEWS_HEADLINE.number}</span>
      {INTERVIEWS_HEADLINE.line1}
      <br />
      {INTERVIEWS_HEADLINE.line2}
    </h2>
  );
}

function Quote({ desktop }: { desktop: boolean }) {
  const d = desktop;
  return (
    <figure style={{ margin: 0, display: "flex", alignItems: "flex-start" }}>
      <span aria-hidden style={{ width: d ? 115 : 46, flexShrink: 0, fontFamily: "Georgia, serif", fontWeight: 700, fontSize: d ? 232 : 92, lineHeight: d ? "150px" : "60px", height: d ? 96 : 40, overflow: "visible", color: QUOTE_MARK, letterSpacing: d ? "-10px" : "-4px" }}>
        “
      </span>
      <div style={{ width: 1.5, alignSelf: "stretch", maxHeight: d ? 118 : 74, background: "rgba(255,255,255,0.55)", margin: d ? "2px 32px 0" : "2px 16px 0", flexShrink: 0 }} />
      <div>
        <blockquote style={{ margin: 0, fontSize: d ? 30 : 18, lineHeight: d ? "40px" : "24px", fontWeight: 700, letterSpacing: d ? "-0.3px" : "-0.2px", color: C.onDark }}>
          {PERSONA_QUOTE[0]}
          {d ? <br /> : " "}
          <span style={{ color: C.accentOnDark }}>{PERSONA_QUOTE[1]}</span>
          {d ? <br /> : " "}
          {PERSONA_QUOTE[2]}
        </blockquote>
        <figcaption>
          <div aria-hidden style={{ width: d ? 54 : 32, height: d ? 3 : 2, background: "rgba(255,255,255,0.8)", marginTop: d ? 30 : 18 }} />
          <p style={{ margin: d ? "22px 0 0" : "14px 0 0", fontSize: d ? 26 : 16, lineHeight: 1.3, fontWeight: 700, color: C.onDark }}>{PERSONA_NAME}</p>
          <p style={{ margin: d ? "8px 0 0" : "4px 0 0", fontSize: d ? 19 : 13, lineHeight: 1.4, color: MUTED_WHITE }}>{PERSONA_ROLE}</p>
        </figcaption>
      </div>
    </figure>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const INTERVIEWS_DESKTOP_HEIGHT = 1079; // unchanged, so the desktop thank-you offset stays exact

export function PulseInterviewsDesktop() {
  return (
    <section data-name="User Interviews" style={{ position: "relative", flexShrink: 0, width: "100%", height: INTERVIEWS_DESKTOP_HEIGHT, background: C.dark, overflow: "hidden", fontFamily: FONT }}>
      {/* Daniel's original portrait, full-bleed on the right (its left side is already the dark backdrop) */}
      <img src={portrait} alt="Daniel Cohen, Product Manager" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover", objectPosition: "right center", pointerEvents: "none" }} />

      <div style={{ position: "absolute", left: 153.68, top: 112, width: 800 }}>
        <PulseLabel number={PULSE_SECTION.persona} text="User Interviews" desktop dark />
        <div style={{ marginTop: 64 }}>
          <Headline size={110} line={102} />
        </div>
        <p style={{ margin: "30px 0 0", maxWidth: 760, fontSize: 31, lineHeight: "44px", fontWeight: 400, letterSpacing: "0.1px", color: MUTED_WHITE }}>{INTERVIEWS_TEXT}</p>
        <div aria-hidden style={{ width: 92, height: 4, borderRadius: 4, background: C.accentOnDark, marginTop: 42 }} />
        <div style={{ marginTop: 48 }}>
          <Quote desktop />
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
// the portrait's own near-black backdrop, deepening to Pulse's dark purple at the foot
const MOBILE_BG = `linear-gradient(180deg, #020006 0%, #020006 55%, ${C.dark} 100%)`;
// soft top/bottom edges so the photo melts into the section (the asset itself is untouched)
const PORTRAIT_FADE = "linear-gradient(180deg, transparent 0%, #000 18%, #000 72%, transparent 100%)";
export function PulseInterviewsMobile() {
  return (
    <section data-name="User Interviews" style={{ position: "relative", flexShrink: 0, width: "100%", background: MOBILE_BG, overflow: "hidden", fontFamily: FONT }}>
      <div style={{ padding: "64px 24px 0" }}>
        <PulseLabel number={PULSE_SECTION.persona} text="User Interviews" desktop={false} dark />
        <div style={{ marginTop: 24 }}>
          <Headline size={42} line={44} />
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 16, lineHeight: "24px", color: MUTED_WHITE }}>{INTERVIEWS_TEXT}</p>
        <div aria-hidden style={{ width: 40, height: 3, borderRadius: 3, background: C.accentOnDark, marginTop: 24 }} />
      </div>

      {/* portrait as its own block (no text over it), fading into the section */}
      <div style={{ position: "relative", height: 300, marginTop: 28 }}>
        <img src={portrait} alt="Daniel Cohen, Product Manager" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover", objectPosition: "76% 30%", pointerEvents: "none", WebkitMaskImage: PORTRAIT_FADE, maskImage: PORTRAIT_FADE }} />
      </div>

      <div style={{ padding: "8px 24px 64px" }}>
        <Quote desktop={false} />
      </div>
    </section>
  );
}
