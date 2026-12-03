import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Curved light-to-dark section transition (homepage only).
 *
 * Placed as the FIRST child of a dark section. It paints the light page
 * colour over the dark section's top corners so the section's top edge
 * becomes one wide, smooth dome spanning the full width. Its apex sits exactly
 * on the section's original top edge, so nothing above it is covered and
 * no layout changes (zero-height wrapper, absolutely positioned SVG).
 *
 * Scroll-driven: while the section enters the viewport, the edge starts as a
 * flat, slightly lowered line and swells upward into the full dome, tied
 * directly to scroll position (no easing lag, reverses when scrolling back).
 * Reduced motion → the finished dome, no scroll link.
 *
 * Desktop and mobile use different proportions, not a scaled-down copy:
 *   desktop  height 7.5% of the section width, broad flat-topped dome
 *   mobile   height 9% of the width, rounder dome (control points further in)
 * Height is measured from the element's own width in its local CSS pixels, so
 * it is correct inside the homepage's `zoom`-upscaled sections too.
 */

type Variant = "desktop" | "mobile";

const SHAPE: Record<Variant, { ratio: number; min: number; max: number; ctrl: number }> = {
  desktop: { ratio: 0.075, min: 56, max: 150, ctrl: 0.2 },
  mobile: { ratio: 0.09, min: 28, max: 64, ctrl: 0.3 },
};

/** Fraction of the full height the whole edge is lowered by before the swell starts. */
const START_DROP = 0.25;
/** Scroll distance (as a share of the viewport height) over which the swell plays. */
const SWELL_RANGE = 0.5;

function pathFor(p: number, ctrl: number) {
  // viewBox 0 0 1000 100 — y in % of the curve height.
  const apex = START_DROP * 100 * (1 - p); // centre rises from 25 → 0
  const edge = START_DROP * 100 + (100 - START_DROP * 100) * p; // edges fall from 25 → 100
  const c1 = 1000 * ctrl;
  const c2 = 1000 * (1 - ctrl);
  // Light fill = everything above the curve.
  return `M0 0H1000V${edge.toFixed(2)}C${c2} ${apex.toFixed(2)} ${c1} ${apex.toFixed(2)} 0 ${edge.toFixed(2)}Z`;
}

export default function CurvedTop({ variant, light = "#ffffff" }: { variant: Variant; light?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const shape = SHAPE[variant];
  const [height, setHeight] = useState(shape.min);

  // Curve height from the element's own (local, un-zoomed) width.
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.offsetWidth;
      setHeight(Math.round(Math.min(shape.max, Math.max(shape.min, w * shape.ratio))));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shape]);

  // Scroll-linked shape. Writes the path directly — no React re-render per frame.
  useEffect(() => {
    const el = wrapRef.current;
    const path = pathRef.current;
    if (!el || !path) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      path.setAttribute("d", pathFor(1, shape.ctrl));
      return;
    }
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * SWELL_RANGE)));
      if (Math.abs(p - last) < 0.001) return;
      last = p;
      path.setAttribute("d", pathFor(p, shape.ctrl));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shape]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      style={{ position: "relative", width: "100%", height: 0, zIndex: 1, pointerEvents: "none", alignSelf: "stretch" }}
    >
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        style={{ position: "absolute", top: -1, left: 0, width: "100%", height: height + 1, display: "block" }}
      >
        <path ref={pathRef} d={pathFor(0, shape.ctrl)} fill={light} />
      </svg>
    </div>
  );
}
