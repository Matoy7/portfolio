import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";

/**
 * Case-study page curtain — the Aziz Khaldi reference's route transition
 * ("Hello!" on reload there), showing the case study's name instead.
 *
 *   cover():  a near-black curtain rises from below the viewport with a convex,
 *             curved top edge until it fills the screen; the name fades in.
 *   reveal(): after a short hold the curtain travels up and off the screen; its
 *             curved bottom edge flattens as it goes, uncovering the new page;
 *             the name drifts up 50px, shrinks to 0.9 and fades.
 *
 * Geometry, timings and easing follow the reference (Next.js + Framer Motion):
 * SVG fixed at top −300px, height 100vh + 600px; curve heights 300 (desktop) /
 * 100 (mobile); 0.75s with cubic-bezier(0.76, 0, 0.24, 1); reveal delayed 0.35s;
 * label in 0.3s (delay 0.1s), label out 0.5s (delay 0.3s).
 * Everything is driven by requestAnimationFrame (no animation library), and the
 * SVG path is recomputed every frame, so the curves stay crisp.
 */

export type CurtainHandle = {
  cover: (label: string) => Promise<void>;
  reveal: () => Promise<void>;
};

const BG = "#111111";
const EASE_CURVE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const MOVE_MS = 750;
const REVEAL_DELAY_MS = 350;
const LABEL_IN_MS = 300;
const LABEL_IN_DELAY_MS = 100;
const LABEL_OUT_MS = 500;
const LABEL_OUT_DELAY_MS = 300;

/** cubic-bezier(x1, y1, x2, y2) easing, solved for x with Newton + bisection. */
function bezier([x1, y1, x2, y2]: [number, number, number, number]) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-5) break;
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    if (t < 0 || t > 1 || Math.abs(sx(t) - x) > 1e-3) {
      let lo = 0, hi = 1;
      t = x;
      for (let i = 0; i < 30; i++) {
        const v = sx(t);
        if (Math.abs(v - x) < 1e-5) break;
        if (v < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
    }
    return sy(t);
  };
}
const ease = bezier(EASE_CURVE);

