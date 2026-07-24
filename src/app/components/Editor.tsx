import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import svgPaths from "../../imports/Container/svg-0pu0u654b0";
import imgResearch from "../../imports/Container/f2eea789d3e9227b9b48fe84adf1c0508588122e.png";
import imgPresentation from "../../imports/Container/cd48125659b1ac4302b67815bc7ec52359993fc9.png";
import imgTypewriter from "../../imports/Container-1/7e33a3f47864f4a92cd0cabd838a401afb8a9924.png";
import imgToolSkills from "../imports/materials/tool-skills.png";
import imgToolScheduled from "../imports/materials/tool-scheduled.png";
import inputSvgPaths from "../../imports/Input/svg-q8l6ot7t82";
import presSvgPaths from "../../imports/Container-3/svg-nniovhgei8";
import { Answers } from "./questionnaire/answers";
import { usePaywall } from "./Paywall";
import { Chip, RadioRow } from "./questionnaire/parts";
import {
  AccompanyingTextCard,
  PRES_IMAGE_OPTIONS,
  PRES_SLIDE_OPTIONS,
  PRES_SOURCE_OPTIONS,
  PRES_TEMPLATES,
  Slides,
  SpeechDocument,
  StudyProgress,
  SubscriptionCard,
  THUMBS,
} from "./presentation-parts";
import { LeftBar, type SidebarWork } from "./workspace-parts";

// Pause glyph (shown in the composer while the assistant is generating).
const pausePath = inputSvgPaths.pf2bc800;

/* Workspace / editor screen (Container), rendered faithfully from the Figma
 * import but driven dynamically: the chat replays the generation step by step —
 * echoing the user's inputs, "thinking", then revealing the finished work and an
 * offer to build a presentation. */

/* ---------------------------------------------------------------------------
 * Header
 * ------------------------------------------------------------------------- */

export function Header({ title, onLogoClick }: { title: string; onLogoClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute border-[#e4ebef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[20px] items-center justify-center px-[32px] py-[16px] relative size-full">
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
          <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-center min-w-px relative" data-name="Content">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px not-italic relative" data-name="Name">
              <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] min-w-full overflow-hidden relative shrink-0 text-[#232323] text-[16px] text-ellipsis">
                {title}
              </p>
              <div className="content-stretch flex font-['Oceanic_Grotesk:Regular',sans-serif] gap-[8px] items-start leading-[20px] relative shrink-0 text-[#7a7f82] text-[14px] whitespace-nowrap">
                <p className="relative shrink-0">название моего проекта</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-name="Buttons">
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
                <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0">
                  <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="headphones">
                    <div className="absolute inset-[4.17%_12.5%_16.67%_12.5%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15.8333">
                        <path d={svgPaths.p2545bf00} fill="var(--fill-0, #232323)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] gap-[4px] p-[12px] relative rounded-[10px] shrink-0">
                  <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="wallet">
                    <div className="absolute inset-[12.5%]">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                        <path d={svgPaths.p3d787580} fill="var(--fill-0, #232323)" />
                      </svg>
                    </div>
                  </div>
                  <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] px-[8px] whitespace-nowrap">25</p>
                </div>
              </div>
              <div className="bg-[#f2f6f8] content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0">
                <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="dots-grid">
                  <div className="absolute inset-[16.67%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                      <path d={svgPaths.p3854a880} fill="var(--fill-0, #232323)" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Tabs bar + main document area
 * ------------------------------------------------------------------------- */

export type WorkspaceTab = "materials" | "text" | "presentation" | "speech";

type TabIcon = { path: string; viewBox: string; inset: string };

const TAB_ICONS: Record<WorkspaceTab, TabIcon> = {
  materials: { path: svgPaths.p49fa380, viewBox: "0 0 17.6667 13.3333", inset: "16.67% 3.33% 16.67% 8.33%" },
  text: { path: svgPaths.p2fcdc480, viewBox: "0 0 15 16.6488", inset: "4.26% 12.5% 12.5% 12.5%" },
  presentation: { path: presSvgPaths.p1636ba80, viewBox: "0 0 15 16.8417", inset: "8.33% 12.5% 7.46% 12.5%" },
  speech: { path: svgPaths.p2fcdc480, viewBox: "0 0 15 16.6488", inset: "4.26% 12.5% 12.5% 12.5%" },
};

function TabItem({ id, label, subtitle, active, onSelect, onClose, closable }: { id: WorkspaceTab; label: string; subtitle?: string; active: boolean; onSelect: (t: WorkspaceTab) => void; onClose?: (t: WorkspaceTab) => void; closable?: boolean }) {
  const icon = TAB_ICONS[id];
  const showClose = active && !!closable && !!onClose;
  // Work tabs carry the project/topic name on a second line; the materials tab
  // stays single-line.
  const showSubtitle = id !== "materials" && !!subtitle;
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`content-stretch flex gap-[8px] h-full items-center justify-center relative shrink-0 cursor-pointer border-b-4 ${active ? "border-[#286aff]" : "border-transparent"} ${showClose ? "pl-[20px] pr-[12px]" : "px-[20px]"}`}
    >
      <div className="overflow-clip relative shrink-0 size-[20px]">
        <div className="absolute" style={{ inset: icon.inset }}>
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={icon.viewBox}>
            <path d={icon.path} fill="var(--fill-0, #232323)" />
          </svg>
        </div>
      </div>
      {showSubtitle ? (
        <span className="content-stretch flex flex-col items-start justify-center">
          <span className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] whitespace-nowrap">{label}</span>
          <span className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] text-[#7a7f82] text-[12px] max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap">{subtitle}</span>
        </span>
      ) : (
        <span className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] whitespace-nowrap">{label}</span>
      )}
      {showClose && (
        <span
          role="button"
          tabIndex={0}
          aria-label={`Закрыть «${label}»`}
          onClick={(e) => {
            e.stopPropagation();
            onClose?.(id);
          }}
          className="overflow-clip relative shrink-0 size-[16px] cursor-pointer transition-opacity hover:opacity-60"
        >
          <div className="absolute inset-[20.83%]">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
              <path d={svgPaths.p3599e800} fill="var(--fill-0, #7A7F82)" />
            </svg>
          </div>
        </span>
      )}
    </button>
  );
}

const TAB_LABELS: Record<WorkspaceTab, string> = {
  materials: "Материалы и инструменты",
  text: "Текстовая работа",
  presentation: "Презентация",
  speech: "Сопроводительный текст",
};

