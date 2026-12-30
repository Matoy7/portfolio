import { CurioDemoMobile } from "@/app/CurioDemoSection";
import svgPaths from "./svg-plldh6moh1";
import imgContainer from "./fbbc92639fa15cf59f05c24e9e14ffc983e783ed.png";
import imgImageCurioAppMockup from "./529ad3cfe58aab9c9add0ed7f3208e3c7cdc7a92.png";
import imgFrame134 from "./f70d5818bf33df8ad5ce7d68559ef2ee32338bdd.png";
import imgFrame143 from "./7b0a7f1180f3b4f8af29429acfb952135e99bfab.png";
import imgImageDanaSharaCurioUser from "./7af0b0d4c57b9425187030e67df69e2cc319d596.png";
import imgCatalogSection from "./335923626879c23a15ce159634a8f46411e6e567.png";
import imgImage from "./ab748f8930d4532186a921dec87de8d419b55d05.png";

function ImageCurioAppMockup() {
  return (
    <div className="h-full max-w-[270px] relative shrink-0 w-[270px]" data-name="Image (Curio app mockup)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageCurioAppMockup} />
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute h-[20px] left-0 rounded-[20px] top-[420px] w-[207px]">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame134} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[10px] relative size-full">
        <p className="[word-break:break-word] absolute font-['Quicksand',sans-serif] font-semibold leading-[normal] left-0 text-[#1a2540] text-[16px] top-0 tracking-[-0.5px] whitespace-nowrap" dir="auto">
          Case Study by Yotam Eliraz
        </p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[449.156px] relative shrink-0 w-[375px]" data-name="Container">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-112.59%] max-w-none top-[14.57%] w-[216.34%]" src={imgContainer} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center pt-[8px] relative size-full">
        <ImageCurioAppMockup />
        <Frame42 />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="bg-gradient-to-b from-white h-[439px] relative shrink-0 to-[#999] w-full" data-name="Hero">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container />
      </div>
    </div>
  );
}

function MainProblem1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="MainProblem">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="MainProblem">
          <path d={svgPaths.p2a105280} id="Vector" stroke="var(--stroke-0, #1E3A5F)" strokeWidth="1.2" />
          <path d="M8 5V9" id="Vector_2" stroke="var(--stroke-0, #1E3A5F)" strokeLinecap="round" strokeWidth="1.2" />
          <path d={svgPaths.p2e01ea00} fill="var(--fill-0, #1E3A5F)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function SectionLabel() {
  return (
    <div className="absolute bg-[#fbd27c] content-stretch flex gap-[8px] h-[36px] items-center left-0 px-[16px] py-[8px] rounded-[33554400px] top-0" data-name="SectionLabel">
      <MainProblem1 />
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e3a5f] text-[18px] whitespace-nowrap">Main problem</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <SectionLabel />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#0d245b] text-[0px] tracking-[-0.5px] w-[327px]">
          <span className="leading-[normal] text-[22px]">Parents often struggle</span>
          <span className="leading-[normal] text-[22px]">
            <br aria-hidden />
          </span>
          <span className="leading-[normal] text-[22px]">{`in finding the `}</span>
          <span className="leading-[normal] text-[#3478a9] text-[22px]">right toys</span>
        </p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-normal leading-[0] relative shrink-0 text-[#1e3a5f] text-[0px] w-[327px]">
          <span className="leading-[25.6px] text-[16px]">{`Parents are often `}</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[25.6px] text-[16px]">struggle to identify</span>
          <span className="leading-[25.6px] text-[16px]">{` which options are truly educational, age appropriate, and worth their investment.`}</span>
        </p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container2 />
        <Heading2 />
        <Paragraph />
      </div>
    </div>
  );
}

