/**
 * Pulse "My Role" — bento grid of the six responsibility cards.
 *
 * Layout follows the editorial bento reference: tall cards on both sides
 * carrying a huge numeral, short cards with a big bold word, one dark
 * "highlighter" label card, and a large centre card showing the real Pulse
 * dashboard with floating UI pieces (cropped from the same screen — no
 * invented data).
 *
 * Hover (desktop) or tap (mobile) crossfades the title into the description;
 * nothing outside the hovered card moves. Everything is in fixed design
 * units; CaseStudyLayout / the mobile wrapper scale it.
 */
import type { CSSProperties } from "react";
import dashboard from "@/imports/Desktop-1/1aa2f24fef6f548ea9a27bf4d3e2503f891be76e.png";

const NAVY = "#14123c";
const P = "#5b0de6"; // Pulse purple
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// lavender take on the reference's three pink tones
const DEEP = "#e9ddfd";
const MID = "#f1eafe";
const LIGHT = "#f8f4ff";
const HOVER: Record<string, string> = { [DEEP]: "#e2d3fc", [MID]: "#ebe1fe", [LIGHT]: "#f2ebff" };

export type Variant = "tall" | "plain" | "dark" | "visual";
export type Cell = {
  x: number;
  y: number;
  w: number;
  h: number;
  variant: Variant;
  bg: string;
  align?: "left" | "right";
  /** title split into lines (e.g. "Product" / "& UX") */
  lines?: string[];
  titleSize: number;
  descSize: number;
  numeralSize?: number;
};

const PAD = 34;

/* ───────── dashboard crops (source image is 1448 × 1086) ───────── */
const SRC_W = 1448;
const SRC_H = 1086;
function Crop({ sx, sy, sw, sh, width, radius, style }: { sx: number; sy: number; sw: number; sh: number; width: number; radius: number; style: CSSProperties }) {
  const s = width / sw;
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        width,
        height: sh * s,
        borderRadius: radius,
        backgroundImage: `url(${dashboard})`,
        backgroundSize: `${SRC_W * s}px ${SRC_H * s}px`,
        backgroundPosition: `${-sx * s}px ${-sy * s}px`,
        backgroundColor: "#fff",
        boxShadow: "0 18px 40px rgba(40,16,110,0.16), 0 2px 6px rgba(40,16,110,0.06)",
        ...style,
      }}
    />
  );
}

function DashboardCollage({ w, h, active }: { w: number; h: number; active: boolean }) {
  const tabletW = w * 0.8;
  const lift = (px: number): CSSProperties => ({
    transform: active ? `translateY(${-px}px)` : "none",
    transition: `transform 520ms ${EASE}`,
  });
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* soft ring behind the device, like the reference's halo */}
      <div style={{ position: "absolute", left: w * 0.62 - h * 0.42, top: h * 0.66 - h * 0.42, width: h * 0.84, height: h * 0.84, borderRadius: "50%", background: "rgba(255,255,255,0.45)" }} />
      <div style={{ position: "absolute", left: w * 0.62 - h * 0.52, top: h * 0.66 - h * 0.52, width: h * 1.04, height: h * 1.04, borderRadius: "50%", boxShadow: "inset 0 0 0 2px rgba(91,13,230,0.10)" }} />
      {/* the device */}
      <img
        src={dashboard}
        alt=""
        style={{ position: "absolute", left: w * 0.27, top: h * 0.4, width: tabletW, height: tabletW * (SRC_H / SRC_W), filter: "drop-shadow(0 24px 40px rgba(40,16,110,0.22))", ...lift(4) }}
      />
      {/* floating UI pieces */}
      <Crop sx={333} sy={171} sw={365} sh={221} width={w * 0.36} radius={w * 0.025} style={{ left: w * 0.05, top: h * 0.58, ...lift(10) }} />
      <Crop sx={732} sy={432} sw={566} sh={272} width={w * 0.4} radius={w * 0.025} style={{ right: w * 0.04, top: h * 0.27, ...lift(8) }} />
    </div>
  );
}

/* ───────────────────────── card ───────────────────────── */

