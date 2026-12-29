import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HeroStars } from "./HeroStars";

/**
 * Homepage hero film (desktop + mobile).
 *
 * Starts on a still: the film's own last frame (the night sky with the name),
 * exported at the film's full resolution. A gold Play ring sits under the name,
 * where the reference puts it. The video is only created (and downloaded) after
 * Play is pressed; it fades in once it's actually playing, plays once, and rests
 * on its last frame, which is the poster itself, so the ring simply returns.
 *
 * The frame is "cover"-fitted in JS so the poster, the video and the ring share
 * one coordinate system: the ring stays exactly under the name at any viewport.
 */

const GOLD = "#e0b05c"; // sampled from the reference ring
const CREAM = "#eee7d5"; // sampled from the reference play triangle
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export type FilmFrame = {
  /** the film; leave out for a still-only hero (no Play button, no video) */
  src?: string;
  poster: string;
  w: number;
  h: number;
  /** ring centre and diameter as fractions of the frame (x, y of centre; d of frame width) */
  ring?: { x: number; y: number; d: number };
};

export function FilmPlayer({ film, variant }: { film: FilmFrame; variant: "desktop" | "mobile" }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [started, setStarted] = useState(false); // video element exists (loads only after Play)
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false); // video shown over the poster
  const sparkle = useRef(false); // Play hovered: the cursor star-light rests

  // cover-fit the film frame into the hero box
  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const fit = () => {
      const { width: W, height: H } = el.getBoundingClientRect();
      const s = Math.max(W / film.w, H / film.h);
      setSize({ w: film.w * s, h: film.h * s });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [film.w, film.h]);

  const play = () => {
    if (!started) {
      setStarted(true); // the <video autoPlay> below mounts and starts
      return;
    }
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    void v.play();
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlaying = () => {
      setPlaying(true);
      setVisible(true);
    };
    const onEnded = () => setPlaying(false); // rests on the last frame (= the poster); ring returns
    v.addEventListener("playing", onPlaying);
    v.addEventListener("ended", onEnded);
    return () => {
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("ended", onEnded);
    };
  }, [started]);

  const busy = started && (playing || !visible); // pressed, loading or playing
  const d = size && film.ring ? size.w * film.ring.d : 0;
  const hasFilm = Boolean(film.src && film.ring);
  const mobile = variant === "mobile";

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden" style={{ background: "#05070d" }}>
      {size && (
        <div style={{ position: "absolute", left: "50%", top: "50%", width: size.w, height: size.h, transform: "translate(-50%, -50%)" }}>
          <img src={film.poster} alt="Yotam Eliraz, Design Engineer" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block" }} />
          {/* twinkling star + cursor-lit stars over the still (hidden while the film plays) */}
          <div style={{ position: "absolute", inset: 0, opacity: playing ? 0 : 1, transition: `opacity 600ms ${EASE}`, pointerEvents: "none" }}>
            <HeroStars kind={film.w > film.h ? "wide" : "tall"} width={size.w} height={size.h} active={!playing} pointerArea={boxRef} sparkle={sparkle} />
          </div>
          {hasFilm && started && (
            <video
              ref={videoRef}
              src={film.src}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-hidden
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", opacity: visible ? 1 : 0, transition: `opacity 700ms ${EASE}` }}
            />
          )}
          {hasFilm && film.ring && (
          <button
            type="button"
            aria-label="Play film"
            onClick={play}
            onMouseEnter={() => (sparkle.current = true)}
            onMouseLeave={() => (sparkle.current = false)}
            onFocus={() => (sparkle.current = true)}
            onBlur={() => (sparkle.current = false)}
            className={`film-play ${mobile ? "film-play-touch" : ""}`}
            tabIndex={busy ? -1 : 0}
            style={{
              position: "absolute",
              left: `${film.ring.x * 100}%`,
              top: `${film.ring.y * 100}%`,
              // the ring is drawn at d; the button keeps a 44px minimum touch target around it
              width: Math.max(d, 44),
              height: Math.max(d, 44),
              display: "grid",
              placeItems: "center",
              padding: 0,
              border: "none",
              background: "transparent",
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              cursor: "pointer",
              opacity: busy ? 0 : 1,
              pointerEvents: busy ? "none" : "auto",
              transition: `opacity 500ms ${EASE}`,
              WebkitTapHighlightColor: "transparent",
            }}
          >
            <span className="film-play-inner" style={{ display: "block", width: d, height: d }}>
              <svg viewBox="0 0 128 128" width="100%" height="100%" aria-hidden style={{ display: "block", overflow: "visible" }}>
                <defs>
                  <radialGradient id={`film-fill-${variant}`} cx="38%" cy="32%" r="75%">
                    <stop offset="0%" stopColor="#bd8a3c" />
                    <stop offset="100%" stopColor="#a4702a" />
                  </radialGradient>
                </defs>
                {/* gold fill that appears on hover (sampled from the reference) */}
                <circle className="film-play-fill" cx="64" cy="64" r="61" fill={`url(#film-fill-${variant})`} />
                <circle className="film-play-ring" cx="64" cy="64" r="62" fill="none" strokeWidth="2.6" />
                <path className="film-play-tri" d="M54 45.5 L85 64 L54 82.5 Z" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </span>
          </button>
          )}
        </div>
      )}
      <style>{`
        .film-play-inner { transition: transform 420ms ${EASE}, filter 420ms ${EASE}; filter: drop-shadow(0 0 3px rgba(224,176,92,0.35)); }
        .film-play-ring { stroke: ${GOLD}; transition: stroke 420ms ${EASE}; }
        .film-play-tri { fill: ${CREAM}; stroke: ${CREAM}; transition: fill 420ms ${EASE}, stroke 420ms ${EASE}; }
        .film-play-fill { opacity: 0; transition: opacity 380ms ${EASE}; }
        @media (hover: hover) {
          .film-play:hover .film-play-inner { transform: scale(1.04); filter: drop-shadow(0 0 8px rgba(224,176,92,0.45)); }
          .film-play:hover .film-play-fill { opacity: 1; }
          .film-play:hover .film-play-ring { stroke: #f5c159; }
          .film-play:hover .film-play-tri { fill: #f9edd1; stroke: #f9edd1; }
        }
        .film-play:focus-visible { outline: none; }
        .film-play:focus-visible .film-play-inner { transform: scale(1.04); filter: drop-shadow(0 0 8px rgba(224,176,92,0.55)); }
        .film-play:focus-visible .film-play-fill { opacity: 1; }
        .film-play:focus-visible .film-play-ring { stroke: #f5c159; }
        .film-play-touch:active .film-play-inner { transform: scale(0.94); filter: drop-shadow(0 0 12px rgba(242,200,119,0.6)); transition-duration: 120ms; }
        .film-play-touch:active .film-play-ring { stroke: #f5c159; }
        .film-play-touch:active .film-play-fill { opacity: 1; transition-duration: 120ms; }
      `}</style>
    </div>
  );
}

/** ring placement measured from the reference against each film's last frame */
export const FILM_RING_WIDE = { x: 0.5, y: 686 / 1080, d: 71 / 1920 }; // ~45px under the subtitle line
export const FILM_RING_TALL = { x: 0.5, y: 1170 / 1920, d: 71 / 1080 }; // same spacing as wide
