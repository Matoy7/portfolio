import { createContext, useContext, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { haltSmoothScroll } from "./smoothScroll";

/**
 * Dana Shara image sequence (Curio case study): toy → reaching for the mug → lifting it.
 *
 * The interaction is isolated to the image container — nothing else on the
 * page moves, and no layout space is added:
 *
 *  - Mouse / trackpad: wheel events *over the image* drive the sequence while
 *    (most of) the image is on screen. Scrolling down plays 1→2→3, up reverses it.
 *    Only those wheel events are claimed (preventDefault on this element, which
 *    the site's smooth scroll respects); at frame 3 going down, or frame 1 going
 *    up, the wheel is left alone and the page scrolls normally. Wheel anywhere
 *    else on the page is never touched.
 *  - Touch: no locking — the sequence follows the image's own passage through
 *    the viewport as the page is scrolled naturally.
 *  - prefers-reduced-motion: frame 1 only.
 *
 * Frames crossfade (both visible during a transition), driven by a smoothed
 * progress value so wheel steps never cause jumps.
 */
type Sub = (p: number) => void;
const Ctx = createContext<{ subscribe: (fn: Sub) => () => void } | null>(null);

const WHEEL_RANGE = 1100; // wheel delta (px) for the whole sequence
const SMOOTH = 0.14; // per-frame easing of the displayed progress

export function ImageSequence({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const subs = useRef(new Set<Sub>());

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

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

    if (fine) {
      let lastClaim = 0;
      const onWheel = (e: WheelEvent) => {
        if (e.ctrlKey) return; // pinch-zoom
        const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
        if (!dy) return;
        // only while (most of) the image is on screen
        const r = el.getBoundingClientRect();
        const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
        if (visible < r.height * 0.75) return;
        if ((dy > 0 && target >= 1) || (dy < 0 && target <= 0)) return; // ends: let the page scroll
        e.preventDefault();
        // the wheel now drives the image: stop any page glide still in progress
        if (performance.now() - lastClaim > 400) haltSmoothScroll();
        lastClaim = performance.now();
        target = Math.min(1, Math.max(0, target + dy / WHEEL_RANGE));
        kick();
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      return () => { el.removeEventListener("wheel", onWheel); cancelAnimationFrame(raf); };
    }

    // touch: follow the image's passage through the viewport (no locking)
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

/**
 * The frames, stacked at identical size/position. Transition 1→2 over the first
 * half of the progress, 2→3 over the second (short holds between): the incoming
 * frame fades in while the outgoing one fades out, overlapping in the middle.
 */
export function SequenceFrames({ frames, className, style, alt }: { frames: string[]; className: string; style?: CSSProperties; alt?: string }) {
  const ctx = useContext(Ctx);
  const refs = useRef<(HTMLImageElement | null)[]>([]);
  useEffect(() => {
    if (!ctx) return;
    const apply = (p: number) => {
      const a = ramp(p, 0.08, 0.46); // 1 → 2
      const b = ramp(p, 0.54, 0.92); // 2 → 3
      const op = [1 - ramp(a, 0.3, 1), ramp(a, 0, 0.7) * (1 - ramp(b, 0.3, 1)), ramp(b, 0, 0.7)];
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
