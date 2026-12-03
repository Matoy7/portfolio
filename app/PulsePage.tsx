import Desktop1 from "@/imports/Desktop-1/index";
import MobileComponent from "@/imports/Mobile/index";
import { CaseStudy } from "./CaseStudyLayout";
import { PULSE_CSS_VARS } from "./pulseTokens";
import PulseCurves from "./PulseCurves";

export default function PulsePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <>
    {/* Pulse design tokens as CSS variables (--pulse-*) for the exported artboards */}
    <style>{PULSE_CSS_VARS}</style>
    {/* Homepage curved section transitions at every light ↔ purple boundary */}
    <PulseCurves />
    <CaseStudy
      current="pulse"
      onNavigate={onNavigate}
      desktop={{
        artboard: <Desktop1 />,
        reveal: {
          rootSelectors: ['[data-name="Main content"]', '[data-name="Desktop"] > div'],
          skip: [0],
          offset: 40,
        },
      }}
      mobile={{
        artboard: <MobileComponent />,
        reveal: { rootSelectors: ['[data-name="Mobile"]', ":scope > *"], skip: [0], offset: 32 },
      }}
    />
    </>
  );
}
