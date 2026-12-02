import { useState } from "react";
import { CASE_STUDIES, CASE_STUDY_THEME, type CaseStudyId, type CaseStudyTheme } from "./caseStudies";

/**
 * Shared case-study chrome:
 *  - BackToPortfolio: a small circular back button (fixed, top-left). On desktop
 *    hover it widens into a pill reading "Back to Portfolio"; on touch / mobile
 *    it stays a circle. Goes to the homepage route.
 *  - MoreCaseStudies: a compact editorial strip of the *other* case studies
 *    (thumbnail + title), shown after the case study's closing section.
 * Both take the current case study's own colours (CASE_STUDY_THEME).
 */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const FONT = "Inter, sans-serif";

function Arrow({ size = 16, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden style={{ flexShrink: 0 }}>
      <path d="M13 8H3.5M7.5 3.5L3 8l4.5 4.5" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BackToPortfolio({ onClick, compact, current }: { onClick: () => void; compact: boolean; current: CaseStudyId }) {
  const t = CASE_STUDY_THEME[current];
  const [hover, setHover] = useState(false);
  const size = compact ? 40 : 44;
  const open = hover && !compact;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to Portfolio"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        position: "fixed",
        top: compact ? 16 : 24,
        left: compact ? 16 : 28,
        zIndex: 50,
        height: size,
        minWidth: size,
        padding: 0,
        display: "flex",
        alignItems: "center",
        borderRadius: size / 2,
        border: "none",
        background: t.button,
        boxShadow: `inset 0 0 0 1px ${t.ring}`,
        color: t.buttonFg,
        cursor: "pointer",
        overflow: "hidden",
        fontFamily: FONT,
        WebkitTapHighlightColor: "transparent",
        transition: `background-color 300ms ${EASE}`,
      }}
    >
      <span style={{ width: size, height: size, display: "grid", placeItems: "center", flexShrink: 0 }}>
        <Arrow size={compact ? 15 : 16} color={t.buttonFg} />
      </span>
      {!compact && (
        <span
          aria-hidden
          style={{
            display: "block",
            maxWidth: open ? 150 : 0,
            opacity: open ? 1 : 0,
            paddingRight: open ? 18 : 0,
            marginLeft: -4,
            whiteSpace: "nowrap",
            fontSize: 14,
            fontWeight: 500,
            letterSpacing: "0.1px",
            transition: `max-width 380ms ${EASE}, padding-right 380ms ${EASE}, opacity 240ms ease ${open ? "80ms" : "0ms"}`,
          }}
        >
          Back to Portfolio
        </span>
      )}
    </button>
  );
}

export function MoreCaseStudies({ current, onNavigate, compact }: { current: CaseStudyId; onNavigate: (page: string) => void; compact: boolean }) {
  const t = CASE_STUDY_THEME[current];
  const others = CASE_STUDIES.filter((c) => c.id !== current);
  const thumbW = compact ? 200 : 260;
  return (
    <nav aria-label="More case studies" style={{ background: "#fff", fontFamily: FONT, padding: compact ? "44px 0 56px" : "72px 0 88px", borderTop: `1px solid ${t.line}` }}>
      <style>{`.more-cs::-webkit-scrollbar{display:none}`}</style>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: compact ? "0 24px" : "0 40px" }}>
        <p style={{ margin: 0, textAlign: compact ? "left" : "center", fontSize: compact ? 13 : 14, letterSpacing: "1.4px", textTransform: "uppercase", color: t.muted, fontWeight: 500 }}>More case studies</p>
      </div>
      <div
        className="more-cs"
        style={{
          display: "flex",
          gap: compact ? 14 : 28,
          justifyContent: compact ? "flex-start" : "center",
          overflowX: compact ? "auto" : "visible",
          scrollSnapType: compact ? "x mandatory" : undefined,
          scrollPaddingInline: 24,
          padding: compact ? "18px 24px 4px" : "26px 40px 0",
          scrollbarWidth: "none",
          overscrollBehaviorX: "contain",
        }}
      >
        {others.map((c) => (
          <Thumb key={c.id} c={c} t={t} width={thumbW} compact={compact} onClick={() => onNavigate(c.id)} />
        ))}
      </div>
    </nav>
  );
}

function Thumb({ c, t, width, compact, onClick }: { c: (typeof CASE_STUDIES)[number]; t: CaseStudyTheme; width: number; compact: boolean; onClick: () => void }) {
  const [hover, setHover] = useState(false);
  const h = hover && !compact;
  return (
    <a
      href={`#${c.id}`}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`${c.title} case study`}
      style={{ flex: `0 0 ${width}px`, width, textDecoration: "none", color: t.ink, scrollSnapAlign: "start", WebkitTapHighlightColor: "transparent" }}
    >
      {/* same 5:4 box for every thumbnail; the cover keeps its aspect ratio (no stretching) */}
      <div style={{ position: "relative", width, aspectRatio: "5 / 4", borderRadius: 14, overflow: "hidden", background: t.surface, boxShadow: h ? `0 10px 26px rgba(0,0,0,0.12)` : "0 0 0 rgba(0,0,0,0)", transition: `box-shadow 360ms ${EASE}` }}>
        <img
          src={c.cover}
          alt=""
          loading="lazy"
          draggable={false}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover", display: "block", transform: h ? "scale(1.04)" : "none", transition: `transform 500ms ${EASE}` }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12, gap: 8 }}>
        <div>
          <p style={{ margin: 0, fontSize: compact ? 16 : 17, lineHeight: "22px", fontWeight: 700, letterSpacing: "-0.3px", color: h ? t.accentText : t.ink, transition: "color 240ms ease" }}>{c.title}</p>
          <p style={{ margin: "2px 0 0", fontSize: 12.5, lineHeight: "18px", color: t.muted }}>{c.tags.join(" · ")}</p>
        </div>
        <span aria-hidden style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 15, background: h ? t.button : t.surface, transition: `background-color 240ms ease`, flexShrink: 0 }}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" style={{ transform: h ? "translateX(1px)" : "none", transition: `transform 300ms ${EASE}` }}>
            <path d="M3 8h9.5M8.5 3.5L13 8l-4.5 4.5" stroke={h ? t.buttonFg : t.ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </a>
  );
}

