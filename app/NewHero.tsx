import { useEffect, useState } from "react";
import { FilmPlayer, type FilmFrame } from "./FilmPlayer";
import { useTextScramble } from "./useTextScramble";
import { useViewportWidth } from "./useViewportWidth";
import HighlightMark from "./HighlightMark";
import { HeroScrollIndicator } from "./HeroScrollIndicator";
import heroPhoto from "@/imports/Frame_19__3_.png";

interface Props {
  /** desktop film hero: plays this video full-screen behind the nav instead of the portrait + headline */
  video?: FilmFrame;
  onNavigateAbout: () => void;
  onScrollContact: () => void;
  onScrollWork: () => void;
}

const DESIGN_WIDTH = 1512;
const DESIGN_HEIGHT = 908;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function NewHero({ video, onNavigateAbout, onScrollContact, onScrollWork }: Props) {
  // Scales with the usable viewport width (scrollbar excluded, and re-measured
  // when the scrollbar appears — innerWidth would clip the right edge).
  const scale = useViewportWidth() / DESIGN_WIDTH;
  const [mounted, setMounted] = useState(false);
  const [floatY, setFloatY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Text scramble animation for name
  const scrambledName = useTextScramble({
    targetText: "Yotam Eliraz",
    scrambleDuration: 2800,
    updateInterval: 50,
    pauseDuration: 5000,
    enabled: !reducedMotion,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Entrance animation — triggers once on mount, one frame after first paint
  // so the initial (pre-animation) styles are guaranteed to have rendered.
  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  // Subtle scroll-tied float on the portrait — vertical only, capped at 15px,
  // no parallax exaggeration. Disabled when reduced motion is requested.
  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setFloatY(-Math.min(15, window.scrollY * 0.05));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <div
      className={`${video ? "hero-film bg-[#0b0b0b]" : "bg-white"} relative w-full`}
      style={{ overflow: "hidden", height: video ? "100vh" : `${scale * DESIGN_HEIGHT}px` }}
    >
      {video && (
        <>
          {/* the starry still with the name (+ twinkling / cursor-lit stars); no film */}
          <FilmPlayer film={video} variant="desktop" />
          {/* the nav sits on the film: white type */}
          <style>{`
            .hero-film .hero-nav, .hero-film .hero-nav * { color: #ffffff !important; }
            .hero-film .hero-nav .bg-\\[\\#161616\\] { background-color: #ffffff !important; }
            .hero-film [data-film-overlay] { pointer-events: none; }
            .hero-film [data-film-overlay] .hero-nav { pointer-events: auto; }
          `}</style>
        </>
      )}
      <div
        className="absolute top-0 left-0"
        // over the film only the nav takes clicks, so the Play ring below stays clickable
        {...(video ? { "data-film-overlay": "" } : {})}
        style={{ width: DESIGN_WIDTH, height: DESIGN_HEIGHT, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {!video && (<>
        {/* Hero portrait — dissolves smoothly into the white background via a
            mask applied directly to the image itself (no separate overlay
            box, so there is no hard edge/seam anywhere in the transition).
            The mask uses a 17-stop smoothstep curve (zero slope at both
            ends, so there's no visible band or cutoff): fully opaque only
            for the top 48% (ending around the upper chest, showing much
            less of the shirt), then eases out gradually and gently across
            the remaining 52% of the image until it reaches full
            transparency exactly at the bottom edge. */}
        <div
          className="absolute"
          style={{
            left: "236px",
            top: "84px",
            width: "1112px",
            height: "804px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "scale(1)" : "scale(0.96)",
            transformOrigin: "center",
            transition: reducedMotion ? "none" : `opacity 800ms ${EASE} 120ms, transform 800ms ${EASE} 120ms`,
          }}
        >
          {/* Inner layer carries the scroll-tied float — updated every frame,
              so it must never share a CSS transition with the entrance
              scale above (that would make it lag behind the scroll). */}
          <div
            className="w-full h-full"
            style={{ transform: `translateY(${floatY}px)`, willChange: "transform" }}
          >
          <img
            alt=""
            src={heroPhoto}
            className="absolute inset-0 pointer-events-none"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "bottom",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 48%, rgba(0,0,0,0.9888) 51.25%, rgba(0,0,0,0.957) 54.5%, rgba(0,0,0,0.9077) 57.75%, rgba(0,0,0,0.8438) 61%, rgba(0,0,0,0.7681) 64.25%, rgba(0,0,0,0.6836) 67.5%, rgba(0,0,0,0.5933) 70.75%, rgba(0,0,0,0.5) 74%, rgba(0,0,0,0.4067) 77.25%, rgba(0,0,0,0.3164) 80.5%, rgba(0,0,0,0.2319) 83.75%, rgba(0,0,0,0.1562) 87%, rgba(0,0,0,0.0923) 90.25%, rgba(0,0,0,0.043) 93.5%, rgba(0,0,0,0.0112) 96.75%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 48%, rgba(0,0,0,0.9888) 51.25%, rgba(0,0,0,0.957) 54.5%, rgba(0,0,0,0.9077) 57.75%, rgba(0,0,0,0.8438) 61%, rgba(0,0,0,0.7681) 64.25%, rgba(0,0,0,0.6836) 67.5%, rgba(0,0,0,0.5933) 70.75%, rgba(0,0,0,0.5) 74%, rgba(0,0,0,0.4067) 77.25%, rgba(0,0,0,0.3164) 80.5%, rgba(0,0,0,0.2319) 83.75%, rgba(0,0,0,0.1562) 87%, rgba(0,0,0,0.0923) 90.25%, rgba(0,0,0,0.043) 93.5%, rgba(0,0,0,0.0112) 96.75%, rgba(0,0,0,0) 100%)",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />
          </div>
        </div>

        </>)}

        {/* Nav bar — fixed 80px height, content vertically centered via flex
            rather than relying on line-height, so typography is untouched */}
        <div
          className="hero-nav absolute left-0 top-0 flex items-center justify-between whitespace-nowrap not-italic text-[#161616]"
          style={{
            height: "80px",
            width: "1512px",
            paddingLeft: "40px",
            paddingRight: "40px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0px)" : "translateY(-16px)",
            transition: reducedMotion ? "none" : `opacity 600ms ${EASE}, transform 600ms ${EASE}`,
          }}
        >
          <p
            className="relative shrink-0 text-[#161616]"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "24px", lineHeight: "1.2", margin: 0 }}
          >
            {scrambledName}
          </p>

          <div
            className="flex items-center gap-9"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "18px" }}
          >
            <span
              onClick={onScrollWork}
              className="relative shrink-0 text-[#161616] cursor-pointer group"
            >
              Work
              <span className="absolute left-1/2 -translate-x-1/2 bottom-[-3px] h-[2px] bg-[#161616] w-[92%] scale-x-0 group-hover:scale-x-100 transition-transform duration-[220ms] ease-in-out origin-left" />
            </span>
            <span
              onClick={onNavigateAbout}
              className="relative shrink-0 text-[#161616] cursor-pointer group"
            >
              About
              <span className="absolute left-1/2 -translate-x-1/2 bottom-[-3px] h-[2px] bg-[#161616] w-[92%] scale-x-0 group-hover:scale-x-100 transition-transform duration-[220ms] ease-in-out origin-left" />
            </span>
            <a
              href="https://raw.githubusercontent.com/Matoy7/portfolio/main/app/Yotam%20Eliraz%20-%20Design%20Engineer.pdf"
              target="_blank"
              className="relative shrink-0 text-[#161616] cursor-pointer group"
            >
              CV
              <span className="absolute left-1/2 -translate-x-1/2 bottom-[-3px] h-[2px] bg-[#161616] w-[92%] scale-x-0 group-hover:scale-x-100 transition-transform duration-[220ms] ease-in-out origin-left" />
            </a>
            <span
              onClick={onScrollContact}
              className="relative shrink-0 text-[#161616] cursor-pointer group"
            >
              Contact
              <span className="absolute left-1/2 -translate-x-1/2 bottom-[-3px] h-[2px] bg-[#161616] w-[92%] scale-x-0 group-hover:scale-x-100 transition-transform duration-[220ms] ease-in-out origin-left" />
            </span>
          </div>
        </div>

        {!video && (<>
        {/* Headline */}
        <p
          className="absolute not-italic text-[#161616] whitespace-pre-wrap"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
            fontSize: "56px",
            lineHeight: "60px",
            letterSpacing: "-2px",
            left: "104px",
            top: "164px",
            width: "507px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0px)" : "translateY(24px)",
            transition: reducedMotion ? "none" : `opacity 750ms ${EASE} 80ms, transform 750ms ${EASE} 80ms`,
          }}
        >
          <HighlightMark delay={500}>Design</HighlightMark>
          {"\n"}
          <HighlightMark delay={680}>Engineer</HighlightMark>
          {"\nwith a\ndevelopment\nbackground"}
        </p>

        {/* Scroll indicator — vertical editorial label, thin line, double chevron with a soft pulse */}
        <div
          aria-hidden
          className="absolute flex flex-col items-center"
          style={{
            right: "84px",
            top: "204px",
            color: "#161616",
            opacity: mounted ? 1 : 0,
            transition: reducedMotion ? "none" : `opacity 900ms ${EASE} 900ms`,
          }}
        >
          <span
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              fontSize: "14px",
              letterSpacing: "3.2px",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Scroll to explore
          </span>
          <span style={{ width: "1.5px", height: "94px", background: "#161616", marginTop: "22px" }} />
          <svg
            width="32"
            height="26"
            viewBox="0 0 32 26"
            fill="none"
            className={reducedMotion ? undefined : "hero-scroll-chevrons"}
            style={{ marginTop: "12px" }}
          >
            <path d="M3 3l13 9 13-9" stroke="#161616" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 13l13 9 13-9" stroke="#161616" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <style>{`
            @keyframes heroScrollPulse {
              0%, 100% { transform: translateY(0); opacity: 1; }
              50% { transform: translateY(6px); opacity: 0.35; }
            }
            .hero-scroll-chevrons { animation: heroScrollPulse 2.2s ease-in-out infinite; }
          `}</style>
        </div>
        </>)}
      </div>
      {video && <HeroScrollIndicator variant="desktop" />}
    </div>
  );
}
