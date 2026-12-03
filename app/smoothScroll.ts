/**
 * Site-wide smooth scrolling (Lenis), as on the Aziz Khaldi reference.
 *
 * - Smooths mouse-wheel and trackpad scrolling of the page. Touch scrolling
 *   stays native (iOS/Android momentum), exactly like the reference.
 * - Off for prefers-reduced-motion: the browser's own scrolling is used.
 * - Nested scrollers (horizontal carousels, any overflow:auto box) keep their
 *   native scrolling (allowNestedScroll).
 * - A wheel/touch event that another handler has already claimed with
 *   preventDefault() is left alone — this is how the Alma "Home Screen"
 *   step-annotations keep control of the page while they are pinned.
 *
 * Other code that scrolls the page programmatically calls haltSmoothScroll()
 * first, so Lenis never carries on toward an old target afterwards.
 */
import Lenis from "lenis";

/** Lenis' own default damping — the classic "Lenis" glide. */
const LERP = 0.1;

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  if (lenis || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({
    lerp: LERP,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: true,
    autoResize: true,
    allowNestedScroll: true,
    anchors: false, // hash routes (#pulse, #alma…) are pages, not anchors
    virtualScroll: ({ event }) => !event.defaultPrevented,
  });
}

/** Stop any smooth-scroll glide and sync to the page's real position. */
export function haltSmoothScroll() {
  lenis?.reset();
}

/** Pause smooth scrolling (e.g. while a lightbox locks the page). */
export function pauseSmoothScroll() {
  lenis?.stop();
}

export function resumeSmoothScroll() {
  lenis?.start();
}
