/**
 * One phone size for every Alma walkthrough (Onboarding, Search & fix).
 *
 * The phone is drawn at its true 370:768 proportions and the box is exactly
 * the phone (PhoneFrameVideo fill=1), so both sections render identical
 * dimensions. Desktop: 750px tall on the 1920 artboard (~64-68% of the
 * section height), centred on x = 1440 (the right quarter line), leaving
 * generous space around it. Mobile has its own, proportionally smaller size.
 */
import { FRAME } from "./PhoneFrameVideo";

const size = (height: number) => ({ width: (height * FRAME.w) / FRAME.h, height });

export const ALMA_PHONE = {
  desktop: size(750), // 361.33 x 750
  mobile: size(360), // 173.44 x 360
  /** Desktop: horizontal centre of the phone on the 1920 artboard. */
  centerX: 1440,
} as const;

/** Right padding that puts the phone's centre on ALMA_PHONE.centerX. */
export const ALMA_PHONE_PAD_RIGHT = 1920 - ALMA_PHONE.centerX - ALMA_PHONE.desktop.width / 2;
