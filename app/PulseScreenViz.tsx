import { useEffect, useRef, useState } from "react";
import SPEC from "./pulseVizSpec.json";
import e_dashboard from "@/imports/PulseSim/viz/empty-dashboard.webp";
import e_dashboard_d from "@/imports/PulseSim/viz/empty-dashboard-dark.webp";
import e_retentions from "@/imports/PulseSim/viz/empty-retentions.webp";
import e_retentions_d from "@/imports/PulseSim/viz/empty-retentions-dark.webp";
import e_players from "@/imports/PulseSim/viz/empty-players.webp";
import e_players_d from "@/imports/PulseSim/viz/empty-players-dark.webp";
import e_features from "@/imports/PulseSim/viz/empty-features.webp";
import e_features_d from "@/imports/PulseSim/viz/empty-features-dark.webp";
import e_revenue from "@/imports/PulseSim/viz/empty-revenue.webp";
import e_revenue_d from "@/imports/PulseSim/viz/empty-revenue-dark.webp";
import e_bugs from "@/imports/PulseSim/viz/empty-bugs.webp";
import e_bugs_d from "@/imports/PulseSim/viz/empty-bugs-dark.webp";


/**
 * Pulse — data-visualisation entrances for the app screens (shared by the Hero
 * showcase and the live walkthrough in the Dashboard section).
 *
 * The screens are the original screenshots. Each chart starts from an "empty"
 * version of the same screen (imports/PulseSim/viz/empty-*.webp, made from the
 * screenshot with the series removed but axes, labels and grid lines kept) and
 * the original is uncovered in the chart's own shape:
 *  - line charts / sparklines: uncovered left → right, so the real curve, its
 *    area fill and markers appear in order along the x axis;
 *  - vertical bars: uncovered from the baseline up; horizontal bars: left → right;
 *  - donuts: uncovered clockwise from 12 o'clock over a neutral empty ring;
 *  - KPI figures: count up from zero (Inter Display Bold, measured to the
 *    screenshot's size, spacing and colour), then hand over to the screenshot.
 * When everything has landed the overlays unmount, so the resting state is the
 * untouched screenshot. Theme: both empty versions are mounted and cross-fade;
 * a theme change never restarts anything.
 */

type Rect = [number, number, number, number];
type Viz = { type: "line" | "vbar" | "hbar" | "donut"; rect: Rect; group: "main" | "spark"; i: number; cx?: number; cy?: number };
type Counter = { text: string; left: number; capTop: number; size: number; track: number; patch: Rect; light: { ink: number[]; bg: number[][] }; dark: { ink: number[]; bg: number[][] } };
export type VizScreen = "dashboard" | "retentions" | "players" | "features" | "revenue" | "bugs";
const DATA = SPEC as unknown as Record<VizScreen, { counters: Counter[]; viz: Viz[] }>;

const EMPTY: Record<VizScreen, [string, string]> = {
  dashboard: [e_dashboard, e_dashboard_d],
  retentions: [e_retentions, e_retentions_d],
  players: [e_players, e_players_d],
  features: [e_features, e_features_d],
  revenue: [e_revenue, e_revenue_d],
  bugs: [e_bugs, e_bugs_d],
};
const emptyOf = (s: VizScreen, dark: boolean) => EMPTY[s][dark ? 1 : 0];
export const VIZ_ASSETS = (Object.keys(DATA) as VizScreen[]).flatMap((s) => [emptyOf(s, false), emptyOf(s, true)]);

const W = 1920; // screen coordinate space (the app area)
const H = 1566;
const SIDE = 319; // the empty images start at the sidebar edge
const u = (n: number) => `calc(${n} * 100cqw / ${W})`;
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;
const EASE = "cubic-bezier(0.33, 0, 0.2, 1)"; // calm ease-in, long settle (no overshoot)
const THEME_MS = 380;

