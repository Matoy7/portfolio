/**
 * Pulse "My Role" — minimal editorial grid of the six responsibility cards.
 *
 * Every cell is identical: same size, same colour, a small index at the top
 * and the title at the bottom. Hover (desktop) or tap (mobile) crossfades the
 * title into its description; nothing else moves. Built in fixed design
 * units; CaseStudyLayout / the mobile wrapper scale it.
 */
import type { CSSProperties } from "react";

const NAVY = "#14123c";
const P = "#5b0de6"; // Pulse purple
const CELL = "#f4effd"; // one colour for every cell
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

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
  active,
  handlers,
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
  active: boolean;
  handlers: { onMouseEnter?: () => void; onMouseLeave?: () => void; onClick?: () => void };
}) {
  // the number stays top-left; the title rests in the vertical middle of the cell and,
  // on hover, glides up under the number while the description appears beneath it
  const titleLine = titleSize * 1.05;
  const openTop = pad + indexSize * 1.2 + titleSize * 0.18;
  const restTop = (h - titleLine) / 2;
  const slot: CSSProperties = { position: "absolute", left: pad, right: pad, margin: 0, pointerEvents: "none" };
  return (
    <div
      {...handlers}
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: 24,
        overflow: "hidden",
        background: CELL,
        boxShadow: active ? "inset 0 0 0 1.5px rgba(91,13,230,0.35)" : "inset 0 0 0 1.5px rgba(91,13,230,0)",
        transition: `box-shadow 360ms ${EASE}`,
        cursor: "pointer",
        WebkitTapHighlightColor: "transparent",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* index */}
      <p style={{ position: "absolute", left: pad, top: pad - indexSize * 0.2, margin: 0, fontSize: indexSize, lineHeight: 1.2, fontWeight: 600, letterSpacing: `${indexSize * 0.04}px`, color: P, pointerEvents: "none" }}>
        {String(index + 1).padStart(2, "0")}
      </p>

      {/* title */}
      <p
        style={{
          ...slot,
          fontSize: titleSize,
          lineHeight: 1.05,
          fontWeight: 700,
          letterSpacing: `${-titleSize * 0.03}px`,
          color: NAVY,
          whiteSpace: "nowrap",
          top: openTop,
          transform: active ? "none" : `translateY(${restTop - openTop}px)`,
          transition: `transform 460ms ${EASE}`,
        }}
      >
        {title}
      </p>

      {/* description — appears under the title */}
      <p
        style={{
          ...slot,
          top: openTop + titleLine + descSize * 0.45,
          fontSize: descSize,
          lineHeight: 1.4,
          fontWeight: 400,
          letterSpacing: "-0.1px",
          color: NAVY,
          opacity: active ? 1 : 0,
          transform: active ? "none" : "translateY(8px)",
          transition: `opacity 340ms ${EASE} ${active ? "140ms" : "0ms"}, transform 460ms ${EASE}`,
        }}
      >
        {text}
      </p>
    </div>
  );
}

/** Desktop (1920 artboard units): 3 × 2 grid of identical cells, centred on the headline + info panel. */
export const GRID_DESKTOP = { left: 747, top: 233, cols: 3, cellW: 360, cellH: 240, gap: 18, pad: 32, titleSize: 36, descSize: 21, indexSize: 22 };

/** Mobile (design units, 654 wide → scaled to the 327px column): one column of identical cells. */
export const GRID_MOBILE = { width: 654, cellH: 236, gap: 16, pad: 30, titleSize: 56, descSize: 26, indexSize: 24 };
