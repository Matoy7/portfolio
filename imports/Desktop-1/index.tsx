import { PulseLabel, PULSE_SECTION } from "@/app/PulseLabel";
import { EnlargeableImage } from "@/app/Enlargeable";
import { PopularScreensDevice } from "@/app/PulsePopularScreens";
import svgPaths from "./svg-c32dezqy18";
import imgHero from "./cda0dcc5318739a22109aab6981c133a358108c2.png";
import imgImage11 from "./46283dad642eb849156ac0852dab9650b70789b3.png";
import imgFrame37 from "./1aa2f24fef6f548ea9a27bf4d3e2503f891be76e.png";
import imgImage29 from "./1392e3b6bbf2b86154095ed29de9a429a1671ac0.png";
import imgFrame38 from "./39974e31f0985b1168b7e7b3a77effe18a16e200.png";
import imgFrame23 from "./3a557dc3ecfab91ea2518aca4cd304bfd267324b.png";
import imgFrame39 from "./0cdf4e90a762e29c664d6f8eae9808ec45f8eca5.png";
import imgImage281 from "./d3e77ac7d41159963c1dcb883249163c071d748f.png";
import imgFrame49 from "./362c93b00f2285705f315b8a57cc4d242b42b940.png";
import imgImage30 from "./e36a1b9952b7bcd1e980428ed3348c0e08451764.png";
import { PulseMyRoleDesktop } from "@/app/PulseMyRole";
import { PulseDashboardDesktop } from "@/app/PulseDashboard";
import { PulseKpiDrawer } from "@/app/PulseKpiDrawer";
import { PulseRevenueDrawer } from "@/app/PulseRevenueDrawer";
import { PulseCompetitorsDesktop } from "@/app/PulseCompetitors";
import { PulseKeyInsightsDesktop } from "@/app/PulseKeyInsights";
import { PulseInterviewsDesktop } from "@/app/PulseInterviews";

function Hero() {
  return (
    <div className="content-stretch flex flex-col h-[1099px] items-start pb-[97px] pl-[452px] pr-[1173px] pt-[118px] relative shrink-0 w-[1920px]" data-name="hero">
      {/* tap / click to enlarge (original 3840 × 2198 file) */}
      <EnlargeableImage src={imgHero} aspect={3840 / 2198} label="Pulse dashboard on a tablet" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgHero} />
      </EnlargeableImage>
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-semibold leading-[25.803px] left-[1212px] not-italic text-[#2f2661] text-[22px] top-[1032px] tracking-[-0.172px] whitespace-nowrap" dir="auto">
        UX/UI Case Study • Dashboard App • Yotam Eliraz
      </p>
    </div>
  );
}

function MainContent() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[1088px] items-end relative shrink-0 w-[1920px]" data-name="Main content">
      <Hero />
    </div>
  );
}

function Text() {
  return (
    <div className="h-[36.563px] relative shrink-0 w-[30.673px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[35.987px] left-0 not-italic text-[#aa96fc] text-[27.75px] top-[0.85px] tracking-[0.4798px] whitespace-nowrap">01</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[36.563px] relative shrink-0 w-[8.897px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[35.987px] left-0 not-italic text-[var(--pulse-slash-on-dark)] text-[27.75px] top-[0.85px] tracking-[0.4798px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[36.563px] relative shrink-0 w-[69.376px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[35.987px] left-0 not-italic text-[var(--pulse-body-on-dark)] text-[28px] top-[0.85px] tracking-[1.6px] uppercase whitespace-nowrap">About</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.073px] items-center relative size-full">
        <Text />
        <Text1 />
        <Text2 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[92px] text-white tracking-[-3.4326px] whitespace-nowrap">
          <span className="leading-[100px]">
            Turning game data into
            <br aria-hidden />
          </span>
          <span className="leading-[100px] text-[#aa96fc]">actionable decisions</span>
        </p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <Text3 />
    </div>
  );
}

function Heading1Margin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 1 (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[59.056px] relative size-full">
        <Heading />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[1199px]" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#e6e6fd] text-[28px] tracking-[0.2768px] w-[1179px]" dir="auto">
        <span className="leading-[48.444px]">{`Pulse was designed to help game `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">product managers</span>
        <span className="leading-[48.444px]">{` understand `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">player behavior</span>
        <span className="leading-[48.444px]">{`, `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">retention</span>
        <span className="leading-[48.444px]">{`, `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">engagement</span>
        <span className="leading-[48.444px]">{`, and `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">revenue</span>
        <span className="leading-[48.444px]">{` in one place, transforming complex data into clear insights that support faster and more confident decisions.`}</span>
      </p>
    </div>
  );
}

function ParagraphMargin() {
  return (
    <div className="relative shrink-0" data-name="Paragraph (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[59.056px] relative size-full">
        <Paragraph />
      </div>
    </div>
  );
}

function CreateWireframesForApp() {
  return (
    <div className="bg-[#0c0425] h-[900px] relative shrink-0 w-full" data-name="Create wireframes for app">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[153.68px] py-[136px] relative size-full">
          <Container />
          <Heading1Margin />
          <ParagraphMargin />
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[41.642px] relative shrink-0 w-[32.145px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[41.621px] left-0 not-italic text-[#aa96fc] text-[27.747px] top-[0.97px] tracking-[0.5549px] whitespace-nowrap">03</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[41.642px] relative shrink-0 w-[10.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.621px] left-0 not-italic text-[var(--pulse-slash-on-dark)] text-[27.747px] top-[0.97px] tracking-[0.5549px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[41.642px] relative shrink-0 w-[111.927px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.621px] left-0 not-italic text-[var(--pulse-body-on-dark)] text-[28px] top-[0.97px] tracking-[1.6px] uppercase whitespace-nowrap">Problem</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12.806px] items-center relative size-full">
        <Text4 />
        <Text5 />
        <Text6 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-white text-[92px] tracking-[-3.4326px] w-[1555.2px] whitespace-pre-wrap">
          <span className="leading-[100px]">
            {`Product managers shouldn't  `}
            <br aria-hidden />
            {`have to `}
          </span>
          <span className="leading-[100px] text-[#aa96fc]">jump between tools</span>
        </p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Heading1 />
    </div>
  );
}

function ContainerMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[68.301px] relative size-full">
        <Container3 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[112.113px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[0] left-[0.32px] not-italic text-[#e6e6fd] text-[28px] top-[-2.85px] tracking-[0.2768px] w-[1179px]">
        <span className="leading-[48.4px]">{`Key data lives in `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.4px]">different platforms</span>
        <span className="leading-[48.4px]">{`, making it `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.4px]">hard to see the full picture</span>
        <span className="leading-[48.4px]">, identify issues fast, and make confident decisions.</span>
      </p>
    </div>
  );
}

function ParagraphMargin1() {
  return (
    <div className="relative shrink-0 w-[1179px]" data-name="Paragraph (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[68.301px] relative size-full">
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#0c0425] h-[900px] max-w-[1920.0001220703125px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] px-[153.677px] py-[136.602px] relative size-full">
          <Container2 />
          <ContainerMargin />
          <ParagraphMargin1 />
        </div>
      </div>
    </div>
  );
}

function ContainerMargin1() {
  return <div className="h-[54.004px] relative shrink-0 w-[66.466px]" data-name="Container (margin)" />;
}

function Container5() {
  return <div className="absolute bg-[#e2e2e2] h-[4.154px] left-[150px] top-[792.56px] w-[66.466px]" data-name="Container" />;
}

function Paragraph2() {
  return (
    <div className="content-stretch flex flex-col h-[270.018px] items-start relative shrink-0" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold italic leading-[0] not-italic relative shrink-0 text-[0px] text-white tracking-[-1.8694px] w-[903.52px]" dir="auto">
        <span className="font-['Inter',sans-serif] font-bold leading-[74px] text-[70px]">{`I can see the numbers. `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[74px] text-[#aa96fc] text-[70px]">Understanding what they mean</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[74px] text-[#7b5cf6] text-[70px]">{` `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[74px] text-[#e2e2e2] text-[70px]">is the hard part.</span>
      </p>
    </div>
  );
}

function ParagraphMargin2() {
  return (
    <div className="absolute left-[150px] top-[425.56px]" data-name="Paragraph (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[66.466px] relative size-full">
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-bold leading-[46.734px] not-italic relative shrink-0 text-[30px] text-white tracking-[0.3116px] whitespace-nowrap">Daniel Cohen</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute left-[150px] top-[816.05px] w-[889.52px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container7 />
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[43.203px] not-italic relative shrink-0 text-[#e2e2e2] text-[24px] tracking-[0.27px] w-[903.52px]">34 • Product Manager at Nova Arena Studios</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[1108px] items-start justify-center left-0 pl-[149.548px] pr-[132.932px] py-[132.932px] top-[-28.56px] w-[1172px]" data-name="Container">
      <ContainerMargin1 />
      {/* section label — same position as every other section (112 from the top) */}
      <div className="absolute left-[153.68px] top-[140.56px]">
        <PulseLabel number={PULSE_SECTION.persona} text="Persona" desktop dark />
      </div>
      <Container5 />
      <p className="[word-break:break-word] absolute font-['Georgia',sans-serif] font-bold leading-[590.179px] left-[149.55px] not-italic text-[591.962px] text-[rgba(123,92,246,0.25)] top-[141.53px] tracking-[-11.8036px] whitespace-nowrap">“</p>
      <ParagraphMargin2 />
      <Container6 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#9b5e5e] content-stretch flex flex-col gap-[10px] h-[1079px] items-start overflow-clip relative shrink-0 w-full">
      <div className="h-[1079px] relative shrink-0 w-[1918px]" data-name="image 11">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage11} />
      </div>
      <Container4 />
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[36.024px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[41.71px] left-0 not-italic text-[#aa96fc] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">07</p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[10.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.71px] left-0 not-italic text-[var(--pulse-slash-on-dark)] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[110.788px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.71px] left-0 not-italic text-[var(--pulse-body-on-dark)] text-[27.807px] top-[0.97px] tracking-[1.6px] uppercase whitespace-nowrap">Solution</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12.834px] items-center relative size-full">
        <Text7 />
        <Text8 />
        <Text9 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-[1552.873px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-white text-[92px] tracking-[-3.4326px] w-[1555.2px] whitespace-pre-wrap">
          <span className="leading-[100px]">
            {`Pulse brings all your game data `}
            <br aria-hidden />
          </span>
          <span className="leading-[100px] text-[#aa96fc]">into one place</span>
        </p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
    </div>
  );
}

function ContainerMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[68.447px] relative size-full">
        <Container10 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[168.891px] max-w-[1109.333251953125px] relative shrink-0 w-[1109.333px]" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[0] left-0 not-italic text-[var(--pulse-body-on-dark)] text-[28px] top-[-2.92px] tracking-[0.2768px] w-[1109.333px]">
        <span className="leading-[48.444px]">{`A `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">unified dashboard</span>
        <span className="leading-[48.444px]">{` that combines `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">retention</span>
        <span className="leading-[48.444px]">{`, `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">revenue</span>
        <span className="leading-[48.444px]">{`, `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">player behavior</span>
        <span className="leading-[48.444px]">{`, and `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">feature adoption</span>
        <span className="leading-[48.444px]">{` so you can spot issues faster and make confident product decisions.`}</span>
      </p>
    </div>
  );
}

function ParagraphMargin3() {
  return (
    <div className="relative shrink-0" data-name="Paragraph (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[68.447px] relative size-full">
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#0c0425] h-[900px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[154.007px] py-[136.895px] relative size-full">
          <Container9 />
          <ContainerMargin2 />
          <ParagraphMargin3 />
        </div>
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[35.327px] relative shrink-0 w-[31.127px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[35.327px] left-0 not-italic text-[#aa96fc] text-[26.77px] top-[0.82px] tracking-[0.471px] whitespace-nowrap">04</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[35.327px] relative shrink-0 w-[8.873px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[35.327px] left-0 not-italic text-[#3a3a5c] text-[26.77px] top-[0.82px] tracking-[0.471px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[35.327px] relative shrink-0 w-[178.715px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[40.159px] left-0 not-italic text-[#e6e6fd] text-[26.773px] top-[0.82px] tracking-[0.5355px] whitespace-nowrap">Design Process</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[10.87px] h-[57.067px] items-center pb-[21.74px] relative shrink-0 w-[240.455px]" data-name="Container">
      <Text10 />
      <Text11 />
      <Text12 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center px-[154.01px] relative size-full">
          <Container11 />
          <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[0px] text-white tracking-[-3.3697px] whitespace-nowrap">
            <span className="leading-[137.9px] text-[110px] tracking-[-3.8305px]">Wire</span>
            <span className="leading-[137.9px] text-[#aa96fc] text-[110px] tracking-[-3.8305px]">frames</span>
          </p>
          <div className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#e6e6fd] text-[26.773px] tracking-[0.2677px] whitespace-nowrap">
            <p className="leading-[45.514px] mb-0">Exploring layouts, information hierarchy and user flows</p>
            <p className="leading-[45.514px]">to build a clear and intuitive analytics experience.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return <div className="bg-[#d0d0d0] h-[7.734px] relative rounded-[3.407px] shrink-0 w-[6.002px]" data-name="Container" />;
}

function Container16() {
  return <div className="bg-[#d0d0d0] h-[7.734px] relative rounded-[3.407px] shrink-0 w-[6.002px]" data-name="Container" />;
}

function Container17() {
  return <div className="bg-[#d0d0d0] h-[7.734px] relative rounded-[3.407px] shrink-0 w-[6.002px]" data-name="Container" />;
}

function Container18() {
  return <div className="bg-[#d0d0d0] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[62.025px]" data-name="Container" />;
}

function ContainerMargin3() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pl-[8.417px] relative size-full">
        <Container18 />
      </div>
    </div>
  );
}

function Container19() {
  return <div className="flex-[113_0_0] h-0 min-w-px relative" data-name="Container" />;
}

function Container20() {
  return <div className="bg-[#d0d0d0] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[38.015px]" data-name="Container" />;
}

function Container21() {
  return <div className="bg-[#d0d0d0] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[20.008px]" data-name="Container" />;
}

function Container14() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.611px] items-center pb-[8.666px] pt-[7.014px] px-[11.222px] relative size-full">
          <Container15 />
          <Container16 />
          <Container17 />
          <ContainerMargin3 />
          <Container19 />
          <Container20 />
          <Container21 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return <div className="bg-[#8a8a8a] h-[15.468px] relative rounded-[4.542px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container27() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[24.01px]" data-name="Container" />;
}

function Container28() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[20.008px]" data-name="Container" />;
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-start relative size-full">
        <Container27 />
        <Container28 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-center relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <Container26 />
    </div>
  );
}

function ContainerMargin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.417px] relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Container30() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container31() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[32.013px]" data-name="Container" />;
}

function Container29() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container30 />
          <Container31 />
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return <div className="bg-[#6a6a6a] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container34() {
  return <div className="bg-[#6a6a6a] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container32() {
  return (
    <div className="bg-[#f0f0f0] relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container33 />
          <Container34 />
        </div>
      </div>
    </div>
  );
}

function Container36() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container37() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container35() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container36 />
          <Container37 />
        </div>
      </div>
    </div>
  );
}

function Container39() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container40() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[30.012px]" data-name="Container" />;
}

function Container38() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container39 />
          <Container40 />
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container43() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container41() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container42 />
          <Container43 />
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container46() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[38.015px]" data-name="Container" />;
}

function Container44() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container45 />
          <Container46 />
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container49() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[26.01px]" data-name="Container" />;
}

function Container47() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container48 />
          <Container49 />
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container52() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container50() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container51 />
          <Container52 />
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container55() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[30.012px]" data-name="Container" />;
}

function Container53() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container54 />
          <Container55 />
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return <div className="flex-[44_0_0] min-h-px relative w-full" data-name="Container" />;
}

function Container58() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container59() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[30.012px]" data-name="Container" />;
}

function Container57() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center relative size-full">
        <Container58 />
        <Container59 />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[70.028px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-r-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.611px] items-start pl-[8.417px] pr-[10.069px] py-[11.222px] relative size-full">
        <ContainerMargin4 />
        <Container29 />
        <Container32 />
        <Container35 />
        <Container38 />
        <Container41 />
        <Container44 />
        <Container47 />
        <Container50 />
        <Container53 />
        <Container56 />
        <Container57 />
      </div>
    </div>
  );
}

function Container63() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[4.542px] shrink-0 w-[86.035px]" data-name="Container" />;
}

function Container64() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[112.045px]" data-name="Container" />;
}

function ContainerMargin5() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.208px] relative size-full">
        <Container64 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container63 />
        <ContainerMargin5 />
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="bg-[#e2e2e2] h-[12.89px] relative rounded-[6.813px] shrink-0 w-[44.018px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container67() {
  return (
    <div className="bg-[#e2e2e2] h-[12.89px] relative rounded-[6.813px] shrink-0 w-[30.012px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.611px] items-start relative size-full">
        <Container66 />
        <Container67 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container62 />
        <Container65 />
      </div>
    </div>
  );
}

function Container70() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container71() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin6() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container71 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.585px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5854 15.9076">
        <g clipPath="url(#clip0_10_3869)" id="Icon">
          <path d={svgPaths.p1b3e7b00} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27508" />
        </g>
        <defs>
          <clipPath id="clip0_10_3869">
            <rect fill="white" height="15.9076" width="42.5854" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="bg-white relative rounded-[9.085px] shrink-0 w-[59.615px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container70 />
        <ContainerMargin6 />
        <IconMargin />
      </div>
    </div>
  );
}

function Container73() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container74() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin7() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container74 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.608px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.6082 15.9076">
        <g clipPath="url(#clip0_10_3906)" id="Icon">
          <path d={svgPaths.p22486d80} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27542" />
        </g>
        <defs>
          <clipPath id="clip0_10_3906">
            <rect fill="white" height="15.9076" width="42.6082" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin1() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="bg-white relative rounded-[9.085px] shrink-0 w-[59.615px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container73 />
        <ContainerMargin7 />
        <IconMargin1 />
      </div>
    </div>
  );
}

