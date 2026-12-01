/**
 * Pulse "My Role" — bento grid of the six responsibility cards.
 *
 * Each card shows its title + a small illustration that represents the
 * responsibility (drawn as inline SVG, Pulse palette only). Hover (desktop)
 * or tap (mobile) reveals the description; nothing outside the hovered card
 * moves. Cards are designed in fixed "design units" and the mobile list is
 * the same design scaled down, so both stay in sync.
 */
import type { CSSProperties, ReactNode } from "react";

const NAVY = "#14123c";
const DESC = "#4b4870";
const P = "#5b0de6"; // Pulse purple
const P2 = "#8b6cf6";
const P3 = "#b9a2fa";
const P4 = "#d9ccfc";
const P5 = "#ece4fe";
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

const abs = (s: CSSProperties): CSSProperties => ({ position: "absolute", ...s });

/* ───────────────────────── illustrations ───────────────────────── */

function ResearchArt() {
  return (
    <svg width="270" height="186" viewBox="0 0 270 186" aria-hidden>
      {[40, 58, 74, 96].map((h, i) => (
        <rect key={i} x={i * 26} y={96 - h} width="18" height={h} rx="4" fill={[P4, P3, P2, "#7448f0"][i]} />
      ))}
      <circle cx="212" cy="52" r="40" fill="none" stroke={P5} strokeWidth="18" />
      <circle cx="212" cy="52" r="40" fill="none" stroke={P2} strokeWidth="18" strokeDasharray="188 252" strokeLinecap="round" transform="rotate(-90 212 52)" />
      {[110, 150].map((y) => (
        <g key={y}>
          <rect x="0" y={y} width="270" height="30" rx="11" fill="#fff" opacity="0.9" />
          <circle cx="20" cy={y + 15} r="7" fill={P4} />
          <rect x="38" y={y + 11} width="120" height="8" rx="4" fill={P4} />
        </g>
      ))}
    </svg>
  );
}

function FlowArt() {
  return (
    <svg width="380" height="84" viewBox="0 0 380 84" aria-hidden>
      <path d="M78 24 C112 24 114 58 148 58" fill="none" stroke={P2} strokeWidth="2.5" />
      <path d="M232 58 C266 58 268 18 302 18" fill="none" stroke={P2} strokeWidth="2.5" />
      <rect x="0" y="8" width="78" height="32" rx="10" fill={P4} />
      <rect x="12" y="19" width="40" height="5" rx="2.5" fill="#fff" />
      <rect x="12" y="28" width="28" height="5" rx="2.5" fill="#fff" opacity="0.8" />
      <rect x="148" y="42" width="84" height="34" rx="10" fill={P} />
      <rect x="162" y="53" width="44" height="5" rx="2.5" fill="#fff" />
      <rect x="162" y="62" width="30" height="5" rx="2.5" fill="#fff" opacity="0.7" />
      <rect x="302" y="2" width="78" height="32" rx="10" fill={P4} />
      <rect x="314" y="13" width="40" height="5" rx="2.5" fill="#fff" />
      <rect x="314" y="22" width="28" height="5" rx="2.5" fill="#fff" opacity="0.8" />
      <circle cx="141" cy="58" r="5" fill={P} />
      <circle cx="239" cy="58" r="5" fill={P} />
    </svg>
  );
}

function PhoneArt() {
  return (
    <svg width="300" height="290" viewBox="0 0 300 290" aria-hidden>
      <circle cx="150" cy="170" r="150" fill={P4} opacity="0.75" />
      <g transform="translate(40 18)">
        <rect width="224" height="300" rx="36" fill="#1d1846" />
        <rect x="8" y="8" width="208" height="300" rx="29" fill="#2a2460" />
        <rect x="78" y="17" width="68" height="17" rx="8.5" fill="#0e0b26" />
        <text x="28" y="31" fill="#fff" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">9:41</text>
        <rect x="22" y="52" width="68" height="50" rx="11" fill="#4a4294" />
        <rect x="30" y="62" width="40" height="6" rx="3" fill="#8c84cf" />
        <rect x="30" y="74" width="28" height="6" rx="3" fill="#8c84cf" />
        <rect x="100" y="52" width="104" height="74" rx="13" fill={P2} />
        <path d="M110 104 C124 84 136 112 152 96 S182 80 194 90" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="152" cy="96" r="5" fill="#fff" stroke={P2} strokeWidth="2" />
        <rect x="22" y="112" width="68" height="44" rx="11" fill="#4a4294" />
        <circle cx="40" cy="134" r="8" fill="#8c84cf" />
        <rect x="22" y="166" width="68" height="44" rx="11" fill="#3a3480" />
        <rect x="100" y="136" width="104" height="74" rx="13" fill="#3a3480" />
      </g>
    </svg>
  );
}

