import { useEffect, useRef, type MutableRefObject, type RefObject } from "react";
import starMap from "./heroStars.json";

/**
 * Transparent star layer over the hero poster (canvas; the photo itself is untouched).
 * (The sun of the wordmark now lives in the title itself — see FilmPlayer's SunI.)
 *  - Mouse (fine pointers only): real stars near the cursor (positions measured from the
 *    poster) brighten and glow, following the cursor smoothly, then ease back.
 * Positions are fractions of the poster frame, so it stays aligned at any size.
 * Pauses off-screen, in hidden tabs and while `active` is false; nothing animates
 * for reduced-motion users.
 */

type Kind = "wide" | "tall";
type Map = { w: number; h: number; hero: [number, number]; stars: [number, number, number][] };
const MAPS = starMap as unknown as Record<Kind, Map>;

export function HeroStars({
  kind,
  width,
  height,
  active,
  pointerArea,
  sparkle,
}: {
  kind: Kind;
  width: number;
  height: number;
  active: boolean;
  pointerArea: RefObject<HTMLElement>;
  /** true while the Play ring is hovered/focused: the cursor light rests (stars stay calm) */
  sparkle?: MutableRefObject<boolean>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !active || width <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const map = MAPS[kind];
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const k = width / map.w; // poster px -> css px
    const stars = map.stars.map(([x, y, b]) => ({ x: x * width, y: y * height, b, heat: 0 }));
    // pointer (fine pointers only)
    const interactive = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!interactive) return; // touch screens: nothing to draw
    const R = 250 * k; // reach of the cursor's light
    // the light follows movement: once the mouse rests for IDLE_MS the stars fade back on their own
    const IDLE_MS = 250;
    let lastMove = 0;
    let tx = -9999, ty = -9999, mx = -9999, my = -9999, strength = 0, targetStrength = 0;
    const area = pointerArea.current;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (mx < -999) { mx = tx; my = ty; }
      targetStrength = 1;
      lastMove = performance.now();
      wake();
    };
    const onLeave = () => { targetStrength = 0; wake(); };
    if (area) {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", onLeave);
    }

    let raf = 0;
    let visible = true;
    const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    const onVis = () => {};
    document.addEventListener("visibilitychange", onVis);

    function glow(x: number, y: number, r: number, color: string, alpha: number) {
      // soft, light-like falloff (no visible disc edge)
      const g = ctx!.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${color},${alpha})`);
      g.addColorStop(0.12, `rgba(${color},${alpha * 0.55})`);
      g.addColorStop(0.3, `rgba(${color},${alpha * 0.2})`);
      g.addColorStop(0.6, `rgba(${color},${alpha * 0.05})`);
      g.addColorStop(1, `rgba(${color},0)`);
      ctx!.fillStyle = g;
      ctx!.beginPath();
      ctx!.arc(x, y, r, 0, Math.PI * 2);
      ctx!.fill();
    }

    function frame(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      ctx!.clearRect(0, 0, width, height);
      ctx!.globalCompositeOperation = "lighter";

      // ── stars catching the cursor's light ──
      {
        if (targetStrength > 0 && now - lastMove > IDLE_MS) targetStrength = 0;
        strength += ((sparkle?.current ? 0 : targetStrength) - strength) * 0.1;
        mx += (tx - mx) * 0.16;
        my += (ty - my) * 0.16;
        for (const s of stars) {
          const d = Math.hypot(s.x - mx, s.y - my);
          const target = d < R ? strength * Math.pow(1 - d / R, 1.3) : 0;
          s.heat += (target - s.heat) * (target > s.heat ? 0.22 : 0.09); // quick to light, slow to fade
          if (s.heat > 0.01) {
            const h = s.heat;
            glow(s.x, s.y, (8 + 12 * s.b) * k * (1 + 0.9 * h), "214,226,255", 0.38 * h * (0.6 + 0.4 * s.b)); // soft halo
            glow(s.x, s.y, (2.6 + 2.6 * s.b) * k * (1 + 1.2 * h), "255,255,255", Math.min(1, 1.1 * h)); // bright core
          }
        }
      }
      ctx!.globalCompositeOperation = "source-over";
      // keep animating only while stars are lit or the cursor is over the sky
      if (targetStrength > 0 || strength > 0.01 || stars.some((s) => s.heat > 0.01)) raf = requestAnimationFrame(frame);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (area) {
        area.removeEventListener("pointermove", onMove);
        area.removeEventListener("pointerleave", onLeave);
      }
      ctx.clearRect(0, 0, width, height);
    };
  }, [kind, width, height, active, pointerArea, sparkle]);

  return <canvas ref={ref} aria-hidden style={{ position: "absolute", inset: 0, width, height, pointerEvents: "none" }} />;
}
