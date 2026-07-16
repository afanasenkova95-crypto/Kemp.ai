import { useState } from "react";
import { Chip, ContinueButton, QuestionCard, QuestionnaireShell, RadioRow, Reveal, TopicCard } from "./questionnaire/parts";
import { Answers, labelOf } from "./questionnaire/answers";
import { PRES_IMAGE_OPTIONS, PRES_SLIDE_OPTIONS, PRES_SOURCE_OPTIONS, PRES_TEMPLATES } from "./presentation-parts";

/* Presentation questionnaire (1Step1440-1). Same progressive-reveal behavior as
 * the text-work flow. Shown after auth when the user asked for a presentation.
 * If a topic was already entered on the dashboard, the topic block is skipped. */

const IMAGE_OPTIONS = PRES_IMAGE_OPTIONS;
const SLIDE_OPTIONS = PRES_SLIDE_OPTIONS;
const SOURCE_OPTIONS = PRES_SOURCE_OPTIONS;
const TEMPLATES = PRES_TEMPLATES;

export function PresentationQuestionnaire({ initialTopic = "", onContinue, onHome }: { initialTopic?: string; onContinue?: (answers: Answers) => void; onHome?: () => void }) {
  const hasInitialTopic = initialTopic.trim().length > 0;

  const [topic, setTopic] = useState(initialTopic);
  const [topicSubmitted, setTopicSubmitted] = useState(hasInitialTopic);
  const [images, setImages] = useState<string | null>(null);
  const [slides, setSlides] = useState<string | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [design, setDesign] = useState<string | null>(null);

  const showImages = topicSubmitted;
  const showSlides = showImages && images !== null;
  const showSource = showSlides && slides !== null;
  const showDesign = showSource && source !== null;
  const showContinue = showDesign && design !== null;

  // Number of revealed blocks — drives auto-scroll to the newest question.
  const step = [topicSubmitted, showImages, showSlides, showSource, showDesign, showContinue].filter(Boolean).length;

  const handleContinue = () => {
    const imagesLabel = labelOf(IMAGE_OPTIONS, images);
    const slidesLabel = slides === "other" ? "Другое" : slides ?? "";
    const sourceLabel = source === "other" ? "Другое" : source ?? "";
    const designLabel = design === "other" ? "Другое" : labelOf(TEMPLATES, design);
    onContinue?.({
      title: topic,
      request: `Нужна презентация по теме «${topic}». Изображения — ${imagesLabel.toLowerCase()}. Слайдов: ${slidesLabel}. Источники: ${sourceLabel.toLowerCase()}. Дизайн: ${designLabel}.`,
      fields: [
        { label: "Тема", value: topic },
        { label: "Изображения", value: imagesLabel },
        { label: "Слайдов", value: slidesLabel },
        { label: "Источники", value: sourceLabel },
        { label: "Дизайн", value: designLabel },
      ],
    });
  };

  return (
    <QuestionnaireShell step={step} onLogoClick={onHome}>
      {!hasInitialTopic && (
        <Reveal>
          <TopicCard
            title="Введи тему презентации"
            hint="Например: «Древний Египет эпохи Нового царства», «Греко-персидские войны», «Падение Западной Римской империи» и т.д."
            placeholder="Тема презентации"
            value={topic}
            submitted={topicSubmitted}
            onChange={setTopic}
            onSubmit={() => topic.trim() && setTopicSubmitted(true)}
          />
        </Reveal>
      )}

      {showImages && (
        <Reveal>
          <QuestionCard title="Какие изображения будем использовать">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
                {IMAGE_OPTIONS.map((opt) => (
                  <RadioRow key={opt.value} option={opt} selected={images === opt.value} onSelect={() => setImages(opt.value)} />
                ))}
              </div>
            </div>
          </QuestionCard>
        </Reveal>
      )}

      {showSlides && (
        <Reveal>
          <QuestionCard title="Сколько слайдов будет в презентации">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
                <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full">
                  {SLIDE_OPTIONS.map((label) => (
                    <Chip key={label} label={label} selected={slides === label} onClick={() => setSlides(label)} />
                  ))}
                  <Chip label="Другое ..." muted onClick={() => setSlides("other")} selected={slides === "other"} />
                </div>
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

      {showDesign && (
        <Reveal>
        <QuestionCard title="Выбери дизайн">
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[16px] items-start pb-[20px] pt-[16px] px-[24px] relative size-full">
              <div className="content-start flex flex-wrap gap-[20px] items-start relative shrink-0 w-full">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.value}
                    type="button"
                    onClick={() => setDesign(tpl.value)}
                    className="content-stretch flex flex-col gap-[8px] items-start max-w-[168px] min-w-[132px] relative shrink-0 w-[168px] text-left"
                  >
                    <div
                      className="h-[94px] relative rounded-[12px] shrink-0 w-full overflow-hidden"
                      style={tpl.bg ? { backgroundColor: tpl.bg } : undefined}
                    >
                      {tpl.img && (
                        <img alt={tpl.title} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={tpl.img} />
                      )}
                      <div
                        aria-hidden
                        className={`absolute inset-0 pointer-events-none rounded-[12px] border ${design === tpl.value ? "border-[#232323] border-2" : "border-[#e4ebef]"}`}
                      />
                    </div>
                    <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#626669] text-[14px] w-full">
                      {tpl.title}
                    </p>
                  </button>
                ))}
              </div>
              <Chip label="Другое ..." muted onClick={() => setDesign("other")} selected={design === "other"} />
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