function Swatches() {
  return (
    <svg width="208" height="44" viewBox="0 0 208 44" aria-hidden>
      {[P, P2, P4, "#f7efdd"].map((c, i) => (
        <rect key={c} x={i * 54} y="0" width="44" height="44" rx="11" fill={c} />
      ))}
    </svg>
  );
}

function ScreensArt() {
  const screen = (x: number, y: number, w: number, h: number, main: boolean) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="16" fill="#fff" stroke={main ? P3 : P4} strokeWidth={main ? 2.5 : 2} />
      {main ? (
        <>
          <rect x={x + 14} y={y + 34} width={w - 28} height="58" rx="10" fill={P2} />
          <path d={`M${x + w / 2 - 9} ${y + 51} L${x + w / 2 + 12} ${y + 63} L${x + w / 2 - 9} ${y + 75} Z`} fill="#fff" />
          <rect x={x + 14} y={y + 104} width={w - 40} height="7" rx="3.5" fill={P4} />
          <rect x={x + 14} y={y + 118} width={w - 60} height="7" rx="3.5" fill={P5} />
        </>
      ) : (
        <>
          <rect x={x + 12} y={y + 22} width={w - 24} height="26" rx="7" fill={P5} />
          <rect x={x + 12} y={y + 58} width={w - 30} height="6" rx="3" fill={P4} />
          <rect x={x + 12} y={y + 72} width={w - 40} height="6" rx="3" fill={P5} />
          <rect x={x + 12} y={y + 86} width={w - 34} height="6" rx="3" fill={P5} />
        </>
      )}
      <rect x={x + w / 2 - 16} y={y + 10} width="32" height="6" rx="3" fill={P5} />
    </g>
  );
  return (
    <svg width="300" height="176" viewBox="0 0 300 176" aria-hidden>
      {screen(4, 34, 110, 160, false)}
      {screen(186, 34, 110, 160, false)}
      {screen(80, 6, 140, 190, true)}
    </svg>
  );
}

function AvatarsArt() {
  const fills = [P3, P4, P2];
  return (
    <svg width="262" height="72" viewBox="0 0 262 72" aria-hidden>
      {fills.map((f, i) => {
        const cx = 36 + i * 56;
        return (
          <g key={i}>
            <circle cx={cx} cy="36" r="33" fill={f} stroke="#fff" strokeWidth="4" />
            <circle cx={cx} cy="29" r="11" fill="#fff" opacity="0.92" />
            <path d={`M${cx - 19} 56 C${cx - 15} 42 ${cx + 15} 42 ${cx + 19} 56`} fill="#fff" opacity="0.92" />
          </g>
        );
      })}
      <circle cx="210" cy="36" r="33" fill={P5} stroke="#fff" strokeWidth="4" />
      <text x="210" y="44" textAnchor="middle" fill={P} fontSize="22" fontWeight="600" fontFamily="Inter, sans-serif">+3</text>
    </svg>
  );
}

function GrowthArt() {
  return (
    <svg width="310" height="137" viewBox="0 0 340 150" aria-hidden>
      <path d="M0 140 C60 132 90 96 140 102 S220 78 258 64 S310 30 334 14 L334 150 L0 150 Z" fill={P} opacity="0.10" />
      <path d="M0 140 C60 132 90 96 140 102 S220 78 258 64 S310 30 334 14" fill="none" stroke={P2} strokeWidth="3" strokeLinecap="round" />
      {[
        [140, 102],
        [258, 64],
        [334, 14],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" fill="#fff" stroke={P2} strokeWidth="3" />
      ))}
    </svg>
  );
}

