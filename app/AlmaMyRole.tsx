/**
 * Alma case study — My Role.
 *
 * Sits between "Main problem" and the Process Flow on both artboards. Built in Alma's
 * own language: the salmon section pill used by "Main problem" / "Our
 * Solution", Sura 700 for the headline, Poppins for everything else. My Role
 * is a dark section (Role / Timeline / Stack as cream cards); the Process
 * Flow stays on Alma's peach.
 *
 * Process flow: four identical dark-brown Sura pills joined by thick coral
 * arrows (a VectorCraft export, imports/AlmaMyRole/flow-arrow.svg).
 *
 * No divider lines (case-study rule): columns and blocks are separated by
 * spacing only.
 *
 * Content is exactly what Yotam supplied; nothing added.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import arrow from "@/imports/AlmaMyRole/flow-arrow.svg";
import { CASE_STUDY_THEME } from "./caseStudies";

const T = CASE_STUDY_THEME.alma;
const INK = T.ink; // #4f2115
const PILL = "#f6967d"; // Alma's section pill (Main problem / Our Solution)
const SURA = "'Sura', sans-serif";
const POPPINS = "'Poppins', sans-serif";
/**
 * My Role is a dark section (colours sampled from Yotam's reference):
 * warm near-black ground, cream headline, cream cards with dark text,
 * Alma's coral pill, soft coral stack tags. Pill and headline use exactly the
 * Main problem styles (pill: Poppins 700 30px ink; headline: Sura 700 92/95,
 * 60px below the pill; mobile: 16px pill, 29.75/34.7 headline, 26.4px gap). Spacing separates the cards
 * (no divider lines).
 */
const DARK_BG = "#36110c";
const DARK_HEAD = "#fffaf2";
/** Alma's dark-section palette, shared with the other dark sections (Our Solution). */
export const ALMA_DARK = { bg: DARK_BG, head: DARK_HEAD, body: "#fbf3ee" } as const;
const CARD_BG = "#fcf0e8";
const CARD_LABEL = "#260605";
const CARD_TEXT = "#360c06";
const TAG_BG = "#fbd4c9";
const TAG_TEXT = "#280a07";

/** Headline, set as two lines on desktop and mobile. */
const HEADLINE = ["Leading the", "end-to-end design"];
const ROLE = ["Product Designer", "(UX/UI)"];
const TIMELINE = ["Jan – Mar 2026", "(3 months)"];
const STACK = [["Claude", "ChatGPT", "Gemini"], ["Figma", "Figma Make"]];
const PROCESS = ["Research", "UX Flow", "UI Design", "Handoff"];
const FLOW_TEXT = "#fdf0e8"; // warm cream (Alma surface)
const FLOW_RING = "#fffaf7"; // soft light outline around each pill, as in the reference

/**
 * Mobile artboard height of this section. Fixed, so the mobile artboard's fixed
 * frame heights grow by exactly this. The section paints 1px more and overlaps
 * the next one by 1px (no hairline at fractional scales); net flow = this value.
 */
export const ALMA_MY_ROLE_MOBILE_HEIGHT = 656;

function Pill({ desktop }: { desktop: boolean }) {
  return (
    <div
      style={{
        background: PILL,
        borderRadius: 999,
        height: desktop ? 88 : 42.144,
        width: desktop ? 442 : undefined,
        padding: desktop ? 0 : "0 26.44px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-start",
      }}
    >
      <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: desktop ? 30 : 16, lineHeight: 1, color: INK, whiteSpace: "nowrap" }}>My Role</span>
    </div>
  );
}

function Lines({ lines, style }: { lines: string[]; style: React.CSSProperties }) {
  return (
    <p style={{ margin: 0, ...style }}>
      {lines.map((l, i) => (
        <span key={i} style={{ display: "block" }}>{l}</span>
      ))}
    </p>
  );
}