function Container76() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container77() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin8() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container77 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.585px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5854 15.9076">
        <g clipPath="url(#clip0_10_3728)" id="Icon">
          <path d={svgPaths.p2e456a00} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27508" />
        </g>
        <defs>
          <clipPath id="clip0_10_3728">
            <rect fill="white" height="15.9076" width="42.5854" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin2() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="bg-white relative rounded-[9.085px] shrink-0 w-[59.615px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container76 />
        <ContainerMargin8 />
        <IconMargin2 />
      </div>
    </div>
  );
}

function Container79() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container80() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin9() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container80 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.608px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.6082 15.9076">
        <g clipPath="url(#clip0_10_3875)" id="Icon">
          <path d={svgPaths.p22593100} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27542" />
        </g>
        <defs>
          <clipPath id="clip0_10_3875">
            <rect fill="white" height="15.9076" width="42.6082" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin3() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="bg-white relative rounded-[9.085px] shrink-0 w-[59.615px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container79 />
        <ContainerMargin9 />
        <IconMargin3 />
      </div>
    </div>
  );
}

function Container82() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container83() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin10() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container83 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.585px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5854 15.9076">
        <g clipPath="url(#clip0_10_3917)" id="Icon">
          <path d={svgPaths.p293cd00} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27508" />
        </g>
        <defs>
          <clipPath id="clip0_10_3917">
            <rect fill="white" height="15.9076" width="42.5854" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin4() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="bg-white relative rounded-[9.085px] shrink-0 w-[59.615px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container82 />
        <ContainerMargin10 />
        <IconMargin4 />
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.014px] items-start relative size-full">
        <Container69 />
        <Container72 />
        <Container75 />
        <Container78 />
        <Container81 />
      </div>
    </div>
  );
}

function Container86() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[68.027px]" data-name="Container" />;
}

function ContainerMargin11() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[11.222px] relative size-full">
        <Container86 />
      </div>
    </div>
  );
}

function Container89() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container90() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container88() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container89 />
        <Container90 />
      </div>
    </div>
  );
}

function Container92() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container93() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container91() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container92 />
        <Container93 />
      </div>
    </div>
  );
}

function Container95() {
  return <div className="bg-[#8a8a8a] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container96() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container94() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container95 />
        <Container96 />
      </div>
    </div>
  );
}

function Container98() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container99() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container97() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container98 />
        <Container99 />
      </div>
    </div>
  );
}

function Container101() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container102() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container100() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container101 />
        <Container102 />
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="flex-[33_0_0] min-h-px relative w-[94.038px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.611px] items-end relative size-full">
        <Container88 />
        <Container91 />
        <Container94 />
        <Container97 />
        <Container100 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="bg-white flex-[57_0_0] h-full min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <ContainerMargin11 />
        <Container87 />
      </div>
    </div>
  );
}

function Container104() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[74.03px]" data-name="Container" />;
}

function ContainerMargin12() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.417px] relative size-full">
        <Container104 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[89.44px] relative shrink-0 w-[174.161px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 174.161 89.44">
        <g clipPath="url(#clip0_10_3819)" id="Icon">
          <path d={svgPaths.p1ea15080} id="Vector" stroke="var(--stroke-0, #8A8A8A)" strokeWidth="2.84833" />
          <path d={svgPaths.p2ea1ea00} fill="var(--fill-0, #8A8A8A)" id="Vector_2" />
          <path d={svgPaths.p33a2be00} fill="var(--fill-0, #8A8A8A)" id="Vector_3" />
          <path d={svgPaths.p3700e0c0} fill="var(--fill-0, #8A8A8A)" id="Vector_4" />
          <path d={svgPaths.p29364500} fill="var(--fill-0, #8A8A8A)" id="Vector_5" />
          <path d={svgPaths.p2e69be00} fill="var(--fill-0, #8A8A8A)" id="Vector_6" />
          <path d={svgPaths.pd51cc00} fill="var(--fill-0, #8A8A8A)" id="Vector_7" />
          <path d={svgPaths.p38b18d00} fill="var(--fill-0, #8A8A8A)" id="Vector_8" />
          <path d={svgPaths.p371bd400} fill="var(--fill-0, #8A8A8A)" id="Vector_9" />
          <path d={svgPaths.p315c9300} fill="var(--fill-0, #8A8A8A)" id="Vector_10" />
          <path d={svgPaths.p3b46c680} fill="var(--fill-0, #8A8A8A)" id="Vector_11" />
        </g>
        <defs>
          <clipPath id="clip0_10_3819">
            <rect fill="white" height="89.44" width="174.161" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container108() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container109() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container110() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container111() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container112() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container107() {
  return (
    <div className="h-[5.763px] relative shrink-0 w-[174.07px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pt-[2.806px] relative size-full">
        <Container108 />
        <Container109 />
        <Container110 />
        <Container111 />
        <Container112 />
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="h-[90.231px] relative shrink-0 w-[186.428px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[14.028px] relative size-full">
        <Icon5 />
        <Container107 />
      </div>
    </div>
  );
}

function Container114() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container115() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container116() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container117() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container113() {
  return (
    <div className="absolute h-[90.231px] left-[-0.51px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <Container114 />
        <Container115 />
        <Container116 />
        <Container117 />
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="flex-[35_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container106 />
        <Container113 />
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="bg-white flex-[103_0_0] h-full min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <ContainerMargin12 />
        <Container105 />
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="flex-[49_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.014px] items-start relative size-full">
        <Container85 />
        <Container103 />
      </div>
    </div>
  );
}

function Container120() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[60.024px]" data-name="Container" />;
}

function Container124() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container125() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container123() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container124 />
        <Container125 />
      </div>
    </div>
  );
}

function Container127() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[100.04px]" data-name="Container" />;
}

function Container126() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container127 />
    </div>
  );
}

function ContainerMargin13() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container126 />
      </div>
    </div>
  );
}

function Container122() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container123 />
        <ContainerMargin13 />
      </div>
    </div>
  );
}

function Container130() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container131() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container129() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container130 />
        <Container131 />
      </div>
    </div>
  );
}

function Container133() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[82.033px]" data-name="Container" />;
}

function Container132() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container133 />
    </div>
  );
}

function ContainerMargin14() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container132 />
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container129 />
        <ContainerMargin14 />
      </div>
    </div>
  );
}

function Container136() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container137() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container135() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container136 />
        <Container137 />
      </div>
    </div>
  );
}

function Container139() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[66.027px]" data-name="Container" />;
}

function Container138() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container139 />
    </div>
  );
}

function ContainerMargin15() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container138 />
      </div>
    </div>
  );
}

function Container134() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container135 />
        <ContainerMargin15 />
      </div>
    </div>
  );
}

function Container142() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container143() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container141() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container142 />
        <Container143 />
      </div>
    </div>
  );
}

function Container145() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[48.019px]" data-name="Container" />;
}

function Container144() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container145 />
    </div>
  );
}

function ContainerMargin16() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container144 />
      </div>
    </div>
  );
}

function Container140() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container141 />
        <ContainerMargin16 />
      </div>
    </div>
  );
}

function Container148() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container149() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container147() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container148 />
        <Container149 />
      </div>
    </div>
  );
}

function Container151() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[26.01px]" data-name="Container" />;
}

function Container150() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container151 />
    </div>
  );
}

function ContainerMargin17() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container150 />
      </div>
    </div>
  );
}

function Container146() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container147 />
        <ContainerMargin17 />
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="h-[89.473px] relative shrink-0 w-[128.052px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.611px] items-start pt-[8.417px] relative size-full">
        <Container122 />
        <Container128 />
        <Container134 />
        <Container140 />
        <Container146 />
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="bg-white flex-[74_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <Container120 />
        <Container121 />
      </div>
    </div>
  );
}

function Container153() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[64.026px]" data-name="Container" />;
}

function Container155() {
  return <div className="bg-[#aaa] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container156() {
  return <div className="bg-[#aaa] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container157() {
  return <div className="bg-[#aaa] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container158() {
  return <div className="bg-[#aaa] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container154() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container155 />
      <Container156 />
      <Container157 />
      <Container158 />
    </div>
  );
}

function ContainerMargin18() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Container154 />
      </div>
    </div>
  );
}

function Container160() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container161() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container162() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container163() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container159() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container160 />
      <Container161 />
      <Container162 />
      <Container163 />
    </div>
  );
}

function ContainerMargin19() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.208px] relative size-full">
        <Container159 />
      </div>
    </div>
  );
}

function Container165() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container166() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container167() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container168() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container164() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container165 />
      <Container166 />
      <Container167 />
      <Container168 />
    </div>
  );
}

function ContainerMargin20() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.806px] relative size-full">
        <Container164 />
      </div>
    </div>
  );
}

function Container170() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container171() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container172() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container173() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container169() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container170 />
      <Container171 />
      <Container172 />
      <Container173 />
    </div>
  );
}

function ContainerMargin21() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.806px] relative size-full">
        <Container169 />
      </div>
    </div>
  );
}

function Container175() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container176() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container177() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container178() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container174() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container175 />
      <Container176 />
      <Container177 />
      <Container178 />
    </div>
  );
}

function ContainerMargin22() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.806px] relative size-full">
        <Container174 />
      </div>
    </div>
  );
}

function Container180() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container181() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container182() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container183() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container179() {
  return (
    <div className="h-[13.118px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-start pb-[4.208px] pt-[2.806px] relative size-full">
        <Container180 />
        <Container181 />
        <Container182 />
        <Container183 />
      </div>
    </div>
  );
}

function Container184() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[38.015px]" data-name="Container" />;
}

function ContainerMargin23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.611px] relative size-full">
        <Container184 />
      </div>
    </div>
  );
}

function Container152() {
  return (
    <div className="bg-white flex-[86_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <Container153 />
        <ContainerMargin18 />
        <ContainerMargin19 />
        <ContainerMargin20 />
        <ContainerMargin21 />
        <ContainerMargin22 />
        <Container179 />
        <ContainerMargin23 />
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.014px] items-start relative size-full">
        <Container119 />
        <Container152 />
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="flex-[175_0_0] h-full min-w-px relative" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.819px] items-start p-[14.028px] relative size-full">
          <Container61 />
          <Container68 />
          <Container84 />
          <Container118 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="flex-[138_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Container23 />
        <Container60 />
      </div>
    </div>
  );
}

function PulseWireframe() {
  return (
    <div className="absolute flex h-[400.307px] items-center justify-center left-[-5.04px] top-[-9.33px] w-[430.074px]">
      <div className="flex-none rotate-[-2.58deg] skew-x-[-1.03deg]">
        <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[381.548px] items-start overflow-clip relative rounded-[8.417px] shadow-[0px_18.169px_90.846px_0px_rgba(0,0,0,0.35)] w-[420.169px]" data-name="PulseWireframe">
          <Container14 />
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function App1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[381.641px] items-start left-[105.98px] top-[51.57px] w-[420px]" data-name="App">
      <PulseWireframe />
    </div>
  );
}

function Container186() {
  return <div className="bg-[#d0d0d0] h-[7.734px] relative rounded-[3.407px] shrink-0 w-[6.002px]" data-name="Container" />;
}

function Container187() {
  return <div className="bg-[#d0d0d0] h-[7.734px] relative rounded-[3.407px] shrink-0 w-[6.002px]" data-name="Container" />;
}

function Container188() {
  return <div className="bg-[#d0d0d0] h-[7.734px] relative rounded-[3.407px] shrink-0 w-[6.002px]" data-name="Container" />;
}

function Container189() {
  return <div className="bg-[#d0d0d0] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[62.025px]" data-name="Container" />;
}

function ContainerMargin24() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pl-[8.417px] relative size-full">
        <Container189 />
      </div>
    </div>
  );
}

function Container190() {
  return <div className="flex-[113_0_0] h-0 min-w-px relative" data-name="Container" />;
}

function Container191() {
  return <div className="bg-[#d0d0d0] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[38.015px]" data-name="Container" />;
}

function Container192() {
  return <div className="bg-[#d0d0d0] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[20.008px]" data-name="Container" />;
}

function Container185() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.611px] items-center pb-[8.666px] pt-[7.014px] px-[11.222px] relative size-full">
          <Container186 />
          <Container187 />
          <Container188 />
          <ContainerMargin24 />
          <Container190 />
          <Container191 />
          <Container192 />
        </div>
      </div>
    </div>
  );
}

function Container196() {
  return <div className="bg-[#8a8a8a] h-[15.468px] relative rounded-[4.542px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container198() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[24.01px]" data-name="Container" />;
}

function Container199() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[20.008px]" data-name="Container" />;
}

function Container197() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-start relative size-full">
        <Container198 />
        <Container199 />
      </div>
    </div>
  );
}

function Container195() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-center relative shrink-0 w-full" data-name="Container">
      <Container196 />
      <Container197 />
    </div>
  );
}

function ContainerMargin25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.417px] relative size-full">
        <Container195 />
      </div>
    </div>
  );
}

function Container201() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container202() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[32.013px]" data-name="Container" />;
}

function Container200() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container201 />
          <Container202 />
        </div>
      </div>
    </div>
  );
}

function Container204() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container205() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container203() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container204 />
          <Container205 />
        </div>
      </div>
    </div>
  );
}

function Container207() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container208() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container206() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container207 />
          <Container208 />
        </div>
      </div>
    </div>
  );
}

function Container210() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container211() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[30.012px]" data-name="Container" />;
}

function Container209() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container210 />
          <Container211 />
        </div>
      </div>
    </div>
  );
}

function Container213() {
  return <div className="bg-[#6a6a6a] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container214() {
  return <div className="bg-[#6a6a6a] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container212() {
  return (
    <div className="bg-[#f0f0f0] relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container213 />
          <Container214 />
        </div>
      </div>
    </div>
  );
}

function Container216() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container217() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[38.015px]" data-name="Container" />;
}

function Container215() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container216 />
          <Container217 />
        </div>
      </div>
    </div>
  );
}

function Container219() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container220() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[26.01px]" data-name="Container" />;
}

function Container218() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container219 />
          <Container220 />
        </div>
      </div>
    </div>
  );
}

function Container222() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container223() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container221() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container222 />
          <Container223 />
        </div>
      </div>
    </div>
  );
}

function Container225() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container226() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[30.012px]" data-name="Container" />;
}

function Container224() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center px-[4.208px] py-[2.806px] relative size-full">
          <Container225 />
          <Container226 />
        </div>
      </div>
    </div>
  );
}

function Container227() {
  return <div className="flex-[44_0_0] min-h-px relative w-full" data-name="Container" />;
}

function Container229() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[4.002px]" data-name="Container" />;
}

function Container230() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[30.012px]" data-name="Container" />;
}

function Container228() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-center relative size-full">
        <Container229 />
        <Container230 />
      </div>
    </div>
  );
}

function Container194() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[70.028px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-r-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.611px] items-start pl-[8.417px] pr-[10.069px] py-[11.222px] relative size-full">
        <ContainerMargin25 />
        <Container200 />
        <Container203 />
        <Container206 />
        <Container209 />
        <Container212 />
        <Container215 />
        <Container218 />
        <Container221 />
        <Container224 />
        <Container227 />
        <Container228 />
      </div>
    </div>
  );
}

function Container234() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[4.542px] shrink-0 w-[86.035px]" data-name="Container" />;
}

function Container235() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[112.045px]" data-name="Container" />;
}

function ContainerMargin26() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.208px] relative size-full">
        <Container235 />
      </div>
    </div>
  );
}

function Container233() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container234 />
        <ContainerMargin26 />
      </div>
    </div>
  );
}

function Container237() {
  return (
    <div className="bg-[#e2e2e2] h-[12.89px] relative rounded-[6.813px] shrink-0 w-[44.018px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container238() {
  return (
    <div className="bg-[#e2e2e2] h-[12.89px] relative rounded-[6.813px] shrink-0 w-[30.012px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container236() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.611px] items-start relative size-full">
        <Container237 />
        <Container238 />
      </div>
    </div>
  );
}

function Container232() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container233 />
        <Container236 />
      </div>
    </div>
  );
}

function Container241() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container242() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin27() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container242 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.585px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5854 15.9076">
        <g clipPath="url(#clip0_10_3894)" id="Icon">
          <path d={svgPaths.p39832600} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27508" />
        </g>
        <defs>
          <clipPath id="clip0_10_3894">
            <rect fill="white" height="15.9076" width="42.5854" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin5() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Container240() {
  return (
    <div className="bg-white flex-[30_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container241 />
        <ContainerMargin27 />
        <IconMargin5 />
      </div>
    </div>
  );
}

function Container244() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container245() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin28() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container245 />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.608px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.6082 15.9076">
        <g clipPath="url(#clip0_10_3900)" id="Icon">
          <path d={svgPaths.p1b152fa0} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27542" />
        </g>
        <defs>
          <clipPath id="clip0_10_3900">
            <rect fill="white" height="15.9076" width="42.6082" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin6() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Container243() {
  return (
    <div className="bg-white flex-[30_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container244 />
        <ContainerMargin28 />
        <IconMargin6 />
      </div>
    </div>
  );
}

function Container247() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container248() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin29() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container248 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.585px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5854 15.9076">
        <g clipPath="url(#clip0_10_3891)" id="Icon">
          <path d={svgPaths.p12d1640} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27508" />
        </g>
        <defs>
          <clipPath id="clip0_10_3891">
            <rect fill="white" height="15.9076" width="42.5854" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin7() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon8 />
      </div>
    </div>
  );
}

function Container246() {
  return (
    <div className="bg-white flex-[30_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container247 />
        <ContainerMargin29 />
        <IconMargin7 />
      </div>
    </div>
  );
}

function Container250() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container251() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin30() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container251 />
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.608px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.6082 15.9076">
        <g clipPath="url(#clip0_10_3854)" id="Icon">
          <path d={svgPaths.p35f63020} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27542" />
        </g>
        <defs>
          <clipPath id="clip0_10_3854">
            <rect fill="white" height="15.9076" width="42.6082" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin8() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Container249() {
  return (
    <div className="bg-white flex-[30_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container250 />
        <ContainerMargin30 />
        <IconMargin8 />
      </div>
    </div>
  );
}

