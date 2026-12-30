import { useEffect, useRef, useState } from "react";

/**
 * Cinemagraph card media (desktop homepage cards).
 * Shows the static image; while the card is hovered (fine pointer only) a short
 * silent clip cross-fades in over it and plays once (holding its last frame), and on leave it stops, rewinds and fades
 * back to the image. The video is only fetched on the first hover. Touch devices
 * and prefers-reduced-motion keep the static image. Listens on the card itself
 * (the parent element), so hovering the title overlay counts too.
 */
const canHoverPlay = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function CinemagraphImage({ image, video, className }: { image: string; video: string; className: string }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false); // video src attached (first hover)
  const [showing, setShowing] = useState(false);
  const hovering = useRef(false);

  useEffect(() => {
    const card = wrap.current?.parentElement;
    if (!card || !canHoverPlay()) return;
    const enter = () => {
      hovering.current = true;
      setArmed(true);
      const v = vid.current;
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => undefined);
      }
    };
    const leave = () => {
      hovering.current = false;
      setShowing(false);
      const v = vid.current;
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    };
    const playing = () => hovering.current && setShowing(true);
    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    const v = vid.current;
    v?.addEventListener("playing", playing);
    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
      v?.removeEventListener("playing", playing);
    };
  }, []);

  // first hover attaches the source; start it as soon as it can
  useEffect(() => {
    if (!armed) return;
    if (hovering.current) vid.current?.play().catch(() => undefined);
  }, [armed]);

  return (
    <>
      <span ref={wrap} hidden />
      <img alt="" className={className} src={image} />
      <video
        ref={vid}
        className={className}
        src={armed ? video : undefined}
        muted
        playsInline
        preload="none"
        aria-hidden
        style={{ opacity: showing ? 1 : 0, transition: "opacity 320ms ease, transform 400ms ease-out" }}
      />
    </>
  );
}
