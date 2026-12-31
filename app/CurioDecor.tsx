import { useId } from "react";

/**
 * Curio's background decorations (blobs, clouds, dots, stars, dashed trails),
 * drawn inline as SVG so each piece can be animated on its own (see CurioMotion).
 * The shapes are traced 1:1 from the original artwork; nothing is redrawn.
 *
 * A dashed trail keeps its original dash shapes; it is revealed by a mask: a
 * stroke along the trail's own centreline whose stroke-dashoffset is animated,
 * so the dashes appear progressively along the curve.
 */
export type DecorItem = {
  k: "blob" | "trail" | "cloud" | "dot" | "star";
  d: string;
  fill: string;
  cx: number;
  cy: number;
  line?: string; // trail centreline
  w?: number; // mask stroke width
  star?: number; // index of the star at the trail's end
  afterTrail?: boolean;
};
export type DecorData = { w: number; h: number; items: DecorItem[] };

export function CurioDecor({ data: raw, className, fit }: { data: unknown; className?: string; fit: "stretch" | "cover" }) {
  const data = raw as DecorData;
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden
      className={className}
      viewBox={`0 0 ${data.w} ${data.h}`}
      preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "none"}
      data-curio-decor=""
    >
      <defs>
        {data.items.map((it, i) =>
          it.k === "trail" && it.line ? (
            <mask key={i} id={`${uid}-t${i}`} maskUnits="userSpaceOnUse" x={-50} y={-50} width={data.w + 100} height={data.h + 100}>
              <path className="decor-trail-mask" d={it.line} fill="none" stroke="#fff" strokeWidth={it.w} strokeLinecap="butt" strokeLinejoin="round" pathLength={1} />
            </mask>
          ) : null,
        )}
      </defs>
      {data.items.map((it, i) => (
        <path
          key={i}
          d={it.d}
          fill={it.fill}
          data-decor={it.k}
          data-decor-index={i}
          {...(it.k === "trail" && it.line ? { mask: `url(#${uid}-t${i})`, "data-star": it.star ?? "" } : {})}
          {...(it.afterTrail ? { "data-after-trail": "" } : {})}
          style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
        />
      ))}
    </svg>
  );
}
