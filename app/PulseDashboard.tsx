import { useState } from "react";
import lightDashboard from "@/imports/PulseDevices/dashboard-light.webp";
import darkDashboard from "@/imports/PulseDevices/dashboard-dark.webp";
import { TabletFrame, Screen } from "./DeviceFrame";
import { Enlargeable } from "./Enlargeable";

/**
 * Pulse case study — "Dashboard" section (desktop + mobile).
 *
 * One centred dashboard device on a soft lavender background, with a single
 * ON/OFF "Dark mode" switch centred above it. The device is the shared premium
 * tablet frame (app/DeviceFrame); the switch crossfades between the original
 * light and dark screens inside it, so the device never moves or resizes. Built in artboard units
 * (desktop 1920, mobile 375); CaseStudyLayout scales them.
 */

/** Section number — consecutive with the other Pulse sections (mobile is one higher: it has the Persona label). */
export const DASHBOARD_NUMBER_DESKTOP = "07";
export const DASHBOARD_NUMBER_MOBILE = "08";
export const DASHBOARD_HEADLINE: [string, string, string] = ["Total ", "visibility", " from the main screen"];

const NAVY = "#14123c";
const PURPLE = "#5b0de6";
const LABEL_PURPLE = "#7b5cf6";
const BG = "#f7f4fe";
const BLOB = "#efe8fc";
const TRACK_OFF = "#ddd6f0";
const FONT = "'Inter', sans-serif";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SCREEN_RATIO = 960 / 1315; // the original light/dark screens (cut from the earlier mockups, unaltered)

function Label({ desktop }: { desktop: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: desktop ? 11.073 : 8, lineHeight: desktop ? "41.621px" : "20px" }}>
      <span style={{ color: LABEL_PURPLE, fontSize: desktop ? 27.747 : 16, fontWeight: 500, letterSpacing: desktop ? "0.5549px" : "0.7px" }}>
        {desktop ? DASHBOARD_NUMBER_DESKTOP : DASHBOARD_NUMBER_MOBILE}
      </span>
      <span style={{ color: "#b9b4cf", fontSize: desktop ? 27.747 : 14 }}>/</span>
      <span style={{ color: NAVY, fontSize: desktop ? 28 : 16, letterSpacing: desktop ? "1.6px" : "1.4px", textTransform: "uppercase" }}>Dashboard</span>
    </div>
  );
}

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

/** The two renders stacked; dark fades in over light. Full device always visible, aspect ratio kept. */
/** Premium tablet frame with both screens stacked; dark fades in over light. `width` = outer width of the device. */
function Device({ dark, width }: { dark: boolean; width: number }) {
  const screenW = width / 1.0604; // frame adds bezel (2.6%) + rim (0.42%) on each side
  return (
    <TabletFrame screenW={screenW} screenH={screenW * SCREEN_RATIO}>
      <Screen src={lightDashboard} alt="Pulse dashboard, light mode" style={{ opacity: dark ? 0 : 1, transition: `opacity 520ms ${EASE}` }} />
      <Screen src={darkDashboard} alt="Pulse dashboard, dark mode" style={{ opacity: dark ? 1 : 0, transition: `opacity 520ms ${EASE}` }} />
    </TabletFrame>
  );
}

// ───────────────────────────── desktop (1920 artboard) ─────────────────────────────
export const DASHBOARD_DESKTOP_HEIGHT = 1470; // fixed so the desktop thank-you block offset stays exact
const DEVICE_W = 1330; // hero: largest element; toggle + full device still fit a 1080px-tall screen

export function PulseDashboardDesktop() {
  const [dark, setDark] = useState(false);
  const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...s });
  return (
    <section data-name="Dashboard" style={{ position: "relative", flexShrink: 0, width: "100%", height: DASHBOARD_DESKTOP_HEIGHT, background: BG, fontFamily: FONT, color: NAVY, overflow: "hidden" }}>
      {/* soft abstract shapes, kept to the edges */}
      <div aria-hidden style={abs({ left: 1600, top: -300, width: 640, height: 640, borderRadius: "50%", background: BLOB })} />
      <div aria-hidden style={abs({ left: -330, top: 420, width: 560, height: 560, borderRadius: "50%", background: BLOB })} />
      <div aria-hidden style={abs({ left: 1580, top: 1100, width: 620, height: 620, borderRadius: "50%", background: BLOB })} />

      <div style={abs({ left: 153.68, top: 112 })}>
        <Label desktop />
      </div>
      <div style={abs({ left: 0, right: 0, top: 176 })}>
        <Headline size={66} line={74} tracking={-2.4} />
      </div>
      <div style={abs({ left: 0, right: 0, top: 286 })}>
        <DarkModeSwitch on={dark} onToggle={() => setDark((d) => !d)} scale={0.62} />
      </div>
      <div style={abs({ left: (1920 - DEVICE_W) / 2, top: 364 })}>
        {/* click / tap to enlarge (shows the current light/dark mode) */}
        <Enlargeable label="Pulse dashboard" render={(w) => <Device dark={dark} width={w} />}>
          <Device dark={dark} width={DEVICE_W} />
        </Enlargeable>
      </div>
    </section>
  );
}

// ───────────────────────────── mobile (375 artboard) ─────────────────────────────
export function PulseDashboardMobile() {
  const [dark, setDark] = useState(false);
  return (
    <section data-name="Dashboard" style={{ position: "relative", flexShrink: 0, width: "100%", background: BG, fontFamily: FONT, color: NAVY, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", right: -120, top: -110, width: 240, height: 240, borderRadius: "50%", background: BLOB }} />
      <div aria-hidden style={{ position: "absolute", left: -110, bottom: -90, width: 220, height: 220, borderRadius: "50%", background: BLOB }} />

      <div style={{ position: "relative", padding: "64px 8px 64px" }}>
        <div style={{ padding: "0 16px" }}>
          <Label desktop={false} />
        </div>
        <div style={{ marginTop: 18, padding: "0 16px" }}>
          <Headline size={22} line={28} tracking={-0.6} />
        </div>
        <div style={{ marginTop: 18 }}>
          <DarkModeSwitch on={dark} onToggle={() => setDark((d) => !d)} scale={0.32} labelSize={13} />
        </div>
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
          <Enlargeable label="Pulse dashboard" render={(w) => <Device dark={dark} width={w} />}>
            <Device dark={dark} width={359} />
          </Enlargeable>
        </div>
      </div>
    </section>
  );
}
