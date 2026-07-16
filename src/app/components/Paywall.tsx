import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/* Paywall shown on premium actions (download, copy, editing slides, …). Once the
 * user taps "Оформить" it is marked subscribed and never shown again for the
 * session. Static port of paywall_tokens_6.html; styles are scoped under
 * `.kmp-paywall` so they don't leak into the app. */

type PaywallContextValue = {
  open: () => void;
  subscribed: boolean;
};

const PaywallContext = createContext<PaywallContextValue>({ open: () => {}, subscribed: false });

export function usePaywall() {
  return useContext(PaywallContext);
}

const CARDS: { name: string; price: string; persona: string; tokens: string; popular?: boolean; feats: { t: string; head?: boolean }[] }[] = [
  {
    name: "База",
    price: "399 ₽",
    persona: "Для нечастых задач",
    tokens: "1 500 токенов / мес",
    feats: [
      { t: "Текстовые работы и презентации" },
      { t: "Решение задач и чат" },
      { t: "Режим обучения" },
      { t: "Работа с материалами" },
      { t: "Оформление по ГОСТ, рерайт, структура" },
    ],
  },
  {
    name: "Плюс",
    price: "599 ₽",
    persona: "Для активной учёбы",
    tokens: "3 000 токенов / мес",
    popular: true,
    feats: [
      { t: "Всё, что в Базе", head: true },
      { t: "Больше токенов — хватает на весь месяц" },
    ],
  },
  {
    name: "Топ",
    price: "849 ₽",
    persona: "Каждый день в Кэмпе",
    tokens: "4 500 токенов / мес",
    feats: [
      { t: "Всё, что в Базе", head: true },
      { t: "Больше токенов — хватает на весь месяц" },
    ],
  },
];

