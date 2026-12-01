import { useEffect, useRef, useState } from "react";
import { MobileCarousel } from "./MobileCarousel";
/**
 * Pulse case study — "Key Insights" section (desktop + mobile).
 * Sits right before the Solution section. Same tokens as My Role /
 * Competitor Analysis (white, deep navy, Pulse purple, Inter).
 * Content is exactly the reference; edit the constants below.
 * Rows fade in one after another (once) when the section enters the viewport.
 * Mobile: the four insights are a swipeable carousel.
 */

/** Section number — consecutive with the other Pulse sections (desktop / mobile differ by the mobile-only Persona label). */
export const KEY_INSIGHTS_NUMBER_DESKTOP = "05";
export const KEY_INSIGHTS_NUMBER_MOBILE = "06";

export const KEY_INSIGHTS: { title: string; text: string }[] = [
  { title: "Clarity", text: "Give a quick, focused view of game performance before diving into details." },
  { title: "Context", text: "Make data meaningful with trends, time range and relevant comparisons." },
  { title: "Journey", text: "Reveal what players do, where they drop off and how they progress." },
  { title: "Priority", text: "Focus on the issues that have the biggest impact on players." },
];

const NAVY = "#13103a";
const PURPLE = "#6220c7";
const LABEL_PURPLE = "#7b5cf6";
const TILE_BG = "#f3effe";
const FONT = "'Inter', sans-serif";

/** Staggered entrance: opacity 0→1 + translateY(16px)→0, 650ms ease-out, 250ms apart, once. */
function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"hidden" | "shown" | "instant">("hidden");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setState("instant");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const row = (i: number): React.CSSProperties =>
    state === "instant"
      ? {}
      : {
          opacity: state === "shown" ? 1 : 0,
          transform: state === "shown" ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: `${i * 250}ms`,
          willChange: state === "shown" ? undefined : "opacity, transform",
        };
  return { ref, row };
}

function Label({ desktop }: { desktop: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: desktop ? 11.073 : 8, lineHeight: desktop ? "41.621px" : "20px" }}>
      <span style={{ color: LABEL_PURPLE, fontSize: desktop ? 27.747 : 16, fontWeight: 500, letterSpacing: desktop ? "0.5549px" : "0.7px" }}>
        {desktop ? KEY_INSIGHTS_NUMBER_DESKTOP : KEY_INSIGHTS_NUMBER_MOBILE}
      </span>
      <span style={{ color: "#b9b4cf", fontSize: desktop ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: desktop ? 28 : 16, letterSpacing: desktop ? "0.5549px" : "1.4px", textTransform: desktop ? "none" : "uppercase" }}>Key Insights</span>
    </div>
  );
}

export const KEY_INSIGHTS_DESKTOP_HEIGHT = 1080; // fixed so the desktop thank-you block offset stays exact

const num = (i: number) => String(i + 1).padStart(2, "0");

export function PulseKeyInsightsDesktop() {
  const { ref, row } = useReveal();
  return (
    <section ref={ref} data-name="Key Insights" style={{ position: "relative", flexShrink: 0, width: "100%", height: KEY_INSIGHTS_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ boxSizing: "border-box", padding: "84px 153.68px 0 120px" }}>
        <Label desktop />
        <div style={{ display: "flex", flexDirection: "column", gap: 92, marginTop: 92 }}>
          {KEY_INSIGHTS.map((k, i) => (
            <div key={k.title} style={{ display: "flex", alignItems: "center", ...row(i) }}>
              <div style={{ width: 122, height: 106, borderRadius: 22, background: TILE_BG, display: "grid", placeItems: "center", flexShrink: 0, color: PURPLE, fontSize: 52, fontWeight: 800, letterSpacing: "-1px" }}>
                {num(i)}
              </div>
              {/* same type scale as the About section: title 92px, body 28px */}
              <p style={{ margin: "0 0 0 56px", width: 560, flexShrink: 0, fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.4326px", color: NAVY }}>{k.title}</p>
              <p style={{ margin: 0, maxWidth: 720, fontSize: 28, lineHeight: "48.444px", letterSpacing: "0.2768px", color: NAVY }}>{k.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PulseKeyInsightsMobile() {
  const { ref, row } = useReveal();
  return (
    <section ref={ref} data-name="Key Insights" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ padding: "40px 24px 56px" }}>
        <Label desktop={false} />
        {/* mobile: swipeable carousel, one insight per card (same tile, type and copy) */}
        <div style={{ marginTop: 30 }}>
          <MobileCarousel
            label="Key insights"
            slideWidth={300}
            slides={KEY_INSIGHTS.map((k, i) => (
              <div key={k.title} style={{ boxSizing: "border-box", width: 300, height: 164, padding: 20, borderRadius: 18, background: "#fff", boxShadow: "inset 0 0 0 1.5px #ece6fb", ...row(i) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 46, height: 40, borderRadius: 10, background: TILE_BG, display: "grid", placeItems: "center", flexShrink: 0, color: PURPLE, fontSize: 19, fontWeight: 800 }}>{num(i)}</div>
                  {/* same type scale as the mobile About section: title 24px, body 16px */}
                  <p style={{ margin: 0, fontSize: 24, lineHeight: "29px", fontWeight: 800, letterSpacing: "-1px", color: NAVY }}>{k.title}</p>
                </div>
                <p style={{ margin: "14px 0 0", fontSize: 16, lineHeight: "22px", color: NAVY }}>{k.text}</p>
              </div>
            ))}
          />
        </div>
      </div>
    </section>
  );
}
