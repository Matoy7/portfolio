/**
 * Alma "Home Screen" — scroll-controlled annotations.
 *
 * When the section's centre reaches the viewport centre the page holds still
 * and each scroll gesture reveals (down) or hides (up) the next of the four
 * arrow + text annotations. After the fourth (or once all are hidden going
 * up) the page scrolls normally again.
 *
 * Input: wheel (mouse + trackpad, one step per gesture — inertia tails and
 * rapid flicks never skip a step), touch (one step per swipe), keyboard
 * (arrows / Page keys / Space). A scroll guard re-pins the page if momentum
 * or the keyboard carries it across the section mid-sequence, and treats big
 * jumps (scrollbar drags, anchor links) as navigation: the annotations snap
 * to the matching end state instead of trapping the user.
 *
 * prefers-reduced-motion: all annotations are shown and nothing is locked.
 */
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { haltSmoothScroll } from "./smoothScroll";

export const HOME_ANNOTATION_COUNT = 4;
const STEP_COOLDOWN = 420; // ms between two steps
const GESTURE_GAP = 170; // ms of wheel silence that ends a gesture
const EASE = "cubic-bezier(0.22, 0.7, 0.2, 1)";

const StepContext = createContext<{ step: number; reduced: boolean }>({ step: HOME_ANNOTATION_COUNT, reduced: true });

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useHomeAnnotationSteps(ref: RefObject<HTMLElement | null>) {
  const [reduced] = useState(prefersReducedMotion);
  const [step, setStep] = useState(reduced ? HOME_ANNOTATION_COUNT : 0);
  const stepRef = useRef(step);
  stepRef.current = step;

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const N = HOME_ANNOTATION_COUNT;

    let lastStepAt = 0;
    let lastWheelAt = 0;
    let lastWheelAbs = 0;
    let wheelCaptured = false;
    let snapping = false;
    let snapTimer = 0;
    let prevY = window.scrollY;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
    const pinY = () => {
      const r = el.getBoundingClientRect();
      // Ignore the section's own entrance slide (a translateY on the element while it
      // fades in): pin to where it will rest, not where it is mid-animation.
      const t = getComputedStyle(el).transform;
      const scale = el.offsetHeight ? r.height / el.offsetHeight : 1;
      const ty = t && t !== "none" ? new DOMMatrixReadOnly(t).m42 * scale : 0;
      const y = window.scrollY + r.top - ty + r.height / 2 - window.innerHeight / 2;
      return Math.max(0, Math.min(maxScroll(), Math.round(y)));
    };
    const active = () => el.getClientRects().length > 0; // mounted & displayed
    const set = (n: number) => {
      const v = Math.max(0, Math.min(N, n));
      if (v !== stepRef.current) {
        stepRef.current = v;
        setStep(v);
      }
    };
    const pending = (dir: number) => (dir > 0 ? stepRef.current < N : stepRef.current > 0);

    const snapTo = (y: number) => {
      snapping = true;
      window.clearTimeout(snapTimer);
      const far = Math.abs(window.scrollY - y) > 6;
      haltSmoothScroll(); // stop any smooth-scroll glide so it can't drag the page past the pin
      window.scrollTo({ top: y, behavior: far ? "smooth" : "auto" });
      snapTimer = window.setTimeout(() => {
        snapping = false;
        prevY = window.scrollY;
      }, far ? 450 : 30);
    };

    /** Should this movement be captured by the sequence? */
    const captures = (dir: number, delta: number) => {
      if (!active() || !pending(dir)) return false;
      const p = pinY();
      const y = window.scrollY;
      if (dir > 0) return y >= p - 1 || y + delta >= p; // at the pin or about to pass it
      return y <= p + 1 || y + delta <= p;
    };

    /** Captured gesture: pin the page, then step if this is a new gesture. */
    const act = (dir: number, newGesture: boolean): "snap" | "step" | "none" => {
      const p = pinY();
      if (snapping) return "snap";
      const off = Math.abs(window.scrollY - p);
      if (off > 8) {
        snapTo(p); // arrive first; the next gesture reveals
        return "snap";
      }
      if (off > 1) {
        haltSmoothScroll();
        window.scrollTo({ top: p, behavior: "auto" }); // settle a few px silently
      }
      const now = performance.now();
      if (newGesture && now - lastStepAt > STEP_COOLDOWN) {
        lastStepAt = now;
        set(stepRef.current + dir);
        return "step";
      }
      return "none";
    };

    // ---- wheel (mouse + trackpad) ----
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const d = e.deltaY * unit;
      if (Math.abs(d) < 1) return;
      const dir = d > 0 ? 1 : -1;
      const now = performance.now();
      const abs = Math.abs(d);
      const newGesture = now - lastWheelAt > GESTURE_GAP || (abs > lastWheelAbs * 1.8 && abs > 20);
      lastWheelAt = now;
      lastWheelAbs = abs;
      if (newGesture) wheelCaptured = false;
      // the rest of a gesture the sequence consumed stays consumed (no inertia run-off)
      if (wheelCaptured && !newGesture) {
        e.preventDefault();
        return;
      }
      if (!captures(dir, d)) return;
      e.preventDefault();
      wheelCaptured = true;
      act(dir, newGesture);
    };

    // ---- touch ----
    let touchY = 0;
    let touchUsed = false;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
      touchUsed = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? touchY;
      const d = touchY - y; // > 0: finger up = scroll down
      if (Math.abs(d) < 4) return;
      const dir = d > 0 ? 1 : -1;
      if (touchUsed) {
        if (e.cancelable) e.preventDefault(); // this swipe already made its step
        return;
      }
      if (!captures(dir, d)) return;
      if (e.cancelable) e.preventDefault();
      const r = act(dir, Math.abs(d) > 28);
      if (r !== "none") touchUsed = true;
    };

    // ---- keyboard ----
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const down = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      const dir = down ? 1 : -1;
      if (!captures(dir, dir * window.innerHeight * 0.4)) return;
      e.preventDefault();
      act(dir, !e.repeat);
    };

    // ---- scroll guard (momentum, scrollbar, anchors) ----
    const onScroll = () => {
      const y = window.scrollY;
      if (snapping || !active()) {
        prevY = y;
        return;
      }
      const p = pinY();
      const jump = Math.abs(y - prevY);
      if (jump > window.innerHeight * 0.6) {
        // navigation (scrollbar drag, link): never trap — match the end state
        if (y > p + 1) set(N);
        else if (y < p - 1) set(0);
      } else if (prevY < p && y > p && pending(1)) {
        snapTo(p); // carried past the pin mid-sequence (momentum / keys)
      } else if (prevY > p && y < p && pending(-1)) {
        snapTo(p);
      }
      prevY = window.scrollY;
    };

    // Landing below the section (reload / deep link): show everything.
    if (window.scrollY > pinY() + 1) set(N);

    // Capture phase: runs before the site's smooth scrolling, which then leaves
    // any event claimed here (preventDefault) alone.
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, { capture: true });
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(snapTimer);
    };
  }, [ref, reduced]);

  return { step, reduced };
}

