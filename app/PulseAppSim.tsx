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
 * drives a simulated cursor that clicks the real sidebar links in order
 * (Dashboard → Retentions → Players → Features → Revenue → Bugs & Issues →
 * Dashboard …). Every screen change happens on a click.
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
  const [active, setActive] = useState(0); // index in NAV
  const [prev, setPrev] = useState(0); // layer under the entering screen
  const [seq, setSeq] = useState(0); // restarts the enter animation
  const [cursor, setCursor] = useState({ x: 1240, y: 900, dur: 0, visible: false, down: false });
  const [ripple, setRipple] = useState<{ x: number; y: number; n: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const activeRef = useRef(0);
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
    const click = async (i: number) => {
      setCursor((c) => ({ ...c, down: true }));
      await sleep(T.press, signal);
      setCursor((c) => ({ ...c, down: false }));
      setRipple((r) => ({ x: pos.x, y: pos.y, n: (r?.n ?? 0) + 1 }));
      // the app responds to the click
      setPrev(activeRef.current);
      activeRef.current = i;
      setActive(i);
      setSeq((s) => s + 1);
    };
    const jitter = (n: number) => (Math.random() * 2 - 1) * n;

    (async () => {
      // appear where the hand rests, over the content
      setCursor((c) => ({ ...c, x: pos.x, y: pos.y, dur: 0, visible: true }));
      await sleep(activeRef.current === 0 ? T.firstPause : 600, signal);
      for (;;) {
        const next = (activeRef.current + 1) % NAV.length;
        const n = NAV[next];
        await moveTo(150 + jitter(14), n.y + jitter(4));
        await sleep(T.hover, signal);
        await click(next);
        await sleep(T.driftDelay, signal);
        await moveTo(n.read[0] + jitter(40), n.read[1] + jitter(30));
        await sleep(T.read, signal);
      }
    })().catch(() => undefined);

    return () => { signal.stop = true; };
  }, [ready, visible, paused, reduced]);

  const cur = NAV[active];
  const under = NAV[prev];

  return (
    <div ref={rootRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#fff", containerType: "inline-size" } as React.CSSProperties}>
      <style>{`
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
