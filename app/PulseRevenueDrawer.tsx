import type { ReactNode } from "react";
import figure from "@/imports/PulseDevices/revenue-figure.webp";
import screen from "@/imports/PulseDevices/revenue-screen.webp";
import { DrawerSection, openAt, type DrawerGeometry } from "./PulseDrawer";
import { OPEN_DEVICE_H } from "./PulseKpiDrawer";

/**
 * 10 / Revenue — the same shared drawer as 08 / Primary KPI.
 *
 * The tablet is the shared premium frame (app/DeviceFrame) with the original
 * Revenue screenshot inside; the character (revenue-figure.webp, 1152 × 1299
 * canvas) sits on its top edge. Closed: they move as one piece. Open: the
 * character fades away and the screen is shown alone.
 */

const SRC = { w: 1152, h: 1299 };
// bezel outer rect on the character canvas; screen = inset 30 → 958 × 771 (the screenshot's ratio)
const DEVICE = { x: 93, y: 422, w: 1111 - 93, h: 1253 - 422 };
const BEZEL = 30;
const CONTENT = { x: 93, y: 265, w: 1111 - 93, h: 1253 - 265 }; // character's head → device bottom

// ───────── desktop (1920 artboard) ─────────
export const REVENUE_DESKTOP_HEIGHT = 1060; // same as Primary KPI; fixed so the desktop thank-you block offset stays exact
const S = 0.84; // closed device ≈ the closed Primary KPI device
const DEVICE_RIGHT = 1847; // same right edge as the closed Primary KPI device
const OPEN_W = OPEN_DEVICE_H * (DEVICE.w / DEVICE.h);

export const REVENUE_GEOMETRY: DrawerGeometry = {
  height: REVENUE_DESKTOP_HEIGHT,
  src: SRC,
  device: DEVICE,
  bezel: BEZEL,
  closed: { s: S, x: DEVICE_RIGHT - (DEVICE.x + DEVICE.w) * S, y: (REVENUE_DESKTOP_HEIGHT - CONTENT.h * S) / 2 - CONTENT.y * S },
  // open: the screen alone, same size as the open Primary KPI screen, centred
  open: openAt(DEVICE, S, DEVICE.h * S, { left: (1920 - OPEN_W) / 2, top: (REVENUE_DESKTOP_HEIGHT - OPEN_DEVICE_H) / 2, height: OPEN_DEVICE_H }),
};

export function PulseRevenueDrawer({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Revenue" figure={figure} screen={screen} alt="Pulse Revenue screen with a character sitting on the tablet" g={REVENUE_GEOMETRY}>
      {/* the original text block was laid out for a 953-tall section — keep it vertically centred */}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(REVENUE_DESKTOP_HEIGHT - 953) / 2}px)` }}>{children}</div>
    </DrawerSection>
  );
}

// ───────── mobile (375 artboard) ─────────
// closed: smaller, right-aligned under the text; open: full column width, pulled up over the text.
export const REVENUE_MOBILE_HEIGHT = 553;
const MS = 0.245;

export const REVENUE_MOBILE_GEOMETRY: DrawerGeometry = {
  height: REVENUE_MOBILE_HEIGHT,
  src: SRC,
  device: DEVICE,
  bezel: BEZEL,
  closed: { s: MS, x: 351 - (DEVICE.x + DEVICE.w) * MS, y: 255 - CONTENT.y * MS },
  // open: the screen alone, full 343px column, over the text
  open: openAt(DEVICE, MS, DEVICE.h * MS, { left: 16, top: 56, height: 343 * (DEVICE.h / DEVICE.w) }),
};

export function PulseRevenueDrawerMobile({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Revenue" figure={figure} screen={screen} alt="Pulse Revenue screen with a character sitting on the tablet" g={REVENUE_MOBILE_GEOMETRY} lightboxWhenOpen>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "64px 24px 0" }}>{children}</div>
    </DrawerSection>
  );
}
