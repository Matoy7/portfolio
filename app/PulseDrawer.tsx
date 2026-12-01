import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { TabletFrame, Screen, tabletFrameMetrics } from "./DeviceFrame";
import { useLightbox } from "./Enlargeable";

/**
 * Shared "sliding drawer" section used by the Pulse case study
 * (08 / Design Concepts · Primary KPI and 10 / Revenue).
 *
 * Closed: the character with her tablet sits at its reduced size next to the
 * section's text. The tablet is the shared premium frame (DeviceFrame) with the
 * original screenshot inside; the character is her own cut-out layer on top.
 * Open (click the screen): the tablet slides left and grows like a heavy
 * drawer being pulled out, over the text, which fades as it is covered. The
 * character fades away as it goes, so the enlarged view is the screen alone.
 * Close: click the screen again, anywhere on the background, or press Esc —
 * the tablet slides back and the character fades back in as it lands.
 *
 * Every section passes only its geometry; timing, easing and logic are
 * identical everywhere.
 */

export const DRAWER_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
export const DRAWER_DURATION = 950;

export type DrawerGeometry = {
  /** section size in artboard units */
  height: number;
  /** illustration source size (px) — the character layer's canvas */
  src: { w: number; h: number };
  /** device bezel's outer rectangle in source px (the aluminium rim is drawn just outside it) */
  device: { x: number; y: number; w: number; h: number };
  /** bezel thickness in source px (screen = device inset by this) */
  bezel: number;
  /** closed: source → artboard scale and the image's top-left position */
  closed: { s: number; x: number; y: number };
  /** open: extra scale on top of the closed one, and the image's top-left position */
  open: { k: number; x: number; y: number };
};

/** Open placement that puts the device (screen only) at a given rectangle. */
export function openAt(device: DrawerGeometry["device"], s: number, closedDeviceH: number, target: { left: number; top: number; height: number }) {
  const k = target.height / closedDeviceH;
  return { k, x: target.left - device.x * s * k, y: target.top - device.y * s * k };
}

/** Character + framed tablet, drawn at `s` (source px → artboard px). Static; used inside the drawer and on its own. */
export function DrawerArt({ g, s, figure, screen, alt, figureStyle }: { g: DrawerGeometry; s: number; figure: string; screen: string; alt: string; figureStyle?: CSSProperties }) {
  const screenW = (g.device.w - 2 * g.bezel) * s;
  const screenH = (g.device.h - 2 * g.bezel) * s;
  const { rim } = tabletFrameMetrics(screenW, g.bezel * s);
  return (
    <>
      <div style={{ position: "absolute", left: g.device.x * s - rim, top: g.device.y * s - rim }}>
        <TabletFrame screenW={screenW} screenH={screenH} bezel={g.bezel * s}>
          <Screen src={screen} alt={alt} />
        </TabletFrame>
      </div>
      <img
        src={figure}
        alt=""
        aria-hidden
        draggable={false}
        style={{ position: "absolute", left: 0, top: 0, width: g.src.w * s, height: g.src.h * s, maxWidth: "none", display: "block", userSelect: "none", pointerEvents: "none", ...figureStyle }}
      />
    </>
  );
}

export function DrawerSection({
  name,
  figure,
  screen,
  alt,
  g,
  background = "#fff",
  lightboxWhenOpen = false,
  children,
}: {
  name: string;
  /** mobile: once pulled out, tapping the screen opens it in the full-screen lightbox */
  lightboxWhenOpen?: boolean;
  /** the character on her own (transparent), on the `g.src` canvas */
  figure: string;
  /** the original screenshot shown in the tablet */
  screen: string;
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
  const dev = { left: g.device.x * s, top: g.device.y * s, width: g.device.w * s, height: g.device.h * s };
  const hitRef = useRef<HTMLDivElement>(null);
  const screenRatio = (g.device.w - 2 * g.bezel) / (g.device.h - 2 * g.bezel);
  const lb = useLightbox(alt, (w) => {
    const sw = w / 1.0604;
    return (
      <TabletFrame screenW={sw} screenH={sw / screenRatio}>
        <Screen src={screen} alt={alt} />
      </TabletFrame>
    );
  });
  const toggle = () => {
    if (open && lightboxWhenOpen && hitRef.current) lb.open(hitRef.current);
    else setOpen((o) => !o);
  };
  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };
  const lift = hover && !open;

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
        overflow: "hidden",
        cursor: open ? "zoom-out" : "default",
      } as CSSProperties}
    >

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
          transition: `transform ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
          willChange: "transform",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: lift ? `translateY(${-6 * s}px)` : "none",
            transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* framed tablet + character; the character fades out while opening and back in as it lands */}
          <DrawerArt
            g={g}
            s={s}
            figure={figure}
            screen={screen}
            alt={alt}
            figureStyle={{ opacity: open ? 0 : 1, transition: open ? "opacity 380ms ease 40ms" : `opacity 420ms ease ${DRAWER_DURATION - 380}ms` }}
          />

          {/* the screen is the control: click to pull it out, click again to put it back */}
          <div
            ref={hitRef}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-label={open ? "Close the enlarged screen" : "Enlarge the screen"}
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
            onKeyDown={onKey}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{ position: "absolute", ...dev, borderRadius: tabletFrameMetrics((g.device.w - 2 * g.bezel) * s, g.bezel * s).bezelR, cursor: open ? "zoom-out" : "zoom-in", pointerEvents: "auto", outline: "none", WebkitTapHighlightColor: "transparent" }}
          />
        </div>
      </div>
      {lb.node}
    </section>
  );
}