function Tags({ desktop }: { desktop: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: desktop ? 21 : 8 }}>
      {STACK.map((row, r) => (
        <div key={r} style={{ display: "flex", gap: desktop ? 21 : 8 }}>
          {row.map((t) => (
            <span
              key={t}
              style={{
                background: TAG_BG,
                color: TAG_TEXT,
                borderRadius: 999,
                fontFamily: POPPINS,
                fontWeight: 600,
                fontSize: desktop ? 28 : 14,
                lineHeight: 1,
                height: desktop ? 69 : 34,
                minWidth: desktop ? 207 : 0,
                padding: desktop ? "0 38px" : "0 16px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function InfoCard({ desktop, children, style }: { desktop: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: CARD_BG, borderRadius: desktop ? 37 : 20, padding: desktop ? "32px 51px 38px" : "16px 18px 18px", minWidth: 0, ...style }}>
      {children}
    </div>
  );
}

function FlowPill({ label, desktop }: { label: string; desktop: boolean }) {
  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        width: desktop ? 330 : 236,
        height: desktop ? 118 : 58,
        borderRadius: 999,
        background: INK,
        boxShadow: `0 0 0 ${desktop ? 4 : 2.5}px ${FLOW_RING}`,
        color: FLOW_TEXT,
        fontFamily: SURA,
        fontWeight: 700,
        fontSize: desktop ? 50 : 24,
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

export function AlmaMyRoleDesktop() {
  const label: React.CSSProperties = { margin: 0, fontFamily: POPPINS, fontWeight: 700, fontSize: 41, lineHeight: "50px", color: CARD_LABEL };
  const value: React.CSSProperties = { fontFamily: POPPINS, fontWeight: 400, fontSize: 37, lineHeight: "53px", color: CARD_TEXT, marginTop: 22 };
  return (
    <section data-name="My Role" className="relative shrink-0 w-full" style={{ background: DARK_BG, marginBottom: -1 }}>
      <div style={{ display: "flex", flexDirection: "column", padding: "134px 150px 134px" }}>
        <Pill desktop />
        <h2 style={{ margin: "60px 0 0", fontFamily: SURA, fontWeight: 700, fontSize: 92, lineHeight: "95px", color: DARK_HEAD }}>
          {HEADLINE.map((l) => (
            <span key={l} style={{ display: "block", whiteSpace: "nowrap" }}>{l}</span>
          ))}
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "459fr 447fr 775fr", gap: 30, margin: "72px -40px 0" }}>
          <InfoCard desktop>
            <p style={label}>Role</p>
            <Lines lines={ROLE} style={value} />
          </InfoCard>
          <InfoCard desktop>
            <p style={label}>Timeline</p>
            <Lines lines={TIMELINE} style={value} />
          </InfoCard>
          <InfoCard desktop>
            <p style={label}>Stack</p>
            <div style={{ marginTop: 18 }}>
              <Tags desktop />
            </div>
          </InfoCard>
        </div>
      </div>
    </section>
  );
}

export function AlmaMyRoleMobile() {
  const label: React.CSSProperties = { margin: 0, fontFamily: POPPINS, fontWeight: 700, fontSize: 18, lineHeight: "24px", color: CARD_LABEL };
  const value: React.CSSProperties = { fontFamily: POPPINS, fontWeight: 400, fontSize: 16, lineHeight: "22px", color: CARD_TEXT, marginTop: 8 };
  return (
    <section data-name="My Role" className="relative shrink-0 w-full overflow-hidden" style={{ background: DARK_BG, height: ALMA_MY_ROLE_MOBILE_HEIGHT + 1, marginBottom: -1 }}>
      <div style={{ width: 324.755, margin: "0 auto", padding: "52.886px 0 0", display: "flex", flexDirection: "column" }}>
        <Pill desktop={false} />
        <h2 style={{ margin: "26.443px 0 0", fontFamily: SURA, fontWeight: 700, fontSize: 29.749, lineHeight: "34.707px", color: DARK_HEAD }}>
          {HEADLINE.map((l) => (
            <span key={l} style={{ display: "block", whiteSpace: "nowrap" }}>{l}</span>
          ))}
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10, marginTop: 26 }}>
          <InfoCard desktop={false}>
            <p style={label}>Role</p>
            <Lines lines={ROLE} style={value} />
          </InfoCard>
          <InfoCard desktop={false}>
            <p style={label}>Timeline</p>
            <Lines lines={TIMELINE} style={value} />
          </InfoCard>
          <InfoCard desktop={false}>
            <p style={label}>Stack</p>
            <div style={{ marginTop: 12 }}>
              <Tags desktop={false} />
            </div>
          </InfoCard>
        </div>
      </div>
    </section>
  );
}

/**
 * Process Flow — its own section right after My Role, with the same vertical
 * breathing room as "Main problem" (134px top and bottom on desktop, 52.886px
 * on mobile). Its peach is Main problem's first colour, so My Role → Process
 * Flow → Main problem join without seams.
 */
const FLOW_BG = "rgb(251, 221, 212)";
const FLOW_PAD_MOBILE = 52.886;
/** Mobile artboard height of the Process Flow section (fixed, like My Role). */
export const ALMA_FLOW_MOBILE_HEIGHT = 484;

/**
 * Scroll reveal for each Process Flow item (pill or arrow): it fades in and
 * rises 18px the first time it enters the lower part of the viewport.
 * Desktop: the row enters together, so items are staggered left to right.
 * Mobile: items are stacked, so each one reveals as it is scrolled to.
 * prefers-reduced-motion (or no IntersectionObserver): shown immediately.
 * The wrapper is a flex box of exactly the item's size, so layout is unchanged.
 */
/**
 * Mobile: items that enter the viewport together still appear one after
 * another, top to bottom. Entries from the same frame are collected, sorted
 * by on-screen position, then given increasing delays.
 */
let flowQueueFreeAt = 0;
let flowBatch: { el: Element; start: (delay: number) => void }[] = [];
function enqueueReveal(el: Element, start: (delay: number) => void) {
  flowBatch.push({ el, start });
  if (flowBatch.length > 1) return;
  requestAnimationFrame(() => {
    const batch = flowBatch.sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top);
    flowBatch = [];
    for (const item of batch) {
      const now = performance.now();
      const at = Math.max(now, flowQueueFreeAt);
      flowQueueFreeAt = at + FLOW_STAGGER_MS;
      item.start(Math.round(at - now));
    }
  });
}

function Reveal({ delay, children }: { delay: number | "queue"; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [wait, setWait] = useState(typeof delay === "number" ? delay : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          if (delay === "queue") {
            enqueueReveal(el, (d) => {
              setWait(d);
              setShown(true);
            });
          } else {
            setShown(true);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      data-flow-reveal={shown ? "in" : "out"}
      style={{
        display: "flex",
        flexShrink: 0,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(18px)",
        transition: "opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.22, 0.61, 0.36, 1)",
        transitionDelay: shown ? `${wait}ms` : "0ms",
      }}
    >
      {children}
    </div>
  );
}

const FLOW_STAGGER_MS = 140;

export function AlmaFlowDesktop() {
  return (
    <section data-name="Process Flow" aria-label="Process" className="relative shrink-0 w-full" style={{ background: FLOW_BG, marginBottom: -1 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "134px 150px" }}>
        {PROCESS.map((label, i) => (
          <div key={label} style={{ display: "contents" }}>
            {i > 0 && (
              <Reveal delay={(2 * i - 1) * FLOW_STAGGER_MS}>
                <img src={arrow} alt="" aria-hidden="true" style={{ width: 62, height: "auto", flexShrink: 0 }} />
              </Reveal>
            )}
            <Reveal delay={2 * i * FLOW_STAGGER_MS}>
              <FlowPill label={label} desktop />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AlmaFlowMobile() {
  return (
    <section
      data-name="Process Flow"
      aria-label="Process"
      className="relative shrink-0 w-full overflow-hidden"
      style={{ background: FLOW_BG, height: ALMA_FLOW_MOBILE_HEIGHT + 1, marginBottom: -1 }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: `${FLOW_PAD_MOBILE}px 0` }}>
        {PROCESS.map((label, i) => (
          <div key={label} style={{ display: "contents" }}>
            {i > 0 && (
              <Reveal delay="queue">
                <img src={arrow} alt="" aria-hidden="true" style={{ width: 30, height: "auto", transform: "rotate(90deg)", margin: "14px 0" }} />
              </Reveal>
            )}
            <Reveal delay="queue">
              <FlowPill label={label} desktop={false} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