/** Timing, in ms from the moment the screen is shown. */
const T = {
  hero: { delay: 120, dur: 1100 },
  line: { delay: 280, dur: 1600, stagger: 220 }, // main line charts (series one after another)
  bars: { delay: 300, dur: 1000, stagger: 90 },
  hbars: { delay: 300, dur: 900, stagger: 80 },
  donut: { delay: 300, dur: 1300 },
  kpi: { delay: 420, dur: 1000, stagger: 80 },
  spark: { delay: 560, dur: 1300, stagger: 90 },
  handover: 220, // counter → screenshot cross-fade
};

function timing(v: Viz): { delay: number; dur: number } {
  if (v.group === "spark") return { delay: T.spark.delay + v.i * T.spark.stagger, dur: T.spark.dur };
  if (v.type === "line") return { delay: T.line.delay + v.i * T.line.stagger, dur: T.line.dur };
  if (v.type === "vbar") return { delay: T.bars.delay + v.i * T.bars.stagger, dur: T.bars.dur };
  if (v.type === "hbar") return { delay: T.hbars.delay + v.i * T.hbars.stagger, dur: T.hbars.dur };
  return { delay: T.donut.delay, dur: T.donut.dur };
}
const counterTiming = (i: number) => (i === 0 ? T.hero : { delay: T.kpi.delay + (i - 1) * T.kpi.stagger, dur: T.kpi.dur });

/** Total length of a screen's entrance. */
export function vizDuration(s: VizScreen) {
  const d = DATA[s];
  const ends = [...d.viz.map((v) => { const t = timing(v); return t.delay + t.dur; }), ...d.counters.map((_, i) => { const t = counterTiming(i); return t.delay + t.dur + T.handover; })];
  return Math.max(0, ...ends);
}

// ── number formatting: counts towards the screenshot's own text ──
export function parseFigure(text: string) {
  const dur = /^(\d+)m (\d+)s$/.exec(text);
  if (dur) return { value: +dur[1] * 60 + +dur[2], fmt: (v: number) => { const t = Math.round(v); return `${Math.floor(t / 60)}m ${t % 60}s`; } };
  const m = /^([^\d-]*)(-?)([\d,]*\.?\d+)(.*)$/.exec(text)!;
  const [, pre, neg, num, suf] = m;
  const dec = num.includes(".") ? num.split(".")[1].length : 0;
  const commas = num.includes(",");
  const value = parseFloat(num.replace(/,/g, "")) * (neg ? -1 : 1);
  return {
    value,
    fmt: (v: number) => {
      const a = Math.abs(v);
      let s = a.toFixed(dec);
      if (commas) s = Number(s).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      return `${pre}${v < 0 && Math.abs(v) >= 10 ** -dec / 2 ? "-" : ""}${s}${suf}`;
    },
  };
}
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function CountUp({ c, i, dark, run }: { c: Counter; i: number; dark: boolean; run: boolean }) {
  const { value, fmt } = parseFigure(c.text);
  const ref = useRef<HTMLDivElement>(null);
  const [handover, setHandover] = useState(false);
  const { delay, dur } = counterTiming(i);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0 - delay) / dur));
      if (ref.current) ref.current.textContent = fmt(value * easeOut(p));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setHandover(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  const [px, py, pw, ph] = c.patch;
  const bg = (t: { bg: number[][] }) => `linear-gradient(90deg, ${rgb(t.bg[0])}, ${rgb(t.bg[1])})`;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: handover ? 0 : 1, transition: `opacity ${T.handover}ms ease` }}>
      <div style={{ position: "absolute", left: u(px), top: u(py), width: u(pw), height: u(ph), background: bg(c.light) }} />
      <div style={{ position: "absolute", left: u(px), top: u(py), width: u(pw), height: u(ph), background: bg(c.dark), opacity: dark ? 1 : 0, transition: `opacity ${THEME_MS}ms ease` }} />
      <div
        ref={ref}
        style={{
          position: "absolute",
          left: u(c.left),
          top: u(c.capTop - 0.1363 * c.size),
          fontFamily: "'Pulse Figures', 'Inter', sans-serif",
          fontWeight: 700,
          fontSize: u(c.size),
          lineHeight: 1,
          letterSpacing: u(c.track),
          whiteSpace: "nowrap",
          color: rgb(dark ? c.dark.ink : c.light.ink),
          transition: `color ${THEME_MS}ms ease`,
          fontVariantNumeric: "normal",
        }}
      >
        {fmt(0)}
      </div>
    </div>
  );
}

