import { useMemo, useState } from "react";
import { ArrowLeft, ChevronRight, Folder, FolderCheck, Plus, Search, Upload, X } from "lucide-react";
import { LeftNav, type NavKey } from "./LeftNav";
import { FolderCard, Pagination } from "./Library";
import { EmptyState } from "./EmptyState";
import {
  PROJECTS,
  PROJECT_ELEMENT_ICON,
  PROJECT_ELEMENT_LABEL,
  type Project,
  type ProjectElementKind,
} from "./library/data";

const FONT_MED = "font-['Oceanic_Grotesk:Medium',sans-serif]";
const FONT_REG = "font-['Oceanic_Grotesk:Regular',sans-serif]";
const PER_PAGE = 24;

/* -------------------------------------------------------------------------- */
/* Project detail — shows the elements a project contains                       */
/* (presentation / text work / accompanying text — not every project has all)   */
/* -------------------------------------------------------------------------- */

function ElementCard({
  kind,
  projectTitle,
  onOpen,
}: {
  kind: ProjectElementKind;
  projectTitle: string;
  onOpen?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="bg-white border border-[#e4ebef] border-solid drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] flex flex-col gap-[16px] items-start p-[24px] rounded-[20px] text-left hover:border-[#c8d3da] transition-colors w-full cursor-pointer"
    >
      <div className="flex items-center justify-between w-full">
        <span className="text-[32px] leading-[40px]">{PROJECT_ELEMENT_ICON[kind]}</span>
        <ChevronRight size={20} className="text-[#7a7f82]" />
      </div>
      <div className="flex flex-col gap-[4px]">
        <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323]`}>{PROJECT_ELEMENT_LABEL[kind]}</p>
        <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669] overflow-hidden text-ellipsis whitespace-nowrap`}>
          {projectTitle}
        </p>
      </div>
    </button>
  );
}

