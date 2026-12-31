import { useEffect } from "react";
import { PULSE } from "./pulseTokens";

/**
 * Curio's scroll-entrance system — the same motion language as Pulse:
 * Pulse's section reveal (CaseStudyLayout) fades whole sections in; inside them,
 * elements enter like Pulse's Key Insights (useReveal): opacity 0→1 with a small
 * rise, ~700ms on Pulse's ease (cubic-bezier(0.22, 1, 0.36, 1)), staggered, once.
 *
 *  - text (paragraphs, headings, pills): fade + 18px rise, staggered
 *  - illustrations ([data-motion="illustration"], the demo tablet): fade + slight scale
 *  - decorations (CurioDecor): blobs/clouds/dots fade with minimal movement,
 *    stars fade + tiny scale-up, dashed trails draw themselves along their curve,
 *    then the star at the trail's end pops in
 *
 * Works on the DOM of the exported artboards (no layout changes: transforms and
 * opacity only). Skipped entirely for prefers-reduced-motion.
 */
const EASE = PULSE.ease;
const TEXT_MS = 700;
const TEXT_RISE = 18; // on-screen px
const STAGGER = 110;
const TRAIL_MS = 850;

type Kind = "text" | "illustration" | "decor";

export function CurioMotion({ compact }: { compact: boolean }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;

    let io: IntersectionObserver | null = null;
    let cancelled = false;
    const timers: number[] = [];

    const start = () => {
      if (cancelled) return;
      const root = document.querySelector<HTMLElement>(compact ? '[data-name="App"]' : '[data-name="Main content"]');
      if (!root) return void timers.push(window.setTimeout(start, 120));
      // artboard scale, so movements are the same on screen at every size
      const s = root.getBoundingClientRect().width / (root.offsetWidth || 1) || 1;
      const rise = TEXT_RISE / s;

      const excluded = (el: Element) =>
        !!el.closest('[data-name="Curio hero"], [data-name="Hero"], .cd-root, [data-curio-decor]');

      // ── collect targets ──
      const kinds = new Map<Element, Kind>();
      root.querySelectorAll<HTMLElement>('[class*="rounded-[47069368px]"]').forEach((el) => {
        if (!excluded(el) && el.querySelector("p")) kinds.set(el, "text"); // pills animate as one piece
      });
      root.querySelectorAll<HTMLElement>("p").forEach((el) => {
        if (excluded(el) || el.closest('[class*="rounded-[47069368px]"]')) return;
        if (!el.textContent?.trim()) return;
        kinds.set(el, "text");
      });
      root.querySelectorAll<HTMLElement>('[data-motion="illustration"]').forEach((el) => kinds.set(el, "illustration"));
      root.querySelectorAll<HTMLElement>('[data-name="Curio interactive demo"] > :last-child').forEach((el) => {
        if (!el.matches("p")) kinds.set(el, "illustration");
      });
      // a decoration that is cropped away (outside its svg / clipping box) stays as is
      const visibleIn = (el: Element) => {
        const r = el.getBoundingClientRect();
        const sb = el.closest("svg")!.getBoundingClientRect();
        let box = { left: sb.left, right: sb.right, top: sb.top, bottom: Infinity } as DOMRect; // shifted pieces may sit below the svg box
        const clip = el.closest("svg")!.parentElement?.getBoundingClientRect();
        if (clip) box = { left: Math.max(box.left, clip.left), right: Math.min(box.right, clip.right), top: Math.max(box.top, clip.top), bottom: Math.min(box.bottom, clip.bottom) } as DOMRect;
        return r.right > box.left && r.left < box.right && r.bottom > box.top && r.top < box.bottom;
      };
      root.querySelectorAll<SVGElement>("[data-decor]").forEach((el) => {
        if (!el.hasAttribute("data-after-trail") && visibleIn(el)) kinds.set(el, "decor");
      });
      const afterTrail = new Map<string, SVGElement>();
      root.querySelectorAll<SVGElement>("[data-decor][data-after-trail]").forEach((el) => { if (visibleIn(el)) afterTrail.set(el.getAttribute("data-decor-index")!, el); });

      // ── initial (hidden) states ──
      const hide = (el: HTMLElement | SVGElement, kind: Kind) => {
        const st = el.style;
        st.opacity = "0";
        if (kind === "text") st.transform = `translateY(${rise}px)`;
        if (kind === "illustration") st.transform = "scale(1.035)";
        if (kind === "decor") {
          const k = el.getAttribute("data-decor");
          if (k === "star") st.transform = "scale(0.6)";
          else if (k === "dot") st.transform = "scale(0.4)";
          else if (k === "cloud") st.transform = `translateY(${8 / s}px)`;
          else if (k === "blob") st.transform = "scale(0.97)";
          else if (k === "trail") st.opacity = "1"; // revealed by its mask
        }
        st.willChange = "opacity, transform";
      };
      kinds.forEach((kind, el) => hide(el as HTMLElement, kind));
      afterTrail.forEach((el) => hide(el, "decor"));
      kinds.forEach((kind, el) => {
        if (kind !== "decor" || el.getAttribute("data-decor") !== "trail") return;
        const m = (el as SVGElement).ownerSVGElement?.querySelector<SVGPathElement>(`mask[id="${(el.getAttribute("mask") || "").slice(5, -1)}"] .decor-trail-mask`);
        if (m) { m.style.strokeDasharray = "1 1.2"; m.style.strokeDashoffset = "1"; }
      });

      const show = (el: HTMLElement | SVGElement, delay: number, ms = TEXT_MS) => {
        const st = el.style;
        st.transition = `opacity ${ms}ms ${EASE} ${delay}ms, transform ${ms}ms ${EASE} ${delay}ms`;
        st.opacity = "1";
        st.transform = "none";
        timers.push(window.setTimeout(() => { st.willChange = ""; }, delay + ms + 50));
      };
      const DECOR_ORDER: Record<string, number> = { blob: 0, cloud: 1, dot: 2, trail: 2, star: 3 };

      io = new IntersectionObserver(
        (entries) => {
          const hits = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement | SVGElement);
          if (!hits.length) return;
          hits.forEach((el) => io!.unobserve(el));
          hits.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
          let t = 0;
          let d = 0;
          const decor = hits.filter((el) => kinds.get(el) === "decor").sort((a, b) => DECOR_ORDER[a.getAttribute("data-decor")!] - DECOR_ORDER[b.getAttribute("data-decor")!]);
          hits.forEach((el) => {
            const kind = kinds.get(el)!;
            if (kind === "text") { show(el, t * STAGGER); t++; }
            else if (kind === "illustration") { show(el, t * STAGGER, 900); t++; }
          });
          decor.forEach((el) => {
            const k = el.getAttribute("data-decor");
            const delay = 120 + d * 90;
            d++;
            if (k === "trail") {
              const mask = (el as SVGElement).ownerSVGElement?.querySelector<SVGPathElement>(`mask[id="${(el.getAttribute("mask") || "").slice(5, -1)}"] .decor-trail-mask`);
              if (mask) {
                mask.style.transition = `stroke-dashoffset ${TRAIL_MS}ms cubic-bezier(0.45, 0, 0.25, 1) ${delay}ms`;
                mask.style.strokeDashoffset = "0";
              }
              const star = afterTrail.get(el.getAttribute("data-star") || "");
              if (star) show(star, delay + TRAIL_MS - 60, 520);
              el.style.willChange = "";
            } else if (k === "star") show(el, delay, 560);
            else if (k === "dot") show(el, delay, 600);
            else show(el, delay, k === "blob" ? 1000 : 800);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      kinds.forEach((_, el) => io!.observe(el));

      // mobile hero: the same entrance as the desktop hero (CurioHeroFit) —
      // phone rises from below the screen, then the credit fades up
      if (compact) {
        const phone = root.querySelector<HTMLElement>('[data-name="Image (Curio app mockup)"]');
        const credit = root.querySelector<HTMLElement>('[data-name="Hero"] p');
        if (phone && credit) {
          phone.style.transform = `translateY(${window.innerHeight / s}px)`;
          credit.style.opacity = "0";
          credit.style.transform = `translateY(${15 / s}px)`;
          const go = () => {
            if (cancelled) return;
            if (document.documentElement.dataset.curtain === "covered") return void timers.push(window.setTimeout(go, 80));
            requestAnimationFrame(() => requestAnimationFrame(() => {
              phone.style.transition = `transform 1400ms ${EASE}`;
              phone.style.transform = "none";
              show(credit, 450, TEXT_MS);
              timers.push(window.setTimeout(() => { phone.style.transition = ""; phone.style.transform = ""; }, 1500));
            }));
          };
          go();
        }
      }
    };

    // wait for the artboard (and the page curtain) to settle before measuring
    timers.push(window.setTimeout(start, 60));
    return () => {
      cancelled = true;
      io?.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [compact]);
  return null;
}
