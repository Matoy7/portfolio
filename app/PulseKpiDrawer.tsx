import type { ReactNode } from "react";
import panel from "@/imports/Desktop-1/kpi-panel.webp";
import { DrawerSection, type DrawerGeometry } from "./PulseDrawer";

/**
 * 08 / Design Concepts · Primary KPI at a Glance (desktop) — shared drawer.
 * Illustration: character + Retentions screen, cut out of the original render.
 */

export const KPI_DESKTOP_HEIGHT = 1060; // fixed so the desktop thank-you block offset stays exact

// source 1536 × 1024; device bezel x 196–1490, y 57–1002; character's left-most pixel x 70
const SRC = { w: 1536, h: 1024 };
const DEVICE = { x: 196, y: 57, w: 1490 - 196, h: 1002 - 57 };
const CHAR_X = 70;

const S = 1100 / SRC.w; // closed: 1100 wide, at x 780, vertically centred
const K = 1.4; // open: ×1.4, whole piece (character + screen) centred
const GROUP_W = (DEVICE.x + DEVICE.w - CHAR_X) * S * K;

export const KPI_GEOMETRY: DrawerGeometry = {
  height: KPI_DESKTOP_HEIGHT,
  src: SRC,
  device: DEVICE,
  closed: { s: S, x: 780, y: (KPI_DESKTOP_HEIGHT - SRC.h * S) / 2 },
  open: { k: K, x: (1920 - GROUP_W) / 2 - CHAR_X * S * K, y: (KPI_DESKTOP_HEIGHT - DEVICE.h * S * K) / 2 - DEVICE.y * S * K },
  handle: { cy: 880, scale: 1, hitPad: 18 },
  nudge: 14,
};

export function PulseKpiDrawer({ children }: { children: ReactNode }) {
  return (
    <DrawerSection name="Primary KPI" image={panel} alt="Pulse Retentions screen with the highlighted Day 30 retention KPI" g={KPI_GEOMETRY}>
      {children}
    </DrawerSection>
  );
}
