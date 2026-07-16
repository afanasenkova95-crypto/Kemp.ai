import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import svgPaths from "../../../imports/1Step1440/svg-bhx5b4l2bt";
import imgImage53 from "../../../imports/1Step1440/58e9fe12940d0ede046a2eed5f1cd79e3367267b.png";

/* Smooth entrance for a newly-revealed block: fade + gentle rise, with layout
 * animation so blocks below reflow smoothly instead of jumping. */
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

/* Shared building blocks for the questionnaire screens (1Step1440 / 1Step1440-1),
 * rendered faithfully from the Figma imports. */

export type Option = { value: string; title: string; desc?: string };

export function Radio({ selected }: { selected: boolean }) {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="content-stretch flex items-start py-[2px] relative size-full">
        <div
          className={`relative rounded-[64px] shrink-0 size-[20px] flex items-center justify-center ${selected ? "bg-[#232323]" : "bg-[#f2f6f8]"}`}
          data-name="Radio"
        >
          <div aria-hidden className={`absolute border border-solid inset-[-0.5px] pointer-events-none rounded-[64.5px] ${selected ? "border-[#232323]" : "border-[#e4ebef]"}`} />
          {selected && <div className="size-[8px] rounded-full bg-white" />}
        </div>
      </div>
    </div>
  );
}

export function RadioRow({ option, selected, onSelect }: { option: Option; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect} className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full text-left">
      <Radio selected={selected} />
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[2px] items-start justify-center min-w-px not-italic relative">
        <p className="leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{option.title}</p>
        {option.desc && <p className="leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">{option.desc}</p>}
      </div>
    </button>
  );
}

