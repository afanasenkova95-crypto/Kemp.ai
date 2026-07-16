import svgPaths from "./svg-rt9srxyyd6";
import imgFrame2147224083 from "./848be38f02643c6b98ad7322b4ca174af83199a6.png";
import imgFrame2147224084 from "./e212857849712daf1455d46126ca8de80fd7780c.png";
import imgFrame2147224082 from "./9c565b9710fefdd8acab3e8165c56ddb8bd91e88.png";
import imgFrame2147224085 from "./95befe533746272388a89984a38f4a5192c416af.png";
import imgImage56 from "./f961e3f0371c9c0839f6d35d0fc1523bff2de17d.png";
import imgU8689691774CuteSmiling3DCatWithThumbUpAndPapersChA94Ca8F42Ebf4239A3E2C77Fccdfade03 from "./2eb9f55ef8850b051584299392fa0206e8a1fcbe.png";
import imgImage from "./f44aa509c9deb454004a55f2bc00db1eeebbf87d.png";
import imgImage1 from "./898991e82d49cd1388fb13a9bb12830ff99a7bae.png";
import imgImage2 from "./f2eea789d3e9227b9b48fe84adf1c0508588122e.png";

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
      <div className="content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[12px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0" data-name="Select Tab">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
          <div className="absolute inset-[8.33%_12.5%_7.46%_12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.8417">
              <path d={svgPaths.p1636ba80} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] whitespace-nowrap">Презентация</p>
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

function SearchAndAddButtons() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Search and Add Buttons">
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="search">
          <div className="absolute inset-[12.5%_14.58%_14.58%_12.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5833 14.5833">
              <path d={svgPaths.p15235f0} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="plus">
          <div className="absolute inset-[20.83%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
              <path d={svgPaths.p2f57dbf0} fill="var(--fill-0, #232323)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderActions() {
  return (
    <div className="content-stretch flex gap-[93px] items-center relative shrink-0 w-full" data-name="Header Actions">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[32px] min-w-px not-italic relative text-[#232323] text-[24px]">Материалы</p>
      <SearchAndAddButtons />
    </div>
  );
}

function FolderLabel() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Folder Label">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#7a7f82] text-[14px] text-center whitespace-nowrap">Мои работы</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[32px] pointer-events-none relative rounded-[4px] shrink-0 w-[28px]">
      <div aria-hidden className="absolute inset-0 rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <img alt="" className="absolute max-w-none object-contain rounded-[4px] size-full" src={imgFrame2147224083} />
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[4px]" />
    </div>
  );
}

function VrstvaX4() {
  return (
    <div className="absolute inset-[0_13.45%_0_12.5%]" data-name="Vrstva_x0020_1_29_">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8488 16">
        <g id="Vrstva_x0020_1_29_">
          <path d={svgPaths.peb80a80} fill="var(--fill-0, #286AFF)" id="Vector" />
          <g id="Group">
            <path clipRule="evenodd" d={svgPaths.p3c2ec470} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" opacity="0.302" />
            <path d={svgPaths.p1d5eeaf0} fill="var(--fill-0, white)" id="Vector_3" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Текстовая работа</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">23 февраля</p>
    </div>
  );
}

function FolderInformation() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">Эволюция Древнего Рима</p>
      <Frame />
    </div>
  );
}

function FolderContainer() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex gap-[10px] items-center justify-center max-w-[inherit] p-[10px] relative size-full">
              <Frame2 />
              <div className="absolute bottom-[2px] right-0 size-[16px]" data-name="Files">
                <VrstvaX4 />
              </div>
            </div>
          </div>
        </div>
        <FolderInformation />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[32px] pointer-events-none relative rounded-[4px] shrink-0 w-[28px]">
      <div aria-hidden className="absolute inset-0 rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <img alt="" className="absolute max-w-none object-contain rounded-[4px] size-full" src={imgFrame2147224083} />
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[4px]" />
    </div>
  );
}

function VrstvaX() {
  return (
    <div className="absolute inset-[0_13.45%_0_12.5%]" data-name="Vrstva_x0020_1_29_">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8488 16">
        <g id="Vrstva_x0020_1_29_">
          <path d={svgPaths.peb80a80} fill="var(--fill-0, #286AFF)" id="Vector" />
          <g id="Group">
            <path clipRule="evenodd" d={svgPaths.p3c2ec470} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" opacity="0.302" />
            <path d={svgPaths.p1d5eeaf0} fill="var(--fill-0, white)" id="Vector_3" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Текстовая работа</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">8 января</p>
    </div>
  );
}

function FolderInformation1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">История Романовых</p>
      <Frame1 />
    </div>
  );
}

