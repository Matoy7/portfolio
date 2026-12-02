/**
 * Alma — "Search & fix your food".
 *
 * One fixed phone on a white section plays the full journey as a looping
 * product demo (Home → Search → Clarify → Fix → Review → Home); the editorial
 * copy sits on the left (desktop) or above the phone (mobile).
 *
 * Typography follows Main problem: Sura 700 92/95 headline (mobile
 * 29.749/34.707), Poppins body via ALMA_BODY with heavier keywords,
 * ink #4f2115, coral accent #cb654a.
 */
import type { CSSProperties, ReactNode } from "react";
import mp4 from "@/imports/AlmaSearchFix/search-fix.mp4";
import webm from "@/imports/AlmaSearchFix/search-fix.webm";
import PhoneFrameVideo from "./PhoneFrameVideo";
import { ALMA_PHONE, ALMA_PHONE_PAD_RIGHT } from "./almaPhone";
import { ALMA_BODY } from "./AlmaPill";
import { CASE_STUDY_THEME } from "./caseStudies";

const INK = CASE_STUDY_THEME.alma.ink; // #4f2115
const CORAL = "#cb654a";

export const ALMA_SEARCH_FIX_DESKTOP_HEIGHT = 1100;
export const ALMA_SEARCH_FIX_MOBILE_HEIGHT = 678;
/** Height of the section this replaces on the mobile artboard. */
export const ALMA_SEARCH_FIX_OLD_MOBILE_HEIGHT = 863;

const SHADOW = "drop-shadow(0 34px 44px rgba(79, 33, 21, 0.14)) drop-shadow(0 8px 14px rgba(79, 33, 21, 0.07))";

const B = ({ children, w }: { children: ReactNode; w: number }) => <strong style={{ fontWeight: w }}>{children}</strong>;

function Bullets({ desktop }: { desktop: boolean }) {
  const body = desktop ? ALMA_BODY.desktop : ALMA_BODY.mobile;
  const strong = desktop ? 800 : 700;
  const li: CSSProperties = { marginTop: desktop ? 10 : 6 };
  return (
    <ul className="m-0" style={{ ...body, paddingLeft: desktop ? 33 : 22, listStyleType: "disc" }}>
      <li style={{ marginTop: 0 }}>
        Simply <B w={strong}>search</B> any dish.
      </li>
      <li style={li}>
        Answer a few <B w={strong}>guided questions</B>.
      </li>
      <li style={li}>
        Apply some <B w={strong}>modifications</B> (If needed).
      </li>
      <li style={li}>
        Get clear, personalized <B w={strong}>safety guidance</B>.
      </li>
    </ul>
  );
}

export function AlmaSearchFixDesktop() {
  return (
    <section
      className="relative shrink-0 w-full bg-white mb-[-1px]"
      style={{ height: ALMA_SEARCH_FIX_DESKTOP_HEIGHT + 1 }}
      data-name="Search and fix"
    >
      <div className="relative size-full flex items-center" style={{ paddingLeft: 210, paddingRight: ALMA_PHONE_PAD_RIGHT }}>
        <div className="flex flex-col items-start" style={{ width: 860, gap: 48, color: INK }}>
          <h2 className="m-0" style={{ fontFamily: "'Sura', serif", fontWeight: 700, fontSize: 92, lineHeight: "95px" }}>
            <span style={{ color: CORAL }}>Search &amp; fix</span>
            <br />
            your food
          </h2>
          <Bullets desktop />
        </div>
        <div className="relative ml-auto shrink-0" style={{ ...ALMA_PHONE.desktop, filter: SHADOW }}>
          <PhoneFrameVideo mp4={mp4} webm={webm} fill={1} />
        </div>
      </div>
    </section>
  );
}

export function AlmaSearchFixMobile() {
  return (
    <section
      className="relative shrink-0 w-full bg-white mb-[-1px]"
      style={{ height: ALMA_SEARCH_FIX_MOBILE_HEIGHT + 1 }}
      data-name="Section"
    >
      <div className="relative size-full flex flex-col items-start" style={{ padding: "53.855px 16.83px 40px", color: INK }}>
        <h2 className="m-0" style={{ fontFamily: "'Sura', serif", fontWeight: 700, fontSize: 29.749, lineHeight: "34.707px" }}>
          <span style={{ color: CORAL }}>Search &amp; fix</span> your food
        </h2>
        <div style={{ marginTop: 16, width: 330 }}>
          <Bullets desktop={false} />
        </div>
        <div className="relative self-center" style={{ marginTop: 28, ...ALMA_PHONE.mobile, filter: SHADOW }}>
          <PhoneFrameVideo mp4={mp4} webm={webm} fill={1} />
        </div>
      </div>
    </section>
  );
}
