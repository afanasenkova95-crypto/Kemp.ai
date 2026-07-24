import type { ReactNode } from "react";
import { Bookmark } from "lucide-react";
import svgPaths from "../../imports/UnnamedComponent/svg-eeephtqihd";
import imgAvatar from "../imports/materials/avatar.png";

/* ---------------------------------------------------------------------------
 * Left navigation (rendered faithfully from the Figma import).
 * Extracted into a shared component so the dashboard, library and projects
 * screens all share one navigable sidebar.
 * ------------------------------------------------------------------------- */

function KempWordmark() {
  return (
    <div className="h-[22.158px] relative shrink-0 w-[70.965px]" data-name="Кэмп">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.9653 22.1577">
        <g id="Кэмп">
          <path d={svgPaths.p3be9dc00} fill="var(--fill-0, #232323)" />
          <path d={svgPaths.p9c0a940} fill="var(--fill-0, #232323)" />
          <path d={svgPaths.p2e34b8c0} fill="var(--fill-0, #232323)" />
          <path d={svgPaths.pe0e1a00} fill="var(--fill-0, #232323)" />
        </g>
      </svg>
    </div>
  );
}

type NavIconName =
  | "pencil"
  | "lightbulb"
  | "briefcase"
  | "tournament"
  | "curve"
  | "widgets"
  | "chats"
  | "collapse";

