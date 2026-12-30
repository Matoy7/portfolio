import { useEffect, useRef, useState } from "react";
import { PulseScreenViz, VIZ_ASSETS, parseFigure, easeOut } from "./PulseScreenViz";
import { PulsyAssistant, PULSY_INSIGHTS } from "./Pulsy";
import sidebarImg from "@/imports/PulseSim/sim-sidebar.webp";
import activeDashboard from "@/imports/PulseSim/sim-active-dashboard.webp";
import activeRetentions from "@/imports/PulseSim/sim-active-retentions.webp";
import activePlayers from "@/imports/PulseSim/sim-active-players.webp";
import activeFeatures from "@/imports/PulseSim/sim-active-features.webp";
import activeRevenue from "@/imports/PulseSim/sim-active-revenue.webp";
import activeBugs from "@/imports/PulseSim/sim-active-bugs.webp";
import contentDashboard from "@/imports/PulseSim/sim-content-dashboard.webp";
import contentRetentions from "@/imports/PulseSim/sim-content-retentions.webp";
import contentPlayers from "@/imports/PulseSim/sim-content-players.webp";
import contentFeatures from "@/imports/PulseSim/sim-content-features.webp";
import contentRevenue from "@/imports/PulseSim/sim-content-revenue.webp";
import contentBugs from "@/imports/PulseSim/sim-content-bugs.webp";

import sidebarImgDark from "@/imports/PulseSim/sim-sidebar-dark.webp";
import activeDashboardDark from "@/imports/PulseSim/sim-active-dashboard-dark.webp";
import activeRetentionsDark from "@/imports/PulseSim/sim-active-retentions-dark.webp";
import activePlayersDark from "@/imports/PulseSim/sim-active-players-dark.webp";
import activeFeaturesDark from "@/imports/PulseSim/sim-active-features-dark.webp";
import activeRevenueDark from "@/imports/PulseSim/sim-active-revenue-dark.webp";
import activeBugsDark from "@/imports/PulseSim/sim-active-bugs-dark.webp";
import contentDashboardDark from "@/imports/PulseSim/sim-content-dashboard-dark.webp";
import contentRetentionsDark from "@/imports/PulseSim/sim-content-retentions-dark.webp";
import contentPlayersDark from "@/imports/PulseSim/sim-content-players-dark.webp";
import contentFeaturesDark from "@/imports/PulseSim/sim-content-features-dark.webp";
import contentRevenueDark from "@/imports/PulseSim/sim-content-revenue-dark.webp";
import contentBugsDark from "@/imports/PulseSim/sim-content-bugs-dark.webp";

/**
 * Pulse — animated walkthrough of the app inside the Dashboard section's tablet.
 *
 * Not a video: the original Figma screens are image layers, and a timeline
 * drives a simulated cursor. Each cycle opens on Features with two header
 * interactions (the Notifications panel, then the date-range selector), and
 * then clicks the sidebar links in order, wrapping round to Features
 * (Revenue → Bugs & Issues → Dashboard → Retentions → Players → Features).
 * Every change on screen happens on a click.
 *
 * Layers (all cut from the supplied screens at 1:1, see imports/PulseSim):
 *  - sidebar: one shared sidebar (the Dashboard screen's), so the logo, links
 *    and profile never move between screens;
 *  - active pill: each screen's own highlighted link, placed on its link;
 *  - content: everything right of the sidebar, from each screen.
 * Every layer also has a dark-theme version (imports/PulseSim/*-dark.webp,
 * made from the light screens: see scripts/pulse-dark-theme.py). The theme is
 * a prop only: both versions are always mounted and cross-fade, so switching
 * never touches the timeline, the cursor or the current screen.
 * Coordinates below are in the screens' pixels (app area 1920 × 1566).
 */

export const SIM_W = 1920;
export const SIM_H = 1566;
export const SIM_RATIO = SIM_H / SIM_W;
const SIDE_W = 319;

type ScreenId = "dashboard" | "retentions" | "players" | "features" | "revenue" | "bugs";

