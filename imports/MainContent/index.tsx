import { CurioHeroFit } from "@/app/CurioHeroFit";
import { CurioDemoDesktop } from "@/app/CurioDemoSection";
import decorHero from "@/imports/CurioDecor/curio-decor-hero-d.webp";
import decorHeroSvg from "@/imports/CurioDecor/curio-decor-hero-d.svg";
import decorSolution from "@/imports/CurioDecor/curio-decor-solution-d.json";
import { CurioDecor } from "@/app/CurioDecor";
import { ScrollPin, SequenceFrames } from "@/app/CurioScrollSequence";
import danaFrame1 from "@/imports/CurioDecor/curio-decor-dana-1.webp";
import danaFrame2 from "@/imports/CurioDecor/curio-decor-dana-2.webp";
import danaFrame3 from "@/imports/CurioDecor/curio-decor-dana-3.webp";
import svgPaths from "./svg-ty8cwiye9b";
import imgMocup1231 from "./529ad3cfe58aab9c9add0ed7f3208e3c7cdc7a92.png";

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[620px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#0d245b] text-[0px] tracking-[-1.12px] w-[812px]" dir="auto">
        <span className="leading-[85px] text-[84px]">{`Give your child the `}</span>
        <span className="leading-[85px] text-[#256f98] text-[84px]">learning experiences</span>
        <span className="leading-[85px] text-[84px]">{` `}</span>
        <span className="leading-[85px] text-[84px]">they</span>
        <span className="leading-[85px] text-[84px]">{` deserve`}</span>
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#1e3a5f] text-[30px] w-[650px]">Educational toy platform focused on growth, learning and play.</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="ch-copy absolute content-stretch flex flex-col gap-[24px] items-start left-[772px] top-[473px]">
      <Heading1 />
      <Paragraph />
    </div>
  );
}