function Container253() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[28.011px]" data-name="Container" />;
}

function Container254() {
  return <div className="bg-[#555] h-[7.734px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function ContainerMargin31() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.611px] relative size-full">
        <Container254 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="h-[15.908px] relative shrink-0 w-[42.585px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5854 15.9076">
        <g clipPath="url(#clip0_10_3866)" id="Icon">
          <path d={svgPaths.p3e621200} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.27508" />
        </g>
        <defs>
          <clipPath id="clip0_10_3866">
            <rect fill="white" height="15.9076" width="42.5854" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin9() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Container252() {
  return (
    <div className="bg-white flex-[30_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[10.069px] py-[8.666px] relative size-full">
        <Container253 />
        <ContainerMargin31 />
        <IconMargin9 />
      </div>
    </div>
  );
}

function Container239() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.014px] items-start relative size-full">
        <Container240 />
        <Container243 />
        <Container246 />
        <Container249 />
        <Container252 />
      </div>
    </div>
  );
}

function Container257() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[68.027px]" data-name="Container" />;
}

function ContainerMargin32() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[11.222px] relative size-full">
        <Container257 />
      </div>
    </div>
  );
}

function Container260() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container261() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container259() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container260 />
        <Container261 />
      </div>
    </div>
  );
}

function Container263() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container264() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container262() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container263 />
        <Container264 />
      </div>
    </div>
  );
}

function Container266() {
  return <div className="bg-[#8a8a8a] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container267() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container265() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container266 />
        <Container267 />
      </div>
    </div>
  );
}

function Container269() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container270() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container268() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container269 />
        <Container270 />
      </div>
    </div>
  );
}

function Container272() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14.006px]" data-name="Container" />;
}

function Container273() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container271() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.806px] items-center relative size-full">
        <Container272 />
        <Container273 />
      </div>
    </div>
  );
}

function Container258() {
  return (
    <div className="flex-[33_0_0] min-h-px relative w-[94.038px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.611px] items-end relative size-full">
        <Container259 />
        <Container262 />
        <Container265 />
        <Container268 />
        <Container271 />
      </div>
    </div>
  );
}

function Container256() {
  return (
    <div className="bg-white flex-[57_0_0] h-full min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <ContainerMargin32 />
        <Container258 />
      </div>
    </div>
  );
}

function Container275() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[74.03px]" data-name="Container" />;
}

function ContainerMargin33() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.417px] relative size-full">
        <Container275 />
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="h-[89.44px] relative shrink-0 w-[174.161px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 174.161 89.44">
        <g clipPath="url(#clip0_10_3803)" id="Icon">
          <path d={svgPaths.p26bd2e8} id="Vector" stroke="var(--stroke-0, #8A8A8A)" strokeWidth="2.84833" />
          <path d={svgPaths.p2d9e3a80} fill="var(--fill-0, #8A8A8A)" id="Vector_2" />
          <path d={svgPaths.p8dd0c00} fill="var(--fill-0, #8A8A8A)" id="Vector_3" />
          <path d={svgPaths.pa79af00} fill="var(--fill-0, #8A8A8A)" id="Vector_4" />
          <path d={svgPaths.p1276b600} fill="var(--fill-0, #8A8A8A)" id="Vector_5" />
          <path d={svgPaths.p2e6aa00} fill="var(--fill-0, #8A8A8A)" id="Vector_6" />
          <path d={svgPaths.p3399fd00} fill="var(--fill-0, #8A8A8A)" id="Vector_7" />
          <path d={svgPaths.p2df26600} fill="var(--fill-0, #8A8A8A)" id="Vector_8" />
          <path d={svgPaths.p3c4b9300} fill="var(--fill-0, #8A8A8A)" id="Vector_9" />
          <path d={svgPaths.p2c29cd80} fill="var(--fill-0, #8A8A8A)" id="Vector_10" />
          <path d={svgPaths.pb08b380} fill="var(--fill-0, #8A8A8A)" id="Vector_11" />
        </g>
        <defs>
          <clipPath id="clip0_10_3803">
            <rect fill="white" height="89.44" width="174.161" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container279() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container280() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container281() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container282() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container283() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container278() {
  return (
    <div className="h-[5.763px] relative shrink-0 w-[174.07px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pt-[2.806px] relative size-full">
        <Container279 />
        <Container280 />
        <Container281 />
        <Container282 />
        <Container283 />
      </div>
    </div>
  );
}

function Container277() {
  return (
    <div className="h-[90.231px] relative shrink-0 w-[186.428px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[14.028px] relative size-full">
        <Icon11 />
        <Container278 />
      </div>
    </div>
  );
}

function Container285() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container286() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container287() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container288() {
  return <div className="bg-[#aaa] h-[2.578px] relative rounded-[2.271px] shrink-0 w-[8.003px]" data-name="Container" />;
}

function Container284() {
  return (
    <div className="absolute h-[90.231px] left-[-0.51px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <Container285 />
        <Container286 />
        <Container287 />
        <Container288 />
      </div>
    </div>
  );
}

function Container276() {
  return (
    <div className="flex-[35_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container277 />
        <Container284 />
      </div>
    </div>
  );
}

function Container274() {
  return (
    <div className="bg-white flex-[103_0_0] h-full min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <ContainerMargin33 />
        <Container276 />
      </div>
    </div>
  );
}

function Container255() {
  return (
    <div className="flex-[49_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.014px] items-start relative size-full">
        <Container256 />
        <Container274 />
      </div>
    </div>
  );
}

function Container291() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[60.024px]" data-name="Container" />;
}

function Container295() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container296() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container294() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container295 />
        <Container296 />
      </div>
    </div>
  );
}

function Container298() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[104.042px]" data-name="Container" />;
}

function Container297() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container298 />
    </div>
  );
}

function ContainerMargin34() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container297 />
      </div>
    </div>
  );
}

function Container293() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container294 />
        <ContainerMargin34 />
      </div>
    </div>
  );
}

function Container301() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container302() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container300() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container301 />
        <Container302 />
      </div>
    </div>
  );
}

function Container304() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[76.031px]" data-name="Container" />;
}

function Container303() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container304 />
    </div>
  );
}

function ContainerMargin35() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container303 />
      </div>
    </div>
  );
}

function Container299() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container300 />
        <ContainerMargin35 />
      </div>
    </div>
  );
}

function Container307() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container308() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container306() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container307 />
        <Container308 />
      </div>
    </div>
  );
}

function Container310() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[70.028px]" data-name="Container" />;
}

function Container309() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container310 />
    </div>
  );
}

function ContainerMargin36() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container309 />
      </div>
    </div>
  );
}

function Container305() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container306 />
        <ContainerMargin36 />
      </div>
    </div>
  );
}

function Container313() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container314() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container312() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container313 />
        <Container314 />
      </div>
    </div>
  );
}

function Container316() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[62.025px]" data-name="Container" />;
}

function Container315() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container316 />
    </div>
  );
}

function ContainerMargin37() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container315 />
      </div>
    </div>
  );
}

function Container311() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container312 />
        <ContainerMargin37 />
      </div>
    </div>
  );
}

function Container319() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[34.014px]" data-name="Container" />;
}

function Container320() {
  return <div className="bg-[#888] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[12.005px]" data-name="Container" />;
}

function Container318() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container319 />
        <Container320 />
      </div>
    </div>
  );
}

function Container322() {
  return <div className="bg-[#8a8a8a] h-[5.156px] relative rounded-[4.542px] shrink-0 w-[44.018px]" data-name="Container" />;
}

function Container321() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.156px] items-start relative rounded-[4.542px] shrink-0 w-[128.052px]" data-name="Container">
      <Container322 />
    </div>
  );
}

function ContainerMargin38() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.104px] relative size-full">
        <Container321 />
      </div>
    </div>
  );
}

function Container317() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container318 />
        <ContainerMargin38 />
      </div>
    </div>
  );
}

function Container292() {
  return (
    <div className="h-[89.473px] relative shrink-0 w-[128.052px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.611px] items-start pt-[8.417px] relative size-full">
        <Container293 />
        <Container299 />
        <Container305 />
        <Container311 />
        <Container317 />
      </div>
    </div>
  );
}

function Container290() {
  return (
    <div className="bg-white flex-[74_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <Container291 />
        <Container292 />
      </div>
    </div>
  );
}

function Container324() {
  return <div className="bg-[#555] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[64.026px]" data-name="Container" />;
}

function Container326() {
  return <div className="bg-[#aaa] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container327() {
  return <div className="bg-[#aaa] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container328() {
  return <div className="bg-[#aaa] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container329() {
  return <div className="bg-[#aaa] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container325() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container326 />
      <Container327 />
      <Container328 />
      <Container329 />
    </div>
  );
}

function ContainerMargin39() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.014px] relative size-full">
        <Container325 />
      </div>
    </div>
  );
}

function Container331() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container332() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container333() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container334() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container330() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container331 />
      <Container332 />
      <Container333 />
      <Container334 />
    </div>
  );
}

function ContainerMargin40() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.208px] relative size-full">
        <Container330 />
      </div>
    </div>
  );
}

function Container336() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container337() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container338() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container339() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container335() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container336 />
      <Container337 />
      <Container338 />
      <Container339 />
    </div>
  );
}

function ContainerMargin41() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.806px] relative size-full">
        <Container335 />
      </div>
    </div>
  );
}

function Container341() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container342() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container343() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container344() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container340() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container341 />
      <Container342 />
      <Container343 />
      <Container344 />
    </div>
  );
}

function ContainerMargin42() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.806px] relative size-full">
        <Container340 />
      </div>
    </div>
  );
}

function Container346() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container347() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container348() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container349() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container345() {
  return (
    <div className="content-stretch flex gap-[4.208px] items-start pb-[5.86px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container346 />
      <Container347 />
      <Container348 />
      <Container349 />
    </div>
  );
}

function ContainerMargin43() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.806px] relative size-full">
        <Container345 />
      </div>
    </div>
  );
}

function Container351() {
  return <div className="bg-[#c8c8c8] flex-[28_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container352() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container353() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container354() {
  return <div className="bg-[#c8c8c8] flex-[14_0_0] h-[5.156px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container350() {
  return (
    <div className="h-[13.118px] relative shrink-0 w-[152.061px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.208px] items-start pb-[4.208px] pt-[2.806px] relative size-full">
        <Container351 />
        <Container352 />
        <Container353 />
        <Container354 />
      </div>
    </div>
  );
}

function Container355() {
  return <div className="bg-[#aaa] h-[5.156px] relative rounded-[2.271px] shrink-0 w-[38.015px]" data-name="Container" />;
}

function ContainerMargin44() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.611px] relative size-full">
        <Container355 />
      </div>
    </div>
  );
}

function Container323() {
  return (
    <div className="bg-white flex-[86_0_0] min-w-px relative rounded-[9.085px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.085px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.471px] py-[10.069px] relative size-full">
        <Container324 />
        <ContainerMargin39 />
        <ContainerMargin40 />
        <ContainerMargin41 />
        <ContainerMargin42 />
        <ContainerMargin43 />
        <Container350 />
        <ContainerMargin44 />
      </div>
    </div>
  );
}

function Container289() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.014px] items-start relative size-full">
        <Container290 />
        <Container323 />
      </div>
    </div>
  );
}

function Container231() {
  return (
    <div className="flex-[175_0_0] h-full min-w-px relative" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.819px] items-start p-[14.028px] relative size-full">
          <Container232 />
          <Container239 />
          <Container255 />
          <Container289 />
        </div>
      </div>
    </div>
  );
}

function Container193() {
  return (
    <div className="flex-[138_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Container194 />
        <Container231 />
      </div>
    </div>
  );
}

function PulseWireframe1() {
  return (
    <div className="absolute flex h-[400.307px] items-center justify-center left-[-99.98px] top-[-9.33px] w-[430.074px]">
      <div className="flex-none rotate-[2.58deg] skew-x-[1.03deg]">
        <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[381.548px] items-start overflow-clip relative rounded-[8.417px] shadow-[0px_18.169px_90.846px_0px_rgba(0,0,0,0.35)] w-[420.169px]" data-name="PulseWireframe">
          <Container185 />
          <Container193 />
        </div>
      </div>
    </div>
  );
}

function App2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[381.641px] items-start left-[1500px] top-[51.57px] w-[420px]" data-name="App">
      <PulseWireframe1 />
    </div>
  );
}

function Container357() {
  return <div className="bg-[#d0d0d0] h-[12.893px] relative rounded-[5.677px] shrink-0 w-[10px]" data-name="Container" />;
}

function Container358() {
  return <div className="bg-[#d0d0d0] h-[12.893px] relative rounded-[5.677px] shrink-0 w-[10px]" data-name="Container" />;
}

function Container359() {
  return <div className="bg-[#d0d0d0] h-[12.893px] relative rounded-[5.677px] shrink-0 w-[10px]" data-name="Container" />;
}

function Container360() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[100px]" data-name="Container" />;
}

function ContainerMargin45() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pl-[13.626px] relative size-full">
        <Container360 />
      </div>
    </div>
  );
}

function Container361() {
  return <div className="flex-[183_0_0] h-0 min-w-px relative" data-name="Container" />;
}

function Container362() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[60px]" data-name="Container" />;
}

function Container363() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container356() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.084px] items-center pb-[13.007px] pt-[11.355px] px-[18.168px] relative size-full">
          <Container357 />
          <Container358 />
          <Container359 />
          <ContainerMargin45 />
          <Container361 />
          <Container362 />
          <Container363 />
        </div>
      </div>
    </div>
  );
}

function Container367() {
  return <div className="bg-[#8a8a8a] h-[25.787px] relative rounded-[4.542px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container369() {
  return <div className="bg-[#8a8a8a] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[40px]" data-name="Container" />;
}

function Container370() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container368() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-start relative size-full">
        <Container369 />
        <Container370 />
      </div>
    </div>
  );
}

function Container366() {
  return (
    <div className="h-[41.258px] relative shrink-0 w-[86.545px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center pb-[13.626px] relative size-full">
        <Container367 />
        <Container368 />
      </div>
    </div>
  );
}

function Container372() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container373() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[52px]" data-name="Container" />;
}

function Container371() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container372 />
          <Container373 />
        </div>
      </div>
    </div>
  );
}

function Container375() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container376() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container374() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container375 />
          <Container376 />
        </div>
      </div>
    </div>
  );
}

function Container378() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container379() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[54px]" data-name="Container" />;
}

function Container377() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container378 />
          <Container379 />
        </div>
      </div>
    </div>
  );
}

function Container381() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container382() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[48px]" data-name="Container" />;
}

function Container380() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container381 />
          <Container382 />
        </div>
      </div>
    </div>
  );
}

function Container384() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container385() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container383() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container384 />
          <Container385 />
        </div>
      </div>
    </div>
  );
}

function Container387() {
  return <div className="bg-[#6a6a6a] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container388() {
  return <div className="bg-[#6a6a6a] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[60px]" data-name="Container" />;
}

function Container386() {
  return (
    <div className="bg-[#f0f0f0] relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container387 />
          <Container388 />
        </div>
      </div>
    </div>
  );
}

function Container390() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container391() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[42px]" data-name="Container" />;
}

function Container389() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container390 />
          <Container391 />
        </div>
      </div>
    </div>
  );
}

function Container393() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container394() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container392() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container393 />
          <Container394 />
        </div>
      </div>
    </div>
  );
}

function Container396() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container397() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[48px]" data-name="Container" />;
}

function Container395() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center px-[6.813px] py-[4.542px] relative size-full">
          <Container396 />
          <Container397 />
        </div>
      </div>
    </div>
  );
}

function Container398() {
  return <div className="flex-[58_0_0] min-h-px relative w-full" data-name="Container" />;
}

function Container400() {
  return <div className="bg-[#aaa] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container401() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[48px]" data-name="Container" />;
}

function Container399() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.813px] items-center relative size-full">
        <Container400 />
        <Container401 />
      </div>
    </div>
  );
}

function Container365() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[112px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-r-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.084px] items-start pl-[13.626px] pr-[15.278px] py-[18.168px] relative size-full">
        <Container366 />
        <Container371 />
        <Container374 />
        <Container377 />
        <Container380 />
        <Container383 />
        <Container386 />
        <Container389 />
        <Container392 />
        <Container395 />
        <Container398 />
        <Container399 />
      </div>
    </div>
  );
}

function Container405() {
  return <div className="bg-[#555] h-[12.893px] relative rounded-[4.542px] shrink-0 w-[140px]" data-name="Container" />;
}

function Container406() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[180px]" data-name="Container" />;
}

function ContainerMargin46() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.813px] relative size-full">
        <Container406 />
      </div>
    </div>
  );
}

function Container404() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container405 />
        <ContainerMargin46 />
      </div>
    </div>
  );
}

function Container408() {
  return (
    <div className="bg-[#e2e2e2] h-[20.629px] relative rounded-[6.813px] shrink-0 w-[72px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container409() {
  return (
    <div className="bg-[#e2e2e2] h-[20.629px] relative rounded-[6.813px] shrink-0 w-[48px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container407() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.084px] items-start relative size-full">
        <Container408 />
        <Container409 />
      </div>
    </div>
  );
}

function Container403() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container404 />
        <Container407 />
      </div>
    </div>
  );
}

function Container412() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container413() {
  return <div className="bg-[#555] h-[12.893px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function ContainerMargin47() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.084px] relative size-full">
        <Container413 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="h-[25.787px] relative shrink-0 w-[70.682px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.6818 25.7865">
        <g clipPath="url(#clip0_10_3860)" id="Icon">
          <path d={svgPaths.p1c222200} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="2.09149" />
        </g>
        <defs>
          <clipPath id="clip0_10_3860">
            <rect fill="white" height="25.7865" width="70.6818" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin10() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[11.355px] relative size-full">
        <Icon12 />
      </div>
    </div>
  );
}

function Container411() {
  return (
    <div className="bg-white flex-[49_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[15.278px] py-[13.007px] relative size-full">
        <Container412 />
        <ContainerMargin47 />
        <IconMargin10 />
      </div>
    </div>
  );
}

