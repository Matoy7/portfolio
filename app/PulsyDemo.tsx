import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Pulsy, PULSY_PURPLE, type PulsyMood } from "./Pulsy";
import { PULSE } from "./pulseTokens";
import sidebarImg from "@/imports/PulseSim/sim-sidebar.webp";
import activeDashboard from "@/imports/PulseSim/sim-active-dashboard.webp";
import contentDashboard from "@/imports/PulseSim/sim-content-dashboard.webp";

/**
 * Pulse — "Meet Pulsy": a cinematic demo of the AI assistant.
 *
 * One self-contained timeline (≈26 s), started when the stage is seen:
 *  Scene 1  the Pulse dashboard in its app frame, Pulsy's floating "Ask Pulsy" button
 *  Scene 2  the camera pushes in on the button; the cursor clicks it; Pulsy reacts
 *  Scene 3  the chat opens and the camera pulls back to frame it (dashboard at the edges)
 *  Steps 01–08  welcome + suggestions → typed question → analysing → visual answer
 *               (two-line chart) → key drivers → recommended next steps → the user
 *               confirms an action → Pulsy runs it → funnel result.
 * The camera never returns to the full dashboard. Everything is live DOM/SVG.
 *
 * The world (app + chat) is laid out in design px (WORLD_W × WORLD_H); the
 * camera is a transform on it. The cursor lives in stage space so it keeps a
 * constant size while the camera moves.
 */

// ── world ──
const WORLD_W = 1440;
const WORLD_H = 1174.5; // the app area at 1440 wide (1920 × 1566 screens)
const K = WORLD_W / 1920; // screen px → world px
const SIDE_W = 319 * K;

const C = {
  ink: PULSE.color.ink,
  muted: PULSE.color.inkMuted,
  accent: PULSY_PURPLE,
  accentSoft: PULSE.color.accentSoft,
  lav50: PULSE.color.lav50,
  lav100: PULSE.color.lav100,
  lav200: PULSE.color.lav200,
  lav300: PULSE.color.lav300,
  line: "#ece8f6",
  faint: "#9a94b8",
  up: "#16a34a", // existing semantic green
  down: "#dc2626", // existing semantic red
};
const EASE = PULSE.ease;
const CAM_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

type Layout = { panel: { x: number; y: number; w: number; h: number }; zoom: number; margin: number };
const LAYOUT = {
  desktop: { panel: { w: 680, h: 640 }, zoom: 3, margin: 30 },
  mobile: { panel: { w: 340, h: 560 }, zoom: 2.4, margin: 14 },
};
const BTN = { x: 18, d: 60, tagH: 24 }; // floating button (world px), bottom-left
const BTN_BOTTOM = 20;
const btnCenter = () => ({ x: BTN.x + BTN.d / 2, y: WORLD_H - BTN_BOTTOM - BTN.tagH / 2 - BTN.d / 2 });
function layoutFor(mobile: boolean): Layout {
  const L = mobile ? LAYOUT.mobile : LAYOUT.desktop;
  return { panel: { x: BTN.x + BTN.d + 18, y: WORLD_H - BTN_BOTTOM - L.panel.h, ...L.panel }, zoom: L.zoom, margin: L.margin };
}

// ── copy (exact) ──
const COPY = {
  welcome: "Hi! I'm Pulsy. I can help you understand your data, discover insights and make smarter decisions.",
  chips: ["What changed this week?", "Why did conversion drop?", "Show me unusual trends"],
  question: "Why did our conversion rate drop this week?",
  analyzing: "Analyzing your data...",
  answer: "Conversion dropped by 18% over the last 7 days, mainly due to a decrease in mobile sign-up completion.",
  factors: "Here are the main factors behind the decline:",
  meaning: "Users are taking longer to complete the mobile sign-up process, and more users are abandoning it at step 2.",
  recommend: "I recommend investigating the mobile sign-up flow first.",
  steps: ["Analyze the mobile sign-up flow.", "Compare performance by device and OS.", "Review recent changes or releases."],
  action: "Analyze mobile sign-up flow",
  running: "Analyzing the mobile sign-up funnel...",
  done: "Done. Here's the mobile sign-up funnel for the last 7 days.",
  conclusion: "The biggest drop-off happens between Visit and Start. This is the first stage worth investigating.",
};
const DRIVERS: [string, string][] = [
  ["Sign-up completion", "-22%"],
  ["Time to complete", "+14%"],
  ["Drop-off at step 2", "+18%"],
];
const FUNNEL: [string, number][] = [
  ["Visit", 100],
  ["Start", 72],
  ["Details", 56],
  ["Verify", 48],
  ["Complete", 40],
];
// 7 days, conversion % (illustrative series ending at the stated values)
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DESKTOP_SERIES = [5.7, 5.75, 5.7, 5.8, 5.85, 5.8, 5.9];
const MOBILE_SERIES = [4.9, 4.85, 4.7, 4.55, 4.35, 4.15, 4.0];

