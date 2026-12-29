import type { ReactNode } from "react";
import screen from "@/imports/PulseDevices/kpi-screen.webp";
import { DrawerArt, DrawerSection, openAt, type DrawerGeometry } from "./PulseDrawer";

/**
 * 08 / Design Concepts · Primary KPI at a Glance — shared drawer.
 * The tablet is the shared premium frame (app/DeviceFrame) with the original
 * Dashboard screenshot inside (geometry measured on a 1398 × 1024 canvas).
 */

export const KPI_DESKTOP_HEIGHT = 1060; // fixed so the desktop thank-you block offset stays exact

const SRC = { w: 1398, h: 1024 };
// bezel outer rect on the source canvas; screen = inset 25 → 1102 × 886 (the screenshot's exact ratio)
const DEVICE = { x: 197, y: 63, w: 1349 - 197, h: 999 - 63 };
const BEZEL = 25;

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
    <DrawerSection name="Primary KPI" screen={screen} alt={ALT} g={KPI_GEOMETRY}>
      {children}
    </DrawerSection>
  );
}

/** Static version (mobile): framed tablet, fitted to `width`. */
export function PulseKpiArt({ width }: { width: number }) {
  const RIM = 8; // aluminium rim just outside the bezel rect (source px)
  const left = DEVICE.x - RIM;
  const right = DEVICE.x + DEVICE.w + RIM;
  const top = DEVICE.y - RIM;
  const bottom = DEVICE.y + DEVICE.h + RIM;
  const s = width / (right - left);
  return (
    <div style={{ position: "relative", width, height: (bottom - top) * s }}>
      <div style={{ position: "absolute", left: -left * s, top: -top * s, width: SRC.w * s, height: SRC.h * s }}>
        <DrawerArt g={KPI_GEOMETRY} s={s} screen={screen} alt={ALT} />
      </div>
    </div>
  );
}
