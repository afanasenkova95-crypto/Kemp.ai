import { useMemo, useState } from "react";
import { MessageSquare, Plus, Search } from "lucide-react";
import { LeftNav, type NavKey } from "./LeftNav";
import { EmptyState } from "./EmptyState";

const FONT_MED = "font-['Oceanic_Grotesk:Medium',sans-serif]";
const FONT_REG = "font-['Oceanic_Grotesk:Regular',sans-serif]";

type Chat = { id: string; title: string; preview: string; date: string };

const INITIAL_CHATS: Chat[] = [
  { id: "c1", title: "Древний Рим: закат Республики", preview: "Помоги разобраться с причинами кризиса…", date: "Сегодня" },
  { id: "c2", title: "Идеи для презентации по экологии", preview: "Накидай структуру на 10 слайдов", date: "Вчера" },
  { id: "c3", title: "Решение задач по теории вероятностей", preview: "Объясни формулу Байеса на примере", date: "12 марта" },
  { id: "c4", title: "Эссе про искусственный интеллект", preview: "Проверь аргументацию во втором абзаце", date: "8 марта" },
  { id: "c5", title: "Конспект по квантовой физике", preview: "Сделай краткую выжимку главы 3", date: "2 марта" },
];

function ChatRow({ chat }: { chat: Chat }) {
  return (
    <button
      type="button"
      className="flex items-center gap-[16px] w-full text-left p-[16px] rounded-[16px] border border-[#e4ebef] border-solid bg-white hover:bg-[#f2f6f8] hover:border-[#c8d3da] transition-colors"
    >
      <div className="bg-[#f2f6f8] border border-[#e4ebef] border-solid flex items-center justify-center rounded-[12px] size-[44px] shrink-0 text-[#232323]">
        <MessageSquare size={20} strokeWidth={1.8} />
      </div>
      <div className="flex flex-col gap-[2px] min-w-0 flex-1">
        <p className={`${FONT_MED} text-[16px] leading-[24px] text-[#232323] overflow-hidden text-ellipsis whitespace-nowrap`}>{chat.title}</p>
        <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#7a7f82] overflow-hidden text-ellipsis whitespace-nowrap`}>{chat.preview}</p>
      </div>
      <p className={`${FONT_REG} text-[14px] leading-[20px] text-[#7a7f82] shrink-0 whitespace-nowrap`}>{chat.date}</p>
    </button>
  );
}

export function Chats({ onNavigate }: { onNavigate?: (key: NavKey) => void }) {
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => chats.filter((c) => c.title.toLowerCase().includes(query.toLowerCase())),
    [chats, query]
  );

  const createChat = () => {
    const n = chats.length + 1;
    setChats((prev) => [
      { id: `c-${Date.now()}`, title: `Новый чат ${n}`, preview: "Начни диалог — напиши первое сообщение", date: "Только что" },
      ...prev,
    ]);
  };

  return (
    <div className="bg-white flex items-stretch relative size-full min-h-svh" data-name="Чаты">
      <LeftNav active="chats" onNavigate={onNavigate} />

      <div className="bg-white flex-1 min-w-0">
        <div className="mx-auto max-w-[1220px] px-[24px] xl:px-[88px] pt-[56px] pb-[56px] flex flex-col gap-[36px]">
          {/* Header */}
          <div className="flex items-center justify-between gap-[16px]">
            <p className={`${FONT_MED} text-[40px] leading-[48px] text-[#232323]`}>Чаты</p>
            <button
              type="button"
              onClick={() => onNavigate?.("new")}
              className={`bg-[#232323] hover:bg-black transition-colors flex items-center justify-center gap-[8px] h-[44px] px-[16px] rounded-[10px] ${FONT_MED} text-[14px] text-white`}
            >
              <Plus size={20} />
              Новый чат
            </button>
          </div>

          {/* Search */}
          <div className="bg-white border border-[#e4ebef] border-solid rounded-[16px] flex items-center gap-[8px] px-[16px] h-[56px] w-full">
            <Search size={20} className="text-[#7a7f82] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по чатам"
              className={`flex-1 min-w-0 bg-transparent outline-none ${FONT_REG} text-[16px] text-[#232323] placeholder:text-[#7a7f82]`}
            />
          </div>

          {/* Chat list */}
          {filtered.length === 0 ? (
            <EmptyState onNewTask={() => onNavigate?.("new")} />
          ) : (
            <div className="flex flex-col gap-[12px]">
              {filtered.map((c) => (
                <ChatRow key={c.id} chat={c} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
