import svgPaths from "./svg-2r55b5kser";
import imgImage56 from "./7e33a3f47864f4a92cd0cabd838a401afb8a9924.png";

function InfoLine() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[8px] items-start leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px]" data-name="Info line">
      <p className="relative shrink-0">название моего проекта</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">создана 31 марта</p>
    </div>
  );
}

function Name() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Name">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-[min-content]">История возникновения Древнего Рима и его развитие с течением времени</p>
      <InfoLine />
    </div>
  );
}

function TextWrapper() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">25</p>
    </div>
  );
}

function ButtonGroup() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Button group">
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="headphones">
          <div className="absolute inset-[4.17%_12.5%_16.67%_12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15.8333">
              <path d={svgPaths.p2545bf00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="wallet-bifold-outline">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p3d787580} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper />
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-name="Buttons">
      <ButtonGroup />
      <div className="bg-[#f2f6f8] content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="dots-grid">
          <div className="absolute inset-[16.67%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
              <path d={svgPaths.p3854a880} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-center min-w-px relative" data-name="Content">
      <Name />
      <Buttons />
    </div>
  );
}

function Divider() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <div className="absolute inset-[0_-1px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 44">
          <g id="Divider">
            <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x1="0.500002" x2="0.5" y1="2.18557e-08" y2="44" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Divider1() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <div className="absolute inset-[0_-1px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 44">
          <g id="Divider">
            <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x1="0.500002" x2="0.5" y1="2.18557e-08" y2="44" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Navigation Bar">
      <div className="content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[12px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0" data-name="Select Tab">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
          <div className="absolute inset-[16.67%_3.33%_16.67%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.6667 13.3333">
              <path d={svgPaths.p49fa380} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] whitespace-nowrap">Материалы и работы</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider />
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center pl-[20px] pr-[12px] py-[12px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0" data-name="Select Tab">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
          <div className="absolute inset-[4.26%_12.5%_12.5%_12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.6488">
              <path d={svgPaths.p2fcdc480} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] whitespace-nowrap">Текстовая работа</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close Button">
          <div className="absolute inset-[20.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
              <path d={svgPaths.p3599e800} fill="var(--fill-0, #7A7F82)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider1 />
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0 w-0" data-name="Divider" />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f2f6f8] flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[20px] pt-[32px] px-[32px] relative size-full">
          <div className="bg-white flex-[1_0_0] min-h-px relative rounded-[20px] w-full" data-name="File Preview">
            <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[10px] items-center justify-center p-[64px] relative size-full">
                <div className="relative shrink-0 size-[178px]" data-name="image 56">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage56} />
                </div>
                <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-full not-italic relative shrink-0 text-[#7a7f82] text-[16px] text-center w-[min-content]">Здесь появится твоя работа</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextWrapper1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">Текстовый редактор</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0" data-name="Container">
      <div className="h-0 relative shrink-0 w-full">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <line id="Line 2" opacity="0" stroke="var(--stroke-0, #05C56B)" strokeWidth="3" x2="218" y1="-1.5" y2="-1.5" />
        </svg>
      </div>
      <div className="bg-white content-stretch flex items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="menu">
          <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 10">
              <path d={svgPaths.p27d71f00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper1 />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="down-chevron">
          <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
              <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 218 3">
            <line id="Line 1" stroke="var(--stroke-0, #05C56B)" strokeWidth="3" x2="218" y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Divider2() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <div className="absolute inset-[0_-1px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 60">
          <g id="Divider">
            <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x1="0.500003" x2="0.5" y1="2.18557e-08" y2="60" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Buttons1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Buttons">
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="left-top-arrow-u">
          <div className="absolute inset-[10.42%_16.67%_16.67%_16.67%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.5833">
              <path d={svgPaths.p125e2440} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="right-top-arrow-u">
          <div className="absolute inset-[10.42%_16.67%_16.67%_16.67%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.5833">
              <path d={svgPaths.pee90b80} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Divider3() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <div className="absolute inset-[0_-1px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 36">
          <g id="Divider">
            <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x1="0.500002" x2="0.5" y1="2.18557e-08" y2="36" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TextWrapper2() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Text Wrapper">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#202526] text-[14px] whitespace-nowrap">Open Sans</p>
        </div>
      </div>
    </div>
  );
}

function Divider4() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <div className="absolute inset-[0_-1px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 36">
          <g id="Divider">
            <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x1="0.500002" x2="0.5" y1="2.18557e-08" y2="36" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TextWrapper3() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Text Wrapper">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#202526] text-[14px] whitespace-nowrap">Normal text</p>
        </div>
      </div>
    </div>
  );
}

