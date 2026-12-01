import type { ReactNode } from "react";
import panel from "@/imports/Desktop-1/kpi-panel.webp";
import device from "@/imports/Desktop-1/kpi-device.webp";
import { DrawerSection, openAt, type DrawerGeometry } from "./PulseDrawer";

/**
 * 08 / Design Concepts · Primary KPI at a Glance (desktop) — shared drawer.
 * Illustration: the original character + tablet, cut out of the original render,
 * with the Dashboard screen in the device (tablet narrowed 138px through plain
 * bezel so the screen keeps its own aspect ratio; her arm and knee keep their
 * original pixels where they cross the screen).
 */

export const KPI_DESKTOP_HEIGHT = 1060; // fixed so the desktop thank-you block offset stays exact

// source 1398 × 1024; device bezel x 196–1352, y 57–1002; character's left-most pixel x 70
const SRC = { w: 1398, h: 1024 };
const DEVICE = { x: 196, y: 57, w: 1352 - 196, h: 1002 - 57 };

const S = 1100 / 1536; // closed: right edge at x 1847, vertically centred
/** open: the screen alone, 980 tall, centred — same open size as 10 / Revenue */
export const OPEN_DEVICE_H = 980;
const OPEN_W = OPEN_DEVICE_H * (DEVICE.w / DEVICE.h);

export const KPI_GEOMETRY: DrawerGeometry = {
  height: KPI_DESKTOP_HEIGHT,
  src: SRC,
  device: DEVICE,
  closed: { s: S, x: 1847 - (DEVICE.x + DEVICE.w) * S, y: (KPI_DESKTOP_HEIGHT - SRC.h * S) / 2 },
  open: openAt(DEVICE, S, DEVICE.h * S, { left: (1920 - OPEN_W) / 2, top: (KPI_DESKTOP_HEIGHT - OPEN_DEVICE_H) / 2, height: OPEN_DEVICE_H }),
};

export function PulseKpiDrawer({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Primary KPI" image={panel} deviceImage={device} alt="Pulse dashboard with the highlighted retention-rate KPI" g={KPI_GEOMETRY}>
      {children}
    </DrawerSection>
  );
}
