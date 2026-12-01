import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Shared "sliding drawer" section used by the Pulse case study
 * (08 / Design Concepts · Primary KPI and 10 / Revenue).
 *
 * A single illustration (character + device, one cut-out image) is the panel.
 * Closed: it sits at its reduced size and the section's text is visible.
 * A drawer handle is mounted on the device's left bezel.
 * Open (handle): the panel slides left and grows like a heavy drawer being
 * pulled out, over the text, which fades as it is covered.
 * Close: the handle again, a click anywhere outside the screen, or Esc.
 *
 * Every section passes only its geometry; timing, easing, handle and logic are
 * identical everywhere.
 */

export const DRAWER_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
export const DRAWER_DURATION = 950;

export type DrawerGeometry = {
  /** section size in artboard units */
  height: number;
  /** illustration source size (px) */
  src: { w: number; h: number };
  /** device bezel rectangle in source px — clicks inside it never close the drawer */
  device: { x: number; y: number; w: number; h: number };
  /** closed: source → artboard scale and the image's top-left position */
  closed: { s: number; x: number; y: number };
  /** open: extra scale on top of the closed one, and the image's top-left position */
  open: { k: number; x: number; y: number };
  /** handle: vertical centre (source px) and size factor (1 = desktop) */
  handle: { cy: number; scale: number; hitPad: number };
  /** nudge distance (artboard px) for the "pull me" hint */
  nudge: number;
  /** let the open panel spill over the neighbouring sections */
  overflowVisible?: boolean;
};

export function DrawerSection({
  name,
  image,
  alt,
  g,
  background = "#fff",
  children,
}: {
  name: string;
  image: string;
  alt: string;
  g: DrawerGeometry;
  background?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const { s } = g.closed;
  const W0 = g.src.w * s;
  const H0 = g.src.h * s;
  const hs = g.handle.scale;
  const H = { barW: 16 * hs, barH: 118 * hs, post: 14 * hs, postH: 12 * hs, inset: 14 * hs };
  const deviceLeft = g.device.x * s;
  const barX = deviceLeft - H.post - H.barW + 2 * hs;
  const cy = g.handle.cy * s;
  const pad = g.handle.hitPad;

  return (
    <section
      data-name={name}
      onClick={() => open && setOpen(false)}
      style={{
        position: "relative",
        flexShrink: 0,
        width: "100%",
        height: g.height,
        background,
        overflow: g.overflowVisible ? "visible" : "hidden",
        zIndex: g.overflowVisible ? 2 : undefined,
        cursor: open ? "zoom-out" : "default",
        ["--drawer-nudge" as string]: `${-g.nudge}px`,
      } as CSSProperties}
    >
      <style>{`
        @keyframes drawerNudge { 0%, 78%, 100% { translate: 0 0; } 84% { translate: var(--drawer-nudge) 0; } 90% { translate: calc(var(--drawer-nudge) * 0.3) 0; } 95% { translate: calc(var(--drawer-nudge) * 0.65) 0; } }
        @media (prefers-reduced-motion: reduce) { .drawer-nudge { animation: none !important; } }
      `}</style>

      {/* the section's own text — covered as the drawer comes out */}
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
          left: g.closed.x,
          top: g.closed.y,
          width: W0,
          height: H0,
          transformOrigin: "0 0",
          transform: open ? `translate(${g.open.x - g.closed.x}px, ${g.open.y - g.closed.y}px) scale(${g.open.k})` : "none",
          transition: `transform ${DRAWER_DURATION}ms ${DRAWER_EASE}, filter ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
          filter: open ? "drop-shadow(0 40px 60px rgba(40,16,110,0.22))" : "drop-shadow(0 22px 36px rgba(40,16,110,0.12))",
          willChange: "transform",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <div
          className={open ? undefined : "drawer-nudge"}
          style={{ position: "absolute", inset: 0, animation: open || hover ? "none" : "drawerNudge 5.5s cubic-bezier(0.33, 1, 0.68, 1) 2.5s infinite" }}
        >
          <img src={image} alt={alt} draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", userSelect: "none" }} />

          {/* the screen itself: clicks here don't close the drawer */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "absolute", left: g.device.x * s, top: g.device.y * s, width: g.device.w * s, height: g.device.h * s, borderRadius: 40 * s, cursor: "default", pointerEvents: "auto" }}
          />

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
              left: barX - pad,
              top: cy - H.barH / 2 - pad,
              width: H.barW + H.post + pad + 4 * hs,
              height: H.barH + pad * 2,
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: open ? "w-resize" : "grab",
              WebkitTapHighlightColor: "transparent",
              pointerEvents: "auto",
            }}
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                left: pad,
                top: pad,
                width: H.barW + H.post,
                height: H.barH,
                transform: hover ? `translateX(${-5 * hs}px)` : "none",
                transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* two mounting posts */}
              {[H.inset, H.barH - H.inset - H.postH].map((t) => (
                <span key={t} style={{ position: "absolute", left: H.barW - 2 * hs, top: t, width: H.post + 2 * hs, height: H.postH, borderRadius: 3 * hs, background: "linear-gradient(180deg, #3a3560, #1c1940)" }} />
              ))}
              {/* the pull bar */}
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: H.barW,
                  height: H.barH,
                  borderRadius: H.barW / 2,
                  background: hover ? "linear-gradient(90deg, #6c2bf0, #4a12c4)" : "linear-gradient(90deg, #3b3566, #17143c)",
                  boxShadow: hover
                    ? `inset ${2 * hs}px 0 0 rgba(255,255,255,0.35), 0 ${6 * hs}px ${14 * hs}px rgba(91,13,230,0.35)`
                    : `inset ${2 * hs}px 0 0 rgba(255,255,255,0.22), 0 ${6 * hs}px ${12 * hs}px rgba(20,18,60,0.25)`,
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