function MainProblem() {
  return (
    <div className="h-[343px] relative shrink-0 w-full" data-name="MainProblem">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[24px] py-[48px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function ImageDanaSharaCurioUser() {
  return (
    <div className="h-[268px] relative shrink-0 w-full" data-name="Image (Dana Shara, Curio user)">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[166.49%] left-[2.86%] max-w-none top-[-21.05%] w-[104.46%]" src={imgImageDanaSharaCurioUser} />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageDanaSharaCurioUser />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute left-[24px] top-[36px] w-[327px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-normal leading-[0] relative shrink-0 text-[#0d245b] text-[0px] tracking-[-0.5px] w-[327px]">
          <span className="leading-[30.25px] text-[20px]">{`I want to know which toys will help my child to `}</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[30.25px] text-[#3478a9] text-[20px]">learn and grow</span>
          <span className="leading-[30.25px] text-[20px]">{` without spending hours researching every option.`}</span>
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-bold leading-[22.5px] relative shrink-0 text-[#1e3a5f] text-[15px] whitespace-nowrap">Dana Shara</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="opacity-70 relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#1e3a5f] text-[14px] whitespace-nowrap">Mom of 2, Kfar Saba</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[64px] left-[24px] top-[157px] w-[327px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[20px] relative size-full">
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[257px] relative shrink-0 w-[375px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[48px] pt-[24px] px-[24px] relative size-full">
        <p className="[word-break:break-word] absolute font-['serif',sans-serif] font-normal leading-[56.032px] left-[22px] not-italic text-[111.369px] text-[rgba(251,210,124,0.5)] top-[30px] tracking-[-0.9745px] whitespace-nowrap">“</p>
        <Heading3 />
        <Container5 />
      </div>
    </div>
  );
}

function UserQuote() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="UserQuote">
      <Container3 />
      <Container4 />
    </div>
  );
}

function OurSolution1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="OurSolution">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="OurSolution">
          <path d={svgPaths.p17a4da00} id="Vector" stroke="var(--stroke-0, #1E3A5F)" strokeWidth="1.1" />
          <path d={svgPaths.p3fe9280} id="Vector_2" stroke="var(--stroke-0, #1E3A5F)" strokeLinecap="round" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

function SectionLabel1() {
  return (
    <div className="absolute bg-[#a0cfee] content-stretch flex gap-[8px] h-[36px] items-center left-0 px-[16px] py-[8px] rounded-[33554400px] top-0" data-name="SectionLabel">
      <OurSolution1 />
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e3a5f] text-[18px] whitespace-nowrap">Our Solution</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <SectionLabel1 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#0d245b] text-[0px] tracking-[-0.5px] w-[327px]">
          <span className="leading-[normal] text-[22px]">{`Smart toy discovery, `}</span>
          <span className="leading-[normal] text-[#3478a9] text-[22px]">personalized</span>
          <span className="leading-[normal] text-[22px]">{` for every child`}</span>
        </p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-normal leading-[0] relative shrink-0 text-[#1e3a5f] text-[0px] w-[327px]">
          <span className="leading-[25.6px] text-[16px]">{`Curio helps parents `}</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[25.6px] text-[16px]">quickly</span>
          <span className="leading-[25.6px] text-[16px]">{` find educational toys `}</span>
          <span className="font-['Quicksand',sans-serif] font-bold leading-[25.6px] text-[16px]">tailored</span>
          <span className="leading-[25.6px] text-[16px]">{` to their child's age, interests, and developmental needs.`}</span>
        </p>
      </div>
    </div>
  );
}

function OurSolution() {
  return (
    <div className="relative shrink-0 w-full" data-name="OurSolution">
      <div className="content-stretch flex flex-col items-start pb-[48px] px-[24px] relative size-full">
        <Container6 />
        <Heading4 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="relative shrink-0 w-full">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame143} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <MainProblem />
        <UserQuote />
        <OurSolution />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex h-[27.995px] items-start relative shrink-0 w-[332.005px]" data-name="Heading 2">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Quicksand',sans-serif] font-semibold leading-[28px] min-w-px relative text-[#12243e] text-[20px] text-center">What Curio Offers</p>
    </div>
  );
}

function ShieldCheck1StreamlineUltimate() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Shield-Check-1--Streamline-Ultimate 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Shield-Check-1--Streamline-Ultimate 1">
          <path d={svgPaths.p1b9d9340} fill="var(--fill-0, #E3E3E3)" id="Vector" />
          <path d={svgPaths.p377c3a80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1b9d9340} id="Vector_3" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p33e5480} fill="var(--fill-0, #78EB7B)" id="Vector_4" />
          <path d={svgPaths.p2a9c2a40} fill="var(--fill-0, #C9F7CA)" id="Vector_5" />
          <path d={svgPaths.p97fe980} id="Vector_6" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p2fccfb00} id="Vector_7" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function FeatureCard() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-center justify-center px-[32px] py-[16px] relative rounded-[9999px] shrink-0 size-[100px]" data-name="FeatureCard">
      <ShieldCheck1StreamlineUltimate />
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-bold leading-[15.389px] relative shrink-0 text-[#12243e] text-[13.85px] text-center whitespace-pre">
        {`Safety `}
        <br aria-hidden />
        First
      </p>
    </div>
  );
}

