import { useEffect, useRef, useState } from "react";
import svgPaths from "../../imports/UnnamedComponent/svg-eeephtqihd";
import { imgBook4Spark } from "../../imports/UnnamedComponent/svg-s3wdc";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

/* ---------------------------------------------------------------------------
 * Left navigation (rendered faithfully from the Figma import)
 * ------------------------------------------------------------------------- */

function MoleculeLogoOnlyIcon() {
  return (
    <div className="absolute contents inset-[0_67.94%_0_0]" data-name="Molecule Logo_Only Icon">
      <div className="absolute inset-[0_67.94%_0_0]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.0787 40">
          <path d={svgPaths.p3b004a80} fill="var(--fill-0, #F2F6F8)" id="Rectangle 12" />
        </svg>
      </div>
      <div className="absolute inset-[26.19%_76.44%_26.19%_8.3%]" data-name="Atom Logo">
        <div className="absolute inset-[0.12%_0_0.12%_0.33%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0209 19.0028">
            <path d={svgPaths.p1c01f180} fill="var(--fill-0, #232323)" id="Rectangle 11" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LogoWrapper() {
  return (
    <div className="content-stretch flex gap-[4px] items-end justify-center relative shrink-0 w-full" data-name="Logo Wrapper">
      <div className="h-[40px] relative shrink-0 w-[125px]" data-name="Full Logo">
        <MoleculeLogoOnlyIcon />
        <div className="absolute inset-[22.3%_0_22.3%_43.23%]" data-name="Кэмп">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.9653 22.1577">
            <g id="Кэмп">
              <path d={svgPaths.p3be9dc00} fill="var(--fill-0, #232323)" />
              <path d={svgPaths.p9c0a940} fill="var(--fill-0, #232323)" />
              <path d={svgPaths.p2e34b8c0} fill="var(--fill-0, #232323)" />
              <path d={svgPaths.pe0e1a00} fill="var(--fill-0, #232323)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

type NavItem = { key: string; label: string; icon: JSX.Element };

function NavButton({ item }: { item: NavItem }) {
  return (
    <button
      type="button"
      className="bg-white hover:bg-[#f2f6f8] transition-colors relative rounded-[12px] shrink-0 w-full text-left"
      data-name="Tasks Button"
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-name="Icon">
            {item.icon}
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap">
              {item.label}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}

const topNav: NavItem[] = [
  {
    key: "write",
    label: "Написать работу",
    icon: (
      <div className="relative shrink-0 size-[24px]" data-name="book_4_spark">
        <div
          className="absolute inset-[5.21%_5.21%_8.33%_12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3px_-1.25px] mask-size-[24px_24px]"
          style={{ maskImage: `url("${imgBook4Spark}")` }}
          data-name="book_4_spark"
        >
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.75 20.75">
            <path d={svgPaths.p4f3d900} fill="var(--fill-0, #232323)" id="book_4_spark" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "solve",
    label: "Решить задачу",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="file-document-edit">
        <div className="absolute inset-[8.33%_8.34%_4.17%_16.67%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9975 21">
            <path d={svgPaths.p235a1a80} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "presentation",
    label: "Создать презентацию",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="projector-screen">
        <div className="absolute inset-[8.33%_12.5%_7.46%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20.21">
            <path d={svgPaths.pb7ad900} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "knowledge",
    label: "Прокачать знания",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="lightbulb-on-90">
        <div className="absolute inset-[4.17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
            <path d={svgPaths.p1916cd00} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
];

const bottomNav: NavItem[] = [
  {
    key: "tasks",
    label: "Мои задания",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="sticker-text-outline">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p139bad40} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "bonuses",
    label: "Кабинет бонусов",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="store">
        <div className="absolute inset-[16.67%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
            <path d={svgPaths.p2fe98300} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "profile",
    label: "Профиль",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="simple-filled-user">
        <div className="absolute inset-[16.67%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.pa1e0d00} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "support",
    label: "Служба поддержки",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="headset">
        <div className="absolute inset-[4.17%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22">
            <path d={svgPaths.p16ba8980} fill="var(--fill-0, #232323)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
];

function SubscriptionCard() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[20px] items-center justify-center p-[24px] relative size-full">
          <div className="bg-white content-stretch drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] flex gap-[12px] items-center p-[16px] relative rounded-[16px] shrink-0 w-[208px]" data-name="Container">
            <div aria-hidden className="absolute border border-[#f2f6f8] border-solid inset-0 pointer-events-none rounded-[16px]" />
            <div className="flex flex-row items-center self-stretch">
              <div className="[word-break:break-word] content-stretch flex flex-col h-full items-start justify-center leading-[20px] not-italic relative shrink-0 text-[14px] w-[128px]" data-name="Container">
                <p className="font-['Oceanic_Grotesk:Regular',sans-serif] relative shrink-0 text-[#7a7f82] w-full">Твоя подписка</p>
                <p className="flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] min-h-px relative text-[#232323] w-full">Кэмп Ультра 👑</p>
              </div>
            </div>
            <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] p-[8px] relative rounded-[8px] shrink-0" data-name="Button">
              <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="wallet-bifold-outline">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                    <path d={svgPaths.p3d787580} fill="var(--fill-0, #232323)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[#7a7f82] text-[0px] w-[min-content]">
            <span className="leading-[16px] text-[12px]">{`Пользовательское соглашение и условия использования сервиса `}</span>
            <span className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[16px] text-[12px] underline">Кэмп</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function LeftNav() {
  return (
    <div className="bg-white self-stretch relative shrink-0 w-[256px] hidden lg:block" data-name="Left Nav">
      <div className="content-stretch flex flex-col items-start justify-between overflow-clip relative rounded-[inherit] size-full min-h-full">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
          <div className="relative shrink-0 w-full" data-name="Container">
            <div className="content-stretch flex flex-col gap-[24px] items-start pb-[16px] pt-[24px] px-[12px] relative size-full">
              <div className="content-stretch flex flex-col items-start px-[12px] relative shrink-0">
                <div className="content-stretch flex flex-col h-[40px] items-start relative shrink-0 w-[125px]" data-name="Logo with tag">
                  <LogoWrapper />
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                {topNav.map((item) => (
                  <NavButton key={item.key} item={item} />
                ))}
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="CombinedHorizontalDividers">
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 256 1">
                  <line id="Line 1" stroke="var(--stroke-0, #E4EBEF)" x2="256" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full" data-name="Container">
            <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
              {bottomNav.map((item) => (
                <NavButton key={item.key} item={item} />
              ))}
            </div>
          </div>
        </div>
        <SubscriptionCard />
      </div>
      <div aria-hidden className="absolute border-[#e4ebef] border-r border-solid inset-0 pointer-events-none" />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Center content — interactive input & action tiles
 * ------------------------------------------------------------------------- */

const ROTATING_PROMPTS = [
  "Создай презентацию на тему «Радиактивное излучение» ...",
  "Сделай реферат по истории Древнего Рима ...",
  "Реши задачу по математике ...",
  "Напиши эссе про экологию ...",
  "Переведи текст на английский язык ...",
  "Подготовь доклад по биологии ...",
];

const MODELS = [
  { id: "gpt", name: "Chat GPT" },
  { id: "claude", name: "Claude" },
  { id: "gemini", name: "Gemini" },
  { id: "deepseek", name: "DeepSeek" },
  { id: "grok", name: "Grok" },
];

function InputBar({ onSubmit }: { onSubmit: (value: string) => void }) {
  const [value, setValue] = useState("");
  const [typed, setTyped] = useState("");
  const [model, setModel] = useState(MODELS[0]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Typewriter placeholder: type a prompt out, hold, erase, move to the next.
  useEffect(() => {
    if (value) return;

    let promptIndex = 0;
    let charIndex = 0;
    let phase: "typing" | "holding" | "erasing" = "typing";
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = ROTATING_PROMPTS[promptIndex];

      if (phase === "typing") {
        charIndex++;
        setTyped(full.slice(0, charIndex));
        if (charIndex >= full.length) {
          phase = "holding";
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 45 + Math.random() * 45);
        return;
      }

      if (phase === "holding") {
        phase = "erasing";
        timer = setTimeout(tick, 30);
        return;
      }

      // erasing
      charIndex--;
      setTyped(full.slice(0, Math.max(charIndex, 0)));
      if (charIndex <= 0) {
        phase = "typing";
        promptIndex = (promptIndex + 1) % ROTATING_PROMPTS.length;
        timer = setTimeout(tick, 250);
        return;
      }
      timer = setTimeout(tick, 22);
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [value]);

  const handleSubmit = () => {
    if (!value.trim()) return;
    onSubmit(value.trim());
  };

  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full max-w-[800px]" data-name="Input & Text Area Voice Mode">
      <div className="bg-white drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] relative rounded-[16px] shrink-0 w-full" data-name="Input">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col items-end size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-end p-[16px] relative size-full">
            {/* Text field with rotating placeholder */}
            <div className="content-stretch flex gap-[8px] min-h-[56px] items-start relative shrink-0 w-full" data-name="Content">
              <input type="file" multiple ref={fileInputRef} className="hidden" />
              <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                rows={2}
                placeholder={value ? "" : `${typed}|`}
                className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[#232323] text-[16px] resize-none bg-transparent outline-none placeholder:text-[#7a7f82]"
              />
            </div>

            {/* Toolbar row */}
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              {/* Left: plus + model */}
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="bg-[#f2f6f8] hover:bg-[#e4ebef] transition-colors content-stretch flex items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0 size-[44px]"
                      data-name="Button"
                      aria-label="Прикрепить"
                    >
                      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
                      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="plus">
                        <div className="absolute inset-[20.83%]" data-name="Vector">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                            <path d={svgPaths.p2f57dbf0} fill="var(--fill-0, #232323)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuLabel>Прикрепить</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => fileInputRef.current?.click()}>
                      Загрузить документ
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => fileInputRef.current?.click()}>
                      Загрузить изображение
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => fileInputRef.current?.click()}>
                      Прикрепить файл
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="bg-white hover:bg-[#f2f6f8] transition-colors content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] p-[4px] relative rounded-[8px] shrink-0"
                      data-name="Button"
                    >
                      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
                      <div className="content-stretch flex flex-col items-start px-[8px] relative shrink-0" data-name="Text Wrapper">
                        <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full">
                          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#7a7f82] text-[12px] whitespace-nowrap">
                            модель
                          </p>
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="down-chevron">
                            <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]" data-name="Vector">
                              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 4.94667">
                                <path d={svgPaths.p3eb4b800} fill="var(--fill-0, #B0B7BB)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-left w-full whitespace-nowrap">
                          {model.name}
                        </p>
                      </div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    <DropdownMenuLabel>Модель генерации</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {MODELS.map((m) => (
                      <DropdownMenuItem key={m.id} onClick={() => setModel(m)}>
                        {m.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Right: mic + send */}
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
                <button
                  type="button"
                  className="bg-[#f2f6f8] hover:bg-[#e4ebef] transition-colors content-stretch flex items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0 size-[44px]"
                  data-name="Button"
                  aria-label="Голосовой ввод"
                >
                  <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="microphone-outline">
                    <div className="absolute inset-[8.33%_20.83%_12.5%_20.83%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 15.8333">
                        <path d={svgPaths.p3f556f00} fill="var(--fill-0, #232323)" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!value.trim()}
                  className="bg-[#232323] enabled:hover:bg-black disabled:opacity-40 transition-colors content-stretch flex items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0 size-[44px]"
                  data-name="Button"
                  aria-label="Отправить"
                >
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="right-arrow">
                    <div className="absolute inset-[17%_17.33%_17%_16.67%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.2 13.2">
                        <path d={svgPaths.p32d98600} fill="var(--fill-0, white)" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type ActionTile = {
  key: string;
  label: string;
  bg: string;
  glow: string;
  icon: JSX.Element;
  clickable: boolean;
};

function GlowIcon({ bg, glow, children }: { bg: string; glow: string; children: JSX.Element }) {
  return (
    <div className={`content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[12px] relative rounded-[12px] shrink-0 size-[48px]`} style={{ backgroundColor: bg }}>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[60px] top-1/2" data-name="Vector">
        <div className="absolute inset-[-3.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
            <g filter="url(#glow_filter)" id="Vector">
              <path d={svgPaths.p7d46700} fill={glow} />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="64" id="glow_filter" width="64" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="1" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      {children}
    </div>
  );
}

const actionTiles: ActionTile[] = [
  {
    key: "text",
    label: "Текстовая работа",
    bg: "#3c79ff",
    glow: "#286AFF",
    clickable: true,
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="sticker-text">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p3497b600} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "presentation",
    label: "Презентация",
    bg: "#ff7447",
    glow: "#FF602B",
    clickable: true,
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="projector-screen">
        <div className="absolute inset-[8.33%_12.5%_7.46%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20.21">
            <path d={svgPaths.pb7ad900} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "task",
    label: "Решение задачи",
    bg: "#ff92be",
    glow: "#FFA5C9",
    clickable: true,
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="puzzle">
        <div className="absolute inset-[4.17%_4.17%_8.33%_8.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
            <path d={svgPaths.p1423200} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "learning",
    label: "Режим обучения",
    bg: "#ff3b4b",
    glow: "#FC525D",
    clickable: false,
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="school">
        <div className="absolute inset-[12.5%_4.17%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 18">
            <path d={svgPaths.p2666b200} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "editor",
    label: "Редактор",
    bg: "#04b662",
    glow: "#05C56B",
    clickable: false,
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="fountain-pen-tip">
        <div className="absolute inset-[14.58%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
            <path d={svgPaths.p3d300500} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    key: "jobs",
    label: "Вакансии",
    bg: "#775afd",
    glow: "#856AFF",
    clickable: false,
    icon: (
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="book">
        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
            <path d={svgPaths.p356b9400} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    ),
  },
];

function ActionTiles({ onAction }: { onAction: (key: string) => void }) {
  return (
    <div className="content-stretch flex flex-wrap gap-[8px] items-start justify-center relative shrink-0">
      {actionTiles.map((tile) => (
        <button
          key={tile.key}
          type="button"
          onClick={() => tile.clickable && onAction(tile.key)}
          className={`content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[108px] transition-transform ${tile.clickable ? "cursor-pointer hover:-translate-y-0.5" : "cursor-default"}`}
        >
          <GlowIcon bg={tile.bg} glow={tile.glow}>
            {tile.icon}
          </GlowIcon>
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[16px] min-w-full not-italic relative shrink-0 text-[#434546] text-[12px] text-center w-[min-content]">
            {tile.label}
          </p>
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Dashboard
 * ------------------------------------------------------------------------- */

export function Dashboard({
  onSubmit,
  onAction,
}: {
  onSubmit?: (value: string) => void;
  onAction?: (key: string) => void;
}) {
  const handleSubmit = (value: string) => {
    onSubmit?.(value);
  };

  const handleAction = (key: string) => {
    onAction?.(key);
  };

  return (
    <div className="bg-white content-stretch flex items-stretch relative size-full min-h-svh" data-name="-">
      <LeftNav />
      <div className="bg-white flex-1 relative">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[24px] md:px-[100px] py-[24px] relative size-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center justify-center min-h-px relative w-full">
              <div className="content-stretch flex flex-col items-center relative shrink-0">
                <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[#232323] text-[40px] text-center">
                  Привет! Чем могу помочь?
                </p>
              </div>
              <InputBar onSubmit={handleSubmit} />
              <ActionTiles onAction={handleAction} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