// ── stages of the conversation (what is on screen) ──
type Stage = {
  chat: boolean;
  welcome: boolean;
  chips: boolean;
  focus: boolean;
  typed: number; // characters typed in the composer
  asked: boolean;
  thinking: boolean;
  answer: boolean;
  chart: boolean;
  factors: boolean;
  drivers: boolean;
  meaning: boolean;
  recommend: boolean;
  nextSteps: boolean;
  actionBtn: boolean;
  actionPressed: boolean;
  running: number; // 0 none, 1.. task progress steps
  done: boolean;
  funnel: boolean;
  conclusion: boolean;
  busy: boolean; // composer shows "stop"
  mood: PulsyMood;
  btnPress: boolean;
};
const START: Stage = {
  chat: false, welcome: false, chips: false, focus: false, typed: 0, asked: false, thinking: false, answer: false, chart: false,
  factors: false, drivers: false, meaning: false, recommend: false, nextSteps: false, actionBtn: false, actionPressed: false,
  running: 0, done: false, funnel: false, conclusion: false, busy: false, mood: "idle", btnPress: false,
};
const END: Stage = {
  ...START, chat: true, welcome: true, chips: true, typed: 0, asked: true, answer: true, chart: true, factors: true, drivers: true, meaning: true,
  recommend: true, nextSteps: true, actionBtn: true, actionPressed: true, running: 4, done: true, funnel: true, conclusion: true,
};

type Cam = { s: number; x: number; y: number; dur: number };

