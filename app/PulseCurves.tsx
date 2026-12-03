import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SHAPE, END_ABOVE_TOP, CATCH_UP, boxHeight, domePath, easeInOutCubic } from "./CurvedTop";

/**
 * Pulse case study: the homepage's curved section transition (CurvedTop) at
 * every boundary between a light section and Pulse's dark purple (#0C0425).
 *
 * Same geometry (elliptical cap, 120% of the width), same proportions
 * (desktop 3.2% / mobile 8.2% of the width), same scroll mapping, ease
 * (cubic in-out), resting arc and scrub catch-up as the homepage.
 *  - light → dark: a purple hump rises from the purple section's top edge
 *  - dark → light: the reverse — a hump in the light section's colour rises
 *    from its top edge into the purple above
 * "Subtle" for a case study: the hump grows to at most 3× its base (the
 * homepage goes to 6×), and never beyond the empty space above the boundary,
 * so it never covers text or images. Reduced motion: the small resting arc.
 *
 * The Figma artboards are not edited: purple blocks are found in the DOM and
 * the curves are drawn in a pointer-transparent overlay positioned on them.
 */

let PURPLE = "rgb(12, 4, 37)"; // the case study's dark colour (set per page)
let SKIP_IMAGE_EDGES = false; // per page: no curve where the light side is an image
const PEAK = 3;
const CLEAR = 10; // px kept free between a hump and the content above it

type Boundary = { el: HTMLElement; edge: "top" | "bottom"; color: string; left: number; width: number; maxH: number };

const bgOf = (el: Element | null) => {
  let x: Element | null = el;
  while (x) {
    const c = getComputedStyle(x).backgroundColor;
    if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c;
    x = x.parentElement;
  }
  return "rgb(255, 255, 255)";
};
const isPurple = (c: string) => c === PURPLE;

/**
 * Background colour painted at a page point, found geometrically (works for
 * points outside the viewport, unlike elementFromPoint): the smallest element
 * with an opaque background whose box contains the point.
 */
function colorAt(root: Element, x: number, y: number): { color: string; found: boolean } {
  let best: { area: number; color: string } | null = null;
  root.querySelectorAll("*").forEach((e) => {
    const c = getComputedStyle(e).backgroundColor;
    if (!c || c === "rgba(0, 0, 0, 0)" || c === "transparent" || /rgba\([^)]*, 0(\.\d+)?\)$/.test(c) && !/, 1\)$/.test(c)) return;
    const r = e.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return;
    const area = r.width * r.height;
    if (!best || area < best.area) best = { area, color: c };
  });
  if (best) return { color: (best as { color: string }).color, found: true };
  return { color: bgOf(root), found: y >= root.getBoundingClientRect().top && y <= root.getBoundingClientRect().bottom };
}

/** True if a large image (not an icon) covers the page point. */
function imageAt(root: Element, x: number, y: number) {
  return Array.from(root.querySelectorAll("img, picture, canvas, video")).some((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 200 && r.height > 120 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  });
}

/** Lowest bottom of real content (text, images, svg) above `y` within [x0, x1]. */
function contentBottomAbove(root: Element, y: number, x0: number, x1: number, skip: Element) {
  let best = -Infinity;
  const nodes = root.querySelectorAll("p, h1, h2, h3, h4, span, img, svg, button, a, li");
  nodes.forEach((n) => {
    if (skip.contains(n)) return;
    const r = n.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (r.bottom > y + 0.5 || r.right < x0 || r.left > x1) return;
    if (n.tagName === "SPAN" && !(n.textContent || "").trim()) return;
    if (r.bottom > best) best = r.bottom;
  });
  return best;
}

function findBoundaries(root: HTMLElement, variant: "desktop" | "mobile"): Boundary[] {
  const rootRect = root.getBoundingClientRect();
  const blocks = Array.from(root.querySelectorAll<HTMLElement>("*")).filter((e) => {
    if (!isPurple(getComputedStyle(e).backgroundColor)) return false;
    const r = e.getBoundingClientRect();
    return r.width >= rootRect.width * 0.95 && r.height > 120;
  });
  // keep outermost purple blocks only
  const outer = blocks.filter((b) => !blocks.some((o) => o !== b && o.contains(b)));
  const out: Boundary[] = [];
  const shape = SHAPE[variant];
  for (const b of outer) {
    const r = b.getBoundingClientRect();
    const base = Math.min(shape.max, Math.max(shape.min, r.width * shape.ratio));
    const x0 = r.left + r.width * 0.15;
    const x1 = r.right - r.width * 0.15;
    // light above → purple hump rising from the purple block's top
    const above = colorAt(root, r.left + r.width / 2, r.top - 4);
    if (above.found && !isPurple(above.color)) {
      const cb = contentBottomAbove(root, r.top, x0, x1, b);
      out.push({ el: b, edge: "top", color: PURPLE, left: r.left, width: r.width, maxH: Math.min(base * PEAK, r.top - cb - CLEAR) });
    }
    // light below → light hump rising from the light block's top into the purple
    const belowC = colorAt(root, r.left + r.width / 2, r.bottom + 4);
    const below = belowC.color;
    // Only where the light side is a flat colour: if it's painted by an image
    // (a picture/illustrated background), one-colour curve would leave a seam.
    if (belowC.found && !isPurple(below) && !(SKIP_IMAGE_EDGES && (imageAt(root, r.left + r.width / 2, r.bottom + 4) || imageAt(root, r.left + 8, r.bottom + 4)))) {
      const cb = contentBottomAbove(b, r.bottom, x0, x1, document.createElement("i"));
      out.push({ el: b, edge: "bottom", color: below, left: r.left, width: r.width, maxH: Math.min(base * PEAK, r.bottom - cb - CLEAR) });
    }
  }
  return out;
}

