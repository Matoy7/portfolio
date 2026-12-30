import { useRef } from "react";
import { TabletFrame } from "./DeviceFrame";
import { SIM_RATIO } from "./PulseAppSim";
import { PulsyDemo } from "./PulsyDemo";
import { Pulsy } from "./Pulsy";
import { PULSE } from "./pulseTokens";
import { PulseLabel, PULSE_SECTION } from "./PulseLabel";
import { deviceH, useViewportFitWidth } from "./PulseDashboard";

/**
 * Pulse case study — "Meet Pulsy" (desktop + mobile), right after "Pulse in Action".
 * Same section language as the Dashboard section (label, centred headline);
 * the stage is the same premium tablet frame on desktop and a portrait app
 * window on mobile, both running app/PulsyDemo.
 */
// dark section, like the case study's other dark sections (User Interviews, Problem…)
const BG = PULSE.color.dark;
const TITLE = PULSE.color.onDark;
const HIGHLIGHT = PULSE.color.accentOnDark;
const MUTED = PULSE.color.bodyOnDark;
const BLOB = "rgba(170, 150, 252, 0.07)";
const FONT = PULSE.font;

/** Pulsy's silhouette behind the section: the same drawing, a shade off the dark background, slightly tilted. */
const Silhouette = ({ size, style }: { size: number; style: React.CSSProperties }) => (
  <div aria-hidden style={{ position: "absolute", transform: "rotate(-8deg)", pointerEvents: "none", ...style }}>
    <Pulsy size={size} color="#22145a" face="#120838" />
  </div>
);

const Label = ({ desktop }: { desktop: boolean }) => <PulseLabel number={PULSE_SECTION.pulsy} text="AI Assistant" desktop={desktop} dark />;

function Heading({ size, line, tracking, sub }: { size: number; line: number; tracking: number; sub: number }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ margin: 0, fontSize: size, lineHeight: `${line}px`, fontWeight: 800, letterSpacing: `${tracking}px`, color: TITLE }}>
        Meet <span style={{ color: HIGHLIGHT }}>Pulsy</span>
      </h2>
      <p style={{ margin: `${Math.round(sub * 0.5)}px 0 0`, fontSize: sub, lineHeight: 1.3, fontWeight: 500, color: MUTED, opacity: 0.8, fontStyle: "italic" }}>Your AI Assistant</p>
    </div>
  );
}

const DEVICE_TOP = 404;
const DEVICE_BOTTOM_GAP = 120;
const DEVICE_MAX_W = 1920 - 2 * 153.68;

export function PulseMeetPulsyDesktop() {
  const ref = useRef<HTMLElement>(null);
  const deviceW = useViewportFitWidth(ref, 1920, DEVICE_MAX_W, 24);
  const screenW = deviceW / 1.0604;
  return (
    <section ref={ref} data-name="Meet Pulsy" style={{ position: "relative", flexShrink: 0, width: "100%", height: DEVICE_TOP + deviceH(deviceW) + DEVICE_BOTTOM_GAP, background: BG, fontFamily: FONT, color: TITLE, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", left: -260, top: -220, width: 620, height: 620, borderRadius: "50%", background: BLOB }} />
      <div aria-hidden style={{ position: "absolute", left: 1620, top: 900, width: 600, height: 600, borderRadius: "50%", background: BLOB }} />
      <Silhouette size={760} style={{ left: 1190, top: 20 }} />
      <div style={{ position: "absolute", left: 153.68, top: 112 }}>
        <Label desktop />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 202 }}>
        <Heading size={92} line={100} tracking={-3.4326} sub={34} />
      </div>
      <div style={{ position: "absolute", left: (1920 - deviceW) / 2, top: DEVICE_TOP }}>
        <TabletFrame screenW={screenW} screenH={screenW * SIM_RATIO}>
          <PulsyDemo />
        </TabletFrame>
      </div>
    </section>
  );
}

export function PulseMeetPulsyMobile() {
  return (
    <section data-name="Meet Pulsy" style={{ position: "relative", flexShrink: 0, width: "100%", background: BG, fontFamily: FONT, color: TITLE, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", left: -120, top: -110, width: 240, height: 240, borderRadius: "50%", background: BLOB }} />
      <div aria-hidden style={{ position: "absolute", right: -110, bottom: -90, width: 220, height: 220, borderRadius: "50%", background: BLOB }} />
      <Silhouette size={190} style={{ right: -48, top: 34 }} />
      <div style={{ position: "relative", padding: "64px 16px 64px" }}>
        <Label desktop={false} />
        <div style={{ marginTop: 18 }}>
          <Heading size={28} line={34} tracking={-1} sub={15} />
        </div>
        <div style={{ marginTop: 22, position: "relative", width: "100%", aspectRatio: "343 / 520", borderRadius: 22, overflow: "hidden", border: "6px solid #1d1436", boxShadow: "0 18px 44px rgba(0, 0, 0, 0.5)", background: "#fff" }}>
          <PulsyDemo mobile />
        </div>
      </div>
    </section>
  );
}
