import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Horizontal, swipeable carousel for the Pulse mobile layouts (no dependencies).
 *
 * Native scroll + CSS scroll-snap, so swiping feels exactly like the OS. One
 * slide at a time with a peek of the next one; subtle dots underneath show the
 * position and can be tapped. Bleeds to the section edges (cancel the section's
 * side padding with `bleed`) while the first slide lines up with the text.
 * The scroller contains its own overflow, so the page never scrolls sideways.
 */

import { PULSE } from "./pulseTokens";

const DOT = PULSE.color.lav300;
const DOT_ON = PULSE.color.accent;

export function MobileCarousel({
  label,
  slides,
  slideWidth = 300,
  gap = 12,
  bleed = 24,
}: {
  label: string;
  slides: ReactNode[];
  slideWidth?: number;
  gap?: number;
  /** the section's horizontal padding, cancelled so the track runs edge to edge */
  bleed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const step = slideWidth + gap;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = el.scrollWidth - el.clientWidth;
        // at the very end the last slide can't snap to the start edge — count it as active
        const i = el.scrollLeft >= max - 2 ? slides.length - 1 : Math.round(el.scrollLeft / step);
        setIndex(Math.max(0, Math.min(slides.length - 1, i)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [step, slides.length]);

  const go = (i: number) => ref.current?.scrollTo({ left: i * step, behavior: "smooth" });

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} style={{ margin: `0 ${-bleed}px` }}>
      <style>{`.pulse-carousel::-webkit-scrollbar{display:none}`}</style>
      <div
        ref={ref}
        className="pulse-carousel"
        style={{
          display: "flex",
          gap,
          overflowX: "auto",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          scrollPaddingInline: bleed,
          padding: `4px ${bleed}px 6px`,
          overscrollBehaviorX: "contain",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          touchAction: "pan-x pan-y",
        }}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            style={{ flex: `0 0 ${slideWidth}px`, scrollSnapAlign: "start", scrollSnapStop: "always" }}
          >
            {s}
          </div>
        ))}
      </div>

      {/* pagination dots */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, marginTop: 14 }}>
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show ${i + 1} of ${slides.length}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
            style={{
              width: 22,
              height: 22,
              padding: 0,
              border: "none",
              background: "transparent",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            <span
              style={{
                display: "block",
                width: i === index ? 18 : 6,
                height: 6,
                borderRadius: 3,
                background: i === index ? DOT_ON : DOT,
                transition: "width 300ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease",
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
