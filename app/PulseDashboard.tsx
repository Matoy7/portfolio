import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { TabletFrame } from "./DeviceFrame";
import { PulseAppSim, SIM_RATIO } from "./PulseAppSim";
import { Enlargeable } from "./Enlargeable";
import { PULSE } from "./pulseTokens";
import { PulseLabel, PULSE_SECTION } from "./PulseLabel";

/**
 * Pulse case study — "Dashboard" section (desktop + mobile).
 *
 * One centred dashboard device on a soft lavender background, with a single
 * ON/OFF "Dark mode" switch centred above it. The device is the shared premium
 * tablet frame (app/DeviceFrame); the switch crossfades between the original
 * light and dark screens inside it, so the device never moves or resizes. Built in artboard units
 * (desktop 1920, mobile 375); CaseStudyLayout scales them.
 */

/** Section number — consecutive and identical on desktop and mobile (app/PulseLabel). */
export const DASHBOARD_NUMBER = PULSE_SECTION.dashboard;
export const DASHBOARD_HEADLINE: [string, string, string] = ["Pulse in ", "Action", ""];

// design tokens (app/pulseTokens)
const NAVY = PULSE.color.ink;
const PURPLE = PULSE.color.accent;
const BG = PULSE.color.lav50;
const BLOB = PULSE.color.lav100;
const TRACK_OFF = PULSE.color.lav200;
const FONT = PULSE.font;
const EASE = PULSE.ease;
const SCREEN_RATIO = SIM_RATIO; // the app screens (1920 × 1566), shown whole

/** A heartbeat line running behind the device (the "pulse"), in soft lavender. */
function PulseLine({ top, width, height, d, stroke }: { top: number; width: number; height: number; d: string; stroke: number }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top, width, height, overflow: "visible", pointerEvents: "none" }}>
      <path d={d} fill="none" stroke={PULSE.color.lav200} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const Label = ({ desktop }: { desktop: boolean }) => <PulseLabel number={DASHBOARD_NUMBER} text="Dashboard" desktop={desktop} />;

function Headline({ size, line, tracking }: { size: number; line: number; tracking: number }) {
  return (
    <h2 style={{ margin: 0, textAlign: "center", textWrap: "balance", fontSize: size, lineHeight: `${line}px`, fontWeight: 800, letterSpacing: `${tracking}px`, color: NAVY }}>
      {DASHBOARD_HEADLINE[0]}
      <span style={{ color: PURPLE }}>{DASHBOARD_HEADLINE[1]}</span>
      {DASHBOARD_HEADLINE[2]}
    </h2>
  );
}

/** Classic pill switch: white thumb left = off, slides right + purple track = on. */
function DarkModeSwitch({ on, onToggle, scale, labelSize }: { on: boolean; onToggle: () => void; scale: number; labelSize?: number }) {
  const trackW = 148 * scale;
  const trackH = 80 * scale;
  const inset = 8 * scale;
  const thumb = trackH - inset * 2;
  return (
    // the switch itself sits on the device's centre line; the label hangs to its left
    <div style={{ position: "relative", width: trackW, margin: "0 auto" }}>
      <span onClick={onToggle} style={{ position: "absolute", right: `calc(100% + ${30 * scale}px)`, top: "50%", transform: "translateY(-50%)", whiteSpace: "nowrap", fontSize: labelSize ?? 34 * scale, lineHeight: 1.2, fontWeight: 600, letterSpacing: `${-0.4 * scale}px`, color: NAVY, cursor: "pointer", userSelect: "none" }}>
        Dark mode
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Dark mode"
        onClick={onToggle}
        style={{
          position: "relative",
          width: trackW,
          height: trackH,
          padding: 0,
          border: "none",
          borderRadius: trackH / 2,
          background: on ? PURPLE : TRACK_OFF,
          boxShadow: on ? `inset 0 ${2 * scale}px ${6 * scale}px rgba(20,18,60,0.18)` : `inset 0 ${2 * scale}px ${6 * scale}px rgba(20,18,60,0.08)`,
          transition: `background-color 380ms ${EASE}, box-shadow 380ms ${EASE}`,
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
          display: "block",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: inset,
            left: inset,
            width: thumb,
            height: thumb,
            borderRadius: "50%",
            background: "#fff",
            boxShadow: `0 ${3 * scale}px ${10 * scale}px rgba(20,18,60,0.18)`,
            transform: on ? `translateX(${trackW - thumb - inset * 2}px)` : "none",
            transition: `transform 420ms ${EASE}`,
          }}
        />
      </button>
    </div>
  );
}

/**
 * Premium tablet frame running the animated app walkthrough (app/PulseAppSim).
 * The Dark mode switch only changes its theme: the walkthrough keeps going.
 * `width` = outer width of the device.
 */
function Device({ dark, width }: { dark: boolean; width: number }) {
  const screenW = width / 1.0604; // frame adds bezel (2.6%) + rim (0.42%) on each side
  return (
    <TabletFrame screenW={screenW} screenH={screenW * SCREEN_RATIO}>
      <PulseAppSim dark={dark} />
    </TabletFrame>
  );
}