/** Sidebar order, exactly as in the app. `y` = link centre, `top`/`h` = active pill band. */
const NAV: { id: ScreenId; label: string; y: number; top: number; h: number; active: string; content: string; activeDark: string; contentDark: string; read: [number, number] }[] = [
  { id: "dashboard", label: "Dashboard", y: 186, top: 152, h: 69, active: activeDashboard, content: contentDashboard, activeDark: activeDashboardDark, contentDark: contentDashboardDark, read: [930, 560] },
  { id: "retentions", label: "Retentions", y: 259, top: 224, h: 69, active: activeRetentions, content: contentRetentions, activeDark: activeRetentionsDark, contentDark: contentRetentionsDark, read: [1180, 520] },
  { id: "players", label: "Players", y: 329.5, top: 295, h: 69, active: activePlayers, content: contentPlayers, activeDark: activePlayersDark, contentDark: contentPlayersDark, read: [860, 700] },
  { id: "features", label: "Features", y: 400.5, top: 368, h: 69, active: activeFeatures, content: contentFeatures, activeDark: activeFeaturesDark, contentDark: contentFeaturesDark, read: [1150, 820] },
  { id: "revenue", label: "Revenue", y: 475, top: 440, h: 70, active: activeRevenue, content: contentRevenue, activeDark: activeRevenueDark, contentDark: contentRevenueDark, read: [1480, 560] },
  { id: "bugs", label: "Bugs & Issues", y: 549.5, top: 516, h: 69, active: activeBugs, content: contentBugs, activeDark: activeBugsDark, contentDark: contentBugsDark, read: [1020, 640] },
];

// header controls on every screen (screen pixels)
const PILL = { x: 1373, y: 55, w: 257, h: 57 }; // date-range selector
const BELL = { x: 1806, y: 84 };
const RANGES = ["Last 24 Hours", "Last 7 Days", "Last 30 Days", "Custom Range"] as const;
const DD = { x: PILL.x, y: PILL.y + PILL.h + 12, w: 380, row: 62, pad: 10 }; // date dropdown
const NP = { right: 30, y: 124, w: 620 }; // notifications panel
const FEATURES = 3;

// timing (ms)
const T = {
  firstPause: 1600, // dashboard shown before the cursor first moves
  hover: 200, // settle on the link before pressing
  press: 110, // button down → up
  enter: 420, // new screen fade/slide in
  driftDelay: 450, // after the click, before the hand moves into the content
  read: 2300, // looking at the screen
};

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const sleep = (ms: number, signal: { stop: boolean }) =>
  new Promise<void>((res, rej) => setTimeout(() => (signal.stop ? rej(new Error("stop")) : res()), ms));

