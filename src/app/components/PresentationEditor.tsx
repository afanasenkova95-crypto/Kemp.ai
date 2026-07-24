import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import svg from "../../imports/Container-3/svg-nniovhgei8";
import imgPlaceholder from "../../imports/Container-2/0ce64b699f16f734eae93df5b7c922419a4b10b7.png";
import imgTextIcon from "../../imports/Container-3/939069872d09469a11c20b4750345f849636bed5.png";
import { Answers } from "./questionnaire/answers";
import { Slides, StudyProgress, SubscriptionCard, THUMBS } from "./presentation-parts";
import { usePaywall } from "./Paywall";
import { AssistantText, BottomToolbar, ChatInput, EmptyWork, FadeIn, Header, MaterialsView, SummaryCard, Tabs, TypingIndicator, UserBubble, type WorkspaceTab, type Work } from "./Editor";
import { LeftBar, type SidebarWork } from "./workspace-parts";

/* Presentation workspace. Mirrors the text editor's staged experience: the chat
 * echoes the user's brief, "generates" the deck step by step, then reveals the
 * finished slides and offers to create the accompanying speaker text. Rendered
 * faithfully from the Container-2 (generation) and Container-3 (result) imports. */


/* --- Presentation toolbar (finished state, from Container-3) --------------- */

function PresToolButton({ path, viewBox, inset, label }: { path: string; viewBox: string; inset: string; label: string }) {
  return (
    <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] p-[12px] relative rounded-[10px] shrink-0">
      <div className="overflow-clip relative shrink-0 size-[20px]">
        <div className="absolute" style={{ inset }}>
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={viewBox}>
            <path d={path} fill="var(--fill-0, #232323)" />
          </svg>
        </div>
      </div>
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] px-[8px] text-[#232323] text-[14px] whitespace-nowrap">{label}</p>
    </div>
  );
}

