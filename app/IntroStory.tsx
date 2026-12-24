import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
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

/* ── Scroll-filled statement (bushkoppies.com reference) ───────────────────
 * A giant condensed all-caps statement. Every word starts as a faint ghost and
 * fills to solid as you scroll, a few words at a time in reading order, scrubbed
 * to the scroll position (scrolling back un-fills it). *Asterisked* text fills
 * to the site's highlight yellow instead of white.
 */

export const INTRO_LINES = ["Hi, I'm Yotam.", "*15* years developing products.", "*2* years designing them.", "Now, I bring *design*", "into *production*."];

const FILL = "#ffffff";
const ACCENT = "#FFE54D"; // site highlight yellow (HighlightMark)
const GHOST = 0.13; // opacity of a word before it fills
const WINDOW = 4; // how many words are mid-fill at once (a soft gradient across the line)
const DELAY = 0.14; // share of the pinned scroll before the first word starts filling
const HOLD = 0.12; // share of the pinned scroll the finished statement holds before it moves on

export function ScrollFillStatement({
  lines,
  track,
  wrap = false,
  className,
  style,
}: {
  lines: string[];
  /** the tall scroll track the statement is pinned in; the fill follows scroll progress through it */
  track: RefObject<HTMLElement>;
  wrap?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const spans = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-fill]"));
    const n = spans.length;
    const paint = (p: number) => {
      spans.forEach((s, i) => {
        const f = Math.min(1, Math.max(0, (p * (n + WINDOW) - i) / WINDOW));
        s.style.opacity = (GHOST + (1 - GHOST) * f).toFixed(3);
      });
    };
    if (reduced()) {
      paint(1);
      return;
    }
    // progress through the pinned stretch of the track: 0 when the track's top reaches the
    // top of the screen (statement pinned, centred), 1 when its bottom does; a short pause
    // before the first word and a short hold at the end
    const progress = () => {
      const el = track.current ?? root;
      const r = el.getBoundingClientRect();
      const pinned = Math.max(1, r.height - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -r.top / pinned));
      return Math.min(1, Math.max(0, (raw - DELAY) / (1 - DELAY - HOLD)));
    };
    let raf = 0;
    const frame = () => {
      raf = 0;
      paint(progress());
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [lines, track]);

  return (
    <p ref={ref} className={className} style={{ margin: 0, fontFamily: "Anton, 'Inter', sans-serif", fontWeight: 400, textTransform: "uppercase", lineHeight: 1.04, letterSpacing: "0.002em", ...style }}>
      {lines.map((line, li) => (
        <span key={li} style={{ display: "block", whiteSpace: wrap ? "normal" : "nowrap" }}>
          {words(line).map((w, wi) => (
            <span key={wi}>
              {wi > 0 && " "}
              <span data-fill style={{ opacity: GHOST, willChange: "opacity" }}>
                {w.parts.map((pt, j) => (
                  <span key={j} style={{ color: pt.bold ? ACCENT : FILL }}>
                    {pt.text}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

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
  const track = useRef<HTMLDivElement>(null);
  return (
    <section aria-label="Introduction" className="relative w-full bg-[#161616]">
      <CurvedTop variant={variant} />
      {/* tall track: the statement stays pinned mid-screen while it fills over a long scroll */}
      <div ref={track} className={desktop ? "intro-track-d" : "intro-track-m"} style={{ position: "relative" }}>
        <div className="intro-pin" style={{ position: "sticky", top: 0, display: "flex", alignItems: "center", overflow: "hidden" }}>
          <div style={{ width: "100%", padding: desktop ? "0 48px" : "0 16px", zoom: desktop ? zoom : undefined }}>
            {/* desktop: one line per sentence, sized to the content width; mobile: words wrap at poster size */}
            <ScrollFillStatement lines={INTRO_LINES} track={track} wrap={!desktop} className={desktop ? "intro-fill-d" : "intro-fill-m"} />
          </div>
        </div>
      </div>
      <style>{`
        .intro-pin { height: 100vh; height: 100svh; }
        .intro-track-d { height: 270vh; }
        .intro-track-m { height: 250vh; height: 250svh; }
        .intro-fill-d { font-size: 116px; }
        .intro-fill-m { font-size: min(72px, 18.5vw, 7vh); font-size: min(72px, 18.5vw, 7svh); }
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