function Hump({ b, variant }: { b: Boundary; variant: "desktop" | "mobile" }) {
  const shape = SHAPE[variant];
  const base = Math.min(shape.max, Math.max(shape.min, b.width * shape.ratio));
  const peak = Math.max(shape.rest, Math.min(PEAK, b.maxH / base));
  const boxH = boxHeight(base, PEAK);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;
    const edgeY = () => {
      const r = b.el.getBoundingClientRect();
      return b.edge === "top" ? r.top : r.bottom;
    };
    const place = () => {
      const y = edgeY() + window.scrollY;
      wrap.style.transform = `translate3d(0, ${(y - boxH + 1).toFixed(1)}px, 0)`;
    };
    const setScale = (s: number) => path.setAttribute("d", domePath(boxH, base * s));
    const hide = b.maxH < base * shape.rest; // no room even for the resting arc
    if (hide) return;
    place();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScale(shape.rest);
      return;
    }
    const target = () => {
      const vh = window.innerHeight;
      const top = edgeY();
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * (1 + END_ABOVE_TOP))));
      return shape.rest + (peak - shape.rest) * easeInOutCubic(p);
    };
    let current = target();
    setScale(current);
    let raf = 0;
    const frame = () => {
      raf = 0;
      place();
      const t = target();
      current += (t - current) * CATCH_UP;
      if (Math.abs(t - current) < 0.002) current = t;
      setScale(current);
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
  }, [b, base, boxH, peak, shape]);

  return (
    <div
      ref={wrapRef}
      style={{ position: "absolute", top: 0, left: b.left, width: b.width, height: boxH, pointerEvents: "none" }}
    >
      <svg viewBox={`0 0 1000 ${boxH}`} preserveAspectRatio="none" style={{ display: "block", width: "100%", height: boxH }}>
        <path ref={pathRef} fill={b.color} />
      </svg>
    </div>
  );
}

export default function PulseCurves({
  dark = "rgb(12, 4, 37)",
  rootSelector = '[data-name="Desktop"], [data-name="Mobile"]',
  skipImageEdges = false,
}: { dark?: string; rootSelector?: string; skipImageEdges?: boolean } = {}) {
  PURPLE = dark;
  SKIP_IMAGE_EDGES = skipImageEdges;
  const [list, setList] = useState<{ variant: "desktop" | "mobile"; bounds: Boundary[] }>({ variant: "desktop", bounds: [] });

  useEffect(() => {
    let alive = true;
    const measure = () => {
      if (!alive) return;
      const root = document.querySelector<HTMLElement>(rootSelector);
      if (!root) return;
      const variant = window.innerWidth < 1024 ? "mobile" : "desktop";
      const bounds = findBoundaries(root, variant);
      setList((prev) => {
        const same =
          prev.variant === variant &&
          prev.bounds.length === bounds.length &&
          prev.bounds.every((p, i) => p.el === bounds[i].el && p.edge === bounds[i].edge && Math.abs(p.maxH - bounds[i].maxH) < 2 && Math.abs(p.width - bounds[i].width) < 1);
        return same ? prev : { variant, bounds };
      });
    };
    // measure once the artboard has laid out, again as images/reveals settle
    const timers = [300, 1200, 2500, 5000].map((t) => window.setTimeout(measure, t));
    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(measure, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      window.clearTimeout(rt);
      window.removeEventListener("resize", onResize);
    };
  }, [rootSelector]);

  return createPortal(
    <div aria-hidden style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 0, overflow: "visible", zIndex: 5, pointerEvents: "none" }}>
      {list.bounds.map((b, i) => (
        <Hump key={`${list.variant}-${i}-${b.edge}`} b={b} variant={list.variant} />
      ))}
    </div>,
    document.body
  );
}