/** Device outer height for a given outer width (frame = screen + 3.02% bezel/rim per side). */
export const deviceH = (width: number) => (width / 1.0604) * (SCREEN_RATIO + 0.0604);

/**
 * Viewport fit for the dashboard device only: the largest outer width (artboard
 * units, capped at `maxW`) whose on-screen height fits the browser viewport with
 * `padPx` free above and below. The artboard is scaled by CaseStudyLayout, so the
 * scale is read from the section's rendered width. Aspect ratio is never changed.
 */
export function useViewportFitWidth(ref: RefObject<HTMLElement | null>, designW: number, maxW: number, padPx: number) {
  const [w, setW] = useState(maxW);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const s = el.getBoundingClientRect().width / designW;
      if (!s) return;
      const availH = Math.max(120, window.innerHeight - 2 * padPx) / s; // in artboard units
      const fitW = (availH * 1.0604) / (SCREEN_RATIO + 0.0604);
      setW(Math.min(maxW, fitW));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, [ref, designW, maxW, padPx]);
  return w;
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
const DEVICE_TOP = 404; // below the switch (unchanged)
const DEVICE_BOTTOM_GAP = 75; // space under the device (unchanged)
const DEVICE_MAX_W = 1920 - 2 * 153.68; // the page's content margins
const VIEWPORT_PAD = 24; // px kept free above and below the device on screen

export function PulseDashboardDesktop() {
  const [dark, setDark] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const deviceW = useViewportFitWidth(ref, 1920, DEVICE_MAX_W, VIEWPORT_PAD);
  const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...s });
  return (
    <section ref={ref} data-name="Dashboard" style={{ position: "relative", flexShrink: 0, width: "100%", height: DEVICE_TOP + deviceH(deviceW) + DEVICE_BOTTOM_GAP, background: BG, fontFamily: FONT, color: NAVY, overflow: "hidden" }}>
      {/* soft abstract shapes, kept to the edges */}
      <div aria-hidden style={abs({ left: 1600, top: -300, width: 640, height: 640, borderRadius: "50%", background: BLOB })} />
      <div aria-hidden style={abs({ left: -330, top: 420, width: 560, height: 560, borderRadius: "50%", background: BLOB })} />
      <div aria-hidden style={abs({ left: 1580, top: 1100, width: 620, height: 620, borderRadius: "50%", background: BLOB })} />
      {/* heartbeat behind the device: flat on the left, a beat on the right */}
      <PulseLine top={DEVICE_TOP + 200} width={1920} height={320} stroke={30} d="M-60 250 H1500 L1556 286 L1606 224 L1664 300 L1846 26 L1990 300" />

      <div style={abs({ left: 153.68, top: 112 })}>
        <Label desktop />
      </div>
      <div style={abs({ left: 0, right: 0, top: 202 })}>
        <Headline size={92} line={100} tracking={-3.4326} />
      </div>
      <div style={abs({ left: 0, right: 0, top: 326 })}>
        <DarkModeSwitch on={dark} onToggle={() => setDark((d) => !d)} scale={0.62} />
      </div>
      <div style={abs({ left: (1920 - deviceW) / 2, top: DEVICE_TOP })}>
        {/* click / tap to enlarge (shows the current light/dark mode) */}
        <Enlargeable label="Pulse dashboard" render={(w) => <Device dark={dark} width={w} />}>
          <Device dark={dark} width={deviceW} />
        </Enlargeable>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
export function PulseDashboardMobile() {
  const [dark, setDark] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const deviceW = useViewportFitWidth(ref, 375, 359, 16);
  return (
    <section ref={ref} data-name="Dashboard" style={{ position: "relative", flexShrink: 0, width: "100%", background: BG, fontFamily: FONT, color: NAVY, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", right: -120, top: -110, width: 240, height: 240, borderRadius: "50%", background: BLOB }} />
      <div aria-hidden style={{ position: "absolute", left: -110, bottom: -90, width: 220, height: 220, borderRadius: "50%", background: BLOB }} />
      <PulseLine top={262} width={375} height={90} stroke={8} d="M-20 66 H300 L312 74 L323 60 L335 78 L360 8 L400 78" />

      <div style={{ position: "relative", padding: "64px 8px 64px" }}>
        <div style={{ padding: "0 16px" }}>
          <Label desktop={false} />
        </div>
        <div style={{ marginTop: 18, padding: "0 16px" }}>
          <Headline size={28} line={34} tracking={-1} />
        </div>
        <div style={{ marginTop: 18 }}>
          <DarkModeSwitch on={dark} onToggle={() => setDark((d) => !d)} scale={0.32} labelSize={13} />
        </div>
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
          <Enlargeable label="Pulse dashboard" render={(w) => <Device dark={dark} width={w} />}>
            <Device dark={dark} width={deviceW} />
          </Enlargeable>
        </div>
      </div>
    </section>
  );
}