// Filled MDI-style glyphs pulled from the Figma design. Each keeps its native
// viewBox and is positioned inside a 24px box using the design's insets.
const NAV_ICONS: Record<NavIconName, { viewBox: string; inset: string; path: string; fill?: string }> = {
  pencil: {
    viewBox: "0 0 18.0025 18",
    inset: "12.5% 12.49% 12.5% 12.5%",
    path: "M11.06 6L12 6.94L2.92 16H2V15.08L11.06 6ZM14.66 0C14.41 0 14.15 0.1 13.96 0.29L12.13 2.12L15.88 5.87L17.71 4.04C18.1 3.65 18.1 3 17.71 2.63L15.37 0.29C15.17 0.09 14.92 0 14.66 0ZM11.06 3.19L0 14.25V18H3.75L14.81 6.94L11.06 3.19Z",
  },
  lightbulb: {
    viewBox: "0 0 22 22",
    inset: "4.17%",
    path: "M0 10H3V12H0V10ZM18.1 2.5L16 4.6L17.4 6L19.5 3.9L18.1 2.5ZM10 0H12V3H10V0ZM3.9 2.5L2.5 3.9L4.6 6L6 4.6L3.9 2.5ZM9 21C9 21.6 9.4 22 10 22H12C12.6 22 13 21.6 13 21V20H9V21ZM11 5C7.7 5 5 7.7 5 11C5 13.2 6.2 15.2 8 16.2V18C8 18.6 8.4 19 9 19H13C13.6 19 14 18.6 14 18V16.2C15.8 15.2 17 13.2 17 11C17 7.7 14.3 5 11 5ZM12 14.9V16H10V14.9C8.3 14.5 7 12.9 7 11C7 8.8 8.8 7 11 7C13.2 7 15 8.8 15 11C15 12.9 13.7 14.4 12 14.9ZM19 10H22V12H19V10Z",
  },
  briefcase: {
    viewBox: "0 0 20 18",
    inset: "12.5% 8.33%",
    path: "M18 4H14V2L12 0H8L6 2V4H2C0.9 4 0 4.9 0 6V11C0 11.75 0.4 12.38 1 12.73V16C1 17.11 1.89 18 3 18H17C18.11 18 19 17.11 19 16V12.72C19.59 12.37 20 11.73 20 11V6C20 4.9 19.1 4 18 4ZM8 2H12V4H8V2ZM2 6H18V11H13V8H7V11H2V6ZM11 12H9V10H11V12ZM17 16H3V13H7V14H13V13H17V16Z",
  },
  tournament: {
    viewBox: "0 0 20 20",
    inset: "8.33%",
    path: "M0 0V2H5V6H0V8H5C6.11 8 7 7.11 7 6V5H12V15H7V14C7 12.89 6.11 12 5 12H0V14H5V18H0V20H5C6.11 20 7 19.11 7 18V17H12C13.11 17 14 16.11 14 15V11H20V9H14V5C14 3.89 13.11 3 12 3H7V2C7 0.89 6.11 0 5 0H0Z",
  },
  curve: {
    viewBox: "0 0 21 21",
    inset: "8.33% 4.17% 4.17% 8.33%",
    path: "M16.5 0C16.8978 0 17.2794 0.158035 17.5607 0.43934C17.842 0.720644 18 1.10218 18 1.5C18 1.89782 17.842 2.27936 17.5607 2.56066C17.2794 2.84196 16.8978 3 16.5 3C16.27 3 16.05 2.95 15.85 2.85L12.16 6.55L12.5 7C14.69 5.74 17.26 5 20 5L21 5.03V7.04L20 7C17.42 7 15 7.75 13 9.04C13 9.56003 12.8976 10.075 12.6986 10.5554C12.4996 11.0359 12.2079 11.4724 11.8401 11.8401C11.4724 12.2079 11.0359 12.4996 10.5554 12.6986C10.075 12.8976 9.56003 13 9.04 13C7.75 15 7 17.42 7 20L7.04 21H5.03L5 20C5 17.26 5.74 14.69 7 12.5L6.55 12.16L2.85 15.85C2.95 16.05 3 16.27 3 16.5C3 16.8978 2.84196 17.2794 2.56066 17.5607C2.27936 17.842 1.89782 18 1.5 18C1.10218 18 0.720644 17.842 0.43934 17.5607C0.158035 17.2794 0 16.8978 0 16.5C0 16.1022 0.158035 15.7206 0.43934 15.4393C0.720644 15.158 1.10218 15 1.5 15C1.73 15 1.95 15.05 2.15 15.15L5.84 11.45C5.31 10.78 5 9.92 5 9C5 7.93913 5.42143 6.92172 6.17157 6.17157C6.92172 5.42143 7.93913 5 9 5C9.92 5 10.78 5.31 11.45 5.84L15.15 2.15C15.05 1.95 15 1.73 15 1.5C15 1.10218 15.158 0.720644 15.4393 0.43934C15.7206 0.158035 16.1022 0 16.5 0ZM9 7C8.46957 7 7.96086 7.21071 7.58579 7.58579C7.21071 7.96086 7 8.46957 7 9C7 9.53043 7.21071 10.0391 7.58579 10.4142C7.96086 10.7893 8.46957 11 9 11C9.53043 11 10.0391 10.7893 10.4142 10.4142C10.7893 10.0391 11 9.53043 11 9C11 8.46957 10.7893 7.96086 10.4142 7.58579C10.0391 7.21071 9.53043 7 9 7Z",
  },
  widgets: {
    viewBox: "0 0 19.3 19.3",
    inset: "7.08% 7.08% 12.5% 12.5%",
    path: "M13.7 2.8L16.5 5.6L13.7 8.4L10.9 5.6L13.7 2.8ZM6 3.3V7.3H2V3.3H6ZM16 13.3V17.3H12V13.3H16ZM13.7 0L8 5.6L13.7 11.3H10V19.3H18V11.3H13.7L19.3 5.6L13.7 0ZM8 1.3H0V9.3H8V1.3ZM6 13.3V17.3H2V13.3H6ZM8 11.3H0V19.3H8V11.3Z",
  },
  chats: {
    viewBox: "0 0 22 22",
    inset: "4.17%",
    path: "M11 22C10.7348 22 10.4804 21.8946 10.2929 21.7071C10.1054 21.5196 10 21.2652 10 21V18H6C5.46957 18 4.96086 17.7893 4.58579 17.4142C4.21071 17.0391 4 16.5304 4 16V6C4 4.89 4.9 4 6 4H20C20.5304 4 21.0391 4.21071 21.4142 4.58579C21.7893 4.96086 22 5.46957 22 6V16C22 16.5304 21.7893 17.0391 21.4142 17.4142C21.0391 17.7893 20.5304 18 20 18H15.9L12.2 21.71C12 21.9 11.75 22 11.5 22H11ZM12 16V19.08L15.08 16H20V6H6V16H12ZM2 14H0V2C0 1.46957 0.210714 0.960859 0.585786 0.585786C0.960859 0.210714 1.46957 0 2 0H18V2H2V14Z",
  },
  collapse: {
    viewBox: "0 0 24 24",
    inset: "0%",
    fill: "#626669",
    path: "M16.5 16V8L12.5 12L16.5 16ZM5 21C4.45 21 3.97917 20.8042 3.5875 20.4125C3.19583 20.0208 3 19.55 3 19V5C3 4.45 3.19583 3.97917 3.5875 3.5875C3.97917 3.19583 4.45 3 5 3H19C19.55 3 20.0208 3.19583 20.4125 3.5875C20.8042 3.97917 21 4.45 21 5V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H5ZM8 19V5H5V19H8ZM10 19H19V5H10V19Z",
  },
};

