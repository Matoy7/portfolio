import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { CustomCursor } from "./CustomCursor";
import HomePage from "./HomePage";
import PixelPerfectInvite from "./PixelPerfectInvite";
import { haltSmoothScroll } from "./smoothScroll";
import PageCurtain, { type CurtainHandle } from "./PageCurtain";
import { CASE_STUDIES } from "./caseStudies";

// Lazy-load case studies — massive win: initial page load doesn't ship 200MB of
// Alma/Curio/Pulse assets. Each page (and all its images) is fetched only when
// the user navigates there.
const loaders: Record<string, () => Promise<unknown>> = {
  alma: () => import("./AlmaPage"),
  pulse: () => import("./PulsePage"),
  curio: () => import("./CurioPage"),
};
const AlmaPage = lazy(() => import("./AlmaPage"));
const PulsePage = lazy(() => import("./PulsePage"));
const CurioPage = lazy(() => import("./CurioPage"));

const caseStudyTitle = (id: string) => CASE_STUDIES.find((c) => c.id === id)?.title ?? null;
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

/**
 * Wait (behind the curtain) until the new page has rendered and the images in
 * the first screen have loaded, so the reveal shows the finished page.
 * Capped so a slow image never holds the curtain for long.
 */
async function waitForPageReady(maxMs = 2500) {
  const start = performance.now();
  await nextFrame();
  await nextFrame();
  while (performance.now() - start < maxMs) {
    const tallEnough = document.documentElement.scrollHeight > window.innerHeight + 40;
    // Images in (or touching) the first screen — including ones still 0px tall
    // because they haven't loaded yet, which would otherwise push the layout
    // down right after the reveal.
    const pending = Array.from(document.images).filter((img) => {
      if (img.complete && img.naturalWidth > 0) return false;
      const r = img.getBoundingClientRect();
      return r.top <= window.innerHeight && r.bottom >= 0;
    });
    if (tallEnough && pending.length === 0) {
      // make sure the first-screen images are decoded too, so they paint at once
      const visible = Array.from(document.images).filter((img) => {
        const r = img.getBoundingClientRect();
        return r.top <= window.innerHeight && r.bottom >= 0 && img.naturalWidth > 0;
      });
      await Promise.race([
        Promise.all(visible.map((img) => img.decode().catch(() => undefined))),
        new Promise((r) => setTimeout(r, Math.max(0, maxMs - (performance.now() - start)))),
      ]);
      return;
    }
    await nextFrame();
  }
}

function routeFromHash(): string {
  const h = window.location.hash.replace(/^#\/?/, "");
  if (h === "alma")  return "alma";
  if (h === "pulse") return "pulse";
  if (h === "curio") return "curio";
  return "home";
}

export default function App() {
  const [route, setRoute] = useState<string>(routeFromHash());
  const curtain = useRef<CurtainHandle>(null);
  const transitioning = useRef(false);
  // Load / reload: start behind the curtain — "Hello" on the homepage (the
  // reference's "Hello!" intro), the case study's name on a case study URL.
  const [initialCurtain] = useState(() => {
    if (prefersReducedMotion()) return null;
    const r = routeFromHash();
    // desktop homepage opens straight on the film hero (no "Hello" curtain); mobile keeps it
    if (r === "home") return window.innerWidth >= 768 ? null : "Hello";
    return caseStudyTitle(r);
  });

  useEffect(() => {
    if (!initialCurtain) return;
    transitioning.current = true;
    waitForPageReady().then(() => curtain.current?.reveal()).finally(() => (transitioning.current = false));
  }, [initialCurtain]);

  // Keep state in sync with the URL hash (handles browser back/forward).
  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Scroll to top whenever the page changes.
  useEffect(() => {
    haltSmoothScroll();
    window.scrollTo(0, 0);
  }, [route]);

  const navigate = async (page: string) => {
    const target = page === "alma" ? "alma" : page === "pulse" ? "pulse" : page === "curio" ? "curio" : "home";
    const title = caseStudyTitle(target);
    if (transitioning.current) return;

    // Case studies open behind the reference-style curtain showing their name.
    if (title && curtain.current && !prefersReducedMotion()) {
      transitioning.current = true;
      try {
        const load = loaders[target]?.(); // start fetching the page while the curtain rises
        await curtain.current.cover(title);
        await load;
        window.location.hash = target;
        setRoute(target);
        await waitForPageReady();
        await curtain.current.reveal();
      } finally {
        transitioning.current = false;
      }
      return;
    }

    window.location.hash = target;
    setRoute(target);
  };

  return (
    <>
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "white" }} />}>
        {route === "alma" && <AlmaPage onNavigate={navigate} />}
        {route === "pulse" && <PulsePage onNavigate={navigate} />}
        {route === "curio" && <CurioPage onNavigate={navigate} />}
      </Suspense>
      {route === "home" && <HomePage onNavigate={navigate} />}
      {/* PIXEL PERFECT invite: main page only, not inside case studies */}
      {route === "home" && <PixelPerfectInvite />}
      <PageCurtain ref={curtain} initialLabel={initialCurtain} />
      <CustomCursor />
    </>
  );
}