function PaywallOverlay({ onClose, onSubscribe }: { onClose: () => void; onSubscribe: () => void }) {
  return (
    <div className="kmp-paywall-overlay" onClick={onClose}>
      <style>{PAYWALL_CSS}</style>
      <div className="kmp-paywall" onClick={(e) => e.stopPropagation()}>
        <aside className="rail">
          <div className="logo"><span>К</span></div>
          <button className="back" aria-label="Закрыть" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </aside>

        <main className="stage">
          <div className="container">
            <div className="head">
              <h1>Выбери подписку</h1>
              <p className="lede">Всё для учёбы с ИИ-агентом в одном месте.</p>
              <div className="seg" role="group" aria-label="Период подписки">
                <button aria-pressed="true">На месяц</button>
                <button aria-pressed="false">На 3 месяца<span className="tag">−33%</span></button>
                <button aria-pressed="false">На год<span className="tag">−60%</span></button>
              </div>
            </div>

            <div className="cards">
              {CARDS.map((c) => (
                <div key={c.name} className={`card${c.popular ? " popular" : ""}`}>
                  {c.popular && <div className="pill">Популярный</div>}
                  <div className="c-name">{c.name}</div>
                  <div className="c-price"><span className="num">{c.price}</span><span className="per">/мес.</span></div>
                  <div className="c-persona">{c.persona}</div>
                  <button className="cta" onClick={onSubscribe}>Оформить</button>
                  <div className="tokline"><span className="b">✦</span><span className="n">{c.tokens}</span></div>
                  <div className="feats">
                    {c.feats.map((f, i) => (
                      <div key={i} className={`feat${f.head ? " head-f" : ""}`}><span className="ic">✓</span><span>{f.t}</span></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="starter">
              <div className="l">
                <span className="t">Старт — бесплатно</span>
                <span className="s">Вопросы и решение задач на базовых моделях · 2 фото · без генерации работ</span>
              </div>
              <button className="b" onClick={onClose}>Начать бесплатно</button>
            </div>

            <div className="foot">
              <p className="terms">Оформляя подписку, вы принимаете <u>условия сервиса</u> и <u>соглашение о платной подписке</u> Кэмп и согласие на списание средств.</p>
              <div className="right">
                <span className="charity">🍎 <span>Часть денег — <u>фонду «Дари еду»</u></span></span>
                <div className="pays"><div className="pay">VISA</div><div className="pay">MC</div><div className="pay">МИР</div></div>
                <button className="promo">Промокод</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export function PaywallProvider({ children }: { children: ReactNode }) {
  const [subscribed, setSubscribed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<PaywallContextValue>(
    () => ({
      open: () => {
        if (!subscribed) setIsOpen(true);
      },
      subscribed,
    }),
    [subscribed],
  );

  return (
    <PaywallContext.Provider value={value}>
      {children}
      {isOpen && !subscribed && (
        <PaywallOverlay
          onClose={() => setIsOpen(false)}
          onSubscribe={() => {
            setSubscribed(true);
            setIsOpen(false);
          }}
        />
      )}
    </PaywallContext.Provider>
  );
}

const PAYWALL_CSS = `
.kmp-paywall-overlay{position:fixed;inset:0;z-index:1000;background:rgba(35,35,35,.45);display:flex;align-items:center;justify-content:center;padding:24px;
  --white:#fff;--black1:#232323;--black4:#626669;--black6:#202526;--grey6:#f7f9fb;--grey5:#e4ebef;--grey4:#d3dade;--grey3:#c2c8cc;--yellow:#eeff5c;--green2:#38ab78;
  --r-xl:22px;--r-md:12px;--r-xs:10px;--r-2xs:8px;--r-3xs:4px;--shadow:0 6px 18px rgba(120,130,140,.07);--shadow-lift:0 16px 40px rgba(120,130,140,.16);
  --font:'Oceanic Grotesk',-apple-system,Segoe UI,Roboto,sans-serif;}
.kmp-paywall,.kmp-paywall *{box-sizing:border-box;margin:0;padding:0}
.kmp-paywall{font-family:var(--font);color:var(--black1);background:var(--white);display:flex;width:min(1200px,96vw);max-height:94vh;border-radius:var(--r-xl);overflow:hidden;box-shadow:var(--shadow-lift);-webkit-font-smoothing:antialiased}
.kmp-paywall .rail{width:76px;flex:0 0 76px;border-right:1px solid var(--grey5);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:24px 16px}
.kmp-paywall .logo{width:44px;height:44px;border-radius:12px;background:var(--black1);display:flex;align-items:center;justify-content:center}
.kmp-paywall .logo span{color:var(--yellow);font-weight:700;font-size:22px}
.kmp-paywall .rail .back{width:44px;height:44px;border:1px solid var(--grey5);border-radius:var(--r-xs);background:var(--white);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--black4)}
.kmp-paywall .stage{flex:1 1 auto;display:flex;justify-content:center;overflow-y:auto}
.kmp-paywall .container{width:100%;max-width:1120px;padding:52px 64px 40px;display:flex;flex-direction:column;gap:28px}
.kmp-paywall .head{display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}
.kmp-paywall .head h1{font-size:42px;line-height:50px;font-weight:600;letter-spacing:-.02em}
.kmp-paywall .head .lede{color:var(--black4);font-size:17px;line-height:25px}
.kmp-paywall .seg{background:var(--grey6);border:1px solid var(--grey5);border-radius:999px;padding:5px;display:flex}
.kmp-paywall .seg button{border:0;background:transparent;font-family:inherit;font-weight:500;font-size:15px;color:var(--black4);height:42px;padding:0 20px;border-radius:999px;cursor:pointer;white-space:nowrap;transition:.15s}
.kmp-paywall .seg button[aria-pressed="true"]{background:var(--white);color:var(--black1);box-shadow:var(--shadow)}
.kmp-paywall .seg .tag{margin-left:6px;font-size:12px;font-weight:600;color:var(--green2)}
.kmp-paywall .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch;margin-top:4px}
.kmp-paywall .card{position:relative;background:var(--white);border:1px solid var(--grey5);border-radius:var(--r-xl);padding:28px 24px;display:flex;flex-direction:column;box-shadow:var(--shadow);transition:transform .18s,box-shadow .18s}
.kmp-paywall .card:hover{transform:translateY(-4px);box-shadow:var(--shadow-lift)}
.kmp-paywall .card.popular{border:2px solid var(--black1)}
.kmp-paywall .pill{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:var(--yellow);color:var(--black1);font-size:12px;font-weight:600;padding:5px 14px;border-radius:999px;border:1.5px solid var(--black1)}
.kmp-paywall .c-name{font-size:18px;font-weight:600;color:var(--black6)}
.kmp-paywall .c-price{display:flex;align-items:flex-end;gap:6px;margin-top:14px}
.kmp-paywall .c-price .num{font-size:40px;line-height:42px;font-weight:600;letter-spacing:-.01em}
.kmp-paywall .c-price .per{color:var(--black4);font-size:15px;padding-bottom:5px}
.kmp-paywall .c-persona{font-size:14px;color:var(--black4);margin-top:10px;min-height:20px}
.kmp-paywall .cta{margin-top:20px;width:100%;height:48px;border-radius:var(--r-md);border:1px solid var(--black1);background:var(--white);color:var(--black1);font-family:inherit;font-weight:600;font-size:15px;cursor:pointer;transition:.15s}
.kmp-paywall .cta:hover{background:var(--grey6)}
.kmp-paywall .card.popular .cta{background:var(--black1);color:#fff}
.kmp-paywall .card.popular .cta:hover{opacity:.9}
.kmp-paywall .tokline{display:flex;align-items:center;gap:10px;margin-top:22px;padding-top:22px;border-top:1px solid var(--grey5)}
.kmp-paywall .tokline .b{flex:0 0 auto;width:26px;height:26px;border-radius:8px;background:var(--black1);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px}
.kmp-paywall .tokline .n{font-size:16px;font-weight:600}
.kmp-paywall .feats{margin-top:16px;display:flex;flex-direction:column;gap:10px}
.kmp-paywall .feat{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:19px}
.kmp-paywall .feat .ic{flex:0 0 auto;width:18px;height:18px;border-radius:50%;background:var(--black1);color:#fff;display:flex;align-items:center;justify-content:center;font-size:10px;margin-top:1px}
.kmp-paywall .feat.head-f{font-weight:600}
.kmp-paywall .starter{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;border:1px solid var(--grey5);border-radius:var(--r-md);padding:18px 22px}
.kmp-paywall .starter .l{display:flex;flex-direction:column;gap:3px}
.kmp-paywall .starter .t{font-size:16px;font-weight:600}
.kmp-paywall .starter .s{font-size:14px;color:var(--black4)}
.kmp-paywall .starter .b{border:1px solid var(--grey4);background:#fff;border-radius:var(--r-xs);height:44px;padding:0 18px;font-family:inherit;font-weight:600;font-size:14px;cursor:pointer}
.kmp-paywall .foot{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;padding-top:8px}
.kmp-paywall .foot .terms{font-size:12px;color:var(--black4);line-height:17px;max-width:520px}
.kmp-paywall .foot .terms u{color:var(--black1);text-underline-offset:2px;cursor:pointer}
.kmp-paywall .foot .right{display:flex;gap:16px;align-items:center}
.kmp-paywall .pays{display:flex;gap:8px}
.kmp-paywall .pay{width:46px;height:30px;border:1px solid var(--grey4);border-radius:var(--r-2xs);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--black4)}
.kmp-paywall .promo{border:0;background:transparent;color:var(--black1);font-family:inherit;font-weight:500;font-size:14px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.kmp-paywall .charity{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--black4)}
.kmp-paywall .charity u{color:var(--black1);cursor:pointer}
@media (max-width:1000px){.kmp-paywall .container{padding:36px 24px}.kmp-paywall .cards{grid-template-columns:1fr;max-width:460px;margin:4px auto 0}.kmp-paywall .head h1{font-size:32px;line-height:40px}}
@media (max-width:600px){.kmp-paywall .rail{display:none}.kmp-paywall .container{padding:24px 16px}.kmp-paywall .seg{width:100%}.kmp-paywall .seg button{flex:1;padding:0 6px}}
@media (prefers-reduced-motion:reduce){.kmp-paywall *{transition:none!important}}
`;
