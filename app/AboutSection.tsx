import portrait from "@/imports/about-portrait-sweater.webp";
import { useHomeUpscale } from "./useViewportWidth";

/**
 * Homepage "About me" (replaces the FAQ).
 *  - Mobile: eyebrow with the yellow bar, Yotam's portrait (black sweater) in a soft
 *    rounded frame, then five short bullet facts.
 *  - Desktop: the same pieces side by side: framed portrait on the left, eyebrow and
 *    bullets on the right.
 */

export const ABOUT_POINTS = ["Based in Tel Aviv.", "Married +3.", "Dog lover.", "Coffee enthusiast.", "Cinema fan."];

const YELLOW = "#FFE54D";
const INK = "#161616";
const FONT = "Inter, sans-serif";
const FRAME = "#efedea";

function Eyebrow({ mobile }: { mobile: boolean }) {
  return (
    <div>
      <p style={{ margin: 0, fontFamily: FONT, fontSize: mobile ? 15 : 17, fontWeight: 700, letterSpacing: mobile ? "2.6px" : "3.4px", color: "#6b6b73", textTransform: "uppercase" }}>About me</p>
      <div aria-hidden style={{ width: mobile ? 70 : 84, height: mobile ? 6 : 7, background: YELLOW, marginTop: mobile ? 12 : 14 }} />
    </div>
  );
}

function Portrait({ height, radius }: { height: number | string; radius: number }) {
  // the photo's white backdrop takes the frame's warm grey through multiply
  return (
    <div style={{ height, borderRadius: radius, overflow: "hidden", background: FRAME }}>
      <img src={portrait} alt="Yotam Eliraz" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 6%", mixBlendMode: "multiply" }} />
    </div>
  );
}

function Points({ mobile }: { mobile: boolean }) {
  const size = mobile ? 17 : 24;
  const dot = mobile ? 9 : 11;
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, fontFamily: FONT, color: INK, display: "flex", flexDirection: "column", gap: mobile ? 14 : 22 }}>
      {ABOUT_POINTS.map((t) => (
        <li key={t} style={{ display: "flex", alignItems: "center", gap: mobile ? 16 : 20, fontSize: size, lineHeight: 1.35, letterSpacing: "-0.1px" }}>
          <span aria-hidden style={{ flexShrink: 0, width: dot, height: dot, borderRadius: "50%", background: INK }} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function AboutSection({ variant }: { variant: "desktop" | "mobile" }) {
  const zoom = useHomeUpscale();
  if (variant === "mobile") {
    return (
      <section id="mobile-about" aria-label="About me" style={{ marginTop: 56, padding: "0 16px" }}>
        <div style={{ padding: "0 8px" }}>
          <Eyebrow mobile />
        </div>
        <div style={{ marginTop: 20 }}>
          <Portrait height={240} radius={16} />
        </div>
        <div style={{ marginTop: 26, padding: "0 8px" }}>
          <Points mobile />
        </div>
      </section>
    );
  }
  return (
    <section id="about" aria-label="About me" style={{ marginTop: 120, zoom }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px", display: "grid", gridTemplateColumns: "minmax(0, 620px) 1fr", columnGap: 88, alignItems: "center" }}>
        <Portrait height={440} radius={24} />
        <div>
          <Eyebrow mobile={false} />
          <div style={{ marginTop: 44 }}>
            <Points mobile={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
