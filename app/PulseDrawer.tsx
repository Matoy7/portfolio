import { useEffect, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";

/**
 * Shared "sliding drawer" section used by the Pulse case study
 * (08 / Design Concepts · Primary KPI and 10 / Revenue).
 *
 * Closed: the illustration (character + tablet, one cut-out image) sits at its
 * reduced size next to the section's text.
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
  /** illustration source size (px) */
  src: { w: number; h: number };
  /** device (bezel) rectangle in source px; the screen-only image covers exactly this */
  device: { x: number; y: number; w: number; h: number };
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

export function DrawerSection({
  name,
  image,
  deviceImage,
  alt,
  g,
  background = "#fff",
  children,
}: {
  name: string;
  /** character + tablet */
  image: string;
  /** the same tablet without the character, cropped to `g.device` */
  deviceImage: string;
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
  const toggle = () => setOpen((o) => !o);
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
          transition: `transform ${DRAWER_DURATION}ms ${DRAWER_EASE}, filter ${DRAWER_DURATION}ms ${DRAWER_EASE}`,
          filter: open
            ? "drop-shadow(0 40px 60px rgba(40,16,110,0.22))"
            : hover
              ? "drop-shadow(0 30px 44px rgba(40,16,110,0.18))"
              : "drop-shadow(0 22px 36px rgba(40,16,110,0.12))",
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
          {/* the screen on its own (revealed as the character fades) */}
          <img src={deviceImage} alt="" aria-hidden draggable={false} style={{ position: "absolute", ...dev, display: "block", userSelect: "none" }} />
          {/* character + screen; fades out while opening, back in as it lands */}
          <img
            src={image}
            alt={alt}
            draggable={false}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
              userSelect: "none",
              opacity: open ? 0 : 1,
              transition: open ? "opacity 380ms ease 40ms" : `opacity 420ms ease ${DRAWER_DURATION - 380}ms`,
            }}
          />

          {/* the screen is the control: click to pull it out, click again to put it back */}
          <div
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
            style={{ position: "absolute", ...dev, borderRadius: 40 * s, cursor: open ? "zoom-out" : "zoom-in", pointerEvents: "auto", outline: "none", WebkitTapHighlightColor: "transparent" }}
          />
        </div>
      </div>
    </section>
  );
}
