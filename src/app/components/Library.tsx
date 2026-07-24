import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  MoreVertical,
  Search,
  Star,
  Upload,
  X,
} from "lucide-react";
import { LeftNav, type NavKey } from "./LeftNav";
import { EmptyState } from "./EmptyState";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  CREATED_WORKS,
  FILE_TYPES,
  FILE_TYPE_ICON,
  LEARNING,
  LEARNING_PREVIEW_COUNT,
  PROJECTS,
  PROJECTS_PREVIEW_COUNT,
  TOTAL_LEARNING,
  TOTAL_PROJECTS,
  UPLOADED_FILES,
  WORK_TYPES,
  WORK_TYPE_ICON,
  type FileRow,
  type FileType,
  type LearningItem,
  type Project,
  type WorkRow,
  type WorkType,
} from "./library/data";

const FONT_MED = "font-['Oceanic_Grotesk:Medium',sans-serif]";
const FONT_REG = "font-['Oceanic_Grotesk:Regular',sans-serif]";
const ROWS_PER_PAGE = 10;

// Deterministically pre-favorite ~1 in 5 rows so the "Избранное" filter has
// something to show without a per-row favouriting UI in the design.
const isSeededFavorite = (index: number) => index % 5 === 0;

/* -------------------------------------------------------------------------- */
/* Small building blocks                                                       */
/* -------------------------------------------------------------------------- */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className={`${FONT_MED} text-[24px] leading-[32px] text-[#232323]`}>{children}</p>;
}