/** The empty version of the screen, seen through `rect`. */
function Empty({ s, rect, dark }: { s: VizScreen; rect: Rect; dark: boolean }) {
  const [x, y] = rect;
  const img = (src: string, on: boolean | null): React.ReactNode => (
    <img
      src={src}
      alt=""
      draggable={false}
      style={{ position: "absolute", left: u(SIDE - x), top: u(-y), width: u(W - SIDE), height: u(H), maxWidth: "none", display: "block", opacity: on === null ? 1 : on ? 1 : 0, transition: `opacity ${THEME_MS}ms ease` }}
    />
  );
  return (
    <>
      {img(emptyOf(s, false), null)}
      {img(emptyOf(s, true), dark)}
    </>
  );
}

const KEYFRAMES = `
@property --pviz-a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes pviz-ltr { from { clip-path: inset(0 0 0 0); } to { clip-path: inset(0 0 0 100%); } }
@keyframes pviz-up { from { clip-path: inset(0 0 0 0); } to { clip-path: inset(0 0 100% 0); } }
@keyframes pviz-sweep { from { --pviz-a: 0deg; } to { --pviz-a: 360deg; } }
`;

/**
 * Entrance for one screen. Mount it (with a fresh `key`) when the screen is
 * shown; `run` holds it at the start state until the screen is actually seen.
 * `style` places the 1920 × 1566 screen box.
 */
export function PulseScreenViz({ screen, dark = false, run = true, style }: { screen: VizScreen; dark?: boolean; run?: boolean; style?: React.CSSProperties }) {
  const d = DATA[screen];
  const [done, setDone] = useState(false);
  const [go, setGo] = useState(run); // once started it runs to the end
  useEffect(() => {
    if (run) setGo(true);
  }, [run]);
  useEffect(() => {
    if (!go) return;
    const t = setTimeout(() => setDone(true), vizDuration(screen) + 80);
    return () => clearTimeout(t);
  }, [go, screen]);
  if (done || !d) return null;
  const state = go ? "running" : "paused";
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, containerType: "inline-size", pointerEvents: "none", ...style } as React.CSSProperties}>
      <style>{KEYFRAMES}</style>
      {d.viz.map((v, k) => {
        const [x, y, w, h] = v.rect;
        const { delay, dur } = timing(v);
        const anim =
          v.type === "donut"
            ? `pviz-sweep ${dur}ms ${EASE} ${delay}ms both`
            : `${v.type === "vbar" ? "pviz-up" : "pviz-ltr"} ${dur}ms ${v.type === "line" ? "cubic-bezier(0.42, 0, 0.3, 1)" : EASE} ${delay}ms both`;
        const donutMask =
          v.type === "donut"
            ? (() => {
                const at = `${(((v.cx ?? x + w / 2) - x) / w) * 100}% ${(((v.cy ?? y + h / 2) - y) / h) * 100}%`;
                const m = `conic-gradient(from 0deg at ${at}, transparent var(--pviz-a), #000 var(--pviz-a))`;
                return { WebkitMaskImage: m, maskImage: m };
              })()
            : {};
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: u(x),
              top: u(y),
              width: u(w),
              height: u(h),
              overflow: "hidden",
              animation: anim,
              animationPlayState: state,
              ...donutMask,
            }}
          >
            <Empty s={screen} rect={v.rect} dark={dark} />
          </div>
        );
      })}
      {d.counters.map((c, i) => (
        <CountUp key={i} c={c} i={i} dark={dark} run={go} />
      ))}
    </div>
  );
}