function FolderContainer1() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex gap-[10px] items-center justify-center max-w-[inherit] p-[10px] relative size-full">
              <Frame3 />
              <div className="absolute bottom-[2px] right-0 size-[16px]" data-name="Files">
                <VrstvaX />
              </div>
            </div>
          </div>
        </div>
        <FolderInformation1 />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[4px] shadow-[0px_4px_12px_0px_rgba(139,139,139,0.08)]">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[4px] size-full" src={imgFrame2147224084} />
      </div>
      <div className="relative size-full" />
    </div>
  );
}

function VrstvaX3() {
  return (
    <div className="absolute inset-[0_12.61%]" data-name="Vrstva_x0020_1_18_">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.966 16">
        <g id="Vrstva_x0020_1_18_">
          <path clipRule="evenodd" d={svgPaths.p1dba5f00} fill="var(--fill-0, #E03303)" fillRule="evenodd" id="Vector" />
          <g id="Group">
            <path clipRule="evenodd" d={svgPaths.pc4b7180} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" opacity="0.302" />
            <path d={svgPaths.p15429d80} fill="var(--fill-0, white)" id="Vector_3" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[0_12.61%]" data-name="Group">
      <VrstvaX3 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Презентация</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">14 марта</p>
    </div>
  );
}

function FolderInformation2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">Древний Рим – одно из самых великих цивилизаций</p>
      <Frame5 />
    </div>
  );
}

function FolderContainer2() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex gap-[10px] items-center justify-center max-w-[inherit] p-[4px] relative size-full">
              <Frame4 />
              <div className="absolute bottom-[2px] overflow-clip right-0 size-[16px]" data-name="Files">
                <Group />
              </div>
            </div>
          </div>
        </div>
        <FolderInformation2 />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[32px] pointer-events-none relative rounded-[4px] shrink-0 w-[28px]">
      <div aria-hidden className="absolute inset-0 rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <img alt="" className="absolute max-w-none object-contain rounded-[4px] size-full" src={imgFrame2147224083} />
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[4px]" />
    </div>
  );
}

function VrstvaX1() {
  return (
    <div className="absolute inset-[0_13.45%_0_12.5%]" data-name="Vrstva_x0020_1_29_">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8488 16">
        <g id="Vrstva_x0020_1_29_">
          <path d={svgPaths.peb80a80} fill="var(--fill-0, #286AFF)" id="Vector" />
          <g id="Group">
            <path clipRule="evenodd" d={svgPaths.p3c2ec470} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" opacity="0.302" />
            <path d={svgPaths.p1d5eeaf0} fill="var(--fill-0, white)" id="Vector_3" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Презениация</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">3 января</p>
    </div>
  );
}

function FolderInformation3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">Основы Древней Греции</p>
      <Frame7 />
    </div>
  );
}

function FolderContainer3() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex gap-[10px] items-center justify-center max-w-[inherit] p-[10px] relative size-full">
              <Frame6 />
              <div className="absolute bottom-[2px] right-0 size-[16px]" data-name="Files">
                <VrstvaX1 />
              </div>
            </div>
          </div>
        </div>
        <FolderInformation3 />
      </div>
    </div>
  );
}

function FolderLabel1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Folder Label">
      <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#7a7f82] text-[14px] text-center whitespace-nowrap">Папки</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Папка</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">205 файлов</p>
    </div>
  );
}

function FolderInformation4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">Источники</p>
      <Frame8 />
    </div>
  );
}

function FolderContainer4() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="file">
          <div className="absolute inset-[16.67%_3.33%_16.67%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.2 16">
              <path d={svgPaths.p36c6fc00} fill="var(--fill-0, #333435)" id="Vector" />
            </svg>
          </div>
        </div>
        <FolderInformation4 />
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Папка</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">13 файлов</p>
    </div>
  );
}

function FolderInformation5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">Загруженные файлы</p>
      <Frame9 />
    </div>
  );
}

function FolderContainer5() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="file">
          <div className="absolute inset-[16.67%_3.33%_16.67%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.2 16">
              <path d={svgPaths.p36c6fc00} fill="var(--fill-0, #333435)" id="Vector" />
            </svg>
          </div>
        </div>
        <FolderInformation5 />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[4px] shadow-[0px_4px_12px_0px_rgba(139,139,139,0.08)]">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[4px] size-full" src={imgFrame2147224084} />
      </div>
      <div className="relative size-full" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Изображение</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">24 марта</p>
    </div>
  );
}

function FolderInformation6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">doc_img_0.png</p>
      <Frame11 />
    </div>
  );
}