function MoreLink({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${FONT_MED} inline-flex items-center gap-[8px] text-[16px] leading-[24px] text-[#232323] hover:opacity-70 transition-opacity whitespace-nowrap`}
    >
      {label}
      <ArrowRight size={24} />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Мои проекты — folder card                                                   */
/* -------------------------------------------------------------------------- */

export function FolderCard({ project, onOpen }: { project: Project; onOpen?: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen?.();
        }
      }}
      className="bg-white border border-[#e4ebef] border-solid drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] flex flex-col gap-[20px] items-start p-[24px] rounded-[20px] text-left hover:border-[#c8d3da] transition-colors w-full cursor-pointer"
    >
      <div className="flex items-start justify-between w-full">
        <div className="bg-white border border-[#e4ebef] border-solid flex items-center justify-center rounded-[12px] size-[40px] text-[#232323]">
          <FolderOpen size={20} strokeWidth={1.8} />
        </div>
        <ItemMenu />
      </div>
      <div className="flex flex-col gap-[4px] items-start w-full">
        <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323] overflow-hidden text-ellipsis whitespace-nowrap w-full`}>
          {project.title}
        </p>
        <div className="flex gap-[8px] items-center">
          <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669] whitespace-nowrap`}>{project.works} работы</p>
          <span className="h-[16px] w-px bg-[#e4ebef]" />
          <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669] whitespace-nowrap`}>{project.files} файлов</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Режим обучения — learning card                                              */
/* -------------------------------------------------------------------------- */

function LearningCard({ item }: { item: LearningItem }) {
  return (
    <div className="bg-white flex flex-col gap-[12px] items-start p-[24px] rounded-[20px] min-w-[264px]">
      <div className="flex items-start justify-between w-full">
        <p className="text-[40px] leading-[48px]">{item.emoji}</p>
        <ItemMenu />
      </div>
      <div className="flex flex-col gap-[12px] items-start w-full">
        <div className="flex flex-col gap-[4px] items-start w-full">
          <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323] overflow-hidden text-ellipsis whitespace-nowrap w-full`}>
            {item.title}
          </p>
          <div className="flex flex-wrap gap-x-[8px] gap-y-[4px] items-center">
            <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669] whitespace-nowrap`}>{item.mode}</p>
            <span className="h-[20px] w-px bg-[#e4ebef]" />
            <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669] whitespace-nowrap`}>{item.files} файлов</p>
            <span className="h-[20px] w-px bg-[#e4ebef]" />
            <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669] whitespace-nowrap`}>{item.materials} материалов</p>
          </div>
        </div>
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-[12px] items-center">
            <p className={`${FONT_MED} text-[14px] leading-[20px] text-[#333435] whitespace-nowrap`}>Прогресс изучения</p>
            <div className="bg-[#eef3ff] h-[8px] rounded-[100px] w-[74px] overflow-hidden">
              <div className="bg-[#286aff] h-full rounded-[100px]" style={{ width: `${item.progress}%` }} />
            </div>
          </div>
          <p className={`${FONT_MED} text-[14px] leading-[20px] text-[#333435] whitespace-nowrap`}>{item.progress}%</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Type badge (table cell)                                                      */
/* -------------------------------------------------------------------------- */

function TypeBadge({ label }: { label: string }) {
  return (
    <span className={`inline-flex w-fit bg-[#f2f6f8] border border-[#e4ebef] border-solid h-[24px] items-center px-[8px] rounded-[4px] ${FONT_REG} text-[12px] leading-[16px] text-[#7a7f82] whitespace-nowrap`}>
      {label}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared button (matches Figma: outer p-12, inner label px-8, icons 20px)      */
/* -------------------------------------------------------------------------- */

function FilterButton({
  label,
  leftIcon,
  rightIcon,
  active,
  onClick,
}: {
  label: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border border-solid transition-colors flex items-center justify-center p-[12px] rounded-[10px] whitespace-nowrap ${
        active ? "bg-[#fff7e6] border-[#ffd479]" : "bg-white border-[#e4ebef] hover:bg-[#f2f6f8]"
      }`}
    >
      {leftIcon}
      <span className={`flex items-center px-[8px] ${FONT_MED} text-[14px] leading-[20px] text-[#232323]`}>{label}</span>
      {rightIcon}
    </button>
  );
}

/* Dots menu shown on folder cards and learning cards. */
function ItemMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="text-[#626669] hover:text-[#232323] transition-colors shrink-0 size-[24px] flex items-center justify-center"
          aria-label="Действия"
        >
          <MoreVertical size={20} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>Поделиться</DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>Скачать</DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => e.stopPropagation()} className="text-red-600 focus:text-red-600">
          Удалить
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                   */
/* -------------------------------------------------------------------------- */

function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [];
  const push = (n: number) => out.push(n);
  push(1);
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) out.push("…");
  for (let i = start; i <= end; i++) push(i);
  if (end < total - 1) out.push("…");
  push(total);
  return out;
}

export function Pagination({
  current,
  total,
  onChange,
}: {
  current: number;
  total: number;
  onChange: (p: number) => void;
}) {
  if (total <= 1) return null;
  const cellBase = `flex items-center justify-center h-[44px] min-w-[44px] px-[12px] rounded-[10px] ${FONT_MED} text-[14px] transition-colors`;
  return (
    <div className="flex gap-[8px] items-center justify-center">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, current - 1))}
        disabled={current === 1}
        className={`${cellBase} bg-white border border-[#e4ebef] border-solid text-[#232323] disabled:opacity-40 enabled:hover:bg-[#f2f6f8]`}
        aria-label="Назад"
      >
        <ChevronLeft size={20} />
      </button>
      <div className="flex gap-[4px] items-center">
        {pageList(current, total).map((p, i) =>
          p === "…" ? (
            <span key={`e${i}`} className={`${cellBase} text-[#7a7f82]`}>…</span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              className={`${cellBase} ${p === current ? "bg-[#232323] text-white" : "bg-white text-[#232323] hover:bg-[#f2f6f8]"}`}
            >
              {p}
            </button>
          )
        )}
      </div>
      <button
        type="button"
        onClick={() => onChange(Math.min(total, current + 1))}
        disabled={current === total}
        className={`${cellBase} bg-white border border-[#e4ebef] border-solid text-[#232323] disabled:opacity-40 enabled:hover:bg-[#f2f6f8]`}
        aria-label="Вперёд"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Generic data table (used by both "Созданные работы" & "Загруженные файлы")  */
/* -------------------------------------------------------------------------- */

type TableItem = { id: string; name: string; type: string; project: string | null; date: string; icon: string };

