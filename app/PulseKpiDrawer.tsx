import { useEffect, useState, type ReactNode } from "react";
import panel from "@/imports/Desktop-1/kpi-panel.webp";

/**
 * Pulse case study — "08 / Design Concepts · Primary KPI at a Glance" (desktop).
 *
 * The character and the Retentions screen are one illustration (cut out of
 * the original render, nothing redrawn), so they always move together as a
 * single panel.
 *
 * Closed: the panel sits on the right at roughly the same device scale as the
 * 07 / Dashboard section; the original headline + paragraph sit on the left.
 * A drawer handle is mounted on the screen's left edge.
 * Open (handle click): the panel slides left and grows, like a large drawer
 * being pulled out, over the text, ending centred with the character still
 * fully in view. Clicking the handle again, anywhere on
 * the background, or pressing Esc slides it back.
 */

export const KPI_DESKTOP_HEIGHT = 1060; // fixed so the desktop thank-you block offset stays exact

// source illustration 1536 × 1024; device (bezel) occupies x 196–1490, y 57–1002
const SRC_W = 1536;
const SRC_H = 1024;
const DEVICE = { x: 196, y: 57, w: 1490 - 196, h: 1002 - 57 };

// closed placement (artboard units)
const W0 = 1100;
const H0 = W0 * (SRC_H / SRC_W);
const X0 = 780;
const Y0 = (KPI_DESKTOP_HEIGHT - H0) / 2;
const S = W0 / SRC_W; // source px → closed artboard px

// open placement: grow ×1.4 and pull left until the whole piece (character + screen)
// is centred on the artboard — the character stays fully in view, still holding the screen
const K = 1.4;
const CHAR_X = 70; // left-most pixel of the character in the source
const GROUP_W = (DEVICE.x + DEVICE.w - CHAR_X) * S * K;
const X1 = (1920 - GROUP_W) / 2 - CHAR_X * S * K;
const Y1 = (KPI_DESKTOP_HEIGHT - DEVICE.h * S * K) / 2 - DEVICE.y * S * K;

const DRAWER_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const DURATION = 950;

// handle, in closed-panel units: mounted on the screen's left bezel, below the character
const HANDLE = { barW: 16, barH: 118, post: 14, cy: 880 * S };

export function PulseKpiDrawer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const deviceLeft = DEVICE.x * S;
  const barX = deviceLeft - HANDLE.post - HANDLE.barW + 2;

  return (
    <section
      data-name="Primary KPI"
      onClick={() => open && setOpen(false)}
      style={{ position: "relative", flexShrink: 0, width: "100%", height: KPI_DESKTOP_HEIGHT, background: "#fff", overflow: "hidden", cursor: open ? "zoom-out" : "default" }}
    >
      <style>{`
        @keyframes kpiNudge { 0%, 78%, 100% { translate: 0 0; } 84% { translate: -14px 0; } 90% { translate: -4px 0; } 95% { translate: -9px 0; } }
        @media (prefers-reduced-motion: reduce) { .kpi-nudge { animation: none !important; } }
      `}</style>

      {/* original headline + paragraph — covered as the drawer comes out */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: open ? 0 : 1,
          transition: `opacity ${open ? 520 : 600}ms ease ${open ? "260ms" : "300ms"}`,
          pointerEvents: open ? "none" : "auto",
        }}
      >
        {children}
      </div>

      {/* the drawer panel: character + screen as one piece */}
      <div
        style={{
          position: "absolute",
          left: X0,
          top: Y0,
          width: W0,
          height: H0,
          transformOrigin: "0 0",
          transform: open ? `translate(${X1 - X0}px, ${Y1 - Y0}px) scale(${K})` : "none",
          transition: `transform ${DURATION}ms ${DRAWER_EASE}, filter ${DURATION}ms ${DRAWER_EASE}`,
          filter: open ? "drop-shadow(0 40px 60px rgba(40,16,110,0.22))" : "drop-shadow(0 22px 36px rgba(40,16,110,0.12))",
          willChange: "transform",
          zIndex: 1,
        }}
      >
        {/* gentle "tug" every few seconds while closed, to invite a pull */}
        <div className={open ? undefined : "kpi-nudge"} style={{ position: "absolute", inset: 0, animation: open || hover ? "none" : "kpiNudge 5.5s cubic-bezier(0.33, 1, 0.68, 1) 2.5s infinite" }}>
          <img src={panel} alt="Pulse Retentions screen with the highlighted Day 30 retention KPI" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none", userSelect: "none" }} draggable={false} />

          {/* the screen itself: clicks here don't close the drawer */}
          <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", left: DEVICE.x * S, top: DEVICE.y * S, width: DEVICE.w * S, height: DEVICE.h * S, borderRadius: 40 * S, cursor: "default" }} />

          {/* drawer handle on the screen's left edge */}
          <button
            type="button"
            aria-label={open ? "Close the dashboard drawer" : "Pull out the dashboard drawer"}
            aria-expanded={open}
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              position: "absolute",
              left: barX - 18,
              top: HANDLE.cy - HANDLE.barH / 2 - 18,
              width: HANDLE.barW + HANDLE.post + 18 + 4,
              height: HANDLE.barH + 36,
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: open ? "w-resize" : "grab",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                left: 18,
                top: 18,
                width: HANDLE.barW + HANDLE.post,
                height: HANDLE.barH,
                transform: hover ? "translateX(-5px)" : "none",
                transition: `transform 320ms cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            >
              {/* two mounting posts */}
              {[14, HANDLE.barH - 14 - 12].map((t) => (
                <span key={t} style={{ position: "absolute", left: HANDLE.barW - 2, top: t, width: HANDLE.post + 2, height: 12, borderRadius: 3, background: "linear-gradient(180deg, #3a3560, #1c1940)" }} />
              ))}
              {/* the pull bar */}
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: HANDLE.barW,
                  height: HANDLE.barH,
                  borderRadius: HANDLE.barW / 2,
                  background: hover ? "linear-gradient(90deg, #6c2bf0, #4a12c4)" : "linear-gradient(90deg, #3b3566, #17143c)",
                  boxShadow: hover
                    ? "inset 2px 0 0 rgba(255,255,255,0.35), 0 6px 14px rgba(91,13,230,0.35)"
                    : "inset 2px 0 0 rgba(255,255,255,0.22), 0 6px 12px rgba(20,18,60,0.25)",
                  transition: "background 320ms ease, box-shadow 320ms ease",
                }}
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