function FolderContainer6() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex items-center justify-center max-w-[inherit] p-[4px] relative size-full">
              <Frame10 />
            </div>
          </div>
        </div>
        <FolderInformation6 />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="h-[32px] pointer-events-none relative rounded-[4px] shrink-0 w-[28px]">
      <div aria-hidden className="absolute inset-0 rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <img alt="" className="absolute max-w-none object-contain rounded-[4px] size-full" src={imgFrame2147224083} />
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[4px]" />
    </div>
  );
}

function VrstvaX2() {
  return (
    <div className="absolute inset-[0_13.45%_0_12.5%]" data-name="Vrstva_x0020_1_29_">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8488 16">
        <g id="Vrstva_x0020_1_29_">
          <path d={svgPaths.peb80a80} fill="var(--fill-0, #286AFF)" id="Vector" />
          <g id="Group">
            <path clipRule="evenodd" d={svgPaths.p3c2ec470} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" opacity="0.302" />
            <path d={svgPaths.p1d5eeaf0} fill="var(--fill-0, white)" id="Vector_3" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Текстовый документ</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">13 марта</p>
    </div>
  );
}

function FolderInformation7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">История России.pdf</p>
      <Frame13 />
    </div>
  );
}

function FolderContainer7() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex gap-[10px] items-center justify-center max-w-[inherit] p-[10px] relative size-full">
              <Frame12 />
              <div className="absolute bottom-[2px] right-0 size-[16px]" data-name="Files">
                <VrstvaX2 />
              </div>
            </div>
          </div>
        </div>
        <FolderInformation7 />
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="col-1 h-[26px] ml-0 mt-0 relative rounded-[4px] row-1 w-[38px]">
      <img alt="" className="absolute backdrop-blur-[1px] inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full" src={imgFrame2147224082} />
    </div>
  );
}

function Frame15() {
  return <div className="backdrop-blur-[1px] bg-[rgba(35,35,35,0.32)] col-1 h-[26px] ml-0 mt-0 relative rounded-[4px] row-1 w-[38px]" />;
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Папка</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">4 марта</p>
    </div>
  );
}

function FolderInformation8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">tutorial_product design.mp4</p>
      <Frame16 />
    </div>
  );
}

function FolderContainer8() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="content-stretch drop-shadow-[0px_4px_6px_rgba(139,139,139,0.08)] flex flex-[1_0_0] flex-col gap-[10px] h-[32px] items-center justify-center max-w-[44px] min-w-px overflow-clip py-[2px] relative" data-name="Video">
          <Group1 />
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-name="playfilled">
            <div className="absolute inset-[21.42%_20.83%_20.25%_33.33%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.33333 9.33333">
                <path d={svgPaths.p3f4ae00} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <FolderInformation8 />
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="pointer-events-none relative rounded-[8px] shrink-0 size-[32px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[8px] size-full" src={imgFrame2147224085} />
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[8px]" />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Ссылка</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">1 апреля</p>
    </div>
  );
}

function FolderInformation9() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">http:/yandex.ru</p>
      <Frame18 />
    </div>
  );
}

function FolderContainer9() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="flex-[1_0_0] h-[32px] max-w-[44px] min-w-px relative" data-name="Video">
          <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
            <div className="content-stretch flex items-center justify-center max-w-[inherit] p-[10px] relative size-full">
              <Frame17 />
            </div>
          </div>
        </div>
        <FolderInformation9 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-name="File Item">
        <FolderContainer6 />
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-name="File Item">
        <FolderContainer7 />
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-name="File Item">
        <FolderContainer8 />
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-name="File Item">
        <FolderContainer9 />
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[4px] items-start leading-[16px] relative shrink-0 text-[#7a7f82] text-[12px] text-center">
      <p className="relative shrink-0">Папка</p>
      <p className="relative shrink-0">•</p>
      <p className="relative shrink-0">205 файлов</p>
    </div>
  );
}

function FolderInformation10() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-name="Folder Information">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-[min-content]">Артефакты</p>
      <Frame19 />
    </div>
  );
}

