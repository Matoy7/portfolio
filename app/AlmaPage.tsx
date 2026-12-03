import CaseStudyDesktop from "@/imports/CaseStudyDesktop-1/index";
import MobileAlmaPage from "./MobileAlmaPage";
import { CaseStudy } from "./CaseStudyLayout";

export default function AlmaPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <CaseStudy
      current="alma"
      onNavigate={onNavigate}
      desktop={{
        artboard: <CaseStudyDesktop />,
        // skip: Hero, Main problem (as before) and Process Flow, whose pills and arrows reveal themselves one by one
        reveal: { rootSelectors: ['[data-name="Main content"]'], skip: [0, 1, 3], offset: 40 },
      }}
      mobile={{ artboard: <MobileAlmaPage /> }}
    />
  );
}
