import { useState } from "react";
import { Chip, ContinueButton, InlineInput, Option, QuestionCard, QuestionnaireShell, RadioRow, Reveal, TopicCard } from "./questionnaire/parts";
import { Answers, labelOf } from "./questionnaire/answers";

// Free-text answers that mean the user actually wants a presentation.
const looksLikePresentation = (text: string) => /презентац|слайд|презу|презы/i.test(text);

/* Text-work questionnaire (1Step1440). Questions are revealed one at a time —
 * the next appears only after the previous is answered. If a topic was already
 * entered on the dashboard, the "Введи тему работы" block is skipped. */

const TYPE_OPTIONS: Option[] = [
  { value: "referat", title: "Реферат (популярно ⭐️)", desc: "15–25 страниц, обзор литературы по теме. Самый ходовой вариант для истории" },
  { value: "course", title: "Курсовая работа", desc: "25–35 страниц, исследование с главами, научный аппарат, анализ источников" },
  { value: "report", title: "Доклад", desc: "5–10 страниц, устное выступление с тезисами" },
  { value: "essay", title: "Эссе", desc: "2–5 страниц, авторская позиция по проблеме" },
  { value: "control", title: "Контрольная работа", desc: "10–20 страниц, теория + задания по древней истории" },
  { value: "other", title: "Другое" },
];

const PERIOD_OPTIONS = [
  "Восточные славане до государства",
  "Киевская Русь (IX - XII вв.)",
  "До Монгольского нашествия",
  "Весь домонгольский период целиком",
  "Реши за меня",
];

const REQUIREMENT_OPTIONS: Option[] = [
  { value: "gost", title: "Стандартный ГОСТ", desc: "Times New Roman 14 пт, полуторный интервал, стандартные поля — без особых методичек" },
  { value: "method", title: "Пришлю методичку", desc: " меня есть методичка/положение кафедры — скину файлом позже" },
  { value: "other", title: "Другое" },
];

const SOURCE_OPTIONS = ["Да, загружу", "Нет, найди сам"];

export function Questionnaire({ initialTopic = "", onContinue, onHome, onSwitchToPresentation }: { initialTopic?: string; onContinue?: (answers: Answers) => void; onHome?: () => void; onSwitchToPresentation?: (topic: string) => void }) {
  const hasInitialTopic = initialTopic.trim().length > 0;

  const [topic, setTopic] = useState(initialTopic);
  const [topicSubmitted, setTopicSubmitted] = useState(hasInitialTopic);
  const [type, setType] = useState<string | null>(null);
  const [otherType, setOtherType] = useState("");
  const [otherTypeSubmitted, setOtherTypeSubmitted] = useState(false);
  const [period, setPeriod] = useState<string | null>(null);
  const [requirement, setRequirement] = useState<string | null>(null);
  const [source, setSource] = useState<string | null>(null);

  // When "Другое" is chosen we wait for the free-text value before moving on.
  const typeResolved = type !== null && (type !== "other" || otherTypeSubmitted);

  const handleOtherTypeSubmit = () => {
    const value = otherType.trim();
    if (!value) return;
    // A free-text "presentation" answer jumps straight into the presentation flow.
    if (looksLikePresentation(value)) {
      onSwitchToPresentation?.(topic);
      return;
    }
    setOtherTypeSubmitted(true);
  };

  const selectType = (value: string) => {
    setType(value);
    setOtherTypeSubmitted(false);
  };

  const showType = topicSubmitted;
  const showPeriod = showType && typeResolved;
  const showRequirement = showPeriod && period !== null;
  const showSource = showRequirement && requirement !== null;
  const showContinue = showSource && source !== null;

  // Number of revealed blocks — drives auto-scroll to the newest question.
  const step = [topicSubmitted, showType, showPeriod, showRequirement, showSource, showContinue].filter(Boolean).length;

  const handleContinue = () => {
    const typeLabel = type === "other" ? otherType.trim() : labelOf(TYPE_OPTIONS, type);
    const periodLabel = period === "other" ? "Другое" : period ?? "";
    const requirementLabel = labelOf(REQUIREMENT_OPTIONS, requirement);
    const sourceLabel = source === "other" ? "Другое" : source ?? "";
    onContinue?.({
      title: topic,
      request: `Нужна работа по теме «${topic}». Тип — ${typeLabel}. Период: ${periodLabel}. Требования: ${requirementLabel}. Источники: ${sourceLabel.toLowerCase()}.`,
      fields: [
        { label: "Тема", value: topic },
        { label: "Тип работы", value: typeLabel },
        { label: "Период", value: periodLabel },
        { label: "Источники", value: sourceLabel },
      ],
    });
  };

  return (
    <QuestionnaireShell step={step} onLogoClick={onHome}>
      {!hasInitialTopic && (
        <Reveal>
          <TopicCard
            title="Введи тему работы"
            hint="Например: «Древний Египет эпохи Нового царства», «Греко-персидские войны», «Падение Западной Римской империи» и т.д."
            placeholder="Тема работы"
            value={topic}
            submitted={topicSubmitted}
            onChange={setTopic}
            onSubmit={() => topic.trim() && setTopicSubmitted(true)}
          />
        </Reveal>
      )}

      {showType && (
        <Reveal>
          <QuestionCard title="Какой тип работы нужен?">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
                {TYPE_OPTIONS.map((opt) => (
                  <RadioRow key={opt.value} option={opt} selected={type === opt.value} onSelect={() => selectType(opt.value)} />
                ))}
                {type === "other" && (
                  <div className="pl-[32px] w-full">
                    <InlineInput
                      value={otherType}
                      placeholder="Например: презентация, конспект, реферат…"
                      submitted={otherTypeSubmitted}
                      onChange={setOtherType}
                      onSubmit={handleOtherTypeSubmit}
                    />
                  </div>
                )}
              </div>
            </div>
          </QuestionCard>
        </Reveal>
      )}

      {showPeriod && (
        <Reveal>
          <QuestionCard title="Какой период охватить?">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
                <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full">
                  {PERIOD_OPTIONS.map((label) => (
                    <Chip key={label} label={label} selected={period === label} onClick={() => setPeriod(label)} />
                  ))}
                  <Chip label="Другое ..." muted onClick={() => setPeriod("other")} selected={period === "other"} />
                </div>
              </div>
            </div>
          </QuestionCard>
        </Reveal>
      )}

      {showRequirement && (
        <Reveal>
          <QuestionCard title="Какие требования по объёму и оформлению? Есть методичка кафедры?">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
                {REQUIREMENT_OPTIONS.map((opt) => (
                  <RadioRow key={opt.value} option={opt} selected={requirement === opt.value} onSelect={() => setRequirement(opt.value)} />
                ))}
              </div>
            </div>
          </QuestionCard>
        </Reveal>
      )}

      {showSource && (
        <Reveal>
          <QuestionCard title="Есть ли у тебя источники?">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
                <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full">
                  {SOURCE_OPTIONS.map((label) => (
                    <Chip key={label} label={label} selected={source === label} onClick={() => setSource(label)} />
                  ))}
                  <Chip label="Другое ..." muted onClick={() => setSource("other")} selected={source === "other"} />
                </div>
              </div>
            </div>
          </QuestionCard>
        </Reveal>
      )}

      {showContinue && (
        <Reveal>
          <ContinueButton label="Продолжить" onClick={handleContinue} />
        </Reveal>
      )}
    </QuestionnaireShell>
  );
}
