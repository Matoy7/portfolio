import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HeroStars } from "./HeroStars";
import starMap from "./heroStars.json";
import sunImg from "@/imports/hero-sun.png";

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
const HILLS_COLOR = "#161616"; // = the intro section below (IntroStatement bg-[#161616])

export type FilmFrame = {
  /** the film; leave out for a still-only hero (no Play button, no video) */
  src?: string;
  poster: string;
  w: number;
  h: number;
  /** ring centre and diameter as fractions of the frame (x, y of centre; d of frame width) */
  ring?: { x: number; y: number; d: number };
  /** live, selectable "Yotam Eliraz / Design Engineer" over the (text-free) still */
  title?: boolean;
  /** alpha mask of the mountains/hills silhouette (poster size); painted in the section-below colour */
  hills?: string;
};

/* ── Live hero title ────────────────────────────────────────────────────
 * Jost Bold, spaced so the dot of the "i" in "Eliraz" sits exactly on the bright
 * star of the still (the star is the i's dot, as in the film's last frame).
 * Metrics of Jost 700 per 1em: text width 5.748, left edge of the "i" 4.0,
 * i-dot centre 0.136 right of it and 0.635 above the baseline; baseline sits
 * 0.8475em below the top of a line-height:1 box.
 */
const NAME = "Yotam Eliraz";
const J = { width: 5.748, iLeft: 4.0, dotX: 0.136, dotY: 0.635, baseline: 0.8475, ascent: 1.07 };
const NAME_EM = 140; // font size in poster px
const NAME_CREAM = "#ecebe2"; // sampled from the original lettering
const LINE_GOLD = "#eba50e"; // sampled from the reference
// lines measured on the reference relative to the subtitle's cap height (26px there = 22.4 poster px here)
const LINE = { length: 86, thickness: 3, gapToText: 46 };

/**
 * The "i" of "Eliraz" with a tiny realistic sun as its dot. The glyph stays a real "i"
 * (copy-paste gives "Eliraz"); only its own dot is clipped away. The sun sits where
 * Jost Bold draws the dot (0.136em in, 0.635em above the baseline); its limb is the
 * gold of the subtitle lines.
 */