export function PulsyDemo({ mobile = false }: { mobile?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [st, setSt] = useState<Stage>(START);
  const [cam, setCam] = useState<Cam>({ s: 1, x: 0, y: 0, dur: 0 });
  const [cursor, setCursor] = useState({ x: 0, y: 0, dur: 0, on: false, down: false });
  const [ripple, setRipple] = useState<{ x: number; y: number; n: number } | null>(null);
  const [seen, setSeen] = useState(false);
  const runId = useRef(0);
  const L = layoutFor(mobile);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // stage size (layout px)
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    setSize({ w: el.offsetWidth, h: el.offsetHeight });
    return () => ro.disconnect();
  }, []);

  // camera framings
  const clamp = (c: Cam): Cam => ({ ...c, x: Math.min(0, Math.max(size.w - WORLD_W * c.s, c.x)), y: Math.min(0, Math.max(size.h - WORLD_H * c.s, c.y)) });
  const camFull = (): Cam => { const s = Math.max(size.w / WORLD_W, size.h / WORLD_H); return clamp({ s, x: 0, y: size.h - WORLD_H * s, dur: 0 }); };
  const camOn = (cx: number, cy: number, s: number, dur: number): Cam => clamp({ s, x: size.w / 2 - cx * s, y: size.h / 2 - cy * s, dur });
  const camBtn = (dur: number) => { const f = camFull(); const b = btnCenter(); return camOn(b.x + 40, b.y - 30, f.s * L.zoom, dur); };
  const camChat = (dur: number) => {
    const p = L.panel;
    const s = Math.min(size.w / (p.w + 2 * L.margin), size.h / (p.h + 2 * L.margin));
    return camOn(p.x + p.w / 2, p.y + p.h / 2, s, dur);
  };
  const toStage = (wx: number, wy: number, c: Cam) => ({ x: wx * c.s + c.x, y: wy * c.s + c.y });

  // start when seen (and again if it comes back into view after it has finished)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting && e.intersectionRatio > 0.45), { threshold: [0, 0.45, 0.7] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const finished = useRef(false);
  useEffect(() => {
    if (!size.w) return;
    if (reduced) { setSt(END); setCam(camChat(0)); return; }
    if (!seen) {
      // off screen: reset if it finished, so the story plays again next time
      if (finished.current) { finished.current = false; setSt(START); setCam(camFull()); setCursor((c) => ({ ...c, on: false })); }
      else if (!runId.current) setCam(camFull());
      return;
    }
    if (runId.current) return; // already running
    const id = ++runId.current;
    let alive = true;
    const sleep = (ms: number) => new Promise<void>((res, rej) => setTimeout(() => (alive ? res() : rej(new Error("stop"))), ms));
    const set = (p: Partial<Stage>) => alive && setSt((s) => ({ ...s, ...p }));
    let cur = { x: size.w * 0.55, y: size.h * 0.55 };
    const move = async (x: number, y: number, min = 520) => {
      const d = Math.hypot(x - cur.x, y - cur.y) / Math.max(size.w, 1);
      const dur = Math.round(min + 650 * Math.min(1, d));
      cur = { x, y };
      setCursor((c) => ({ ...c, x, y, dur, on: true }));
      await sleep(dur);
    };
    const press = async () => {
      setCursor((c) => ({ ...c, down: true }));
      await sleep(110);
      setCursor((c) => ({ ...c, down: false }));
      setRipple((r) => ({ x: cur.x, y: cur.y, n: (r?.n ?? 0) + 1 }));
    };
    /** centre of a chat element, in stage px (the camera is still from here on) */
    const at = (sel: string) => {
      const stage = stageRef.current!;
      const el = stage.querySelector(sel) as HTMLElement | null;
      if (!el) return cur;
      const sr = stage.getBoundingClientRect();
      const k = sr.width / stage.offsetWidth; // page scaling (CaseStudyLayout)
      const r = el.getBoundingClientRect();
      return { x: (r.left + r.width / 2 - sr.left) / k, y: (r.top + r.height / 2 - sr.top) / k };
    };

    (async () => {
      setSt(START);
      setCam(camFull());
      setCursor({ x: cur.x, y: cur.y, dur: 0, on: false, down: false });
      // Scene 1 — the dashboard, Pulsy waiting in the corner
      await sleep(1800);
      // Scene 2 — push in on Pulsy; the cursor clicks it
      const cb = camBtn(1500);
      setCam(cb);
      await sleep(700);
      const b = btnCenter();
      const bs = toStage(b.x, b.y, cb);
      cur = { x: bs.x + size.w * 0.22, y: bs.y - size.h * 0.18 };
      setCursor({ x: cur.x, y: cur.y, dur: 0, on: true, down: false });
      await sleep(120);
      await move(bs.x + 4, bs.y + 2, 640);
      await sleep(160);
      set({ btnPress: true });
      await press();
      await sleep(140);
      set({ btnPress: false });
      // Scene 3 — the chat opens; pull back to frame it
      set({ chat: true });
      setCam(camChat(1600));
      setCursor((c) => ({ ...c, on: false }));
      await sleep(1700);
      // 01 — welcome
      set({ welcome: true, mood: "responding" });
      await sleep(1500);
      set({ chips: true, mood: "idle" });
      await sleep(800);
      // 02 — the question
      let p = at("[data-pulsy='input']");
      cur = { x: p.x + 60, y: p.y - 140 };
      setCursor({ x: cur.x, y: cur.y, dur: 0, on: true, down: false });
      await sleep(80);
      await move(p.x - 40, p.y + 2, 560);
      await press();
      set({ focus: true });
      await sleep(250);
      // human rhythm: uneven keystrokes, small breaks between words, the odd hesitation
      const q = COPY.question;
      for (let i = 1; i <= q.length; i++) {
        set({ typed: i });
        const ch = q[i - 1];
        let d = 42 + Math.random() * 58;
        if (ch === " ") d += 70 + Math.random() * 90;
        if (q.slice(0, i).endsWith("conversion")) d += 220;
        if (Math.random() < 0.06) d += 140;
        await sleep(d);
      }
      await sleep(450);
      p = at("[data-pulsy='send']");
      await move(p.x, p.y, 420);
      await press();
      set({ asked: true, typed: 0, busy: true });
      // 03 — thinking
      await sleep(260);
      set({ thinking: true, mood: "thinking" });
      void move(cur.x - size.w * 0.12, cur.y - size.h * 0.06, 700);
      await sleep(1700);
      // 04 — visual answer
      set({ thinking: false, answer: true, mood: "responding" });
      await sleep(1100);
      set({ chart: true });
      await sleep(2100);
      // 05 — key drivers
      set({ factors: true });
      await sleep(600);
      set({ drivers: true });
      await sleep(800);
      set({ meaning: true });
      await sleep(1100);
      // 06 — next steps
      set({ recommend: true });
      await sleep(600);
      set({ nextSteps: true });
      await sleep(600);
      set({ actionBtn: true, busy: false, mood: "idle" });
      await sleep(700);
      p = at("[data-pulsy='action']");
      await move(p.x, p.y, 600);
      await sleep(180);
      await press();
      set({ actionPressed: true });
      // 07 — the agent runs it
      await sleep(250);
      set({ running: 1, busy: true, mood: "thinking" });
      void move(cur.x + size.w * 0.1, cur.y + size.h * 0.05, 700);
      await sleep(500);
      set({ running: 2 });
      await sleep(450);
      set({ running: 3 });
      await sleep(450);
      set({ running: 4 });
      await sleep(300);
      // 08 — the result
      set({ done: true, mood: "responding" });
      await sleep(800);
      set({ funnel: true });
      await sleep(1300);
      set({ conclusion: true });
      await sleep(1200);
      set({ busy: false, mood: "idle" });
      setCursor((c) => ({ ...c, on: false }));
      finished.current = true;
      runId.current = 0;
    })().catch(() => undefined);
    return () => {
      alive = false;
      if (runId.current === id) runId.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, size.w, size.h, reduced, mobile]);

  return (
    <div ref={stageRef} aria-label="Animated demo: Pulsy, the Pulse AI assistant, answers why conversion dropped and analyses the mobile sign-up funnel" role="img" style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#fff", fontFamily: PULSE.font }}>
      <style>{DEMO_CSS}</style>
      {/* the world, seen through the camera */}
      <div style={{ position: "absolute", left: 0, top: 0, width: WORLD_W, height: WORLD_H, transformOrigin: "0 0", transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`, transition: `transform ${cam.dur}ms ${CAM_EASE}`, willChange: "transform" }}>
        <img src={sidebarImg} alt="" draggable={false} style={{ position: "absolute", left: 0, top: 0, width: SIDE_W, height: WORLD_H, maxWidth: "none" }} />
        <img src={activeDashboard} alt="" draggable={false} style={{ position: "absolute", left: 0, top: 152 * K, width: SIDE_W, height: 69 * K, maxWidth: "none" }} />
        <img src={contentDashboard} alt="" draggable={false} style={{ position: "absolute", left: SIDE_W, top: 0, width: WORLD_W - SIDE_W, height: WORLD_H, maxWidth: "none" }} />
        {/* the dashboard recedes a little behind the open chat */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(20, 18, 60, 0.10)", opacity: st.chat ? 1 : 0, transition: `opacity 600ms ${EASE}` }} />
        <AskButton press={st.btnPress} open={st.chat} mood={st.chat ? "idle" : st.mood} />
        <ChatPanel L={L} st={st} mobile={mobile} />
      </div>
      {/* cursor (stage space) */}
      {ripple && <div key={ripple.n} className="pz-ripple" style={{ left: ripple.x, top: ripple.y }} />}
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${cursor.x}px, ${cursor.y}px)`, transition: `transform ${cursor.dur}ms cubic-bezier(0.45, 0.05, 0.25, 1)`, pointerEvents: "none", zIndex: 5 }}>
        <svg viewBox="0 0 24 34" style={{ width: mobile ? 13 : 19, display: "block", overflow: "visible", opacity: cursor.on ? 1 : 0, transform: `scale(${cursor.down ? 0.86 : 1})`, transformOrigin: "2px 2px", transition: "opacity 240ms ease, transform 110ms ease", filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,0.35))" }}>
          <path d="M1.5 1.5 L1.5 26 L7.4 20.4 L11.3 29.6 L15.4 27.9 L11.6 18.9 L19.6 18.9 Z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

const DEMO_CSS = `
.pz-ripple { position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: rgba(98, 32, 199, 0.25); pointer-events: none; animation: pz-ripple 420ms ease-out both; z-index: 4; }
@keyframes pz-ripple { from { opacity: .6; transform: scale(.35); } to { opacity: 0; transform: scale(1); } }
.pz-in { animation: pz-in 420ms ${EASE} both; }
@keyframes pz-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.pz-word { opacity: 0; animation: pz-word 260ms ease-out forwards; }
@keyframes pz-word { to { opacity: 1; } }
.pz-dot { width: 6px; height: 6px; border-radius: 50%; background: ${C.accentSoft}; display: inline-block; animation: pz-dot 1.1s ease-in-out infinite; }
@keyframes pz-dot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
.pz-caret { display: inline-block; width: 1.5px; height: 1.1em; background: ${C.accent}; margin-left: 1px; vertical-align: -0.18em; animation: pz-caret 1s steps(1) infinite; }
@keyframes pz-caret { 50% { opacity: 0; } }
.pz-reveal { animation: pz-reveal 1700ms cubic-bezier(0.42, 0, 0.3, 1) both; }
@keyframes pz-reveal { from { clip-path: inset(-8px 100% -8px -8px); } to { clip-path: inset(-8px -8px -8px -8px); } }
.pz-idle { animation: pz-idle 2.6s ease-in-out infinite alternate; }
@keyframes pz-idle { from { transform: translateY(0); } to { transform: translateY(-1.5px); } }
.pz-pop { animation: pz-pop 260ms ${EASE} both; }
@keyframes pz-pop { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
.pz-grow { animation: pz-grow 900ms cubic-bezier(0.33, 0, 0.2, 1) both; transform-origin: left center; }
@keyframes pz-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.pz-bar { animation: pz-bar 900ms ${EASE} both; }
@keyframes pz-bar { from { width: 0; } }
.pz-spin { animation: pz-spin 0.9s linear infinite; }
@keyframes pz-spin { to { transform: rotate(360deg); } }
.pz-open { animation: pz-open 460ms ${EASE} both; transform-origin: 0 100%; }
@keyframes pz-open { from { opacity: 0; transform: translateY(14px) scale(.94); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .pz-idle, .pz-in, .pz-word, .pz-reveal, .pz-pop, .pz-grow, .pz-bar, .pz-open { animation: none !important; opacity: 1 !important; } }
`;

// ── pieces ──

function AskButton({ press, open, mood }: { press: boolean; open: boolean; mood: PulsyMood }) {
  return (
    <div style={{ position: "absolute", left: BTN.x, bottom: BTN_BOTTOM, width: BTN.d, height: BTN.d + BTN.tagH / 2 }}>
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: BTN.d, height: BTN.d, boxSizing: "border-box", borderRadius: "50%",
          background: "#fff", border: `1.5px solid ${open ? C.lav300 : C.line}`, boxShadow: "0 8px 22px rgba(60, 30, 140, 0.18)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transform: press ? "scale(0.9)" : "none", transition: `transform 160ms ${EASE}, border-color 300ms ease`,
        }}
      >
        <div className={press ? undefined : "pz-idle"} style={{ marginTop: -5 }}>
          <Pulsy size={40} mood={press ? "responding" : mood} />
        </div>
      </div>
      <div style={{ position: "absolute", left: "50%", bottom: 0, transform: "translateX(-50%)", height: BTN.tagH, padding: "0 10px", borderRadius: 12, background: C.accent, color: "#fff", fontSize: 11.5, fontWeight: 600, display: "flex", alignItems: "center", whiteSpace: "nowrap", boxShadow: "0 0 0 2.5px #fff" }}>
        Ask Pulsy
      </div>
    </div>
  );
}

