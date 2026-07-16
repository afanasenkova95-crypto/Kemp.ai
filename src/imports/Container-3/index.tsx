import svgPaths from "./svg-nniovhgei8";
import imgPresentationSlide from "./659296edf16fb1b263a8892117e41fe33e7df0f5.png";
import imgSlideBase from "./ebba622f4eccb24c6e047fb3830dc45571b25cd5.png";
import imgSlideBase1 from "./91162bfbefd6e3a993f29b395135b8727f556aea.png";
import imgSlideBase2 from "./721cc07f7f335e0480819472b24b3b62960b516a.png";
import imgImage from "./939069872d09469a11c20b4750345f849636bed5.png";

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

function Divider2() {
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

function Divider3() {
  return (
    <div className="h-full relative shrink-0 w-0" data-name="Divider">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.04907e-06 44">
        <g id="Divider" />
      </svg>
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
      <div className="content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[12px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0" data-name="Select Tab">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
          <div className="absolute inset-[4.26%_12.5%_12.5%_12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.6488">
              <path d={svgPaths.p2fcdc480} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] whitespace-nowrap">Текстовая работа</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider1 />
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center pl-[20px] pr-[12px] py-[12px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0" data-name="Select Tab">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
          <div className="absolute inset-[8.33%_12.5%_7.46%_12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.8417">
              <path d={svgPaths.p1636ba80} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] whitespace-nowrap">Презентация</p>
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
          <Divider2 />
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider3 />
        </div>
      </div>
    </div>
  );
}

function SlidesContent() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Slides Content">
      <div className="aspect-[720/405] pointer-events-none relative rounded-[20px] shrink-0 w-full" data-name="Presentation Slide">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[20px] size-full" src={imgPresentationSlide} />
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[20px]" />
      </div>
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#8e9498] text-[12px] text-center w-full">Часть изображений была сгенерирована ИИ — советуем проверять перед сдачей</p>
    </div>
  );
}

function SlidesContainer() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Slides Container">
      <div className="flex-[1_0_0] h-[101px] max-h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px]" data-name="SlideBase">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgPresentationSlide} />
        <div className="max-h-[inherit] min-h-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start max-h-[inherit] min-h-[inherit] min-w-[inherit] p-[12px] relative size-full">
            <div className="bg-[rgba(35,35,35,0.32)] content-stretch flex flex-col items-center justify-center p-[5px] relative rounded-[32px] shrink-0 size-[24px]" data-name="Number Badge">
              <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">1</p>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#d3dade] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <div className="flex-[1_0_0] h-[101px] max-h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px]" data-name="SlideBase">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgSlideBase} />
        <div className="max-h-[inherit] min-h-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start max-h-[inherit] min-h-[inherit] min-w-[inherit] p-[12px] relative size-full">
            <div className="bg-[rgba(35,35,35,0.32)] content-stretch flex flex-col items-center justify-center p-[5px] relative rounded-[32px] shrink-0 size-[24px]" data-name="Number Badge">
              <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">2</p>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border-2 border-[#232323] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <div className="flex-[1_0_0] h-[101px] max-h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px]" data-name="SlideBase">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgSlideBase1} />
        <div className="max-h-[inherit] min-h-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start max-h-[inherit] min-h-[inherit] min-w-[inherit] p-[12px] relative size-full">
            <div className="bg-[rgba(35,35,35,0.32)] content-stretch flex flex-col items-center justify-center p-[5px] relative rounded-[32px] shrink-0 size-[24px]" data-name="Number Badge">
              <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">3</p>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#d3dade] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <div className="flex-[1_0_0] h-[101px] max-h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px]" data-name="SlideBase">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgSlideBase2} />
        <div className="max-h-[inherit] min-h-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start max-h-[inherit] min-h-[inherit] min-w-[inherit] p-[12px] relative size-full">
            <div className="bg-[rgba(35,35,35,0.32)] content-stretch flex flex-col items-center justify-center p-[5px] relative rounded-[32px] shrink-0 size-[24px]" data-name="Number Badge">
              <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">4</p>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#d3dade] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <div className="bg-white flex-[1_0_0] h-[101px] max-h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px]" data-name="SlideBase">
        <div className="flex flex-col items-center justify-center max-h-[inherit] min-h-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-h-[inherit] min-h-[inherit] min-w-[inherit] pb-[4px] pt-[12px] px-[12px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Add Slide Icon">
              <div className="absolute inset-[20.83%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                  <path d={svgPaths.p38adf480} fill="var(--fill-0, #7A7F82)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-full not-italic relative shrink-0 text-[#7a7f82] text-[16px] text-center w-[min-content]">Новый слайд</p>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#e4ebef] border-dashed inset-0 pointer-events-none rounded-[10px]" />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f2f6f8] flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center pb-[20px] pt-[32px] px-[32px] relative size-full">
          <SlidesContent />
          <SlidesContainer />
        </div>
      </div>
    </div>
  );
}

