/**
 * Alma — "Reduce uncertainty from the onboarding stage".
 *
 * Desktop: editorial text on the left, the onboarding walkthrough phone on
 * the right, over the supplied Alma background artwork (used as-is, cover).
 * The section takes the artwork's own aspect ratio at 1920 (1602×982 → 1177
 * tall), so the image fills it without cropping or stretching.
 *
 * Mobile: text above the phone, over the same artwork anchored to its
 * bottom-right so the soft waves sit behind the phone and the line-art
 * figure stays clear of the copy.
 *
 * Typography is Main problem's: Sura 700 92/95 headline (mobile 29.749/34.707),
 * Poppins body via ALMA_BODY, ink #4f2115, coral accent #cb654a.
 */
import type { CSSProperties } from "react";
import bg from "@/imports/AlmaOnboarding/onboarding-bg.png";
import onboardingStep1 from "@/imports/AlmaOnboarding/step-1.mp4";
import onboardingStep1Webm from "@/imports/AlmaOnboarding/step-1.webm";
import PhoneFrameVideo from "./PhoneFrameVideo";
import { ALMA_PHONE, ALMA_PHONE_PAD_RIGHT } from "./almaPhone";
import { ALMA_BODY } from "./AlmaPill";
import { CASE_STUDY_THEME } from "./caseStudies";

const INK = CASE_STUDY_THEME.alma.ink; // #4f2115
const CORAL = "#cb654a";

const BG_W = 1602;
const BG_H = 982;
export const ALMA_ONBOARDING_DESKTOP_HEIGHT = Math.round((1920 * BG_H) / BG_W); // 1177
/** Fixed mobile height (the mobile artboard sums its sections' heights). */
export const ALMA_ONBOARDING_MOBILE_HEIGHT = 690;
/** Height of the section this replaces on the mobile artboard. */
export const ALMA_ONBOARDING_OLD_MOBILE_HEIGHT = 607.031;

const accent: CSSProperties = { color: CORAL, fontStyle: "italic" };

function Background({ position }: { position: string }) {
  return (
    <img
      alt=""
      src={bg}
      draggable={false}
      className="absolute inset-0 size-full max-w-none pointer-events-none select-none"
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
}

const SHADOW = "drop-shadow(0 34px 44px rgba(79, 33, 21, 0.16)) drop-shadow(0 8px 14px rgba(79, 33, 21, 0.08))";

export function AlmaOnboardingIntroDesktop() {
  return (
    <section
      className="relative shrink-0 w-full overflow-hidden mb-[-1px]"
      style={{ height: ALMA_ONBOARDING_DESKTOP_HEIGHT + 1 }}
      data-name="Onboarding description"
    >
      <Background position="center" />
      <div className="relative size-full flex items-center" style={{ paddingLeft: 210, paddingRight: ALMA_PHONE_PAD_RIGHT }}>
        <div className="flex flex-col items-start" style={{ width: 860, gap: 48, color: INK }}>
          <h2
            className="m-0"
            style={{ fontFamily: "'Sura', serif", fontWeight: 700, fontSize: 92, lineHeight: "95px", letterSpacing: 0 }}
          >
            Reduce uncertainty
            <br />
            from the
            <br />
            <span style={accent}>onboarding</span> stage
          </h2>
          <p
            className="m-0"
            dir="auto"
            style={{ ...ALMA_BODY.desktop, maxWidth: 560 }}
          >
            The onboarding experience was designed to reassure new users, explain the app's value and build trust before
            the first scan.
          </p>
        </div>
        <div className="relative ml-auto shrink-0" style={{ ...ALMA_PHONE.desktop, filter: SHADOW }}>
          <PhoneFrameVideo mp4={onboardingStep1} webm={onboardingStep1Webm} fill={1} />
        </div>
      </div>
    </section>
  );
}

export function AlmaOnboardingIntroMobile() {
  return (
    <section
      className="relative shrink-0 w-full overflow-hidden mb-[-1px]"
      style={{ height: ALMA_ONBOARDING_MOBILE_HEIGHT + 1 }}
      data-name="Section"
    >
      <Background position="78% 100%" />
      <div className="relative size-full flex flex-col items-start" style={{ padding: "53.855px 16.83px 40px", color: INK }}>
        <h2
          className="m-0"
          style={{ fontFamily: "'Sura', serif", fontWeight: 700, fontSize: 29.749, lineHeight: "34.707px", width: 330 }}
        >
          Reduce uncertainty from the <span style={accent}>onboarding</span> stage
        </h2>
        <p
          className="m-0"
          dir="auto"
          style={{ ...ALMA_BODY.mobile, marginTop: 16, width: 330 }}
        >
          The onboarding experience was designed to reassure new users, explain the app's value and build trust before the
          first scan.
        </p>
        <div className="relative self-center" style={{ marginTop: 28, ...ALMA_PHONE.mobile, filter: SHADOW }}>
          <PhoneFrameVideo mp4={onboardingStep1} webm={onboardingStep1Webm} fill={1} />
        </div>
      </div>
    </section>
  );
}