export function PulseAppSim({ dark = false }: { dark?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(FEATURES); // index in NAV
  const [prev, setPrev] = useState(FEATURES); // layer under the entering screen
  const [seq, setSeq] = useState(0); // restarts the enter animation
  const [cursor, setCursor] = useState({ x: 1240, y: 900, dur: 0, visible: false, down: false });
  const [ripple, setRipple] = useState<{ x: number; y: number; n: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const activeRef = useRef(FEATURES);
  const [notif, setNotif] = useState(false);
  const [dd, setDd] = useState(false);
  const [ddHover, setDdHover] = useState<number | null>(null);
  const [range, setRange] = useState(0); // index in RANGES; persists across screens like a global filter
  const rangeRef = useRef(0);
  const openingDone = useRef(false);
  const [applied, setApplied] = useState(0); // "filter applied" feedback
  const topRef = useRef<HTMLDivElement>(null);


  // the new screen comes in over the previous one, as a response to the click
  useEffect(() => {
    if (!seq || !topRef.current) return;
    const a = topRef.current.animate(
      [{ opacity: 0, transform: "translateY(0.35%)" }, { opacity: 1, transform: "none" }],
      { duration: T.enter, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    return () => a.cancel();
  }, [seq]);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Pulsy surfaces the shown screen's insight once its charts have landed, and
  // tucks it away before the next click (follows the screen; never drives it)
  const [bubble, setBubble] = useState(false);
  const live = seq > 0 || (ready && visible && !reduced);
  useEffect(() => {
    setBubble(false);
    if (!live) return;
    const a = setTimeout(() => setBubble(true), 1700);
    const b = setTimeout(() => setBubble(false), 4300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [seq, live]);

  // preload + decode every layer before starting, so no screen ever flashes in
  useEffect(() => {
    let alive = true;
    const srcs = [sidebarImg, sidebarImgDark, ...NAV.flatMap((n) => [n.active, n.content, n.activeDark, n.contentDark]), ...VIZ_ASSETS];
    Promise.all(srcs.map((s) => { const i = new Image(); i.src = s; return i.decode().catch(() => undefined); })).then(() => alive && setReady(true));
    return () => { alive = false; };
  }, []);

  // run only while the device is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the timeline
  useEffect(() => {
    if (!ready || !visible || reduced) {
      setCursor((c) => ({ ...c, visible: false, down: false }));
      return;
    }
    const signal = { stop: false };
    let pos = { x: 1240, y: 900 };
    const moveTo = async (x: number, y: number) => {
      const d = Math.hypot((x - pos.x) / SIM_W, (y - pos.y) / SIM_H);
      const dur = Math.round(560 + 760 * Math.min(1, d));
      pos = { x, y };
      setCursor((c) => ({ ...c, x, y, dur, visible: true }));
      await sleep(dur, signal);
    };
    const press = async () => {
      setCursor((c) => ({ ...c, down: true }));
      await sleep(T.press, signal);
      setCursor((c) => ({ ...c, down: false }));
      setRipple((r) => ({ x: pos.x, y: pos.y, n: (r?.n ?? 0) + 1 }));
    };
    const click = async (i: number) => {
      await press();
      // the app responds to the click
      setPrev(activeRef.current);
      activeRef.current = i;
      setActive(i);
      setSeq((s) => s + 1);
    };
    const jitter = (n: number) => (Math.random() * 2 - 1) * n;

    /** Opening on Features: Notifications, then a new date range. */
    const opening = async () => {
      // 1) notifications
      await moveTo(BELL.x + jitter(3), BELL.y + 2 + jitter(3));
      await sleep(T.hover, signal);
      await press();
      setNotif(true);
      await sleep(700, signal);
      await moveTo(1560 + jitter(30), 330 + jitter(20)); // reads the list
      await sleep(2200, signal);
      await moveTo(BELL.x + jitter(3), BELL.y + 2 + jitter(3));
      await sleep(T.hover, signal);
      await press();
      setNotif(false);
      await sleep(450, signal);
      // 2) date range — each cycle picks the next period (first: Last 7 Days)
      await moveTo(PILL.x + 150 + jitter(10), PILL.y + PILL.h / 2 + jitter(4));
      await sleep(T.hover, signal);
      await press();
      setDd(true);
      await sleep(650, signal);
      const pick = (rangeRef.current + 1) % 3;
      await moveTo(DD.x + 150 + jitter(16), DD.y + DD.pad + DD.row * (pick + 0.5) + jitter(4));
      setDdHover(pick);
      await sleep(420, signal);
      await press();
      setDd(false);
      setDdHover(null);
      rangeRef.current = pick;
      setRange(pick);
      setApplied((n) => n + 1);
      await sleep(1500, signal);
      await moveTo(1150 + jitter(40), 860 + jitter(30));
      await sleep(900, signal);
    };

    (async () => {
      // appear where the hand rests, over the content
      setCursor((c) => ({ ...c, x: pos.x, y: pos.y, dur: 0, visible: true }));
      await sleep(T.firstPause, signal);
      for (;;) {
        if (activeRef.current === FEATURES && !openingDone.current) {
          await opening();
          openingDone.current = true;
          continue;
        }
        const next = (activeRef.current + 1) % NAV.length;
        const n = NAV[next];
        await moveTo(150 + jitter(14), n.y + jitter(4));
        await sleep(T.hover, signal);
        await click(next);
        if (next === FEATURES) { openingDone.current = false; await sleep(900, signal); continue; }
        await sleep(T.driftDelay, signal);
        await moveTo(n.read[0] + jitter(40), n.read[1] + jitter(30));
        await sleep(T.read, signal);
      }
    })().catch(() => undefined);

    return () => {
      signal.stop = true;
      setNotif(false);
      setDd(false);
      setDdHover(null);
    };
  }, [ready, visible, reduced]);

  const cur = NAV[active];
  const under = NAV[prev];

  return (
    <div ref={rootRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", background: dark ? "rgb(17,27,42)" : "#fff", transition: `background-color ${THEME_MS}ms ease`, containerType: "inline-size", fontFamily: "'Inter', sans-serif" } as React.CSSProperties}>
      <style>{`
        @keyframes psim-refresh { 0% { opacity: 0; } 25% { opacity: .55; } 100% { opacity: 0; } }
        @keyframes psim-pop { from { opacity: 0; transform: translateY(${u(-10)}) scale(.98); } to { opacity: 1; transform: none; } }
        @keyframes psim-glow { 0% { box-shadow: 0 0 0 0 rgba(124,92,246,0); border-color: rgba(167,139,250,0); } 30% { box-shadow: 0 0 0 ${u(5)} rgba(124,92,246,.2); border-color: #a78bfa; } 100% { box-shadow: 0 0 0 0 rgba(124,92,246,0); border-color: rgba(167,139,250,0); } }
        @keyframes psim-ripple { from { opacity: .55; transform: translate(-50%,-50%) scale(.35); } to { opacity: 0; transform: translate(-50%,-50%) scale(1); } }
      `}</style>

      {/* content: the previous screen stays underneath while the new one comes in */}
      <div style={{ position: "absolute", inset: 0 }}>
        <Themed light={under.content} dark={under.contentDark} on={dark} style={layer(SIDE_W, 0, SIM_W - SIDE_W, SIM_H)} />
        {prev === FEATURES && range > 0 && <FeaturesData range={range} dark={dark} animate={false} />}
      </div>
      <div ref={topRef} style={{ position: "absolute", inset: 0 }}>
        <Themed light={cur.content} dark={cur.contentDark} on={dark} style={layer(SIDE_W, 0, SIM_W - SIDE_W, SIM_H)} />
        {/* charts and figures come alive each time a screen is shown (the first one once it's seen) */}
        {!reduced && ready && <PulseScreenViz key={`v${seq}`} screen={cur.id} dark={dark} run={seq > 0 || (ready && visible)} />}
        {active === FEATURES && range > 0 && <FeaturesData key={`f${seq}-${range}`} range={range} dark={dark} animate />}
      </div>

      {/* sidebar: fixed; only the active pill changes */}
      <Themed light={sidebarImg} dark={sidebarImgDark} on={dark} style={layer(0, 0, SIDE_W, SIM_H)} />
      {NAV.map((n, i) => (
        <div key={n.id} style={{ ...layer(0, n.top, SIDE_W, n.h), opacity: i === active ? 1 : 0, transition: "opacity 200ms ease" }}>
          <Themed light={n.active} dark={n.activeDark} on={dark} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
      ))}

      {/* "filter applied": the data area refreshes briefly */}
      {applied > 0 && <div key={`ap${applied}`} style={{ ...layer(SIDE_W, 132, SIM_W - SIDE_W, SIM_H - 132), background: dark ? "rgb(17,27,42)" : "#fff", animation: "psim-refresh 620ms ease-out both" }} />}

      {/* date-range selector label (the screens show "Last 24 Hours") */}
      <DateSelector label={RANGES[range]} show={range !== 0} glow={applied} dark={dark} />
      {dd && <DateDropdown selected={range} hover={ddHover} dark={dark} />}
      {notif && <NotificationsPanel dark={dark} />}

      {/* Pulsy, the AI assistant: floating button at the app's bottom-left, on every screen */}
      <PulsyAssistant insight={PULSY_INSIGHTS[cur.id]} show={bubble} dark={dark} />

      {/* click feedback */}
      {ripple && (
        <div key={ripple.n} style={{ position: "absolute", left: pct(ripple.x, SIM_W), top: pct(ripple.y, SIM_H), width: "2.6%", aspectRatio: "1", borderRadius: "50%", background: "rgba(98, 62, 196, 0.28)", animation: "psim-ripple 420ms ease-out both", pointerEvents: "none" }} />
      )}

      {/* cursor: X and Y move on separate easings, which gives a natural slight arc */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", transform: `translateX(${pct(cursor.x, SIM_W)})`, transition: `transform ${cursor.dur}ms cubic-bezier(0.45, 0.05, 0.25, 1)` }}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${pct(cursor.y, SIM_H)})`, transition: `transform ${cursor.dur}ms cubic-bezier(0.3, 0.12, 0.42, 1)` }}>
          <svg
            viewBox="0 0 24 34"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "1.55%",
              overflow: "visible",
              opacity: cursor.visible ? 1 : 0,
              transform: `scale(${cursor.down ? 0.86 : 1})`,
              transformOrigin: "2px 2px",
              transition: "opacity 260ms ease, transform 110ms ease",
              filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,0.35))",
            }}
          >
            <path d="M1.5 1.5 L1.5 26 L7.4 20.4 L11.3 29.6 L15.4 27.9 L11.6 18.9 L19.6 18.9 Z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function layer(x: number, y: number, w: number, h: number): React.CSSProperties {
  return {
    position: "absolute",
    left: pct(x, SIM_W),
    top: pct(y, SIM_H),
    width: pct(w, SIM_W),
    height: pct(h, SIM_H),
    maxWidth: "none",
    display: "block",
    userSelect: "none",
    pointerEvents: "none",
  };
}

const THEME_MS = 380;

/** One image layer in both themes; the dark one cross-fades over the light one. */
function Themed({ light, dark, on, style }: { light: string; dark: string; on: boolean; style: React.CSSProperties }) {
  return (
    <>
      <img src={light} alt="" draggable={false} style={style} />
      <img src={dark} alt="" draggable={false} style={{ ...style, opacity: on ? 1 : 0, transition: `opacity ${THEME_MS}ms ease` }} />
    </>
  );
}

/** Colours for the parts drawn in code, per theme (dark values = the same mapping as the dark screens). */
const THEME = {
  light: { paper: "#fff", surface: "#fff", ink: "#1e293b", figure: "rgb(17,24,39)", muted: "#64748b", faint: "#94a3b8", body: "#475569", accent: "#6d3fe0", tint: "#efeafd", tintSoft: "#f7f5fe", tintHover: "#f6f3fe", track: "rgb(243,244,246)", border: "#eef0f4", iconBg: "#f1f5f9", amberBg: "#fff4e0", amber: "#d97706", shadow: "rgba(30, 20, 80, 0.16)" },
  dark: { paper: "rgb(17,27,42)", surface: "rgb(23,34,52)", ink: "rgb(208,213,221)", figure: "rgb(219,224,231)", muted: "rgb(148,155,165)", faint: "rgb(120,132,150)", body: "rgb(170,178,190)", accent: "#a78bfa", tint: "rgba(124,92,246,0.24)", tintSoft: "rgba(124,92,246,0.10)", tintHover: "rgba(124,92,246,0.14)", track: "rgb(27,37,52)", border: "rgb(42,54,76)", iconBg: "rgb(36,48,68)", amberBg: "rgba(217,119,6,0.18)", amber: "#f59e0b", shadow: "rgba(0, 0, 0, 0.45)" },
};
const ease = `${THEME_MS}ms ease`;

/** Screen pixels → CSS length that scales with the tablet (container query units). */
const u = (n: number) => `calc(${n} * 100cqw / ${SIM_W})`;

type IconName = "star" | "alert" | "users" | "check-circle" | "clock" | "calendar" | "calendar-range" | "check" | "chevron";
function Icon({ name, size, color, stroke = 1.8 }: { name: IconName; size: number; color: string; stroke?: number }) {
  const p = { fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" style={{ width: u(size), height: u(size), flexShrink: 0, display: "block" }}>
      {name === "star" && <polygon {...p} points="12 2.8 14.8 8.6 21.2 9.4 16.5 13.8 17.7 20.2 12 17.1 6.3 20.2 7.5 13.8 2.8 9.4 9.2 8.6" />}
      {name === "alert" && (<><path {...p} d="M10.3 4.2 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z" /><path {...p} d="M12 9.5v4.2M12 17.2h.01" /></>)}
      {name === "users" && (<><circle {...p} cx="9" cy="8" r="3.6" /><path {...p} d="M2.6 20.5c0-3.6 2.9-6.2 6.4-6.2s6.4 2.6 6.4 6.2" /><circle {...p} cx="17" cy="9" r="2.6" /><path {...p} d="M16.6 14.4c2.7.3 4.8 2.6 4.8 5.6" /></>)}
      {name === "check-circle" && (<><circle {...p} cx="12" cy="12" r="9" /><path {...p} d="m8.2 12.4 2.6 2.6 5.1-5.3" /></>)}
      {name === "clock" && (<><circle {...p} cx="12" cy="12" r="9" /><path {...p} d="M12 7.2V12l3.2 2" /></>)}
      {(name === "calendar" || name === "calendar-range") && (<><rect {...p} x="3.5" y="5" width="17" height="16" rx="2.6" /><path {...p} d="M3.5 10h17M8 3v4M16 3v4" />{name === "calendar-range" && <path {...p} d="M8 14.5h3M13 17.5h3" />}</>)}
      {name === "check" && <path {...p} d="m5 12.6 4.4 4.4L19 7.4" />}
      {name === "chevron" && <path {...p} d="m6.5 9.5 5.5 5.5 5.5-5.5" />}
    </svg>
  );
}

type Theme = (typeof THEME)["light"];

/**
 * The selector itself stays the screenshot's (icon, border, chevron); only its
 * "Last 24 Hours" text is covered with the chosen period (Inter 500, the
 * screenshot's size and position). After a choice the border glows briefly.
 */
function DateSelector({ label, show, glow, dark }: { label: string; show: boolean; glow: number; dark: boolean }) {
  const t = dark ? THEME.dark : THEME.light;
  return (
    <>
      {show && (
        <div style={{ position: "absolute", left: u(1430), top: u(64), width: u(156), height: u(40), background: t.paper, transition: `background-color ${ease}`, display: "flex", alignItems: "center", paddingLeft: u(1442 - 1430), boxSizing: "border-box" }}>
          <span style={{ fontSize: u(20), fontWeight: 500, color: t.ink, transition: `color ${ease}`, whiteSpace: "nowrap", lineHeight: 1 }}>{label}</span>
        </div>
      )}
      {glow > 0 && (
        <div
          key={`g${glow}`}
          style={{ position: "absolute", left: u(PILL.x), top: u(PILL.y), width: u(PILL.w), height: u(PILL.h), boxSizing: "border-box", borderRadius: u(14), border: `${u(1.6)} solid transparent`, animation: "psim-glow 1100ms ease-out both", pointerEvents: "none" }}
        />
      )}
    </>
  );
}

const panel = (t: Theme): React.CSSProperties => ({
  position: "absolute",
  boxSizing: "border-box",
  background: t.surface,
  borderRadius: u(20),
  border: `${u(1.5)} solid ${t.border}`,
  boxShadow: `0 ${u(18)} ${u(48)} ${t.shadow}, 0 ${u(3)} ${u(10)} ${t.shadow}`,
  animation: "psim-pop 220ms cubic-bezier(0.22, 1, 0.36, 1) both",
  color: t.ink,
  transition: `background-color ${ease}, border-color ${ease}, color ${ease}, box-shadow ${ease}`,
});
const tr = `background-color ${ease}, color ${ease}`;

function DateDropdown({ selected, hover, dark }: { selected: number; hover: number | null; dark: boolean }) {
  const t = dark ? THEME.dark : THEME.light;
  const icons: IconName[] = ["clock", "calendar", "calendar", "calendar-range"];
  return (
    <div style={{ ...panel(t), left: u(DD.x), top: u(DD.y), width: u(DD.w), padding: u(DD.pad), transformOrigin: "top left" }}>
      {RANGES.map((r, i) => {
        const sel = i === selected;
        const hov = i === hover;
        return (
          <div
            key={r}
            style={{
              height: u(DD.row),
              display: "flex",
              alignItems: "center",
              gap: u(16),
              padding: `0 ${u(18)}`,
              borderRadius: u(12),
              background: sel ? t.tint : hov ? t.tintHover : "transparent",
              color: sel ? t.accent : t.ink,
              transition: tr,
            }}
          >
            <Icon name={icons[i]} size={26} color={sel ? t.accent : t.ink} />
            <span style={{ fontSize: u(24), fontWeight: sel ? 600 : 500, flex: 1, whiteSpace: "nowrap" }}>{r}</span>
            {sel && <Icon name="check" size={24} color={t.accent} stroke={2.2} />}
          </div>
        );
      })}
    </div>
  );
}

const NOTES: { icon: IconName; tone: "purple" | "amber"; title: string; text: string; time: string }[] = [
  { icon: "star", tone: "purple", title: "Feature adoption increased", text: "Battle Pass adoption is up 24% in the last 7 days", time: "2 hours ago" },
  { icon: "alert", tone: "amber", title: "Drop-off alert", text: "22.9% of players stopped using features", time: "4 hours ago" },
  { icon: "users", tone: "purple", title: "New insight available", text: "Players who use Voice Chat retain 38% higher", time: "6 hours ago" },
];

function NotificationsPanel({ dark }: { dark: boolean }) {
  const t = dark ? THEME.dark : THEME.light;
  const row = (n: (typeof NOTES)[number] | null, unread: boolean, key: string) => {
    const icon: IconName = n ? n.icon : "check-circle";
    const amber = n?.tone === "amber";
    return (
      <div key={key} style={{ display: "flex", gap: u(18), padding: `${u(18)} ${u(20)}`, borderRadius: u(14), background: unread ? t.tintSoft : "transparent", marginTop: u(8), transition: tr }}>
        <div style={{ width: u(46), height: u(46), borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: unread ? (amber ? t.amberBg : t.tint) : t.iconBg, transition: tr }}>
          <Icon name={icon} size={24} color={unread ? (amber ? t.amber : t.accent) : t.muted} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: u(23), fontWeight: 600, lineHeight: 1.3 }}>{n ? n.title : "Report is ready"}</div>
          <div style={{ fontSize: u(20), color: t.body, lineHeight: 1.4, marginTop: u(3), transition: tr }}>{n ? n.text : "Weekly feature performance report"}</div>
          <div style={{ fontSize: u(18), color: t.faint, marginTop: u(5), transition: tr }}>{n ? n.time : "Yesterday"}</div>
        </div>
        {unread && <div style={{ width: u(12), height: u(12), borderRadius: "50%", background: t.accent, marginTop: u(8), flexShrink: 0, transition: tr }} />}
      </div>
    );
  };
  return (
    <div style={{ ...panel(t), right: u(NP.right), top: u(NP.y), width: u(NP.w), padding: u(14), transformOrigin: "top right" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", padding: `${u(12)} ${u(20)} ${u(6)}` }}>
        <span style={{ fontSize: u(28), fontWeight: 700, letterSpacing: u(-0.3) }}>Notifications</span>
        <span style={{ fontSize: u(20), fontWeight: 600, color: t.accent, transition: tr }}>Mark all as read</span>
      </div>
      {NOTES.map((n, i) => row(n, true, `n${i}`))}
      <div style={{ fontSize: u(20), fontWeight: 600, color: t.faint, padding: `${u(18)} ${u(20)} 0`, transition: tr }}>Earlier</div>
      {row(null, false, "earlier")}
      <div style={{ margin: `${u(12)} ${u(6)} ${u(6)}`, height: u(58), borderRadius: u(14), background: t.tint, color: t.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: u(22), fontWeight: 600, transition: tr }}>
        View all notifications
      </div>
    </div>
  );
}

// ───────── Features data per period (index 0 = the screenshot's own "Last 24 Hours" figures) ─────────
type FeatureFigures = { hero: string; badge: string; usage: string; dropoff: string; interactions: string; engagement: string; bars: number[]; trend: number[] };
const FEATURE_DATA: Record<1 | 2, FeatureFigures> = {
  1: { hero: "81.6%", badge: "+5.2% This week", usage: "47.1%", dropoff: "19.8%", interactions: "8.6M", engagement: "5.3", bars: [86, 61, 52, 39, 33], trend: [57, 52, 64, 79, 71, 60, 67, 82, 74] },
  2: { hero: "84.2%", badge: "+7.9% This month", usage: "51.3%", dropoff: "17.4%", interactions: "36.2M", engagement: "5.9", bars: [88, 67, 57, 44, 37], trend: [48, 63, 55, 50, 68, 80, 72, 66, 84] },
};

/** A figure set in place of the screenshot's: `capTop` / `left` are where its digits start (screen px). */
function Figure({ text, left, capTop, size, color, weight = 700, tracking = -1, patch, count }: { text: string; left: number; capTop: number; size: number; color: string; weight?: number; tracking?: number; patch: { x: number; y: number; w: number; h: number; bg: string }; count?: { delay: number; dur: number } }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!count) return;
    const { value, fmt } = parseFigure(text);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0 - count.delay) / count.dur));
      if (ref.current) ref.current.textContent = fmt(value * easeOut(p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div style={{ position: "absolute", left: u(patch.x), top: u(patch.y), width: u(patch.w), height: u(patch.h), background: patch.bg, transition: `background-color ${ease}` }} />
      <div ref={ref} style={{ position: "absolute", left: u(left), top: u(capTop - 0.136 * size), fontFamily: "'Pulse Figures', 'Inter', sans-serif", fontSize: u(size), lineHeight: 1, fontWeight: weight, letterSpacing: u(tracking), color, transition: `color ${ease}`, whiteSpace: "nowrap" }}>{count ? parseFigure(text).fmt(0) : text}</div>
    </>
  );
}

const BAR = { x: 1429, w: 330, h: 50, tops: [658, 735, 811, 888, 965] };
const BAR_FILL: [string, string, string][] = [
  ["rgb(112,96,236)", "rgb(147,134,247)", "#fff"],
  ["rgb(127,112,244)", "rgb(160,148,248)", "#fff"],
  ["rgb(149,136,247)", "rgb(185,177,251)", "#fff"],
  ["rgb(189,181,251)", "rgb(210,205,252)", "rgb(112,96,236)"],
  ["rgb(245,197,60)", "rgb(248,215,101)", "rgb(139,98,0)"],
];

/** Plot of "Adoption Rate By Users": x 486–1222, value v at y 650 + (100 − v) × 2.933. */
function trendPath(vals: number[]) {
  const x0 = 486, x1 = 1222;
  const pts = vals.map((v, i) => [x0 + ((x1 - x0) * i) / (vals.length - 1), 650 + (100 - v) * 2.933]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return { line: d, area: `${d} L${x1},943 L${x0},943 Z` };
}

/** The Features screen's figures for the chosen period, drawn over the screenshot in its own styles. */
function FeaturesData({ range, dark, animate }: { range: number; dark: boolean; animate: boolean }) {
  const cnt = (i: number) => (animate ? { delay: i === 0 ? 120 : 420 + (i - 1) * 80, dur: i === 0 ? 1100 : 1000 } : undefined);
  const t = dark ? THEME.dark : THEME.light;
  const f = FEATURE_DATA[(range === 2 ? 2 : 1) as 1 | 2];
  const heroBg = "linear-gradient(90deg, rgb(107,70,251), rgb(101,62,245))";
  const card = { bg: t.paper };
  const tp = trendPath(f.trend);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <style>{`@keyframes fd-reveal { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } } @keyframes fd-grow { from { clip-path: inset(0 100% 0 0 round ${u(10)}); } to { clip-path: inset(0 0 0 0 round ${u(10)}); } }`}</style>
      {/* hero KPI (the purple card is the same in both themes) */}
      <Figure text={f.hero} left={391} capTop={229} size={78.35} color="#fff" tracking={-2.44} patch={{ x: 384, y: 218, w: 236, h: 76, bg: heroBg }} count={cnt(0)} />
      <div style={{ position: "absolute", left: u(700), top: u(186), width: u(190), height: u(31), background: "linear-gradient(90deg, rgb(102,62,246), rgb(96,55,240))" }} />
      <div style={{ position: "absolute", right: u(SIM_W - 877), top: u(189), height: u(25), padding: `0 ${u(12)}`, borderRadius: u(13), background: "#fae07a", color: "#2d2100", display: "flex", alignItems: "center", gap: u(9), fontSize: u(14.5), fontWeight: 500, whiteSpace: "nowrap" }}>
        <svg viewBox="0 0 24 24" style={{ width: u(13), height: u(13) }}><path d="M12 20V5M5.5 11 12 4.5 18.5 11" fill="none" stroke="#2d2100" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {f.badge}
      </div>
      {/* metric cards */}
      <Figure text={f.usage} left={979} capTop={232} size={39.86} tracking={-1.64} color={t.figure} patch={{ x: 974, y: 224, w: 160, h: 42, ...card }} count={cnt(1)} />
      <Figure text={f.dropoff} left={1386} capTop={232} size={39.86} tracking={-1.64} color={t.figure} patch={{ x: 1382, y: 224, w: 160, h: 42, ...card }} count={cnt(2)} />
      <Figure text={f.interactions} left={978} capTop={396} size={39.86} tracking={-0.3} color={t.figure} patch={{ x: 974, y: 388, w: 160, h: 42, ...card }} count={cnt(3)} />
      <Figure text={f.engagement} left={1386} capTop={396} size={39.86} tracking={-0.3} color={t.figure} patch={{ x: 1382, y: 388, w: 120, h: 42, ...card }} count={cnt(4)} />
      {/* Adoption Rate By Users — same axes, new curve */}
      <div style={{ position: "absolute", left: u(480), top: u(600), width: u(752), height: u(338), background: t.paper, transition: `background-color ${ease}` }} />
      <div style={{ position: "absolute", left: u(480), top: u(600), width: u(752), height: u(345), overflow: "hidden", animation: animate ? "fd-reveal 1600ms cubic-bezier(0.42, 0, 0.3, 1) 280ms both" : undefined }}>
      <svg viewBox={`0 0 ${SIM_W} ${SIM_H}`} preserveAspectRatio="none" style={{ position: "absolute", left: u(-480), top: u(-600), width: u(SIM_W), height: u(SIM_H), overflow: "visible" }}>
        <defs>
          <linearGradient id="psim-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(123,108,245)" stopOpacity={dark ? 0.32 : 0.24} />
            <stop offset="100%" stopColor="rgb(123,108,245)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={tp.area} fill="url(#psim-area)" />
        <path d={tp.line} fill="none" stroke="rgb(123,108,245)" strokeWidth="3.6" strokeLinecap="round" />
      </svg>
      </div>
      {/* Feature Adoption bars (fills are the same in both themes, as in the dark screens) */}
      {f.bars.map((v, i) => {
        const [a, b, ink] = BAR_FILL[i];
        const w = Math.min(BAR.w, Math.round(3.75 * v));
        return (
          <div key={i} style={{ position: "absolute", left: u(BAR.x), top: u(BAR.tops[i]), width: u(BAR.w), height: u(BAR.h), borderRadius: u(10), background: t.track, transition: `background-color ${ease}` }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: u(w), borderRadius: u(10), overflow: "hidden", animation: animate ? `fd-grow 900ms cubic-bezier(0.33, 0, 0.2, 1) ${300 + i * 80}ms both` : undefined, background: `linear-gradient(90deg, ${a}, ${b})`, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: u(23), boxSizing: "border-box", color: ink, fontSize: u(16.5), fontWeight: 700 }}>
              {v}%
            </div>
          </div>
        );
      })}
    </div>
  );
}