// Only the tabs whose work actually exists are rendered. A work that hasn't been
// created yet (e.g. a presentation not built for a text project) has no tab.
export function Tabs({
  active,
  onSelect,
  onClose,
  subtitle,
  tabs = ["materials", "text", "presentation"],
}: {
  active: WorkspaceTab;
  onSelect: (t: WorkspaceTab) => void;
  onClose?: (t: WorkspaceTab) => void;
  subtitle?: string;
  tabs?: WorkspaceTab[];
}) {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Editor Bar">
      <div className="overflow-clip size-full">
        <div className="content-stretch flex h-[53px] items-stretch px-[32px] relative size-full">
          <div className="content-stretch flex gap-[2px] items-stretch relative shrink-0">
            {tabs.map((id) => (
              <Fragment key={id}>
                <TabItem id={id} label={TAB_LABELS[id]} subtitle={subtitle} active={active === id} onSelect={onSelect} onClose={onClose} closable={tabs.length > 1} />
                <div className="self-center h-[44px] w-px bg-[#e4ebef]" />
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e4ebef] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * "Материалы и работы" — overview of the project brief and its deliverables.
 * Shared between the text and presentation workspaces. Clicking a work opens
 * its tab.
 * ------------------------------------------------------------------------- */

export type Work = { tab: WorkspaceTab; title: string; subtitle: string; icon: string; ready: boolean };

/* --- Materials tab: file-browser sidebar + file preview (Figma 7520:7389) --- */

// Small monochrome glyphs used across the materials sidebar.
function MatIcon({ name, className = "size-[20px]" }: { name: "search" | "plus" | "chevron" | "folder" | "doc" | "image" | "video" | "link" | "upload"; className?: string }) {
  const stroke = "#7a7f82";
  const common = { fill: "none", stroke, strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden>
      {name === "search" && (<><circle cx="9" cy="9" r="6" {...common} /><path d="m17 17-3.2-3.2" {...common} /></>)}
      {name === "plus" && (<path d="M10 4v12M4 10h12" {...common} stroke="#232323" />)}
      {name === "upload" && (<><path d="M10 13V4M6.5 7.2 10 3.7l3.5 3.5" {...common} stroke="#232323" /><path d="M4 13.5v1.5c0 .6.4 1 1 1h10c.6 0 1-.4 1-1v-1.5" {...common} stroke="#232323" /></>)}
      {name === "chevron" && (<path d="m5 8 5 5 5-5" {...common} />)}
      {name === "folder" && (<path d="M2.5 6.2c0-.9.7-1.6 1.6-1.6h3l1.6 1.8h5.7c.9 0 1.6.7 1.6 1.6v5.6c0 .9-.7 1.6-1.6 1.6H4.1c-.9 0-1.6-.7-1.6-1.6z" {...common} />)}
      {name === "doc" && (<><path d="M5 2.8h5.5L15 7.3v9.9c0 .6-.5 1-1 1H5c-.6 0-1-.5-1-1V3.8c0-.6.4-1 1-1z" {...common} /><path d="M10.3 3v4.2H14.7M6.5 11h6M6.5 13.7h4" {...common} /></>)}
      {name === "image" && (<><rect x="2.8" y="3.8" width="14.4" height="12.4" rx="2" {...common} /><circle cx="7" cy="8" r="1.4" {...common} /><path d="m3.4 14 4-3.6 3.2 2.6 2.6-2 3.4 3" {...common} /></>)}
      {name === "video" && (<><rect x="2.8" y="4.5" width="14.4" height="11" rx="2" {...common} /><path d="M8.4 8.2 12 10l-3.6 1.8z" fill={stroke} stroke="none" /></>)}
      {name === "link" && (<><path d="M8.5 11.5a3 3 0 0 0 4.3.1l2-2a3 3 0 1 0-4.3-4.3l-1 1" {...common} /><path d="M11.5 8.5a3 3 0 0 0-4.3-.1l-2 2a3 3 0 1 0 4.3 4.3l1-1" {...common} /></>)}
    </svg>
  );
}

type FileKind = "doc" | "slides" | "pdf" | "image" | "video" | "link" | "folder";

// Colored file-type icon matching the Figma materials design (7520:7389).
function FileGlyph({ kind, className = "size-[32px]" }: { kind: FileKind; className?: string }) {
  const cn = `${className} shrink-0`;
  switch (kind) {
    case "folder":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <path d="M4 9a2 2 0 0 1 2-2h5.2l2.2 2.6H26a2 2 0 0 1 2 2V23a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#FFB84D" />
          <path d="M4 13.2h24V23a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#FFCE80" />
        </svg>
      );
    case "image":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <rect x="4" y="6" width="24" height="20" rx="3" fill="#E4EEFF" />
          <circle cx="11" cy="12" r="2.4" fill="#F6B93B" />
          <path d="M6 25l6.5-6.5 4 3.6 4.5-4.6L26 21v3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" fill="#5BB974" />
        </svg>
      );
    case "video":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <rect x="4" y="7" width="24" height="18" rx="4.5" fill="#FF3B30" />
          <path d="M14 12.4l6.2 3.6-6.2 3.6z" fill="#fff" />
        </svg>
      );
    case "link":
      return (
        <svg className={cn} viewBox="0 0 32 32" fill="none" aria-hidden>
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#FF3D2E" />
          <path d="M17.6 10.2h2.1l-4.2 11.6h-2.1l1.6-4.4-3.5-7.2h2.2l2.3 5z" fill="#fff" />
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

type MaterialItem = { name: string; meta: string; kind: FileKind; onClick?: () => void };

// A single file/work row: colored file-type glyph + name + "type • date".
function AssetRow({ name, meta, kind, onClick }: MaterialItem) {
  const Wrapper: "button" | "div" = onClick ? "button" : "div";
  const [type, date] = meta.split(" • ");
  return (
    <Wrapper
      {...(onClick ? { type: "button", onClick } : {})}
      className={`flex gap-[8px] items-center relative w-full text-left rounded-[8px] px-[6px] py-[6px] transition-colors ${onClick ? "cursor-pointer hover:bg-[#f2f6f8]" : ""}`}
    >
      <FileGlyph kind={kind} className="size-[32px]" />
      <div className="content-stretch flex flex-1 flex-col items-start justify-center min-w-px">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{name}</p>
        <div className="flex gap-[4px] items-center font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] text-[#7a7f82] text-[12px] whitespace-nowrap">
          <span>{type}</span>
          {date && <span>•</span>}
          {date && <span>{date}</span>}
        </div>
      </div>
    </Wrapper>
  );
}

type FolderFile = { name: string; meta: string; kind: FileKind };
type FolderData = { name: string; meta: string; files?: FolderFile[] };

// Expandable folder row: folder glyph + name/meta + chevron; nested files
// reveal underneath when open.
function FolderRow({ folder, open, onToggle }: { folder: FolderData; open: boolean; onToggle: () => void }) {
  const [type, count] = folder.meta.split(" • ");
  return (
    <div className="w-full">
      <button
        type="button"
        onClick={onToggle}
        className="flex gap-[8px] items-center w-full text-left rounded-[8px] px-[6px] py-[6px] cursor-pointer hover:bg-[#f2f6f8] transition-colors"
      >
        <MatIcon name="folder" className="size-[24px] shrink-0" />
        <div className="content-stretch flex flex-1 flex-col items-start justify-center min-w-px">
          <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] text-[#232323] text-[14px] w-full overflow-hidden text-ellipsis whitespace-nowrap">{folder.name}</p>
          <div className="flex gap-[4px] items-center font-['Oceanic_Grotesk:Regular',sans-serif] leading-[16px] text-[#7a7f82] text-[12px] whitespace-nowrap">
            <span>{type}</span>
            {count && <span>•</span>}
            {count && <span>{count}</span>}
          </div>
        </div>
        {folder.files && <MatIcon name="chevron" className={`size-[20px] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />}
      </button>
      {open && folder.files && (
        <div className="content-stretch flex flex-col gap-[8px] items-start pl-[32px] pt-[8px] w-full">
          {folder.files.map((f) => (
            <AssetRow key={f.name} name={f.name} meta={f.meta} kind={f.kind} />
          ))}
        </div>
      )}
    </div>
  );
}

function MaterialSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
      <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#7a7f82] text-[14px]">{label}</p>
      {children}
    </div>
  );
}

// Static sample works (design library) — each opens in an adjacent tab, the
// same way the current text/presentation works do.
const SAMPLE_WORKS: { name: string; type: string; date: string; tab: WorkspaceTab }[] = [
  { name: "Эволюция Древнего Рима", type: "Текстовая работа", date: "23 февраля", tab: "text" },
  { name: "История Романовых", type: "Текстовая работа", date: "8 января", tab: "text" },
  { name: "Древний Рим – одно из самых великих цивилизаций", type: "Презентация", date: "14 марта", tab: "presentation" },
  { name: "Основы Древней Греции", type: "Презентация", date: "3 января", tab: "presentation" },
];

// Static sample folders; "Загруженные файлы" holds the loose files and is
// expanded by default to match the design.
const SAMPLE_FOLDERS: FolderData[] = [
  { name: "Источники", meta: "Папка • 205 файлов" },
  {
    name: "Загруженные файлы",
    meta: "Папка • 13 файлов",
    files: [
      { name: "doc_img_0.png", meta: "Изображение • 24 марта", kind: "image" },
      { name: "История России.pdf", meta: "Текстовый документ • 13 марта", kind: "pdf" },
      { name: "tutorial_product design.mp4", meta: "Видео • 4 марта", kind: "video" },
      { name: "http://yandex.ru", meta: "Ссылка • 1 апреля", kind: "link" },
    ],
  },
  { name: "Артефакты", meta: "Папка • 205 файлов" },
];

/* --- "Инструменты" column: project-level tool cards (Figma 7717:18007) --- */

function ToolActionButton({ icon, label, onClick }: { icon: "plus" | "upload" | "search"; label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-[#e4ebef] border-solid content-stretch flex h-[36px] items-center justify-center min-h-[36px] p-[8px] relative rounded-[8px] shrink-0 cursor-pointer hover:bg-[#f2f6f8] transition-colors"
    >
      <MatIcon name={icon} className="size-[20px] shrink-0" />
      <span className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] px-[8px] text-[#232323] text-[14px] whitespace-nowrap">{label}</span>
    </button>
  );
}

function ToolCard({ title, desc, illustration, children }: { title: string; desc: string; illustration?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[#e4ebef] border-solid content-stretch flex gap-[12px] items-start p-[20px] relative rounded-[20px] shrink-0 w-full">
      <div className="content-stretch flex flex-1 flex-col gap-[12px] items-start min-w-px relative">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[#232323] text-[16px] w-full">{title}</p>
          <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#626669] text-[14px] w-full">{desc}</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-start relative shrink-0">{children}</div>
      </div>
      {illustration && (
        <div className="h-[90px] relative shrink-0 w-[80px]">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={illustration} />
        </div>
      )}
    </div>
  );
}

function ToolsColumn() {
  const { open: openPaywall } = usePaywall();
  return (
    <div className="border-[#e4ebef] border-l border-solid content-stretch flex flex-1 flex-col gap-[16px] h-full items-start min-w-px overflow-y-auto p-[32px] relative">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[28px] text-[#232323] text-[20px] w-full">Инструменты</p>
      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
        <ToolCard title="Инструкции" desc="Руководство, как Кэмп отвечает во всех задачах этого проекта">
          <ToolActionButton icon="plus" label="Добавить" onClick={openPaywall} />
        </ToolCard>
        <ToolCard title="Навыки" desc="Используй повторяющиеся рабочие процессы в задачах, когда это необходимо" illustration={imgToolSkills}>
          <ToolActionButton icon="plus" label="Добавить" onClick={openPaywall} />
        </ToolCard>
        <ToolCard title="Файлы и источники" desc="Прикрепляй файлы и веб-страницы, чтобы Кэмп мог использовать их во всех задачах">
          <ToolActionButton icon="upload" label="Загрузить" onClick={openPaywall} />
          <ToolActionButton icon="search" label="Найти в интернете" onClick={openPaywall} />
        </ToolCard>
        <ToolCard title="Запланированные задачи" desc="Запускай задачи в заданное время в рамках этого проекта" illustration={imgToolScheduled}>
          <ToolActionButton icon="plus" label="Добавить" onClick={openPaywall} />
        </ToolCard>
      </div>
    </div>
  );
}

export function MaterialsView({ works, onOpen }: { works: Work[]; onOpen: (t: WorkspaceTab) => void }) {
  // "Загруженные файлы" starts expanded, matching the design.
  const [expanded, setExpanded] = useState<string[]>(["Загруженные файлы"]);
  const toggle = (name: string) => setExpanded((cur) => (cur.includes(name) ? cur.filter((n) => n !== name) : [...cur, name]));

  const readyWorks: MaterialItem[] = works
    .filter((w) => w.ready)
    .map((w) => ({
      name: w.title,
      meta: `${w.tab === "presentation" ? "Презентация" : "Текстовая работа"} • сегодня`,
      kind: (w.tab === "presentation" ? "slides" : "doc") as FileKind,
      onClick: () => onOpen(w.tab),
    }));
  // The current project's deliverables first, then the sample library — every
  // row opens its work in the corresponding adjacent tab.
  const myWorks: MaterialItem[] = [
    ...readyWorks,
    ...SAMPLE_WORKS.map((w) => ({
      name: w.name,
      meta: `${w.type} • ${w.date}`,
      kind: (w.tab === "presentation" ? "slides" : "doc") as FileKind,
      onClick: () => onOpen(w.tab),
    })),
  ];

  return (
    <div className="flex h-full items-stretch w-full">
      {/* Left: materials browser */}
      <div className="content-stretch flex flex-1 flex-col gap-[20px] h-full items-start min-w-px overflow-y-auto pb-[20px] pt-[32px] px-[32px] relative">
        <div className="flex gap-[12px] items-center w-full">
          <p className="flex-1 font-['Oceanic_Grotesk:Medium',sans-serif] leading-[28px] text-[#232323] text-[20px] min-w-px">Материалы</p>
          <button type="button" aria-label="Поиск" className="bg-white flex items-center justify-center size-[36px] rounded-[8px] cursor-pointer hover:bg-[#f2f6f8] transition-colors">
            <MatIcon name="search" />
          </button>
        </div>

        {myWorks.length > 0 && (
          <MaterialSection label="Мои работы">
            {myWorks.map((item) => (
              <AssetRow key={item.name} name={item.name} meta={item.meta} kind={item.kind} onClick={item.onClick} />
            ))}
          </MaterialSection>
        )}

        <MaterialSection label="Папки">
          {SAMPLE_FOLDERS.map((folder) => (
            <FolderRow key={folder.name} folder={folder} open={expanded.includes(folder.name)} onToggle={() => toggle(folder.name)} />
          ))}
        </MaterialSection>
      </div>

      {/* Right: project tools */}
      <ToolsColumn />
    </div>
  );
}

/* Centered placeholder for a tab whose work hasn't been created yet. */
export function EmptyWork({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="bg-white flex-1 min-h-[420px] relative rounded-[20px] w-full self-stretch">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center p-[64px] relative">
          <div className="relative shrink-0 size-[120px]">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full opacity-60" src={icon} />
          </div>
          <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center max-w-[320px]">{text}</p>
        </div>
      </div>
    </div>
  );
}

function WorkDocument() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-name="Referat">
      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[32px] text-[#232323] text-[24px] w-full">Введение</p>
        <div className="content-stretch flex flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[8px] items-start leading-[24px] text-[#232323] text-[16px] w-full">
          <p className="w-full">{`Древний Рим – одна из самых великих цивилизаций древности, чей вклад в мировую историю остаётся непревзойдённым. Исследование истории возникновения и развития Древнего Рима является ключом к пониманию многих аспектов западной цивилизации, политических устоев, культурных достижений и социальных изменений.`}</p>
          <p className="w-full">В нашем реферате мы отправимся в увлекательное путешествие сквозь века, чтобы исследовать истоки Древнего Рима, его эволюцию и влияние на мировую историю. Мы рассмотрим факторы, которые способствовали возникновению этого могущественного государства, его политическую систему, экономическое развитие, культурные достижения и социальные преобразования.</p>
          <p className="w-full">Цель нашего исследования — представить обзор ключевых этапов истории Древнего Рима, начиная с его основания и заканчивая падением Римской империи. Мы рассмотрим великих правителей, важные события, решения и последствия, которые сделали Рим одним из самых значимых и влиятельных государств в мировой истории.</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[12px] items-start text-[#232323] w-full">
        <div className="content-stretch flex flex-col font-['Oceanic_Grotesk:Medium',sans-serif] gap-[8px] items-start w-full">
          <p className="leading-[32px] text-[24px] w-full">Глава 1. Образование государства в Древнем Риме</p>
          <p className="leading-[28px] text-[20px] w-full">Подглава и её описание</p>
        </div>
        <div className="content-stretch flex flex-col font-['Oceanic_Grotesk:Regular',sans-serif] gap-[8px] items-start leading-[24px] text-[16px] w-full">
          <p className="w-full">{`Древний Рим – одна из самых великих цивилизаций древности, чей вклад в мировую историю остаётся непревзойдённым. Исследование истории возникновения и развития Древнего Рима является ключом к пониманию многих аспектов западной цивилизации, политических устоев, культурных достижений и социальных изменений.`}</p>
          <p className="w-full">В нашем реферате мы отправимся в увлекательное путешествие сквозь века, чтобы исследовать истоки Древнего Рима, его эволюцию и влияние на мировую историю. Мы рассмотрим факторы, которые способствовали возникновению этого могущественного государства, его политическую систему, экономическое развитие, культурные достижения и социальные преобразования.</p>
          <p className="w-full">Цель нашего исследования — представить обзор ключевых этапов истории Древнего Рима, начиная с его основания и заканчивая падением Римской империи.</p>
        </div>
      </div>
    </div>
  );
}

function MainContent({
  workVisible,
  answers,
  activeTab,
  onSelectTab,
  onCloseTab,
  closedTabs,
  presAvailable,
  presSlideCount,
  presComplete,
  speechStarted,
  speechReady,
  speechTopic,
}: {
  workVisible: boolean;
  answers: Answers;
  activeTab: WorkspaceTab;
  onSelectTab: (t: WorkspaceTab) => void;
  onCloseTab: (t: WorkspaceTab) => void;
  closedTabs: WorkspaceTab[];
  presAvailable: boolean;
  presSlideCount: number;
  presComplete: boolean;
  speechStarted: boolean;
  speechReady: boolean;
  speechTopic: string;
}) {
  const { open: openPaywall } = usePaywall();
  // Premium gate: selecting/copying the generated text opens the paywall.
  const gatedCopy = (e: React.ClipboardEvent | React.MouseEvent) => {
    e.preventDefault();
    openPaywall();
  };
  const works: Work[] = [
    { tab: "text", title: "Текстовая работа", subtitle: "Готовый текст твоей работы", icon: imgResearch, ready: workVisible },
    { tab: "presentation", title: "Презентация", subtitle: "Слайды к твоей работе", icon: imgPresentation, ready: presComplete },
  ];
  const allTabs: WorkspaceTab[] = [
    "materials",
    "text",
    ...(presAvailable ? (["presentation"] as WorkspaceTab[]) : []),
    ...(speechStarted ? (["speech"] as WorkspaceTab[]) : []),
  ];
  const visibleTabs = allTabs.filter((t) => !closedTabs.includes(t));
  const rawTopic = (answers.title || "").trim();
  const topicLabel = rawTopic ? rawTopic.charAt(0).toUpperCase() + rawTopic.slice(1) : "";
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-w-px relative" data-name="Main Content">
      <div className="bg-[#f2f6f8] overflow-y-auto flex-[1_0_0] min-h-px relative w-full" data-name="Container">
        <div className="flex flex-col items-center min-h-full">
          <div className="content-stretch flex flex-col items-center pb-[20px] pt-[32px] px-[32px] relative w-full flex-1">
            <AnimatePresence mode="wait">
              {activeTab === "presentation" ? (
                presSlideCount > 0 ? (
                  <motion.div key="pres-slides" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="w-full flex flex-col items-center">
                    <Slides count={presSlideCount} complete={presComplete} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="pres-building"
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
                          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgPresentation} />
                        </motion.div>
                        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center">Собираю твою презентацию…</p>
                      </div>
                    </div>
                  </motion.div>
                )
              ) : activeTab === "speech" ? (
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
                          className="relative shrink-0 size-[120px]"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTypewriter} />
                        </motion.div>
                        <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center">Пишу сопроводительный текст…</p>
                      </div>
                    </div>
                  </motion.div>
                )
              ) : workVisible ? (
                <motion.div
                  key="work"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  onCopy={gatedCopy}
                  onCut={gatedCopy}
                  onContextMenu={gatedCopy}
                  className="bg-white drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] max-w-[1280px] relative rounded-[24px] w-full"
                >
                  <div className="content-stretch flex flex-col items-center p-[24px] relative w-full">
                    <WorkDocument />
                  </div>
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
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTypewriter} />
                      </motion.div>
                      <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#7a7f82] text-[16px] text-center">
                        Пишу твою работу…
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <BottomToolbar />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Bottom editor toolbar (static, faithful to the import)
 * ------------------------------------------------------------------------- */

function ToolButton({ path, viewBox, inset }: { path: string; viewBox: string; inset: string }) {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
      <div className="overflow-clip relative shrink-0 size-[20px]">
        <div className="absolute" style={{ inset }}>
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={viewBox}>
            <path d={path} fill="var(--fill-0, #232323)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Dropdown({ label }: { label: string }) {
  return (
    <div className="content-stretch flex items-start min-w-[180px] relative shrink-0 w-[180px]">
      <div className="bg-white flex-[1_0_0] min-h-[36px] relative rounded-[8px]">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">
            <p className="flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] px-[8px] text-[#202526] text-[14px] whitespace-nowrap">{label}</p>
            <div className="overflow-clip relative shrink-0 size-[20px]">
              <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                  <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #232323)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BottomToolbar() {
  const { open: openPaywall } = usePaywall();
  return (
    <div className="bg-white h-[60px] relative shrink-0 w-full" data-name="Editor bar">
      <div className="flex flex-row items-end overflow-clip size-full">
        <div className="content-stretch flex items-end px-[32px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[12px] h-full items-center max-w-[1280px] min-w-px overflow-clip relative">
            {/* "Текстовый редактор" selector */}
            <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0">
              <div className="bg-white content-stretch flex items-center justify-center min-h-[44px] p-[12px] relative rounded-[10px] shrink-0">
                <div className="overflow-clip relative shrink-0 size-[20px]">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 10">
                      <path d={svgPaths.p27d71f00} fill="var(--fill-0, #232323)" />
                    </svg>
                  </div>
                </div>
                <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[20px] px-[8px] text-[#232323] text-[14px] whitespace-nowrap">Текстовый редактор</p>
                <div className="overflow-clip relative shrink-0 size-[20px]">
                  <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.75%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.18333">
                      <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #232323)" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[60px] w-px bg-[#e4ebef] shrink-0" />
            {/* Undo / redo */}
            <div className="content-stretch flex items-center shrink-0">
              <ToolButton path={svgPaths.p125e2440} viewBox="0 0 13.3333 14.5833" inset="10.42% 16.67% 16.67% 16.67%" />
              <ToolButton path={svgPaths.pee90b80} viewBox="0 0 13.3333 14.5833" inset="10.42% 16.67% 16.67% 16.67%" />
            </div>
            <div className="h-[36px] w-px bg-[#e4ebef] shrink-0" />
            <Dropdown label="Open Sans" />
            <div className="h-[36px] w-px bg-[#e4ebef] shrink-0" />
            <Dropdown label="Normal text" />
            <div className="h-[36px] w-px bg-[#e4ebef] shrink-0" />
            {/* Text formatting */}
            <div className="content-stretch flex items-center shrink-0">
              <ToolButton path={svgPaths.pe16e480} viewBox="0 0 18.3417 11.6667" inset="20.83% 4.17% 20.83% 4.13%" />
              <ToolButton path={svgPaths.p299a6c00} viewBox="0 0 18.3417 11.6667" inset="20.83% 4.17% 20.83% 4.13%" />
              <ToolButton path={svgPaths.p1becd300} viewBox="0 0 8.95833 11.6667" inset="16.67% 26.04% 25% 29.17%" />
              <ToolButton path={svgPaths.p2b404f40} viewBox="0 0 10 11.6667" inset="16.67% 25% 25% 25%" />
              <ToolButton path={svgPaths.p121c0e00} viewBox="0 0 11.6667 15" inset="12.5% 20.83%" />
              <ToolButton path={svgPaths.p14bfe200} viewBox="0 0 16.6667 13.3333" inset="16.67% 8.33%" />
            </div>
            <div className="h-[36px] w-px bg-[#e4ebef] shrink-0" />
            {/* Lists / alignment */}
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px">
              <ToolButton path={svgPaths.p110ccb00} viewBox="0 0 15.4167 12.5" inset="18.75% 12.5% 18.75% 10.42%" />
              <ToolButton path={svgPaths.pc65f700} viewBox="0 0 15.8333 13.3333" inset="16.67% 12.5% 16.67% 8.33%" />
              <ToolButton path={svgPaths.p24f63100} viewBox="0 0 15 15" inset="12.5%" />
              <ToolButton path={svgPaths.p37da9d70} viewBox="0 0 15 15" inset="12.5%" />
              <ToolButton path={svgPaths.pa0d9800} viewBox="0 0 15 15" inset="12.5%" />
            </div>
          </div>
          {/* Play / TOC / download */}
          <div onClick={openPaywall} className="content-stretch flex gap-[12px] items-center pb-[12px] shrink-0 cursor-pointer">
            <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
              <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="overflow-clip relative shrink-0 size-[20px]">
                <div className="absolute inset-[21.42%_20.83%_20.25%_33.33%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 11.6667">
                    <path d={svgPaths.p3f79ad80} fill="var(--fill-0, #232323)" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
              <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="overflow-clip relative shrink-0 size-[20px]">
                <div className="absolute inset-[29.17%_12.5%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 8.33333">
                    <path d={svgPaths.p67f0400} fill="var(--fill-0, #232323)" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-[#232323] content-stretch flex h-[36px] items-center justify-center min-h-[36px] min-w-[36px] p-[8px] relative rounded-[8px] shrink-0">
              <div className="overflow-clip relative shrink-0 size-[20px]">
                <div className="absolute inset-[8.33%_8.33%_20.83%_8.33%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 14.1667">
                    <path d={svgPaths.pdf8dbf0} fill="var(--fill-0, white)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e4ebef] border-solid border-t inset-0 pointer-events-none shadow-[0px_4px_20px_0px_rgba(139,139,139,0.08)]" />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Chat panel — staged, animated message flow
 * ------------------------------------------------------------------------- */

export function AssistantText({ children }: { children: React.ReactNode }) {
  return (
    <div className="content-stretch flex gap-[16px] items-start max-w-[900px] relative shrink-0 w-full">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative">
        <div className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#232323] text-[16px] w-full">
          {children}
        </div>
      </div>
    </div>
  );
}

export function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-end pl-[32px] w-full">
      <div className="bg-[#f2f6f8] max-w-[740px] relative rounded-bl-[24px] rounded-br-[4px] rounded-tl-[24px] rounded-tr-[24px] w-full">
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-bl-[24px] rounded-br-[4px] rounded-tl-[24px] rounded-tr-[24px]" />
        <div className="content-stretch flex flex-col gap-[4px] items-start px-[20px] py-[12px] relative">
          <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] text-[#232323] text-[16px]">{children}</p>
        </div>
      </div>
    </div>
  );
}

export function SummaryCard({ fields, title = "Исследование" }: { fields: Answers["fields"]; title?: string }) {
  const [first, second, ...rest] = fields;
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 w-full" data-name="Task Card">
      <div className="content-stretch flex flex-col items-start overflow-clip rounded-[inherit]">
        <div className="content-stretch flex gap-[10px] items-center px-[24px] py-[16px] relative w-full">
          <p className="flex-[1_0_0] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[#232323] text-[16px]">{title}</p>
        </div>
        {[first, second].filter(Boolean).map((f, i) => (
          <div key={f.label} className={`relative w-full ${i === 0 ? "border-[#e4ebef] border-t border-b border-solid" : "border-[#e4ebef] border-b border-solid"}`}>
            <div className="content-stretch flex flex-col items-start leading-[24px] px-[24px] py-[20px] relative text-[16px]">
              <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#7a7f82] w-full">{f.label}</p>
              <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] w-full">{f.value}</p>
            </div>
          </div>
        ))}
        {rest.length > 0 && (
          <div className="content-stretch flex items-start w-full">
            {rest.map((f, i) => (
              <div key={f.label} className={`flex-[1_0_0] min-w-px relative border-[#e4ebef] border-b border-solid ${i < rest.length - 1 ? "border-r" : ""}`}>
                <div className="content-stretch flex flex-col items-start leading-[24px] px-[24px] py-[20px] relative text-[16px]">
                  <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#7a7f82] w-full">{f.label}</p>
                  <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] w-full">{f.value}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function PresentationCard({ onClick }: { onClick?: () => void }) {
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
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPresentation} />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center leading-[20px] min-w-px text-[14px]">
            <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-[#232323] w-full">Создать презентацию</p>
            <p className="font-['Oceanic_Grotesk:Regular',sans-serif] text-[#7a7f82] w-full">Идеально, чтобы выступить на защите</p>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-[-0.5px] pointer-events-none rounded-[16.5px] shadow-[0px_4px_20px_0px_rgba(139,139,139,0.08)]" />
    </button>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex gap-[6px] items-center h-[24px]" aria-label="печатает">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block size-[8px] rounded-full bg-[#b0b7bb]"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export function ChatInput({ generating = false }: { generating?: boolean }) {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_10px_rgba(139,139,139,0.08)] flex flex-col gap-[12px] items-start p-[16px] relative rounded-[16px] w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
        <p className="flex-[1_0_0] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] min-w-px text-[#7a7f82] text-[16px]">Напиши мне, что будем делать</p>
      </div>
      <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
        {/* Paperclip — dimmed while the assistant is working, per the layout */}
        <div className={`bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0 ${generating ? "opacity-40" : ""}`}>
          <div aria-hidden className={`absolute border border-solid inset-0 pointer-events-none rounded-[10px] ${generating ? "border-[#f2f6f8]" : "border-[#e4ebef]"}`} />
          <div className="overflow-clip relative shrink-0 size-[20px]">
            <div className="absolute bottom-[4.17%] left-[29.17%] right-1/4 top-[4.17%]">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 18.3333">
                <path d={svgPaths.p2573f540} fill="var(--fill-0, #232323)" />
              </svg>
            </div>
          </div>
        </div>
        {generating ? (
          /* Pause button (white, bordered) while generating */
          <div className="bg-white content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0">
            <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[10px]" />
            <div className="overflow-clip relative shrink-0 size-[20px]">
              <div className="absolute bottom-[20.83%] left-1/4 right-1/4 top-[20.83%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11.6667">
                  <path d={pausePath} fill="var(--fill-0, #232323)" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          /* Send button (dark) when idle */
          <div className="bg-[#232323] content-stretch flex h-[44px] items-center justify-center min-h-[44px] min-w-[44px] p-[12px] relative rounded-[10px] shrink-0">
            <div className="overflow-clip relative shrink-0 size-[20px]">
              <div className="absolute inset-[12.5%_4.17%_12.5%_8.33%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 15">
                  <path d={svgPaths.p2e81a470} fill="var(--fill-0, white)" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function FadeIn({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex flex-col"
    >
      {children}
    </motion.div>
  );
}

// Compact question card used by the in-chat presentation sub-flow (full width,
// tuned for the narrow 400px chat column).
function ChatQuestion({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white relative rounded-[16px] w-full">
      <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] text-[#232323] text-[16px] w-full">{title}</p>
        {children}
      </div>
    </div>
  );
}

function ChatPanel({ answers, flow, onHome, preloaded = false }: { answers: Answers; flow: "text" | "presentation"; onHome?: () => void; preloaded?: boolean }) {
  const workLabel = flow === "presentation" ? "презентацию" : "работу";

  // Pull real context from the questionnaire so the chat sounds like it's
  // genuinely working on *this* task.
  const fieldValue = (label: string) => answers.fields.find((f) => f.label === label)?.value ?? "";
  const rawTopic = answers.title.trim();
  const topic = rawTopic.charAt(0).toUpperCase() + rawTopic.slice(1);
  const workType = fieldValue("Тип работы").replace(/\s*\(.*?\)\s*/g, "").trim().toLowerCase();
  const scope = fieldValue("Период").trim();
  const userHasSources = /да|загруж/i.test(fieldValue("Источники"));

  // Ordered steps the assistant "plays" after the user's request.
  const steps = [
    "summary",
    "search",
    "sources",
    "structure",
    "done",
  ] as const;
  type StepId = (typeof steps)[number];

  const [shown, setShown] = useState<StepId[]>(preloaded ? [...steps] : []);
  const [typing, setTyping] = useState(false);
  const [workVisible, setWorkVisible] = useState(preloaded);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("text");
  const [closedTabs, setClosedTabs] = useState<WorkspaceTab[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Opening a work (from a tab or from "Мои работы") un-closes it and focuses it.
  const openTab = (t: WorkspaceTab) => {
    setClosedTabs((prev) => prev.filter((x) => x !== t));
    setActiveTab(t);
  };
  // Opening a work from the materials list: make sure its content is ready
  // (a library work is already finished) before focusing its tab.
  const openWork = (t: WorkspaceTab) => {
    if (t === "text") setWorkVisible(true);
    if (t === "presentation" && !presGenStarted && !presDone) {
      setPresSlideCount(THUMBS.length);
      setPresDone(true);
    }
    openTab(t);
  };
  // Closing a tab hides it and focuses a neighbour; the last tab can't be closed.
  const closeTab = (t: WorkspaceTab) => {
    const available: WorkspaceTab[] = [
      "materials",
      "text",
      ...((presGenStarted || presDone) ? (["presentation"] as WorkspaceTab[]) : []),
      ...(speechStarted ? (["speech"] as WorkspaceTab[]) : []),
    ];
    const visible = available.filter((x) => !closedTabs.includes(x));
    if (visible.length <= 1) return;
    const nextClosed = closedTabs.includes(t) ? closedTabs : [...closedTabs, t];
    setClosedTabs(nextClosed);
    if (activeTab === t) {
      const remaining = available.filter((x) => !nextClosed.includes(x));
      if (remaining[0]) setActiveTab(remaining[0]);
    }
  };

  // In-chat presentation sub-flow: after the text work is done, clicking
  // "Создать презентацию" continues *here* (no navigation) — the assistant asks
  // the same presentation questions and then generates the deck inline.
  const [presAsking, setPresAsking] = useState(false);
  const [pImages, setPImages] = useState<string | null>(null);
  const [pSlides, setPSlides] = useState<string | null>(null);
  const [pSource, setPSource] = useState<string | null>(null);
  const [pDesign, setPDesign] = useState<string | null>(null);
  const [presGenStarted, setPresGenStarted] = useState(false);
  const [presTyping, setPresTyping] = useState(false);
  const [presStartShown, setPresStartShown] = useState(false);
  const [presSlideCount, setPresSlideCount] = useState(0);
  const [presDone, setPresDone] = useState(false);

  // Accompanying-speech sub-flow: after the deck is done, the assistant offers
  // to write a defense speech; clicking the CTA generates it in a new tab.
  const [speechStarted, setSpeechStarted] = useState(false);
  const [speechReady, setSpeechReady] = useState(false);
  const [speechTyping, setSpeechTyping] = useState(false);

  const handleCreateSpeech = () => {
    if (speechStarted) return;
    setSpeechStarted(true);
    setActiveTab("speech");
  };

  const showPSlides = presAsking && pImages !== null;
  const showPSource = showPSlides && pSlides !== null;
  const showPDesign = showPSource && pSource !== null;
  const showPContinue = showPDesign && pDesign !== null;
  const presComplete = presSlideCount >= THUMBS.length && presDone;

  const startPresentation = () => {
    if (presAsking) return;
    setPresAsking(true);
  };

  const beginPresentationGeneration = () => {
    if (presGenStarted) return;
    setActiveTab("presentation");
    setPresGenStarted(true);
  };

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    const reveal = (id: StepId) => setShown((prev) => [...prev, id]);

    // Preloaded (an already-finished work): everything is shown up-front, so
    // skip the staged generation animation entirely.
    if (preloaded) return;

    // Longer, gentler pacing: a beat before "typing", then a typing spell whose
    // length scales with how much the step produces, then the reveal.
    const typingFor: Record<StepId, number> = {
      summary: 2000,
      search: 2400,
      sources: 2200,
      structure: 3600,
      done: 2200,
    };
    (async () => {
      for (const id of steps) {
        await wait(1100);
        if (cancelled) return;
        setTyping(true);
        await wait(typingFor[id]);
        if (cancelled) return;
        setTyping(false);
        reveal(id);
        if (id === "structure") setWorkVisible(true);
        await wait(500);
        if (cancelled) return;
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Presentation generation, replayed inline once the user confirms the answers.
  useEffect(() => {
    if (!presGenStarted) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    (async () => {
      setPresTyping(true);
      await wait(2400);
      if (cancelled) return;
      setPresTyping(false);
      setPresStartShown(true);
      await wait(900);
      if (cancelled) return;
      for (let i = 1; i <= THUMBS.length; i++) {
        await wait(1900);
        if (cancelled) return;
        setPresSlideCount(i);
      }
      await wait(1200);
      if (cancelled) return;
      setPresTyping(true);
      await wait(2200);
      if (cancelled) return;
      setPresTyping(false);
      setPresDone(true);
    })();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [presGenStarted]);

  // Generate the accompanying speech once the user clicks the CTA.
  useEffect(() => {
    if (!speechStarted) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    (async () => {
      setSpeechTyping(true);
      await wait(2800);
      if (cancelled) return;
      setSpeechTyping(false);
      setSpeechReady(true);
    })();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [speechStarted]);

  // Keep the conversation pinned to the latest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [shown, typing, workVisible, presAsking, pImages, pSlides, pSource, pDesign, presGenStarted, presTyping, presStartShown, presSlideCount, presDone, speechStarted, speechReady, speechTyping]);

  const has = (id: StepId) => shown.includes(id);

  // Left menu "Созданные работы": the current project's works (clickable to open
  // in the workspace) plus a small sample library.
  const projTitle = answers.title || "Новый проект";
  const sidebarWorks: SidebarWork[] = [
    { id: "text", title: projTitle, type: "Текстовая работа", kind: "doc", active: activeTab === "text", onClick: () => openWork("text") },
    ...((presGenStarted || presDone)
      ? [{ id: "pres", title: projTitle, type: "Презентация", kind: "slides" as const, active: activeTab === "presentation", onClick: () => openWork("presentation") }]
      : []),
    ...(speechStarted
      ? [{ id: "speech", title: projTitle, type: "Сопроводительный текст", kind: "doc" as const, active: activeTab === "speech", onClick: () => openWork("speech") }]
      : []),
    { id: "w1", title: "Влияние римской культуры", type: "Текстовая работа", kind: "doc" as const, onClick: () => openWork("text") },
    { id: "w2", title: "Древний Рим: Легенды и мифы", type: "Презентация", kind: "slides" as const, onClick: () => openWork("presentation") },
  ];

  return (
    <>
      <LeftBar works={sidebarWorks} onAdd={onHome} />
      <MainContentBridge
        workVisible={workVisible}
        answers={answers}
        activeTab={activeTab}
        onSelectTab={openWork}
        onCloseTab={closeTab}
        closedTabs={closedTabs}
        presAvailable={presGenStarted || presDone}
        presSlideCount={presSlideCount}
        presComplete={presComplete}
        speechStarted={speechStarted}
        speechReady={speechReady}
        speechTopic={topic}
      />
      <div className="bg-white h-full max-w-[720px] relative shrink-0 w-[400px]" data-name="Chat">
        <div ref={scrollRef} className="overflow-y-auto size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative min-h-full justify-end">
            {/* User's request (echoed from the questionnaire) */}
            <FadeIn>
              <UserBubble>{answers.request}</UserBubble>
            </FadeIn>

            {has("summary") && (
              <FadeIn>
                <AssistantText>{`Понял задачу — беру «${topic}»${workType ? ` (${workType})` : ""} в работу. Смотри, как я всё понял, проверь, ничего не упустил:`}</AssistantText>
                <div className="mt-[16px] w-full">
                  <SummaryCard fields={answers.fields} />
                </div>
              </FadeIn>
            )}

            {has("search") && (
              <FadeIn>
                <AssistantText>
                  <p className="mb-[8px] leading-[24px]">
                    {userHasSources
                      ? `Начинаю. Сначала внимательно прочитаю материалы, которые ты приложил, вытащу из них главное и добавлю пару авторитетных работ${scope ? `, чтобы полностью закрыть «${scope}»` : " по теме"}. 🔍`
                      : `Начинаю с матчасти: сам разбираюсь в теме${scope ? ` «${scope}»` : ` «${topic}»`} и собираю проверенные источники — научные статьи, монографии, свежие исследования. 🔍`}
                  </p>
                  <p className="leading-[24px]">Дай мне пару секунд.</p>
                </AssistantText>
              </FadeIn>
            )}

            {has("sources") && (
              <FadeIn>
                <AssistantText>Собрал крепкую базу источников и выписал из них ключевые факты, даты и трактовки — на них и буду опираться, чтобы в тексте не было воды и фактических ошибок. Если захочешь добавить свою литературу — просто скинь её в чат.</AssistantText>
              </FadeIn>
            )}

            {has("structure") && (
              <FadeIn>
                <AssistantText>
                  <p className="mb-[8px] leading-[24px]">Выстроил структуру: введение, основные разделы с логикой от общего к частному и вывод.</p>
                  <p className="leading-[24px]">Теперь пишу {workLabel} по разделам — черновик появляется в редакторе слева в реальном времени. Можешь править текст прямо там по ходу.</p>
                </AssistantText>
              </FadeIn>
            )}

            {has("done") && (
              <FadeIn>
                <AssistantText>
                  <p className="mb-[8px] leading-[24px]">{flow === "presentation" ? "Готово — презентация собрана! ✨" : "Готово — работа написана! ✨"}</p>
                  <p className="mb-[8px] leading-[24px]">Прошёлся по оформлению, проставил сноски на источники и собрал список литературы.</p>
                  <p className="leading-[24px]">Оформи подписку, чтобы открыть полный доступ к работе — скачивание, копирование и редактирование онлайн. 👇</p>
                </AssistantText>
                {flow === "text" && !presAsking && (
                  <div className="mt-[16px] w-full">
                    <PresentationCard onClick={startPresentation} />
                  </div>
                )}
              </FadeIn>
            )}

            {/* In-chat presentation questionnaire */}
            {presAsking && (
              <>
                <FadeIn>
                  <AssistantText>Отлично! Соберём презентацию к твоей работе. Ответь на пару вопросов — и приступаю. 👇</AssistantText>
                </FadeIn>

                <FadeIn>
                  <ChatQuestion title="Какие изображения будем использовать?">
                    <div className="flex flex-col gap-[10px] w-full">
                      {PRES_IMAGE_OPTIONS.map((opt) => (
                        <RadioRow key={opt.value} option={opt} selected={pImages === opt.value} onSelect={() => setPImages(opt.value)} />
                      ))}
                    </div>
                  </ChatQuestion>
                </FadeIn>

                {showPSlides && (
                  <FadeIn>
                    <ChatQuestion title="Сколько слайдов будет в презентации?">
                      <div className="flex flex-wrap gap-[12px] w-full">
                        {PRES_SLIDE_OPTIONS.map((label) => (
                          <Chip key={label} label={label} selected={pSlides === label} onClick={() => setPSlides(label)} />
                        ))}
                        <Chip label="Другое ..." muted selected={pSlides === "other"} onClick={() => setPSlides("other")} />
                      </div>
                    </ChatQuestion>
                  </FadeIn>
                )}

                {showPSource && (
                  <FadeIn>
                    <ChatQuestion title="Есть ли у тебя источники?">
                      <div className="flex flex-wrap gap-[12px] w-full">
                        {PRES_SOURCE_OPTIONS.map((label) => (
                          <Chip key={label} label={label} selected={pSource === label} onClick={() => setPSource(label)} />
                        ))}
                        <Chip label="Другое ..." muted selected={pSource === "other"} onClick={() => setPSource("other")} />
                      </div>
                    </ChatQuestion>
                  </FadeIn>
                )}

                {showPDesign && (
                  <FadeIn>
                    <ChatQuestion title="Выбери дизайн">
                      <div className="flex flex-wrap gap-[12px] w-full">
                        {PRES_TEMPLATES.map((tpl) => (
                          <button
                            key={tpl.value}
                            type="button"
                            onClick={() => setPDesign(tpl.value)}
                            className="flex flex-col gap-[8px] items-start w-[calc(50%-6px)] text-left"
                          >
                            <div
                              className="h-[72px] relative rounded-[12px] w-full overflow-hidden"
                              style={tpl.bg ? { backgroundColor: tpl.bg } : undefined}
                            >
                              {tpl.img && <img alt={tpl.title} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={tpl.img} />}
                              <div aria-hidden className={`absolute inset-0 pointer-events-none rounded-[12px] border ${pDesign === tpl.value ? "border-[#232323] border-2" : "border-[#e4ebef]"}`} />
                            </div>
                            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[20px] text-[#626669] text-[14px] w-full">{tpl.title}</p>
                          </button>
                        ))}
                        <Chip label="Другое ..." muted selected={pDesign === "other"} onClick={() => setPDesign("other")} />
                      </div>
                    </ChatQuestion>
                  </FadeIn>
                )}

                {showPContinue && !presGenStarted && (
                  <FadeIn>
                    <button
                      type="button"
                      onClick={beginPresentationGeneration}
                      className="bg-[#232323] hover:bg-black transition flex h-[52px] items-center justify-center rounded-[12px] w-full"
                    >
                      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] text-white text-[16px]">Продолжить</p>
                    </button>
                  </FadeIn>
                )}
              </>
            )}

            {presStartShown && (
              <FadeIn>
                <AssistantText>
                  <p className="mb-[8px] leading-[24px]">{`Приступаю! Продумываю структуру презентации по теме «${topic}» и распределяю материал по слайдам.`}</p>
                  <p className="leading-[24px]">{`Собираю слайды в дизайне «${pDesign === "other" ? "на твой выбор" : PRES_TEMPLATES.find((t) => t.value === pDesign)?.title ?? "выбранном"}» — они появляются слева по мере готовности.`}</p>
                </AssistantText>
              </FadeIn>
            )}

            {presGenStarted && presStartShown && !presDone && (
              <FadeIn>
                <StudyProgress ready={presSlideCount} total={THUMBS.length} />
              </FadeIn>
            )}

            {presDone && (
              <FadeIn>
                <AssistantText>
                  <p className="mb-[8px] leading-[24px]">{`Готово — презентация собрана! ✨ ${THUMBS.length} слайдов${pImages === "none" ? ", с заголовками и тезисами" : ", с заголовками, тезисами и иллюстрациями"}.`}</p>
                  <p className="mb-[8px] leading-[24px]">Слайды — слева, во вкладке «Презентация». Можешь их посмотреть и отредактировать.</p>
                  <p className="leading-[24px]">Хочешь, подготовлю сопроводительный текст для выступления на защите? 👇</p>
                </AssistantText>
              </FadeIn>
            )}

            {presDone && !speechStarted && (
              <FadeIn>
                <AccompanyingTextCard onClick={handleCreateSpeech} />
              </FadeIn>
            )}

            {speechStarted && (
              <FadeIn>
                <AssistantText>{`Отлично! Пишу сопроводительный текст — короткую речь на защиту минуты на 3–4, разложенную по слайдам презентации «${topic}». Секунду…`}</AssistantText>
              </FadeIn>
            )}

            {speechReady && (
              <FadeIn>
                <AssistantText>
                  <p className="mb-[8px] leading-[24px]">Готово — сопроводительный текст готов! ✨ Он открылся в новой вкладке «Сопроводительный текст» слева.</p>
                  <p className="leading-[24px]">Разбил его по слайдам, добавил вступление и благодарность в конце — можно репетировать прямо по нему и править под себя.</p>
                </AssistantText>
              </FadeIn>
            )}

            {(typing || presTyping || speechTyping) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full">
                <TypingIndicator />
              </motion.div>
            )}

            <div className="w-full -mt-[8px]">
              <ChatInput generating={!has("done") || (presGenStarted && !presDone) || (speechStarted && !speechReady)} />
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border-[#e4ebef] border-l border-solid inset-0 pointer-events-none" />
      </div>
    </>
  );
}

// The main document column shares `workVisible` with the chat; render it here so
// both live under the same scroll/flex row.
function MainContentBridge({
  workVisible,
  answers,
  activeTab,
  onSelectTab,
  onCloseTab,
  closedTabs,
  presAvailable,
  presSlideCount,
  presComplete,
  speechStarted,
  speechReady,
  speechTopic,
}: {
  workVisible: boolean;
  answers: Answers;
  activeTab: WorkspaceTab;
  onSelectTab: (t: WorkspaceTab) => void;
  onCloseTab: (t: WorkspaceTab) => void;
  closedTabs: WorkspaceTab[];
  presAvailable: boolean;
  presSlideCount: number;
  presComplete: boolean;
  speechStarted: boolean;
  speechReady: boolean;
  speechTopic: string;
}) {
  return (
    <MainContent
      workVisible={workVisible}
      answers={answers}
      activeTab={activeTab}
      onSelectTab={onSelectTab}
      onCloseTab={onCloseTab}
      closedTabs={closedTabs}
      presAvailable={presAvailable}
      presSlideCount={presSlideCount}
      presComplete={presComplete}
      speechStarted={speechStarted}
      speechReady={speechReady}
      speechTopic={speechTopic}
    />
  );
}

/* ---------------------------------------------------------------------------
 * Editor screen
 * ------------------------------------------------------------------------- */

export function Editor({
  answers,
  flow = "text",
  onHome,
  preloaded = false,
}: {
  answers: Answers;
  flow?: "text" | "presentation";
  onHome?: () => void;
  preloaded?: boolean;
}) {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full h-svh overflow-hidden" data-name="Container">
      <Header title={answers.title || "Новый проект"} onLogoClick={onHome} />
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-hidden relative w-full" data-name="Document Container">
        <ChatPanel answers={answers} flow={flow} onHome={onHome} preloaded={preloaded} />
      </div>
    </div>
  );
}
