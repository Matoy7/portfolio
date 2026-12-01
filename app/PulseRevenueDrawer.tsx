import type { ReactNode } from "react";
import panel from "@/imports/Desktop-1/revenue-panel.webp";
import { DrawerSection, type DrawerGeometry } from "./PulseDrawer";

/**
 * 10 / Revenue — the same shared drawer as 08 / Primary KPI.
 *
 * Illustration (1152 × 1299): the original character sitting on the tablet,
 * with the complete Revenue screen in the device (the original render was
 * cropped on the right; the right bezel is the mirrored left bezel).
 * Character + device = one piece, so she always moves with the screen.
 */

const SRC = { w: 1152, h: 1299 };
const DEVICE = { x: 92, y: 423, w: 1112 - 92, h: 1252 - 423 };
const CONTENT = { x: 92, y: 265, w: 1112 - 92, h: 1252 - 265 }; // character's head → device bottom
const HANDLE_CY = 1080; // on the left bezel, below the camera

// pull-out growth: Primary KPI uses ×1.4; this piece is taller (she sits on top), so ×1.32 keeps it inside the section
const K = 1.32;

// ───────── desktop (1920 artboard) ─────────
export const REVENUE_DESKTOP_HEIGHT = 1160; // fixed so the desktop thank-you block offset stays exact
const S = 0.84; // closed device ≈ the closed Primary KPI device
const DEVICE_RIGHT = 1847; // same right edge as the closed Primary KPI device
const SK = S * K;

export const REVENUE_GEOMETRY: DrawerGeometry = {
  height: REVENUE_DESKTOP_HEIGHT,
  src: SRC,
  device: DEVICE,
  closed: { s: S, x: DEVICE_RIGHT - (DEVICE.x + DEVICE.w) * S, y: (REVENUE_DESKTOP_HEIGHT - CONTENT.h * S) / 2 - CONTENT.y * S },
  // open: whole piece (head → device bottom) centred inside the section
  open: { k: K, x: (1920 - CONTENT.w * SK) / 2 - CONTENT.x * SK, y: (REVENUE_DESKTOP_HEIGHT - CONTENT.h * SK) / 2 - CONTENT.y * SK },
  handle: { cy: HANDLE_CY, scale: 1, hitPad: 18 },
  nudge: 14,
};

export function PulseRevenueDrawer({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Revenue" image={panel} alt="Pulse Revenue screen with a character sitting on the tablet" g={REVENUE_GEOMETRY}>
      {/* the original text block was laid out for a 953-tall section — keep it vertically centred */}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(REVENUE_DESKTOP_HEIGHT - 953) / 2}px)` }}>{children}</div>
    </DrawerSection>
  );
}

// ───────── mobile (375 artboard) ─────────
// closed: smaller, right-aligned under the text; open: full column width, pulled up over the text.
export const REVENUE_MOBILE_HEIGHT = 553;
const MS = 0.245;
const MK = 343 / (DEVICE.w * MS); // open device = full 343px column
const MSK = MS * MK;

export const REVENUE_MOBILE_GEOMETRY: DrawerGeometry = {
  height: REVENUE_MOBILE_HEIGHT,
  src: SRC,
  device: DEVICE,
  closed: { s: MS, x: 351 - (DEVICE.x + DEVICE.w) * MS, y: 255 - CONTENT.y * MS },
  open: { k: MK, x: 16 - DEVICE.x * MSK, y: 40 - CONTENT.y * MSK },
  handle: { cy: HANDLE_CY, scale: 0.42, hitPad: 14 },
  nudge: 6,
};

export function PulseRevenueDrawerMobile({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Revenue" image={panel} alt="Pulse Revenue screen with a character sitting on the tablet" g={REVENUE_MOBILE_GEOMETRY}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "64px 24px 0" }}>{children}</div>
    </DrawerSection>
  );
}