function Container415() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container416() {
  return <div className="bg-[#555] h-[12.893px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function ContainerMargin48() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.084px] relative size-full">
        <Container416 />
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="h-[25.787px] relative shrink-0 w-[70.705px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.7046 25.7865">
        <g clipPath="url(#clip0_10_3765)" id="Icon">
          <path d={svgPaths.p69154c0} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="2.09183" />
        </g>
        <defs>
          <clipPath id="clip0_10_3765">
            <rect fill="white" height="25.7865" width="70.7046" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin11() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[11.355px] relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Container414() {
  return (
    <div className="bg-white flex-[49_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[15.278px] py-[13.007px] relative size-full">
        <Container415 />
        <ContainerMargin48 />
        <IconMargin11 />
      </div>
    </div>
  );
}

function Container418() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container419() {
  return <div className="bg-[#555] h-[12.893px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function ContainerMargin49() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.084px] relative size-full">
        <Container419 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[25.787px] relative shrink-0 w-[70.682px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.6818 25.7865">
        <g clipPath="url(#clip0_10_3857)" id="Icon">
          <path d={svgPaths.p1f92f300} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="2.09149" />
        </g>
        <defs>
          <clipPath id="clip0_10_3857">
            <rect fill="white" height="25.7865" width="70.6818" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin12() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[11.355px] relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Container417() {
  return (
    <div className="bg-white flex-[49_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[15.278px] py-[13.007px] relative size-full">
        <Container418 />
        <ContainerMargin49 />
        <IconMargin12 />
      </div>
    </div>
  );
}

function Container421() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container422() {
  return <div className="bg-[#555] h-[12.893px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function ContainerMargin50() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.084px] relative size-full">
        <Container422 />
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="h-[25.787px] relative shrink-0 w-[70.705px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.7046 25.7865">
        <g clipPath="url(#clip0_10_3872)" id="Icon">
          <path d={svgPaths.p318b5800} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="2.09183" />
        </g>
        <defs>
          <clipPath id="clip0_10_3872">
            <rect fill="white" height="25.7865" width="70.7046" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin13() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[11.355px] relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Container420() {
  return (
    <div className="bg-white flex-[49_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[15.278px] py-[13.007px] relative size-full">
        <Container421 />
        <ContainerMargin50 />
        <IconMargin13 />
      </div>
    </div>
  );
}

function Container424() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container425() {
  return <div className="bg-[#555] h-[12.893px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function ContainerMargin51() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.084px] relative size-full">
        <Container425 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="h-[25.787px] relative shrink-0 w-[70.682px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.6818 25.7865">
        <g clipPath="url(#clip0_10_3851)" id="Icon">
          <path d={svgPaths.p2eaccb00} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="2.09149" />
        </g>
        <defs>
          <clipPath id="clip0_10_3851">
            <rect fill="white" height="25.7865" width="70.6818" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin14() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[11.355px] relative size-full">
        <Icon16 />
      </div>
    </div>
  );
}

function Container423() {
  return (
    <div className="bg-white flex-[49_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[15.278px] py-[13.007px] relative size-full">
        <Container424 />
        <ContainerMargin51 />
        <IconMargin14 />
      </div>
    </div>
  );
}

function Container410() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.355px] items-start relative size-full">
        <Container411 />
        <Container414 />
        <Container417 />
        <Container420 />
        <Container423 />
      </div>
    </div>
  );
}

function Container428() {
  return <div className="bg-[#555] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[110px]" data-name="Container" />;
}

function ContainerMargin52() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[18.168px] relative size-full">
        <Container428 />
      </div>
    </div>
  );
}

function Container431() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container432() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container430() {
  return (
    <div className="flex-[12_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-center relative size-full">
        <Container431 />
        <Container432 />
      </div>
    </div>
  );
}

function Container434() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container435() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container433() {
  return (
    <div className="flex-[12_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-center relative size-full">
        <Container434 />
        <Container435 />
      </div>
    </div>
  );
}

function Container437() {
  return <div className="bg-[#8a8a8a] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container438() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container436() {
  return (
    <div className="flex-[12_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-center relative size-full">
        <Container437 />
        <Container438 />
      </div>
    </div>
  );
}

function Container440() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container441() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container439() {
  return (
    <div className="flex-[12_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-center relative size-full">
        <Container440 />
        <Container441 />
      </div>
    </div>
  );
}

function Container443() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container444() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container442() {
  return (
    <div className="flex-[12_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-center relative size-full">
        <Container443 />
        <Container444 />
      </div>
    </div>
  );
}

function Container429() {
  return (
    <div className="flex-[55_0_0] min-h-px relative w-[152px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.084px] items-end relative size-full">
        <Container430 />
        <Container433 />
        <Container436 />
        <Container439 />
        <Container442 />
      </div>
    </div>
  );
}

function Container427() {
  return (
    <div className="bg-white flex-[91_0_0] h-full min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[17.549px] py-[15.278px] relative size-full">
        <ContainerMargin52 />
        <Container429 />
      </div>
    </div>
  );
}

function Container446() {
  return <div className="bg-[#555] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[120px]" data-name="Container" />;
}

function ContainerMargin53() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[13.626px] relative size-full">
        <Container446 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="h-[145.987px] relative shrink-0 w-[284.114px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 284.114 145.987">
        <g clipPath="url(#clip0_10_3878)" id="Icon">
          <path d={svgPaths.p1de3efe0} id="Vector" stroke="var(--stroke-0, #8A8A8A)" strokeWidth="4.64785" />
          <path d={svgPaths.p12fe03f0} fill="var(--fill-0, #8A8A8A)" id="Vector_2" />
          <path d={svgPaths.p2d721800} fill="var(--fill-0, #8A8A8A)" id="Vector_3" />
          <path d={svgPaths.p13f30400} fill="var(--fill-0, #8A8A8A)" id="Vector_4" />
          <path d={svgPaths.pe34a400} fill="var(--fill-0, #8A8A8A)" id="Vector_5" />
          <path d={svgPaths.p134cb080} fill="var(--fill-0, #8A8A8A)" id="Vector_6" />
          <path d={svgPaths.p3fae7400} fill="var(--fill-0, #8A8A8A)" id="Vector_7" />
          <path d={svgPaths.p1c67520} fill="var(--fill-0, #8A8A8A)" id="Vector_8" />
          <path d={svgPaths.p3d3b0300} fill="var(--fill-0, #8A8A8A)" id="Vector_9" />
          <path d={svgPaths.p197c5840} fill="var(--fill-0, #8A8A8A)" id="Vector_10" />
          <path d={svgPaths.p8e01a80} fill="var(--fill-0, #8A8A8A)" id="Vector_11" />
        </g>
        <defs>
          <clipPath id="clip0_10_3878">
            <rect fill="white" height="145.987" width="284.114" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container450() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container451() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container452() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container453() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container454() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container449() {
  return (
    <div className="h-[10.315px] relative shrink-0 w-[285.091px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pt-[4.542px] relative size-full">
        <Container450 />
        <Container451 />
        <Container452 />
        <Container453 />
        <Container454 />
      </div>
    </div>
  );
}

function Container448() {
  return (
    <div className="h-[146.983px] relative shrink-0 w-[305.091px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[22.71px] relative size-full">
        <Icon17 />
        <Container449 />
      </div>
    </div>
  );
}

function Container456() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container457() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container458() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container459() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container455() {
  return (
    <div className="absolute h-[146.983px] left-[-0.06px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <Container456 />
        <Container457 />
        <Container458 />
        <Container459 />
      </div>
    </div>
  );
}

function Container447() {
  return (
    <div className="flex-[57_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container448 />
        <Container455 />
      </div>
    </div>
  );
}

function Container445() {
  return (
    <div className="bg-white flex-[168_0_0] h-full min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[17.549px] py-[15.278px] relative size-full">
        <ContainerMargin53 />
        <Container447 />
      </div>
    </div>
  );
}

function Container426() {
  return (
    <div className="flex-[80_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.355px] items-start relative size-full">
        <Container427 />
        <Container445 />
      </div>
    </div>
  );
}

function Container462() {
  return <div className="bg-[#555] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[96px]" data-name="Container" />;
}

function Container466() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container467() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container465() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container466 />
        <Container467 />
      </div>
    </div>
  );
}

function Container469() {
  return <div className="bg-[#8a8a8a] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[176px]" data-name="Container" />;
}

function Container468() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[7.736px] items-start relative rounded-[4.542px] shrink-0 w-[208px]" data-name="Container">
      <Container469 />
    </div>
  );
}

function ContainerMargin54() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3.406px] relative size-full">
        <Container468 />
      </div>
    </div>
  );
}

function Container464() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container465 />
        <ContainerMargin54 />
      </div>
    </div>
  );
}

function Container472() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container473() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container471() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container472 />
        <Container473 />
      </div>
    </div>
  );
}

function Container475() {
  return <div className="bg-[#8a8a8a] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[150px]" data-name="Container" />;
}

function Container474() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[7.736px] items-start relative rounded-[4.542px] shrink-0 w-[208px]" data-name="Container">
      <Container475 />
    </div>
  );
}

function ContainerMargin55() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3.406px] relative size-full">
        <Container474 />
      </div>
    </div>
  );
}

function Container470() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container471 />
        <ContainerMargin55 />
      </div>
    </div>
  );
}

function Container478() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container479() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container477() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container478 />
        <Container479 />
      </div>
    </div>
  );
}

function Container481() {
  return <div className="bg-[#8a8a8a] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[142px]" data-name="Container" />;
}

function Container480() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[7.736px] items-start relative rounded-[4.542px] shrink-0 w-[208px]" data-name="Container">
      <Container481 />
    </div>
  );
}

function ContainerMargin56() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3.406px] relative size-full">
        <Container480 />
      </div>
    </div>
  );
}

function Container476() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container477 />
        <ContainerMargin56 />
      </div>
    </div>
  );
}

function Container484() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container485() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container483() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container484 />
        <Container485 />
      </div>
    </div>
  );
}

function Container487() {
  return <div className="bg-[#8a8a8a] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container" />;
}

function Container486() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[7.736px] items-start relative rounded-[4.542px] shrink-0 w-[208px]" data-name="Container">
      <Container487 />
    </div>
  );
}

function ContainerMargin57() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3.406px] relative size-full">
        <Container486 />
      </div>
    </div>
  );
}

function Container482() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container483 />
        <ContainerMargin57 />
      </div>
    </div>
  );
}

function Container490() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container491() {
  return <div className="bg-[#888] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[20px]" data-name="Container" />;
}

function Container489() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container490 />
        <Container491 />
      </div>
    </div>
  );
}

function Container493() {
  return <div className="bg-[#8a8a8a] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[94px]" data-name="Container" />;
}

function Container492() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[7.736px] items-start relative rounded-[4.542px] shrink-0 w-[208px]" data-name="Container">
      <Container493 />
    </div>
  );
}

function ContainerMargin58() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3.406px] relative size-full">
        <Container492 />
      </div>
    </div>
  );
}

function Container488() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container489 />
        <ContainerMargin58 />
      </div>
    </div>
  );
}

function Container463() {
  return (
    <div className="h-[153.43px] relative shrink-0 w-[208px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.084px] items-start pt-[13.626px] relative size-full">
        <Container464 />
        <Container470 />
        <Container476 />
        <Container482 />
        <Container488 />
      </div>
    </div>
  );
}

function Container461() {
  return (
    <div className="bg-white flex-[119_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[17.549px] py-[15.278px] relative size-full">
        <Container462 />
        <Container463 />
      </div>
    </div>
  );
}

function Container495() {
  return <div className="bg-[#555] h-[10.315px] relative rounded-[2.271px] shrink-0 w-[104px]" data-name="Container" />;
}

function Container497() {
  return <div className="bg-[#aaa] flex-[46_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container498() {
  return <div className="bg-[#aaa] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container499() {
  return <div className="bg-[#aaa] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container500() {
  return <div className="bg-[#aaa] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container496() {
  return (
    <div className="content-stretch flex gap-[6.813px] items-start pb-[8.465px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container497 />
      <Container498 />
      <Container499 />
      <Container500 />
    </div>
  );
}

function ContainerMargin59() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[11.355px] relative size-full">
        <Container496 />
      </div>
    </div>
  );
}

function Container502() {
  return <div className="bg-[#c8c8c8] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[91.024px]" data-name="Container" />;
}

function Container503() {
  return <div className="bg-[#c8c8c8] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[45.512px]" data-name="Container" />;
}

function Container504() {
  return <div className="bg-[#c8c8c8] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[45.512px]" data-name="Container" />;
}

function Container505() {
  return <div className="bg-[#c8c8c8] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[45.512px]" data-name="Container" />;
}

function Container501() {
  return (
    <div className="content-stretch flex gap-[6.813px] items-start pb-[8.465px] relative shrink-0" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container502 />
      <Container503 />
      <Container504 />
      <Container505 />
    </div>
  );
}

function ContainerMargin60() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.813px] relative size-full">
        <Container501 />
      </div>
    </div>
  );
}

function Container507() {
  return <div className="bg-[#c8c8c8] flex-[46_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container508() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container509() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container510() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container506() {
  return (
    <div className="content-stretch flex gap-[6.813px] items-start pb-[8.465px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container507 />
      <Container508 />
      <Container509 />
      <Container510 />
    </div>
  );
}

function ContainerMargin61() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.542px] relative size-full">
        <Container506 />
      </div>
    </div>
  );
}

function Container512() {
  return <div className="bg-[#c8c8c8] flex-[46_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container513() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container514() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container515() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container511() {
  return (
    <div className="content-stretch flex gap-[6.813px] items-start pb-[8.465px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container512 />
      <Container513 />
      <Container514 />
      <Container515 />
    </div>
  );
}

function ContainerMargin62() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.542px] relative size-full">
        <Container511 />
      </div>
    </div>
  );
}

function Container517() {
  return <div className="bg-[#c8c8c8] flex-[46_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container518() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container519() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container520() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container516() {
  return (
    <div className="content-stretch flex gap-[6.813px] items-start pb-[8.465px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container517 />
      <Container518 />
      <Container519 />
      <Container520 />
    </div>
  );
}

function ContainerMargin63() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.542px] relative size-full">
        <Container516 />
      </div>
    </div>
  );
}

function Container522() {
  return <div className="bg-[#c8c8c8] flex-[46_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container523() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container524() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container525() {
  return <div className="bg-[#c8c8c8] flex-[23_0_0] h-[7.736px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container521() {
  return (
    <div className="content-stretch flex gap-[6.813px] items-start pb-[6.813px] relative shrink-0 w-full" data-name="Container">
      <Container522 />
      <Container523 />
      <Container524 />
      <Container525 />
    </div>
  );
}

function ContainerMargin64() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.542px] relative size-full">
        <Container521 />
      </div>
    </div>
  );
}

function Container526() {
  return <div className="bg-[#aaa] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[60px]" data-name="Container" />;
}

function ContainerMargin65() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[9.084px] relative size-full">
        <Container526 />
      </div>
    </div>
  );
}

function Container494() {
  return (
    <div className="bg-white flex-[140_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[17.549px] py-[15.278px] relative size-full">
        <Container495 />
        <ContainerMargin59 />
        <ContainerMargin60 />
        <ContainerMargin61 />
        <ContainerMargin62 />
        <ContainerMargin63 />
        <ContainerMargin64 />
        <ContainerMargin65 />
      </div>
    </div>
  );
}

function Container460() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.355px] items-start relative size-full">
        <Container461 />
        <Container494 />
      </div>
    </div>
  );
}

function Container402() {
  return (
    <div className="flex-[284_0_0] h-full min-w-px relative" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[15.897px] items-start p-[22.71px] relative size-full">
          <Container403 />
          <Container410 />
          <Container426 />
          <Container460 />
        </div>
      </div>
    </div>
  );
}

function Container364() {
  return (
    <div className="flex-[210_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Container365 />
        <Container402 />
      </div>
    </div>
  );
}

function PulseWireframe2() {
  return (
    <div className="absolute bg-[#f8f8f8] content-stretch flex flex-col h-[582.776px] items-start left-[620px] overflow-clip rounded-[13.626px] shadow-[0px_18.168px_90.839px_0px_rgba(0,0,0,0.35)] top-0 w-[680px]" data-name="PulseWireframe">
      <Container356 />
      <Container364 />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[593.09px] relative shrink-0 w-[1920px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <App1 />
        <App2 />
        <PulseWireframe2 />
      </div>
    </div>
  );
}

function Container529() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container530() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container531() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container532() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[58px]" data-name="Container" />;
}

function ContainerMargin66() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pl-[8.015px] relative size-full">
        <Container532 />
      </div>
    </div>
  );
}

function Container533() {
  return <div className="flex-[108_0_0] h-0 min-w-px relative" data-name="Container" />;
}

function Container534() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container535() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[18px]" data-name="Container" />;
}

function Container528() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-center pb-[8.331px] pt-[6.679px] px-[10.687px] relative size-full">
          <Container529 />
          <Container530 />
          <Container531 />
          <ContainerMargin66 />
          <Container533 />
          <Container534 />
          <Container535 />
        </div>
      </div>
    </div>
  );
}

function Container539() {
  return <div className="bg-[#8a8a8a] h-[15.472px] relative rounded-[4.542px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container541() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container542() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[18px]" data-name="Container" />;
}

function Container540() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-start relative size-full">
        <Container541 />
        <Container542 />
      </div>
    </div>
  );
}

function Container538() {
  return (
    <div className="h-[24.573px] relative shrink-0 w-[50.428px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center pb-[8.015px] relative size-full">
        <Container539 />
        <Container540 />
      </div>
    </div>
  );
}

function Container544() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container545() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[30px]" data-name="Container" />;
}

function Container543() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container544 />
          <Container545 />
        </div>
      </div>
    </div>
  );
}

function Container547() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container548() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container546() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container547 />
          <Container548 />
        </div>
      </div>
    </div>
  );
}

function Container550() {
  return <div className="bg-[#6a6a6a] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container551() {
  return <div className="bg-[#6a6a6a] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container549() {
  return (
    <div className="bg-[#f0f0f0] relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container550 />
          <Container551 />
        </div>
      </div>
    </div>
  );
}

