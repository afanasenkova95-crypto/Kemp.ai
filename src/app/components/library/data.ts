/* ---------------------------------------------------------------------------
 * Mock data + domain types for the Library and Projects screens.
 * Kept in one module so both screens stay in sync (e.g. "Мои проекты" on the
 * library page and the full grid on the Projects page use the same list).
 * ------------------------------------------------------------------------- */

/** Filter values for the "Созданные работы" (created works) table. */
export const WORK_TYPES = [
  "Презентация",
  "Текстовая работа",
  "Сопроводительный текст",
  "Лекция",
  "Изображение",
  "Подкаст",
] as const;
export type WorkType = (typeof WORK_TYPES)[number];

/** Emoji shown in the first table cell, by work type. */
export const WORK_TYPE_ICON: Record<WorkType, string> = {
  "Презентация": "📊",
  "Текстовая работа": "📄",
  "Сопроводительный текст": "📝",
  "Лекция": "🎓",
  "Изображение": "🖼️",
  "Подкаст": "🎧",
};

/**
 * Filter values for the "Загруженные файлы" (uploaded files) table.
 * Each top-level type maps to a set of extensions (shown as a hint in the UI).
 */
export const FILE_TYPES = ["Документ", "Ссылка", "Изображение", "Видео", "Аудио"] as const;
export type FileType = (typeof FILE_TYPES)[number];

export const FILE_TYPE_EXTENSIONS: Record<FileType, string> = {
  "Документ": "PDF, Word, PowerPoint, Excel, OpenDocument",
  "Ссылка": "URL",
  "Изображение": "JPG, PNG, GIF, WebP, BMP, TIFF, HEIC",
  "Видео": "распознаётся речь",
  "Аудио": "MP3, WAV, M4A, OGG, FLAC, AAC, OPUS — распознаётся речь",
};

export const FILE_TYPE_ICON: Record<FileType, string> = {
  "Документ": "📄",
  "Ссылка": "🔗",
  "Изображение": "🖼️",
  "Видео": "🎬",
  "Аудио": "🎵",
};

/** Elements a project can contain (not every project has all three). */
export type ProjectElementKind = "presentation" | "text" | "accompanying";

export const PROJECT_ELEMENT_LABEL: Record<ProjectElementKind, string> = {
  presentation: "Презентация",
  text: "Текстовая работа",
  accompanying: "Сопроводительный текст",
};

export const PROJECT_ELEMENT_ICON: Record<ProjectElementKind, string> = {
  presentation: "📊",
  text: "📄",
  accompanying: "📝",
};

export type Project = {
  id: string;
  title: string;
  works: number;
  files: number;
  elements: ProjectElementKind[];
};

export type LearningItem = {
  id: string;
  emoji: string;
  title: string;
  mode: "Подготовка к экзамену" | "Изучение темы";
  files: number;
  materials: number;
  progress: number; // 0..100
};

export type WorkRow = {
  id: string;
  name: string;
  type: WorkType;
  project: string | null;
  date: string; // dd.mm.yyyy
};

export type FileRow = {
  id: string;
  name: string;
  type: FileType;
  project: string | null;
  date: string;
};

/* -------------------------------------------------------------------------- */
/* Deterministic pseudo-random helpers (stable output between renders/builds). */
/* -------------------------------------------------------------------------- */

function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}
const pick = <T,>(rng: () => number, arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)];
const pad = (n: number) => String(n).padStart(2, "0");
function makeDate(rng: () => number) {
  const year = 2024 + Math.floor(rng() * 3); // 2024..2026
  const month = 1 + Math.floor(rng() * 12);
  const day = 1 + Math.floor(rng() * 28);
  return `${pad(day)}.${pad(month)}.${year}`;
}

/* -------------------------------------------------------------------------- */
/* Projects                                                                    */
/* -------------------------------------------------------------------------- */

const NAMED_PROJECTS = [
  "Философия Древнего Рима до нашей эры",
  "Искусственный интеллект в образовании",
  "Экологические инициативы будущего",
  "Научные исследования океана",
  "Современные тренды в дизайне",
  "Социальные изменения XXI века",
  "Космические исследования и колонизация",
  "История технологий и прогресса",
];

const TOPIC_POOL = [
  "Древний Египет и его тайны",
  "Квантовая физика для начинающих",
  "Экономика развивающихся стран",
  "Психология принятия решений",
  "Биоразнообразие тропических лесов",
  "Архитектура эпохи Возрождения",
  "Нейросети и машинное обучение",
  "Мировая литература XX века",
  "Климатические изменения",
  "Генетика и наследственность",
  "История Великих географических открытий",
  "Основы предпринимательства",
  "Возобновляемая энергетика",
  "Античная мифология",
  "Робототехника и автоматизация",
  "Социология городов",
  "Химия повседневной жизни",
  "Теория игр в экономике",
  "Средневековые государства Европы",
  "Астрономия и устройство Вселенной",
  "Цифровая безопасность",
  "Музыкальные направления современности",
  "География мирового океана",
  "Философия сознания",
  "Инновации в медицине",
];

const ELEMENT_SETS: ProjectElementKind[][] = [
  ["presentation", "text", "accompanying"],
  ["presentation", "text"],
  ["text", "accompanying"],
  ["presentation"],
  ["text"],
  ["presentation", "accompanying"],
];

export const TOTAL_PROJECTS = 202;
export const PROJECTS_PREVIEW_COUNT = 8;