/** Words fade in one after another (streaming). */
function Stream({ text, dur, delay = 0 }: { text: string; dur: number; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="pz-word" style={{ animationDelay: `${delay + (i * dur) / words.length}ms` }}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

const avatar = (mood: PulsyMood) => (
  <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.lav100, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <Pulsy size={20} mood={mood} />
  </div>
);

/** A Pulsy response block: the mascot marks the start of the block only. */
function AiBlock({ mood, children, first = true }: { mood: PulsyMood; children: ReactNode; first?: boolean }) {
  return (
    <div className="pz-in" style={{ display: "flex", gap: 10, alignItems: "flex-start", paddingLeft: first ? 0 : 38 }}>
      {first && avatar(mood)}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>{children}</div>
    </div>
  );
}
const msgText: CSSProperties = { fontSize: 14, lineHeight: 1.55, color: C.ink, margin: 0 };
const card: CSSProperties = { background: "#fff", border: `1px solid ${C.line}`, borderRadius: 14, padding: "12px 14px" };
const cardTitle: CSSProperties = { fontSize: 12.5, fontWeight: 700, color: C.ink, letterSpacing: 0.1 };
const meta: CSSProperties = { fontSize: 11, color: C.faint };

function ChatPanel({ L, st, mobile }: { L: Layout; st: Stage; mobile: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState(0);
  const fieldRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const sentFrom = useRef<DOMRect | null>(null);
  // the typed line scrolls with the caret, like a real input
  useLayoutEffect(() => {
    const f = fieldRef.current, l = lineRef.current;
    if (!f || !l) return;
    setShift(Math.max(0, l.scrollWidth - f.clientWidth + 2));
    if (st.typed > 0) sentFrom.current = f.getBoundingClientRect();
  }, [st.typed]);
  // on Send, the message travels from the field into the conversation
  useLayoutEffect(() => {
    const b = bubbleRef.current, from = sentFrom.current;
    if (!st.asked || !b || !from) return;
    const to = b.getBoundingClientRect();
    const k = to.width / b.offsetWidth || 1; // page + camera scale
    const dx = (from.left - to.left) / k;
    const dy = (from.top + from.height / 2 - (to.top + to.height / 2)) / k;
    b.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(0.96)`, opacity: 0.55 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
    );
    sentFrom.current = null;
  }, [st.asked]);
  // keep the latest message in view; the composer stays anchored
  useLayoutEffect(() => {
    const b = bodyRef.current, i = innerRef.current;
    if (!b || !i) return;
    const fit = () => setScroll(Math.max(0, i.offsetHeight - b.clientHeight));
    const ro = new ResizeObserver(fit);
    ro.observe(i);
    fit();
    return () => ro.disconnect();
  }, [st.chat]);
  if (!st.chat) return null;
  const p = L.panel;
  const typedText = COPY.question.slice(0, st.typed);
  return (
    <div className="pz-open" style={{ position: "absolute", left: p.x, top: p.y, width: p.w, height: p.h, boxSizing: "border-box", background: "#fff", borderRadius: 20, border: `1px solid ${C.line}`, boxShadow: "0 24px 60px rgba(30, 20, 80, 0.20), 0 4px 14px rgba(30, 20, 80, 0.08)", display: "flex", flexDirection: "column", overflow: "hidden", color: C.ink }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "14px 14px 12px 16px", borderBottom: `1px solid ${C.line}`, flexShrink: 0 }}>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: C.lav100, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Pulsy size={26} mood={st.mood} />
        </div>
        <div style={{ flex: 1, lineHeight: 1.2 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Pulsy</div>
          <div style={{ fontSize: 11.5, color: C.muted, display: "flex", alignItems: "center", gap: 6 }}>
            Your AI Assistant
            {st.mood === "thinking" && <span style={{ color: C.accentSoft }}>· working</span>}
          </div>
        </div>
        <IconBtn label="Expand">
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
        </IconBtn>
        <IconBtn label="Close">
          <path d="M6 6l12 12M18 6L6 18" />
        </IconBtn>
      </div>

      {/* conversation */}
      <div ref={bodyRef} style={{ flex: 1, minHeight: 0, overflow: "hidden", position: "relative" }}>
        <div ref={innerRef} style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "16px 16px 18px", display: "flex", flexDirection: "column", gap: 16, transform: `translateY(${-scroll}px)`, transition: `transform 650ms ${EASE}` }}>
          {st.welcome && (
            <AiBlock mood={st.chips ? "idle" : st.mood}>
              <p style={msgText}><Stream text={COPY.welcome} dur={1100} /></p>
              {st.chips && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {COPY.chips.map((c, i) => (
                    <span key={c} className="pz-in" style={{ animationDelay: `${i * 110}ms`, fontSize: 12, fontWeight: 500, color: C.accent, background: "#fff", border: `1px solid ${C.lav300}`, borderRadius: 999, padding: "6px 11px", whiteSpace: "nowrap" }}>
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </AiBlock>
          )}

          {st.asked && (
            <div ref={bubbleRef} style={{ alignSelf: "flex-end", maxWidth: "78%", background: C.lav100, border: `1px solid ${C.lav200}`, color: C.ink, borderRadius: "16px 16px 4px 16px", padding: "9px 13px", fontSize: 14, lineHeight: 1.45 }}>
              {COPY.question}
            </div>
          )}

          {st.thinking && (
            <AiBlock mood="thinking">
              <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 28 }}>
                <span style={{ fontSize: 13, color: C.muted }}>{COPY.analyzing}</span>
                <span style={{ display: "inline-flex", gap: 4 }}>
                  <span className="pz-dot" /><span className="pz-dot" style={{ animationDelay: "0.15s" }} /><span className="pz-dot" style={{ animationDelay: "0.3s" }} />
                </span>
              </div>
            </AiBlock>
          )}

          {st.answer && (
            <AiBlock mood={st.running || !st.busy ? "idle" : st.mood}>
              <p style={msgText}><Stream text={COPY.answer} dur={1000} /></p>
              {st.chart && <ConversionCard mobile={mobile} />}
            </AiBlock>
          )}

          {st.factors && (
            <AiBlock mood="idle" first={false}>
              <p style={msgText}><Stream text={COPY.factors} dur={500} /></p>
              {st.drivers && <DriversCard />}
              {st.meaning && (
                <div className="pz-in" style={{ borderLeft: `3px solid ${C.lav300}`, padding: "2px 0 2px 12px" }}>
                  <div style={{ ...cardTitle, marginBottom: 4 }}>What this means</div>
                  <p style={{ ...msgText, fontSize: 13.5, color: "#3b3760" }}>{COPY.meaning}</p>
                </div>
              )}
            </AiBlock>
          )}

          {st.recommend && (
            <AiBlock mood="idle" first={false}>
              <p style={msgText}><Stream text={COPY.recommend} dur={500} /></p>
              {st.nextSteps && <NextSteps showButton={st.actionBtn} pressed={st.actionPressed} />}
            </AiBlock>
          )}

          {st.running > 0 && (
            <AiBlock mood={st.done ? "idle" : "thinking"}>
              <TaskCard step={st.running} done={st.done} />
              {st.done && <p style={msgText}><Stream text={COPY.done} dur={700} /></p>}
              {st.funnel && <FunnelCard />}
              {st.conclusion && <p className="pz-in" style={{ ...msgText, fontSize: 13.5 }}>{COPY.conclusion}</p>}
            </AiBlock>
          )}
        </div>
      </div>

      {/* composer */}
      <div style={{ padding: "10px 14px 14px", borderTop: `1px solid ${C.line}`, flexShrink: 0, background: "#fff" }}>
        <div
          data-pulsy="input"
          style={{
            display: "flex", alignItems: "center", gap: 8, height: 44, boxSizing: "border-box", borderRadius: 22, padding: "0 6px 0 16px",
            background: C.lav50, border: `1.5px solid ${st.focus && !st.asked ? C.accentSoft : C.line}`,
            boxShadow: st.focus && !st.asked ? `0 0 0 3px rgba(123, 92, 246, 0.16)` : "none", transition: "border-color 200ms ease, box-shadow 200ms ease",
          }}
        >
          <div ref={fieldRef} style={{ flex: 1, minWidth: 0, fontSize: 13.5, color: typedText ? C.ink : C.faint, whiteSpace: "nowrap", overflow: "hidden" }}>
            <span ref={lineRef} style={{ display: "inline-block", transform: `translateX(${-shift}px)` }}>
              {typedText || (st.focus && !st.asked ? "" : "Ask Pulsy anything...")}
              {st.focus && !st.asked && <span className="pz-caret" />}
              {!typedText && st.focus && !st.asked && <span style={{ color: C.faint, marginLeft: 2 }}>Ask Pulsy anything...</span>}
            </span>
          </div>
          <div
            data-pulsy="send"
            title={st.busy ? "Stop" : "Send"}
            style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: st.busy ? C.ink : typedText ? C.accent : C.lav200, transition: "background-color 200ms ease" }}
          >
            {st.busy ? (
              <span style={{ width: 10, height: 10, borderRadius: 2, background: "#fff" }} />
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
          </div>
        </div>
        {st.busy && <div style={{ ...meta, textAlign: "center", marginTop: 6 }}>Pulsy is working · press stop to interrupt</div>}
      </div>
    </div>
  );
}

function IconBtn({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div title={label} style={{ width: 30, height: 30, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: C.muted }}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
    </div>
  );
}

function Delta({ v, good }: { v: string; good: boolean }) {
  const up = v.startsWith("+");
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 600, color: good ? C.up : C.down, whiteSpace: "nowrap" }}>
      <svg viewBox="0 0 24 24" width="11" height="11" style={{ transform: up ? "none" : "rotate(180deg)" }}><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {v}
    </span>
  );
}

function ConversionCard({ mobile }: { mobile: boolean }) {
  const W = mobile ? 250 : 420, H = mobile ? 110 : 128;
  const pad = { l: 26, r: 10, t: 10, b: 20 };
  const min = 3.6, max = 6.2;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (DAYS.length - 1);
  const y = (v: number) => pad.t + ((max - v) * (H - pad.t - pad.b)) / (max - min);
  const path = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${path(MOBILE_SERIES)} L${x(6)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
  return (
    <div className="pz-in" style={card}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
        <span style={cardTitle}>Conversion Rate</span>
        <span style={meta}>Last 7 days compared to previous period</span>
      </div>
      <div style={{ display: "flex", gap: 18, marginBottom: 6 }}>
        <Legend color={C.lav300} label="Desktop" value="5.9%" delta={<Delta v="+1.2%" good />} />
        <Legend color={C.accent} label="Mobile" value="4.0%" delta={<Delta v="-18.0%" good={false} />} />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}>
        <defs>
          <linearGradient id="pz-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.accent} stopOpacity="0.14" />
            <stop offset="100%" stopColor={C.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[4, 5, 6].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke={C.line} strokeWidth="1" />
            <text x={pad.l - 6} y={y(v) + 3.5} textAnchor="end" fontSize="9.5" fill={C.faint}>{v}%</text>
          </g>
        ))}
        {DAYS.map((d, i) => (
          <text key={d} x={x(i)} y={H - 5} textAnchor="middle" fontSize="9.5" fill={C.faint}>{d}</text>
        ))}
        <g className="pz-reveal" style={{ animationDelay: "120ms" }}>
          <path d={path(DESKTOP_SERIES)} fill="none" stroke={C.lav300} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g className="pz-reveal" style={{ animationDelay: "420ms" }}>
          <path d={area} fill="url(#pz-area)" />
          <path d={path(MOBILE_SERIES)} fill="none" stroke={C.accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* data points, as each line reaches them */}
        {DESKTOP_SERIES.map((v, i) => (
          <circle key={`d${i}`} className="pz-pop" cx={x(i)} cy={y(v)} r="2.6" fill="#fff" stroke={C.lav300} strokeWidth="1.8" style={{ animationDelay: `${120 + (i / 6) * 1500}ms`, transformBox: "fill-box", transformOrigin: "center" }} />
        ))}
        {MOBILE_SERIES.map((v, i) => (
          <circle key={`m${i}`} className="pz-pop" cx={x(i)} cy={y(v)} r={i === 6 ? 4 : 2.8} fill={i === 6 ? C.down : "#fff"} stroke={i === 6 ? "#fff" : C.accent} strokeWidth={i === 6 ? 2 : 1.8} style={{ animationDelay: `${420 + (i / 6) * 1500}ms`, transformBox: "fill-box", transformOrigin: "center" }} />
        ))}
        {/* the decline, called out */}
        <g className="pz-in" style={{ animationDelay: "2000ms" }}>
          <rect x={x(6) - 52} y={y(4.0) + 7} width="46" height="17" rx="8.5" fill="#fdecec" />
          <text x={x(6) - 29} y={y(4.0) + 19} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.down}>-18%</text>
        </g>
      </svg>
    </div>
  );
}

function Legend({ color, label, value, delta }: { color: string; label: string; value: string; delta: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: C.muted }}>
        <span style={{ width: 14, height: 3, borderRadius: 2, background: color }} />
        {label}
      </span>
      <span style={{ display: "inline-flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 17, fontWeight: 700, color: C.ink }}>{value}</span>
        {delta}
      </span>
    </div>
  );
}

function DriversCard() {
  return (
    <div className="pz-in" style={{ ...card, padding: "10px 14px 6px" }}>
      <div style={{ ...cardTitle, marginBottom: 4 }}>Key Drivers</div>
      {DRIVERS.map(([k, v], i) => (
        <div key={k} className="pz-in" style={{ animationDelay: `${i * 150}ms`, display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
          <span style={{ width: 20, height: 20, borderRadius: 6, background: C.lav100, color: C.accent, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
          <span style={{ flex: 1, fontSize: 13, color: C.ink }}>{k}</span>
          {/* all three hurt conversion: shown in the negative colour, arrow = direction */}
          <Delta v={v} good={false} />
        </div>
      ))}
    </div>
  );
}

function NextSteps({ showButton, pressed }: { showButton: boolean; pressed: boolean }) {
  return (
    <div className="pz-in" style={{ ...card, padding: "10px 12px 12px" }}>
      <div style={{ ...cardTitle, marginBottom: 6, paddingLeft: 2 }}>Recommended Next Steps</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {COPY.steps.map((s, i) => (
          <div key={s} className="pz-in" style={{ animationDelay: `${i * 140}ms`, display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 10, background: i === 0 ? C.lav50 : "transparent", border: `1px solid ${i === 0 ? C.lav300 : "transparent"}` }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: i === 0 ? C.accent : C.lav300, flexShrink: 0 }} />
            <span style={{ flex: 1, fontSize: 13, color: C.ink, fontWeight: i === 0 ? 600 : 400 }}>{s}</span>
            {i === 0 && <span style={{ fontSize: 10.5, fontWeight: 600, color: C.accent, background: C.lav100, borderRadius: 999, padding: "2px 8px" }}>Suggested</span>}
          </div>
        ))}
      </div>
      {showButton && (
        <div className="pz-in" style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
          <div
            data-pulsy="action"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 36, padding: "0 14px", borderRadius: 11, background: pressed ? "#5418ad" : C.accent, color: "#fff", fontSize: 13, fontWeight: 600, transform: pressed ? "scale(0.98)" : "none", transition: "transform 140ms ease, background-color 200ms ease" }}
          >
            {pressed ? (
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
            {COPY.action}
          </div>
          <span style={meta}>{pressed ? "Confirmed — running" : "Runs a funnel analysis · nothing is changed"}</span>
        </div>
      )}
    </div>
  );
}

const TASKS = ["Fetching mobile sign-up events", "Building the funnel by stage", "Comparing with the previous period"];
function TaskCard({ step, done }: { step: number; done: boolean }) {
  return (
    <div className="pz-in" style={{ ...card, background: C.lav50, borderColor: C.lav200, padding: "11px 14px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
        {done ? (
          <svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="9" fill={C.accent} /><path d="m8 12.4 2.7 2.7L16 9.8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ) : (
          <svg className="pz-spin" viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="8.5" fill="none" stroke={C.lav300} strokeWidth="2.5" /><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" fill="none" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" /></svg>
        )}
        <span style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{done ? "Funnel analysis complete" : COPY.running}</span>
      </div>
      <div style={{ height: 4, borderRadius: 2, background: C.lav200, overflow: "hidden", marginBottom: 8 }}>
        <div style={{ height: "100%", width: `${Math.min(100, (step / 4) * 100)}%`, background: C.accent, borderRadius: 2, transition: `width 500ms ${EASE}` }} />
      </div>
      {TASKS.map((t, i) => {
        const ok = step > i + 1 || done;
        const now = step === i + 1 && !done;
        return (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: ok ? C.ink : C.faint, padding: "2px 0", opacity: step >= i + 1 || done ? 1 : 0.55, transition: "color 200ms ease, opacity 200ms ease" }}>
            <span style={{ width: 14, display: "inline-flex", justifyContent: "center", color: C.accent }}>{ok ? "✓" : now ? "•" : ""}</span>
            {t}
          </div>
        );
      })}
    </div>
  );
}

function FunnelCard() {
  return (
    <div className="pz-in" style={card}>
      <div style={{ ...cardTitle, marginBottom: 10 }}>Mobile – Sign-up Funnel</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {FUNNEL.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 62, fontSize: 12, color: C.muted, flexShrink: 0 }}>{k}</span>
            <div style={{ flex: 1, height: 18, borderRadius: 6, background: C.lav50, position: "relative" }}>
              <div className="pz-bar" style={{ animationDelay: `${i * 110}ms`, position: "absolute", left: 0, top: 0, bottom: 0, width: `${v}%`, borderRadius: 6, background: i === 1 ? C.accent : C.lav300 }} />
            </div>
            <span style={{ width: 36, textAlign: "right", fontSize: 12, fontWeight: 700, color: C.ink }}>{v}%</span>
          </div>
        ))}
      </div>
      <div style={{ ...meta, marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: C.accent }} />
        Largest step-down: Visit → Start (−28 pts)
      </div>
    </div>
  );
}
