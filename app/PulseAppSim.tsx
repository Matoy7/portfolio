import { useEffect, useRef, useState } from "react";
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
 * Coordinates below are in the screens' pixels (app area 1920 × 1566).
 */

export const SIM_W = 1920;
export const SIM_H = 1566;
export const SIM_RATIO = SIM_H / SIM_W;
const SIDE_W = 319;

type ScreenId = "dashboard" | "retentions" | "players" | "features" | "revenue" | "bugs";

/** Sidebar order, exactly as in the app. `y` = link centre, `top`/`h` = active pill band. */
const NAV: { id: ScreenId; label: string; y: number; top: number; h: number; active: string; content: string; read: [number, number] }[] = [
  { id: "dashboard", label: "Dashboard", y: 186, top: 152, h: 69, active: activeDashboard, content: contentDashboard, read: [930, 560] },
  { id: "retentions", label: "Retentions", y: 259, top: 224, h: 69, active: activeRetentions, content: contentRetentions, read: [1180, 520] },
  { id: "players", label: "Players", y: 329.5, top: 295, h: 69, active: activePlayers, content: contentPlayers, read: [860, 700] },
  { id: "features", label: "Features", y: 400.5, top: 368, h: 69, active: activeFeatures, content: contentFeatures, read: [1150, 820] },
  { id: "revenue", label: "Revenue", y: 475, top: 440, h: 70, active: activeRevenue, content: contentRevenue, read: [1480, 560] },
  { id: "bugs", label: "Bugs & Issues", y: 549.5, top: 516, h: 69, active: activeBugs, content: contentBugs, read: [1020, 640] },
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

export function PulseAppSim({ paused = false }: { paused?: boolean }) {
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
  const topRef = useRef<HTMLImageElement>(null);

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

  // preload + decode every layer before starting, so no screen ever flashes in
  useEffect(() => {
    let alive = true;
    const srcs = [sidebarImg, ...NAV.flatMap((n) => [n.active, n.content])];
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
    if (!ready || !visible || paused || reduced) {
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
  }, [ready, visible, paused, reduced]);

  const cur = NAV[active];
  const under = NAV[prev];

  return (
    <div ref={rootRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#fff", containerType: "inline-size", fontFamily: "'Inter', sans-serif" } as React.CSSProperties}>
      <style>{`
        @keyframes psim-refresh { 0% { opacity: 0; } 25% { opacity: .55; } 100% { opacity: 0; } }
        @keyframes psim-pop { from { opacity: 0; transform: translateY(${u(-10)}) scale(.98); } to { opacity: 1; transform: none; } }
        @keyframes psim-glow { 0% { box-shadow: 0 0 0 0 rgba(124,92,246,0); border-color: rgba(167,139,250,0); } 30% { box-shadow: 0 0 0 ${u(5)} rgba(124,92,246,.2); border-color: #a78bfa; } 100% { box-shadow: 0 0 0 0 rgba(124,92,246,0); border-color: rgba(167,139,250,0); } }
        @keyframes psim-ripple { from { opacity: .55; transform: translate(-50%,-50%) scale(.35); } to { opacity: 0; transform: translate(-50%,-50%) scale(1); } }
      `}</style>

      {/* content: the previous screen stays underneath while the new one comes in */}
      <img src={under.content} alt="" draggable={false} style={layer(SIDE_W, 0, SIM_W - SIDE_W, SIM_H)} />
      <img ref={topRef} src={cur.content} alt="" draggable={false} style={layer(SIDE_W, 0, SIM_W - SIDE_W, SIM_H)} />

      {/* sidebar: fixed; only the active pill changes */}
      <img src={sidebarImg} alt="" draggable={false} style={layer(0, 0, SIDE_W, SIM_H)} />
      {NAV.map((n, i) => (
        <img
          key={n.id}
          src={n.active}
          alt=""
          draggable={false}
          style={{ ...layer(0, n.top, SIDE_W, n.h), opacity: i === active ? 1 : 0, transition: "opacity 200ms ease" }}
        />
      ))}

      {/* "filter applied": the data area refreshes briefly */}
      {applied > 0 && <div key={`ap${applied}`} style={{ ...layer(SIDE_W, 132, SIM_W - SIDE_W, SIM_H - 132), background: "#fff", animation: "psim-refresh 620ms ease-out both" }} />}

      {/* date-range selector label (the screens show "Last 24 Hours") */}
      <DateSelector label={RANGES[range]} show={range !== 0} glow={applied} />
      {dd && <DateDropdown selected={range} hover={ddHover} />}
      {notif && <NotificationsPanel />}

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

/** Screen pixels → CSS length that scales with the tablet (container query units). */
const u = (n: number) => `calc(${n} * 100cqw / ${SIM_W})`;

const INK = "#1e293b";
const MUTED = "#64748b";
const PURPLE = "#6d3fe0";
const LAV = "#efeafd";
const LINE = "#e9ebef";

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

/**
 * The selector itself stays the screenshot's (icon, border, chevron); only its
 * "Last 24 Hours" text is covered with the chosen period (Inter 500, the
 * screenshot's size and position). After a choice the border glows briefly.
 */
function DateSelector({ label, show, glow }: { label: string; show: boolean; glow: number }) {
  return (
    <>
      {show && (
        <div style={{ position: "absolute", left: u(1430), top: u(64), width: u(156), height: u(40), background: "#fff", display: "flex", alignItems: "center", paddingLeft: u(1442 - 1430), boxSizing: "border-box" }}>
          <span style={{ fontSize: u(20), fontWeight: 500, color: INK, whiteSpace: "nowrap", lineHeight: 1 }}>{label}</span>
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

const panel: React.CSSProperties = {
  position: "absolute",
  boxSizing: "border-box",
  background: "#fff",
  borderRadius: u(20),
  border: `${u(1.5)} solid #eef0f4`,
  boxShadow: `0 ${u(18)} ${u(48)} rgba(30, 20, 80, 0.16), 0 ${u(3)} ${u(10)} rgba(30, 20, 80, 0.06)`,
  animation: "psim-pop 220ms cubic-bezier(0.22, 1, 0.36, 1) both",
  color: INK,
};

function DateDropdown({ selected, hover }: { selected: number; hover: number | null }) {
  const icons: IconName[] = ["clock", "calendar", "calendar", "calendar-range"];
  return (
    <div style={{ ...panel, left: u(DD.x), top: u(DD.y), width: u(DD.w), padding: u(DD.pad), transformOrigin: "top left" }}>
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
              background: sel ? LAV : hov ? "#f6f3fe" : "transparent",
              color: sel ? PURPLE : INK,
              transition: "background-color 160ms ease",
            }}
          >
            <Icon name={icons[i]} size={26} color={sel ? PURPLE : INK} />
            <span style={{ fontSize: u(24), fontWeight: sel ? 600 : 500, flex: 1, whiteSpace: "nowrap" }}>{r}</span>
            {sel && <Icon name="check" size={24} color={PURPLE} stroke={2.2} />}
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

function NotificationsPanel() {
  const row = (n: (typeof NOTES)[number] | null, unread: boolean, key: string) => {
    const icon: IconName = n ? n.icon : "check-circle";
    const amber = n?.tone === "amber";
    return (
      <div key={key} style={{ display: "flex", gap: u(18), padding: `${u(18)} ${u(20)}`, borderRadius: u(14), background: unread ? "#f7f5fe" : "transparent", marginTop: u(8) }}>
        <div style={{ width: u(46), height: u(46), borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: unread ? (amber ? "#fff4e0" : LAV) : "#f1f5f9" }}>
          <Icon name={icon} size={24} color={unread ? (amber ? "#d97706" : PURPLE) : MUTED} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: u(23), fontWeight: 600, lineHeight: 1.3 }}>{n ? n.title : "Report is ready"}</div>
          <div style={{ fontSize: u(20), color: "#475569", lineHeight: 1.4, marginTop: u(3) }}>{n ? n.text : "Weekly feature performance report"}</div>
          <div style={{ fontSize: u(18), color: "#94a3b8", marginTop: u(5) }}>{n ? n.time : "Yesterday"}</div>
        </div>
        {unread && <div style={{ width: u(12), height: u(12), borderRadius: "50%", background: PURPLE, marginTop: u(8), flexShrink: 0 }} />}
      </div>
    );
  };
  return (
    <div style={{ ...panel, right: u(NP.right), top: u(NP.y), width: u(NP.w), padding: u(14), transformOrigin: "top right" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", padding: `${u(12)} ${u(20)} ${u(6)}` }}>
        <span style={{ fontSize: u(28), fontWeight: 700, letterSpacing: u(-0.3) }}>Notifications</span>
        <span style={{ fontSize: u(20), fontWeight: 600, color: PURPLE }}>Mark all as read</span>
      </div>
      {NOTES.map((n, i) => row(n, true, `n${i}`))}
      <div style={{ fontSize: u(20), fontWeight: 600, color: "#94a3b8", padding: `${u(18)} ${u(20)} 0` }}>Earlier</div>
      {row(null, false, "earlier")}
      <div style={{ margin: `${u(12)} ${u(6)} ${u(6)}`, height: u(58), borderRadius: u(14), background: LAV, color: PURPLE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: u(22), fontWeight: 600 }}>
        View all notifications
      </div>
    </div>
  );
}