/** Run a 0→1 progress over `ms` after `delay`, calling `step` each frame. */
function tween(ms: number, delay: number, step: (p: number) => void) {
  return new Promise<void>((resolve) => {
    const start = performance.now() + delay;
    const frame = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / ms));
      step(t);
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

type Phase = "idle" | "covering" | "covered" | "revealing";

const PageCurtain = forwardRef<CurtainHandle, { initialLabel?: string | null }>(function PageCurtain({ initialLabel }, ref) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>(initialLabel ? "covered" : "idle");
  const [label, setLabel] = useState(initialLabel ?? "");

  /**
   * Draw the curtain. `top` = the SVG's top in px (reference: 100vh parked
   * below, −300 covering, −100vh gone). `bulge` 1 = curved bottom edge
   * (reference initialPath), 0 = flat bottom edge (targetPath).
   */
  const draw = useCallback((top: number, bulge: number) => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const mobile = W < 768;
    const edge = mobile ? 100 : 300;
    const ctrl = mobile ? 450 : 600;
    const bottom = H + 300 * bulge;
    const bottomCtrl = H + ctrl * bulge;
    svg.style.transform = `translate3d(0, ${(top + 300).toFixed(2)}px, 0)`; // element sits at top:-300
    svg.setAttribute("viewBox", `0 0 ${W} ${H + 600}`);
    path.setAttribute(
      "d",
      `M0 ${edge} Q${W / 2} 0 ${W} ${edge} L${W} ${bottom.toFixed(2)} Q${W / 2} ${bottomCtrl.toFixed(2)} 0 ${bottom.toFixed(2)} L0 0 Z`
    );
  }, []);

  const drawLabel = (opacity: number, y: number, scale: number) => {
    const el = labelRef.current;
    if (!el) return;
    el.style.opacity = String(opacity);
    el.style.transform = `translate(-50%, calc(-50% + ${y.toFixed(2)}px)) scale(${scale.toFixed(4)})`;
  };

  // Initial state (direct load of a case study URL): fully covered, label shown
  // — before the first paint, so the page never flashes through.
  useLayoutEffect(() => {
    if (phase === "covered") {
      draw(-300, 1);
      drawLabel(1, 0, 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reveal = useCallback(async () => {
    setPhase("revealing");
    const H = window.innerHeight;
    await Promise.all([
      tween(MOVE_MS, REVEAL_DELAY_MS, (t) => {
        const e = ease(t);
        draw(-300 + (-H + 300) * e, 1 - e);
      }),
      tween(LABEL_OUT_MS, LABEL_OUT_DELAY_MS, (t) => {
        const e = ease(t);
        drawLabel(1 - e, -50 * e, 1 - 0.1 * e);
      }),
    ]);
    setPhase("idle");
  }, [draw]);

  const cover = useCallback(
    async (text: string) => {
      setLabel(text);
      setPhase("covering");
      // wait one frame so the overlay is mounted and visible
      await new Promise((r) => requestAnimationFrame(() => r(null)));
      const H = window.innerHeight;
      drawLabel(0, 0, 1);
      draw(H, 1);
      await Promise.all([
        tween(MOVE_MS, 0, (t) => draw(H + (-300 - H) * ease(t), 1)),
        tween(LABEL_IN_MS, LABEL_IN_DELAY_MS, (t) => drawLabel(ease(t), 0, 1)),
      ]);
      setPhase("covered");
    },
    [draw]
  );

  useImperativeHandle(ref, () => ({ cover, reveal }), [cover, reveal]);

  // fetch the label's font up front, so it is ready before the first curtain
  useEffect(() => {
    document.fonts?.load("600 64px 'Curtain Inter'", "Pulse Alma Curio").catch(() => undefined);
  }, []);

  // <html data-curtain="covered"> while the page underneath can't be seen yet, so
  // entrance animations (e.g. the Pulse Hero charts) can wait for it (useCurtainClear)
  useEffect(() => {
    const root = document.documentElement;
    if (phase === "covering" || phase === "covered") {
      root.dataset.curtain = "covered";
      return;
    }
    if (phase === "revealing") {
      const t = setTimeout(() => delete root.dataset.curtain, REVEAL_DELAY_MS + MOVE_MS * 0.45);
      return () => clearTimeout(t);
    }
    delete root.dataset.curtain;
  }, [phase]);

  // Keep the curtain sized to the viewport while it's covering the screen.
  useEffect(() => {
    if (phase !== "covered") return;
    const onResize = () => draw(-300, 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [phase, draw]);

  if (phase === "idle") return null;

  return (
    <div
      aria-hidden={phase === "revealing"}
      role="status"
      aria-live="polite"
      className="page-curtain"
      style={{ position: "fixed", inset: 0, zIndex: 1000, pointerEvents: phase === "revealing" ? "none" : "auto", overflow: "hidden" }}
    >
      <svg
        ref={svgRef}
        preserveAspectRatio="none"
        style={{
          position: "fixed",
          top: -300,
          left: 0,
          width: "100vw",
          height: "calc(100vh + 600px)",
          pointerEvents: "none",
          willChange: "transform",
          transform: "translate3d(0, 100vh, 0)",
        }}
      >
        <path ref={pathRef} fill={BG} />
      </svg>
      <div
        ref={labelRef}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0,
          color: "#ffffff",
          fontFamily: "'Curtain Inter', Inter, sans-serif",
          fontWeight: 600,
          fontSize: "clamp(36px, 4.2vw, 64px)",
          letterSpacing: "-0.02em",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        {label}
      </div>
    </div>
  );
});

export default PageCurtain;

/** true once no curtain hides the page */
export function useCurtainClear() {
  const read = () => typeof document === "undefined" || document.documentElement.dataset.curtain !== "covered";
  const [clear, setClear] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setClear(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-curtain"] });
    setClear(read());
    return () => mo.disconnect();
  }, []);
  return clear;
}