function FolderContainer10() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-w-px relative" data-name="Folder Container">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="file">
          <div className="absolute inset-[16.67%_3.33%_16.67%_8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.2 16">
              <path d={svgPaths.p36c6fc00} fill="var(--fill-0, #333435)" id="Vector" />
            </svg>
          </div>
        </div>
        <FolderInformation10 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[24px] items-center justify-center pb-[20px] pt-[32px] px-[32px] relative size-full">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col gap-[20px] h-full items-center min-w-px relative" data-name="Header">
            <HeaderActions />
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Folder Section">
              <FolderLabel />
              <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full">
                <FolderContainer />
              </div>
              <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full">
                <FolderContainer1 />
              </div>
              <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-name="File Item">
                <FolderContainer2 />
              </div>
              <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full">
                <FolderContainer3 />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Folder Section">
              <FolderLabel1 />
              <div className="content-stretch flex items-center relative shrink-0 w-full">
                <FolderContainer4 />
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Folder Icon">
                  <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                      <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #7A7F82)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="File Item">
                <FolderContainer5 />
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Folder Icon">
                  <div className="absolute bottom-[35.79%] left-1/4 right-1/4 top-[33.33%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.175">
                      <path d={svgPaths.p18f8f480} fill="var(--fill-0, #7A7F82)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
              <Container2 />
              <div className="content-stretch flex items-center relative shrink-0 w-full">
                <FolderContainer10 />
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Folder Icon">
                  <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                      <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #7A7F82)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f2f6f8] flex-[1_0_0] h-full min-w-px relative rounded-[20px]" data-name="File Preview">
            <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[10px] items-center justify-center p-[64px] relative size-full">
                <div className="relative shrink-0 size-[178px]" data-name="image 56">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage56} />
                </div>
                <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-full not-italic relative shrink-0 text-[#7a7f82] text-[16px] text-center w-[min-content]">Выбери файл, чтобы увидеть превью</p>
              </div>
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
    </div>
  );
}

function MessageBox1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Message Box">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic px-[16px] relative size-full text-center">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[28px] relative shrink-0 text-[#232323] text-[20px] w-full">{`Создадим что-то классное? `}</p>
        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#434546] text-[16px] w-full">Просто начни — обычно это самое сложное</p>
      </div>
    </div>
  );
}

function TasksContainer() {
  return (
    <div className="content-center flex flex-wrap gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Tasks Container">
      <div className="bg-white relative rounded-[64px] shrink-0" data-name="Task Card">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip pl-[12px] pr-[16px] py-[8px] relative rounded-[inherit] size-full">
          <div className="relative shrink-0 size-[24px]" data-name="Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
          </div>
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Текстовая работа</p>
        </div>
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px] shadow-[0px_4px_12px_0px_rgba(139,139,139,0.08)]" />
      </div>
      <div className="bg-white relative rounded-[64px] shrink-0" data-name="Task Card">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip pl-[12px] pr-[16px] py-[8px] relative rounded-[inherit] size-full">
          <div className="relative shrink-0 size-[24px]" data-name="Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
          </div>
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Презентация</p>
        </div>
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px] shadow-[0px_4px_12px_0px_rgba(139,139,139,0.08)]" />
      </div>
      <div className="bg-white relative rounded-[64px] shrink-0" data-name="Task Card">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip pl-[12px] pr-[16px] py-[8px] relative rounded-[inherit] size-full">
          <div className="relative shrink-0 size-[24px]" data-name="Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
          </div>
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">Исследование</p>
        </div>
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px] shadow-[0px_4px_12px_0px_rgba(139,139,139,0.08)]" />
      </div>
    </div>
  );
}

function MessageBox() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Message Box">
      <MessageBox1 />
      <TasksContainer />
    </div>
  );
}

function MessageContent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-h-px relative w-full" data-name="Message Content">
      <div className="h-[120px] relative shrink-0 w-[159px]" data-name="u8689691774_cute_smiling_3D_cat_with_thumb_up_and_papers_--ch_a94ca8f4-2ebf-4239-a3e2-c77fccdfade0_3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[102.83%] left-[-12.26%] max-w-none top-[14.58%] w-[103.07%]" src={imgU8689691774CuteSmiling3DCatWithThumbUpAndPapersChA94Ca8F42Ebf4239A3E2C77Fccdfade03} />
        </div>
      </div>
      <MessageBox />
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
    <div className="bg-white drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] h-[180px] min-h-[180px] relative rounded-[16px] shrink-0 w-full" data-name="Input">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start min-h-[inherit] p-[16px] relative size-full">
        <FileNameAndIconContainer />
        <ButtonsContainer />
      </div>
    </div>
  );
}

function TaskUpdate() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Task Update">
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Text Area with Several Buttons">
        <Input />
      </div>
    </div>
  );
}

function DocumentContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-name="Document Container">
      <MainContent />
      <div className="bg-white h-full relative shrink-0 w-[400px]" data-name="Chat">
        <div className="flex flex-col justify-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-start justify-end p-[24px] relative size-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-end min-h-px relative w-full z-[1]" data-name="Message Container">
              <MessageContent />
              <TaskUpdate />
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border-[#e4ebef] border-l border-solid inset-0 pointer-events-none" />
      </div>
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