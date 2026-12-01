import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { DRAWER_DURATION, DRAWER_EASE } from "./PulseDrawer";

/**
 * Tap / click to enlarge for the Pulse case study visuals (desktop + mobile).
 *
 * The visual zooms from its place on the page into a dark overlay, as large as
 * the window allows with its aspect ratio kept and nothing cropped. On a phone
 * held upright a wide screenshot is turned sideways when that makes it much
 * larger. Close: the ✕ button, a tap anywhere (outside or on the image), or Esc.
 * Content is rendered at real pixel size in a portal (outside the scaled
 * artboard): framed devices are CSS so they stay crisp; images use the
 * original full-resolution file.
 */

type Geo = { from: DOMRect; w: number; h: number; rotate: boolean };

function fit(aspect: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const plainW = Math.min(vw * 0.92, vh * 0.84 * aspect);
  const turnedW = Math.min(vh * 0.84, vw * 0.92 * aspect); // content width laid along the screen height
  const rotate = aspect > 1.15 && vh > vw && turnedW > plainW * 1.15;
  const w = rotate ? turnedW : plainW;
  return { w, h: w / aspect, rotate };
}

export function useLightbox(label: string, render: (w: number, h: number) => ReactNode) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open" | "closing">("closed");
  const [geo, setGeo] = useState<Geo | null>(null);

  const open = useCallback((el: Element, aspect?: number) => {
    const from = el.getBoundingClientRect();
    const a = aspect ?? from.width / from.height;
    setGeo({ from, ...fit(a) });
    setPhase("opening");
  }, []);
  const close = useCallback(() => setPhase((p) => (p === "open" || p === "opening" ? "closing" : p)), []);

  useLayoutEffect(() => {
    if (phase !== "opening") return;
    let id2 = 0;
    const id = requestAnimationFrame(() => (id2 = requestAnimationFrame(() => setPhase("open"))));
    return () => {
      cancelAnimationFrame(id);
      cancelAnimationFrame(id2);
    };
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
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [phase, close]);

  const shown = phase === "open";
  let node: ReactNode = null;
  if (geo) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // start: sitting on the page (centre on the original, scaled to its size, not turned)
    const cx = geo.from.left + geo.from.width / 2 - vw / 2;
    const cy = geo.from.top + geo.from.height / 2 - vh / 2;
    const s0 = Math.min(geo.from.width / geo.w, geo.from.height / geo.h);
    const atPage = phase === "opening" || phase === "closing";
    const transform = atPage ? `translate(${cx}px, ${cy}px) scale(${s0}) rotate(0deg)` : `translate(0px, 0px) scale(1) rotate(${geo.rotate ? 90 : 0}deg)`;
    const fade = `opacity ${DRAWER_DURATION * 0.6}ms ease`;
    node = createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => {
          // portals bubble React events to the opener — keep them inside the lightbox
          e.stopPropagation();
          close();
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          cursor: "zoom-out",
          background: shown ? "rgba(8, 6, 20, 0.86)" : "rgba(8, 6, 20, 0)",
          backdropFilter: shown ? "blur(6px)" : "blur(0px)",
          WebkitBackdropFilter: shown ? "blur(6px)" : "blur(0px)",
          transition: `background-color ${DRAWER_DURATION}ms ${DRAWER_EASE}, backdrop-filter ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
          touchAction: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: (vw - geo.w) / 2,
            top: (vh - geo.h) / 2,
            width: geo.w,
            height: geo.h,
            transformOrigin: "50% 50%",
            transform,
            transition: phase === "opening" ? "none" : `transform ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
            willChange: "transform",
          }}
        >
          {render(geo.w, geo.h)}
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation();
            close();
          }}
          style={{
            position: "fixed",
            top: "max(16px, env(safe-area-inset-top))",
            right: 16,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.24)",
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
            opacity: shown ? 1 : 0,
            transition: fade,
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path d="M3 3l10 10M13 3L3 13" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>,
      document.body
    );
  }
  return { open, close, node, active: phase !== "closed" };
}

/** Wrap a visual so a click/tap enlarges it. `render` draws the enlarged copy at w × h px. */
export function Enlargeable({
  children,
  render,
  label,
  aspect,
  style,
}: {
  children: ReactNode;
  render: (w: number, h: number) => ReactNode;
  label: string;
  /** content aspect ratio; defaults to the on-page box */
  aspect?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lb = useLightbox(label, render);
  const go = () => ref.current && lb.open(ref.current, aspect);
  return (
    <>
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={`Enlarge: ${label}`}
        onClick={go}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            go();
          }
        }}
        style={{ cursor: "zoom-in", outline: "none", WebkitTapHighlightColor: "transparent", visibility: lb.active ? "hidden" : "visible", ...style }}
      >
        {children}
      </div>
      {lb.node}
    </>
  );
}

/** An image that enlarges to its original full-resolution file. */
export function EnlargeableImage({ src, aspect, label, children, style }: { src: string; aspect: number; label: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <Enlargeable
      label={label}
      aspect={aspect}
      style={style}
      render={() => <img src={src} alt={label} draggable={false} style={{ display: "block", width: "100%", height: "100%", maxWidth: "none", objectFit: "contain", borderRadius: 6 }} />}
    >
      {children}
    </Enlargeable>
  );
}
