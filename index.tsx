"use client";
import { useState } from "react";
import { Coffee, MapPin, Clock, QrCode, ArrowRight, Phone } from "lucide-react";

const USER_IMAGE_2 = "/uploads/asset-32c2802fbb.jpg";
const USER_IMAGE_3 = "/uploads/asset-fa9f6902dd.jpg";

const PHONE_DISPLAY = "+7‒776‒491‒16‒20";
const PHONE_TEL = "tel:+77764911620";

const BLENDS = [
  { id: 1, name: "Blend №1", arabica: 70, robusta: 30, price: 16000, note: "Плотный, с ореховой горчинкой — для крепкого утреннего эспрессо" },
  { id: 2, name: "Blend №2", arabica: 80, robusta: 20, price: 17000, note: "Баланс сладости и крепости: хорош и чёрным, и в молоке" },
  { id: 3, name: "Blend №3", arabica: 100, robusta: 0, price: 18000, note: "100% арабика — цветочные ноты и мягкая кислотность" },
];

const MENU_ITEMS = [
  { cat: "Кофе", name: "Американо", price: 1100 },
  { cat: "Кофе", name: "Латте", price: 1500 },
  { cat: "Кофе", name: "Капучино", price: 1700 },
  { cat: "Кофе", name: "Флэт уайт", price: 1700 },
  { cat: "Кофе", name: "Раф", price: 1800 },
  { cat: "Кофе", name: "Медовый латте", price: 1700 },
  { cat: "Кофе", name: "Кофе с халвой", price: 1900 },
  { cat: "Кофе", name: "Сырный кофе", price: 2000 },
  { cat: "Не кофе", name: "Какао", price: 700 },
  { cat: "Не кофе", name: "Чай", price: 600 },
  { cat: "Не кофе", name: "Лимонад", price: 900 },
  { cat: "Не кофе", name: "Горячий шоколад", price: 1100 },
  { cat: "Выпечка", name: "Круассан", price: 900 },
  { cat: "Выпечка", name: "Снэк", price: 900 },
  { cat: "Выпечка", name: "Слойка с яблоком", price: 900 },
];

const CATS = ["Кофе", "Не кофе", "Выпечка"];
const money = (n: number) => `${n.toLocaleString("ru-RU")} ₸`;

