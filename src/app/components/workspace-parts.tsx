import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { WorkspaceTab } from "./Editor";

/* ---------------------------------------------------------------------------
 * Shared workspace chrome for the new editor layout (Figma 7836:144112):
 *   Header | LeftBar (Созданные работы / Документы / Скиллы) | Document | Chat
 * plus the apps-grid MenuDrawer opened from the header.
 * ------------------------------------------------------------------------- */

export type FileKind = "doc" | "slides" | "pdf" | "word" | "xls";

// Compact colored file-type glyph used in the sidebar rows.
function FileGlyph({ kind }: { kind: FileKind }) {
  const cn = "size-[32px] shrink-0";
  switch (kind) {
    case "slides":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <rect x="5" y="6" width="22" height="15.5" rx="2.5" fill="#FF8A3D" />
          <path d="M16 21.5v4M12 25.5h8" stroke="#FF8A3D" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="9.5" y="14" width="3" height="4" rx="1" fill="#fff" />
          <rect x="14.5" y="11" width="3" height="7" rx="1" fill="#fff" />
          <rect x="19.5" y="13" width="3" height="5" rx="1" fill="#fff" />
        </svg>
      );
    case "pdf":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <path d="M9 4h9l6 6v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#FF5A4D" />
          <path d="M18 4l6 6h-5a1 1 0 0 1-1-1z" fill="#D93B2E" />
          <path d="M10.5 20.5h11M10.5 23h7" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "xls":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <path d="M9 4h9l6 6v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#1EA362" />
          <path d="M18 4l6 6h-5a1 1 0 0 1-1-1z" fill="#137A47" />
          <path d="M11 15l3 3.5L11 22M21 15l-3 3.5L21 22" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "word":
    case "doc":
    default:
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <path d="M9 4h9l6 6v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#2C7EF8" />
          <path d="M18 4l6 6h-5a1 1 0 0 1-1-1z" fill="#1A5FD0" />
          <path d="M11 15h10M11 18.5h10M11 22h6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

// Small monochrome action glyphs shown in the section headers.
function ActionGlyph({ name }: { name: "plus" | "upload" | "search" }) {
  const common = { fill: "none", stroke: "#232323", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className="size-[20px]" viewBox="0 0 20 20" aria-hidden>
      {name === "plus" && <path d="M10 4v12M4 10h12" {...common} />}
      {name === "search" && (<><circle cx="9" cy="9" r="6" {...common} /><path d="m17 17-3.2-3.2" {...common} /></>)}
      {name === "upload" && (<><path d="M10 13V4M6.5 7.2 10 3.7l3.5 3.5" {...common} /><path d="M4 13.5v1.5c0 .6.4 1 1 1h10c.6 0 1-.4 1-1v-1.5" {...common} /></>)}
    </svg>
  );
}

export type SidebarWork = {
  id: string;
  title: string;
  type: string;
  kind: FileKind;
  active?: boolean;
  onClick?: () => void;
};

function WorkRow({ work }: { work: SidebarWork }) {
  return (
    <button
      type="button"
      onClick={work.onClick}
      className={`flex gap-[8px] h-[44px] items-center w-full text-left rounded-[8px] px-[6px] transition-colors ${work.active ? "bg-[#f2f6f8]" : "hover:bg-[#f2f6f8]"}`}
    >
      <FileGlyph kind={work.kind} />
      <div className="content-stretch flex flex-1 flex-col items-start justify-center min-w-px">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{work.title}</p>
        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] text-[#7a7f82] text-[12px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{work.type}</p>
      </div>
    </button>
  );
}

function SectionHeader({ label, actions }: { label: string; actions?: React.ReactNode }) {
  return (
    <div className="flex gap-[8px] items-center w-full">
      <p className="flex-1 font-['Oceanic_Grotesk:Medium',sans-serif] leading-[16px] text-[#7a7f82] text-[12px] uppercase min-w-px">{label}</p>
      {actions}
    </div>
  );
}

function LinkButton({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#7a7f82] text-[14px] underline cursor-pointer hover:text-[#232323] transition-colors text-left">
      {children}
    </button>
  );
}

const SAMPLE_SOURCES: { title: string; meta: string }[] = [
  { title: "Исторические архивы", meta: "pdf • 25 Мб" },
  { title: "Исследования Древнего Рима", meta: "https://shm.ru/articles/istor..." },
  { title: "Артефакты и документы", meta: "pdf • 10 Мб" },
  { title: "Записи о Римской империи", meta: "pdf • 12 Мб" },
];

function Divider() {
  return <div className="h-px w-full bg-[#e4ebef] shrink-0" />;
}

type Source = { title: string; meta: string };

// Popup shown when a source is clicked.
function SourcePopup({ source, onClose }: { source: Source; onClose: () => void }) {
  const isLink = source.meta.startsWith("http");
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-[24px] bg-black/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-[24px] w-full max-w-[520px] p-[24px] flex flex-col gap-[20px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-[16px]">
            <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[28px] text-[#232323] text-[20px]">{source.title}</p>
            <button
              type="button"
              aria-label="Закрыть"
              onClick={onClose}
              className="bg-[#f2f6f8] border border-[#e4ebef] border-solid flex items-center justify-center size-[36px] rounded-[10px] shrink-0 cursor-pointer hover:bg-[#e4ebef] transition-colors"
            >
              <svg className="size-[18px]" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M5 5l10 10M15 5 5 15" stroke="#232323" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#7a7f82] text-[14px] break-words">{source.meta}</p>
          <div className="bg-[#f2f6f8] rounded-[16px] h-[220px] flex items-center justify-center">
            <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#7a7f82] text-[14px]">Превью источника</p>
          </div>
          {isLink ? (
            <a
              href={source.meta}
              target="_blank"
              rel="noreferrer"
              className="bg-[#232323] hover:bg-black transition-colors flex h-[44px] items-center justify-center rounded-[10px] font-['Oceanic_Grotesk:Medium',sans-serif] text-white text-[14px]"
            >
              Открыть ссылку
            </a>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="bg-[#232323] hover:bg-black transition-colors flex h-[44px] items-center justify-center rounded-[10px] font-['Oceanic_Grotesk:Medium',sans-serif] text-white text-[14px]"
            >
              Скачать
            </button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Persistent left sidebar of the workspace. "Созданные работы" is driven by the
// current project + a static sample library; sources are static.
function MenuGlyph() {
  return (
    <svg className="size-[24px]" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h16" stroke="#232323" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function LeftBar({ works, onAdd }: { works: SidebarWork[]; onAdd?: () => void }) {
  const [openSource, setOpenSource] = useState<Source | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const content = () => (
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[20px] w-full">
        {/* Созданные работы */}
        <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
          <SectionHeader
            label="Созданные работы"
            actions={
              <button type="button" aria-label="Новая работа" onClick={onAdd} className="flex items-center justify-center size-[20px] cursor-pointer hover:opacity-70 transition-opacity">
                <ActionGlyph name="plus" />
              </button>
            }
          />
          <div className="content-stretch flex flex-col gap-[2px] items-start w-full">
            {works.map((w) => (
              <WorkRow key={w.id} work={w} />
            ))}
          </div>
          <LinkButton>Ещё 24 работы</LinkButton>
        </div>

        <Divider />

        {/* Источники */}
        <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
          <SectionHeader
            label="Источники"
            actions={
              <div className="flex gap-[8px] items-center">
                <button type="button" aria-label="Загрузить" className="flex items-center justify-center size-[20px] cursor-pointer hover:opacity-70 transition-opacity">
                  <ActionGlyph name="upload" />
                </button>
                <button type="button" aria-label="Найти" className="flex items-center justify-center size-[20px] cursor-pointer hover:opacity-70 transition-opacity">
                  <ActionGlyph name="search" />
                </button>
              </div>
            }
          />
          <div className="content-stretch flex flex-col gap-[2px] items-start w-full">
            {SAMPLE_SOURCES.map((s) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setOpenSource(s)}
                className="flex flex-col gap-[2px] items-start text-left w-full rounded-[8px] px-[6px] py-[6px] hover:bg-[#f2f6f8] transition-colors cursor-pointer"
              >
                <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{s.title}</p>
                <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] text-[#7a7f82] text-[12px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{s.meta}</p>
              </button>
            ))}
          </div>
          <LinkButton>Ещё 44 источника</LinkButton>
        </div>
      </div>
  );
  return (
    <>
      {/* Desktop sidebar (≥ 1100px) */}
      <div className="hidden min-[1100px]:block bg-white border-[#e4ebef] border-r border-solid h-full overflow-y-auto shrink-0 w-[240px]" data-name="Left Bar_Workspace">
        {content()}
      </div>

      {/* Compact (< 1100px): dropdown trigger + panel */}
      <div className="min-[1100px]:hidden absolute left-[12px] top-[12px] z-30">
        <button
          type="button"
          aria-label="Работы и источники"
          onClick={() => setMenuOpen((v) => !v)}
          className="bg-white border border-[#e4ebef] border-solid flex items-center justify-center size-[44px] rounded-[10px] cursor-pointer hover:bg-[#f2f6f8] transition-colors"
        >
          <MenuGlyph />
        </button>
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
            <div
              className="absolute top-[52px] left-0 z-30 w-[300px] max-h-[70vh] overflow-y-auto bg-white border border-[#e4ebef] border-solid rounded-[16px] shadow-[0px_4px_20px_0px_rgba(139,139,139,0.12)]"
              onClick={() => setMenuOpen(false)}
            >
              {content()}
            </div>
          </>
        )}
      </div>

      {openSource && <SourcePopup source={openSource} onClose={() => setOpenSource(null)} />}
    </>
  );
}

/* ---------------------------------------------------------------------------
 * Apps-grid menu drawer (Figma 7836:144118)
 * ------------------------------------------------------------------------- */

function MenuIcon({ name }: { name: "write" | "solve" | "presentation" | "tasks" | "bonuses" | "support" | "user" }) {
  const common = { fill: "none", stroke: "#232323", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className="size-[24px] shrink-0" viewBox="0 0 24 24" aria-hidden>
      {name === "write" && (<><path d="M5 4.5h9.5a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 0-1.5-1.5H5z" {...common} /><path d="M16 6.5h1.5A1.5 1.5 0 0 1 19 8v11.5" {...common} /><path d="M8 8.5h4M8 11.5h4" {...common} /></>)}
      {name === "solve" && (<><path d="M7 3.5h6l5 5v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19.5V5A1.5 1.5 0 0 1 7 3.5z" {...common} /><path d="M13 3.5V8.5h5" {...common} /><path d="M9 13.5l2 2 4-4" {...common} /></>)}
      {name === "presentation" && (<><path d="M4 4.5h16" {...common} /><rect x="5.5" y="4.5" width="13" height="9" rx="1.5" {...common} /><path d="M12 13.5v3M9 20l3-3.5 3 3.5" {...common} /></>)}
      {name === "tasks" && (<><path d="M5 4.5h14a1 1 0 0 1 1 1v9l-5.5 5.5H6a1 1 0 0 1-1-1z" {...common} /><path d="M20 14.5h-4a1.5 1.5 0 0 0-1.5 1.5v4" {...common} /><path d="M8.5 9h7M8.5 12h4" {...common} /></>)}
      {name === "bonuses" && (<><path d="M4 8.5 5.2 5h13.6L20 8.5" {...common} /><path d="M4 8.5h16v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z" {...common} /><path d="M9 8.5v3a3 3 0 0 0 6 0v-3" {...common} /></>)}
      {name === "support" && (<><path d="M5 13v-1a7 7 0 0 1 14 0v1" {...common} /><rect x="3.5" y="12.5" width="3.5" height="6" rx="1.5" {...common} /><rect x="17" y="12.5" width="3.5" height="6" rx="1.5" {...common} /><path d="M19 18.5v.5a3 3 0 0 1-3 3h-2" {...common} /></>)}
      {name === "user" && (<><circle cx="12" cy="8.5" r="3.5" fill="#fff" stroke="#fff" strokeWidth="1.7" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0z" fill="#fff" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" /></>)}
    </svg>
  );
}

function MenuRow({ icon, label, onClick }: { icon: React.ComponentProps<typeof MenuIcon>["name"]; label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="content-stretch flex gap-[12px] items-center p-[12px] relative rounded-[12px] w-full text-left cursor-pointer hover:bg-[#f2f6f8] transition-colors"
    >
      <MenuIcon name={icon} />
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[#232323] text-[16px] whitespace-nowrap">{label}</p>
    </button>
  );
}

// Slide-in apps menu shown over the right side of the workspace.
export function MenuDrawer({ open, onClose, onHome }: { open: boolean; onClose: () => void; onHome?: () => void }) {
  const go = () => {
    onClose();
    onHome?.();
  };
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="absolute inset-0 z-40 bg-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="absolute right-[16px] top-[16px] bottom-[16px] z-50 w-[360px] max-w-[calc(100%-32px)] bg-white border border-[#f2f6f8] border-solid rounded-[20px] shadow-[0px_4px_20px_0px_rgba(139,139,139,0.08)] overflow-y-auto"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top bar: token badge + close */}
            <div className="content-stretch flex gap-[12px] items-center justify-end px-[20px] py-[12px] w-full">
              <div className="bg-white border border-[#e4ebef] border-solid content-stretch flex gap-[4px] h-[44px] items-center justify-center px-[12px] rounded-[10px]">
                <svg className="size-[20px]" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <rect x="3" y="5.5" width="14" height="10" rx="2.5" stroke="#232323" strokeWidth="1.7" />
                  <path d="M13 10h1.5" stroke="#232323" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] px-[4px] text-[#232323] text-[14px]">128</p>
              </div>
              <button
                type="button"
                aria-label="Закрыть меню"
                onClick={onClose}
                className="bg-[#f2f6f8] border border-[#e4ebef] border-solid flex items-center justify-center size-[44px] rounded-[10px] cursor-pointer hover:bg-[#e4ebef] transition-colors"
              >
                <svg className="size-[20px]" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path d="M5 5l10 10M15 5 5 15" stroke="#232323" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="content-stretch flex flex-col gap-[40px] items-start px-[12px] pb-[32px] pt-[12px] w-full">
              <div className="content-stretch flex flex-col gap-[12px] items-start w-full px-[4px]">
                <div className="content-stretch flex flex-col gap-[2px] items-start w-full">
                  <MenuRow icon="write" label="Написать работу" onClick={go} />
                  <MenuRow icon="solve" label="Решить задачу" onClick={go} />
                  <MenuRow icon="presentation" label="Создать презентацию" onClick={go} />
                </div>
                <Divider />
                <div className="content-stretch flex flex-col gap-[2px] items-start w-full">
                  <MenuRow icon="tasks" label="Мои задания" onClick={onClose} />
                  <MenuRow icon="bonuses" label="Кабинет бонусов" onClick={onClose} />
                  <MenuRow icon="support" label="Служба поддержки" onClick={onClose} />
                </div>
              </div>

              <div className="content-stretch flex flex-col gap-[16px] items-start w-full px-[12px]">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-[#232323] hover:bg-black transition-colors content-stretch flex gap-[8px] h-[56px] items-center justify-center rounded-[12px] w-full cursor-pointer"
                >
                  <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-white text-[16px]">Профиль</p>
                  <MenuIcon name="user" />
                </button>
                <div className="content-stretch flex gap-[16px] items-start w-full">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="bg-white border border-[#e4ebef] border-solid flex flex-1 h-[56px] items-center justify-center rounded-[12px] cursor-pointer hover:bg-[#f2f6f8] transition-colors"
                    aria-label="Telegram"
                  >
                    <svg className="size-[24px]" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M20 5 3.5 11.3c-.9.35-.9 1.6.05 1.85l4.2 1.15 1.6 4.9c.25.7 1.1.85 1.6.3l2.15-2.3 4.15 3.05c.6.45 1.45.1 1.6-.6L21.9 6.1c.2-.9-.7-1.5-1.5-1.1z" fill="#232323" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="bg-white border border-[#e4ebef] border-solid flex flex-1 h-[56px] items-center justify-center rounded-[12px] cursor-pointer hover:bg-[#f2f6f8] transition-colors"
                    aria-label="ВКонтакте"
                  >
                    <span className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] text-[18px]">VK</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