function ProjectDetail({
  project,
  onBack,
  onOpenWork,
}: {
  project: Project;
  onBack: () => void;
  onOpenWork?: (title: string, flow: "text" | "presentation") => void;
}) {
  return (
    <div className="flex flex-col gap-[32px]">
      <div className="flex flex-col gap-[16px]">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-[6px] ${FONT_MED} text-[14px] text-[#626669] hover:text-[#232323] transition-colors w-fit`}
        >
          <ArrowLeft size={16} />
          Все проекты
        </button>
        <div className="flex flex-col gap-[4px]">
          <p className={`${FONT_MED} text-[40px] leading-[48px] text-[#232323]`}>{project.title}</p>
          <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#626669]`}>
            {project.works} работы · {project.files} файлов
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px]">
        {project.elements.map((kind) => (
          <ElementCard
            key={kind}
            kind={kind}
            projectTitle={project.title}
            onOpen={() => onOpenWork?.(project.title, kind === "presentation" ? "presentation" : "text")}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Create-project modal (two steps: name → optional add-ons)                    */
/* -------------------------------------------------------------------------- */

function CreateProjectModal({ onClose, onCreate }: { onClose: () => void; onCreate: (name: string) => void }) {
  const [step, setStep] = useState<"create" | "created">("create");
  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [sourceQuery, setSourceQuery] = useState("");

  const CloseBtn = (
    <button
      type="button"
      aria-label="Закрыть"
      onClick={onClose}
      className="text-[#7a7f82] hover:text-[#232323] transition-colors shrink-0"
    >
      <X size={24} />
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[24px] bg-black/20" onClick={onClose}>
      <div
        className="bg-white rounded-[24px] w-full max-w-[560px] p-[24px] flex flex-col gap-[20px] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {step === "create" ? (
          <>
            <div className="flex items-center justify-between gap-[16px]">
              <p className={`${FONT_MED} text-[24px] leading-[32px] text-[#232323]`}>Создать проект</p>
              {CloseBtn}
            </div>
            <div className="flex flex-col items-center gap-[8px] py-[8px]">
              <button
                type="button"
                className="bg-[#f2f6f8] rounded-[16px] size-[88px] flex items-center justify-center text-[#232323] hover:bg-[#e4ebef] transition-colors"
              >
                <Folder size={32} strokeWidth={1.8} />
              </button>
              <p className={`${FONT_REG} text-[14px] text-[#7a7f82]`}>Выбрать иконку</p>
            </div>
            <div className="flex flex-col gap-[8px]">
              <p className={`${FONT_MED} text-[14px] leading-[20px] text-[#232323]`}>Название проекта</p>
              <input
                value={name}
                autoFocus
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && name.trim() && setStep("created")}
                placeholder="Название проекта"
                className={`w-full bg-white border border-[#e4ebef] border-solid rounded-[12px] p-[16px] outline-none ${FONT_REG} text-[16px] text-[#232323] placeholder:text-[#7a7f82] focus:border-[#c8d3da]`}
              />
            </div>
            <div className="flex justify-end gap-[12px]">
              <button
                type="button"
                onClick={onClose}
                className={`bg-white border border-[#e4ebef] border-solid hover:bg-[#f2f6f8] transition-colors flex h-[44px] items-center justify-center px-[20px] rounded-[10px] ${FONT_MED} text-[14px] text-[#232323]`}
              >
                Отмена
              </button>
              <button
                type="button"
                disabled={!name.trim()}
                onClick={() => setStep("created")}
                className={`bg-[#232323] enabled:hover:bg-black disabled:opacity-40 transition-colors flex h-[44px] items-center justify-center px-[20px] rounded-[10px] ${FONT_MED} text-[14px] text-white`}
              >
                Создать
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-end">{CloseBtn}</div>
            <div className="flex flex-col items-center gap-[8px] text-center">
              <FolderCheck size={40} strokeWidth={1.8} className="text-[#232323]" />
              <p className={`${FONT_MED} text-[24px] leading-[32px] text-[#232323]`}>Проект создан</p>
              <p className={`${FONT_REG} text-[14px] text-[#7a7f82]`}>Дополни проект по желанию.</p>
            </div>

            <div className="flex flex-col gap-[8px]">
              <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323]`}>Инструкции</p>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Добавь правила, чтобы настроить ответы."
                rows={3}
                className={`w-full bg-white border border-[#e4ebef] border-solid rounded-[12px] p-[16px] outline-none resize-none ${FONT_REG} text-[16px] text-[#232323] placeholder:text-[#7a7f82] focus:border-[#c8d3da]`}
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323]`}>Файлы и источники</p>
              <div className="bg-white border border-[#e4ebef] border-solid rounded-[12px] flex items-center gap-[8px] px-[16px] h-[48px]">
                <Search size={20} className="text-[#7a7f82] shrink-0" />
                <input
                  value={sourceQuery}
                  onChange={(e) => setSourceQuery(e.target.value)}
                  placeholder="Найти веб-источники или ввести URL"
                  className={`flex-1 min-w-0 bg-transparent outline-none ${FONT_REG} text-[16px] text-[#232323] placeholder:text-[#7a7f82]`}
                />
              </div>
              <div className="border border-[#e4ebef] border-dashed rounded-[12px] flex flex-col items-center justify-center gap-[12px] py-[28px]">
                <Upload size={28} className="text-[#b0b7bb]" />
                <p className={`${FONT_REG} text-[14px] text-[#7a7f82]`}>Перетащи или нажми для загрузки</p>
                <button
                  type="button"
                  className={`bg-white border border-[#e4ebef] border-solid hover:bg-[#f2f6f8] transition-colors flex items-center gap-[6px] h-[36px] px-[12px] rounded-[10px] ${FONT_MED} text-[14px] text-[#232323]`}
                >
                  <Plus size={18} /> Добавить
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { onCreate(name); onClose(); }}
              className={`bg-[#232323] hover:bg-black transition-colors flex h-[52px] shrink-0 items-center justify-center rounded-[12px] ${FONT_MED} text-[16px] text-white`}
            >
              Начать
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Projects page                                                                */
/* -------------------------------------------------------------------------- */

export function Projects({
  onNavigate,
  initialProjectId,
  onOpenWork,
}: {
  onNavigate?: (key: NavKey) => void;
  initialProjectId?: string | null;
  onOpenWork?: (title: string, flow: "text" | "presentation") => void;
}) {
  const [openId, setOpenId] = useState<string | null>(initialProjectId ?? null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [newProjects, setNewProjects] = useState<Project[]>([]);
  const [showCreate, setShowCreate] = useState(false);

  const allProjects = useMemo(() => [...newProjects, ...PROJECTS], [newProjects]);
  const openProject = openId ? allProjects.find((p) => p.id === openId) ?? null : null;

  const filtered = useMemo(
    () => allProjects.filter((p) => p.title.toLowerCase().includes(query.toLowerCase())),
    [allProjects, query]
  );

  const createProject = (name: string) => {
    setNewProjects((prev) => [
      { id: `new-${Date.now()}`, title: name.trim() || "Новый проект", works: 0, files: 0, elements: [] },
      ...prev,
    ]);
    setQuery("");
    setPage(1);
  };
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div className="bg-white flex items-stretch relative size-full min-h-svh" data-name="Проекты">
      <LeftNav active="projects" onNavigate={onNavigate} />

      <div className="bg-white flex-1 min-w-0">
        <div className="mx-auto max-w-[1220px] px-[24px] xl:px-[88px] py-[56px] flex flex-col gap-[40px]">
          {openProject ? (
            <ProjectDetail project={openProject} onBack={() => setOpenId(null)} onOpenWork={onOpenWork} />
          ) : (
            <>
              <div className="flex items-center justify-between gap-[16px]">
                <p className={`${FONT_MED} text-[40px] leading-[48px] text-[#232323]`}>Проекты</p>
                <button
                  type="button"
                  onClick={() => setShowCreate(true)}
                  className={`bg-[#232323] hover:bg-black transition-colors flex items-center justify-center gap-[8px] h-[44px] px-[16px] rounded-[10px] ${FONT_MED} text-[14px] text-white`}
                >
                  <Plus size={20} />
                  Новый проект
                </button>
              </div>

              <div className="bg-white border border-[#e4ebef] border-solid rounded-[16px] flex items-center gap-[8px] px-[16px] h-[56px] w-full">
                <Search size={20} className="text-[#7a7f82] shrink-0" />
                <input
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                  placeholder="Поиск по проектам"
                  className={`flex-1 bg-transparent outline-none ${FONT_REG} text-[16px] text-[#232323] placeholder:text-[#7a7f82]`}
                />
              </div>

              {pageItems.length === 0 ? (
                <EmptyState onNewTask={() => onNavigate?.("new")} />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[20px]">
                  {pageItems.map((p) => (
                    <FolderCard key={p.id} project={p} onOpen={() => setOpenId(p.id)} />
                  ))}
                </div>
              )}

              <div className="pt-[8px]">
                <Pagination current={safePage} total={totalPages} onChange={setPage} />
              </div>
            </>
          )}
        </div>
      </div>
      {showCreate && <CreateProjectModal onClose={() => setShowCreate(false)} onCreate={createProject} />}
    </div>
  );
}
