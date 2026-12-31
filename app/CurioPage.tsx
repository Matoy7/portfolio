import MainContent from "@/imports/MainContent/index";
import CurioDesign from "@/imports/CurioMobile/index";
import { CaseStudy, useIsCompact } from "./CaseStudyLayout";
import { CurioMotion } from "./CurioMotion";

export default function CurioPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const compact = useIsCompact();
  return (
    <>
      <CaseStudy
        current="curio"
        onNavigate={onNavigate}
        desktop={{
          artboard: <MainContent />,
          reveal: { rootSelectors: ['[data-name="Main content"]'], skip: [0], offset: 40 },
        }}
        mobile={{
          artboard: <CurioDesign />,
          // same section reveal as Pulse's mobile artboard
          reveal: { rootSelectors: ['[data-name="App"]'], skip: [0], offset: 32 },
        }}
      />
      {/* element-level entrances (text, illustrations, decorations, trails) */}
      <CurioMotion key={compact ? "m" : "d"} compact={compact} />
    </>
  );
}
