import { AnimatePresence, motion } from "motion/react";
import svg from "../../imports/Container-3/svg-nniovhgei8";
import svg2 from "../../imports/Container-2/svg-rxkdglwvbz";
import imgTextContainer from "../../imports/Container-2/3465db692544539902bcd624cb5260e9b6db1529.png";
import imgSlide0 from "../../imports/Container-3/659296edf16fb1b263a8892117e41fe33e7df0f5.png";
import imgSlide1 from "../../imports/Container-3/ebba622f4eccb24c6e047fb3830dc45571b25cd5.png";
import imgSlide2 from "../../imports/Container-3/91162bfbefd6e3a993f29b395135b8727f556aea.png";
import imgSlide3 from "../../imports/Container-3/721cc07f7f335e0480819472b24b3b62960b516a.png";
import imgTemplate0 from "../../imports/1Step1440-1/5283f30d2c1cdedaaa2ff09b8677d8c838b030aa.png";
import imgTemplate1 from "../../imports/1Step1440-1/dabbb5ac12e40b7eef7d6dbfbef79b970ba18005.png";
import imgTemplate2 from "../../imports/1Step1440-1/4e1b22c632b4a8dd8d60a0d198ec6652ed2e94b9.png";
import imgTemplate3 from "../../imports/1Step1440-1/a5cee036a518284f508f2e8aa378c7c4f5b75dd9.png";
import imgTemplate4 from "../../imports/1Step1440-1/e6a5bd9aff30c5ace8dca1091a6dbc5d09f12f5a.png";
import imgTemplate5 from "../../imports/1Step1440-1/668a27c55f6d4fbb24d50c7fbd817d917812a9ea.png";
import imgTemplate6 from "../../imports/1Step1440-1/46c3c7247d61a575d948d2f4228edd24e16d1a9e.png";
import imgTextIcon from "../../imports/Container-3/939069872d09469a11c20b4750345f849636bed5.png";
import imgSubChart from "../imports/materials/sub-chart.png";
import type { Option } from "./questionnaire/parts";
import { usePaywall } from "./Paywall";
import type { ReactNode } from "react";

/* Shared presentation building blocks: the generated-slide preview, the "готовлю
 * слайды" progress card, and the presentation-questionnaire options. Extracted so
 * both the dedicated presentation screen and the in-chat presentation sub-flow of
 * the text editor can reuse them without a circular import. */

export const THUMBS = [imgSlide0, imgSlide1, imgSlide2, imgSlide3];

/* --- Slides (finished state, from Container-3) ---------------------------- */

// `count` slides revealed so far; `complete` toggles the "new slide" tile and
// the caption once the whole deck is generated.
export function Slides({ count, complete }: { count: number; complete: boolean }) {
  const { open: openPaywall } = usePaywall();
  // Big preview follows the most recently generated slide.
  const current = Math.max(0, Math.min(count, THUMBS.length) - 1);
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center w-full max-w-[1000px]">
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Slides Content">
        <div className="aspect-[720/405] pointer-events-none relative rounded-[20px] shrink-0 w-full overflow-hidden" data-name="Presentation Slide">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              alt="Слайд презентации"
              className="absolute inset-0 max-w-none object-cover rounded-[20px] size-full"
              src={THUMBS[current]}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
          <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 rounded-[20px]" />
        </div>
        <AnimatePresence>
          {complete && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] text-[#8e9498] text-[12px] text-center w-full"
            >
              Часть изображений была сгенерирована ИИ — советуем проверять перед сдачей
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full flex-wrap" data-name="Slides Container">
        {THUMBS.slice(0, count).map((src, i) => {
          const isLatest = i === count - 1 && !complete;
          return (
            <motion.div
              key={i}
              layout
              onClick={openPaywall}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex-[1_0_0] h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px] cursor-pointer"
              data-name="SlideBase"
            >
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={src} />
              <div className="overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-start p-[12px] relative size-full">
                  <div className="bg-[rgba(35,35,35,0.32)] content-stretch flex flex-col items-center justify-center p-[5px] relative rounded-[32px] shrink-0 size-[24px]">
                    <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[16px] text-white whitespace-nowrap">{i + 1}</p>
                  </div>
                </div>
              </div>
              <div aria-hidden className={`absolute pointer-events-none rounded-[10px] inset-0 ${isLatest ? "border-2 border-[#232323]" : "border border-[#d3dade]"} border-solid`} />
            </motion.div>
          );
        })}
        {/* Slot still being generated */}
        {!complete && count < THUMBS.length && (
          <div className="bg-[#e4ebef] flex-[1_0_0] h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px] overflow-hidden" data-name="SlideBase">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        )}
        {complete && (
          <div onClick={openPaywall} className="bg-white flex-[1_0_0] h-[101px] min-h-[101px] min-w-[180px] relative rounded-[10px] cursor-pointer" data-name="SlideBase">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center pb-[4px] pt-[12px] px-[12px] relative size-full">
                <div className="overflow-clip relative shrink-0 size-[24px]">
                  <div className="absolute inset-[20.83%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                      <path d={svg.p38adf480} fill="var(--fill-0, #7A7F82)" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center">Новый слайд</p>
              </div>
            </div>
            <div aria-hidden className="absolute border border-[#e4ebef] border-dashed inset-0 pointer-events-none rounded-[10px]" />
          </div>
        )}
      </div>
    </div>
  );
}