function PresToolbar() {
  const { open: openPaywall } = usePaywall();
  const items = [
    { path: svg.pf860b80, viewBox: "0 0 15 15", inset: "12.5%", label: "Изображение" },
    { path: svg.p33d05a80, viewBox: "0 0 16.6667 16.6667", inset: "8.33%", label: "График" },
    { path: svg.p25fdab80, viewBox: "0 0 16.6667 15.8333", inset: "12.5% 8.33% 8.33% 8.33%", label: "Таблица" },
    { path: svg.p1ded9800, viewBox: "0 0 16.6667 16.6667", inset: "8.33%", label: "Элементы" },
    { path: svg.p92a81a0, viewBox: "0 0 16.6667 16.6667", inset: "8.33%", label: "Текст" },
    { path: svg.p16e3d70, viewBox: "0 0 15 15", inset: "12.5%", label: "Фон" },
  ];
  return (
    <div className="bg-white h-[52px] relative shrink-0 w-full" data-name="Editor bar_Presentation">
      <div className="flex flex-row items-end justify-center overflow-clip size-full">
        <div className="content-stretch flex items-end justify-center px-[32px] relative size-full">
          <div className="flex-[1_0_0] h-full max-w-[1280px] min-w-px relative">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-between py-[4px] relative size-full">
                <div onClick={openPaywall} className="content-stretch flex gap-[2px] items-center relative shrink-0 cursor-pointer">
                  {items.map((it, i) => (
                    <div key={it.label} className="content-stretch flex items-center">
                      <PresToolButton {...it} />
                      {i < items.length - 1 && <div className="h-[44px] w-px bg-[#e4ebef]" />}
                    </div>
                  ))}
                </div>
                <div onClick={openPaywall} className="content-stretch flex gap-[12px] items-center relative shrink-0 cursor-pointer">
                  <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
                    <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
                    <div className="overflow-clip relative shrink-0 size-[20px]">
                      <div className="absolute inset-[21.42%_20.83%_20.25%_33.33%]">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 11.6667">
                          <path d={svg.p3f79ad80} fill="var(--fill-0, #232323)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
                    <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
                    <div className="overflow-clip relative shrink-0 size-[20px]">
                      <div className="absolute inset-[4.17%]">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                          <path d={svg.p1b8fbf0} fill="var(--fill-0, #232323)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#232323] content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
                    <div className="overflow-clip relative shrink-0 size-[20px]">
                      <div className="absolute inset-[8.33%_8.33%_20.83%_8.33%]">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 14.1667">
                          <path d={svg.pdf8dbf0} fill="var(--fill-0, white)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e4ebef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

/* --- Main column (placeholder ↔ slides) ----------------------------------- */

function MainColumn({
  slideCount,
  answers,
  activeTab,
  onSelectTab,
  onCloseTab,
  closedTabs,
  speechStarted,
  speechReady,
  speechTopic,
}: {
  slideCount: number;
  answers: Answers;
  activeTab: WorkspaceTab;
  onSelectTab: (t: WorkspaceTab) => void;
  onCloseTab: (t: WorkspaceTab) => void;
  closedTabs: WorkspaceTab[];
  speechStarted: boolean;
  speechReady: boolean;
  speechTopic: string;
}) {
  const { open: openPaywall } = usePaywall();
  const gatedCopy = (e: React.ClipboardEvent | React.MouseEvent) => {
    e.preventDefault();
    openPaywall();
  };
  const slidesReady = slideCount > 0;
  const complete = slideCount >= THUMBS.length;
  const works: Work[] = [
    { tab: "text", title: "Текстовая работа", subtitle: "Готовый текст твоей работы", icon: imgTextIcon, ready: false },
    { tab: "presentation", title: "Презентация", subtitle: "Слайды к твоей работе", icon: imgPlaceholder, ready: slidesReady },
  ];
  const allTabs: WorkspaceTab[] = speechStarted ? ["materials", "presentation", "speech"] : ["materials", "presentation"];
  const tabs = allTabs.filter((t) => !closedTabs.includes(t));
  const rawTopic = (answers.title || "").trim();
  const topicLabel = rawTopic ? rawTopic.charAt(0).toUpperCase() + rawTopic.slice(1) : "";
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-w-px relative" data-name="Main Content">
      <div className="bg-[#f2f6f8] overflow-y-auto flex-[1_0_0] min-h-px relative w-full">
        <div className="flex flex-col items-center min-h-full">
          <div className="content-stretch flex flex-col gap-[24px] items-center pb-[20px] pt-[32px] px-[32px] relative w-full flex-1">
            <AnimatePresence mode="wait">
              {activeTab === "speech" ? (
                speechReady ? (
                  <motion.div
                    key="speech"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    onCopy={gatedCopy}
                    onCut={gatedCopy}
                    onContextMenu={gatedCopy}
                    className="bg-white drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] max-w-[1280px] relative rounded-[24px] w-full"
                  >
                    <div className="content-stretch flex flex-col items-center p-[24px] relative w-full">
                      <SpeechDocument topic={speechTopic} />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="speech-building"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white flex-1 min-h-[420px] relative rounded-[20px] w-full self-stretch"
                  >
                    <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center p-[64px] relative">
                        <motion.div
                          className="relative shrink-0 size-[178px]"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTextIcon} />
                        </motion.div>
                        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center">Пишу сопроводительный текст…</p>
                      </div>
                    </div>
                  </motion.div>
                )
              ) : activeTab === "text" ? (
                <motion.div key="text-empty" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="w-full flex flex-1 flex-col items-center self-stretch">
                  <EmptyWork icon={imgTextIcon} text="Текстовая работа не создавалась в этом проекте." />
                </motion.div>
              ) : slidesReady ? (
                <motion.div
                  key="slides"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full flex flex-col items-center"
                >
                  <Slides count={slideCount} complete={complete} />
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white flex-1 min-h-[420px] relative rounded-[20px] w-full self-stretch"
                >
                  <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center p-[64px] relative">
                      <motion.div
                        className="relative shrink-0 size-[178px]"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholder} />
                      </motion.div>
                      <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center">Собираю твою презентацию…</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      {activeTab === "presentation" && slidesReady ? <PresToolbar /> : <BottomToolbar />}
    </div>
  );
}

/* --- Chat pieces specific to the presentation flow ------------------------ */

function AccompanyingTextCard({ onClick }: { onClick?: () => void }) {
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

/* --- Accompanying speech text (generated for the defense) ----------------- */

function SpeechSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[#232323] text-[18px] w-full">{label}</p>
      <div className="content-stretch flex flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[8px] items-start leading-[24px] text-[#232323] text-[16px] w-full">{children}</div>
    </div>
  );
}

function SpeechDocument({ topic }: { topic: string }) {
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

/* --- Editor screen -------------------------------------------------------- */

type MsgId = "summary" | "start" | "done" | "speechStart" | "speechDone";

export function PresentationEditor({ answers, onCreateAccompanyingText, onHome, preloaded = false }: { answers: Answers; onCreateAccompanyingText?: () => void; onHome?: () => void; preloaded?: boolean }) {
  const [shown, setShown] = useState<MsgId[]>(preloaded ? ["summary", "start", "done"] : []);
  const [typing, setTyping] = useState(false);
  const [slideCount, setSlideCount] = useState(preloaded ? THUMBS.length : 0);
  // What sits pinned right above the composer: nothing, the study progress, or
  // the "create accompanying text" card. The study block only lives here while
  // slides are being generated, then it's replaced by the card.
  const [pinned, setPinned] = useState<"none" | "study" | "cta">(preloaded ? "cta" : "none");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("presentation");
  // Accompanying-speech sub-flow: after the deck is done, clicking the CTA
  // generates a defense speech inline and opens it in a new tab.
  const [speechStarted, setSpeechStarted] = useState(false);
  const [speechReady, setSpeechReady] = useState(false);
  const [closedTabs, setClosedTabs] = useState<WorkspaceTab[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const openTab = (t: WorkspaceTab) => {
    setClosedTabs((prev) => prev.filter((x) => x !== t));
    setActiveTab(t);
  };
  const closeTab = (t: WorkspaceTab) => {
    const available: WorkspaceTab[] = speechStarted ? ["materials", "presentation", "speech"] : ["materials", "presentation"];
    const visible = available.filter((x) => !closedTabs.includes(x));
    if (visible.length <= 1) return;
    const nextClosed = closedTabs.includes(t) ? closedTabs : [...closedTabs, t];
    setClosedTabs(nextClosed);
    if (activeTab === t) {
      const remaining = available.filter((x) => !nextClosed.includes(x));
      if (remaining[0]) setActiveTab(remaining[0]);
    }
  };

  const handleCreateSpeech = () => {
    if (speechStarted) return;
    setSpeechStarted(true);
    setPinned("none");
    setActiveTab("speech");
    onCreateAccompanyingText?.();
  };

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    const add = (id: MsgId) => setShown((prev) => [...prev, id]);

    // Preloaded (an already-finished presentation): show the completed deck
    // immediately and skip the generation animation.
    if (preloaded) return;

    (async () => {
      // 1. Recap what the user asked for.
      await wait(1200); if (cancelled) return;
      setTyping(true); await wait(2400); if (cancelled) return;
      setTyping(false); add("summary"); await wait(900); if (cancelled) return;

      // 2. Announce the start.
      setTyping(true); await wait(2600); if (cancelled) return;
      setTyping(false); add("start"); await wait(800); if (cancelled) return;

      // 3. Generate the slides one after another, with the progress card pinned.
      setPinned("study"); await wait(1200); if (cancelled) return;
      for (let i = 1; i <= THUMBS.length; i++) {
        await wait(1900); if (cancelled) return;
        setSlideCount(i);
      }
      await wait(1200); if (cancelled) return;
      setPinned("none"); await wait(500); if (cancelled) return;

      // 4. Wrap up and offer the accompanying text.
      setTyping(true); await wait(2600); if (cancelled) return;
      setTyping(false); add("done"); setPinned("cta");
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  // Generate the accompanying speech once the user clicks the CTA.
  useEffect(() => {
    if (!speechStarted) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    (async () => {
      setShown((prev) => [...prev, "speechStart"]);
      setTyping(true);
      await wait(2800); if (cancelled) return;
      setTyping(false);
      setSpeechReady(true);
      setShown((prev) => [...prev, "speechDone"]);
    })();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [speechStarted]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [shown, typing, slideCount, pinned, speechStarted, speechReady]);

  const has = (id: MsgId) => shown.includes(id);
  const generating = !has("done") || (speechStarted && !speechReady);

  // Real context from the questionnaire, so the chat narrates *this* deck.
  const rawTopic = answers.title.trim();
  const topic = rawTopic.charAt(0).toUpperCase() + rawTopic.slice(1);
  const fieldValue = (label: string) => answers.fields.find((f) => f.label === label)?.value ?? "";
  const designLabel = fieldValue("Дизайн");
  const imagesLabel = fieldValue("Изображения");
  const total = THUMBS.length;
  const withImages = !/без/i.test(imagesLabel);
  const imagesPhrase = /без/i.test(imagesLabel)
    ? ", без изображений"
    : /свои|загруж/i.test(imagesLabel)
      ? " и добавляю твои изображения"
      : " и подбираю иллюстрации нейросетью";

  const projTitle = answers.title || "Новый проект";
  const sidebarWorks: SidebarWork[] = [
    { id: "pres", title: projTitle, type: "Презентация", kind: "slides", active: activeTab === "presentation", onClick: () => openTab("presentation") },
    ...(speechStarted
      ? [{ id: "speech", title: projTitle, type: "Сопроводительный текст", kind: "doc" as const, active: activeTab === "speech", onClick: () => openTab("speech") }]
      : []),
    { id: "w1", title: "Влияние римской культуры", type: "Текстовая работа", kind: "doc" as const, onClick: () => openTab("text") },
    { id: "w2", title: "Древний Рим: Легенды и мифы", type: "Презентация", kind: "slides" as const, onClick: () => openTab("presentation") },
  ];

  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full h-svh overflow-hidden" data-name="Container">
      <Header title={answers.title || "Новый проект"} onLogoClick={onHome} />
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-hidden relative w-full" data-name="Document Container">
        <LeftBar works={sidebarWorks} onAdd={onHome} />
        <MainColumn slideCount={slideCount} answers={answers} activeTab={activeTab} onSelectTab={openTab} onCloseTab={closeTab} closedTabs={closedTabs} speechStarted={speechStarted} speechReady={speechReady} speechTopic={topic} />
        <div className="bg-white h-full max-w-[720px] relative shrink-0 w-[400px] flex flex-col" data-name="Chat">
          {/* Scrolling conversation */}
          <div ref={scrollRef} className="flex-1 min-h-px overflow-y-auto">
            <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] pb-[8px] relative min-h-full justify-end">
              <FadeIn>
                <UserBubble>{answers.request}</UserBubble>
              </FadeIn>

              {has("summary") && (
                <FadeIn>
                  <AssistantText>Отлично, разобрался с задачей! Вот что я понял — проверь, всё ли верно:</AssistantText>
                  <div className="mt-[16px] w-full">
                    <SummaryCard title="Презентация" fields={answers.fields} />
                  </div>
                </FadeIn>
              )}

              {has("start") && (
                <FadeIn>
                  <AssistantText>
                    <p className="mb-[8px] leading-[24px]">{`Приступаю! Продумываю структуру презентации по теме «${topic}» и распределяю материал по слайдам.`}</p>
                    <p className="leading-[24px]">{`Собираю слайды в дизайне «${designLabel}»${imagesPhrase} — они появляются слева по мере готовности.`}</p>
                  </AssistantText>
                </FadeIn>
              )}

              {has("done") && (
                <FadeIn>
                  <AssistantText>
                    <p className="mb-[8px] leading-[24px]">{`Готово — презентация собрана! ✨ ${total} слайдов в дизайне «${designLabel}»${withImages ? ", с заголовками, тезисами и иллюстрациями" : ", с заголовками и тезисами"}.`}</p>
                    <p className="leading-[24px]">Скоро откроем полный доступ к презентации — скачивание, редактирование слайдов и работу онлайн.</p>
                  </AssistantText>
                </FadeIn>
              )}

              {has("done") && (
                <FadeIn>
                  <AssistantText>Хочешь, подготовлю сопроводительный текст для выступления на защите? 👇</AssistantText>
                </FadeIn>
              )}

              {has("speechStart") && (
                <FadeIn>
                  <AssistantText>{`Отлично! Пишу сопроводительный текст — короткую речь на защиту минуты на 3–4, разложенную по слайдам презентации «${topic}». Секунду…`}</AssistantText>
                </FadeIn>
              )}

              {has("speechDone") && (
                <FadeIn>
                  <AssistantText>
                    <p className="mb-[8px] leading-[24px]">Готово — сопроводительный текст готов! ✨ Он открылся в новой вкладке «Сопроводительный текст» слева.</p>
                    <p className="leading-[24px]">Разбил его по слайдам, добавил вступление и благодарность в конце — можно репетировать прямо по нему и править под себя.</p>
                  </AssistantText>
                </FadeIn>
              )}

              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full">
                  <TypingIndicator />
                </motion.div>
              )}
            </div>
          </div>

          {/* Pinned footer: transient card (above) + composer */}
          <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] pt-[8px] relative shrink-0 w-full">
            <AnimatePresence mode="wait">
              {pinned === "study" && (
                <motion.div
                  key="study"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <StudyProgress ready={slideCount} total={THUMBS.length} />
                </motion.div>
              )}
              {pinned === "cta" && !speechStarted && (
                <motion.div
                  key="cta"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <AccompanyingTextCard onClick={handleCreateSpeech} />
                </motion.div>
              )}
            </AnimatePresence>
            <ChatInput generating={generating} />
          </div>
          <div aria-hidden className="absolute border-[#e4ebef] border-l border-solid inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
