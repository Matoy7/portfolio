/**
 * Pulse "My Role" — minimal editorial grid of the six responsibility cards.
 *
 * Every cell is identical: same size, same colour, showing its number, title
 * and description. Static — no hover or tap effect. Built in fixed design
 * units; CaseStudyLayout / the mobile wrapper scale it.
 */
import type { CSSProperties } from "react";
import { PULSE } from "./pulseTokens";

const NAVY = PULSE.color.ink;
const P = PULSE.color.accent;
const CELL = PULSE.color.lav100; // one colour for every cell

export function RoleCard({
  index,
  title,
  text,
  w,
  h,
  pad,
  titleSize,
  descSize,
  indexSize,
  radius = PULSE.radius.card,
}: {
  index: number;
  title: string;
  text: string;
  w: number;
  h: number;
  pad: number;
  titleSize: number;
  descSize: number;
  indexSize: number;
  /** corner radius in the card's own units (mobile cards are drawn at 2× and scaled down) */
  radius?: number;
}) {
  // number top-left, title right under it, description beneath
  const titleLine = titleSize * 1.05;
  const titleTop = pad + indexSize * 1.2 + titleSize * 0.18;
  const slot: CSSProperties = { position: "absolute", left: pad, right: pad, margin: 0 };
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: radius, overflow: "hidden", background: CELL, fontFamily: PULSE.font }}>
      <p style={{ position: "absolute", left: pad, top: pad - indexSize * 0.2, margin: 0, fontSize: indexSize, lineHeight: 1.2, fontWeight: 600, letterSpacing: `${indexSize * 0.04}px`, color: P }}>
        {String(index + 1).padStart(2, "0")}
      </p>
      <p style={{ ...slot, top: titleTop, fontSize: titleSize, lineHeight: 1.05, fontWeight: 700, letterSpacing: `${-titleSize * 0.03}px`, color: NAVY, whiteSpace: "nowrap" }}>
        {title}
      </p>
      <p style={{ ...slot, top: titleTop + titleLine + descSize * 0.45, fontSize: descSize, lineHeight: 1.4, fontWeight: 400, letterSpacing: "-0.1px", color: NAVY }}>
        {text}
      </p>
    </div>
  );
}

/** Desktop (1920 artboard units): 3 × 2 grid of identical cells, centred on the headline + info panel. */
export const GRID_DESKTOP = { left: 747, top: 233, cols: 3, cellW: 360, cellH: 240, gap: 18, pad: 32, titleSize: 36, descSize: 21, indexSize: 22 };

/** Mobile (design units, 654 wide → scaled to the 327px column): one column of identical cells. */
export const GRID_MOBILE = { width: 654, cellH: 236, gap: 16, pad: 30, titleSize: 48, descSize: 26, indexSize: 24 }; // drawn at 2×: 24px title, 13px body