function SunI() {
  // a miniature photographic-style sun (limb-darkened disc, granulation, soft corona) as the
  // background of the "i" — no extra element inside the text, so the name copies cleanly
  const SIZE = 0.32; // em (the disc is 43% of the image ≈ the size of Jost Bold's i-dot)
  const PAD = 0.12; // em of extra paint room each side (cancelled by margins, so layout is untouched)
  // the living sun at rest: a boiling corona with small flares, shimmering granulation and a slow
  // breathing glow — an animated SVG layer over the sun image (SMIL, so nothing is added to the text)
  const aliveSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 2 2'>
    <defs>
      <radialGradient id='cor'><stop offset='0.5' stop-color='#ffd57a' stop-opacity='1'/><stop offset='0.68' stop-color='#f5b034' stop-opacity='0.6'/><stop offset='1' stop-color='#eba50e' stop-opacity='0'/></radialGradient>
      <radialGradient id='halo'><stop offset='0.45' stop-color='#ffd27a' stop-opacity='0.35'/><stop offset='1' stop-color='#eba50e' stop-opacity='0'/></radialGradient>
      <filter id='boil' x='-30%' y='-30%' width='160%' height='160%'>
        <feTurbulence type='fractalNoise' baseFrequency='2.1' numOctaves='2' seed='4' result='n'>
          <animate attributeName='baseFrequency' values='2.1;2.8;1.8;2.5;2.1' dur='2.6s' repeatCount='indefinite'/>
        </feTurbulence>
        <feDisplacementMap in='SourceGraphic' in2='n' scale='0.36' xChannelSelector='R' yChannelSelector='G'/>
      </filter>
      <filter id='boil2' x='-30%' y='-30%' width='160%' height='160%'>
        <feTurbulence type='fractalNoise' baseFrequency='3.3' numOctaves='2' seed='9' result='n'>
          <animate attributeName='baseFrequency' values='3.3;2.6;3.8;2.9;3.3' dur='3.4s' repeatCount='indefinite'/>
        </feTurbulence>
        <feDisplacementMap in='SourceGraphic' in2='n' scale='0.28' xChannelSelector='G' yChannelSelector='B'/>
      </filter>
      <filter id='gran' x='0' y='0' width='100%' height='100%'>
        <feTurbulence type='fractalNoise' baseFrequency='9' numOctaves='2' seed='2' result='t'>
          <animate attributeName='baseFrequency' values='9;11;8;9' dur='1.9s' repeatCount='indefinite'/>
        </feTurbulence>
        <feColorMatrix in='t' type='matrix' values='0 0 0 0 1  0 0 0 0 0.93  0 0 0 0 0.75  0 0 0 1.6 -0.55' result='spots'/>
        <feComposite in='spots' in2='SourceGraphic' operator='in'/>
      </filter>
    </defs>
    <circle r='0.95' fill='url(#halo)'><animate attributeName='opacity' values='0.55;1;0.65;0.9;0.55' dur='3.1s' repeatCount='indefinite'/></circle>
    <circle r='0.66' fill='url(#cor)' filter='url(#boil)'/>
    <circle r='0.62' fill='url(#cor)' filter='url(#boil2)' opacity='0.85'/>
    <circle r='0.41' fill='#fff' filter='url(#gran)' opacity='0.5'/>
  </svg>`;
  const ALIVE = 0.4; // em, centred on the sun
  // cinematic twinkle: every ~5s the star bursts — the core flashes warm white, the glow swells,
  // and a thin diffraction cross shoots out and retracts (two pseudo-elements, so nothing is added to the text)
  const BEAMS = 0.72; // em: the cross reaches ~2.5 sun-diameters each side at its peak
  const FLASH = 0.44; // em: core flash + glow swell
  const beamSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 2 2'>
    <defs>
      <linearGradient id='h' x1='-1' x2='1' y1='0' y2='0' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='#ffcf6e' stop-opacity='0'/><stop offset='0.3' stop-color='#ffd98a' stop-opacity='0.55'/><stop offset='0.5' stop-color='#fffaf0'/><stop offset='0.7' stop-color='#ffd98a' stop-opacity='0.55'/><stop offset='1' stop-color='#ffcf6e' stop-opacity='0'/></linearGradient>
      <linearGradient id='v' x1='0' x2='0' y1='-1' y2='1' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='#ffcf6e' stop-opacity='0'/><stop offset='0.3' stop-color='#ffd98a' stop-opacity='0.55'/><stop offset='0.5' stop-color='#fffaf0'/><stop offset='0.7' stop-color='#ffd98a' stop-opacity='0.55'/><stop offset='1' stop-color='#ffcf6e' stop-opacity='0'/></linearGradient>
      <filter id='g' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='0.018'/></filter>
    </defs>
    <g filter='url(#g)'>
      <ellipse rx='1' ry='0.045' fill='url(#h)' opacity='0.9'/>
      <ellipse rx='0.045' ry='1' fill='url(#v)' opacity='0.9'/>
    </g>
    <ellipse rx='0.96' ry='0.014' fill='url(#h)'/>
    <ellipse rx='0.014' ry='0.96' fill='url(#v)'/>
  </svg>`;
  const flashSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 2 2'>
    <defs><radialGradient id='c'><stop offset='0' stop-color='#ffffff'/><stop offset='0.22' stop-color='#fff8e6' stop-opacity='0.95'/><stop offset='0.42' stop-color='#ffe2a0' stop-opacity='0.7'/><stop offset='0.7' stop-color='#f5b53a' stop-opacity='0.28'/><stop offset='1' stop-color='#eba50e' stop-opacity='0'/></radialGradient></defs>
    <circle r='1' fill='url(#c)'/>
  </svg>`;
  return (
    <span
      className="sun-i"
      style={{
        position: "relative",
        // inline box spans the font's ascent..descent; the sun is centred on Jost Bold's i-dot
        padding: `0 ${PAD}em`,
        margin: `0 -${PAD}em`,
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(aliveSvg)}"), url(${sunImg})`,
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundSize: `${ALIVE}em ${ALIVE}em, ${SIZE}em ${SIZE}em`,
        backgroundPosition: `${PAD + J.dotX - ALIVE / 2}em ${J.ascent - J.dotY - ALIVE / 2}em, ${PAD + J.dotX - SIZE / 2}em ${J.ascent - J.dotY - SIZE / 2}em`,
        // clip the glyph's own dot: everything above 0.52em over the baseline (the stem stays)
      }}
    >
      <style>{`
        .sun-i::before, .sun-i::after {
          content: "";
          position: absolute;
          pointer-events: none;
          mix-blend-mode: screen;
          opacity: 0;
          animation-duration: 7s;
          animation-iteration-count: infinite;
          animation-delay: 1.2s;
          animation-fill-mode: both;
        }
        /* core flash + glow swell */
        .sun-i::before {
          left: ${PAD + J.dotX - FLASH / 2}em;
          top: ${J.ascent - J.dotY - FLASH / 2}em;
          width: ${FLASH}em;
          height: ${FLASH}em;
          background: url("data:image/svg+xml,${encodeURIComponent(flashSvg)}") center / 100% 100% no-repeat;
          animation-name: sun-flash;
        }
        /* diffraction cross */
        .sun-i::after {
          left: ${PAD + J.dotX - BEAMS / 2}em;
          top: ${J.ascent - J.dotY - BEAMS / 2}em;
          width: ${BEAMS}em;
          height: ${BEAMS}em;
          background: url("data:image/svg+xml,${encodeURIComponent(beamSvg)}") center / 100% 100% no-repeat;
          animation-name: sun-cross;
        }
        /* one slow, soft burst ≈ 2.4s of each 7s cycle (0%–34%) */
        @keyframes sun-flash {
          0%   { opacity: 0;    transform: scale(0.6); animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1); }
          15%  { opacity: 0.8;  transform: scale(1.05); animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1); }
          34%  { opacity: 0;    transform: scale(0.75); }
          100% { opacity: 0;    transform: scale(0.6); }
        }
        @keyframes sun-cross {
          0%   { opacity: 0;    transform: scale(0.2); animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1); }
          15%  { opacity: 0.85; transform: scale(1); animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1); }
          34%  { opacity: 0;    transform: scale(0.3); }
          100% { opacity: 0;    transform: scale(0.2); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sun-i::before, .sun-i::after { animation: none; opacity: 0; }
          .sun-i { background-image: url(${sunImg}) !important; background-size: ${SIZE}em ${SIZE}em !important; background-position: ${PAD + J.dotX - SIZE / 2}em ${J.ascent - J.dotY - SIZE / 2}em !important; }
        }
      `}</style>
      {/* inline-block box (line-height 1): baseline 0.8475em from its top; keep only the stem */}
      <span style={{ display: "inline-block", clipPath: `inset(${J.baseline - 0.52}em -0.1em -0.3em -0.1em)` }}>i</span>
    </span>
  );
}