function Container553() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container554() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container552() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container553 />
          <Container554 />
        </div>
      </div>
    </div>
  );
}

function Container556() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container557() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container555() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container556 />
          <Container557 />
        </div>
      </div>
    </div>
  );
}

function Container559() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container560() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container558() {
  return (
    <div className="relative rounded-[6.813px] shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
        <Container559 />
        <Container560 />
      </div>
    </div>
  );
}

function Container562() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container563() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container561() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container562 />
          <Container563 />
        </div>
      </div>
    </div>
  );
}

function Container565() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container566() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container564() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container565 />
          <Container566 />
        </div>
      </div>
    </div>
  );
}

function Container568() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container569() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container567() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container568 />
          <Container569 />
        </div>
      </div>
    </div>
  );
}

function Container570() {
  return <div className="flex-[37_0_0] min-h-px relative w-full" data-name="Container" />;
}

function Container572() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container573() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container571() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center relative size-full">
        <Container572 />
        <Container573 />
      </div>
    </div>
  );
}

function Container537() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[66px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-r-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.343px] items-start pl-[8.015px] pr-[9.667px] py-[10.687px] relative size-full">
        <Container538 />
        <Container543 />
        <Container546 />
        <Container549 />
        <Container552 />
        <Container555 />
        <Container558 />
        <Container561 />
        <Container564 />
        <Container567 />
        <Container570 />
        <Container571 />
      </div>
    </div>
  );
}

function Container577() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[82px]" data-name="Container" />;
}

function Container578() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[106px]" data-name="Container" />;
}

function ContainerMargin67() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.008px] relative size-full">
        <Container578 />
      </div>
    </div>
  );
}

function Container576() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container577 />
        <ContainerMargin67 />
      </div>
    </div>
  );
}

function Container580() {
  return (
    <div className="bg-[#e2e2e2] h-[12.893px] relative rounded-[6.813px] shrink-0 w-[42px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container581() {
  return (
    <div className="bg-[#e2e2e2] h-[12.893px] relative rounded-[6.813px] shrink-0 w-[28px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container579() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-start relative size-full">
        <Container580 />
        <Container581 />
      </div>
    </div>
  );
}

function Container575() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container576 />
        <Container579 />
      </div>
    </div>
  );
}

function Container584() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container585() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin68() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container585 />
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3920)" id="Icon">
          <path d={svgPaths.p1df58000} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3920">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin15() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon18 />
      </div>
    </div>
  );
}

function Container583() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[56.657px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container584 />
        <ContainerMargin68 />
        <IconMargin15 />
      </div>
    </div>
  );
}

function Container587() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container588() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin69() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container588 />
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.455px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4546 15.1496">
        <g clipPath="url(#clip0_10_3848)" id="Icon">
          <path d={svgPaths.p2132b100} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.2128" />
        </g>
        <defs>
          <clipPath id="clip0_10_3848">
            <rect fill="white" height="15.1496" width="40.4546" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin16() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Container586() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[56.657px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container587 />
        <ContainerMargin69 />
        <IconMargin16 />
      </div>
    </div>
  );
}

function Container590() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container591() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin70() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container591 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3845)" id="Icon">
          <path d={svgPaths.pe6cf800} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3845">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin17() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Container589() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[56.657px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container590 />
        <ContainerMargin70 />
        <IconMargin17 />
      </div>
    </div>
  );
}

function Container593() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container594() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin71() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container594 />
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3897)" id="Icon">
          <path d={svgPaths.p2f6aea40} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3897">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin18() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon21 />
      </div>
    </div>
  );
}

function Container592() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[56.657px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container593 />
        <ContainerMargin71 />
        <IconMargin18 />
      </div>
    </div>
  );
}

function Container596() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container597() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin72() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container597 />
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3816)" id="Icon">
          <path d={svgPaths.p106c68c0} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3816">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin19() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon22 />
      </div>
    </div>
  );
}

function Container595() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[56.657px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container596 />
        <ContainerMargin72 />
        <IconMargin19 />
      </div>
    </div>
  );
}

function Container582() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container583 />
        <Container586 />
        <Container589 />
        <Container592 />
        <Container595 />
      </div>
    </div>
  );
}

function Container600() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[64px]" data-name="Container" />;
}

function ContainerMargin73() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10.687px] relative size-full">
        <Container600 />
      </div>
    </div>
  );
}

function Container603() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container604() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container602() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container603 />
        <Container604 />
      </div>
    </div>
  );
}

function Container606() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container607() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container605() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container606 />
        <Container607 />
      </div>
    </div>
  );
}

function Container609() {
  return <div className="bg-[#8a8a8a] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container610() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container608() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container609 />
        <Container610 />
      </div>
    </div>
  );
}

function Container612() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container613() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container611() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container612 />
        <Container613 />
      </div>
    </div>
  );
}

function Container615() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container616() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container614() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container615 />
        <Container616 />
      </div>
    </div>
  );
}

function Container601() {
  return (
    <div className="flex-[32_0_0] min-h-px relative w-[88px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-end relative size-full">
        <Container602 />
        <Container605 />
        <Container608 />
        <Container611 />
        <Container614 />
      </div>
    </div>
  );
}

function Container599() {
  return (
    <div className="bg-white flex-[54_0_0] h-full min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <ContainerMargin73 />
        <Container601 />
      </div>
    </div>
  );
}

function Container618() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[70px]" data-name="Container" />;
}

function ContainerMargin74() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.015px] relative size-full">
        <Container618 />
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div className="h-[85.096px] relative shrink-0 w-[165.614px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 165.614 85.0955">
        <g clipPath="url(#clip0_10_3768)" id="Icon">
          <path d={svgPaths.p2c096100} id="Vector" stroke="var(--stroke-0, #8A8A8A)" strokeWidth="2.70926" />
          <path d={svgPaths.p22d8f500} fill="var(--fill-0, #8A8A8A)" id="Vector_2" />
          <path d={svgPaths.p3e20e500} fill="var(--fill-0, #8A8A8A)" id="Vector_3" />
          <path d={svgPaths.p31bd0700} fill="var(--fill-0, #8A8A8A)" id="Vector_4" />
          <path d={svgPaths.p24069300} fill="var(--fill-0, #8A8A8A)" id="Vector_5" />
          <path d={svgPaths.pba99300} fill="var(--fill-0, #8A8A8A)" id="Vector_6" />
          <path d={svgPaths.p389f8680} fill="var(--fill-0, #8A8A8A)" id="Vector_7" />
          <path d={svgPaths.p29209370} fill="var(--fill-0, #8A8A8A)" id="Vector_8" />
          <path d={svgPaths.pc2c772} fill="var(--fill-0, #8A8A8A)" id="Vector_9" />
          <path d={svgPaths.p307972f0} fill="var(--fill-0, #8A8A8A)" id="Vector_10" />
          <path d={svgPaths.p1c8583b2} fill="var(--fill-0, #8A8A8A)" id="Vector_11" />
        </g>
        <defs>
          <clipPath id="clip0_10_3768">
            <rect fill="white" height="85.0955" width="165.614" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container622() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container623() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container624() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container625() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container626() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container621() {
  return (
    <div className="h-[5.612px] relative shrink-0 w-[164.931px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pt-[2.672px] relative size-full">
        <Container622 />
        <Container623 />
        <Container624 />
        <Container625 />
        <Container626 />
      </div>
    </div>
  );
}

function Container620() {
  return (
    <div className="h-[85.096px] relative shrink-0 w-[176.696px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[13.359px] relative size-full">
        <Icon23 />
        <Container621 />
      </div>
    </div>
  );
}

function Container628() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container629() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container630() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container631() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container627() {
  return (
    <div className="absolute h-[85.096px] left-[-0.16px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <Container628 />
        <Container629 />
        <Container630 />
        <Container631 />
      </div>
    </div>
  );
}

function Container619() {
  return (
    <div className="flex-[33_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container620 />
        <Container627 />
      </div>
    </div>
  );
}

function Container617() {
  return (
    <div className="bg-white flex-[98_0_0] h-full min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <ContainerMargin74 />
        <Container619 />
      </div>
    </div>
  );
}

function Container598() {
  return (
    <div className="h-[108.177px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container599 />
        <Container617 />
      </div>
    </div>
  );
}

function Container634() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container638() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container639() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container637() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container638 />
        <Container639 />
      </div>
    </div>
  );
}

function Container641() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[60px]" data-name="Container" />;
}

function Container640() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container641 />
    </div>
  );
}

function ContainerMargin75() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container640 />
      </div>
    </div>
  );
}

function Container636() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container637 />
        <ContainerMargin75 />
      </div>
    </div>
  );
}

function Container644() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container645() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container643() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container644 />
        <Container645 />
      </div>
    </div>
  );
}

function Container647() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[54px]" data-name="Container" />;
}

function Container646() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container647 />
    </div>
  );
}

function ContainerMargin76() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container646 />
      </div>
    </div>
  );
}

function Container642() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container643 />
        <ContainerMargin76 />
      </div>
    </div>
  );
}

function Container650() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container651() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container649() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container650 />
        <Container651 />
      </div>
    </div>
  );
}

function Container653() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container652() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container653 />
    </div>
  );
}

function ContainerMargin77() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container652 />
      </div>
    </div>
  );
}

function Container648() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container649 />
        <ContainerMargin77 />
      </div>
    </div>
  );
}

function Container635() {
  return (
    <div className="h-[83.427px] relative shrink-0 w-[120.674px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.343px] items-start pt-[8.015px] relative size-full">
        <Container636 />
        <Container642 />
        <Container648 />
      </div>
    </div>
  );
}

function Container633() {
  return (
    <div className="bg-white flex-[70_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <Container634 />
        <Container635 />
      </div>
    </div>
  );
}

function Container655() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[62px]" data-name="Container" />;
}

function Container657() {
  return <div className="bg-[#aaa] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container658() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container659() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container660() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container656() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container657 />
      <Container658 />
      <Container659 />
      <Container660 />
    </div>
  );
}

function ContainerMargin78() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Container656 />
      </div>
    </div>
  );
}

function Container662() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container663() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container664() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container665() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container661() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container662 />
      <Container663 />
      <Container664 />
      <Container665 />
    </div>
  );
}

function ContainerMargin79() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.008px] relative size-full">
        <Container661 />
      </div>
    </div>
  );
}

function Container667() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container668() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container669() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container670() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container666() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container667 />
      <Container668 />
      <Container669 />
      <Container670 />
    </div>
  );
}

function ContainerMargin80() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container666 />
      </div>
    </div>
  );
}

function Container672() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container673() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container674() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container675() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container671() {
  return (
    <div className="h-[10.163px] relative shrink-0 w-[146px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-start pb-[4.008px] pt-[2.672px] relative size-full">
        <Container672 />
        <Container673 />
        <Container674 />
        <Container675 />
      </div>
    </div>
  );
}

function Container676() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[36px]" data-name="Container" />;
}

function ContainerMargin81() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.343px] relative size-full">
        <Container676 />
      </div>
    </div>
  );
}

function Container654() {
  return (
    <div className="bg-white flex-[82_0_0] h-[82.556px] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <Container655 />
        <ContainerMargin78 />
        <ContainerMargin79 />
        <ContainerMargin80 />
        <Container671 />
        <ContainerMargin81 />
      </div>
    </div>
  );
}

function Container632() {
  return (
    <div className="h-[78.286px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container633 />
        <Container654 />
      </div>
    </div>
  );
}

function Container574() {
  return (
    <div className="flex-[167_0_0] h-full min-w-px relative" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.351px] items-start p-[13.359px] relative size-full">
          <Container575 />
          <Container582 />
          <Container598 />
          <Container632 />
        </div>
      </div>
    </div>
  );
}

function Container536() {
  return (
    <div className="flex-[126_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Container537 />
        <Container574 />
      </div>
    </div>
  );
}

function PulseWireframe3() {
  return (
    <div className="bg-[#f8f8f8] h-[350.697px] relative rounded-[8.015px] shadow-[0px_18.168px_90.839px_0px_rgba(0,0,0,0.35)] shrink-0 w-[400px]" data-name="PulseWireframe">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container528 />
        <Container536 />
      </div>
    </div>
  );
}

function Container678() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container679() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container680() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container681() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[58px]" data-name="Container" />;
}

function ContainerMargin82() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pl-[8.015px] relative size-full">
        <Container681 />
      </div>
    </div>
  );
}

function Container682() {
  return <div className="flex-[108_0_0] h-0 min-w-px relative" data-name="Container" />;
}

function Container683() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container684() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[18px]" data-name="Container" />;
}

function Container677() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-center pb-[8.331px] pt-[6.679px] px-[10.687px] relative size-full">
          <Container678 />
          <Container679 />
          <Container680 />
          <ContainerMargin82 />
          <Container682 />
          <Container683 />
          <Container684 />
        </div>
      </div>
    </div>
  );
}

function Container688() {
  return <div className="bg-[#8a8a8a] h-[15.472px] relative rounded-[4.542px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container690() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container691() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[18px]" data-name="Container" />;
}

function Container689() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-start relative size-full">
        <Container690 />
        <Container691 />
      </div>
    </div>
  );
}

function Container687() {
  return (
    <div className="h-[24.573px] relative shrink-0 w-[50.428px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center pb-[8.015px] relative size-full">
        <Container688 />
        <Container689 />
      </div>
    </div>
  );
}

function Container693() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container694() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[30px]" data-name="Container" />;
}

function Container692() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container693 />
          <Container694 />
        </div>
      </div>
    </div>
  );
}

function Container696() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container697() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container695() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container696 />
          <Container697 />
        </div>
      </div>
    </div>
  );
}

function Container699() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container700() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container698() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container699 />
          <Container700 />
        </div>
      </div>
    </div>
  );
}

function Container702() {
  return <div className="bg-[#6a6a6a] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container703() {
  return <div className="bg-[#6a6a6a] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container701() {
  return (
    <div className="bg-[#f0f0f0] relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container702 />
          <Container703 />
        </div>
      </div>
    </div>
  );
}

function Container705() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container706() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container704() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container705 />
          <Container706 />
        </div>
      </div>
    </div>
  );
}

function Container708() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container709() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container707() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container708 />
          <Container709 />
        </div>
      </div>
    </div>
  );
}

function Container711() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container712() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container710() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container711 />
          <Container712 />
        </div>
      </div>
    </div>
  );
}

function Container714() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container715() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container713() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container714 />
          <Container715 />
        </div>
      </div>
    </div>
  );
}

function Container717() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container718() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container716() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container717 />
          <Container718 />
        </div>
      </div>
    </div>
  );
}

function Container719() {
  return <div className="flex-[37_0_0] min-h-px relative w-full" data-name="Container" />;
}

function Container721() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container722() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container720() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center relative size-full">
        <Container721 />
        <Container722 />
      </div>
    </div>
  );
}

function Container686() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[66px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-r-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.343px] items-start pl-[8.015px] pr-[9.667px] py-[10.687px] relative size-full">
        <Container687 />
        <Container692 />
        <Container695 />
        <Container698 />
        <Container701 />
        <Container704 />
        <Container707 />
        <Container710 />
        <Container713 />
        <Container716 />
        <Container719 />
        <Container720 />
      </div>
    </div>
  );
}

function Container726() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[82px]" data-name="Container" />;
}

function Container727() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[106px]" data-name="Container" />;
}

function ContainerMargin83() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.008px] relative size-full">
        <Container727 />
      </div>
    </div>
  );
}

function Container725() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container726 />
        <ContainerMargin83 />
      </div>
    </div>
  );
}

function Container729() {
  return (
    <div className="bg-[#e2e2e2] h-[12.893px] relative rounded-[6.813px] shrink-0 w-[42px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container730() {
  return (
    <div className="bg-[#e2e2e2] h-[12.893px] relative rounded-[6.813px] shrink-0 w-[28px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container728() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-start relative size-full">
        <Container729 />
        <Container730 />
      </div>
    </div>
  );
}

function Container724() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container725 />
        <Container728 />
      </div>
    </div>
  );
}

function Container733() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container734() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin84() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container734 />
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3796)" id="Icon">
          <path d={svgPaths.p19050a80} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3796">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin20() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon24 />
      </div>
    </div>
  );
}

function Container732() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container733 />
        <ContainerMargin84 />
        <IconMargin20 />
      </div>
    </div>
  );
}

function Container736() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container737() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin85() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container737 />
      </div>
    </div>
  );
}

function Icon25() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.455px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4546 15.1496">
        <g clipPath="url(#clip0_10_3863)" id="Icon">
          <path d={svgPaths.p2fce8980} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.2128" />
        </g>
        <defs>
          <clipPath id="clip0_10_3863">
            <rect fill="white" height="15.1496" width="40.4546" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin21() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon25 />
      </div>
    </div>
  );
}

function Container735() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container736 />
        <ContainerMargin85 />
        <IconMargin21 />
      </div>
    </div>
  );
}

function Container739() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container740() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin86() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container740 />
      </div>
    </div>
  );
}

function Icon26() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3793)" id="Icon">
          <path d={svgPaths.p13b22300} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3793">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin22() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon26 />
      </div>
    </div>
  );
}

function Container738() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container739 />
        <ContainerMargin86 />
        <IconMargin22 />
      </div>
    </div>
  );
}

function Container742() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container743() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin87() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container743 />
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3790)" id="Icon">
          <path d={svgPaths.p1094e780} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3790">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin23() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon27 />
      </div>
    </div>
  );
}

function Container741() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container742 />
        <ContainerMargin87 />
        <IconMargin23 />
      </div>
    </div>
  );
}

function Container745() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container746() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin88() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container746 />
      </div>
    </div>
  );
}

function Icon28() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3787)" id="Icon">
          <path d={svgPaths.pbab75c0} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3787">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin24() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon28 />
      </div>
    </div>
  );
}

function Container744() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container745 />
        <ContainerMargin88 />
        <IconMargin24 />
      </div>
    </div>
  );
}

function Container731() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container732 />
        <Container735 />
        <Container738 />
        <Container741 />
        <Container744 />
      </div>
    </div>
  );
}

function Container749() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[70px]" data-name="Container" />;
}

function ContainerMargin89() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.015px] relative size-full">
        <Container749 />
      </div>
    </div>
  );
}

