import { useEffect, useRef } from "react";

/**
 * Site-wide custom cursor (desktop, fine pointers only), in the style of inbalbaron.com:
 * a small circle that follows the mouse smoothly and grows over anything clickable.
 * It uses mix-blend-mode: difference, so it reads on both the dark and the light sections.
 * Touch devices keep their normal behaviour; reduced-motion users get no trailing lag.
 */

// drawn at its full hover size and scaled DOWN at rest, so the edge stays crisp at every size
const FULL = 62; // px over links and buttons
const REST = 18 / FULL; // 18px at rest
const CLICKABLE = 'a, button, [role="button"], [role="switch"], [role="link"], label, summary, select, input, textarea, .cursor-pointer';

function isClickable(el: Element | null): boolean {
  for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
    if (n.matches(CLICKABLE)) return true;
    if ((n as HTMLElement).style?.cursor === "pointer") return true;
  }
  return false;
}

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = dot.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, shown = false;
    let scale = REST, targetScale = REST;
    const tick = () => {
      raf = 0;
      const k = reduced ? 1 : 0.2; // smooth follow
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      scale += (targetScale - scale) * (reduced ? 1 : 0.18);
      el.style.transform = `translate3d(${cx - FULL / 2}px, ${cy - FULL / 2}px, 0) scale(${scale})`;
      if (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1 || Math.abs(targetScale - scale) > 0.002) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) { cx = x; cy = y; shown = true; el.style.opacity = "1"; }
      targetScale = isClickable(e.target as Element) ? 1 : REST;
      kick();
    };
    const onLeave = () => { el.style.opacity = "0"; shown = false; };
    const onDown = () => { targetScale *= 0.85; kick(); };
    const onUp = (e: PointerEvent) => { targetScale = isClickable(e.target as Element) ? 1 : REST; kick(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          html.has-custom-cursor, html.has-custom-cursor * { cursor: none !important; }
        }
      `}</style>
      <div
        ref={dot}
        aria-hidden
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: FULL,
          height: FULL,
          transformOrigin: "50% 50%",
          borderRadius: "50%",
          background: "#ffffff",
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 2147483647,
          opacity: 0,
          transition: "opacity 200ms ease",
        }}
      />
    </>
  );
}
