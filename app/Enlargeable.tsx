import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { DRAWER_DURATION, DRAWER_EASE } from "./PulseDrawer";

/**
 * Click-to-enlarge for a framed Pulse screen (desktop only).
 *
 * Clicking the device zooms it from its place on the page to fill the window
 * over a dimmed backdrop (same easing/timing as the drawer sections). Click the
 * screen again, anywhere outside it, or press Esc to send it back.
 * The enlarged copy is rendered at its real pixel size (the frame is CSS, so it
 * stays crisp) via a portal, outside the scaled artboard.
 */

const DESKTOP = "(min-width: 1024px)";

export function Enlargeable({ children, render, label }: { children: ReactNode; render: (outerWidth: number) => ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);
  const [phase, setPhase] = useState<"closed" | "opening" | "open" | "closing">("closed");
  const [geo, setGeo] = useState<{ from: DOMRect; w: number; h: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const open = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const from = el.getBoundingClientRect();
    const aspect = from.width / from.height;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.min(vw * 0.92, vh * 0.88 * aspect);
    const h = w / aspect;
    setGeo({ from, w, h, x: (vw - w) / 2, y: (vh - h) / 2 });
    setPhase("opening");
  }, []);

  const close = useCallback(() => setPhase((p) => (p === "open" || p === "opening" ? "closing" : p)), []);

  // opening → open on the next frame (so the transition runs from the page position)
  useLayoutEffect(() => {
    if (phase !== "opening") return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPhase("open")));
    return () => cancelAnimationFrame(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "closing") return;
    const t = setTimeout(() => {
      setPhase("closed");
      setGeo(null);
    }, DRAWER_DURATION);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "closed") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, close]);

  const shown = phase === "open";
  const atPage = phase === "opening" || phase === "closing";
  let transform = "none";
  if (geo && atPage) {
    const s = geo.from.width / geo.w;
    transform = `translate(${geo.from.left - geo.x}px, ${geo.from.top - geo.y}px) scale(${s})`;
  }

  return (
    <>
      <div
        ref={ref}
        role={desktop ? "button" : undefined}
        tabIndex={desktop ? 0 : undefined}
        aria-label={desktop ? `Enlarge: ${label}` : undefined}
        onClick={desktop ? open : undefined}
        onKeyDown={
          desktop
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  open();
                }
              }
            : undefined
        }
        style={{ cursor: desktop ? "zoom-in" : undefined, outline: "none", visibility: phase === "closed" ? "visible" : "hidden" }}
      >
        {children}
      </div>

      {geo &&
        createPortal(
          <div
            onClick={close}
            role="dialog"
            aria-label={label}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1000,
              cursor: "zoom-out",
              background: shown ? "rgba(12, 8, 30, 0.72)" : "rgba(12, 8, 30, 0)",
              backdropFilter: shown ? "blur(6px)" : "blur(0px)",
              WebkitBackdropFilter: shown ? "blur(6px)" : "blur(0px)",
              transition: `background-color ${DRAWER_DURATION}ms ${DRAWER_EASE}, backdrop-filter ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
            }}
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              style={{
                position: "absolute",
                left: geo.x,
                top: geo.y,
                width: geo.w,
                height: geo.h,
                transformOrigin: "0 0",
                transform,
                transition: phase === "opening" ? "none" : `transform ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
                willChange: "transform",
              }}
            >
              {render(geo.w)}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
