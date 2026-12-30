import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { TabletFrame } from "./DeviceFrame";
import { CurioSite } from "./curio/CurioSite";

/**
 * "UI Design" section of the Curio case study: a large tablet running the
 * rebuilt, fully interactive Curio storefront.
 *
 * The tablet keeps a fixed aspect ratio and is sized from the real viewport so
 * it always fits whole on screen (never cropped), whatever the window size.
 * Desktop shows the desktop website; mobile shows the Curio mobile website
 * (393 wide) on a portrait device. The site is scaled to fill the screen exactly.
 */

const FRAME_X = 1.0604; // outer width / screen width (bezel 2.6% + rim 0.42% each side)
const FRAME_Y = 0.0604; // extra outer height, as a share of screen width

type Fit = { screenW: number; screenH: number; siteW: number };

function useTabletFit(ref: RefObject<HTMLElement | null>, designW: number, opts: { ratio: number; maxW: number; padX: number; padY: number; site: (screenPx: number) => number }): Fit {
  const calc = (s: number): Fit => {
    const availW = Math.min(opts.maxW, (window.innerWidth - 2 * opts.padX) / s);
    const availH = Math.max(200, window.innerHeight - 2 * opts.padY) / s;
    const screenW = Math.min(availW / FRAME_X, availH / (1 / opts.ratio + FRAME_Y));
    const screenPx = screenW * s;
    const siteW = opts.site(screenPx);
    return { screenW, screenH: screenW / opts.ratio, siteW: Math.round(siteW) };
  };
  const [fit, setFit] = useState<Fit>(() => calc(typeof window === "undefined" ? 1 : window.innerWidth / designW));
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const s = el.getBoundingClientRect().width / designW;
      if (!s) return;
      const f = calc(s);
      setFit((o) => (Math.abs(o.screenW - f.screenW) < 0.5 && o.siteW === f.siteW ? o : f));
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, designW]);
  return fit;
}

function Tablet({ fit }: { fit: Fit }) {
  const k = fit.screenW / fit.siteW;
  return (
    <div style={{ borderRadius: fit.screenW * 0.045, boxShadow: `0 ${fit.screenW * 0.025}px ${fit.screenW * 0.06}px -${fit.screenW * 0.012}px rgba(18,36,62,0.28), 0 ${fit.screenW * 0.006}px ${fit.screenW * 0.012}px rgba(18,36,62,0.12)` }}>
      <TabletFrame screenW={fit.screenW} screenH={fit.screenH} shadow={false} finish="silver">
        <div style={{ position: "absolute", inset: 0, overflow: "clip" }}>
          <div style={{ width: fit.siteW, height: fit.screenH / k, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            <CurioSite width={fit.siteW} height={fit.screenH / k} />
          </div>
        </div>
      </TabletFrame>
    </div>
  );
}

/** Desktop artboard (1920 wide). `bg` is the case study's warm UI-design backdrop. */
export function CurioDemoDesktop({ bg }: { bg: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fit = useTabletFit(ref, 1920, { ratio: 1.43, maxW: 1920 - 2 * 120, padX: 40, padY: 24, site: (px) => Math.min(1280, Math.max(1100, px)) });
  const outerH = fit.screenH + fit.screenW * FRAME_Y;
  const PAD = 110;
  return (
    <div ref={ref} className="relative shrink-0 w-full overflow-clip" data-name="Curio interactive demo" style={{ height: outerH + 2 * PAD }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={bg} />
      </div>
      <p aria-hidden className="absolute font-['Quicksand',sans-serif] font-bold leading-[normal] left-[calc(50%-914px)] text-[400px] text-[rgba(255,255,255,0.7)] top-[60px] whitespace-nowrap pointer-events-none select-none">
        UIDESIGN
      </p>
      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: PAD }}>
        <Tablet fit={fit} />
      </div>
    </div>
  );
}

/** Mobile artboard (375 wide): a portrait tablet. */
export function CurioDemoMobile({ bg }: { bg: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fit = useTabletFit(ref, 375, { ratio: 0.5, maxW: 375 - 2 * 8, padX: 10, padY: 16, site: () => 393 });
  const outerH = fit.screenH + fit.screenW * FRAME_Y;
  const TOP = 84;
  return (
    <div ref={ref} className="relative shrink-0 w-full overflow-clip" data-name="Curio interactive demo" style={{ height: outerH + TOP + 28 }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={bg} />
      </div>
      <p aria-hidden className="absolute font-['Quicksand',sans-serif] font-bold leading-[80px] left-[8px] text-[80px] text-[rgba(255,255,255,0.8)] top-[-2px] tracking-[-4px] whitespace-nowrap pointer-events-none select-none">
        UI DESIGN
      </p>
      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: TOP }}>
        <Tablet fit={fit} />
      </div>
    </div>
  );
}
