import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Footer entrance curve (homepage only), as on the Aziz Khaldi reference:
 * the light page above hangs down into the dark footer as a wide, smooth
 * elliptical edge with a soft dark shadow beneath it. As you scroll to the
 * end of the page the light edge retracts and flattens (shadow with it),
 * so the dark footer rises into place.
 *
 * - First child of the footer: zero-height wrapper + an overflow-clipped box
 *   starting at the footer's top edge, so nothing above the footer is ever
 *   covered and the layout doesn't change.
 * - The ellipse is 144% of the width (120% of 120%, as in the reference), so
 *   the edge is wide and only gently curved, highest at the sides.
 * - Crisp at every frame and no layout shift: the SVG boxes never change
 *   size; only the curve's path (and its drop shadow) is redrawn each frame,
 *   so the edge is re-rendered, never stretched as a bitmap.
 * - Progress runs from the footer entering the viewport to the end of the
 *   page, so it always finishes flat at the bottom.
 * - Desktop and mobile have their own depth (share of width) and shadow.
 * - Reduced motion: flat (no curve), nothing animates.
 */

type Variant = "desktop" | "mobile";

const SHAPE: Record<Variant, { ratio: number; min: number; max: number; shadowY: number; shadowBlur: number }> = {
  desktop: { ratio: 0.2, min: 180, max: 340, shadowY: 60, shadowBlur: 50 },
  mobile: { ratio: 0.36, min: 110, max: 170, shadowY: 34, shadowBlur: 30 },
};
const SHADOW_ALPHA = 0.75;
/** Catch-up per frame toward the scroll target (scrub feel, like the reference). */
const CATCH_UP = 0.16;

/**
 * Light region above the lower half of an ellipse 144% of the width
 * (rx = 720 of a 1000-wide viewBox, y in px) whose bottom hangs d px into the
 * footer: at the screen edges it still hangs ~72% of d.
 */
function hangPath(d: number) {
  if (d < 0.5) return "";
  const edgeY = (d * 0.7194).toFixed(2);
  return `M0 0 L0 ${edgeY} A720 ${d.toFixed(2)} 0 0 0 1000 ${edgeY} L1000 0 Z`;
}

export default function FooterCurve({ variant, light = "#ffffff" }: { variant: Variant; light?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const shape = SHAPE[variant];
  const [depth, setDepth] = useState(shape.min);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setDepth(Math.round(Math.min(shape.max, Math.max(shape.min, el.offsetWidth * shape.ratio))));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shape]);

  useEffect(() => {
    const el = wrapRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!el || !svg || !path) return;

    // amount 1 = full hanging curve, 0 = flat (gone)
    const apply = (amount: number) => {
      const d = depth * amount; // how far the light edge hangs into the footer at the centre
      path.setAttribute("d", hangPath(d));
      svg.style.filter =
        amount <= 0.001
          ? "none"
          : `drop-shadow(0 ${(shape.shadowY * amount).toFixed(1)}px ${(shape.shadowBlur * amount).toFixed(1)}px rgba(0,0,0,${(SHADOW_ALPHA * Math.min(1, amount * 1.6)).toFixed(3)}))`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(0);
      return;
    }

    const target = () => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const maxScroll = document.documentElement.scrollHeight - vh;
      const topAtEnd = top + window.scrollY - maxScroll; // where the footer top sits once the page is fully scrolled
      const range = vh - topAtEnd;
      const p = range <= 1 ? 1 : Math.min(1, Math.max(0, (vh - top) / range));
      return (1 - p) * (1 - p); // ease-out retraction (power1.out on a 1 → 0 scale)
    };

    let current = target();
    apply(current);
    let raf = 0;
    const frame = () => {
      raf = 0;
      const t = target();
      current += (t - current) * CATCH_UP;
      if (Math.abs(t - current) < 0.0015) current = t;
      apply(current);
      if (current !== t) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [depth, shape]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      style={{ position: "relative", width: "100%", height: 0, zIndex: 1, pointerEvents: "none", alignSelf: "stretch" }}
    >
      {/* Fixed-size clip box at the footer's top edge: curve + room for its shadow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: depth + shape.shadowY + shape.shadowBlur * 1.5,
          overflow: "hidden",
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 1000 ${depth + 2}`}
          preserveAspectRatio="none"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: depth + 2, display: "block", overflow: "visible" }}
        >
          <path ref={pathRef} d={hangPath(depth)} fill={light} />
        </svg>
      </div>
    </div>
  );
}
