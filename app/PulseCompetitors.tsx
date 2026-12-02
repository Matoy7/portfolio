/**
 * Pulse case study — "Competitor Analysis" section (desktop + mobile).
 *
 * Sits right after "03 / Problem". Built in the case study's artboard units
 * (desktop 1920px, mobile 375px; CaseStudyLayout scales them to the viewport)
 * using the Problem section's tokens: white background, navy #0c0c1a,
 * purple #7b5cf6, Inter.
 *
 * Content is exactly the reference. Edit the constants below.
 *
 * Desktop: compact cards in one row of four; each shows logo, name, category
 * and a small "VIEW DETAILS" cue. On hover the name moves up beside the logo,
 * the description replaces the category and the card tints slightly.
 * Mobile: a swipeable carousel; tap a card to reveal its description, tap
 * again to hide it. Fixed card
 * sizes, so nothing moves.
 */

import { useState, type CSSProperties } from "react";
import { MobileCarousel } from "./MobileCarousel";
import { PULSE } from "./pulseTokens";
import { PulseLabel, PULSE_SECTION } from "./PulseLabel";
import gameAnalyticsLogo from "@/imports/PulseCompetitors/gameanalytics.svg";
import unityLogo from "@/imports/PulseCompetitors/unity.svg";
import amplitudeLogo from "@/imports/PulseCompetitors/amplitude.svg";
import datadogLogo from "@/imports/PulseCompetitors/datadog.svg";

/** Section number — Pulse sections are numbered consecutively; update if the order changes. */
export const COMPETITORS_NUMBER = PULSE_SECTION.competitors;

export const COMPETITORS: {
  name: string;
  category: string;
  text: string;
  /** Official brand logo (SVG). null = logo file not supplied yet. */
  logo: string | null;
}[] = [
  {
    name: "GameAnalytics",
    category: "Gaming Analytics",
    text: "A specialized gaming analytics platform with retention, funnels, engagement, revenue and technical health.",
    logo: gameAnalyticsLogo,
  },
  {
    name: "Unity Analytics",
    category: "Gaming Analytics",
    text: "Analytics for Unity games with built-in dashboards for game performance, retention and revenue.",
    logo: unityLogo,
  },
  {
    name: "Amplitude",
    category: "Product Analytics",
    text: "A product analytics platform for user behavior, funnels, cohorts and feature adoption.",
    logo: amplitudeLogo,
  },
  {
    name: "Datadog",
    category: "Monitoring & Errors",
    text: "A monitoring platform for tracking errors, grouping issues, and understanding user impact.",
    logo: datadogLogo,
  },
];

// design tokens (app/pulseTokens)
const NAVY = PULSE.color.ink;
const PURPLE = PULSE.color.accent;
const CARD_BG = PULSE.color.lav100;
const PILL_BG = PULSE.color.lav200;
const PILL_TEXT = PULSE.color.accentStrong;
const FONT = PULSE.font;
const EASE = PULSE.ease;
export const COMPETITORS_HEADING = "Key Players in the Market";

function Logo({ c, size }: { c: (typeof COMPETITORS)[number]; size: number }) {
  if (c.logo) return <img src={c.logo} alt={`${c.name} logo`} style={{ width: size, height: size, objectFit: "contain", display: "block", flexShrink: 0 }} />;
  // GameAnalytics: official logo file pending
  return <div aria-hidden style={{ width: size, height: size, flexShrink: 0 }} />;
}

const Label = ({ size }: { size: "desktop" | "mobile" }) => <PulseLabel number={COMPETITORS_NUMBER} text="Competitor Analysis" desktop={size === "desktop"} />;

