import { useEffect, useRef, useState } from "react";
import { haltSmoothScroll } from "./smoothScroll";

/**
 * Vertical "SCROLL" indicator for the film hero (desktop + mobile).
 * - Letters stacked one under another, thin arrow below, in the title's warm white.
 * - A soft "heartbeat" every ~3.6s (opacity/brightness up, arrow down ≤2.5px).
 * - Fades out as soon as the page scrolls; comes back only at the very top
 *   (hide above 6px, show again at ≤1px — no flicker around the threshold).
 * - Click → smooth scroll to the section after the hero.
 */
const CREAM = "#ecebe2"; // same as the hero name (FilmPlayer NAME_CREAM)
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function HeroScrollIndicator({ variant }: { variant: "desktop" | "mobile" }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = window.scrollY;
      setShown((s) => (s ? y <= 6 : y <= 1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const toNext = () => {
    // the hero is the indicator's positioned ancestor; the next section starts at its bottom
    const hero = ref.current?.offsetParent as HTMLElement | null;
    const target = hero ? hero.getBoundingClientRect().bottom + window.scrollY : window.innerHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    haltSmoothScroll();
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  const m = variant === "mobile";
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Scroll to the next section"
      onClick={toNext}
      tabIndex={shown ? 0 : -1}
      className="hero-scroll-ind"
      style={{
        position: "absolute",
        left: m ? 16 : 40,
        top: m ? "66%" : "64%",
        zIndex: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: m ? 9 : 12,
        padding: m ? "8px 6px" : "8px 10px",
        margin: 0,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: CREAM,
        opacity: shown ? 1 : 0,
        pointerEvents: shown ? "auto" : "none",
        transition: `opacity 420ms ${EASE}`,
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <span className="hero-scroll-ind-beat" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: m ? 9 : 12 }}>
        <span
          aria-hidden
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: "'Jost', sans-serif",
            fontWeight: 500,
            fontSize: m ? 12 : 16,
            lineHeight: m ? "18px" : "25px",
            letterSpacing: 0,
            textTransform: "uppercase",
          }}
        >
          {"SCROLL".split("").map((c, i) => <span key={i}>{c}</span>)}
        </span>
        <svg aria-hidden className="hero-scroll-ind-arrow" width={m ? 12 : 16} height={m ? 22 : 28} viewBox="0 0 16 28" fill="none" style={{ display: "block", overflow: "visible" }}>
          <path d="M8 1v25M2 20l6 6 6-6" stroke={CREAM} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <style>{`
        .hero-scroll-ind-beat { opacity: .78; }
        @keyframes heroScrollBeat {
          0%, 64%, 100% { opacity: .78; filter: brightness(1); }
          78% { opacity: 1; filter: brightness(1.18); }
        }
        @keyframes heroScrollArrow {
          0%, 64%, 100% { transform: translateY(0); }
          78% { transform: translateY(2.5px); }
        }
        .hero-scroll-ind-beat { animation: heroScrollBeat 3.6s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
        .hero-scroll-ind-arrow { animation: heroScrollArrow 3.6s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
        .hero-scroll-ind:focus-visible { outline: 1px solid rgba(236,235,226,.6); outline-offset: 2px; border-radius: 4px; }
        @media (prefers-reduced-motion: reduce) {
          .hero-scroll-ind-beat, .hero-scroll-ind-arrow { animation: none; }
        }
      `}</style>
    </button>
  );
}
