import photo from "@/imports/about/about-photo-personal.webp";

/**
 * Homepage "On a personal note" (replaces the FAQ).
 * Yotam's photo in a rounded frame next to a soft card with a short intro and three
 * personal facts — in the portfolio's own language: Inter, black / dark-grey ink only,
 * 20px radii and the wide-tracked uppercase labels (no colour accents).
 * Desktop: photo and card side by side. Mobile: stacked.
 */

export const NOTE_INTRO = "I'm Yotam, a Product and UI/UX Designer with a background in software engineering and 15 years of experience in tech.";
export const NOTE_POINTS = ["Tel Aviv based", "Dog lover", "Coffee enthusiast", "Film buff"];

const INK = "#161616";
const LABEL = "#4a4a4f"; // understated dark grey for the headings
const CARD = "#faf8f5"; // warm off-white
const FONT = "Inter, sans-serif";

const LABEL_STYLE = (mobile: boolean) =>
  ({ margin: 0, fontSize: mobile ? 12 : 15, lineHeight: 1.4, fontWeight: 600, letterSpacing: mobile ? "3px" : "4px", textTransform: "uppercase", color: LABEL }) as const;

function Card({ mobile }: { mobile: boolean }) {
  return (
    <div
      style={{
        background: CARD,
        borderRadius: mobile ? 18 : 20,
        padding: mobile ? "26px 22px 28px" : "52px 56px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontFamily: FONT,
        color: INK,
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <p style={LABEL_STYLE(mobile)}>On a personal note</p>
      <p style={{ margin: mobile ? "16px 0 0" : "22px 0 0", fontSize: mobile ? 18 : 26, lineHeight: mobile ? 1.5 : 1.45, fontWeight: 400, letterSpacing: mobile ? "-0.2px" : "-0.4px" }}>{NOTE_INTRO}</p>
      <p style={{ ...LABEL_STYLE(mobile), marginTop: mobile ? 26 : 36 }}>I'm also:</p>
      <ul style={{ listStyle: "none", margin: mobile ? "14px 0 0" : "18px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: mobile ? 14 : 18 }}>
        {NOTE_POINTS.map((t) => (
          <li key={t} style={{ display: "flex", alignItems: "center", gap: mobile ? 12 : 16, fontSize: mobile ? 17 : 22, lineHeight: 1.4, letterSpacing: "-0.2px" }}>
            <span aria-hidden style={{ flexShrink: 0, width: mobile ? 7 : 8, height: mobile ? 7 : 8, borderRadius: "50%", background: INK }} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Photo({ mobile }: { mobile: boolean }) {
  return (
    <div style={{ borderRadius: mobile ? 18 : 20, overflow: "hidden", height: mobile ? "auto" : "100%", aspectRatio: mobile ? "3 / 2" : undefined, background: "#e9e7e2" }}>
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
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.12fr) minmax(0, 1fr)", gap: 20, minHeight: 500, alignItems: "stretch" }}>
      <Photo mobile={false} />
      <Card mobile={false} />
    </div>
  );
}