function TextWrapper1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">Изображение</p>
    </div>
  );
}

function Divider4() {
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

function TextWrapper2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">График</p>
    </div>
  );
}

function Divider5() {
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

function TextWrapper3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">Таблица</p>
    </div>
  );
}

function Divider6() {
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

function TextWrapper4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">Элементы</p>
    </div>
  );
}

function Divider7() {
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

function TextWrapper5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">Текст</p>
    </div>
  );
}

function Divider8() {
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

function TextWrapper6() {
  return (
    <div className="content-stretch flex items-center justify-center px-[8px] relative shrink-0" data-name="Text Wrapper">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap">Фон</p>
    </div>
  );
}

function MainButtons() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Main buttons">
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="image-outline">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.pf860b80} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper1 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider4 />
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chart-bell-curve">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path d={svgPaths.p33d05a80} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper2 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider5 />
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="table-large">
          <div className="absolute inset-[12.5%_8.33%_8.33%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 15.8333">
              <path d={svgPaths.p25fdab80} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper3 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider6 />
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="shape-plus-outline">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path d={svgPaths.p1ded9800} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper4 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider7 />
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="text-recognition">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path d={svgPaths.p92a81a0} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper5 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Divider">
          <Divider8 />
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="texture">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p16e3d70} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <TextWrapper6 />
      </div>
    </div>
  );
}

function RightButtons() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Right buttons">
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
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="text-box-multiple-outline">
          <div className="absolute inset-[4.17%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
              <path d={svgPaths.p1b8fbf0} fill="var(--fill-0, #232323)" id="Vector" />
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
  );
}

function Container2() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-end self-stretch">
      <div className="flex-[1_0_0] h-full max-w-[1280px] min-w-px relative" data-name="Container">
        <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-between max-w-[inherit] py-[4px] relative size-full">
            <MainButtons />
            <RightButtons />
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
      <div className="bg-white h-[52px] relative shrink-0 w-full" data-name="Editor bar_Presentation">
        <div className="flex flex-row items-end justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-end justify-center px-[32px] relative size-full">
            <Container2 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#e4ebef] border-solid border-t inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <div className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[0] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full">
        <p className="leading-[24px] mb-[8px]">Отлично, задача зафиксирована! Начинаю поиск источников по теме... 🔍</p>
        <p className="leading-[24px]">Уже ищу — это займёт несколько секунд.</p>
      </div>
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

function Text1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full">Нашёл 9 источников, они уже в панели слева — посмотри, подходят ли они. Можешь убрать лишние, добавить свои или попросить найти ещё:</p>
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
      <div className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[0] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full">
        <p className="leading-[24px] mb-[8px]">Мы написали с тобой презентацию.</p>
        <p className="leading-[24px]">{`Готов создать сопроводительный текст для выступления👇? `}</p>
      </div>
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

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent2 />
      </div>
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent3 />
      </div>
    </div>
  );
}

function MessageContent() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-end relative shrink-0 w-full z-[2]" data-name="Message Content">
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent1 />
      </div>
      <Frame1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center leading-[20px] min-w-px not-italic relative text-[14px]">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] relative shrink-0 text-[#232323] w-full">Создать сопроводительный текст</p>
      <p className="font-['Oceanic_Grotesk:Regular',sans-serif] relative shrink-0 text-[#7a7f82] w-full">{`Идеально, чтобы выступить на защите `}</p>
    </div>
  );
}

function TaskCard() {
  return (
    <div className="bg-white min-w-[132px] relative rounded-[16px] shrink-0 w-full" data-name="Task Card">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[4px] items-center min-w-[inherit] pl-[12px] pr-[16px] py-[12px] relative size-full">
          <div className="relative shrink-0 size-[48px]" data-name="Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
          </div>
          <Frame />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[16.5px] shadow-[0px_4px_20px_0px_rgba(139,139,139,0.08)]" />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#7a7f82] text-[16px]">Напиши мне, что будем делать</p>
    </div>
  );
}

function FileNameAndIconContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px relative w-full" data-name="File Name and Icon Container">
      <Content1 />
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

function TaskUpdate1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Task Update">
      <TextAreaWithSeveralButtons />
    </div>
  );
}

function TaskUpdate() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full z-[1]" data-name="Task Update">
      <TaskCard />
      <TaskUpdate1 />
    </div>
  );
}

function Chat() {
  return (
    <div className="bg-white h-full max-w-[720px] relative shrink-0 w-[400px]" data-name="Chat">
      <div className="flex flex-col justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-start justify-between max-w-[inherit] p-[24px] relative size-full">
          <MessageContent />
          <TaskUpdate />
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