/* --- "Готовлю слайды" progress card --------------------------------------- */

export function StudyProgress({ ready, total }: { ready: number; total: number }) {
  return (
    <div className="bg-white drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] relative rounded-[12px] shrink-0 w-full" data-name="TextInput">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex gap-[8px] items-start justify-end p-[16px] relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px relative">
          <div className="bg-white h-[24px] relative shrink-0 w-[91px]">
            <div className="absolute bottom-[-0.05px] left-1/2 -translate-x-1/2 w-[91px]">
              <div className="h-[52.5px] relative rounded-[7px] w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgTextContainer} />
                <div aria-hidden className="absolute border-[#e4ebef] border-[0.583px] border-solid inset-0 pointer-events-none rounded-[7px]" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start justify-center leading-[20px] text-[14px] w-full">
            <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] w-full">{ready > 0 ? `Готовлю слайды — ${ready} из ${total}` : "Готовлю слайды ..."}</p>
            <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#7a7f82] w-full">Оформляю текст и раскладку каждого слайда</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
          <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#7a7f82] text-[14px] whitespace-nowrap">{ready}/{total}</p>
          <div className="overflow-clip relative shrink-0 size-[20px]">
            <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                <path d={svg2.p1ee23d00} fill="var(--fill-0, #7A7F82)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Presentation questionnaire options (shared by the standalone screen and
 * the in-chat sub-flow) ---------------------------------------------------- */

export const PRES_IMAGE_OPTIONS: Option[] = [
  { value: "ai", title: "Сгенерированные ИИ", desc: "Подходят для большинства тем" },
  { value: "none", title: "Без изображений", desc: "Для узконаправленных проектов" },
  { value: "own", title: "Загружу свои", desc: "Можешь прикрепить pdf, doc документы или просто отправить в чат" },
  { value: "other", title: "Другое" },
];

export const PRES_SLIDE_OPTIONS = ["1-5", "6-10", "11-15", "16-20", "21-25"];
export const PRES_SOURCE_OPTIONS = ["Да, загружу", "Нет, найди сам"];

export const PRES_TEMPLATES: { value: string; title: string; img?: string; bg?: string }[] = [
  { value: "universal", title: "Универсальная", img: imgTemplate0 },
  { value: "antique", title: "Античное наследие", img: imgTemplate1 },
  { value: "analytics", title: "Мировая аналитика", img: imgTemplate2 },
  { value: "fashion", title: "Fashion-концепт", img: imgTemplate3 },
  { value: "manifest", title: "Лаконичный манифест", img: imgTemplate4 },
  { value: "technical", title: "Техническая структура", img: imgTemplate5 },
  { value: "collage", title: "Атмосферный коллаж", img: imgTemplate6 },
  { value: "dark", title: "Тёмная материя", bg: "#123332" },
];

/* --- Accompanying speech text (offered after the deck is done) ------------ */