export function HomeAnnotationsProvider({ step, reduced, children }: { step: number; reduced: boolean; children: React.ReactNode }) {
  return <StepContext.Provider value={{ step, reduced }}>{children}</StepContext.Provider>;
}

/**
 * Style for annotation `index` (1-based). Arrows draw out from the phone
 * (`from`: the side the arrow starts on) and fade in; the text fades in with
 * a short rise just after its arrow. Hiding reverses it.
 */
export function useAnnotationStyle(index: number, kind: "arrow" | "text", from: "left" | "right" = "left"): CSSProperties {
  const { step, reduced } = useContext(StepContext);
  const on = step >= index;
  if (reduced) return {};
  if (kind === "arrow") {
    const hidden = from === "left" ? "inset(-20% 100% -20% 0)" : "inset(-20% 0 -20% 100%)";
    return {
      clipPath: on ? "inset(-20% 0 -20% 0)" : hidden,
      opacity: on ? 1 : 0,
      transition: `clip-path 560ms ${EASE}, opacity 360ms ${EASE}`,
    };
  }
  return {
    opacity: on ? 1 : 0,
    translate: on ? "0 0" : "0 12px",
    transition: `opacity 480ms ${EASE} ${on ? 140 : 0}ms, translate 560ms ${EASE} ${on ? 140 : 0}ms`,
  };
}