function MiniBars() {
  return (
    <svg width="96" height="56" viewBox="0 0 96 56" aria-hidden>
      {[22, 32, 42, 54].map((h, i) => (
        <rect key={i} x={i * 25} y={56 - h} width="17" height={h} rx="3.5" fill={[P4, P3, P2, "#7448f0"][i]} />
      ))}
    </svg>
  );
}

/** Visual pieces per card: `keep` stays visible when the description shows; `yield` fades away to make room for it. */
function Art({ kind, w, h }: { kind: Kind; w: number; h: number }): { keep?: ReactNode; yield?: ReactNode } {
  switch (kind) {
    case "research":
      return { keep: <div style={abs({ right: 40, top: 14 })}><ResearchArt /></div> };
    case "product":
      return { yield: <div style={abs({ right: 36, bottom: 32 })}><FlowArt /></div> };
    case "ui":
      return {
        keep: <div style={abs({ right: 24, top: 6 })}><PhoneArt /></div>,
        yield: <div style={abs({ left: 40, bottom: 30 })}><Swatches /></div>,
      };
    case "proto":
      return { yield: <div style={abs({ right: w > 560 ? 40 : (w - 300) / 2, bottom: h > 220 ? -26 : -78 })}><ScreensArt /></div> };
    case "collab":
      return { yield: <div style={abs({ left: 36, bottom: 30 })}><AvatarsArt /></div> };
    case "iteration":
      return {
        keep: <div style={abs({ right: 34, bottom: 24 })}><GrowthArt /></div>,
        yield: <div style={abs({ left: 40, bottom: 30 })}><MiniBars /></div>,
      };
  }
}

/* ───────────────────────── card ───────────────────────── */

export function RoleCard({
  index,
  title,
  text,
  w,
  h,
  active,
  titleSize = 46,
  descSize = 24,
  descWidth,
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
  descWidth: number;
  handlers: { onMouseEnter?: () => void; onMouseLeave?: () => void; onClick?: () => void };
}) {
  const kind = KINDS[index];
  const [base, hover] = SURFACE[kind];
  const art = Art({ kind, w, h });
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
      {/* illustration */}
      <div aria-hidden style={{ position: "absolute", inset: 0, transform: active ? "translateY(-4px)" : "none", transition: `transform 420ms ${EASE}` }}>
        {art.keep}
        {art.yield && <div style={{ position: "absolute", inset: 0, opacity: active ? 0.12 : 1, transition: `opacity 260ms ${EASE}` }}>{art.yield}</div>}
      </div>

      {/* text */}
      <p style={abs({ left: 40, top: 30, margin: 0, fontSize: titleSize, lineHeight: `${Math.round(titleSize * 1.17)}px`, fontWeight: 400, letterSpacing: "-0.6px", color: NAVY, whiteSpace: "nowrap" })}>{title}</p>
      <p
        style={abs({
          left: 40,
          top: 30 + Math.round(titleSize * 1.17) + 10,
          width: descWidth,
          margin: 0,
          fontSize: descSize,
          lineHeight: `${Math.round(descSize * 1.36)}px`,
          color: DESC,
          opacity: active ? 1 : 0,
          transform: active ? "translateY(0)" : "translateY(8px)",
          transition: `opacity 320ms ${EASE} ${active ? "60ms" : "0ms"}, transform 380ms ${EASE}`,
          pointerEvents: "none",
        })}
      >
        {text}
      </p>
    </div>
  );
}

/* ───────────────────────── layouts ───────────────────────── */

/** Desktop bento (1920 artboard units): 3 rows, wide/narrow alternating like the reference. */
export const BENTO_DESKTOP = {
  left: 747,
  top: 190,
  width: 1116,
  rowH: 206,
  gap: 18,
  // [x, y-row, w] per card; rows: research|product, ui|proto, collab|iteration
  cells: [
    [0, 0, 642],
    [660, 0, 456],
    [0, 1, 642],
    [660, 1, 456],
    [0, 2, 456],
    [474, 2, 642],
  ] as [number, number, number][],
};