export const PROJECTS: Project[] = (() => {
  const rng = makeRng(101);
  const list: Project[] = [];
  for (let i = 0; i < TOTAL_PROJECTS; i++) {
    const title = i < NAMED_PROJECTS.length ? NAMED_PROJECTS[i] : `${pick(rng, TOPIC_POOL)} · ${i + 1}`;
    const elements = ELEMENT_SETS[Math.floor(rng() * ELEMENT_SETS.length)];
    list.push({
      id: `proj-${i + 1}`,
      title,
      works: elements.length,
      files: 3 + Math.floor(rng() * 8),
      elements,
    });
  }
  return list;
})();

/* -------------------------------------------------------------------------- */
/* Learning mode (Режим обучения)                                              */
/* -------------------------------------------------------------------------- */

export const TOTAL_LEARNING = 27;
export const LEARNING_PREVIEW_COUNT = 6;

export const LEARNING: LearningItem[] = (() => {
  // First six match the Figma design exactly (emoji, title, mode, progress).
  const seed = [
    { emoji: "🏛️", title: "История древнего Рима", mode: "Подготовка к экзамену", progress: 15 },
    { emoji: "🏺", title: "Легенды древнего Греции", mode: "Подготовка к экзамену", progress: 100 },
    { emoji: "📜", title: "Мифы и сказания средневековья", mode: "Изучение темы", progress: 15 },
    { emoji: "🏺", title: "Секреты и сказания древних цивилизаций", mode: "Подготовка к экзамену", progress: 15 },
    { emoji: "🔢", title: "Загадки чисел и их влияние на мир", mode: "Изучение темы", progress: 15 },
    { emoji: "🔭", title: "Физика: тайны Вселенной и её законы", mode: "Изучение темы", progress: 15 },
  ] as const;
  const emojis = ["📚", "🧪", "🌍", "🎨", "🧠", "🎼", "🗺️", "⚛️", "🦖", "🏺"];
  const rng = makeRng(202);
  const list: LearningItem[] = seed.map((s, i) => ({
    id: `learn-${i + 1}`,
    emoji: s.emoji,
    title: s.title,
    mode: s.mode,
    files: 7,
    materials: 5,
    progress: s.progress,
  }));
  for (let i = seed.length; i < TOTAL_LEARNING; i++) {
    list.push({
      id: `learn-${i + 1}`,
      emoji: pick(rng, emojis),
      title: pick(rng, TOPIC_POOL),
      mode: rng() > 0.5 ? "Подготовка к экзамену" : "Изучение темы",
      files: 4 + Math.floor(rng() * 8),
      materials: 3 + Math.floor(rng() * 6),
      progress: Math.floor(rng() * 101),
    });
  }
  return list;
})();

/* -------------------------------------------------------------------------- */
/* Created works (Созданные работы)                                            */
/* -------------------------------------------------------------------------- */

const WORK_NAME_POOL = [
  "Древний Рим: Путь к Империи",
  "Изменение глобальной стратегии",
  "Основы математического анализа",
  "Загадки Вселенной: чёрные дыры",
  "Тайны океана: подводный мир",
  "Римская цивилизация: основы",
  "Космические путешествия будущего",
  "История технологий человечества",
  "Экология городов",
  "Искусственный интеллект сегодня",
  "Философия стоицизма",
  "Ренессанс и его наследие",
  "Основы квантовой механики",
  "Мировые религии",
  "Генетический код жизни",
];

export const CREATED_WORKS: WorkRow[] = (() => {
  const rng = makeRng(303);
  const list: WorkRow[] = [];
  const total = 66;
  for (let i = 0; i < total; i++) {
    const type = pick(rng, WORK_TYPES);
    const hasProject = rng() > 0.4;
    list.push({
      id: `work-${i + 1}`,
      name: `${pick(rng, WORK_NAME_POOL)}${i % 3 === 0 ? ` — часть ${1 + (i % 5)}` : ""}`,
      type,
      project: hasProject ? pick(rng, PROJECTS.slice(0, 24)).title : null,
      date: makeDate(rng),
    });
  }
  return list;
})();

/* -------------------------------------------------------------------------- */
/* Uploaded files (Загруженные файлы)                                          */
/* -------------------------------------------------------------------------- */

const FILE_NAME_POOL = [
  "Древний Египет: Путешествие во времени",
  "Анализ рынка: инновационные подходы",
  "Основы теории вероятностей",
  "Тайны космоса: путешествие к звёздам",
  "Глубины морей: неизведанные существа",
  "Древние цивилизации: культура и наследие",
  "Будущее космических исследований",
  "Эволюция технологий: влияние на общество",
  "Венеция: город на воде",
  "Загадки древних пирамид",
  "Мир насекомых",
  "Революция в энергетике",
];

const FILE_EXT: Record<FileType, string[]> = {
  "Документ": [".pdf", ".docx", ".pptx", ".xlsx", ".odt"],
  "Ссылка": [""],
  "Изображение": [".png", ".jpg", ".webp"],
  "Видео": [".mp4", ".mov"],
  "Аудио": [".mp3", ".wav", ".m4a"],
};

export const UPLOADED_FILES: FileRow[] = (() => {
  const rng = makeRng(404);
  const list: FileRow[] = [];
  const total = 66;
  for (let i = 0; i < total; i++) {
    const type = pick(rng, FILE_TYPES);
    const ext = pick(rng, FILE_EXT[type]);
    const hasProject = rng() > 0.5;
    list.push({
      id: `file-${i + 1}`,
      name: `${pick(rng, FILE_NAME_POOL)}${ext}`,
      type,
      project: hasProject ? pick(rng, PROJECTS.slice(0, 24)).title : null,
      date: makeDate(rng),
    });
  }
  return list;
})();