function DataTable({
  title,
  items,
  filterOptions,
  filterAllLabel,
  filterValue,
  onFilterChange,
  favoritesOnly,
  onToggleFavorites,
  favorites,
}: {
  title: string;
  items: TableItem[];
  filterOptions: readonly string[];
  filterAllLabel: string;
  filterValue: string | null;
  onFilterChange: (v: string | null) => void;
  favoritesOnly: boolean;
  onToggleFavorites: () => void;
  favorites: Set<string>;
  }) {
  const [page, setPage] = useState(1);
  const [dateAsc, setDateAsc] = useState(false);
  const [nameAsc, setNameAsc] = useState<boolean | null>(null);

  const sorted = useMemo(() => {
    const copy = [...items];
    if (nameAsc !== null) {
      copy.sort((a, b) => (nameAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
    } else {
      const toTs = (d: string) => {
        const [dd, mm, yy] = d.split(".").map(Number);
        return new Date(yy, mm - 1, dd).getTime();
      };
      copy.sort((a, b) => (dateAsc ? toTs(a.date) - toTs(b.date) : toTs(b.date) - toTs(a.date)));
    }
    return copy;
  }, [items, dateAsc, nameAsc]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * ROWS_PER_PAGE, safePage * ROWS_PER_PAGE);

  const colClass = "grid grid-cols-[minmax(0,1fr)_169px_169px_169px] gap-[32px] items-center";

  return (
    <div className="flex flex-col w-full">
      {/* Header row: title + controls */}
      <div className="flex items-center justify-between gap-[16px] w-full mb-[20px]">
        <SectionTitle>{title}</SectionTitle>
        <div className="flex gap-[8px] items-center shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="bg-white border border-[#e4ebef] border-solid hover:bg-[#f2f6f8] transition-colors flex items-center justify-center p-[12px] rounded-[10px] whitespace-nowrap"
              >
                <span className={`flex items-center px-[8px] ${FONT_MED} text-[14px] leading-[20px] text-[#232323]`}>
                  {filterValue ?? filterAllLabel}
                </span>
                <ChevronDown size={20} className="text-[#7a7f82]" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={() => { onFilterChange(null); setPage(1); }}>
                {filterAllLabel}
              </DropdownMenuItem>
              {filterOptions.map((opt) => (
                <DropdownMenuItem key={opt} onClick={() => { onFilterChange(opt); setPage(1); }}>
                  {opt}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <FilterButton
            label="Избранное"
            active={favoritesOnly}
            onClick={() => { onToggleFavorites(); setPage(1); }}
            rightIcon={<Star size={20} className={favoritesOnly ? "fill-[#ffb020] text-[#ffb020]" : "text-[#7a7f82]"} />}
          />
        </div>
      </div>

      {/* Column headers */}
      <div className={`${colClass} pb-[16px] border-b border-[#e4ebef]`}>
        <button
          type="button"
          onClick={() => { setNameAsc((v) => (v === null ? true : !v)); }}
          className={`flex items-center gap-[8px] ${FONT_REG} text-[14px] leading-[20px] text-[#7a7f82] hover:text-[#232323] transition-colors`}
        >
          Название <ArrowUpDown size={16} />
        </button>
        <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#7a7f82]`}>Тип</p>
        <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#7a7f82]`}>Проект</p>
        <button
          type="button"
          onClick={() => { setNameAsc(null); setDateAsc((v) => !v); }}
          className={`flex items-center justify-end gap-[8px] ${FONT_REG} text-[14px] leading-[20px] text-[#7a7f82] hover:text-[#232323] transition-colors`}
        >
          Дата добавления <ArrowUpDown size={16} />
        </button>
      </div>

      {/* Rows */}
      {pageItems.length === 0 ? (
        <p className={`${FONT_REG} text-[14px] text-[#7a7f82] py-[24px] text-center`}>Ничего не найдено</p>
      ) : (
        <div className="flex flex-col">
          {pageItems.map((row) => (
            <div key={row.id} className={`${colClass} py-[16px] border-b border-[#e4ebef] group`}>
              <div className="flex items-center gap-[8px] min-w-0">
                <span className="shrink-0">{row.icon}</span>
                <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323] overflow-hidden text-ellipsis whitespace-nowrap`}>
                  {row.name}
                </p>
                {favorites.has(row.id) && <Star size={14} className="fill-[#ffb020] text-[#ffb020] shrink-0" />}
              </div>
              <div className="min-w-0">
                <TypeBadge label={row.type} />
              </div>
              <p className={`${FONT_REG} text-[16px] leading-[24px] text-[#232323] overflow-hidden text-ellipsis whitespace-nowrap min-w-0`}>
                {row.project ?? "—"}
              </p>
              <p className={`${FONT_REG} text-[16px] leading-[24px] text-[#232323] text-right whitespace-nowrap`}>{row.date}</p>
            </div>
          ))}
        </div>
      )}

      {/* Footer pagination */}
      <div className="pt-[32px]">
        <Pagination current={safePage} total={totalPages} onChange={setPage} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Library page                                                                 */
/* -------------------------------------------------------------------------- */

export function Library({
  onNavigate,
  onOpenProjects,
  onOpenProject,
}: {
  onNavigate?: (key: NavKey) => void;
  onOpenProjects?: () => void;
  onOpenProject?: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");

  const [workType, setWorkType] = useState<WorkType | null>(null);
  const [workFav, setWorkFav] = useState(false);
  const [fileType, setFileType] = useState<FileType | null>(null);
  const [fileFav, setFileFav] = useState(false);
  const [learningExpanded, setLearningExpanded] = useState(false);

  // Top chips act as a single-select section filter (not scroll anchors):
  // choosing one shows only that section; choosing it again clears the filter.
  const CHIPS = ["Мои проекты", "Подготовка к экзамену", "Изучение темы", "Созданные работы", "Загруженные документы"] as const;
  const [activeChip, setActiveChip] = useState<(typeof CHIPS)[number] | null>(null);

  const workFavorites = useMemo(
    () => new Set(CREATED_WORKS.filter((_, i) => isSeededFavorite(i)).map((w) => w.id)),
    []
  );
  const fileFavorites = useMemo(
    () => new Set(UPLOADED_FILES.filter((_, i) => isSeededFavorite(i)).map((f) => f.id)),
    []
  );

  const workItems: TableItem[] = useMemo(() => {
    return CREATED_WORKS.filter((w) => {
      if (workType && w.type !== workType) return false;
      if (workFav && !workFavorites.has(w.id)) return false;
      if (search && !w.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }).map((w: WorkRow) => ({ ...w, icon: WORK_TYPE_ICON[w.type] }));
  }, [workType, workFav, search, workFavorites]);

  const fileItems: TableItem[] = useMemo(() => {
    return UPLOADED_FILES.filter((f) => {
      if (fileType && f.type !== fileType) return false;
      if (fileFav && !fileFavorites.has(f.id)) return false;
      if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }).map((f: FileRow) => ({ ...f, icon: FILE_TYPE_ICON[f.type] }));
  }, [fileType, fileFav, search, fileFavorites]);

  const runSearch = () => setSearch(query.trim());
  const searchActive = search.trim().length > 0;
  const nothingFound = searchActive && workItems.length === 0 && fileItems.length === 0;

  // While searching, only the result tables are shown (chips ignored).
  const showProjects = !searchActive && (!activeChip || activeChip === "Мои проекты");
  const showLearning = !searchActive && (!activeChip || activeChip === "Подготовка к экзамену" || activeChip === "Изучение темы");
  const showWorks = searchActive ? workItems.length > 0 : !activeChip || activeChip === "Созданные работы";
  const showFiles = searchActive ? fileItems.length > 0 : !activeChip || activeChip === "Загруженные документы";
  const learningMode =
    activeChip === "Подготовка к экзамену" || activeChip === "Изучение темы" ? activeChip : null;
  const learningList = learningMode ? LEARNING.filter((l) => l.mode === learningMode) : LEARNING;

  return (
    <div className="bg-white flex items-stretch relative size-full min-h-svh" data-name="Библиотека">
      <LeftNav active="library" onNavigate={onNavigate} />

      <div className="bg-white flex-1 min-w-0">
        <div className="mx-auto max-w-[1220px] px-[24px] xl:px-[88px] pt-[56px] pb-[56px] flex flex-col gap-[36px]">
          {/* Header */}
          <div className="flex items-center justify-between gap-[16px]">
            <p className={`${FONT_MED} text-[40px] leading-[48px] text-[#232323]`}>Библиотека</p>
            <FilterButton label="Загрузить документ" leftIcon={<Upload size={20} strokeWidth={1.8} className="text-[#232323]" />} />
          </div>

          {/* Search + pills */}
          <div className="flex flex-col gap-[32px]">
            {/* Search card (matches Figma: padded card, grey input, black button) */}
            <div className="bg-white border border-[#f2f6f8] border-solid drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] flex flex-wrap gap-[20px] items-start p-[24px] rounded-[24px] w-full">
              <div className="flex-[1_0_0] min-w-[180px] flex items-center gap-[8px] bg-[#f2f6f8] border border-[#e4ebef] border-solid p-[16px] rounded-[12px]">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && runSearch()}
                  placeholder="Введи название задания"
                  className={`flex-1 min-w-0 bg-transparent outline-none ${FONT_REG} text-[16px] leading-[24px] text-[#232323] placeholder:text-[#7a7f82]`}
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => { setQuery(""); setSearch(""); }}
                    className={`${FONT_REG} text-[14px] text-[#7a7f82] hover:text-[#232323] shrink-0`}
                  >
                    Сбросить
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={runSearch}
                className="bg-[#232323] hover:bg-black transition-colors flex items-center justify-center h-[56px] min-w-[100px] px-[16px] rounded-[12px]"
              >
                <span className={`flex items-center px-[8px] ${FONT_MED} text-[16px] leading-[24px] text-white`}>Найти</span>
                <Search size={24} className="text-white" />
              </button>
            </div>

            <div className="flex flex-wrap gap-[16px]">
              {CHIPS.map((chip) => {
                const active = activeChip === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setActiveChip(active ? null : chip)}
                    className={`border border-[#e4ebef] border-solid h-[44px] flex gap-[8px] items-center justify-center rounded-[10px] ${FONT_REG} text-[16px] leading-[24px] text-[#232323] whitespace-nowrap transition-shadow ${
                      active
                        ? "bg-[#f2f6f8] pl-[12px] pr-[8px]"
                        : "bg-white px-[12px] hover:drop-shadow-[0px_4px_6px_rgba(139,139,139,0.08)]"
                    }`}
                  >
                    {chip}
                    {active && (
                      <span className="bg-[#e4ebef] flex items-center justify-center p-[2px] rounded-full shrink-0">
                        <X size={16} className="text-[#232323]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {nothingFound ? (
            <EmptyState onNewTask={() => onNavigate?.("new")} />
          ) : (
            <>
              {showProjects && (
                <div className="flex flex-col gap-[20px]">
                  <div className="flex items-center justify-between">
                    <SectionTitle>Мои проекты</SectionTitle>
                    <MoreLink label={`Ещё ${TOTAL_PROJECTS - PROJECTS_PREVIEW_COUNT}`} onClick={onOpenProjects} />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[20px]">
                    {PROJECTS.slice(0, PROJECTS_PREVIEW_COUNT).map((p) => (
                      <FolderCard key={p.id} project={p} onOpen={() => onOpenProject?.(p.id)} />
                    ))}
                  </div>
                </div>
              )}

              {showLearning && (
                <div className="bg-[#eef3ff] border border-[#d1dfff] border-solid rounded-[32px] p-[32px] flex flex-col gap-[20px]">
                  <div className="flex items-center justify-between gap-[20px]">
                    <SectionTitle>Режим обучения</SectionTitle>
                    <MoreLink
                      label={learningExpanded ? "Свернуть" : `Показать все ${TOTAL_LEARNING}`}
                      onClick={() => setLearningExpanded((v) => !v)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px]">
                    {(learningExpanded ? learningList : learningList.slice(0, LEARNING_PREVIEW_COUNT)).map((l) => (
                      <LearningCard key={l.id} item={l} />
                    ))}
                  </div>
                </div>
              )}

              {showWorks && (
                <DataTable
                  title="Созданные работы"
                  items={workItems}
                  filterOptions={WORK_TYPES}
                  filterAllLabel="Все типы"
                  filterValue={workType}
                  onFilterChange={(v) => setWorkType(v as WorkType | null)}
                  favoritesOnly={workFav}
                  onToggleFavorites={() => setWorkFav((v) => !v)}
                  favorites={workFavorites}
                />
              )}

              {showWorks && showFiles && <div className="h-px bg-[#e4ebef]" />}

              {showFiles && (
                <DataTable
                  title="Загруженные файлы"
                  items={fileItems}
                  filterOptions={FILE_TYPES}
                  filterAllLabel="Тип файла"
                  filterValue={fileType}
                  onFilterChange={(v) => setFileType(v as FileType | null)}
                  favoritesOnly={fileFav}
                  onToggleFavorites={() => setFileFav((v) => !v)}
                  favorites={fileFavorites}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
