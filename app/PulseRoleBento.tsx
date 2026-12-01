/**
 * Pulse "My Role" — bento grid of the six responsibility cards.
 *
 * Each card shows only its title, big and bold. Hover (desktop) or tap
 * (mobile) crossfades the title into the description; nothing outside the
 * hovered card moves. Cards are designed in fixed "design units" and the mobile list is
 * the same design scaled down, so both stay in sync.
 */
import type { CSSProperties } from "react";

const NAVY = "#14123c";
const P = "#5b0de6"; // Pulse purple
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Kind = "research" | "product" | "ui" | "proto" | "collab" | "iteration";
const KINDS: Kind[] = ["research", "product", "ui", "proto", "collab", "iteration"];

// card surfaces: lavender family + two very soft warm whites (as in the reference)
const SURFACE: Record<Kind, [string, string]> = {
  research: ["#efe8fd", "#e8defd"],
  product: ["#fbf6f4", "#f6eefa"],
  ui: ["#efe8fd", "#e8defd"],
  proto: ["#f6eefb", "#efe4fb"],
  collab: ["#fcf7f0", "#f7eff6"],
  iteration: ["#efe8fd", "#e8defd"],
};


/* ───────────────────────── card ───────────────────────── */

export function RoleCard({
  index,
  title,
  text,
  w,
  h,
  active,
  titleSize = 64,
  descSize = 30,
  handlers,
}: {
  index: number;
  title: string;
  text: string;
  w: number;
  h: number;
  active: boolean;
  titleSize?: number;
  descSize?: number;
  handlers: { onMouseEnter?: () => void; onMouseLeave?: () => void; onClick?: () => void };
}) {
  const kind = KINDS[index];
  const [base, hover] = SURFACE[kind];
  const layer: CSSProperties = {
    position: "absolute",
    left: 44,
    right: 44,
    top: 0,
    bottom: 0,
    display: "flex",
    alignItems: "center",
    margin: 0,
    pointerEvents: "none",
  };
  return (
    <div
      {...handlers}
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: 30,
        overflow: "hidden",
        background: active ? hover : base,
        // interactive hint: faint purple inner ring, stronger + soft depth on hover
        boxShadow: active
          ? `inset 0 0 0 2px rgba(91,13,230,0.22), 0 14px 34px rgba(91,13,230,0.13)`
          : `inset 0 0 0 1.5px rgba(91,13,230,0.07)`,
        transform: active ? "translateY(-3px)" : "none",
        transition: `background-color 320ms ${EASE}, box-shadow 320ms ${EASE}, transform 320ms ${EASE}`,
        cursor: "pointer",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {/* title — fades out on hover */}
      <p
        style={{
          ...layer,
          fontSize: titleSize,
          lineHeight: 1.05,
          fontWeight: 800,
          letterSpacing: `${-titleSize * 0.035}px`,
          color: NAVY,
          whiteSpace: "nowrap",
          opacity: active ? 0 : 1,
          transform: active ? "translateY(-10px)" : "translateY(0)",
          transition: `opacity 260ms ${EASE}, transform 380ms ${EASE}`,
        }}
      >
        {title}
      </p>
      {/* description — fades in in its place */}
      <p
        style={{
          ...layer,
          fontSize: descSize,
          lineHeight: 1.35,
          fontWeight: 500,
          letterSpacing: "-0.2px",
          color: NAVY,
          opacity: active ? 1 : 0,
          transform: active ? "translateY(0)" : "translateY(10px)",
          transition: `opacity 320ms ${EASE} ${active ? "90ms" : "0ms"}, transform 380ms ${EASE}`,
        }}
      >
        {text}
      </p>
    </div>
  );
}

/* ───────────────────────── layouts ───────────────────────── */

/** Desktop bento (1920 artboard units): long titles get the wide cards. */
export const BENTO_DESKTOP = {
  left: 747,
  top: 190,
  width: 1116,
  rowH: 206,
  gap: 18,
  // [x, row, w]: Research | Product & UX,  UI Design | Prototyping,  Collaboration | Iteration
  cells: [
    [0, 0, 456],
    [474, 0, 642],
    [0, 1, 456],
    [474, 1, 642],
    [0, 2, 642],
    [660, 2, 456],
  ] as [number, number, number][],
};
