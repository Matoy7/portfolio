import portrait from "@/imports/Desktop-1/46283dad642eb849156ac0852dab9650b70789b3.png";
import { PULSE } from "./pulseTokens";
import { PulseLabel, PULSE_SECTION } from "./PulseLabel";

/**
 * Pulse case study — "05 / User Interviews" (desktop + mobile).
 *
 * The research is the story: "15 Interviews. Real Insights." leads and the
 * research line sits under it. The original portrait (unaltered asset) fills
 * the right side on desktop and gets its own block on mobile, so text never
 * sits on the face. All text is live HTML.
 */

export const INTERVIEWS_HEADLINE = { number: "15", line1: " Interviews.", line2: "Real Insights." };
export const INTERVIEWS_TEXT = "I interviewed 15 Product Managers in the gaming industry to understand their biggest challenges, frustrations, and needs firsthand.";

const C = PULSE.color;
const FONT = PULSE.font;
const MUTED_WHITE = "rgba(255,255,255,0.86)";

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

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const INTERVIEWS_DESKTOP_HEIGHT = 810;
/** The section's original height; the absolutely placed thank-you block was laid out against it. */
export const INTERVIEWS_DESKTOP_ORIGINAL_HEIGHT = 1079;

export function PulseInterviewsDesktop() {
  return (
    <section data-name="User Interviews" style={{ position: "relative", flexShrink: 0, width: "100%", height: INTERVIEWS_DESKTOP_HEIGHT, background: C.dark, overflow: "hidden", fontFamily: FONT }}>
      {/* the original portrait, full-bleed on the right, anchored at the top and cropped below the mug */}
      <img src={portrait} alt="Product Manager" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover", objectPosition: "right top", pointerEvents: "none" }} />

      <div style={{ position: "absolute", left: 153.68, top: 112, width: 800 }}>
        <PulseLabel number={PULSE_SECTION.persona} text="User Interviews" desktop dark />
        <div style={{ marginTop: 64 }}>
          <Headline size={110} line={102} />
        </div>
        <p style={{ margin: "30px 0 0", maxWidth: 760, fontSize: 31, lineHeight: "44px", fontWeight: 400, letterSpacing: "0.1px", color: MUTED_WHITE }}>{INTERVIEWS_TEXT}</p>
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
      </div>

      {/* portrait as its own block (no text over it), fading into the section */}
      <div style={{ position: "relative", height: 300, marginTop: 40 }}>
        <img src={portrait} alt="Product Manager" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover", objectPosition: "76% 30%", pointerEvents: "none", WebkitMaskImage: PORTRAIT_FADE, maskImage: PORTRAIT_FADE }} />
      </div>
    </section>
  );
}
