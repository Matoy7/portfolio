import type { CSSProperties, ReactNode } from "react";

/**
 * Premium tablet frame for the Pulse case study, drawn in CSS so it stays
 * crisp at every size: machined aluminium rim, black glass bezel with a
 * front camera, a faint glass reflection and layered soft shadows.
 *
 * The screen box always has exactly the screenshot's aspect ratio, so the
 * original screenshot is shown whole — never stretched or cropped.
 *
 * Sizes: `screenW` × `screenH` is the screen in px; bezel and rim are drawn
 * outside it. Pass `bezel` to match an existing composition (the drawer
 * sections, where the character overlaps the bezel); otherwise it scales
 * with the screen.
 */

export type DeviceFinish = "silver" | "graphite";

export function tabletFrameMetrics(screenW: number, bezelOverride?: number) {
  const bezel = bezelOverride ?? screenW * 0.026;
  const rim = Math.max(1.5, screenW * 0.0042);
  const screenR = screenW * 0.016;
  return { bezel, rim, screenR, bezelR: screenR + bezel, outerR: screenR + bezel + rim };
}

const FINISH: Record<DeviceFinish, { rim: string; rimEdge: string; bezel: string; camera: string }> = {
  silver: {
    rim: "linear-gradient(145deg, #f1f2f4 0%, #b9bcc3 18%, #e4e6ea 38%, #a3a7af 58%, #d9dbe0 78%, #9b9fa7 100%)",
    rimEdge: "rgba(255,255,255,0.75)",
    bezel: "#0e0f0f",
    camera: "radial-gradient(circle at 35% 35%, #3a4152 0%, #141821 45%, #07080b 100%)",
  },
  graphite: {
    rim: "linear-gradient(145deg, #6c6f77 0%, #2b2d33 20%, #55585f 42%, #222429 62%, #4a4d54 82%, #1c1d21 100%)",
    rimEdge: "rgba(255,255,255,0.28)",
    bezel: "#0b0b0d",
    camera: "radial-gradient(circle at 35% 35%, #39404f 0%, #12151c 45%, #050609 100%)",
  },
};

export function TabletFrame({
  screenW,
  screenH,
  bezel: bezelOverride,
  finish = "silver",
  shadow = true,
  children,
  style,
}: {
  screenW: number;
  screenH: number;
  bezel?: number;
  finish?: DeviceFinish;
  shadow?: boolean;
  /** the screen content (images, crossfades …) — fills the screen box */
  children: ReactNode;
  style?: CSSProperties;
}) {
  const m = tabletFrameMetrics(screenW, bezelOverride);
  const f = FINISH[finish];
  const outerW = screenW + 2 * (m.bezel + m.rim);
  const outerH = screenH + 2 * (m.bezel + m.rim);
  const cam = Math.max(3, m.bezel * 0.32);
  return (
    <div
      style={{
        position: "relative",
        width: outerW,
        height: outerH,
        borderRadius: m.outerR,
        background: f.rim,
        boxShadow: [
          `inset 0 0 0 ${Math.max(0.6, m.rim * 0.22)}px ${f.rimEdge}`,
          `0 0 0 ${Math.max(0.5, m.rim * 0.12)}px rgba(0,0,0,0.28)`,
          ...(shadow
            ? [
                `0 ${screenW * 0.003}px ${screenW * 0.006}px rgba(20,14,50,0.10)`,
                `0 ${screenW * 0.02}px ${screenW * 0.045}px -${screenW * 0.01}px rgba(40,16,110,0.22)`,
                `0 ${screenW * 0.055}px ${screenW * 0.11}px -${screenW * 0.03}px rgba(40,16,110,0.26)`,
              ]
            : []),
        ].join(", "),
        ...style,
      }}
    >
      {/* black glass bezel */}
      <div
        style={{
          position: "absolute",
          inset: m.rim,
          borderRadius: m.bezelR,
          background: f.bezel,
          boxShadow: `inset 0 0 0 ${Math.max(0.5, m.bezel * 0.03)}px rgba(255,255,255,0.06)`,
        }}
      >
        {/* front camera, centred on the top bezel (landscape) */}
        <div style={{ position: "absolute", left: "50%", top: (m.bezel - cam) / 2, width: cam, height: cam, marginLeft: -cam / 2, borderRadius: "50%", background: f.camera, boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.08)" }} />
        {/* screen */}
        <div style={{ position: "absolute", left: m.bezel, top: m.bezel, width: screenW, height: screenH, borderRadius: m.screenR, overflow: "hidden", background: "#000" }}>
          {children}
          {/* faint glass reflection */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: "linear-gradient(118deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.035) 26%, rgba(255,255,255,0) 40%)",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25)",
              borderRadius: m.screenR,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/** A screenshot that fills the screen box exactly (the box already has its aspect ratio). */
export function Screen({ src, alt, style }: { src: string; alt: string; style?: CSSProperties }) {
  return <img src={src} alt={alt} draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block", userSelect: "none", ...style }} />;
}
