/**
 * Alma desktop Hero — a calm pulse around the SCAN button that is already in
 * the Hero photo. DESKTOP ONLY: imported solely by the desktop artboard
 * (imports/CaseStudyDesktop-1). The mobile Hero never renders it.
 *
 * Nothing in the photo is replaced. The overlay sits exactly on the button:
 *   - soft coral rings expand from the button's edge and fade out, two per
 *     cycle so the rhythm is continuous;
 *   - the button itself "breathes" by a barely visible scale. That layer is the
 *     same Hero photo, clipped to the button disc, so at rest it is identical
 *     to the photo underneath.
 * With prefers-reduced-motion the overlay is not shown at all.
 *
 * Geometry was measured on the photo (3840×2253): the coral disc is an
 * ellipse centred at (2674.7, 1072.4), 122.9 × 125.6 px. The Hero shows the
 * photo with object-fit: cover, anchored to the top, in a 1920 × 1099 box.
 */
import imgHero from "@/imports/CaseStudyDesktop-1/4498e8e61a9bc6eb25f4bd1b2d89c35abe668ad3.png";

const PHOTO_W = 3840;
const PHOTO_H = 2253;
const BOX_W = 1920;
const BOX_H = 1099;
const SCALE = Math.max(BOX_W / PHOTO_W, BOX_H / PHOTO_H); // object-fit: cover
const DRAWN_W = PHOTO_W * SCALE;
const OFF_X = (BOX_W - DRAWN_W) / 2; // object-position: center
const OFF_Y = 0; // object-position: top (the Hero anchors the photo to the top)

const CX = OFF_X + 2674.7 * SCALE;
const CY = OFF_Y + 1072.4 * SCALE;
const W = 122.9 * SCALE;
const H = 125.6 * SCALE;

// The breathing layer is drawn exactly like the Hero photo (an <img> with
// object-fit: cover in a 1920 × 1099 box), shifted by whole pixels, so at rest
// it samples the photo identically. Its box is the button's box rounded out.
const BL = Math.floor(CX - H / 2) - 1;
const BT = Math.floor(CY - H / 2) - 1;
const BS = Math.ceil(H) + 3;

const CORAL = "244, 124, 92"; // Alma coral (#f47c5c)
const CYCLE = 3.2; // seconds

const css = `
@keyframes almaHeroPulseRing {
  0%   { transform: scale(1);    opacity: 0; }
  8%   { opacity: 0.7; }
  100% { transform: scale(2.15); opacity: 0; }
}
@keyframes almaHeroPulseButton {
  0%, 100% { transform: scale(1); }
  12%      { transform: scale(1.035); }
  40%      { transform: scale(1); }
}
.alma-hero-pulse { position: absolute; pointer-events: none; }
.alma-hero-pulse__ring {
  position: absolute; inset: 0; border-radius: 50%;
  border: 2px solid rgba(${CORAL}, 0.85);
  box-shadow: 0 0 10px rgba(${CORAL}, 0.28), inset 0 0 8px rgba(${CORAL}, 0.18);
  opacity: 0; will-change: transform, opacity;
  animation: almaHeroPulseRing ${CYCLE}s cubic-bezier(0.22, 0.61, 0.36, 1) infinite;
}
.alma-hero-pulse__ring--late { animation-delay: ${CYCLE / 2}s; }
.alma-hero-pulse__button {
  position: absolute; overflow: hidden;
  will-change: transform;
  animation: almaHeroPulseButton ${CYCLE}s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .alma-hero-pulse { display: none; }
}
`;

export default function AlmaHeroPulse() {
  return (
    <div
      aria-hidden="true"
      className="alma-hero-pulse"
      data-alma-hero-pulse=""
      style={{ left: CX - W / 2, top: CY - H / 2, width: W, height: H }}
    >
      <style>{css}</style>
      <span className="alma-hero-pulse__ring" />
      <span className="alma-hero-pulse__ring alma-hero-pulse__ring--late" />
      <span
        className="alma-hero-pulse__button"
        style={{
          left: BL - (CX - W / 2),
          top: BT - (CY - H / 2),
          width: BS,
          height: BS,
          transformOrigin: `${CX - BL}px ${CY - BT}px`,
          clipPath: `ellipse(${W / 2}px ${H / 2}px at ${CX - BL}px ${CY - BT}px)`,
        }}
      >
        <img
          alt=""
          src={imgHero}
          style={{ position: "absolute", left: -BL, top: -BT, width: BOX_W, height: BOX_H, maxWidth: "none", objectFit: "cover", objectPosition: "top" }}
        />
      </span>
    </div>
  );
}