export function RoleCard({
  index,
  title,
  text,
  cell,
  active,
  handlers,
}: {
  index: number;
  title: string;
  text: string;
  cell: Cell;
  active: boolean;
  handlers: { onMouseEnter?: () => void; onMouseLeave?: () => void; onClick?: () => void };
}) {
  const { w, h, variant, bg, align = "left", titleSize, descSize, numeralSize = 170 } = cell;
  const lines = cell.lines ?? [title];
  const num = String(index + 1).padStart(2, "0");
  const right = align === "right";
  const top = variant === "visual";

  // title + description share one slot: bottom of the card (top for the visual card)
  const slot: CSSProperties = {
    position: "absolute",
    left: PAD,
    right: PAD,
    ...(top ? { top: PAD - 4 } : { bottom: PAD - 2 }),
    margin: 0,
    textAlign: right ? "right" : "left",
    pointerEvents: "none",
  };

  const titleStyle: CSSProperties = {
    ...slot,
    fontSize: titleSize,
    lineHeight: 1.02,
    fontWeight: 800,
    letterSpacing: `${-titleSize * 0.035}px`,
    color: NAVY,
    whiteSpace: "nowrap",
    opacity: active ? 0 : 1,
    transform: active ? "translateY(-10px)" : "translateY(0)",
    transition: `opacity 260ms ${EASE}, transform 380ms ${EASE}`,
  };

  return (
    <div
      {...handlers}
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: 32,
        overflow: "hidden",
        background: active ? HOVER[bg] ?? bg : bg,
        boxShadow: active
          ? `inset 0 0 0 2px rgba(91,13,230,0.2), 0 16px 36px rgba(91,13,230,0.14)`
          : `inset 0 0 0 1.5px rgba(91,13,230,0.06)`,
        transform: active ? "translateY(-3px)" : "none",
        transition: `background-color 320ms ${EASE}, box-shadow 320ms ${EASE}, transform 320ms ${EASE}`,
        cursor: "pointer",
        WebkitTapHighlightColor: "transparent",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {variant === "visual" && <DashboardCollage w={w} h={h} active={active} />}

      {/* index: huge numeral on tall cards, small label elsewhere */}
      {variant === "tall" ? (
        <p
          aria-hidden
          style={{
            position: "absolute",
            top: PAD - numeralSize * 0.14,
            left: PAD - numeralSize * 0.04,
            right: PAD - numeralSize * 0.04,
            margin: 0,
            textAlign: right ? "right" : "left",
            fontSize: numeralSize,
            lineHeight: 1,
            fontWeight: 800,
            letterSpacing: `${-numeralSize * 0.05}px`,
            color: P,
            pointerEvents: "none",
          }}
        >
          {num}
        </p>
      ) : (
        <p
          aria-hidden
          style={{
            position: "absolute",
            ...(top ? { right: PAD, top: PAD + 4 } : { top: PAD - 2, [right ? "right" : "left"]: PAD }),
            margin: 0,
            fontSize: 24,
            lineHeight: "28px",
            fontWeight: 700,
            letterSpacing: "0.5px",
            color: P,
            pointerEvents: "none",
            // short cards: the description needs the room, so the small index steps aside
            opacity: active && !top ? 0 : 1,
            transition: `opacity 240ms ${EASE}`,
          }}
        >
          {num}
        </p>
      )}

      {/* title */}
      {variant === "dark" ? (
        <p style={{ ...titleStyle, color: "#fff" }}>
          {lines.map((l, i) => (
            <span key={i} style={{ display: "table", background: NAVY, borderRadius: titleSize * 0.22, padding: `${titleSize * 0.1}px ${titleSize * 0.26}px ${titleSize * 0.13}px`, marginTop: i ? 6 : 0, marginLeft: -titleSize * 0.26 * 0.6 }}>
              {l}
            </span>
          ))}
        </p>
      ) : (
        <p style={titleStyle}>
          {lines.map((l, i) => (
            <span key={i} style={{ display: "block" }}>{l}</span>
          ))}
        </p>
      )}

      {/* description — fades in in the title's place */}
      <p
        style={{
          ...slot,
          ...(top ? { right: w * 0.5 } : {}),
          fontSize: descSize,
          lineHeight: 1.32,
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
// order matches MY_ROLE_AREAS: Research, Product & UX, UI Design, Prototyping, Collaboration, Iteration

/** Desktop (1920 artboard units). Left: tall + short · middle: dark label + big visual · right: tall + short. */
export const BENTO_DESKTOP = {
  left: 747,
  top: 176,
  width: 1116,
  height: 700,
  cells: [
    { x: 0, y: 0, w: 290, h: 430, variant: "tall", bg: DEEP, titleSize: 44, descSize: 27 },
    { x: 0, y: 448, w: 290, h: 252, variant: "plain", bg: LIGHT, lines: ["Product", "& UX"], titleSize: 50, descSize: 26 },
    { x: 308, y: 0, w: 446, h: 220, variant: "dark", bg: MID, titleSize: 54, descSize: 27 },
    { x: 308, y: 238, w: 446, h: 462, variant: "visual", bg: DEEP, titleSize: 54, descSize: 27 },
    { x: 772, y: 0, w: 344, h: 452, variant: "tall", bg: LIGHT, align: "right", titleSize: 44, descSize: 27 },
    { x: 772, y: 470, w: 344, h: 230, variant: "plain", bg: MID, titleSize: 54, descSize: 27 },
  ] as Cell[],
};

/** Mobile (design units, 654 wide → scaled to the 327px column). */
export const BENTO_MOBILE = {
  width: 654,
  height: 1296,
  cells: [
    { x: 0, y: 0, w: 318, h: 420, variant: "tall", bg: DEEP, titleSize: 50, descSize: 31 },
    { x: 336, y: 0, w: 318, h: 201, variant: "plain", bg: LIGHT, lines: ["Product", "& UX"], titleSize: 46, descSize: 27 },
    { x: 336, y: 219, w: 318, h: 201, variant: "dark", bg: MID, titleSize: 44, descSize: 26 },
    { x: 0, y: 438, w: 654, h: 430, variant: "visual", bg: DEEP, titleSize: 64, descSize: 32 },
    { x: 0, y: 886, w: 654, h: 196, variant: "plain", bg: LIGHT, align: "right", titleSize: 72, descSize: 32 },
    { x: 0, y: 1100, w: 654, h: 196, variant: "plain", bg: MID, titleSize: 72, descSize: 32 },
  ] as Cell[],
};
