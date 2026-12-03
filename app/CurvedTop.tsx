import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * Curved light-to-dark section transition (homepage only), modelled on the
 * Aziz Khaldi reference: a wide elliptical hump in the dark section's colour
 * sits on top of the section's upper edge and SWELLS UPWARD with scroll, so
 * the dark section flows up over the light one.
 *
 * - Placed as the first child of a dark section. Zero-height wrapper, the SVG
 *   hangs above the section's top edge → no layout change.
 * - Scroll-scrubbed: height goes from a small resting arc to a tall dome
 *   while the section travels from the bottom of the viewport to past the top.
 *   power3.inOut timing (as in the reference) keeps it modest while the light
 *   content above is still on screen and lets it grow big as that leaves.
 *   A short catch-up (like GSAP scrub: 1) makes it feel fluid, not stepped.
 * - The ellipse is 120% of the width (as in the reference), so the hump is
 *   already slightly raised at the screen edges and highest in the middle.
 * - Desktop and mobile have their own proportions (not a scaled copy).
 * - `label`: an eyebrow just above the section. While the hump passes behind
 *   it, its colour switches to the footer's grey (#9ca3af), readable on both
 *   white and black; it returns to its own colour when uncovered.
 * - Reduced motion: the small resting arc only, no scroll link.
 */

type Variant = "desktop" | "mobile";

export const SHAPE: Record<Variant, { ratio: number; min: number; max: number; rest: number; peak: number }> = {
  // base hump height (px) = width × ratio, clamped; scale goes rest → peak
  desktop: { ratio: 0.032, min: 30, max: 64, rest: 0.4, peak: 6 },
  mobile: { ratio: 0.082, min: 26, max: 40, rest: 0.5, peak: 5 },
};

/** Scroll range: section top from the viewport bottom (0) to half a viewport above the top (1). */
export const END_ABOVE_TOP = 0.5;
/** Catch-up per frame toward the scroll target (scrub feel). */
export const CATCH_UP = 0.14;
const COVERED_LABEL = "#9ca3af";

/** Fixed SVG box height: tall enough for the dome at its peak (+1px overlap). */
export const boxHeight = (base: number, peak: number) => Math.ceil(base * peak) + 2;

/**
 * Elliptical cap of height h sitting on the bottom of a box of height boxH
 * (viewBox x 0–1000, y in px). The ellipse is 120% of the width (rx = 600), so
 * at the screen edges it is already ~55% of h up and it peaks in the middle.
 */
export function domePath(boxH: number, h: number) {
  const bottom = boxH - 1;
  if (h < 0.5) return "";
  const edgeY = (bottom - h * 0.5528).toFixed(2);
  return `M0 ${boxH} L0 ${edgeY} A600 ${h.toFixed(2)} 0 0 1 1000 ${edgeY} L1000 ${boxH} Z`;
}

export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function CurvedTop({
  variant,
  color = "#161616",
  label,
}: {
  variant: Variant;
  color?: string;
  label?: RefObject<HTMLElement | null>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const shape = SHAPE[variant];
  const [base, setBase] = useState(shape.min);
  const baseRef = useRef(base);
  baseRef.current = base;
  const scaleRef = useRef(shape.rest);

  // Hump size from the element's own (local, un-zoomed) width.
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setBase(Math.round(Math.min(shape.max, Math.max(shape.min, el.offsetWidth * shape.ratio))));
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
    // The SVG box never changes size (no layout shift); only the path is
    // redrawn at the current height, so the edge stays crisp at every frame.
    const boxH = boxHeight(baseRef.current, shape.peak);
    const setScale = (s: number) => {
      scaleRef.current = s;
      path.setAttribute("d", domePath(boxH, baseRef.current * s));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScale(shape.rest);
      return;
    }

    const labelEl = label?.current ?? null;
    const labelColor = labelEl ? getComputedStyle(labelEl).color : "";
    let covered = false;

    const target = () => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * (1 + END_ABOVE_TOP))));
      return shape.rest + (shape.peak - shape.rest) * easeInOutCubic(p);
    };

    let current = target();
    setScale(current);
    let raf = 0;

    const frame = () => {
      raf = 0;
      const t = target();
      current += (t - current) * CATCH_UP;
      if (Math.abs(t - current) < 0.002) current = t;
      setScale(current);

      if (labelEl) {
        const apex = svg.getBoundingClientRect().bottom - 1 - baseRef.current * current;
        const lr = labelEl.getBoundingClientRect();
        const now = apex < lr.top + lr.height / 2;
        if (now !== covered) {
          covered = now;
          labelEl.style.color = now ? COVERED_LABEL : labelColor;
        }
      }
      if (current !== t) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      if (labelEl) labelEl.style.color = labelColor;
    };
  }, [shape, label, base]);

  const boxH = boxHeight(base, shape.peak);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      style={{ position: "relative", width: "100%", height: 0, zIndex: 1, pointerEvents: "none", alignSelf: "stretch" }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 1000 ${boxH}`}
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: 0,
          bottom: -1,
          width: "100%",
          height: boxH,
          display: "block",
        }}
      >
        <path ref={pathRef} d={domePath(boxH, base * scaleRef.current)} fill={color} />
      </svg>
    </div>
  );
}