export default function Page() {
  const [activeCat, setActiveCat] = useState("Кофе");
  const [picked, setPicked] = useState(3);
  const [showPhone, setShowPhone] = useState(false);
  const blend = BLENDS.find((b) => b.id === picked) ?? BLENDS[0];
  const items = MENU_ITEMS.filter((i) => i.cat === activeCat);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F1E6] text-[#231810]">
      <style>{`
        body { font-family: "Golos Text", sans-serif !important; }
        h1, h2, h3, h4 { font-family: "Unbounded", serif !important; }
        .miff-landing-container { width: 100%; max-width: 1240px; margin-inline: auto; padding-inline: clamp(20px, 4vw, 48px); }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=Golos+Text:wght@400;500;600&display=swap&subset=cyrillic" />

      <header className="sticky top-0 z-50 border-b border-[#3a281c]/40 bg-[#231810]/95 backdrop-blur">
        <div className="miff-landing-container flex h-16 items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-2 text-[#F7F1E6]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8A33D] text-[#231810]"><Coffee size={18} /></span>
            <span className="text-base font-semibold tracking-wide">SOVA</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-[#E8DCCB] md:flex">
            <a href="#blends" className="transition-colors hover:text-[#E8A33D]">Блэнды</a>
            <a href="#menu" className="transition-colors hover:text-[#E8A33D]">Меню</a>
            <a href="#about" className="transition-colors hover:text-[#E8A33D]">О кофейне</a>
            <a href="#contacts" className="transition-colors hover:text-[#E8A33D]">Контакты</a>
          </nav>
          <div className="relative">
            <a
              href={PHONE_TEL}
              onClick={() => setShowPhone((v) => !v)}
              aria-expanded={showPhone}
              className="flex items-center gap-2 rounded-full bg-[#E8A33D] px-4 py-2 text-sm font-semibold text-[#231810] transition-transform hover:-translate-y-0.5"
            >
              <Phone size={15} /> Позвонить
            </a>
            {showPhone && (
              <div className="absolute right-0 top-full z-50 mt-3 w-max rounded-2xl border border-[#D8C8B2] bg-[#F7F1E6] px-5 py-4 text-[#231810] shadow-2xl">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A7259]">Телефон кофейни</p>
                <a
                  href={PHONE_TEL}
                  className="mt-1 block text-lg font-extrabold text-[#231810] transition-colors hover:text-[#C2562B]"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-1 text-xs text-[#7C6A57]">Нажмите на номер, чтобы позвонить</p>
              </div>
            )}
          </div>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-[#231810] py-20 md:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#E8A33D]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[320px] w-[320px] rounded-full bg-[#C2562B]/25 blur-3xl" />
        <div className="miff-landing-container relative">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8A33D]/40 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#E8A33D]">
            Кофейня · Усть-Каменогорск
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] text-[#F7F1E6] md:text-6xl">
            SOVA — кофе, который <span className="text-[#E8A33D]">будят правильные зёрна</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D6C7B4] md:text-lg">
            Три авторских блэнда, обжаренных для нашей стойки, напитки на молоке и без кофеина,
            свежая выпечка. Всё это — в тихом дукени на 15 мест, где есть во что поиграть.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#blends" className="inline-flex items-center gap-2 rounded-full bg-[#E8A33D] px-6 py-3.5 text-sm font-semibold text-[#231810] transition-transform hover:-translate-y-0.5">
              Смотреть блэнды <ArrowRight size={16} />
            </a>
            <a href="#menu" className="inline-flex items-center gap-2 rounded-full border border-[#F7F1E6]/35 px-6 py-3.5 text-sm font-semibold text-[#F7F1E6] transition-colors hover:border-[#E8A33D] hover:text-[#E8A33D]">
              Меню напитков
            </a>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#F7F1E6]/15 pt-7 text-sm text-[#D6C7B4]">
            <span>Кофе с собой</span>
            <span>До 15 мест</span>
            <span>Настольные игры</span>
            <span>Оплата картой и по QR</span>
          </div>
        </div>
      </section>

      <section id="blends" className="py-16 md:py-24">
        <div className="miff-landing-container">
          <h2 className="text-2xl font-extrabold md:text-4xl">Меню Блэнд</h2>
          <p className="mt-3 max-w-xl text-[#5A4A3C]">Выберите свой характер зерна — цена указана за килограмм обжаренного кофе.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BLENDS.map((b) => {
              const active = b.id === picked;
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPicked(b.id)}
                  className={`rounded-2xl border p-6 text-left transition-colors ${active ? "border-[#231810] bg-[#231810] text-[#F7F1E6]" : "border-[#D8C8B2] bg-white/70 text-[#231810] hover:border-[#E8A33D]"}`}
                >
                  <span className={`text-xs uppercase tracking-[0.18em] ${active ? "text-[#E8A33D]" : "text-[#8A7259]"}`}>{b.name}</span>
                  <p className={`mt-4 text-2xl font-extrabold ${active ? "text-[#E8A33D]" : "text-[#231810]"}`}>{money(b.price)}</p>
                  <p className={`mt-3 text-sm ${active ? "text-[#D6C7B4]" : "text-[#5A4A3C]"}`}>Arabica — {b.arabica}% · Robusta — {b.robusta}%</p>
                  <p className={`mt-4 text-sm leading-relaxed ${active ? "text-[#B8A692]" : "text-[#7C6A57]"}`}>{b.note}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D8C8B2] bg-white/70 px-6 py-5">
            <p className="text-sm text-[#5A4A3C]">Выбран {blend.name}: {blend.arabica}% арабики, {blend.robusta}% робусты</p>
            <p className="text-xl font-extrabold">{money(blend.price)}</p>
          </div>
        </div>
      </section>

      <section id="menu" className="bg-[#EFE6D8] py-16 md:py-24">
        <div className="miff-landing-container">
          <h2 className="text-2xl font-extrabold md:text-4xl">Напитки и выпечка</h2>
          <div className="mt-7 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCat(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${activeCat === c ? "bg-[#231810] text-[#F7F1E6]" : "bg-white/70 text-[#5A4A3C] hover:text-[#231810]"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-x-12 gap-y-1 md:grid-cols-2">
            {items.map((i) => (
              <div key={i.name} className="flex items-baseline justify-between gap-4 border-b border-[#D8C8B2] py-4">
                <span className="font-medium">{i.name}</span>
                <span className="whitespace-nowrap font-semibold text-[#8A6A3C]">{money(i.price)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24">
        <div className="miff-landing-container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold md:text-4xl">Тихая кофейня в центре города</h2>
            <p className="mt-5 leading-relaxed text-[#5A4A3C]">
              SOVA — это небольшая кофейня-дукени с длинной барной стойкой, жёлтыми стенами и грифельной доской,
              на которой от руки написано всё меню. Мы варим кофе с собой, готовим молочные коктейли и горячий шоколад,
              а для тех, кто не пьёт кофеин, всегда есть альтернатива.
            </p>
            <ul className="mt-7 space-y-3 text-[#3E3026]">
              <li className="flex items-center gap-3"><Coffee size={17} className="text-[#C2562B]" /> Кофе с собой и на месте</li>
              <li className="flex items-center gap-3"><Clock size={17} className="text-[#C2562B]" /> До 15 посадочных мест</li>
              <li className="flex items-center gap-3"><QrCode size={17} className="text-[#C2562B]" /> Настольные игры и оплата по QR-коду</li>
            </ul>
          </div>
          <img
            src={USER_IMAGE_3}
            alt="Большая чёрная грифельная доска с меню кофе и выпечки над барной стойкой"
            className="h-[340px] w-full rounded-2xl object-cover shadow-xl md:h-[420px]"
          />
        </div>
      </section>

      <section id="contacts" className="bg-[#231810] py-16 text-[#F7F1E6] md:py-24">
        <div className="miff-landing-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold md:text-4xl">Как нас найти</h2>
            <p className="mt-5 flex items-start gap-3 leading-relaxed text-[#D6C7B4]">
              <MapPin size={18} className="mt-1 shrink-0 text-[#E8A33D]" /> Усть-Каменогорск, центр города — ищите коричневую вывеску «Кофейня SOVA. Дукени»
            </p>
            <p className="mt-4 flex items-start gap-3 leading-relaxed text-[#D6C7B4]">
              <Clock size={17} className="mt-1 shrink-0 text-[#E8A33D]" /> Ежедневно, с утра до вечера · чека до 2 500 ₸
            </p>
            <p className="mt-4 flex items-start gap-3 leading-relaxed text-[#D6C7B4]">
              <QrCode size={17} className="mt-1 shrink-0 text-[#E8A33D]" /> Оплата картой, наличными и по QR-коду
            </p>
            <a href="https://2gis.kz/ust-kamenogorsk/firm/70000001020504129" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E8A33D] px-6 py-3.5 text-sm font-semibold text-[#231810] transition-transform hover:-translate-y-0.5">
              Открыть в 2ГИС <ArrowRight size={16} />
            </a>
          </div>
          <img
            src={USER_IMAGE_2}
            alt="Коричневая вывеска кофейни SOVA с надписью «Кофейня дукени» над входом"
            className="h-[300px] w-full rounded-2xl object-cover shadow-xl md:h-[380px]"
          />
        </div>
      </section>

      <footer className="border-t border-[#3a281c] bg-[#1B120C] py-9 text-[#B8A692]">
        <div className="miff-landing-container flex flex-col items-start justify-between gap-5 text-sm md:flex-row md:items-center">
          <p className="font-semibold text-[#F7F1E6]">Кофейня SOVA · Усть-Каменогорск</p>
          <nav className="flex flex-wrap gap-6">
            <a href="#blends" className="transition-colors hover:text-[#E8A33D]">Блэнды</a>
            <a href="#menu" className="transition-colors hover:text-[#E8A33D]">Меню</a>
            <a href="#contacts" className="transition-colors hover:text-[#E8A33D]">Контакты</a>
          </nav>
          <p>© {new Date().getFullYear()} SOVA</p>
        </div>
      </footer>
    </div>
  );
}