function Divider5() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <div className="absolute inset-[0_-1px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 36">
          <g id="Divider">
            <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x1="0.500002" x2="0.5" y1="2.18557e-08" y2="36" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Buttons2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Buttons">
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="text-increase">
          <div className="absolute inset-[20.83%_4.17%_20.83%_4.13%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3417 11.6667">
              <path d={svgPaths.pe16e480} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="text-decrease">
          <div className="absolute inset-[20.83%_4.17%_20.83%_4.13%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3417 11.6667">
              <path d={svgPaths.p299a6c00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-bold">
          <div className="absolute bottom-1/4 left-[29.17%] right-[26.04%] top-[16.67%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.95833 11.6667">
              <path d={svgPaths.p1becd300} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-italic">
          <div className="absolute bottom-1/4 left-1/4 right-1/4 top-[16.67%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11.6667">
              <path d={svgPaths.p2b404f40} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-underline">
          <div className="absolute inset-[12.5%_20.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 15">
              <path d={svgPaths.p121c0e00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-strikethrough">
          <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 13.3333">
              <path d={svgPaths.p14bfe200} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="subscript-under">
          <div className="absolute inset-[16.67%_8.33%_16.67%_20.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.2667 13.3333">
              <path d={svgPaths.p305c9000} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="superscript-over">
          <div className="absolute bottom-1/4 left-[20.33%] right-[8.33%] top-[8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.2667 13.3333">
              <path d={svgPaths.p2f0d5300} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-color-text">
          <div className="absolute inset-[12.5%_8.33%_0_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 17.5">
              <path d={svgPaths.p26092d00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="colors">
          <div className="absolute inset-[10.31%_8.33%_12.5%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 15.4375">
              <path d={svgPaths.p6b20bf2} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="ink-marker">
          <div className="absolute inset-[12.5%_12.5%_8.38%_8.44%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.8125 15.8232">
              <path d={svgPaths.pcf7b00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Buttons3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-name="Buttons">
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-list-bulleted">
          <div className="absolute inset-[18.75%_12.5%_18.75%_10.42%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4167 12.5">
              <path d={svgPaths.p110ccb00} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-list-numbered">
          <div className="absolute inset-[16.67%_12.5%_16.67%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.8333 13.3333">
              <path d={svgPaths.pc65f700} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-align-left">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p24f63100} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-indent-increase">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p37da9d70} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-indent-decrease">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.pa0d9800} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-line-spacing">
          <div className="absolute inset-[14.58%_8.33%_14.58%_6.25%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0833 14.1667">
              <path d={svgPaths.p1d34e2b0} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="vertical-line-spacing">
          <div className="absolute inset-[9.47%_4.92%_4.92%_4.92%]" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0306 17.1216">
              <path d={svgPaths.p2aa30800} fill="var(--fill-0, #232323)" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="format-quote-close">
          <div className="absolute inset-[29.17%_20.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 8.33333">
              <path d={svgPaths.p398e180} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="code">
          <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 10">
              <path d={svgPaths.pdda8180} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="select-all">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
            <g id="Vector" />
          </svg>
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p21624c0} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px overflow-clip relative" data-name="Content">
        <Buttons1 />
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider3 />
        </div>
        <div className="content-stretch flex items-start min-w-[180px] relative shrink-0 w-[180px]" data-name="Dropdown Button">
          <div className="bg-white flex-[1_0_0] min-h-[36px] min-w-[36px] relative rounded-[8px]" data-name="Button">
            <div className="flex flex-row items-center justify-center min-h-[inherit] min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center min-h-[inherit] min-w-[inherit] p-[8px] relative size-full">
                <TextWrapper2 />
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="down-chevron">
                  <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                      <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #232323)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider4 />
        </div>
        <div className="content-stretch flex items-start min-w-[180px] relative shrink-0 w-[180px]" data-name="Dropdown Button">
          <div className="bg-white flex-[1_0_0] min-h-[36px] min-w-[36px] relative rounded-[8px]" data-name="Button">
            <div className="flex flex-row items-center justify-center min-h-[inherit] min-w-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center min-h-[inherit] min-w-[inherit] p-[8px] relative size-full">
                <TextWrapper3 />
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="down-chevron">
                  <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                      <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #232323)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider5 />
        </div>
        <Buttons2 />
        <div className="flex h-full items-center justify-center relative shrink-0 w-0" style={{ containerType: "size" }}>
          <div className="flex-none rotate-90 w-[100cqh]">
            <div className="h-0 relative w-full" data-name="Line">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 1">
                  <line id="Line" stroke="var(--stroke-0, #E4EBEF)" x2="36" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Buttons3 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="-translate-y-1/2 absolute bg-gradient-to-l from-white h-[58px] right-0 to-[rgba(255,255,255,0)] top-1/2 w-[64px]" data-name="Container">
      <div className="absolute bg-[#f2f6f8] content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] right-0 rounded-[8px] top-[11px]" data-name="Button">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="right-chevron">
          <div className="absolute bottom-1/4 left-[35.79%] right-[33.33%] top-1/4" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.175 10">
              <path d={svgPaths.p27fde700} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center max-w-[1280px] min-w-px py-[12px] relative" data-name="Content">
      <Content2 />
      <Container4 />
    </div>
  );
}

