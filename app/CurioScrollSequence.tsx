import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Scroll-driven image sequence (Dana Shara, Curio case study).
 *
 * <ScrollPin> holds its block in place (sticky-style, centred in the viewport)
 * while the page scrolls through an extra distance below it, and reports the
 * progress 0→1. <SequenceFrames> crossfades its frames from that progress.
 *
 * The artboard is a scaled, transformed Figma export, so CSS `position: sticky`
 * is not reliable here; the pin is done with a translate driven by the scroll
 * position (transform only — no layout change while scrolling). The extra
 * distance is real layout space added under the block, and the page's
 * background decorations below it are shifted by the same amount through the
 * --seq-shift CSS variable (see CurioDecor's shift props).
 *
 * prefers-reduced-motion: no pin, no extra space, the first frame only.
 */
type Sub = (p: number) => void;
const Ctx = createContext<{ subscribe: (fn: Sub) => () => void } | null>(null);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ScrollPin({ height, extraVh = 1.15, varHost, className, children }: {
  height: number; // the pinned block's height (artboard px)
  extraVh?: number; // scroll distance of the sequence, in viewport heights
  varHost: string; // selector of the ancestor that receives --seq-shift
  className?: string;
  children: ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const subs = useRef(new Set<Sub>());
  const [extra, setExtra] = useState(0); // artboard px
  const extraRef = useRef(0);

  // extra scroll distance: extraVh × viewport height, in artboard units
  useLayoutEffect(() => {
    if (reduced()) return;
    const el = outer.current!;
    const measure = () => {
      const s = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1;
      const e = Math.round((window.innerHeight * extraVh) / s);
      extraRef.current = e;
      setExtra((o) => (Math.abs(o - e) < 2 ? o : e));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [extraVh]);

  useLayoutEffect(() => {
    const host = outer.current?.closest<HTMLElement>(varHost);
    host?.style.setProperty("--seq-shift", `${extra}px`);
  }, [extra, varHost]);

  useEffect(() => {
    if (reduced()) return;
    const el = outer.current!;
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const e = extraRef.current;
      if (!e) return;
      const s = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1;
      const top = el.getBoundingClientRect().top;
      const blockH = height * s;
      const y0 = Math.max(0, (window.innerHeight - blockH) / 2); // pinned position: centred
      const p = Math.min(1, Math.max(0, (y0 - top) / (e * s)));
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      if (inner.current) inner.current.style.transform = p > 0 ? `translate3d(0, ${p * e}px, 0)` : "";
      subs.current.forEach((fn) => fn(p));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [height, extra]);

  const api = useRef({
    subscribe: (fn: Sub) => {
      subs.current.add(fn);
      return () => subs.current.delete(fn);
    },
  }).current;

  return (
    <Ctx.Provider value={api}>
      <div ref={outer} className={className} style={{ position: "relative", width: "100%", paddingBottom: extra }}>
        <div ref={inner} style={{ willChange: extra ? "transform" : undefined }}>{children}</div>
      </div>
    </Ctx.Provider>
  );
}

/** smooth 0→1 between a and b */
const ramp = (p: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Crossfading frames, all at the same size and position (no movement).
 * 1→2 over the first part of the scroll, 2→3 over the second, with a short
 * hold on each pose. The frame underneath stays opaque while the next one
 * fades in and only then fades out, so the image never thins out mid-fade.
 */
export function SequenceFrames({ frames, className, style, alt }: { frames: string[]; className: string; style?: CSSProperties; alt?: string }) {
  const ctx = useContext(Ctx);
  const refs = useRef<(HTMLImageElement | null)[]>([]);
  useEffect(() => {
    if (!ctx) return;
    const apply = (p: number) => {
      const a = ramp(p, 0.12, 0.46); // 1 → 2
      const b = ramp(p, 0.56, 0.9); // 2 → 3
      const op = [1 - ramp(a, 0.55, 1), a * (1 - ramp(b, 0.55, 1)), b];
      refs.current.forEach((img, i) => { if (img) img.style.opacity = String(op[i] ?? 0); });
    };
    apply(0);
    return ctx.subscribe(apply);
  }, [ctx]);
  return (
    <>
      {frames.map((src, i) => (
        <img
          key={src}
          ref={(el) => { refs.current[i] = el; }}
          alt={i === 0 ? alt ?? "" : ""}
          aria-hidden={i === 0 ? undefined : true}
          src={src}
          decoding="async"
          className={className}
          style={{ ...style, opacity: i === 0 ? 1 : 0 }}
        />
      ))}
    </>
  );
}
