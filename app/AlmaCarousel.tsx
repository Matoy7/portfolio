/**
 * Mobile-only swipe carousel for the Alma case study (lists of like items:
 * My Role cards, Process Flow steps, competitors, insights).
 *
 * Native horizontal scrolling with scroll-snap (touch momentum, trackpads and
 * keyboard all work, no library). It bleeds to the artboard edges so the next
 * card peeks in, slides share one height, and tappable dots show the position.
 * Screen readers get a labelled carousel with "n of N" slides.
 */
import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const ARTBOARD = 375;
const COLUMN = 324.755; // the mobile content column every Alma section uses
const SIDE = (ARTBOARD - COLUMN) / 2;

type Props = {
  label: string;
  children: ReactNode;
  /** Slide width in artboard px (default: column width minus a peek). */
  slideWidth?: number;
  gap?: number;
  /** "light" sections (cream/white) or "dark" (My Role). */
  tone?: "light" | "dark";
  /** Optional element drawn between slides (e.g. a flow arrow). */
  separator?: ReactNode;
  separatorWidth?: number;
  /** Vertical room inside the scroller so rings / shadows aren't clipped. */
  padY?: [number, number];
  style?: CSSProperties;
};

const DOTS = {
  light: { on: "#cb654a", off: "rgba(79, 33, 21, 0.18)" },
  dark: { on: "#f6967d", off: "rgba(255, 250, 242, 0.28)" },
};

export default function AlmaCarousel({ label, children, slideWidth = 284, gap = 12, tone = "light", separator, separatorWidth = 0, padY = [6, 6], style }: Props) {
  const slides = Children.toArray(children);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const step = slideWidth + gap + (separator ? separatorWidth + gap : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const i = el.scrollLeft >= max - 2 ? slides.length - 1 : Math.round(el.scrollLeft / step);
      setActive(Math.max(0, Math.min(slides.length - 1, i)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [slides.length, step]);

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * step, behavior: reduce ? "auto" : "smooth" });
  };

  const c = DOTS[tone];
  return (
    <div style={{ marginLeft: -SIDE, width: ARTBOARD, ...style }}>
      <style>{`.alma-carousel::-webkit-scrollbar{display:none}`}</style>
      <div
        ref={ref}
        className="alma-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(Math.min(slides.length - 1, active + 1)); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(Math.max(0, active - 1)); }
        }}
        style={{
          display: "flex",
          alignItems: "stretch",
          gap,
          overflowX: "auto",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          scrollPaddingInline: SIDE,
          paddingInline: SIDE,
          paddingTop: padY[0],
          paddingBottom: padY[1],
          marginTop: -padY[0],
          overscrollBehaviorX: "contain",
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
          outline: "none",
        }}
      >
        {slides.map((s, i) => (
          <div key={i} style={{ display: "contents" }}>
            {i > 0 && separator && (
              <div aria-hidden="true" style={{ flex: `0 0 ${separatorWidth}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {separator}
              </div>
            )}
            <div
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              style={{ flex: `0 0 ${slideWidth}px`, scrollSnapAlign: "start", display: "flex", flexDirection: "column" }}
            >
              {s}
            </div>
          </div>
        ))}
        {/* trailing space so the last slide can snap to the start edge */}
        <div aria-hidden="true" style={{ flex: `0 0 ${Math.max(0, ARTBOARD - SIDE * 2 - slideWidth - gap)}px` }} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: Math.max(0, 18 - padY[1]) }}>
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show ${i + 1} of ${slides.length}`}
            aria-current={i === active}
            onClick={() => go(i)}
            style={{
              width: i === active ? 18 : 6,
              height: 6,
              borderRadius: 3,
              border: 0,
              padding: 0,
              background: i === active ? c.on : c.off,
              transition: "width 240ms ease, background-color 240ms ease",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
}
