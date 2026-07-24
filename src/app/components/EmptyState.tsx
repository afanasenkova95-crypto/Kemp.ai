const FONT_MED = "font-['Oceanic_Grotesk:Medium',sans-serif]";
const FONT_REG = "font-['Oceanic_Grotesk:Regular',sans-serif]";

/* Empty-search illustration: a simple 3D-ish open box. */
function EmptyBox() {
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" fill="none" aria-hidden>
      {/* back flaps */}
      <path d="M70 60 30 46 46 24 82 36z" fill="#FFE0A3" />
      <path d="M70 60 110 46 94 24 58 36z" fill="#FFD98F" />
      {/* box body */}
      <path d="M22 54 70 70v52L22 104z" fill="#FBC85A" />
      <path d="M118 54 70 70v52l48-18z" fill="#F5B733" />
      <path d="M22 54 70 40l48 14-48 16z" fill="#FFDE8A" />
      {/* front flaps */}
      <path d="M70 70 38 58l-6 20 38 14z" fill="#FFD576" />
      <path d="M70 70 102 58l6 20-38 14z" fill="#FBC85A" />
    </svg>
  );
}

export function EmptyState({
  onNewTask,
  text = "Пока ничего не нашли по запросу",
}: {
  onNewTask?: () => void;
  text?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-[16px] py-[64px] w-full text-center">
      <EmptyBox />
      <p className={`${FONT_MED} text-[18px] leading-[24px] text-[#232323]`}>{text}</p>
      <button
        type="button"
        onClick={onNewTask}
        className={`bg-[#232323] hover:bg-black transition-colors flex items-center justify-center h-[44px] px-[20px] rounded-[10px] ${FONT_MED} text-[14px] text-white`}
      >
        Начать новую задачу
      </button>
    </div>
  );
}