function Pill({ children, d }: { children: string; d: boolean }) {
  return (
    <span style={{ display: "inline-block", padding: d ? "5px 16px" : "2px 9px", borderRadius: 999, background: PILL_BG, color: PILL_TEXT, fontSize: d ? 18 : 11, lineHeight: d ? "26px" : "16px", fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const COMPETITORS_DESKTOP_HEIGHT = 800; // fixed so the desktop thank-you block offset stays exact

const CARD_BG_ACTIVE = "#ebe4fb"; // a touch deeper than lav100 while a card is open
const cardShell = (active: boolean, radius: number, ring: number): CSSProperties => ({
  position: "relative",
  borderRadius: radius,
  background: active ? CARD_BG_ACTIVE : CARD_BG,
  overflow: "hidden",
  boxShadow: active ? `inset 0 0 0 ${ring}px rgba(98,32,199,0.35)` : `inset 0 0 0 ${ring}px rgba(98,32,199,0)`,
  transition: `box-shadow 360ms ${EASE}, background-color 360ms ${EASE}`,
  cursor: "pointer",
  WebkitTapHighlightColor: "transparent",
});
/** "VIEW DETAILS" — tells the card holds more; bottom-right, small, accent purple, no icon */
function ViewDetails({ active, size, style }: { active: boolean; size: number; style: CSSProperties }) {
  return (
    <span
      aria-hidden
      style={{
        position: "absolute",
        margin: 0,
        fontSize: size,
        lineHeight: 1.4,
        fontWeight: 600,
        letterSpacing: `${size * 0.09}px`,
        color: PURPLE,
        whiteSpace: "nowrap",
        opacity: active ? 0 : 0.85,
        transition: `opacity 240ms ${EASE}`,
        pointerEvents: "none",
        ...style,
      }}
    >
      VIEW DETAILS
    </span>
  );
}

/** name + category: visible at rest, steps aside on hover */
const hideOnOpen = (active: boolean): CSSProperties => ({
  opacity: active ? 0 : 1,
  transform: active ? "translateY(-8px)" : "none",
  transition: `opacity 240ms ${EASE}, transform 420ms ${EASE}`,
  pointerEvents: "none",
});
/** description: hidden at rest, fades in in the same place */
const showOnOpen = (active: boolean): CSSProperties => ({
  opacity: active ? 1 : 0,
  transform: active ? "none" : "translateY(8px)",
  transition: `opacity 340ms ${EASE} ${active ? "100ms" : "0ms"}, transform 420ms ${EASE}`,
  pointerEvents: "none",
});

const D = { h: 280, pad: 36, logo: 60, name: 44, gap: 12, pill: 36 };
// rest: name + category stacked at the bottom-left.
// hover: the name glides up beside the logo (slightly smaller), the category fades,
// and the description fades in at the bottom.
const NAME_REST_TOP = D.h - D.pad - (D.name + D.gap + D.pill);
const NAME_OPEN_SCALE = 0.8;
const NAME_OPEN_X = D.logo + 18;
const NAME_OPEN_Y = D.pad + (D.logo - D.name * NAME_OPEN_SCALE) / 2 - NAME_REST_TOP;

function DesktopCard({ c, active, onEnter, onLeave }: { c: (typeof COMPETITORS)[number]; active: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <div onMouseEnter={onEnter} onMouseLeave={onLeave} onClick={onEnter} style={{ ...cardShell(active, PULSE.radius.card, 1.5), height: D.h }}>
      <div style={{ position: "absolute", left: D.pad, top: D.pad }}><Logo c={c} size={D.logo} /></div>
      <p
        style={{
          position: "absolute",
          left: D.pad,
          top: NAME_REST_TOP,
          margin: 0,
          fontSize: 36,
          lineHeight: `${D.name}px`,
          fontWeight: 700,
          letterSpacing: "-1.1px",
          color: NAVY,
          whiteSpace: "nowrap",
          transformOrigin: "top left",
          transform: active ? `translate(${NAME_OPEN_X}px, ${NAME_OPEN_Y}px) scale(${NAME_OPEN_SCALE})` : "none",
          transition: `transform 480ms ${EASE}`,
          pointerEvents: "none",
        }}
      >
        {c.name}
      </p>
      <div style={{ position: "absolute", left: D.pad, top: NAME_REST_TOP + D.name + D.gap, ...hideOnOpen(active) }}>
        <Pill d>{c.category}</Pill>
      </div>
      <p style={{ position: "absolute", left: D.pad, right: D.pad, bottom: D.pad - 4, margin: 0, fontSize: 21, lineHeight: 1.4, color: NAVY, ...showOnOpen(active) }}>{c.text}</p>
      {/* bottom-right corner, below the category line so even the longest pill never meets it */}
      <ViewDetails active={active} size={15} style={{ right: 28, bottom: 13 }} />
    </div>
  );
}

export function PulseCompetitorsDesktop() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section data-name="Competitor Analysis" style={{ position: "relative", flexShrink: 0, width: "100%", height: COMPETITORS_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ boxSizing: "border-box", padding: "112px 153.677px 0" }}>
        <Label size="desktop" />
        <h2 style={{ margin: "48px 0 0", fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.4326px", color: NAVY }}>{COMPETITORS_HEADING}</h2>
        <div style={{ width: 120, height: 7, borderRadius: 7, background: PURPLE, marginTop: 30 }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginTop: 64 }} onMouseLeave={() => setActive(null)}>
          {COMPETITORS.map((c, i) => (
            <DesktopCard key={c.name} c={c} active={active === i} onEnter={() => setActive(i)} onLeave={() => setActive((cur) => (cur === i ? null : cur))} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
// carousel slide: one competitor per card — logo, name, category and the description, all visible
const M = { w: 300, h: 170, pad: 18, logo: 40 };

function MobileCard({ c }: { c: (typeof COMPETITORS)[number] }) {
  // tap to reveal the description, tap again to hide it (same card size either way)
  const [open, setOpen] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${c.name}: ${open ? "hide" : "view"} details`}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((o) => !o);
        }
      }}
      style={{ ...cardShell(open, PULSE.radius.cardMobile, 1.5), width: M.w, height: M.h, boxSizing: "border-box", padding: M.pad, outline: "none" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Logo c={c} size={M.logo} />
        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 18, lineHeight: "22px", fontWeight: 700, letterSpacing: "-0.4px", color: NAVY, whiteSpace: "nowrap" }}>{c.name}</p>
          <div style={{ marginTop: 6 }}><Pill d={false}>{c.category}</Pill></div>
        </div>
      </div>
      <p style={{ margin: "14px 0 0", fontSize: 13, lineHeight: "19px", color: NAVY, ...showOnOpen(open) }}>{c.text}</p>
      <ViewDetails active={open} size={10.5} style={{ right: M.pad, bottom: M.pad - 2 }} />
    </div>
  );
}

export function PulseCompetitorsMobile() {
  return (
    <section data-name="Competitor Analysis" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ padding: "64px 24px 64px" }}>
        <Label size="mobile" />
        <h2 style={{ margin: "24px 0 0", fontSize: 28, lineHeight: "34px", fontWeight: 800, letterSpacing: "-1px", color: NAVY }}>{COMPETITORS_HEADING}</h2>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: PURPLE, marginTop: 14 }} />
        <div style={{ marginTop: 24 }}>
          <MobileCarousel label="Key players in the market" slideWidth={M.w} slides={COMPETITORS.map((c) => <MobileCard key={c.name} c={c} />)} />
        </div>
      </div>
    </section>
  );
}
