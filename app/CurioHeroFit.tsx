import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useCurtainClear } from "./PageCurtain";

/**
 * Full-viewport hero for the Curio desktop artboard (1920 wide, scaled by
 * CaseStudyLayout to the window width).
 *
 * - Height: exactly one browser viewport (100svh), converted into artboard
 *   units, so the whole hero is on screen at any desktop size/aspect ratio.
 * - Background: the photo (+ its vector decorations) is "cover"-fitted to that
 *   box — uniform scale, centred, cropped when needed, never stretched, never
 *   leaving bare edges.
 * - Content: the original 1920×1063 composition, scaled proportionally to the
 *   available height and anchored to the bottom (the phone mockup bleeds out
 *   of the bottom edge, as designed), centred horizontally.
 * - Entrance (once, when the page curtain clears): the phone rises from below
 *   the viewport into place; the headline, then the description and credits
 *   fade up. Children mark themselves with .ch-phone / .ch-copy / .ch-credit.
 *   Skipped for prefers-reduced-motion.
 */
const ART_W = 1920;
const CONTENT_H = 1063; // the original hero composition
const IMG_W = 1920;
const IMG_H = 1071; // background photo
const MAX_CONTENT_SCALE = 1.1;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
// phone starts below the viewport: its top (362) + 760 is past the hero's bottom (1063)
const ENTER_CSS = `
.curio-hero[data-enter="pending"] .ch-phone { transform: translateY(760px); }
.curio-hero[data-enter="pending"] .ch-copy > :nth-child(1) { opacity: 0; transform: translateY(15px); }
.curio-hero[data-enter="pending"] .ch-copy > :nth-child(2),
.curio-hero[data-enter="pending"] .ch-credit { opacity: 0; transform: translateY(8px); }
.curio-hero[data-enter="go"] .ch-phone { transition: transform 1.4s ${EASE}; }
.curio-hero[data-enter="go"] .ch-copy > :nth-child(1) { transition: opacity .9s ${EASE} .25s, transform .9s ${EASE} .25s; }
.curio-hero[data-enter="go"] .ch-copy > :nth-child(2) { transition: opacity .8s ${EASE} .5s, transform .8s ${EASE} .5s; }
.curio-hero[data-enter="go"] .ch-credit { transition: opacity .8s ${EASE} .68s, transform .8s ${EASE} .68s; }
`;

export function CurioHeroFit({ layers, children }: { layers: string[]; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(CONTENT_H);
  const [enter, setEnter] = useState<"pending" | "go" | "done">(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "pending",
  );
  const clear = useCurtainClear();
  useEffect(() => {
    if (enter !== "pending" || !clear) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setEnter("go")); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [clear, enter]);
  useEffect(() => {
    if (enter !== "go") return;
    const t = window.setTimeout(() => setEnter("done"), 1800); // drop the transforms: the phone ends fully static
    return () => window.clearTimeout(t);
  }, [enter]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const s = el.getBoundingClientRect().width / ART_W;
      if (!s) return;
      // 100svh as the browser resolves it (the probe sits inside the scaled
      // artboard, so its on-screen height is 100svh × s); falls back to innerHeight
      const ph = probe.current?.getBoundingClientRect().height;
      const vh = ph ? ph / s : window.innerHeight;
      const next = Math.round((vh / s) * 10) / 10;
      setH((o) => (Math.abs(o - next) < 0.5 ? o : next));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // background: cover
  const k = Math.max(ART_W / IMG_W, h / IMG_H);
  const bw = IMG_W * k;
  const bh = IMG_H * k;
  // content: proportional to the height, bottom-anchored
  const f = Math.min(MAX_CONTENT_SCALE, h / CONTENT_H);

  return (
    <div ref={ref} className="curio-hero relative shrink-0 w-[1920px] overflow-clip" style={{ height: h }} data-name="Curio hero" data-enter={enter}>
      <style>{ENTER_CSS}</style>
      <div ref={probe} aria-hidden style={{ position: "fixed", top: 0, left: 0, width: 0, height: "100svh", visibility: "hidden", pointerEvents: "none" }} />
      <div className="absolute pointer-events-none" style={{ width: bw, height: bh, left: (ART_W - bw) / 2, top: (h - bh) / 2 }}>
        {layers.map((src) => (
          <img key={src} alt="" src={src} className="absolute inset-0 size-full max-w-none" />
        ))}
      </div>
      <div className="absolute left-1/2" style={{ bottom: 0, width: ART_W, height: CONTENT_H, transform: `translateX(-50%) scale(${f})`, transformOrigin: "50% 100%" }}>
        {children}
      </div>
    </div>
  );
}