function Icon29() {
  return (
    <div className="h-[85.096px] relative shrink-0 w-[165.614px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 165.614 85.0955">
        <g clipPath="url(#clip0_10_3832)" id="Icon">
          <path d={svgPaths.p3ff2cb80} id="Vector" stroke="var(--stroke-0, #8A8A8A)" strokeWidth="2.70926" />
          <path d={svgPaths.p2270e400} fill="var(--fill-0, #8A8A8A)" id="Vector_2" />
          <path d={svgPaths.p428eec0} fill="var(--fill-0, #8A8A8A)" id="Vector_3" />
          <path d={svgPaths.p1b87c300} fill="var(--fill-0, #8A8A8A)" id="Vector_4" />
          <path d={svgPaths.p1e5f0d00} fill="var(--fill-0, #8A8A8A)" id="Vector_5" />
          <path d={svgPaths.p131be680} fill="var(--fill-0, #8A8A8A)" id="Vector_6" />
          <path d={svgPaths.p3253df00} fill="var(--fill-0, #8A8A8A)" id="Vector_7" />
          <path d={svgPaths.p32a37980} fill="var(--fill-0, #8A8A8A)" id="Vector_8" />
          <path d={svgPaths.p15b269c0} fill="var(--fill-0, #8A8A8A)" id="Vector_9" />
          <path d={svgPaths.p204abf80} fill="var(--fill-0, #8A8A8A)" id="Vector_10" />
          <path d={svgPaths.p14c0ef80} fill="var(--fill-0, #8A8A8A)" id="Vector_11" />
        </g>
        <defs>
          <clipPath id="clip0_10_3832">
            <rect fill="white" height="85.0955" width="165.614" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container753() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container754() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container755() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container756() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container757() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container752() {
  return (
    <div className="h-[5.612px] relative shrink-0 w-[164.931px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pt-[2.672px] relative size-full">
        <Container753 />
        <Container754 />
        <Container755 />
        <Container756 />
        <Container757 />
      </div>
    </div>
  );
}

function Container751() {
  return (
    <div className="h-[85.096px] relative shrink-0 w-[176.696px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[13.359px] relative size-full">
        <Icon29 />
        <Container752 />
      </div>
    </div>
  );
}

function Container759() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container760() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container761() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container762() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container758() {
  return (
    <div className="absolute h-[85.096px] left-[-0.16px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <Container759 />
        <Container760 />
        <Container761 />
        <Container762 />
      </div>
    </div>
  );
}

function Container750() {
  return (
    <div className="flex-[33_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container751 />
        <Container758 />
      </div>
    </div>
  );
}

function Container748() {
  return (
    <div className="bg-white h-full relative rounded-[9.084px] shrink-0 w-[196.076px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <ContainerMargin89 />
        <Container750 />
      </div>
    </div>
  );
}

function Container764() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[64px]" data-name="Container" />;
}

function ContainerMargin90() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10.687px] relative size-full">
        <Container764 />
      </div>
    </div>
  );
}

function Container767() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container768() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container766() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container767 />
        <Container768 />
      </div>
    </div>
  );
}

function Container770() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container771() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container769() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container770 />
        <Container771 />
      </div>
    </div>
  );
}

function Container773() {
  return <div className="bg-[#8a8a8a] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container774() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container772() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container773 />
        <Container774 />
      </div>
    </div>
  );
}

function Container776() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container777() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container775() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container776 />
        <Container777 />
      </div>
    </div>
  );
}

function Container779() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container780() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container778() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container779 />
        <Container780 />
      </div>
    </div>
  );
}

function Container765() {
  return (
    <div className="flex-[32_0_0] min-h-px relative w-[88px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-end relative size-full">
        <Container766 />
        <Container769 />
        <Container772 />
        <Container775 />
        <Container778 />
      </div>
    </div>
  );
}

function Container763() {
  return (
    <div className="bg-white h-full relative rounded-[9.084px] shrink-0 w-[108.042px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <ContainerMargin90 />
        <Container765 />
      </div>
    </div>
  );
}

function Container747() {
  return (
    <div className="flex-[47_0_0] min-h-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container748 />
        <Container763 />
      </div>
    </div>
  );
}

function Container783() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container787() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container788() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container786() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container787 />
        <Container788 />
      </div>
    </div>
  );
}

function Container790() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[96px]" data-name="Container" />;
}

function Container789() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container790 />
    </div>
  );
}

function ContainerMargin91() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container789 />
      </div>
    </div>
  );
}

function Container785() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container786 />
        <ContainerMargin91 />
      </div>
    </div>
  );
}

function Container793() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container794() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container792() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container793 />
        <Container794 />
      </div>
    </div>
  );
}

function Container796() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[82px]" data-name="Container" />;
}

function Container795() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container796 />
    </div>
  );
}

function ContainerMargin92() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container795 />
      </div>
    </div>
  );
}

function Container791() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container792 />
        <ContainerMargin92 />
      </div>
    </div>
  );
}

function Container799() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container800() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container798() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container799 />
        <Container800 />
      </div>
    </div>
  );
}

function Container802() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[66px]" data-name="Container" />;
}

function Container801() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container802 />
    </div>
  );
}

function ContainerMargin93() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container801 />
      </div>
    </div>
  );
}

function Container797() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container798 />
        <ContainerMargin93 />
      </div>
    </div>
  );
}

function Container805() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container806() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container804() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container805 />
        <Container806 />
      </div>
    </div>
  );
}

function Container808() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[50px]" data-name="Container" />;
}

function Container807() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container808 />
    </div>
  );
}

function ContainerMargin94() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container807 />
      </div>
    </div>
  );
}

function Container803() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container804 />
        <ContainerMargin94 />
      </div>
    </div>
  );
}

function Container811() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container812() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container810() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container811 />
        <Container812 />
      </div>
    </div>
  );
}

function Container814() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[42px]" data-name="Container" />;
}

function Container813() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container814 />
    </div>
  );
}

function ContainerMargin95() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container813 />
      </div>
    </div>
  );
}

function Container809() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container810 />
        <ContainerMargin95 />
      </div>
    </div>
  );
}

function Container784() {
  return (
    <div className="h-[83.427px] relative shrink-0 w-[120.674px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.343px] items-start pt-[8.015px] relative size-full">
        <Container785 />
        <Container791 />
        <Container797 />
        <Container803 />
        <Container809 />
      </div>
    </div>
  );
}

function Container782() {
  return (
    <div className="bg-white flex-[70_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <Container783 />
        <Container784 />
      </div>
    </div>
  );
}

function Container816() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[62px]" data-name="Container" />;
}

function Container818() {
  return <div className="bg-[#aaa] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container819() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container820() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container821() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container817() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container818 />
      <Container819 />
      <Container820 />
      <Container821 />
    </div>
  );
}

function ContainerMargin96() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Container817 />
      </div>
    </div>
  );
}

function Container823() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container824() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container825() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container826() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container822() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container823 />
      <Container824 />
      <Container825 />
      <Container826 />
    </div>
  );
}

function ContainerMargin97() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.008px] relative size-full">
        <Container822 />
      </div>
    </div>
  );
}

function Container828() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container829() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container830() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container831() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container827() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container828 />
      <Container829 />
      <Container830 />
      <Container831 />
    </div>
  );
}

function ContainerMargin98() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container827 />
      </div>
    </div>
  );
}

function Container833() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container834() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container835() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container836() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container832() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container833 />
      <Container834 />
      <Container835 />
      <Container836 />
    </div>
  );
}

function ContainerMargin99() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container832 />
      </div>
    </div>
  );
}

function Container838() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container839() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container840() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container841() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container837() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container838 />
      <Container839 />
      <Container840 />
      <Container841 />
    </div>
  );
}

function ContainerMargin100() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container837 />
      </div>
    </div>
  );
}

function Container843() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container844() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container845() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container846() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container842() {
  return (
    <div className="h-[10.163px] relative shrink-0 w-[146px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-start pb-[4.008px] pt-[2.672px] relative size-full">
        <Container843 />
        <Container844 />
        <Container845 />
        <Container846 />
      </div>
    </div>
  );
}

function Container847() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[36px]" data-name="Container" />;
}

function ContainerMargin101() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.343px] relative size-full">
        <Container847 />
      </div>
    </div>
  );
}

function Container815() {
  return (
    <div className="bg-white flex-[82_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <Container816 />
        <ContainerMargin96 />
        <ContainerMargin97 />
        <ContainerMargin98 />
        <ContainerMargin99 />
        <ContainerMargin100 />
        <Container842 />
        <ContainerMargin101 />
      </div>
    </div>
  );
}

function Container781() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container782 />
        <Container815 />
      </div>
    </div>
  );
}

function Container723() {
  return (
    <div className="flex-[167_0_0] h-full min-w-px relative" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.351px] items-start p-[13.359px] relative size-full">
          <Container724 />
          <Container731 />
          <Container747 />
          <Container781 />
        </div>
      </div>
    </div>
  );
}

function Container685() {
  return (
    <div className="flex-[126_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Container686 />
        <Container723 />
      </div>
    </div>
  );
}

function PulseWireframe4() {
  return (
    <div className="bg-[#f8f8f8] h-[350.697px] relative rounded-[8.015px] shadow-[0px_18.168px_90.839px_0px_rgba(0,0,0,0.35)] shrink-0 w-[400px]" data-name="PulseWireframe">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container677 />
        <Container685 />
      </div>
    </div>
  );
}

function Container849() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container850() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container851() {
  return <div className="bg-[#d0d0d0] h-[7.736px] relative rounded-[3.406px] shrink-0 w-[6px]" data-name="Container" />;
}

function Container852() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[58px]" data-name="Container" />;
}

function ContainerMargin102() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pl-[8.015px] relative size-full">
        <Container852 />
      </div>
    </div>
  );
}

function Container853() {
  return <div className="flex-[108_0_0] h-0 min-w-px relative" data-name="Container" />;
}

function Container854() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container855() {
  return <div className="bg-[#d0d0d0] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[18px]" data-name="Container" />;
}

function Container848() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-center pb-[8.331px] pt-[6.679px] px-[10.687px] relative size-full">
          <Container849 />
          <Container850 />
          <Container851 />
          <ContainerMargin102 />
          <Container853 />
          <Container854 />
          <Container855 />
        </div>
      </div>
    </div>
  );
}

function Container859() {
  return <div className="bg-[#8a8a8a] h-[15.472px] relative rounded-[4.542px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container861() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container862() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[18px]" data-name="Container" />;
}

function Container860() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.542px] items-start relative size-full">
        <Container861 />
        <Container862 />
      </div>
    </div>
  );
}

function Container858() {
  return (
    <div className="h-[24.573px] relative shrink-0 w-[50.428px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center pb-[8.015px] relative size-full">
        <Container859 />
        <Container860 />
      </div>
    </div>
  );
}

function Container864() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container865() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[30px]" data-name="Container" />;
}

function Container863() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container864 />
          <Container865 />
        </div>
      </div>
    </div>
  );
}

function Container867() {
  return <div className="bg-[#6a6a6a] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container868() {
  return <div className="bg-[#6a6a6a] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container866() {
  return (
    <div className="bg-[#f0f0f0] relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container867 />
          <Container868 />
        </div>
      </div>
    </div>
  );
}

function Container870() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container871() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container869() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container870 />
          <Container871 />
        </div>
      </div>
    </div>
  );
}

function Container873() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container874() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container872() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container873 />
          <Container874 />
        </div>
      </div>
    </div>
  );
}

function Container876() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container877() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container875() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container876 />
          <Container877 />
        </div>
      </div>
    </div>
  );
}

function Container879() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container880() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container878() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container879 />
          <Container880 />
        </div>
      </div>
    </div>
  );
}

function Container882() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container883() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container881() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container882 />
          <Container883 />
        </div>
      </div>
    </div>
  );
}

function Container885() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container886() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container884() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container885 />
          <Container886 />
        </div>
      </div>
    </div>
  );
}

function Container888() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container889() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container887() {
  return (
    <div className="relative rounded-[6.813px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center px-[4.008px] py-[2.672px] relative size-full">
          <Container888 />
          <Container889 />
        </div>
      </div>
    </div>
  );
}

function Container890() {
  return <div className="flex-[37_0_0] min-h-px relative w-full" data-name="Container" />;
}

function Container892() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[4px]" data-name="Container" />;
}

function Container893() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[28px]" data-name="Container" />;
}

function Container891() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-center relative size-full">
        <Container892 />
        <Container893 />
      </div>
    </div>
  );
}

function Container857() {
  return (
    <div className="bg-white h-full relative shrink-0 w-[66px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-r-[1.652px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.343px] items-start pl-[8.015px] pr-[9.667px] py-[10.687px] relative size-full">
        <Container858 />
        <Container863 />
        <Container866 />
        <Container869 />
        <Container872 />
        <Container875 />
        <Container878 />
        <Container881 />
        <Container884 />
        <Container887 />
        <Container890 />
        <Container891 />
      </div>
    </div>
  );
}

function Container897() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[4.542px] shrink-0 w-[82px]" data-name="Container" />;
}

function Container898() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[106px]" data-name="Container" />;
}

function ContainerMargin103() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.008px] relative size-full">
        <Container898 />
      </div>
    </div>
  );
}

function Container896() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container897 />
        <ContainerMargin103 />
      </div>
    </div>
  );
}

function Container900() {
  return (
    <div className="bg-[#e2e2e2] h-[12.893px] relative rounded-[6.813px] shrink-0 w-[42px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container901() {
  return (
    <div className="bg-[#e2e2e2] h-[12.893px] relative rounded-[6.813px] shrink-0 w-[28px]" data-name="Container">
      <div aria-hidden className="absolute border-[#c8c8c8] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[6.813px]" />
    </div>
  );
}

function Container899() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-start relative size-full">
        <Container900 />
        <Container901 />
      </div>
    </div>
  );
}

function Container895() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container896 />
        <Container899 />
      </div>
    </div>
  );
}

function Container904() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container905() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin104() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container905 />
      </div>
    </div>
  );
}

function Icon30() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3735)" id="Icon">
          <path d={svgPaths.p1072600} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3735">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin25() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon30 />
      </div>
    </div>
  );
}

function Container903() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container904 />
        <ContainerMargin104 />
        <IconMargin25 />
      </div>
    </div>
  );
}

function Container907() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container908() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin105() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container908 />
      </div>
    </div>
  );
}

function Icon31() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.455px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4546 15.1496">
        <g clipPath="url(#clip0_10_3784)" id="Icon">
          <path d={svgPaths.p30210300} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.2128" />
        </g>
        <defs>
          <clipPath id="clip0_10_3784">
            <rect fill="white" height="15.1496" width="40.4546" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin26() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon31 />
      </div>
    </div>
  );
}

function Container906() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container907 />
        <ContainerMargin105 />
        <IconMargin26 />
      </div>
    </div>
  );
}

function Container910() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container911() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin106() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container911 />
      </div>
    </div>
  );
}

function Icon32() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3914)" id="Icon">
          <path d={svgPaths.p22763c00} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3914">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin27() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon32 />
      </div>
    </div>
  );
}

function Container909() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container910 />
        <ContainerMargin106 />
        <IconMargin27 />
      </div>
    </div>
  );
}

function Container913() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container914() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin107() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container914 />
      </div>
    </div>
  );
}

function Icon33() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3762)" id="Icon">
          <path d={svgPaths.p30f76280} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3762">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin28() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon33 />
      </div>
    </div>
  );
}

function Container912() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container913 />
        <ContainerMargin107 />
        <IconMargin28 />
      </div>
    </div>
  );
}

function Container916() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[26px]" data-name="Container" />;
}

function Container917() {
  return <div className="bg-[#555] h-[7.736px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function ContainerMargin108() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[5.343px] relative size-full">
        <Container917 />
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div className="h-[15.15px] relative shrink-0 w-[40.432px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.4318 15.1496">
        <g clipPath="url(#clip0_10_3759)" id="Icon">
          <path d={svgPaths.p258b61c0} id="Vector" stroke="var(--stroke-0, #C8C8C8)" strokeWidth="1.21246" />
        </g>
        <defs>
          <clipPath id="clip0_10_3759">
            <rect fill="white" height="15.1496" width="40.4318" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconMargin29() {
  return (
    <div className="relative shrink-0" data-name="Icon (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Icon34 />
      </div>
    </div>
  );
}

function Container915() {
  return (
    <div className="bg-white flex-[29_0_0] min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9.667px] py-[8.331px] relative size-full">
        <Container916 />
        <ContainerMargin108 />
        <IconMargin29 />
      </div>
    </div>
  );
}

function Container902() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container903 />
        <Container906 />
        <Container909 />
        <Container912 />
        <Container915 />
      </div>
    </div>
  );
}

function Container920() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[64px]" data-name="Container" />;
}

function ContainerMargin109() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10.687px] relative size-full">
        <Container920 />
      </div>
    </div>
  );
}

function Container923() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container924() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container922() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container923 />
        <Container924 />
      </div>
    </div>
  );
}

function Container926() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container927() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container925() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container926 />
        <Container927 />
      </div>
    </div>
  );
}

function Container929() {
  return <div className="bg-[#8a8a8a] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container930() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container928() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container929 />
        <Container930 />
      </div>
    </div>
  );
}

function Container932() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container933() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container931() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container932 />
        <Container933 />
      </div>
    </div>
  );
}

function Container935() {
  return <div className="bg-[#c8c8c8] h-0 relative rounded-tl-[4.542px] rounded-tr-[4.542px] shrink-0 w-[14px]" data-name="Container" />;
}

function Container936() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container934() {
  return (
    <div className="flex-[7_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.672px] items-center relative size-full">
        <Container935 />
        <Container936 />
      </div>
    </div>
  );
}

function Container921() {
  return (
    <div className="flex-[32_0_0] min-h-px relative w-[88px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.343px] items-end relative size-full">
        <Container922 />
        <Container925 />
        <Container928 />
        <Container931 />
        <Container934 />
      </div>
    </div>
  );
}

function Container919() {
  return (
    <div className="bg-white flex-[54_0_0] h-full min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <ContainerMargin109 />
        <Container921 />
      </div>
    </div>
  );
}