function NavIcon({ name }: { name: NavIconName }) {
  const ic = NAV_ICONS[name];
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]">
      <div className="absolute" style={{ inset: ic.inset }}>
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox={ic.viewBox}>
          <path d={ic.path} fill={ic.fill ?? "#232323"} />
        </svg>
      </div>
    </div>
  );
}

export type NavKey =
  | "new"
  | "learning"
  | "jobs"
  | "trainers"
  | "skills"
  | "library"
  | "projects"
  | "chats";

type NavItem = { key: NavKey; label: string; icon: NavIconName | ReactNode };

function NavButton({
  item,
  active,
  onClick,
}: {
  item: NavItem;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`transition-colors relative rounded-[12px] shrink-0 w-full text-left ${
        active ? "bg-[#f2f6f8]" : "bg-white hover:bg-[#f2f6f8]"
      }`}
      data-name="Tasks Button"
    >
      <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative w-full" data-name="Icon">
        {typeof item.icon === "string" ? (
          <NavIcon name={item.icon as NavIconName} />
        ) : (
          <div className="overflow-clip relative shrink-0 size-[24px] flex items-center justify-center text-[#232323]">
            {item.icon}
          </div>
        )}
        <p
          className={`[word-break:break-word] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] whitespace-nowrap ${
            active ? "font-['Oceanic_Grotesk:Medium',sans-serif]" : "font-['Oceanic_Grotesk:Regular',sans-serif]"
          }`}
        >
          {item.label}
        </p>
      </div>
    </button>
  );
}

const topNav: NavItem[] = [
  { key: "new", label: "Новая задача", icon: "pencil" },
  { key: "learning", label: "Режим обучения", icon: "lightbulb" },
  { key: "jobs", label: "Вакансии", icon: "briefcase" },
  { key: "trainers", label: "Тренажёры", icon: "tournament" },
  { key: "skills", label: "Скиллы", icon: "curve" },
];

const bottomNav: NavItem[] = [
  { key: "library", label: "Библиотека", icon: <Bookmark size={22} strokeWidth={1.8} /> },
  { key: "projects", label: "Проекты", icon: "widgets" },
  { key: "chats", label: "Чаты", icon: "chats" },
];

function ProfileBlock() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center p-[20px] relative shrink-0 w-full" data-name="Profile">
      <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative">
        <div className="relative rounded-full shrink-0 size-[36px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-full size-full" src={imgAvatar} />
          <div className="absolute bg-[#05c56b] border-2 border-white border-solid right-0 rounded-full size-[10px] top-0" />
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center leading-[20px] min-w-px relative">
          <p className="font-['Oceanic_Grotesk:Medium',sans-serif] overflow-hidden relative shrink-0 text-[#232323] text-[14px] text-ellipsis w-full whitespace-nowrap">
            Спанчбоб Сквепенс
          </p>
          <p className="font-['Oceanic_Grotesk:Regular',sans-serif] relative shrink-0 text-[#7a7f82] text-[14px] w-full">
            Кэмп Ультра 👑
          </p>
        </div>
      </div>
    </div>
  );
}

export function LeftNav({
  active,
  onNavigate,
}: {
  active?: NavKey;
  onNavigate?: (key: NavKey) => void;
}) {
  return (
    <div className="bg-white self-stretch sticky top-0 h-svh relative shrink-0 w-[220px] hidden lg:block" data-name="Left Nav">
      <div className="content-stretch flex flex-col items-start justify-between overflow-clip relative rounded-[inherit] size-full min-h-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full" data-name="Container">
          <div className="content-stretch flex flex-col gap-[16px] items-start pb-[12px] pt-[16px] px-[4px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-between px-[16px] py-[4px] relative shrink-0 w-full">
              <button
                type="button"
                aria-label="На главную"
                onClick={() => onNavigate?.("new")}
                className="cursor-pointer hover:opacity-70 transition-opacity"
              >
                <KempWordmark />
              </button>
              <button type="button" aria-label="Свернуть панель" className="text-[#232323] hover:opacity-70 transition-opacity">
                <NavIcon name="collapse" />
              </button>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              {topNav.map((item) => (
                <NavButton key={item.key} item={item} active={active === item.key} onClick={() => onNavigate?.(item.key)} />
              ))}
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute border-[#e4ebef] border-t border-solid inset-0" />
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative shrink-0 w-full">
            {bottomNav.map((item) => (
              <NavButton key={item.key} item={item} active={active === item.key} onClick={() => onNavigate?.(item.key)} />
            ))}
          </div>
        </div>
        <ProfileBlock />
      </div>
      <div aria-hidden className="absolute border-[#e4ebef] border-r border-solid inset-0 pointer-events-none" />
    </div>
  );
}