function Container2() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-end self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[12px] h-full items-center max-w-[1280px] min-w-px overflow-clip relative" data-name="Container">
        <Container3 />
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider2 />
        </div>
        <Content1 />
        <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="playfilled">
            <div className="absolute inset-[21.42%_20.83%_20.25%_33.33%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 11.6667">
                <path d={svgPaths.p3f79ad80} fill="var(--fill-0, #232323)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="table-of-contents">
            <div className="absolute inset-[29.17%_12.5%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 8.33333">
                <path d={svgPaths.p67f0400} fill="var(--fill-0, #232323)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-[#232323] content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="download">
            <div className="absolute inset-[8.33%_8.33%_20.83%_8.33%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 14.1667">
                <path d={svgPaths.pdf8dbf0} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-w-px relative" data-name="Main Content">
      <div className="bg-white relative shrink-0 w-full" data-name="Editor Bar">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start px-[32px] relative size-full">
            <NavigationBar />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#e4ebef] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <Container1 />
      <div className="bg-white h-[60px] relative shrink-0 w-full" data-name="Editor bar">
        <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-end px-[32px] relative size-full">
            <Container2 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#e4ebef] border-solid border-t inset-0 pointer-events-none shadow-[0px_4px_20px_0px_rgba(139,139,139,0.08)]" />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full whitespace-pre-wrap">
        Привет! Сейчас мы проведём исследование по твоей теме — я помогу найти надёжные источники, проанализирую их и подготовлю структурированный отчёт.
        <br aria-hidden />
        <br aria-hidden />
        Чтобы сделать это максимально точно, расскажи мне как можно больше о задаче:
        <br aria-hidden />
        <br aria-hidden />
        {`  • Какая тема исследования?`}
        <br aria-hidden />
        {`  • Какой тип работы нужен — реферат, курсовая, диплом и т.д?`}
        <br aria-hidden />
        {`  • Какой объем исследования необходим?`}
        <br aria-hidden />
        {`  • Есть ли уже какие-то материалы, которые стоит учесть?`}
        <br aria-hidden />
        <br aria-hidden />
        Чем подробнее ты опишешь задачу — тем точнее получится результат. Можешь писать в свободной форме, я сам разберусь 💡
        <br aria-hidden />
        <br aria-hidden />
        Также можешь сразу прикрепить файлы, ссылки или конспекты — я учту их при исследовании.
      </p>
    </div>
  );
}

function MessageText() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[900px] relative shrink-0 w-full" data-name="Message Text">
      <Text />
    </div>
  );
}

function MessageContent1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Message Content">
      <MessageText />
    </div>
  );
}

function ContainerWithIconsAndDescription() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container with Icons and Description">
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent1 />
      </div>
    </div>
  );
}

function Message() {
  return (
    <div className="bg-[#f2f6f8] max-w-[740px] relative rounded-bl-[24px] rounded-br-[4px] rounded-tl-[24px] rounded-tr-[24px] shrink-0 w-full" data-name="Message">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-bl-[24px] rounded-br-[4px] rounded-tl-[24px] rounded-tr-[24px]" />
      <div className="content-stretch flex flex-col gap-[4px] items-start max-w-[inherit] px-[20px] py-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-full not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-[min-content]">Мне нужно исследование по теме влияния социальных сетей на успеваемость студентов. Это для курсовой по психологии, нужен глубокий анализ с источниками, примерно 2000 слов. Конспект прикрепил, начинаем с нуля.</p>
      </div>
    </div>
  );
}

function FileAttachment() {
  return (
    <div className="relative shrink-0 w-full" data-name="File Attachment">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end pl-[32px] relative size-full">
          <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Message">
            <Message />
          </div>
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <div className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[0] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full">
        <p className="leading-[24px] mb-[8px]">Отлично, задача зафиксирована! Начинаю поиск источников по теме... 🔍</p>
        <p className="leading-[24px]">Уже ищу — это займёт несколько секунд.</p>
      </div>
    </div>
  );
}

function MessageText1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[900px] relative shrink-0 w-full" data-name="Message Text">
      <Text1 />
    </div>
  );
}