export function Chip({ label, muted, selected, onClick }: { label: string; muted?: boolean; selected?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[64px] shrink-0 transition ${selected ? "bg-[#232323]" : "bg-white hover:bg-[#f2f6f8]"}`}
    >
      <div aria-hidden className={`absolute border border-solid inset-0 pointer-events-none rounded-[64px] ${selected ? "border-[#232323]" : "border-[#e4ebef]"}`} />
      <p className={`[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] whitespace-nowrap ${selected ? "text-white" : muted ? "text-[#7a7f82]" : "text-[#232323]"}`}>
        {label}
      </p>
    </button>
  );
}

export function QuestionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex items-center pb-[2px] pt-[16px] px-[24px] relative size-full">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[#232323] text-[16px]">{title}</p>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Topic input card with an arrow submit button. */
export function TopicCard({
  title,
  hint,
  placeholder,
  value,
  submitted,
  onChange,
  onSubmit,
}: {
  title: string;
  hint: string;
  placeholder: string;
  value: string;
  submitted: boolean;
  onChange: (v: string) => void;
  onSubmit: () => void;
}) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 w-full">
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[2px] items-start justify-center pb-[2px] pt-[16px] px-[24px] relative size-full">
              <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] relative shrink-0 text-[#232323] text-[16px] w-full">{title}</p>
              <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] w-full">{hint}</p>
            </div>
          </div>
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex gap-[16px] items-start justify-end px-[24px] py-[20px] relative size-full">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">
                <div className="bg-[#f2f6f8] relative rounded-[12px] shrink-0 w-full">
                  <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[12px]" />
                  <input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && value.trim()) onSubmit();
                    }}
                    disabled={submitted}
                    placeholder={placeholder}
                    className="[word-break:break-word] w-full font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic text-[#232323] text-[16px] bg-transparent outline-none p-[16px] placeholder:text-[#7a7f82] disabled:opacity-70"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={onSubmit}
                disabled={!value.trim() || submitted}
                className="bg-[#232323] enabled:hover:bg-black disabled:opacity-40 transition content-stretch flex h-[56px] items-center justify-center min-h-[56px] p-[16px] relative rounded-[12px] shrink-0"
              >
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="right-arrow">
                  <div className="absolute inset-[17%_17.33%_17%_16.67%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.84 15.84">
                      <path d={svgPaths.p22cfda00} fill="var(--fill-0, white)" id="Vector" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Compact inline text input (rounded field + arrow submit) used for free-form
 * answers like the "Другое" work-type option. */
export function InlineInput({
  value,
  placeholder,
  submitted,
  onChange,
  onSubmit,
}: {
  value: string;
  placeholder: string;
  submitted?: boolean;
  onChange: (v: string) => void;
  onSubmit: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
      <div className="bg-[#f2f6f8] relative rounded-[12px] shrink-0 flex-[1_0_0]">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[12px]" />
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim()) onSubmit();
          }}
          disabled={submitted}
          placeholder={placeholder}
          className="[word-break:break-word] w-full font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic text-[#232323] text-[16px] bg-transparent outline-none p-[12px] placeholder:text-[#7a7f82] disabled:opacity-70"
        />
      </div>
      <button
        type="button"
        onClick={onSubmit}
        disabled={!value.trim() || submitted}
        className="bg-[#232323] enabled:hover:bg-black disabled:opacity-40 transition content-stretch flex h-[48px] items-center justify-center min-h-[48px] p-[12px] relative rounded-[12px] shrink-0"
      >
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="right-arrow">
          <div className="absolute inset-[17%_17.33%_17%_16.67%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.84 15.84">
              <path d={svgPaths.p22cfda00} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
}

export function QuestionnaireHeader({ onLogoClick }: { onLogoClick?: () => void } = {}) {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute border-[#e4ebef] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex gap-[20px] items-center justify-between px-[32px] py-[16px] relative size-full">
        <button type="button" onClick={onLogoClick} aria-label="На главную" className="relative shrink-0 size-[44px] cursor-pointer transition-opacity hover:opacity-70" data-name="Molecule Logo_Only Icon">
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
        </button>
        <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-name="Buttons">
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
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
            <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] p-[12px] gap-[4px] relative rounded-[10px] shrink-0" data-name="Button">
              <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="wallet-bifold-outline">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                    <path d={svgPaths.p3d787580} fill="var(--fill-0, #232323)" id="Vector" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#232323] text-[14px] text-center whitespace-nowrap px-[8px]">25</p>
            </div>
          </div>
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
      </div>
    </div>
  );
}

export function Mascot() {
  return (
    <div className="hidden xl:flex absolute bottom-[20px] items-start justify-center right-[40px]">
      <div className="h-[161px] mr-[-8px] relative shrink-0 w-[166px]" data-name="image 53">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="Маскот Кэмп" className="absolute h-[100.04%] left-[-1.23%] max-w-none top-[0.04%] w-[92.71%]" src={imgImage53} />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-[194px]">
        <div className="bg-[#232323] relative rounded-[10px] shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[12px] items-center justify-center p-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]">
              Чем детальнее ты опишешь задачу, тем лучше мы с ней справимся
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Primary dark "Продолжить"-style button shown at the bottom of a completed form. */
export function ContinueButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start pr-[64px] relative size-full">
        <button
          type="button"
          onClick={onClick}
          className="bg-[#232323] hover:bg-black transition content-stretch flex h-[56px] items-center justify-center min-h-[56px] px-[24px] py-[16px] relative rounded-[12px] shrink-0 w-full"
        >
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-white text-[16px] text-center whitespace-nowrap">
            {label}
          </p>
        </button>
      </div>
    </div>
  );
}

/** Shared chat layout: header, intro message, and the stack of question blocks.
 * `step` bumps whenever a new question is revealed so the view scrolls to it. */
export function QuestionnaireShell({ children, step = 0, onLogoClick }: { children: React.ReactNode; step?: number; onLogoClick?: () => void }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll the newest revealed question into view.
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [step]);

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative min-h-svh w-full" data-name="1 Step_1440">
      <QuestionnaireHeader onLogoClick={onLogoClick} />
      <div className="bg-white flex items-start justify-center overflow-clip relative shrink-0 w-full" data-name="Document Container">
        <div className="flex-[1_0_0] max-w-[720px] min-w-px relative" data-name="Chat">
          <div className="content-stretch flex flex-col gap-[32px] items-start px-[24px] py-[32px] relative size-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
              <div className="content-stretch flex gap-[16px] items-center max-w-[900px] relative shrink-0 w-full">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative text-[#232323] text-[16px]">
                  Привет! Сейчас мы начнём процесс создания твоей работы. Для начала, ответь на несколько вопросов:
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                {children}
                <div ref={bottomRef} className="h-px w-full shrink-0" aria-hidden />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Mascot />
    </div>
  );
}
