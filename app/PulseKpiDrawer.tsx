import type { ReactNode } from "react";
import figure from "@/imports/PulseDevices/kpi-figure.webp";
import screen from "@/imports/PulseDevices/kpi-screen.webp";
import { DrawerArt, DrawerSection, openAt, type DrawerGeometry } from "./PulseDrawer";

/**
 * 08 / Design Concepts · Primary KPI at a Glance — shared drawer.
 * The tablet is the shared premium frame (app/DeviceFrame) with the original
 * Dashboard screenshot inside; the character is her own cut-out layer
 * (kpi-figure.webp, 1398 × 1024 canvas), holding the tablet's left edge.
 */

export const KPI_DESKTOP_HEIGHT = 1060; // fixed so the desktop thank-you block offset stays exact

const SRC = { w: 1398, h: 1024 };
// bezel outer rect on the character canvas; screen = inset 25 → 1102 × 886 (the screenshot's exact ratio)
const DEVICE = { x: 197, y: 63, w: 1349 - 197, h: 999 - 63 };
const BEZEL = 25;
const CHAR_X = 70; // character's left-most pixel

const S = 1100 / 1536; // closed: right edge at x 1847, vertically centred
/** open: the screen alone, 980 tall, centred — same open size as 10 / Revenue */
export const OPEN_DEVICE_H = 980;
const OPEN_W = OPEN_DEVICE_H * (DEVICE.w / DEVICE.h);

export const KPI_GEOMETRY: DrawerGeometry = {
  height: KPI_DESKTOP_HEIGHT,
  src: SRC,
  device: DEVICE,
  bezel: BEZEL,
  closed: { s: S, x: 1847 - (DEVICE.x + DEVICE.w) * S, y: (KPI_DESKTOP_HEIGHT - SRC.h * S) / 2 },
  open: openAt(DEVICE, S, DEVICE.h * S, { left: (1920 - OPEN_W) / 2, top: (KPI_DESKTOP_HEIGHT - OPEN_DEVICE_H) / 2, height: OPEN_DEVICE_H }),
};

const ALT = "Pulse dashboard with the highlighted retention-rate KPI";

export function PulseKpiDrawer({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Primary KPI" figure={figure} screen={screen} alt={ALT} g={KPI_GEOMETRY}>
      {children}
    </DrawerSection>
  );
}

/** Static version (mobile): character + framed tablet, fitted to `width`. */
export function PulseKpiArt({ width }: { width: number }) {
  const right = DEVICE.x + DEVICE.w + 8; // + rim
  const top = 40;
  const bottom = DEVICE.y + DEVICE.h + 8;
  const s = width / (right - CHAR_X);
  return (
    <div style={{ position: "relative", width, height: (bottom - top) * s }}>
      <div style={{ position: "absolute", left: -CHAR_X * s, top: -top * s, width: SRC.w * s, height: SRC.h * s }}>
        <DrawerArt g={KPI_GEOMETRY} s={s} figure={figure} screen={screen} alt={ALT} />
      </div>
    </div>
  );
}
