import { useEffect, useRef, type MutableRefObject, type RefObject } from "react";
import starMap from "./heroStars.json";

/**
 * Transparent star layer over the hero poster (canvas; the photo itself is untouched).
 *  - The bright star above the "i" of "Eliraz" twinkles continuously: its brightness and
 *    glow drift on layered, slightly random rhythms, and every few seconds a soft halo
 *    expands out of it and fades.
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
  ring,
}: {
  kind: Kind;
  width: number;
  height: number;
  active: boolean;
  pointerArea: RefObject<HTMLElement>;
  /** true while the Play ring is hovered/focused: stars around it sparkle */
  sparkle?: MutableRefObject<boolean>;
  ring?: { x: number; y: number };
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
    const stars = map.stars.map(([x, y, b]) => ({ x: x * width, y: y * height, b, heat: 0, ph: Math.random() * 6.28, sp: 3 + Math.random() * 4 }));
    const rx = (ring?.x ?? 0.5) * width;
    const ry = (ring?.y ?? 0.6) * height;
    const RS = 300 * k; // reach of the Play ring sparkle
    let spark = 0;
    const hx = map.hero[0] * width;
    const hy = map.hero[1] * height;

    // twinkle rhythm: three detuned waves with random phases
    const ph = [Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28];
    const sp = [1.1 + Math.random() * 0.4, 2.6 + Math.random() * 0.6, 4.9 + Math.random() * 0.8];
    let haloAt = performance.now() + 1200 + Math.random() * 1500;
    let haloStart = -1;
    const HALO_MS = 2400;

    // pointer (fine pointers only)
    const interactive = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const R = 170 * k; // reach of the cursor's light
    let tx = -9999, ty = -9999, mx = -9999, my = -9999, strength = 0, targetStrength = 0;
    const area = pointerArea.current;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (mx < -999) { mx = tx; my = ty; }
      targetStrength = 1;
    };
    const onLeave = () => { targetStrength = 0; };
    if (interactive && area) {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", onLeave);
    }

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
    io.observe(canvas);
    const onVis = () => { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(frame); };
    document.addEventListener("visibilitychange", onVis);

    function glow(x: number, y: number, r: number, color: string, alpha: number) {
      const g = ctx!.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${color},${alpha})`);
      g.addColorStop(0.35, `rgba(${color},${alpha * 0.35})`);
      g.addColorStop(1, `rgba(${color},0)`);
      ctx!.fillStyle = g;
      ctx!.beginPath();
      ctx!.arc(x, y, r, 0, Math.PI * 2);
      ctx!.fill();
    }

    function frame(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      const t = now / 1000;
      ctx!.clearRect(0, 0, width, height);
      ctx!.globalCompositeOperation = "lighter";

      // ── the star above the "i" ──
      const tw = 0.5 + 0.26 * Math.sin(t * sp[0] + ph[0]) + 0.14 * Math.sin(t * sp[1] + ph[1]) + 0.1 * Math.sin(t * sp[2] + ph[2]);
      const I = Math.max(0, Math.min(1, tw));
      glow(hx, hy, (34 + 16 * I) * k, "255,206,140", 0.1 + 0.22 * I); // warm outer glow
      glow(hx, hy, (9 + 5 * I) * k, "255,246,226", 0.25 + 0.5 * I); // bright core
      // faint diffraction spikes, breathing with the star
      ctx!.globalAlpha = 0.12 + 0.22 * I;
      const len = (26 + 30 * I) * k;
      for (const [dx, dy] of [[1, 0], [0, 1]] as const) {
        const g = ctx!.createLinearGradient(hx - dx * len, hy - dy * len, hx + dx * len, hy + dy * len);
        g.addColorStop(0, "rgba(255,230,190,0)");
        g.addColorStop(0.5, "rgba(255,240,215,0.9)");
        g.addColorStop(1, "rgba(255,230,190,0)");
        ctx!.fillStyle = g;
        if (dx) ctx!.fillRect(hx - len, hy - 0.7 * k, len * 2, 1.4 * k);
        else ctx!.fillRect(hx - 0.7 * k, hy - len, 1.4 * k, len * 2);
      }
      ctx!.globalAlpha = 1;
      // expanding halo every few seconds (randomised)
      if (haloStart < 0 && now >= haloAt) haloStart = now;
      if (haloStart >= 0) {
        const p = (now - haloStart) / HALO_MS;
        if (p >= 1) {
          haloStart = -1;
          haloAt = now + 2600 + Math.random() * 3200;
        } else {
          const r = (14 + 78 * (1 - Math.pow(1 - p, 3))) * k;
          const a = 0.16 * Math.pow(1 - p, 2);
          const g = ctx!.createRadialGradient(hx, hy, r * 0.45, hx, hy, r);
          g.addColorStop(0, "rgba(255,214,160,0)");
          g.addColorStop(0.75, `rgba(255,214,160,${a})`);
          g.addColorStop(1, "rgba(255,214,160,0)");
          ctx!.fillStyle = g;
          ctx!.beginPath();
          ctx!.arc(hx, hy, r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // ── stars catching the cursor's light ──
      if (interactive) {
        strength += (targetStrength - strength) * 0.08;
        spark += ((sparkle?.current ? 1 : 0) - spark) * 0.07;
        mx += (tx - mx) * 0.16;
        my += (ty - my) * 0.16;
        for (const s of stars) {
          const d = Math.hypot(s.x - mx, s.y - my);
          let target = d < R ? strength * Math.pow(1 - d / R, 2) : 0;
          if (spark > 0.01) {
            // stars around the Play ring twinkle, each on its own rhythm
            const dr = Math.hypot(s.x - rx, s.y - ry);
            if (dr < RS) target = Math.max(target, spark * Math.pow(1 - dr / RS, 1.5) * (0.35 + 0.65 * Math.max(0, Math.sin(t * s.sp + s.ph))));
          }
          s.heat += (target - s.heat) * (target > s.heat ? 0.22 : 0.05); // quick to light, slow to fade
          if (s.heat > 0.01) {
            const h = s.heat;
            glow(s.x, s.y, (5 + 9 * s.b) * k * (1 + 0.8 * h), "214,226,255", 0.35 * h * (0.5 + 0.5 * s.b));
            glow(s.x, s.y, (1.6 + 1.6 * s.b) * k * (1 + h), "255,255,255", 0.75 * h);
          }
        }
      }
      ctx!.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (interactive && area) {
        area.removeEventListener("pointermove", onMove);
        area.removeEventListener("pointerleave", onLeave);
      }
      ctx.clearRect(0, 0, width, height);
    };
  }, [kind, width, height, active, pointerArea, sparkle, ring?.x, ring?.y]);

  return <canvas ref={ref} aria-hidden style={{ position: "absolute", inset: 0, width, height, pointerEvents: "none" }} />;
}
