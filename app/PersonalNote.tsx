import photo from "@/imports/about/about-photo-personal.webp";

/**
 * Homepage "On a personal note" (replaces the FAQ).
 * Yotam's photo in a rounded frame next to a soft card with a short intro and three
 * personal facts — in the portfolio's own language: Inter, #121111 / #161616 ink,
 * 20px radii, the wide-tracked uppercase label, and the site's yellow accent.
 * Desktop: photo and card side by side. Mobile: stacked.
 */

export const NOTE_INTRO = "I'm Yotam, a Product and UI/UX Designer with a background in software engineering and 15 years of experience in tech.";
export const NOTE_POINTS = ["Dog lover", "Coffee enthusiast", "Film buff"];

const INK = "#161616";
const LABEL = "#121111";
const YELLOW = "#FFE54D";
const CARD = "#f7f6f3";
const FONT = "Inter, sans-serif";

function Card({ mobile }: { mobile: boolean }) {
  return (
    <div
      style={{
        background: CARD,
        borderRadius: mobile ? 18 : 20,
        padding: mobile ? "26px 22px 28px" : "52px 52px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontFamily: FONT,
        color: INK,
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <p style={{ margin: 0, fontSize: mobile ? 12 : 15, lineHeight: 1.4, fontWeight: 600, letterSpacing: mobile ? "3px" : "4px", textTransform: "uppercase", color: LABEL }}>
        On a personal note..
      </p>
      <div aria-hidden style={{ width: mobile ? 36 : 44, height: mobile ? 4 : 5, borderRadius: 3, background: YELLOW, marginTop: mobile ? 10 : 14 }} />
      <p style={{ margin: mobile ? "20px 0 0" : "28px 0 0", fontSize: mobile ? 18 : 26, lineHeight: mobile ? 1.5 : 1.45, fontWeight: 500, letterSpacing: mobile ? "-0.2px" : "-0.4px" }}>{NOTE_INTRO}</p>
      <ul style={{ listStyle: "none", margin: mobile ? "20px 0 0" : "30px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: mobile ? 10 : 14 }}>
        {NOTE_POINTS.map((t) => (
          <li key={t} style={{ display: "flex", alignItems: "center", gap: mobile ? 12 : 16, fontSize: mobile ? 17 : 22, lineHeight: 1.4, letterSpacing: "-0.2px" }}>
            <span aria-hidden style={{ flexShrink: 0, width: mobile ? 8 : 10, height: mobile ? 8 : 10, borderRadius: "50%", background: YELLOW, boxShadow: "inset 0 0 0 1px rgba(22,22,22,0.12)" }} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Photo({ mobile }: { mobile: boolean }) {
  return (
    <div style={{ borderRadius: mobile ? 18 : 20, overflow: "hidden", height: mobile ? "auto" : "100%", aspectRatio: mobile ? "4 / 3" : undefined, background: "#e9e7e2" }}>
      <img src={photo} alt="Yotam Eliraz above Český Krumlov" draggable={false} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: mobile ? "50% 40%" : "50% 45%" }} />
    </div>
  );
}

export function PersonalNote({ variant }: { variant: "desktop" | "mobile" }) {
  if (variant === "mobile") {
    return (
      <section id="mobile-personal" aria-label="On a personal note" style={{ marginTop: 56, padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        <Photo mobile />
        <Card mobile />
      </section>
    );
  }
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.12fr) minmax(0, 1fr)", gap: 20, height: 480 }}>
      <Photo mobile={false} />
      <Card mobile={false} />
    </div>
  );
}
