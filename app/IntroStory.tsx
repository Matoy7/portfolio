import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import CurvedTop from "./CurvedTop";

/**
 * Homepage "story" pieces modelled on the Aziz Khaldi reference:
 *  - <IntroStatement>: the dark section right after the hero ("I'm Aziz — …"
 *    there), rising over the hero with the curved hump, holding the intro
 *    paragraph revealed word by word.
 *  - <ExpandingCard>: the light card (the case studies) that sits inside the
 *    dark section at 80% width with rounded top corners, 120px low, and opens
 *    to full bleed as you scroll (reference: width 80%→100%, radius 34→0,
 *    y 120→0, scrub 1, start "top 80%", end "top 10%").
 * Reduced motion: final states, no animation.
 */

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Word-by-word reveal (reference WordAnimation) ─────────────────────── */

export type Word = { parts: { text: string; bold?: boolean }[] };

// GSAP power4.out / power3.in as CSS curves
const OUT = "cubic-bezier(0.165, 0.84, 0.44, 1)";
const IN = "cubic-bezier(0.55, 0.055, 0.675, 0.19)";
const inOut2 = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function WordReveal({
  words,
  className,
  style,
  startRatio = 0.5, // reference start: "top center" of the section
  stagger = 0.01,
}: {
  words: Word[];
  className?: string;
  style?: CSSProperties;
  startRatio?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const spans = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-word]"));
    const hidden = (s: HTMLSpanElement) => {
      s.style.transform = "translateY(100%) rotateX(-15deg)";
      s.style.opacity = "0";
    };
    if (reduced()) return; // words render visible
    spans.forEach((s) => {
      s.style.transition = "none";
      hidden(s);
    });
    const n = spans.length;
    const amount = stagger * n; // GSAP stagger { amount, ease: power2.inOut }
    let shown = false;
    const play = (show: boolean) => {
      shown = show;
      spans.forEach((s, i) => {
        const at = n > 1 ? inOut2(i / (n - 1)) : 0;
        if (show) {
          s.style.transition = `transform 1.2s ${OUT} ${(at * amount).toFixed(3)}s, opacity 1.2s ${OUT} ${(at * amount).toFixed(3)}s`;
          s.style.transform = "translateY(0) rotateX(0deg)";
          s.style.opacity = "1";
        } else {
          s.style.transition = `transform 0.8s ${IN} ${(at * amount * 0.5).toFixed(3)}s, opacity 0.8s ${IN} ${(at * amount * 0.5).toFixed(3)}s`;
          hidden(s);
        }
      });
    };
    const trigger = root.closest("section") ?? root;
    let raf = 0;
    const check = () => {
      raf = 0;
      const top = trigger.getBoundingClientRect().top;
      const past = top <= window.innerHeight * startRatio;
      if (past !== shown) play(past);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [startRatio, stagger]);

  return (
    <p ref={ref} className={className} style={{ perspective: "1000px", ...style }}>
      {words.map((w, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            lineHeight: 1,
            clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)",
            marginRight: "0.3em",
            verticalAlign: "top",
          }}
        >
          <span
            data-word
            style={{
              display: "inline-block",
              marginBottom: "0.2rem",
              transformOrigin: "center bottom",
              transformStyle: "preserve-3d",
              willChange: "transform, opacity",
            }}
          >
            {w.parts.map((pt, j) => (
              <span key={j} style={pt.bold ? { fontWeight: 800 } : undefined}>
                {pt.text}
              </span>
            ))}
          </span>
        </span>
      ))}
    </p>
  );
}

/** Split "a *bold phrase* b" into words; text between asterisks is bold. */
export function words(source: string): Word[] {
  const out: Word[] = [];
  let joinNext = false; // text touching the previous chunk (e.g. "*bold*,") stays in the same word
  source.split("*").forEach((chunk, i) => {
    const bold = i % 2 === 1;
    const startsGlued = chunk.length > 0 && !/^\s/.test(chunk);
    const tokens = chunk.split(/\s+/).filter(Boolean);
    tokens.forEach((t, k) => {
      if (k === 0 && startsGlued && joinNext && out.length) out[out.length - 1].parts.push({ text: t, bold });
      else out.push({ parts: [{ text: t, bold }] });
    });
    joinNext = chunk.length > 0 ? !/\s$/.test(chunk) : joinNext;
  });
  return out;
}

export const INTRO_TEXT =
  "As a digital *product designer* with a strong foundation in *software development*, I design intuitive digital products that balance user needs, business goals, and technical feasibility.";

/* ── Dark intro section with the rising curved hump ────────────────────── */

export function IntroStatement({
  variant,
  zoom = 1,
  children,
}: {
  variant: "desktop" | "mobile";
  zoom?: number;
  children?: ReactNode;
}) {
  const desktop = variant === "desktop";
  return (
    <section aria-label="Introduction" className="relative w-full bg-[#161616]">
      <CurvedTop variant={variant} />
      <div style={{ padding: desktop ? "72px 16px 104px" : "44px 16px 56px", zoom: desktop ? zoom : undefined }}>
        <WordReveal
          words={words(INTRO_TEXT)}
          className={desktop ? "intro-statement-d" : "intro-statement-m"}
          style={{
            margin: "0 auto",
            maxWidth: desktop ? 1152 : undefined,
            width: "100%",
            textAlign: "center",
            color: "#ffffff",
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
          }}
        />
      </div>
      <style>{`
        .intro-statement-m { font-size: 20px; }
        .intro-statement-d { font-size: 36px; }
        @media (min-width: 1280px) { .intro-statement-d { font-size: 48px; } }
      `}</style>
      {children}
    </section>
  );
}

/* ── Light card that opens to full bleed on scroll ─────────────────────── */

export function ExpandingCard({
  variant,
  children,
  background = "#ffffff",
}: {
  variant: "desktop" | "mobile";
  children: ReactNode;
  background?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // desktop: reference 80% width (10% each side); mobile: the cards fill the
  // phone width, so the card starts only slightly inset.
  const insetPct = variant === "desktop" ? 10 : 4;
  const radius = variant === "desktop" ? 34 : 24;
  const lift = variant === "desktop" ? 120 : 60;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = (p: number) => {
      const q = 1 - p;
      el.style.clipPath = `inset(0 ${(insetPct * q).toFixed(3)}% 0 ${(insetPct * q).toFixed(3)}% round ${(radius * q).toFixed(2)}px ${(radius * q).toFixed(2)}px 0 0)`;
      el.style.transform = `translate3d(0, ${(lift * q).toFixed(2)}px, 0)`;
      // content hugging the card's left edge (the section eyebrow) moves in with it
      el.style.setProperty("--card-inset", `${((el.offsetWidth * insetPct * q) / 100).toFixed(2)}px`);
    };
    if (reduced()) {
      apply(1);
      return;
    }
    // reference: start "top 80%", end "top 10%", ease none, scrub 1
    const target = () => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top - lift * (1 - current); // un-shifted position
      return Math.min(1, Math.max(0, (vh * 0.8 - top) / (vh * 0.7)));
    };
    let current = 0;
    current = target();
    apply(current);
    let raf = 0;
    const frame = () => {
      raf = 0;
      const t = target();
      current += (t - current) * 0.14;
      if (Math.abs(t - current) < 0.001) current = t;
      apply(current);
      if (current !== t) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [insetPct, radius, lift]);

  return (
    <div ref={ref} style={{ background, position: "relative", overflowX: "clip", willChange: "clip-path, transform" }}>
      {children}
    </div>
  );
}
