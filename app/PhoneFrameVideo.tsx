import { useEffect, useRef } from "react";
import phoneFrame from "@/imports/AlmaOnboarding/phone-frame.svg";

/**
 * A crisp phone frame (VectorCraft SVG, 370×768) with a screen recording
 * playing in its screen, drawn at its true proportions and centred in the
 * parent box with breathing room (fills 92% of the box height).
 *
 * The frame's screen opening is x 15, y 12, 340×744, radius 42. The 346×750
 * recordings carry a 3px sliver of their source bezel at the edges, so the
 * video sits 3px outside the opening on every side and is clipped by it.
 */
export const FRAME = { w: 370, h: 768 };
const SCREEN = { x: 15, y: 12, w: 340, h: 744, r: 42 };
const VIDEO = { w: 346, h: 750, inset: 3 };
const FILL = 0.92;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function PhoneFrameVideo({ mp4, webm, fill = FILL }: { mp4: string; webm?: string; fill?: number }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // iOS Safari needs `muted` on the element for autoplay.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }
    // Only play while on screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div
        className="relative"
        style={{ height: `${fill * 100}%`, aspectRatio: `${FRAME.w} / ${FRAME.h}` }}
      >
        <img alt="" src={phoneFrame} className="absolute inset-0 size-full max-w-none" draggable={false} />
        <div
          className="absolute overflow-hidden"
          style={{
            left: pct(SCREEN.x, FRAME.w),
            top: pct(SCREEN.y, FRAME.h),
            width: pct(SCREEN.w, FRAME.w),
            height: pct(SCREEN.h, FRAME.h),
            borderRadius: `${pct(SCREEN.r, SCREEN.w)} / ${pct(SCREEN.r, SCREEN.h)}`,
            background: "#000",
          }}
        >
          <video
            ref={ref}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            disablePictureInPicture
            style={{
              position: "absolute",
              left: pct(-VIDEO.inset, SCREEN.w),
              top: pct(-VIDEO.inset, SCREEN.h),
              width: pct(VIDEO.w, SCREEN.w),
              height: pct(VIDEO.h, SCREEN.h),
              objectFit: "fill",
              display: "block",
              maxWidth: "none",
            }}
          >
            <source src={mp4} type="video/mp4" />
            {webm && <source src={webm} type="video/webm" />}
          </video>
        </div>
      </div>
    </div>
  );
}