// CTA card pinned in the chat that offers to write the defense speech.
export function AccompanyingTextCard({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white min-w-[132px] relative rounded-[16px] shrink-0 w-full text-left hover:bg-[#f2f6f8] transition-colors"
      data-name="Task Card"
    >
      <div className="flex flex-row items-center overflow-clip rounded-[inherit]">
        <div className="content-stretch flex gap-[4px] items-center pl-[12px] pr-[16px] py-[12px] relative w-full">
          <div className="relative shrink-0 size-[48px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTextIcon} />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center leading-[20px] min-w-px text-[14px]">
            <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] w-full">Создать сопроводительный текст</p>
            <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#7a7f82] w-full">Идеально, чтобы выступить на защите</p>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[16.5px] shadow-[0px_4px_20px_0px_rgba(139,139,139,0.08)]" />
    </button>
  );
}

// Yellow subscription gate shown in the chat right when the finished work is
// delivered — clicking it opens the paywall. (Figma 7628:67688)
export function SubscriptionCard() {
  const { open: openPaywall } = usePaywall();
  return (
    <button
      type="button"
      onClick={openPaywall}
      className="bg-[#fcffcf] border border-[#cbe601] border-solid content-stretch flex gap-[8px] items-start min-w-[132px] overflow-clip pl-[12px] pr-[16px] py-[12px] relative rounded-[16px] shrink-0 w-full text-left cursor-pointer transition-opacity hover:opacity-90"
      data-name="Subscription Card"
    >
      <div className="relative shrink-0 size-[48px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSubChart} />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center leading-[20px] min-w-px relative text-[14px]">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] w-full">Оплати подписку, чтобы получить доступ к своей работе</p>
        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#434546] w-full">Продолжай редактировать онлайн с умным ИИ агентом</p>
      </div>
    </button>
  );
}

function SpeechSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[#232323] text-[18px] w-full">{label}</p>
      <div className="content-stretch flex flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[8px] items-start leading-[24px] text-[#232323] text-[16px] w-full">{children}</div>
    </div>
  );
}

// The generated defense speech, split across the deck's slides.
export function SpeechDocument({ topic }: { topic: string }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-name="Speech">
      <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[32px] text-[#232323] text-[24px] w-full">Сопроводительный текст к защите</p>
        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#7a7f82] text-[14px]">Речь на 3–4 минуты · разбита по слайдам презентации</p>
      </div>

      <SpeechSection label="Слайд 1 · Титульный">
        <p className="w-full">{`Уважаемые члены комиссии! Вашему вниманию представляется презентация на тему «${topic}». В своём выступлении я коротко расскажу, почему эта тема важна, какую цель я перед собой ставил и к каким выводам пришёл.`}</p>
      </SpeechSection>

      <SpeechSection label="Слайд 2 · Актуальность и цель">
        <p className="w-full">{`Актуальность темы «${topic}» связана с тем, что она затрагивает вопросы, которые сохраняют значение и сегодня: без понимания этих процессов трудно объяснить многие последующие события и явления.`}</p>
        <p className="w-full">Цель работы — систематизировать материал по теме и выделить в нём главное. Чтобы её достичь, я поставил несколько задач: изучить проверенные источники, определить ключевые этапы и оценить их значение.</p>
      </SpeechSection>

      <SpeechSection label="Слайд 3 · Основная часть">
        <p className="w-full">Перейдём к основной части. В ходе работы я опирался на надёжные источники и постарался рассмотреть тему с разных сторон, не ограничиваясь одной точкой зрения.</p>
        <p className="w-full">Главный вывод здесь в том, что рассматриваемые процессы развивались не одномоментно, а поэтапно — и каждый следующий этап опирался на предыдущий. Именно эта последовательность и определила итоговый результат.</p>
      </SpeechSection>

      <SpeechSection label="Слайд 4 · Выводы и благодарность">
        <p className="w-full">В заключение подведу итог. Поставленная цель достигнута: материал систематизирован, а основные задачи выполнены.</p>
        <p className="w-full">{`Работа над темой «${topic}» ещё раз показала, насколько важно рассматривать явления в их развитии и взаимосвязи, — в этом и есть её главный практический смысл.`}</p>
        <p className="w-full">Доклад окончен. Благодарю за внимание — готов ответить на ваши вопросы.</p>
      </SpeechSection>
    </div>
  );
}