function Frame78() {
  return (
    <CurioHeroFit layers={[decorHero, decorHeroSvg]}>
      <Frame9 />
      <p className="ch-credit [word-break:break-word] absolute font-['Quicksand',sans-serif] font-medium leading-[normal] left-[772px] text-[#1e3a5f] text-[25px] top-[956px] whitespace-nowrap" dir="auto">
        UX UI • Curio E Commerce • Yotam Eliraz
      </p>
      <div className="ch-phone absolute h-[709px] left-[264px] top-[362px] w-[434px]" data-name="MOCUP 123 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMocup1231} />
      </div>
    </CurioHeroFit>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.0001 30.0001">
        <g id="Icon">
          <path d={svgPaths.p2c660f00} id="Vector" stroke="var(--stroke-0, #1E3A5F)" strokeWidth="2.25001" />
          <path d="M15 9.3749V16.8749" id="Vector_2" stroke="var(--stroke-0, #1E3A5F)" strokeLinecap="round" strokeWidth="2.25001" />
          <path d={svgPaths.p1551a600} fill="var(--fill-0, #1E3A5F)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-medium leading-[28.056px] relative shrink-0 text-[#1e3a5f] text-[30px] whitespace-nowrap">Main problem</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#fbd27c] content-stretch flex gap-[11.222px] h-[61px] items-center justify-center px-[33.667px] py-[11.222px] relative rounded-[47069368px] shrink-0" data-name="Container">
      <Icon />
      <Text />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[620px] relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] font-['Inter',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[#0d245b] text-[0px] tracking-[-1.12px] whitespace-nowrap">
        <p className="font-['Quicksand',sans-serif] font-semibold leading-[85px] mb-0 text-[92px]">Parent often struggle</p>
        <p className="text-[92px]">
          <span className="font-['Quicksand',sans-serif] font-semibold leading-[85px]">{`in finding the `}</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[85px] text-[#3478a9]">right</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[85px]">{` `}</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[85px] text-[#3478a9]">toys</span>
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-medium leading-[0] relative shrink-0 text-[#1e3a5f] text-[0px] w-[1027px]">
        <span className="leading-[normal] text-[20px]">{`Parents are often `}</span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[normal] text-[20px]">overwhelmed</span>
        <span className="leading-[normal] text-[20px]">{` by the `}</span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[normal] text-[20px]">{`huge variety of toys `}</span>
        <span className="leading-[normal] text-[20px]">{`available today. Many `}</span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[normal] text-[20px]">struggle to identify</span>
        <span className="leading-[normal] text-[20px]">{` which options are truly educational, age appropriate, and worth their investment.`}</span>
      </p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Heading2 />
      <Paragraph1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute left-[120px] top-[227px] w-[1680px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container1 />
        <Frame10 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[120px] relative size-full">
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function MainProblem() {
  return (
    <div className="content-stretch flex flex-col h-[662px] items-start justify-center overflow-clip relative shrink-0 w-[1920px]" data-name="Main problem">
      <Container />
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[745px] relative shrink-0 w-[696.269px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" data-motion="illustration">
        {/* scroll sequence: examining the toy → reaching for the mug → lifting it */}
        <SequenceFrames frames={[danaFrame1, danaFrame2, danaFrame3]} className="absolute h-full left-[0.49%] max-w-none top-[0.03%] w-[95.5%]" />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#0d245b] text-[0px] tracking-[-1.12px] w-[664px] whitespace-pre-wrap">
        <p className="font-['Quicksand',sans-serif] font-normal leading-[59px] mb-0 text-[50px] tracking-[-1.68px]">{`I want to know which toys `}</p>
        <p className="font-['Quicksand',sans-serif] font-normal leading-[59px] mb-0 text-[50px] tracking-[-1.68px]">will help my child to</p>
        <p className="font-['Quicksand',sans-serif] font-bold leading-[59px] mb-0 text-[#3478a9] text-[50px] tracking-[-1.68px]">learn and grow</p>
        <p className="font-['Quicksand',sans-serif] font-normal leading-[59px] mb-0 text-[50px] tracking-[-1.68px]">without spending hours</p>
        <p className="font-['Quicksand',sans-serif] font-normal leading-[59px] text-[50px] tracking-[-1.68px]">researching every option.</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-start max-w-[420px] not-italic relative shrink-0 w-full whitespace-nowrap" data-name="Paragraph">
      <p className="font-['Inter',sans-serif] font-normal leading-[0] relative shrink-0 text-[#0d245b] text-[0px]" dir="auto">
        <span className="font-['Quicksand',sans-serif] font-bold leading-[24.5px] text-[20px]">Dana Shara</span>
        <span className="font-['Quicksand',sans-serif] font-normal leading-[24.5px] text-[20px]">
          <br aria-hidden />
          Mom of 2, Kfar Saba
        </span>
      </p>
      <p className="absolute font-['serif',sans-serif] font-normal leading-[141.028px] left-[-24px] text-[280.304px] text-[rgba(251,210,124,0.5)] top-[-348.5px] tracking-[-2.4527px]">“</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[716px] items-start justify-center left-[791px] px-[40px] top-[138px] w-[1004px]">
      <Heading3 />
      <Paragraph2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-[809px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[102px] items-center pr-[118px] relative size-full">
          <Frame5 />
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

/** the quote row, held in place while the Dana image sequence plays */
function Frame4Pinned() {
  return (
    <ScrollPin height={809} varHost='[data-name="Main content"]'>
      <Frame4 />
    </ScrollPin>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[31.666px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.6661 31.6661">
        <g id="Icon">
          <path d={svgPaths.p361af400} id="Vector" stroke="var(--stroke-0, #1E3A5F)" strokeWidth="2.37495" />
          <g id="ant-design:bulb-outlined">
            <path d={svgPaths.p2048271} fill="var(--fill-0, #1E3A5F)" id="Vector_2" stroke="var(--stroke-0, #1E3A5F)" strokeWidth="0.223525" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-medium leading-[28.333px] relative shrink-0 text-[#1e3a5f] text-[30px] whitespace-nowrap">Our Solution</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#a0cfee] h-[61px] relative rounded-[47535400px] shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.333px] items-center px-[34px] py-[11.333px] relative size-full">
        <Icon1 />
        <Text1 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[620px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="[word-break:break-word] font-['Inter',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#0d245b] text-[0px] tracking-[-1.12px] whitespace-pre" dir="auto">
        <span className="font-['Quicksand',sans-serif] font-semibold leading-[85px] text-[92px]">
          {`Smart toy discovery, `}
          <br aria-hidden />
        </span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[85px] text-[#3478a9] text-[92px]">personalized</span>
        <span className="font-['Quicksand',sans-serif] font-semibold leading-[85px] text-[92px]">{` for every child`}</span>
      </p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[420px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-medium leading-[0] relative shrink-0 text-[#1e3a5f] text-[0px] w-[849px]">
        <span className="leading-[normal] text-[20px]">{`Curio helps parents `}</span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[normal] text-[20px]">quickly</span>
        <span className="leading-[normal] text-[20px]">{` find educational toys `}</span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[normal] text-[20px]">tailored</span>
        <span className="leading-[normal] text-[20px]">{` to their child’s age, interests, and developmental needs, making `}</span>
        <span className="font-['Quicksand',sans-serif] font-bold leading-[normal] text-[20px]">confident decisions</span>
        <span className="leading-[normal] text-[20px]">{` easier and faster.`}</span>
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Heading4 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[517px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center px-[120px] relative size-full">
          <Container3 />
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function MainProblem1() {
  return (
    <div className="content-stretch flex flex-col h-[626px] items-start justify-center overflow-clip relative shrink-0 w-[1920px]" data-name="Main problem">
      <Container2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-end relative shrink-0">
      <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#fdf2eb]">
        <CurioDecor data={decorSolution} fit="stretch" className="absolute left-0 max-w-none w-full" style={{ top: -69.19, height: 2466.48 }} shiftFrom={881.7} shiftScale={0.57248} />
      </div>
      <MainProblem />
      <Frame4Pinned />
      <MainProblem1 />
    </div>
  );
}

function OurSolution() {
  return (
    <div className="bg-[#d2e1ff] content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Our Solution">
      <Frame3 />
      <CurioDemoDesktop heading="Try it yourself" />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[29.148px] relative shrink-0 w-[194.322px]" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Nunito',sans-serif] font-black leading-[28.707px] relative shrink-0 text-[#2d415f] text-[22.361px] text-center whitespace-nowrap">Order Confirmed!</p>
      </div>
    </div>
  );
}


export default function MainContent() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="Main content">
      <Frame78 />
      <OurSolution />
    </div>
  );
}