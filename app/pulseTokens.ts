/**
 * PULSE case study — design tokens (single source of truth).
 *
 * Built on Pulse's existing identity: deep navy ink, one accent purple, a soft
 * lavender family for surfaces and a deep purple-black for dark sections.
 * Used directly by the React sections (app/Pulse*.tsx) and exposed as CSS
 * variables (--pulse-*) for the Figma-exported artboards.
 *
 * COLOUR
 *   ink            #14123c  all headings + body on light backgrounds
 *   inkMuted       #6b6390  metadata / secondary text on light
 *   onDark         #ffffff  headings on dark
 *   bodyOnDark     #e6e6fd  body text on dark
 *   accent         #6220c7  the purple: headline emphasis, active states, links (7.6:1 on white)
 *   accentSoft     #7b5cf6  section-label numbers, small UI accents
 *   accentOnDark   #aa96fc  purple on dark backgrounds (headline emphasis, label numbers)
 *   accentStrong   #3b1e8f  text on lavender pills
 *   lav50          #f7f4fe  tinted section background
 *   lav100         #f3effd  cards, tiles, panels, decorative blobs
 *   lav200         #e6defb  pills, toggle track (off)
 *   lav300         #d4c8f5  dividers, inactive carousel dots
 *   slash          #b9b4cf  the "/" in section labels (light)
 *   slashOnDark    #5d5385  the "/" in section labels (dark)
 *   dark           #0c0425  every dark section
 *
 * TYPE (Inter)                 desktop (1920 artboard)        mobile (375 artboard)
 *   display (editorial lists)  92 / 100 / 800 / -0.037em      24 / 29 / 800 / -1px
 *   h2  section heading        92 / 100 / 800 / -0.037em      28 / 34 / 800 / -1px
 *   h2-compact (07 Dashboard)  66 / 74  / 800 / -0.036em      22 / 28 / 800 / -0.6px
 *   card title                 36 / 44  / 700 / -0.03em       18–24 / 1.2 / 700
 *   body                       28 / 48.4 / 400 / +0.28px      16 / 22–24 / 400
 *   body emphasis              700                            700
 *   card body                  21–22 / 1.4 / 400              13–16 / 1.4 / 400
 *   label (section eyebrow)    28 / 1.5 / 400, uppercase, +1.6px   16 / 20 / 400, uppercase, +1.4px
 *   quote (persona)            70 / 700  — intentional editorial exception
 *
 * RADIUS   card 24 (desktop) / 18 (mobile) · tile 20 / 10 · pill 999 · device frame: DeviceFrame
 * SPACE    8-pt scale: 8 16 24 32 40 48 56 64 … ; mobile sections 64 top / 64 bottom, 24 sides;
 *          desktop section labels at 112 from the section top, 153.68 from the left
 */

export const PULSE = {
  color: {
    ink: "#14123c",
    inkMuted: "#6b6390",
    onDark: "#ffffff",
    bodyOnDark: "#e6e6fd",
    accent: "#6220c7",
    accentSoft: "#7b5cf6",
    accentOnDark: "#aa96fc",
    accentStrong: "#3b1e8f",
    lav50: "#f7f4fe",
    lav100: "#f3effd",
    lav200: "#e6defb",
    lav300: "#d4c8f5",
    slash: "#b9b4cf",
    slashOnDark: "#5d5385",
    dark: "#0c0425",
  },
  font: "'Inter', sans-serif",
  radius: { card: 24, cardMobile: 18, tile: 20, tileMobile: 10, pill: 999 },
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

/** CSS variables for the exported artboards (mounted by PulsePage). */
export const PULSE_CSS_VARS = `:root{${Object.entries(PULSE.color)
  .map(([k, v]) => `--pulse-${k.replace(/[A-Z0-9]+/g, (m) => "-" + m.toLowerCase())}:${v};`)
  .join("")}}`;
