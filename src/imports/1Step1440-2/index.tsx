import svgPaths from "./svg-hgjrt80gj8";
import imgImage53 from "./58e9fe12940d0ede046a2eed5f1cd79e3367267b.png";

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
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px not-italic opacity-0 relative whitespace-nowrap" data-name="Name">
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

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis w-full">{`Привет! Сейчас мы начнём процесс создания твоей работы. Для начала, ответь на несколько вопросов: `}</p>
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

function Frame11() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center not-italic pb-[2px] pt-[16px] px-[24px] relative size-full">
          <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">Введи тему работы</p>
          <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">{`Например: «Древний Египет эпохи Нового царства», «Греко-персидские войны», «Падение Западной Римской империи» и т.д. `}</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f2f6f8] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#7a7f82] text-[16px]">Тема работы</p>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row justify-end size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-end px-[24px] py-[20px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-name="Input & Text Area">
            <Input />
          </div>
          <div className="bg-[#232323] content-stretch flex h-[56px] items-center justify-center min-h-[56px] p-[16px] relative rounded-[12px] shrink-0" data-name="Button">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="right-arrow">
              <div className="absolute inset-[17%_17.33%_17%_16.67%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.84 15.84">
                  <path d={svgPaths.p22cfda00} fill="var(--fill-0, white)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Frame11 />
      <Frame14 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <Frame />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[2px] pt-[16px] px-[24px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[#232323] text-[16px]">Какой тип работы нужен?</p>
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">Реферат (популярно ⭐️)</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">15–25 страниц, обзор литературы по теме. Самый ходовой вариант для истории</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">Курсовая работа</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">25–35 страниц, исследование с главами, научный аппарат, анализ источников</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{`Доклад `}</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">5–10 страниц, устное выступление с тезисами</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{`Эссе `}</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">2–5 страниц, авторская позиция по проблеме</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{`Контрольная работа `}</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">10–20 страниц, теория + задания по древней истории</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-center justify-center min-w-px relative">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] w-full">Другое</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame19 />
          <Frame13 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame20 />
          <Frame16 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame21 />
          <Frame17 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame22 />
          <Frame18 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame23 />
          <Frame24 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame25 />
          <Frame26 />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Frame12 />
      <Frame15 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <Frame1 />
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[2px] pt-[16px] px-[24px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[#232323] text-[16px]">Какой период охватить?</p>
        </div>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Восточные славане до государства</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Киевская Русь (IX - XII вв.)</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">До Монгольского нашествия</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Весь домонгольский период целиком</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Реши за меня</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7a7f82] text-[16px] whitespace-nowrap">Другое ...</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full">
      <Frame41 />
      <Frame42 />
      <Frame44 />
      <Frame45 />
      <Frame46 />
      <Frame47 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
        <Frame43 />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Frame27 />
      <Frame28 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <Frame4 />
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[2px] pt-[16px] px-[24px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[#232323] text-[16px]">Какие требования по объёму и оформлению? Есть методичка кафедры?</p>
        </div>
      </div>
    </div>
  );
}

function Frame31() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{`Стандартный ГОСТ `}</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">Times New Roman 14 пт, полуторный интервал, стандартные поля — без особых методичек</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-center justify-center min-w-px not-italic relative">
      <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{`Пришлю методичку `}</p>
      <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">{` меня есть методичка/положение кафедры — скину файлом позже`}</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div className="bg-[#f2f6f8] relative rounded-[64px] shrink-0 size-[20px]" data-name="Radio">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px]" />
        </div>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-center justify-center min-w-px relative">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] w-full">Другое</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame31 />
          <Frame32 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame33 />
          <Frame34 />
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
          <Frame35 />
          <Frame36 />
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Frame29 />
      <Frame30 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <Frame7 />
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[2px] pt-[16px] px-[24px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[#232323] text-[16px]">Есть ли у тебя источники?</p>
        </div>
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Да, загружу</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Нет, найди сам</p>
    </div>
  );
}

function Frame51() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[64px]" />
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7a7f82] text-[16px] whitespace-nowrap">Другое ...</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full">
      <Frame49 />
      <Frame50 />
      <Frame51 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
        <Frame48 />
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Frame37 />
      <Frame38 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <Frame9 />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame3 />
      <Frame2 />
      <Frame6 />
      <Frame5 />
      <Frame8 />
    </div>
  );
}

function MessageContent() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full z-[1]" data-name="Message Content">
      <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full" data-name="Message">
        <MessageContent1 />
      </div>
      <Frame10 />
    </div>
  );
}

function Chat() {
  return (
    <div className="flex-[1_0_0] max-w-[720px] min-w-px relative" data-name="Chat">
      <div className="max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-start max-w-[inherit] px-[24px] py-[32px] relative size-full">
          <MessageContent />
        </div>
      </div>
    </div>
  );
}

function DocumentContainer() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Document Container">
      <Chat />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-[194px]">
      <div className="bg-[#232323] relative rounded-[10px] shrink-0 w-full" data-name="Tooltip">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col gap-[12px] items-center justify-center p-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]">Чем детальнее ты опишешь задачу, тем лучше мы с ней справимся</p>
            <div className="-translate-y-1/2 absolute flex h-[18px] items-center justify-center left-[-11px] top-1/2 w-[12px]">
              <div className="-scale-y-100 flex-none rotate-90">
                <div className="h-[12px] relative w-[18px]">
                  <div className="absolute inset-[5.56%_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 11.3333">
                      <path d={svgPaths.p1ddfb700} fill="var(--fill-0, #232323)" id="Polygon 1" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="absolute bottom-[20px] content-stretch flex items-start justify-center left-[1011px]">
      <div className="h-[161px] mr-[-8px] relative shrink-0 w-[166px]" data-name="image 53">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[100.04%] left-[-1.23%] max-w-none top-[0.04%] w-[92.71%]" src={imgImage53} />
        </div>
      </div>
      <Frame40 />
    </div>
  );
}

export default function Component1Step() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="1 Step_1440">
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
      <Frame39 />
    </div>
  );
}