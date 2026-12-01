import type { ReactNode } from "react";
import panel from "@/imports/Desktop-1/kpi-panel.webp";
import { DrawerSection, type DrawerGeometry } from "./PulseDrawer";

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
const CHAR_X = 70;

const S = 1100 / 1536; // closed: same device height as before, right edge at x 1847, vertically centred
const K = 1.4; // open: ×1.4, whole piece (character + screen) centred
const GROUP_W = (DEVICE.x + DEVICE.w - CHAR_X) * S * K;

export const KPI_GEOMETRY: DrawerGeometry = {
  height: KPI_DESKTOP_HEIGHT,
  src: SRC,
  device: DEVICE,
  closed: { s: S, x: 1847 - (DEVICE.x + DEVICE.w) * S, y: (KPI_DESKTOP_HEIGHT - SRC.h * S) / 2 },
  open: { k: K, x: (1920 - GROUP_W) / 2 - CHAR_X * S * K, y: (KPI_DESKTOP_HEIGHT - DEVICE.h * S * K) / 2 - DEVICE.y * S * K },
  handle: { cy: 880, scale: 1, hitPad: 18 },
  nudge: 14,
};

export function PulseKpiDrawer({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Primary KPI" image={panel} alt="Pulse dashboard with the highlighted retention-rate KPI" g={KPI_GEOMETRY}>
      {children}
    </DrawerSection>
  );
}