function Container938() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[70px]" data-name="Container" />;
}

function ContainerMargin110() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8.015px] relative size-full">
        <Container938 />
      </div>
    </div>
  );
}

function Icon35() {
  return (
    <div className="h-[85.096px] relative shrink-0 w-[165.614px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 165.614 85.0955">
        <g clipPath="url(#clip0_10_3746)" id="Icon">
          <path d={svgPaths.p1e329380} id="Vector" stroke="var(--stroke-0, #8A8A8A)" strokeWidth="2.70926" />
          <path d={svgPaths.p13834a00} fill="var(--fill-0, #8A8A8A)" id="Vector_2" />
          <path d={svgPaths.p1b510600} fill="var(--fill-0, #8A8A8A)" id="Vector_3" />
          <path d={svgPaths.p2a4b8a00} fill="var(--fill-0, #8A8A8A)" id="Vector_4" />
          <path d={svgPaths.p3b368e00} fill="var(--fill-0, #8A8A8A)" id="Vector_5" />
          <path d={svgPaths.p3a5989f0} fill="var(--fill-0, #8A8A8A)" id="Vector_6" />
          <path d={svgPaths.p113a6e00} fill="var(--fill-0, #8A8A8A)" id="Vector_7" />
          <path d={svgPaths.p3e4d8180} fill="var(--fill-0, #8A8A8A)" id="Vector_8" />
          <path d={svgPaths.p1ea07e80} fill="var(--fill-0, #8A8A8A)" id="Vector_9" />
          <path d={svgPaths.p23d58900} fill="var(--fill-0, #8A8A8A)" id="Vector_10" />
          <path d={svgPaths.pd5600} fill="var(--fill-0, #8A8A8A)" id="Vector_11" />
        </g>
        <defs>
          <clipPath id="clip0_10_3746">
            <rect fill="white" height="85.0955" width="165.614" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container942() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container943() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container944() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container945() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container946() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container941() {
  return (
    <div className="h-[5.612px] relative shrink-0 w-[164.931px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pt-[2.672px] relative size-full">
        <Container942 />
        <Container943 />
        <Container944 />
        <Container945 />
        <Container946 />
      </div>
    </div>
  );
}

function Container940() {
  return (
    <div className="h-[85.096px] relative shrink-0 w-[176.696px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[13.359px] relative size-full">
        <Icon35 />
        <Container941 />
      </div>
    </div>
  );
}

function Container948() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container949() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container950() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container951() {
  return <div className="bg-[#aaa] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container947() {
  return (
    <div className="absolute h-[85.096px] left-[-0.16px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <Container948 />
        <Container949 />
        <Container950 />
        <Container951 />
      </div>
    </div>
  );
}

function Container939() {
  return (
    <div className="flex-[33_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container940 />
        <Container947 />
      </div>
    </div>
  );
}

function Container937() {
  return (
    <div className="bg-white flex-[98_0_0] h-full min-w-px relative rounded-[9.084px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <ContainerMargin110 />
        <Container939 />
      </div>
    </div>
  );
}

function Container918() {
  return (
    <div className="flex-[47_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container919 />
        <Container937 />
      </div>
    </div>
  );
}

function Container954() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[62px]" data-name="Container" />;
}

function Container956() {
  return <div className="bg-[#aaa] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container957() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container958() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container959() {
  return <div className="bg-[#aaa] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container955() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container956 />
      <Container957 />
      <Container958 />
      <Container959 />
    </div>
  );
}

function ContainerMargin111() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.679px] relative size-full">
        <Container955 />
      </div>
    </div>
  );
}

function Container961() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container962() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container963() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container964() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container960() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container961 />
      <Container962 />
      <Container963 />
      <Container964 />
    </div>
  );
}

function ContainerMargin112() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.008px] relative size-full">
        <Container960 />
      </div>
    </div>
  );
}

function Container966() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container967() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container968() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container969() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container965() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container966 />
      <Container967 />
      <Container968 />
      <Container969 />
    </div>
  );
}

function ContainerMargin113() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container965 />
      </div>
    </div>
  );
}

function Container971() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container972() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container973() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container974() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container970() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container971 />
      <Container972 />
      <Container973 />
      <Container974 />
    </div>
  );
}

function ContainerMargin114() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container970 />
      </div>
    </div>
  );
}

function Container976() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container977() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container978() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container979() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container975() {
  return (
    <div className="content-stretch flex gap-[4.008px] items-start pb-[5.66px] relative shrink-0 w-[146px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b-[1.652px] border-solid inset-0 pointer-events-none" />
      <Container976 />
      <Container977 />
      <Container978 />
      <Container979 />
    </div>
  );
}

function ContainerMargin115() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.672px] relative size-full">
        <Container975 />
      </div>
    </div>
  );
}

function Container981() {
  return <div className="bg-[#c8c8c8] flex-[27_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container982() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container983() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container984() {
  return <div className="bg-[#c8c8c8] flex-[13_0_0] h-[2.579px] min-w-px relative rounded-[2.271px]" data-name="Container" />;
}

function Container980() {
  return (
    <div className="h-[10.163px] relative shrink-0 w-[146px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.008px] items-start pb-[4.008px] pt-[2.672px] relative size-full">
        <Container981 />
        <Container982 />
        <Container983 />
        <Container984 />
      </div>
    </div>
  );
}

function Container985() {
  return <div className="bg-[#aaa] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[36px]" data-name="Container" />;
}

function ContainerMargin116() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5.343px] relative size-full">
        <Container985 />
      </div>
    </div>
  );
}

function Container953() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[164.063px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <Container954 />
        <ContainerMargin111 />
        <ContainerMargin112 />
        <ContainerMargin113 />
        <ContainerMargin114 />
        <ContainerMargin115 />
        <Container980 />
        <ContainerMargin116 />
      </div>
    </div>
  );
}

function Container987() {
  return <div className="bg-[#555] h-[5.157px] relative rounded-[2.271px] shrink-0 w-[56px]" data-name="Container" />;
}

function Container991() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container992() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container990() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container991 />
        <Container992 />
      </div>
    </div>
  );
}

function Container994() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[94px]" data-name="Container" />;
}

function Container993() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container994 />
    </div>
  );
}

function ContainerMargin117() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container993 />
      </div>
    </div>
  );
}

function Container989() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container990 />
        <ContainerMargin117 />
      </div>
    </div>
  );
}

function Container997() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container998() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container996() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container997 />
        <Container998 />
      </div>
    </div>
  );
}

function Container1000() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[78px]" data-name="Container" />;
}

function Container999() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container1000 />
    </div>
  );
}

function ContainerMargin118() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container999 />
      </div>
    </div>
  );
}

function Container995() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container996 />
        <ContainerMargin118 />
      </div>
    </div>
  );
}

function Container1003() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container1004() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container1002() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container1003 />
        <Container1004 />
      </div>
    </div>
  );
}

function Container1006() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[62px]" data-name="Container" />;
}

function Container1005() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container1006 />
    </div>
  );
}

function ContainerMargin119() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container1005 />
      </div>
    </div>
  );
}

function Container1001() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1002 />
        <ContainerMargin119 />
      </div>
    </div>
  );
}

function Container1009() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container1010() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container1008() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container1009 />
        <Container1010 />
      </div>
    </div>
  );
}

function Container1012() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[46px]" data-name="Container" />;
}

function Container1011() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container1012 />
    </div>
  );
}

function ContainerMargin120() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container1011 />
      </div>
    </div>
  );
}

function Container1007() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1008 />
        <ContainerMargin120 />
      </div>
    </div>
  );
}

function Container1015() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container1016() {
  return <div className="bg-[#888] h-[2.579px] relative rounded-[2.271px] shrink-0 w-[12px]" data-name="Container" />;
}

function Container1014() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container1015 />
        <Container1016 />
      </div>
    </div>
  );
}

function Container1018() {
  return <div className="bg-[#8a8a8a] h-[5.157px] relative rounded-[4.542px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container1017() {
  return (
    <div className="bg-[#e2e2e2] content-stretch flex flex-col h-[5.157px] items-start relative rounded-[4.542px] shrink-0 w-[120px]" data-name="Container">
      <Container1018 />
    </div>
  );
}

function ContainerMargin121() {
  return (
    <div className="relative shrink-0" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2.004px] relative size-full">
        <Container1017 />
      </div>
    </div>
  );
}

function Container1013() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1014 />
        <ContainerMargin121 />
      </div>
    </div>
  );
}

function Container988() {
  return (
    <div className="h-[83.427px] relative shrink-0 w-[120.674px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.343px] items-start pt-[8.015px] relative size-full">
        <Container989 />
        <Container995 />
        <Container1001 />
        <Container1007 />
        <Container1013 />
      </div>
    </div>
  );
}

function Container986() {
  return (
    <div className="bg-white relative rounded-[9.084px] shrink-0 w-[140.054px]" data-name="Container">
      <div aria-hidden className="absolute border-[#e2e2e2] border-[1.652px] border-solid inset-0 pointer-events-none rounded-[9.084px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11.003px] py-[9.667px] relative size-full">
        <Container987 />
        <Container988 />
      </div>
    </div>
  );
}

function Container952() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.679px] items-start relative size-full">
        <Container953 />
        <Container986 />
      </div>
    </div>
  );
}

function Container894() {
  return (
    <div className="flex-[167_0_0] h-full min-w-px relative" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.351px] items-start p-[13.359px] relative size-full">
          <Container895 />
          <Container902 />
          <Container918 />
          <Container952 />
        </div>
      </div>
    </div>
  );
}

function Container856() {
  return (
    <div className="flex-[126_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Container857 />
        <Container894 />
      </div>
    </div>
  );
}

function PulseWireframe5() {
  return (
    <div className="bg-[#f8f8f8] h-[350.697px] relative rounded-[8.015px] shadow-[0px_18.168px_90.839px_0px_rgba(0,0,0,0.35)] shrink-0 w-[400px]" data-name="PulseWireframe">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container848 />
        <Container856 />
      </div>
    </div>
  );
}

function Container527() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[72.671px] items-start relative size-full">
        <PulseWireframe3 />
        <PulseWireframe4 />
        <PulseWireframe5 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[90.839px] items-center justify-center relative size-full">
        <Container13 />
        <Container527 />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="bg-[#0c0425] content-stretch flex flex-col gap-[100px] h-[1594px] items-center justify-center overflow-clip relative shrink-0 w-full" data-name="App">
      <Frame1 />
      <Container12 />
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[36.024px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[41.71px] left-0 not-italic text-[#7b5cf6] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">05</p>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[10.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.71px] left-0 not-italic text-[#3a3a5c] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[110.788px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.71px] left-0 not-italic text-[#0c0c1a] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">STYLE GUIDE</p>
      </div>
    </div>
  );
}

function Container1020() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12.834px] items-center relative size-full">
        <Text13 />
        <Text14 />
        <Text15 />
      </div>
    </div>
  );
}

function Container1024() {
  return <div className="h-[78.521px] relative shrink-0 w-[519.252px]" data-name="Container" />;
}

function Container1023() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end justify-end relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#0c0c1a] text-[0px] tracking-[-9.6621px] w-[425px] whitespace-pre-wrap">
          <span className="leading-[241.551px] text-[211.851px]">
            {`Inter `}
            <br aria-hidden />
          </span>
          <span className="leading-[241.551px] text-[152.268px]">A</span>
          <span className="leading-[241.551px] text-[115.856px]">a</span>
        </p>
        <Container1024 />
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[133.789px] top-[calc(50%+2.09px)]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 133.789 133.789">
        <g clipPath="url(#clip0_10_3903)" id="SVG">
          <path d={svgPaths.p2a686d00} fill="var(--fill-0, #FEFEFE)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_10_3903">
            <rect fill="white" height="133.789" width="133.789" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#7b5cf6] relative rounded-[50.171px] shrink-0 size-[167.236px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Svg />
      </div>
    </div>
  );
}

function Container1022() {
  return (
    <div className="h-[835px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[43px] relative size-full">
        <Container1023 />
        <Background />
      </div>
    </div>
  );
}

function Container1027() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-bold leading-[29.836px] not-italic relative shrink-0 text-[#0c0c1a] text-[19.89px] tracking-[2.7847px] uppercase whitespace-nowrap">Colour Palette</p>
      </div>
    </div>
  );
}

function Container1030() {
  return <div className="absolute bg-[#6220c7] left-0 rounded-[117.534px] size-[235.068px] top-0" data-name="Container" />;
}

function Container1031() {
  return <div className="absolute bg-[#ffc247] left-[161.07px] rounded-[117.534px] shadow-[-3.616px_0px_14.466px_0px_rgba(0,0,0,0.12)] size-[235.068px] top-0" data-name="Container" />;
}

function Container1032() {
  return <div className="absolute bg-[#13182e] left-[322.14px] rounded-[117.534px] shadow-[-3.616px_0px_14.466px_0px_rgba(0,0,0,0.12)] size-[235.068px] top-0" data-name="Container" />;
}

function Frame2() {
  return (
    <div className="absolute h-[235.068px] left-0 top-0 w-[546.082px]">
      <Container1030 />
      <Container1031 />
      <Container1032 />
    </div>
  );
}

function Container1029() {
  return (
    <div className="h-[235.068px] relative shrink-0 w-[546.082px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Frame2 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Cousine',sans-serif] font-bold leading-[29.836px] not-italic relative shrink-0 text-[#0c0c1a] text-[19.89px] tracking-[0.5967px] whitespace-nowrap">#6220C7</p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[29.836px] not-italic relative shrink-0 text-[#1e293b] text-[19.89px] whitespace-nowrap">Primary</p>
      </div>
    </div>
  );
}

function Container1034() {
  return (
    <div className="relative shrink-0 w-[155.507px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.616px] items-start relative size-full">
        <Text16 />
        <Text17 />
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Cousine',sans-serif] font-bold leading-[29.836px] not-italic relative shrink-0 text-[#0c0c1a] text-[19.89px] tracking-[0.5967px] whitespace-nowrap">#FFC247</p>
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[29.836px] not-italic relative shrink-0 text-[#1e293b] text-[19.89px] whitespace-nowrap">Secondary</p>
      </div>
    </div>
  );
}

function Container1035() {
  return (
    <div className="relative shrink-0 w-[155.507px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.616px] items-start relative size-full">
        <Text18 />
        <Text19 />
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Cousine',sans-serif] font-bold leading-[29.836px] not-italic relative shrink-0 text-[#0c0c1a] text-[19.89px] tracking-[0.5967px] whitespace-nowrap">#13182E</p>
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[29.836px] not-italic relative shrink-0 text-[#1e293b] text-[19.89px] whitespace-nowrap">Dark</p>
      </div>
    </div>
  );
}

function Container1036() {
  return (
    <div className="relative shrink-0 w-[235.068px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.616px] items-start relative size-full">
        <Text20 />
        <Text21 />
      </div>
    </div>
  );
}

function Container1033() {
  return (
    <div className="h-[90.411px] relative shrink-0 w-[860.692px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center pl-[147px] pt-[25.315px] relative size-full">
        <Container1034 />
        <Container1035 />
        <Container1036 />
      </div>
    </div>
  );
}

function Container1028() {
  return (
    <div className="h-[367.068px] relative shrink-0 w-[860.692px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[43.397px] relative size-full">
        <Container1029 />
        <Container1033 />
      </div>
    </div>
  );
}

function Container1026() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1027 />
        <Container1028 />
      </div>
    </div>
  );
}

function Container1038() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-bold leading-[29.836px] not-italic relative shrink-0 text-[#0c0c1a] text-[19.89px] tracking-[2.7847px] uppercase whitespace-nowrap">Icon Set</p>
      </div>
    </div>
  );
}

function Icon36() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p9c83280} fill="var(--fill-0, #0B1A2F)" id="Vector" />
          <path d={svgPaths.p18a61bc0} fill="var(--fill-0, #0B1A2F)" id="Vector_2" />
          <path d={svgPaths.p1113fd30} fill="var(--fill-0, #0B1A2F)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[101.733px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[51px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Date Range</p>
      </div>
    </div>
  );
}

function Container1041() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 px-[15.781px] py-[30.247px] top-0 w-[173.938px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-[1.315px] border-solid inset-0 pointer-events-none" />
      <Icon36 />
      <Text22 />
    </div>
  );
}

function ContainerNegativeMargin() {
  return (
    <div className="flex-[95.193_0_0] h-[149.096px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1041 />
      </div>
    </div>
  );
}

function Icon37() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p1774b300} fill="var(--fill-0, #293751)" id="Vector" />
          <path d={svgPaths.p1a467e00} fill="var(--fill-0, #293751)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[73.315px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[37px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Settings</p>
      </div>
    </div>
  );
}

function Container1042() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 px-[15.781px] py-[30.247px] top-0 w-[173.959px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-[1.315px] border-solid inset-0 pointer-events-none" />
      <Icon37 />
      <Text23 />
    </div>
  );
}

function ContainerNegativeMargin1() {
  return (
    <div className="flex-[95.205_0_0] h-[149.096px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1042 />
      </div>
    </div>
  );
}

function Icon38() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p3c9f7600} id="Vector" stroke="var(--stroke-0, #374151)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.21154" />
          <path d={svgPaths.p3759b400} id="Vector_2" stroke="var(--stroke-0, #374151)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.21154" />
        </g>
      </svg>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[61.377px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[31px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Search</p>
      </div>
    </div>
  );
}

function Container1043() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 px-[15.781px] py-[30.247px] top-0 w-[173.938px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-[1.315px] border-solid inset-0 pointer-events-none" />
      <Icon38 />
      <Text24 />
    </div>
  );
}

function ContainerNegativeMargin2() {
  return (
    <div className="flex-[95.193_0_0] h-[149.096px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1043 />
      </div>
    </div>
  );
}

function Icon39() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p662cb80} id="Vector" stroke="var(--stroke-0, #374151)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.21154" />
          <path d={svgPaths.p2024ab80} id="Vector_2" stroke="var(--stroke-0, #374151)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.21154" />
        </g>
      </svg>
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[112.315px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[56.5px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Notifications</p>
      </div>
    </div>
  );
}

