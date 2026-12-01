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
 * Compact cards (one row of four on desktop, a list on mobile). Each shows
 * logo, name and category. On hover (desktop) the name moves up beside the
 * logo and the description replaces the category; on tap (mobile) the name and
 * category give way to the description while the logo stays. Fixed card
 * sizes, so nothing moves.
 */

import { useState, type CSSProperties } from "react";
import gameAnalyticsLogo from "@/imports/PulseCompetitors/gameanalytics.svg";
import unityLogo from "@/imports/PulseCompetitors/unity.svg";
import amplitudeLogo from "@/imports/PulseCompetitors/amplitude.svg";
import datadogLogo from "@/imports/PulseCompetitors/datadog.svg";

/** Section number — Pulse sections are numbered consecutively; update if the order changes. */
export const COMPETITORS_NUMBER = "04";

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

const NAVY = "#13103a";
const PURPLE = "#6220c7";
const LABEL_PURPLE = "#7b5cf6";
const CARD_BG = "#f1edfa";
const PILL_BG = "#e3dbfb";
const PILL_TEXT = "#3b1e8f";
const FONT = "'Inter', sans-serif";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
export const COMPETITORS_HEADING = "Key Players in the Market";

function Logo({ c, size }: { c: (typeof COMPETITORS)[number]; size: number }) {
  if (c.logo) return <img src={c.logo} alt={`${c.name} logo`} style={{ width: size, height: size, objectFit: "contain", display: "block", flexShrink: 0 }} />;
  // GameAnalytics: official logo file pending
  return <div aria-hidden style={{ width: size, height: size, flexShrink: 0 }} />;
}

function Label({ size }: { size: "desktop" | "mobile" }) {
  const d = size === "desktop";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: d ? 11.073 : 8, lineHeight: d ? "41.621px" : "20px" }}>
      <span style={{ color: LABEL_PURPLE, fontSize: d ? 27.747 : 16, fontWeight: 500, letterSpacing: d ? "0.5549px" : "0.7px" }}>{COMPETITORS_NUMBER}</span>
      <span style={{ color: "#b9b4cf", fontSize: d ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: d ? 28 : 16, letterSpacing: d ? "0.5549px" : "1.4px", textTransform: d ? "none" : "uppercase" }}>Competitor Analysis</span>
    </div>
  );
}

function Pill({ children, d }: { children: string; d: boolean }) {
  return (
    <span style={{ display: "inline-block", padding: d ? "5px 16px" : "2px 9px", borderRadius: 999, background: PILL_BG, color: PILL_TEXT, fontSize: d ? 18 : 11, lineHeight: d ? "26px" : "16px", fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const COMPETITORS_DESKTOP_HEIGHT = 800; // fixed so the desktop thank-you block offset stays exact

const cardShell = (active: boolean, radius: number, ring: number): CSSProperties => ({
  position: "relative",
  borderRadius: radius,
  background: CARD_BG,
  overflow: "hidden",
  boxShadow: active ? `inset 0 0 0 ${ring}px rgba(98,32,199,0.35)` : `inset 0 0 0 ${ring}px rgba(98,32,199,0)`,
  transition: `box-shadow 360ms ${EASE}`,
  cursor: "pointer",
  WebkitTapHighlightColor: "transparent",
});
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
    <div onMouseEnter={onEnter} onMouseLeave={onLeave} onClick={onEnter} style={{ ...cardShell(active, 24, 1.5), height: D.h }}>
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
    </div>
  );
}

export function PulseCompetitorsDesktop() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section data-name="Competitor Analysis" style={{ position: "relative", flexShrink: 0, width: "100%", height: COMPETITORS_DESKTOP_HEIGHT, background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ boxSizing: "border-box", padding: "112px 153.677px 0" }}>
        <Label size="desktop" />
        <h2 style={{ margin: "48px 0 0", fontSize: 92, lineHeight: "100px", fontWeight: 800, letterSpacing: "-3.6px", color: NAVY }}>{COMPETITORS_HEADING}</h2>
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
const M = { h: 96, padX: 16, logo: 40 };

function MobileCard({ c, active, onTap }: { c: (typeof COMPETITORS)[number]; active: boolean; onTap: () => void }) {
  const right: CSSProperties = { position: "absolute", left: M.padX + M.logo + 14, right: M.padX, top: "50%" };
  return (
    <div onClick={onTap} style={{ ...cardShell(active, 18, 1.5), height: M.h }}>
      <div style={{ position: "absolute", left: M.padX, top: (M.h - M.logo) / 2 }}><Logo c={c} size={M.logo} /></div>
      <div style={{ ...right, ...hideOnOpen(active), transform: `translateY(-50%) ${active ? "translateY(-8px)" : ""}` }}>
        <p style={{ margin: 0, fontSize: 18, lineHeight: "22px", fontWeight: 700, letterSpacing: "-0.4px", color: NAVY, whiteSpace: "nowrap" }}>{c.name}</p>
        <div style={{ marginTop: 6 }}><Pill d={false}>{c.category}</Pill></div>
      </div>
      <p style={{ ...right, margin: 0, fontSize: 13, lineHeight: "19px", color: NAVY, ...showOnOpen(active), transform: `translateY(-50%) ${active ? "" : "translateY(8px)"}` }}>{c.text}</p>
    </div>
  );
}

export function PulseCompetitorsMobile() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section data-name="Competitor Analysis" style={{ position: "relative", flexShrink: 0, width: "100%", background: "#fff", fontFamily: FONT, color: NAVY }}>
      <div style={{ padding: "40px 24px 56px" }}>
        <Label size="mobile" />
        <h2 style={{ margin: "24px 0 0", fontSize: 28, lineHeight: "34px", fontWeight: 800, letterSpacing: "-1px", color: NAVY }}>{COMPETITORS_HEADING}</h2>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: PURPLE, marginTop: 14 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
          {COMPETITORS.map((c, i) => (
            <MobileCard key={c.name} c={c} active={open === i} onTap={() => setOpen((cur) => (cur === i ? null : i))} />
          ))}
        </div>
      </div>
    </section>
  );
}
