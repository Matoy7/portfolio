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
 * Each card shows logo, name and category; the description is hidden and
 * appears on hover (desktop) or tap (mobile). Cards have a fixed height so
 * nothing moves: at rest the logo/name/category sit centred, on hover they
 * glide to the top and the description fades in beneath.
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
    <span style={{ display: "inline-block", padding: d ? "7px 22px" : "3px 11px", borderRadius: 999, background: PILL_BG, color: PILL_TEXT, fontSize: d ? 22 : 12, lineHeight: d ? "30px" : "17px", fontWeight: 600 }}>{children}</span>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const COMPETITORS_DESKTOP_HEIGHT = 1240; // fixed so the desktop thank-you block offset stays exact

// fixed card geometry (artboard units) so hover never changes layout
const D = { h: 340, padT: 44, padB: 48, head: 110 }; // head = name (44) + gap (16) + pill (44) + 6
const D_REST = (D.h - D.padT - D.padB - D.head) / 2;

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
const glide = (active: boolean, rest: number): CSSProperties => ({ transform: active ? "none" : `translateY(${rest}px)`, transition: `transform 460ms ${EASE}` });
const reveal = (active: boolean): CSSProperties => ({
  opacity: active ? 1 : 0,
  transform: active ? "none" : "translateY(8px)",
  transition: `opacity 340ms ${EASE} ${active ? "140ms" : "0ms"}, transform 460ms ${EASE}`,
});

function DesktopCard({ c, active, onEnter, onLeave }: { c: (typeof COMPETITORS)[number]; active: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <div onMouseEnter={onEnter} onMouseLeave={onLeave} onClick={onEnter} style={{ ...cardShell(active, 28, 2), height: D.h, boxSizing: "border-box", padding: `${D.padT}px 52px ${D.padB}px 64px`, display: "flex", alignItems: "flex-start", gap: 30 }}>
      <div style={{ paddingTop: 2, ...glide(active, D_REST + 9) }}><Logo c={c} size={92} /></div>
      <div style={{ minWidth: 0 }}>
        <div style={glide(active, D_REST)}>
          <p style={{ margin: "6px 0 0", fontSize: 36, lineHeight: "44px", fontWeight: 700, letterSpacing: "-1.1px", color: NAVY }}>{c.name}</p>
          <div style={{ marginTop: 16 }}><Pill d>{c.category}</Pill></div>
        </div>
        <p style={{ margin: "20px 0 0", fontSize: 26, lineHeight: "38px", color: NAVY, maxWidth: 560, ...reveal(active) }}>{c.text}</p>
      </div>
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginTop: 64 }} onMouseLeave={() => setActive(null)}>
          {COMPETITORS.map((c, i) => (
            <DesktopCard key={c.name} c={c} active={active === i} onEnter={() => setActive(i)} onLeave={() => setActive((cur) => (cur === i ? null : cur))} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
const M = { h: 186, padT: 18, padB: 20, head: 71 }; // logo row (36) + gap (12) + pill (23)
const M_REST = (M.h - M.padT - M.padB - M.head) / 2;

function MobileCard({ c, active, onTap }: { c: (typeof COMPETITORS)[number]; active: boolean; onTap: () => void }) {
  return (
    <div onClick={onTap} style={{ ...cardShell(active, 20, 1.5), height: M.h, boxSizing: "border-box", padding: `${M.padT}px 18px ${M.padB}px` }}>
      <div style={glide(active, M_REST)}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Logo c={c} size={36} />
          <p style={{ margin: 0, fontSize: 19, lineHeight: "24px", fontWeight: 800, letterSpacing: "-0.4px", color: NAVY }}>{c.name}</p>
        </div>
        <div style={{ marginTop: 12 }}><Pill d={false}>{c.category}</Pill></div>
      </div>
      <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: "21px", color: NAVY, ...reveal(active) }}>{c.text}</p>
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
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
          {COMPETITORS.map((c, i) => (
            <MobileCard key={c.name} c={c} active={open === i} onTap={() => setOpen((cur) => (cur === i ? null : i))} />
          ))}
        </div>
      </div>
    </section>
  );
}