function MessageContent2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Message Content">
      <MessageText1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full">{`Нашёл 9 источников, вот список найденных документов: `}</p>
    </div>
  );
}

function MessageText2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[900px] relative shrink-0 w-full" data-name="Message Text">
      <Text2 />
    </div>
  );
}

function MessageContent3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Message Content">
      <MessageText2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <ol className="[word-break:break-word] block font-['Oceanic_Grotesk:Regular',sans-serif] leading-[0] list-decimal not-italic relative shrink-0 text-[#232323] text-[14px] w-full">
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Бородина Е.В. Конное воровство на Урале в 1730-е гг.</span>
        </li>
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Гаврилов А.А. Земские соборы как орган высшего государственного управления XVI–XVII вв.</span>
        </li>
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Гаспарян А., Куликов Д., Саралидзе Г. Перестройка. Как это было?.</span>
        </li>
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Голованов М.В. Философско-исторический анализ соборной деятельности в допетровской Руси.</span>
        </li>
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Дегтярева А.М. И.А. Малиновский о роли земских соборов в истории российского государства.</span>
        </li>
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Кара-Мурза С.Г., Багдасарян В.Э., Куликов В.И. Актуальные проблемы государственной политики.</span>
        </li>
        <li className="mb-[4px] ms-[21px]">
          <span className="leading-[20px]">Ключевской В.О. Состав представительства на земских соборах древней Руси.</span>
        </li>
        <li className="ms-[21px]">
          <span className="leading-[20px]">Кондратьев С.В. Становление парламентаризма в России.</span>
        </li>
      </ol>
    </div>
  );
}

function MessageText3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[900px] relative shrink-0 w-full" data-name="Message Text">
      <Text3 />
    </div>
  );
}

function MessageContent4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Message Content">
      <MessageText3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent3 />
      </div>
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent4 />
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#7a7f82] text-[16px]">Напиши мне, что будем делать</p>
    </div>
  );
}

function FileNameAndIconContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px relative w-full" data-name="File Name and Icon Container">
      <Content3 />
    </div>
  );
}

function ButtonsContainer() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Buttons Container">
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="paperclip">
          <div className="absolute bottom-[4.17%] left-[29.17%] right-1/4 top-[4.17%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 18.3333">
              <path d={svgPaths.p2573f540} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[#232323] content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="send">
          <div className="absolute inset-[12.5%_4.17%_12.5%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 15">
              <path d={svgPaths.p2e81a470} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-white drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] flex-[1_0_0] min-h-px relative rounded-[16px] w-full" data-name="Input">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[16px] relative size-full">
        <FileNameAndIconContainer />
        <ButtonsContainer />
      </div>
    </div>
  );
}

function TextAreaWithSeveralButtons() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[140px] items-start relative shrink-0 w-full" data-name="Text Area with Several Buttons">
      <Input />
    </div>
  );
}

function TaskUpdate() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Task Update">
      <TextAreaWithSeveralButtons />
    </div>
  );
}

function MessageContent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start justify-end min-h-px relative w-full z-[1]" data-name="Message Content">
      <ContainerWithIconsAndDescription />
      <FileAttachment />
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent2 />
      </div>
      <Frame />
      <TaskUpdate />
    </div>
  );
}

function Chat() {
  return (
    <div className="bg-white h-full max-w-[720px] relative shrink-0 w-[400px]" data-name="Chat">
      <div className="max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-start max-w-[inherit] p-[24px] relative size-full">
          <MessageContent />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e4ebef] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function DocumentContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-name="Document Container">
      <MainContent />
      <Chat />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="CombinedHorizontalDividers">
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 1">
              <line id="Line 1" stroke="var(--stroke-0, #E4EBEF)" x2="1440" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Header">
        <div aria-hidden className="absolute border-[#e4ebef] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[20px] items-center justify-center px-[32px] py-[16px] relative size-full">
            <div className="relative shrink-0 size-[44px]" data-name="Molecule Logo_Only Icon">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
                <path d={svgPaths.p3569b380} fill="var(--fill-0, #F2F6F8)" id="Rectangle 12" />
              </svg>
              <div className="-translate-x-1/2 absolute aspect-[130/130] bottom-[26.19%] left-1/2 top-[26.19%]" data-name="Atom Logo">
                <div className="absolute inset-[0.12%_0_0.12%_0.33%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.8819 20.9031">
                    <path d={svgPaths.p28ee600} fill="var(--fill-0, #232323)" id="Rectangle 11" />
                  </svg>
                </div>
              </div>
            </div>
            <Content />
          </div>
        </div>
      </div>
      <DocumentContainer />
    </div>
  );
}