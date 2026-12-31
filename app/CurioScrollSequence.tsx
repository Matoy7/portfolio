import { createContext, useContext, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Dana Shara image swap (Curio case study): her default pose → holding the mug.
 *
 * Driven by the page's normal scroll: as the image travels up through the
 * viewport the two frames crossfade (both visible mid-transition), and reverse
 * when scrolling back. Nothing is intercepted or pinned, no layout space is
 * added, and nothing else on the page is affected.
 * prefers-reduced-motion: the first frame only.
 */
type Sub = (p: number) => void;
const Ctx = createContext<{ subscribe: (fn: Sub) => () => void } | null>(null);

const SMOOTH = 0.14; // per-frame easing of the displayed progress

export function ImageSequence({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const subs = useRef(new Set<Sub>());

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = 0;
    let shown = 0;
    let raf = 0;
    const emit = () => subs.current.forEach((fn) => fn(shown));
    const tick = () => {
      raf = 0;
      shown += (target - shown) * SMOOTH;
      if (Math.abs(target - shown) < 0.001) shown = target;
      emit();
      if (shown !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    // follow the image's passage through the viewport as the page scrolls (no locking, nothing else moves)
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const c = r.top + r.height / 2;
      const vh = window.innerHeight;
      target = Math.min(1, Math.max(0, (vh * 0.82 - c) / (vh * 0.6)));
      kick();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const api = useRef({
    subscribe: (fn: Sub) => {
      subs.current.add(fn);
      return () => subs.current.delete(fn);
    },
  }).current;

  return (
    <Ctx.Provider value={api}>
      <div ref={box} className={className} style={style} data-image-sequence="">
        {children}
      </div>
    </Ctx.Provider>
  );
}

/** smooth 0→1 between a and b */
const ramp = (p: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** The frames, stacked at identical size/position, crossfading with the progress. */
export function SequenceFrames({ frames, className, style, alt }: { frames: string[]; className: string; style?: CSSProperties; alt?: string }) {
  const ctx = useContext(Ctx);
  const refs = useRef<(HTMLImageElement | null)[]>([]);
  useEffect(() => {
    if (!ctx) return;
    const apply = (p: number) => {
      const t = ramp(p, 0.2, 0.8);
      refs.current.forEach((img, i) => { if (img) img.style.opacity = String(i === 0 ? 1 - ramp(t, 0.35, 1) : ramp(t, 0, 0.65)); });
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
