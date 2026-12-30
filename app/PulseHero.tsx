import { useEffect, useRef, useState } from "react";
import imgHero from "@/imports/Desktop-1/cda0dcc5318739a22109aab6981c133a358108c2.png";
import retentions from "@/imports/PulseHero/screen-retentions.webp";
import revenue from "@/imports/PulseHero/screen-revenue.webp";
import features from "@/imports/PulseHero/screen-features.webp";
import screenMask from "@/imports/PulseHero/screen-mask.png";
import { Enlargeable } from "./Enlargeable";
import { PULSE } from "./pulseTokens";
import { PulseScreenViz, VIZ_ASSETS, type VizScreen } from "./PulseScreenViz";
import { useCurtainClear } from "./PageCurtain";
import { PulsyAssistant, PULSY_INSIGHTS } from "./Pulsy";

/**
 * Pulse case study — desktop Hero "product showcase".
 *
 * The original Hero photo (hands, tablet, PULSE logo, light) is the fixed base
 * and never moves. Only what's on the tablet screen changes: the supplied
 * dashboard screenshots crossfade in a layer that sits exactly on the screen.
 *
 *  - Base: the original 3840×2198 Hero, drawn at half size (1920×1099 artboard px).
 *    Its screen already shows the Dashboard, so the sequence starts on the
 *    untouched original and returns to it.
 *  - SCREEN_MATRIX: the tablet's real perspective, measured by matching the
 *    Dashboard screenshot to the screen in the photo (sub-pixel fit, RMS 0.37px
 *    at 3840 px). Each screenshot is drawn at its natural size through it, so
 *    proportions are kept and nothing is stretched.
 *  - screen-mask.png: the visible screen area of the photo (inside the bezel,
 *    minus the left thumb), so the screen layer never paints over the frame or hands.
 *
 * Desktop only (mobile renders its own static Hero).
 */

const W = 1920;
const H = 1099;

/** homography: screenshot px → Hero artboard px (CSS matrix3d, column-major) */
const SCREEN_MATRIX =
  "matrix3d(0.5059935444,-0.08178985413,0,-8.910184282e-09,0.1336136117,0.47617955,0,3.491181459e-09,0,0,1,0,461.468978,303.9245331,0,1)";

/** Dashboard is the Hero itself (index 0); then Retention, Revenue, Features. */
const SCREENS: { src: string; w: number; h: number; label: string; viz: VizScreen }[] = [
  { src: retentions, w: 1949, h: 1567, label: "Retentions", viz: "retentions" },
  { src: revenue, w: 1948, h: 1567, label: "Revenue", viz: "revenue" },
  { src: features, w: 1948, h: 1567, label: "Features", viz: "features" },
];
/** the app area inside each screenshot (the screenshots carry a 27 px transparent strip on the left) */
const APP_BOX: React.CSSProperties = { left: 27, top: 0, width: 1920, height: 1566, inset: "auto" };
const COUNT = SCREENS.length + 1;

const HOLD_MS = 4500; // time each screen stays up
const FADE_MS = 900; // crossfade
const FADE = `opacity ${FADE_MS}ms ${PULSE.ease}`;