function HeroTitle({ kind, scale }: { kind: "wide" | "tall"; scale: number }) {
  const map = (starMap as unknown as Record<string, { w: number; h: number; hero: [number, number] }>)[kind];
  const sx = map.hero[0] * map.w;
  const sy = map.hero[1] * map.h;
  const cx = map.w / 2;
  const F = NAME_EM;
  // two conditions: the i-dot lands on the star, and the name stays visually centred
  const ls = (sx - cx - (J.iLeft + J.dotX - J.width / 2) * F) / 2.5;
  const left = sx - (J.iLeft * F + 8 * ls + J.dotX * F);
  const baseline = sy + J.dotY * F;
  const subY = baseline + 62; // centre line of the subtitle row
  const u = (v: number) => v * scale; // poster px -> css px
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <h1
        style={{
          position: "absolute",
          left: u(left),
          top: u(baseline - J.baseline * F),
          margin: 0,
          fontFamily: "'Jost', sans-serif",
          fontWeight: 700,
          fontSize: u(F),
          lineHeight: 1,
          letterSpacing: u(ls),
          whiteSpace: "nowrap",
          color: NAME_CREAM,
          textShadow: `0 ${u(2)}px ${u(18)}px rgba(0,0,0,0.35)`,
          fontKerning: "normal",
          pointerEvents: "auto",
        }}
      >
        {NAME.slice(0, 8)}
        <SunI />
        {NAME.slice(9)}
      </h1>
      <div style={{ position: "absolute", left: 0, right: 0, top: u(subY), transform: "translateY(-50%)", display: "flex", justifyContent: "center", alignItems: "center", gap: u(LINE.gapToText - 13.5) }}>
        <span aria-hidden style={{ width: u(LINE.length), height: Math.max(1.5, u(LINE.thickness)), background: LINE_GOLD, flexShrink: 0 }} />
        <p
          style={{
            margin: 0,
            fontFamily: "'Jost', sans-serif",
            fontWeight: 400,
            fontSize: u(32),
            lineHeight: 1,
            letterSpacing: u(13.5),
            paddingLeft: u(13.5), // balances the trailing letter-space so the row stays centred
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            color: "#e4e1d8",
            pointerEvents: "auto",
          }}
        >
          Design Engineer
        </p>
        <span aria-hidden style={{ width: u(LINE.length), height: Math.max(1.5, u(LINE.thickness)), background: LINE_GOLD, flexShrink: 0 }} />
      </div>
    </div>
  );
}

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
          <img src={film.poster} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block" }} />
          {film.hills && (
            // the horizon silhouette in exactly the dark section's colour, so the hills run straight into it
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: HILLS_COLOR,
                WebkitMaskImage: `url(${film.hills})`,
                maskImage: `url(${film.hills})`,
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                pointerEvents: "none",
              }}
            />
          )}
          {/* twinkling star + cursor-lit stars over the still (hidden while the film plays) */}
          <div style={{ position: "absolute", inset: 0, opacity: playing ? 0 : 1, transition: `opacity 600ms ${EASE}`, pointerEvents: "none" }}>
            <HeroStars kind={film.w > film.h ? "wide" : "tall"} width={size.w} height={size.h} active={!playing} pointerArea={boxRef} sparkle={sparkle} />
          </div>
          {film.title && <HeroTitle kind={film.w > film.h ? "wide" : "tall"} scale={size.w / film.w} />}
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