function Container1044() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 px-[15.781px] py-[30.247px] top-0 w-[173.959px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-[1.315px] border-solid inset-0 pointer-events-none" />
      <Icon39 />
      <Text25 />
    </div>
  );
}

function ContainerNegativeMargin3() {
  return (
    <div className="flex-[95.205_0_0] h-[149.096px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1044 />
      </div>
    </div>
  );
}

function Icon40() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p11380c80} fill="var(--fill-0, #263750)" id="Vector" />
          <path d={svgPaths.p18d2cb80} fill="var(--fill-0, #263750)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[75.822px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[38px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Revenue</p>
      </div>
    </div>
  );
}

function Container1045() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 px-[15.781px] py-[30.247px] top-0 w-[173.938px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-[1.315px] border-solid inset-0 pointer-events-none" />
      <Icon40 />
      <Text26 />
    </div>
  );
}

function ContainerNegativeMargin4() {
  return (
    <div className="flex-[95.193_0_0] h-[149.096px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1045 />
      </div>
    </div>
  );
}

function Container1040() {
  return (
    <div className="relative shrink-0 w-[860.692px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[1.315px] relative size-full">
        <ContainerNegativeMargin />
        <ContainerNegativeMargin1 />
        <ContainerNegativeMargin2 />
        <ContainerNegativeMargin3 />
        <ContainerNegativeMargin4 />
      </div>
    </div>
  );
}

function Icon41() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p3ffa7f00} id="Vector" stroke="var(--stroke-0, #374151)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.38135" />
        </g>
      </svg>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[95.959px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[49.81px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Dashboard</p>
      </div>
    </div>
  );
}

function Container1047() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 pb-[28.932px] pt-[30.247px] px-[15.781px] top-0 w-[173.938px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-l-[1.315px] border-r-[1.315px] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <Icon41 />
      <Text27 />
    </div>
  );
}

function ContainerNegativeMargin5() {
  return (
    <div className="flex-[95.193_0_0] h-[147.781px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1047 />
      </div>
    </div>
  );
}

function Icon42() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p368d8f80} fill="var(--fill-0, #1E293B)" id="Vector" />
          <path d={svgPaths.p879b980} fill="var(--fill-0, #1E293B)" id="Vector_2" />
          <path d={svgPaths.p28009380} fill="var(--fill-0, #1E293B)" id="Vector_3" />
          <path d={svgPaths.p3329e9c0} fill="var(--fill-0, #1E293B)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Text28() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[94.623px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[47.5px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Retentions</p>
      </div>
    </div>
  );
}

function Container1048() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 pb-[28.932px] pt-[30.247px] px-[15.781px] top-0 w-[173.959px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-l-[1.315px] border-r-[1.315px] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <Icon42 />
      <Text28 />
    </div>
  );
}

function ContainerNegativeMargin6() {
  return (
    <div className="flex-[95.205_0_0] h-[147.781px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1048 />
      </div>
    </div>
  );
}

function Icon43() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g clipPath="url(#clip0_10_3722)" id="Icon">
          <path d={svgPaths.p2513ad20} fill="var(--fill-0, #1E293B)" id="Vector" />
          <path d={svgPaths.p21c48300} fill="var(--fill-0, #1E293B)" id="Vector_2" />
          <path d={svgPaths.p6c58200} fill="var(--fill-0, #1E293B)" id="Vector_3" />
          <path d={svgPaths.p24a94c00} fill="var(--fill-0, #1E293B)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_10_3722">
            <rect fill="white" height="50.6301" width="50.6301" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[64.418px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[32.5px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Players</p>
      </div>
    </div>
  );
}

function Container1049() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 pb-[28.932px] pt-[30.247px] px-[15.781px] top-0 w-[173.938px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-l-[1.315px] border-r-[1.315px] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <Icon43 />
      <Text29 />
    </div>
  );
}

function ContainerNegativeMargin7() {
  return (
    <div className="flex-[95.193_0_0] h-[147.781px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1049 />
      </div>
    </div>
  );
}

function Icon44() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p39dcfcc0} fill="var(--fill-0, #1E293B)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Text30() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[76.623px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[38.5px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">Features</p>
      </div>
    </div>
  );
}

function Container1050() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 pb-[28.932px] pt-[30.247px] px-[15.781px] top-0 w-[173.959px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-l-[1.315px] border-r-[1.315px] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <Icon44 />
      <Text30 />
    </div>
  );
}

function ContainerNegativeMargin8() {
  return (
    <div className="flex-[95.205_0_0] h-[147.781px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1050 />
      </div>
    </div>
  );
}

function Icon45() {
  return (
    <div className="relative shrink-0 size-[50.63px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.6301 50.6301">
        <g id="Icon">
          <path d={svgPaths.p37330000} fill="var(--fill-0, #253751)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Text31() {
  return (
    <div className="h-[23.507px] relative shrink-0 w-[122.445px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[23.507px] left-[61.5px] not-italic text-[#1e293b] text-[18.082px] text-center top-0 tracking-[0.1808px] whitespace-nowrap">{`Bugs & Issues`}</p>
      </div>
    </div>
  );
}

function Container1051() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.466px] items-center left-0 pb-[28.932px] pt-[30.247px] px-[15.781px] top-0 w-[173.938px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-l-[1.315px] border-r-[1.315px] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <Icon45 />
      <Text31 />
    </div>
  );
}

function ContainerNegativeMargin9() {
  return (
    <div className="flex-[95.193_0_0] h-[147.781px] min-w-px relative" data-name="Container (negative margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1051 />
      </div>
    </div>
  );
}

function Container1046() {
  return (
    <div className="relative shrink-0 w-[860.692px]" data-name="Container">
      <div aria-hidden className="absolute border-[#f0f0f5] border-solid border-t-[1.315px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[1.315px] relative size-full">
        <ContainerNegativeMargin5 />
        <ContainerNegativeMargin6 />
        <ContainerNegativeMargin7 />
        <ContainerNegativeMargin8 />
        <ContainerNegativeMargin9 />
      </div>
    </div>
  );
}

function Container1039() {
  return (
    <div className="h-[335.671px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[36.164px] relative size-full">
        <Container1040 />
        <Container1046 />
      </div>
    </div>
  );
}

function Container1037() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1038 />
        <Container1039 />
      </div>
    </div>
  );
}

function Container1025() {
  return (
    <div className="relative shrink-0 w-[860.692px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[72.329px] items-start relative size-full">
        <Container1026 />
        <Container1037 />
      </div>
    </div>
  );
}

function Container1021() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[168px] items-start relative size-full">
        <Container1022 />
        <Container1025 />
      </div>
    </div>
  );
}

function Container1019() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[72.972px] items-start px-[116.756px] relative size-full">
        <Container1020 />
        <Container1021 />
      </div>
    </div>
  );
}

function App3() {
  return (
    <div className="bg-white content-stretch flex h-[1070px] items-center justify-center overflow-clip relative shrink-0 w-[1920px]" data-name="App">
      <Container1019 />
    </div>
  );
}

function Container1053() {
  return (
    <div className="relative shrink-0 w-[581.268px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Segoe_UI:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[0px] tracking-[1.6174px] whitespace-nowrap">
          <span className="leading-[30.325px] text-[#3200ff] text-[27px]">07</span>
          <span className="leading-[30.325px] text-[27px]">{` / DASHBOARD`}</span>
        </p>
      </div>
    </div>
  );
}

function Container1052() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container1053 />
    </div>
  );
}

function Text32() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[88px] whitespace-pre" dir="auto">
          <span className="leading-[85px]">
            Total
            <br aria-hidden />
          </span>
          <span className="leading-[85px] text-[#7b6cf5]">visibility</span>
          <span className="leading-[85px]">
            <br aria-hidden />
            {`from the `}
            <br aria-hidden />
            main screen
          </span>
        </p>
      </div>
    </div>
  );
}

function Container1054() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Text32 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[33px] items-start left-[56px] top-[190px] w-[581.268px]">
      <Container1052 />
      <Container1054 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute bg-white h-[163px] left-[316px] top-[1004px] w-[679px]">
      <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-light leading-[0] left-[16px] not-italic text-[#1e293b] text-[28px] top-0 w-[720px]">
        <span className="leading-[40.618px]">Pulse starts with a</span>
        <span className="font-['Inter',sans-serif] font-medium leading-[40.618px]">{` unified overview`}</span>
        <span className="leading-[40.618px]">{` of the game's health, allowing product teams to identify trends, anomalies, and opportunities`}</span>
        <span className="font-['Inter',sans-serif] font-medium leading-[40.618px]">{` without switching between multiple screens`}</span>
        <span className="leading-[40.618px]">.</span>
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute h-[1616px] left-[884px] overflow-clip top-[142px] w-[1036px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[59.36%] left-[13.56%] max-w-none top-[6.06%] w-[141.27%]" src={imgFrame37} />
      </div>
      <div className="absolute h-[581px] left-[211px] top-[954px] w-[825px]" data-name="image 29">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage29} />
      </div>
      <Frame13 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute h-[965px] left-[-388px] top-[683px] w-[1287px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[100.03%] left-0 max-w-none top-[-0.04%] w-[100.01%]" src={imgFrame38} />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[1807px] relative shrink-0 w-[1920px]">
      <div className="absolute h-[1132px] left-0 top-0 w-[1920px]" data-name="image 12" />
      <Frame17 />
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function Text33() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[41.71px] not-italic relative shrink-0 text-[#7b5cf6] text-[27.747px] tracking-[0.5549px] whitespace-nowrap">09</p>
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[41.71px] not-italic relative shrink-0 text-[var(--pulse-slash)] text-[27.747px] tracking-[0.5561px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text35() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[41.71px] not-italic relative shrink-0 text-[var(--pulse-ink)] text-[28px] tracking-[1.6px] whitespace-nowrap">DESIGN CONCEPTS</p>
      </div>
    </div>
  );
}

function Container1055() {
  return (
    <div className="bg-white content-stretch flex gap-[12.834px] items-center relative shrink-0" data-name="Container">
      <Text33 />
      <Text34 />
      <Text35 />
    </div>
  );
}

function Text36() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[var(--pulse-ink)] text-[92px] tracking-[-3.4326px] whitespace-pre" dir="auto">
          <span className="leading-[100px] text-[var(--pulse-accent)]">Primary</span>
          <span className="leading-[100px]">{` `}</span>
          <span className="leading-[100px] text-[var(--pulse-accent)]">KPI</span>
          <span className="leading-[100px]">
            {` `}
            <br aria-hidden />
            at a Glance
          </span>
        </p>
      </div>
    </div>
  );
}

function Container1056() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Text36 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Container1056 />
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[var(--pulse-ink)] text-[28px] tracking-[0.2768px] w-[720px]" dir="auto">
        <span className="leading-[48.444px]">{`The `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">highlighted KPI</span>
        <span className="leading-[48.444px]">{` gives Product Managers an `}</span>
        <span className="font-['Inter',sans-serif] font-bold leading-[48.444px]">{`instant view `}</span>
        <span className="leading-[48.444px]">of player growth, helping them quickly assess product performance and identify trends.</span>
      </p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[44px] items-start left-0 pl-[153.68px] pr-[40px] top-[261px] w-[914px]">
      <Container1055 />
      <Frame16 />
    </div>
  );
}

function Frame3() {
  // 08 / Design Concepts — smaller screen that slides out like a drawer (see app/PulseKpiDrawer)
  return (
    <PulseKpiDrawer>
      <Frame15 />
    </PulseKpiDrawer>
  );
}

function Frame7() {
  return <div className="bg-[var(--pulse-dark)] h-px relative shrink-0 w-full" />;
}

function Container1057() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[1693px]" data-name="Container">
      <PulseLabel number={PULSE_SECTION.retentions} text="Retentions" desktop dark />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[340px] items-start justify-center left-0 overflow-clip pt-[64px] px-[86px] top-[42px] w-[1920px]">
      <Container1057 />
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] min-w-full not-italic relative shrink-0 text-[92px] text-center text-white tracking-[-3.4326px] w-[min-content] whitespace-pre-wrap" dir="auto">
        <span className="leading-[100px]">
          {`Understand what keeps players `}
          <br aria-hidden />
        </span>
        <span className="leading-[100px] text-[#aa96fc]">coming back</span>
        <span className="leading-[100px]">{` for more`}</span>
      </p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[356px] items-start min-w-px relative">
      <Frame4 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex h-[1623px] items-start justify-center relative shrink-0 w-full">
      <EnlargeableImage src={imgFrame39} aspect={1920 / 1732} label="Pulse Retentions screen on a tablet" style={{ position: "absolute", inset: 0 }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame39} />
      </EnlargeableImage>
      <Frame11 />
    </div>
  );
}

function Text37() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[41.71px] not-italic relative shrink-0 text-[#7b5cf6] text-[27.747px] tracking-[0.5549px] whitespace-nowrap">11</p>
      </div>
    </div>
  );
}

function Text38() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[41.71px] not-italic relative shrink-0 text-[var(--pulse-slash)] text-[27.747px] tracking-[0.5561px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text39() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[41.71px] not-italic relative shrink-0 text-[var(--pulse-ink)] text-[28px] tracking-[1.6px] whitespace-nowrap">REVENUE</p>
      </div>
    </div>
  );
}

function Container1058() {
  return (
    <div className="bg-white content-stretch flex gap-[12.834px] items-center relative shrink-0 w-[418px]" data-name="Container">
      <Text37 />
      <Text38 />
      <Text39 />
    </div>
  );
}

function Text40() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[var(--pulse-ink)] text-[0px] tracking-[-3.4326px] w-[620px]" dir="auto">
          <span className="leading-[100px] text-[92px]">
            Revenue
            <br aria-hidden />
            {`Fuels `}
          </span>
          <span className="leading-[100px] text-[var(--pulse-accent)] text-[92px]">Growth</span>
        </p>
      </div>
    </div>
  );
}

function Container1059() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Text40 />
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-normal leading-[48.444px] not-italic relative shrink-0 text-[var(--pulse-ink)] text-[28px] tracking-[0.2768px] whitespace-nowrap" dir="auto">
        How players turn engagement
        <br aria-hidden />
        into revenue
      </p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[44px] items-start left-0 pl-[153.68px] pr-[80px] py-[10px] top-[285.5px] w-[860px]">
      <Container1058 />
      <Container1059 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex h-[953px] items-center relative shrink-0 w-[1223px]">
      <Frame14 />
    </div>
  );
}

function Text41() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[36.024px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-medium leading-[41.71px] left-0 not-italic text-[#7b5cf6] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">05</p>
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[10.448px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.71px] left-0 not-italic text-[#3a3a5c] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">/</p>
      </div>
    </div>
  );
}

function Text43() {
  return (
    <div className="h-[41.821px] relative shrink-0 w-[110.788px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter',sans-serif] font-normal leading-[41.71px] left-0 not-italic text-[#0c0c1a] text-[27.807px] top-[0.97px] tracking-[0.5561px] whitespace-nowrap">DESIGN CONCEPTS</p>
      </div>
    </div>
  );
}

function Container1060() {
  return (
    <div className="bg-white content-stretch flex gap-[12.834px] h-[99px] items-center px-[47px] relative shrink-0 w-[418px]" data-name="Container">
      <Text41 />
      <Text42 />
      <Text43 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[var(--pulse-dark)] content-stretch shadow-[-320px_-525px_123px_rgba(197,17,232,0.01),-180px_-295px_103.5px_rgba(197,17,232,0.05),-80px_-131px_77px_rgba(197,17,232,0.09),-20px_-33px_42.5px_rgba(197,17,232,0.1)] isolate flex flex-col gap-[10px] h-[1571px] items-center justify-center p-[10px] relative shrink-0 w-[1920px]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter',sans-serif] font-extrabold leading-[0] left-[1006px] not-italic text-[92px] text-center text-white top-[360px] tracking-[-3.4326px] whitespace-pre" dir="auto">
        <span className="leading-[100px]">{`See which `}</span>
        <span className="leading-[100px] text-[#aa96fc]">screens</span>
        <span className="leading-[100px]">
          {` `}
          <br aria-hidden />
          players play the most
        </span>
      </p>
      <div className="absolute left-[431px] top-[653px]">
        {/* original screenshot in the shared premium tablet frame (app/PulsePopularScreens) */}
        <PopularScreensDevice width={1094} />
      </div>
      <div className="absolute left-[1006px] top-[291px] -translate-x-1/2">
        <PulseLabel number={PULSE_SECTION.features} text="Features" desktop dark />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute h-[1299px] left-[1090px] top-[-130px] w-[830px]">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFrame49} />
    </div>
  );
}

function Frame19() {
  // 10 / Revenue uses the shared drawer (app/PulseRevenueDrawer); its section is 1060 tall (was 953)
  return (
    <div className="content-stretch flex flex-col h-[3422px] items-start relative shrink-0 w-full">
      <PulseRevenueDrawer>
        <Frame14 />
      </PulseRevenueDrawer>
      <Frame5 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#05081d] content-stretch flex items-center justify-center left-[calc(50%+0.5px)] top-[273px]">
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white whitespace-nowrap" dir="auto">
        <span className="leading-[153.883px] text-[110px]">{`Thank you for `}</span>
        <span className="leading-[153.883px] text-[var(--pulse-accent-on-dark)] text-[110px]">scroling</span>
      </p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute h-[791px] left-0 top-[14362px] w-[1920px]">
      <div className="absolute h-[791px] left-0 top-0 w-[1920px]" data-name="image 30">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[136.66%] left-[-0.02%] max-w-none top-[-20.23%] w-[100.04%]" src={imgImage30} />
        </div>
      </div>
      <Frame20 />
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Desktop">
      <MainContent />
      <CreateWireframesForApp />
      <PulseMyRoleDesktop />
      <Container1 />
      <PulseCompetitorsDesktop />
      <PulseInterviewsDesktop />
      <PulseKeyInsightsDesktop />
      <Container8 />
      <PulseDashboardDesktop />
      <Frame3 />
      <Frame7 />
      <Frame10 />
      <Frame19 />
      <Frame21 />
    </div>
  );
}