function AwardRibbonStar1StreamlineUltimate() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Award-Ribbon-Star-1--Streamline-Ultimate 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Award-Ribbon-Star-1--Streamline-Ultimate 1">
          <path d={svgPaths.p1a9de580} fill="var(--fill-0, #66E1FF)" id="Vector" />
          <path d={svgPaths.p1a9de580} id="Vector_2" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p2beaa1c0} fill="var(--fill-0, #66E1FF)" id="Vector_3" />
          <path d={svgPaths.p2beaa1c0} id="Vector_4" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p33c05a00} fill="var(--fill-0, #FFEF5E)" id="Vector_5" />
          <path d={svgPaths.p21045b00} fill="var(--fill-0, #FFF9BF)" id="Vector_6" />
          <path d={svgPaths.p33c05a00} id="Vector_7" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1d9cda00} fill="var(--fill-0, white)" id="Vector_8" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function FeatureCard1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-center justify-center px-[32px] py-[16px] relative rounded-[9999px] shrink-0 size-[100px]" data-name="FeatureCard">
      <AwardRibbonStar1StreamlineUltimate />
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-bold leading-[15.389px] relative shrink-0 text-[#12243e] text-[13.85px] text-center whitespace-pre">
        {`Handpick `}
        <br aria-hidden />
        Toys
      </p>
    </div>
  );
}

function DeliveryTruckCargoStreamlineUltimate() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Delivery-Truck-Cargo--Streamline-Ultimate 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Delivery-Truck-Cargo--Streamline-Ultimate 1">
          <path d={svgPaths.pdfcc800} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p12fe1800} fill="var(--fill-0, #66E1FF)" id="Vector_2" />
          <path d={svgPaths.p35fe5500} fill="var(--fill-0, #C2F3FF)" id="Vector_3" />
          <path d={svgPaths.p28ae9b80} fill="var(--fill-0, #FF808C)" id="Vector_4" />
          <path d={svgPaths.p17b82580} fill="var(--fill-0, #E3E3E3)" id="Vector_5" />
          <path d={svgPaths.p2bcb9100} fill="var(--fill-0, #FFBFC5)" id="Vector_6" />
          <path d={svgPaths.p3ac05700} fill="var(--fill-0, #FFBC44)" id="Vector_7" />
          <path d={svgPaths.pac2aa00} fill="var(--fill-0, #FFBC44)" id="Vector_8" />
          <path d={svgPaths.pd094d00} fill="var(--fill-0, #FFBC44)" id="Vector_9" />
          <path d={svgPaths.p2ba07480} fill="var(--fill-0, #808080)" id="Vector_10" />
          <path d={svgPaths.p23f22800} fill="var(--fill-0, #808080)" id="Vector_11" />
          <path d="M17.2854 25.8902H14.4163" id="Vector_12" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p36cc9300} id="Vector_13" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34.4992 24.4555H32.3473" id="Vector_14" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3f1fad00} id="Vector_15" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.50513 15.8483H10.1125" id="Vector_16" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.80884 15.8483V20.1519" id="Vector_17" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p29ff9800} id="Vector_18" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11.5466 10.11V12.9791" id="Vector_19" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.1126 15.8483V20.8692" id="Vector_20" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p238ead40} id="Vector_21" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p33bd4980} id="Vector_22" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p2ba07480} id="Vector_23" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p23f22800} id="Vector_24" stroke="var(--stroke-0, #191919)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function FeatureCard2() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-center justify-center px-[32.317px] py-[18.467px] relative rounded-[9999px] shrink-0 size-[100px]" data-name="FeatureCard">
      <DeliveryTruckCargoStreamlineUltimate />
      <p className="[word-break:break-word] font-['Quicksand',sans-serif] font-bold leading-[15.389px] relative shrink-0 text-[#12243e] text-[13.85px] text-center whitespace-pre">
        {`Rent `}
        <br aria-hidden />
        Model
      </p>
    </div>
  );
}

function Trust1() {
  return (
    <div className="content-start flex flex-wrap gap-[0px_32px] items-start justify-center relative shrink-0" data-name="Trust">
      <FeatureCard />
      <FeatureCard1 />
      <FeatureCard2 />
    </div>
  );
}

function Trust() {
  return (
    <div className="bg-[#c5e6f1] content-stretch flex flex-col gap-[24px] items-center justify-center py-[40px] relative shrink-0 w-full" data-name="Trust">
      <Heading5 />
      <Trust1 />
    </div>
  );
}

function ContainerMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Trust />
      </div>
    </div>
  );
}

function WhatCurioOffers() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="WhatCurioOffers">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <ContainerMargin />
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[203.097px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[22.071px] relative shrink-0 w-[147.142px]" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Nunito',sans-serif] font-black leading-[21.737px] relative shrink-0 text-[#2d415f] text-[16.932px] text-center whitespace-nowrap">Order Confirmed!</p>
      </div>
    </div>
  );
}



export default function App() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="App">
      <Hero />
      <Frame48 />
      <WhatCurioOffers />
      <CurioDemoMobile bg={imgCatalogSection} />
    </div>
  );
}