/** One drawing of the composition at any width (the page and the lightbox share it). */
function Showcase({ index, prev, width, baseSrc, vizKey, vizRun }: { index: number; prev: number | null; width: number; baseSrc: string; vizKey: number; vizRun: boolean | null }) {
  const screenId: VizScreen = index === 0 ? "dashboard" : SCREENS[index - 1].viz;
  // Pulsy's insight for the shown screen, once its charts have landed
  const [bubble, setBubble] = useState(false);
  useEffect(() => {
    setBubble(false);
    if (!vizRun) return;
    const t = setTimeout(() => setBubble(true), 2300);
    return () => clearTimeout(t);
  }, [index, vizRun]);
  return (
    <div style={{ position: "relative", width, height: (width * H) / W, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: width === W ? undefined : `scale(${width / W})`, transformOrigin: "0 0" }}>
        <img src={baseSrc} alt="Pulse dashboard on a tablet" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block" }} />
        {/* screen layer, clipped to the visible screen */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            WebkitMaskImage: `url(${screenMask})`,
            maskImage: `url(${screenMask})`,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        >
          {/* Pulsy, the AI assistant: floating button at the app's bottom-left */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 1949, height: 1567, transformOrigin: "0 0", transform: SCREEN_MATRIX, zIndex: 4 }}>
            <div style={{ position: "absolute", ...APP_BOX, containerType: "inline-size" } as React.CSSProperties}>
              <PulsyAssistant insight={PULSY_INSIGHTS[screenId]} show={bubble} />
            </div>
          </div>
          {index === 0 && vizRun !== null && (
            <div style={{ position: "absolute", left: 0, top: 0, width: 1949, height: 1567, transformOrigin: "0 0", transform: SCREEN_MATRIX, zIndex: 3 }}>
              <PulseScreenViz key={vizKey} screen="dashboard" run={vizRun} style={APP_BOX} />
            </div>
          )}
          {SCREENS.map((s, k) => {
            const n = k + 1;
            const active = n === index;
            // the incoming screen fades in on top of the outgoing one (no dip to the base);
            // going back to the Dashboard, the outgoing screen fades out to reveal the original
            const under = n === prev && index !== 0;
            const fadingOut = n === prev && index === 0;
            return (
              <div
                key={s.label}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: s.w,
                  height: s.h,
                  transformOrigin: "0 0",
                  transform: SCREEN_MATRIX,
                  zIndex: active ? 2 : 1,
                  opacity: active || under ? 1 : 0,
                  transition: active || fadingOut ? FADE : "none",
                }}
              >
                <img src={s.src} alt="" draggable={false} decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block" }} />
                {active && vizRun !== null && <PulseScreenViz key={vizKey} screen={s.viz} run={vizRun} style={APP_BOX} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PulseHeroShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  // preload + decode every screen before the first change, so no fade ever waits on the network
  useEffect(() => {
    let live = true;
    Promise.all(
      [...SCREENS.map((s) => s.src), ...VIZ_ASSETS].map((src) => {
        const im = new Image();
        im.src = src;
        return im.decode().catch(() => undefined);
      })
    ).then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  // pause while scrolled away, while the tab is hidden, and for reduced-motion users
  useEffect(() => {
    const el = ref.current;
    const io = el ? new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 }) : null;
    if (el && io) io.observe(el);
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const running = ready && inView && pageVisible && !reduced;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % COUNT);
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [running, index]);

  // the very first change also happens as soon as the visitor scrolls (whichever comes first);
  // after that the usual rhythm continues from that moment (the timer above restarts on every change)
  const started = useRef(false);
  if (index !== 0) started.current = true;
  useEffect(() => {
    if (!running || started.current) return;
    const y0 = window.scrollY;
    const onScroll = () => {
      if (started.current || Math.abs(window.scrollY - y0) < 4) return; // a real scroll, not a programmatic nudge
      started.current = true;
      setPrev(0);
      setIndex(1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [running]);

  // once the crossfade is done the outgoing screen can drop out
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), FADE_MS + 60);
    return () => clearTimeout(t);
  }, [prev, index]);

  // each screen's charts play when it comes up (the first, the photo's own Dashboard, once the Hero is seen)
  const [vizKey, setVizKey] = useState(0);
  const lastIndex = useRef(index);
  useEffect(() => {
    if (lastIndex.current !== index) {
      lastIndex.current = index;
      setVizKey((k) => k + 1);
    }
  }, [index]);
  const curtainClear = useCurtainClear();
  const vizRun = vizKey > 0 || (ready && inView && pageVisible && curtainClear);
  const showViz = !reduced;

  return (
    <div ref={ref} style={{ position: "absolute", inset: 0 }}>
      <Enlargeable label="Pulse dashboard on a tablet" aspect={W / H} style={{ position: "absolute", inset: 0, overflow: "hidden" }} render={(w) => <Showcase index={index} prev={prev} width={w} baseSrc={imgHero} vizKey={vizKey} vizRun={showViz && ready ? vizRun : null} />}>
        <Showcase index={index} prev={prev} width={W} baseSrc={imgHero} vizKey={vizKey} vizRun={showViz && ready ? vizRun : null} />
      </Enlargeable>
    </div>
  );
}
