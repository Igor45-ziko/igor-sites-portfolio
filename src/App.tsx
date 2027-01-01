import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Image,
  Layers,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Plus,
  Send,
} from "lucide-react";
import { nav, hero, services, formats, faq, type Service } from "./data";
import {
  filters,
  projects,
  cashew,
  asset,
  website,
  publicFile,
  type Filter,
  type Project,
} from "./projects";
import Dialog from "./components/Dialog";
import Brief from "./components/Brief";
import config from "../site.config.json";

const serviceIcons = [Layers, Image, Monitor, MapPin];
const contact = config.contacts;
const auto = projects.find((p) => p.slug === "motornaya")!;
const actions = {
  cards: "Обсудить карточки",
  graphics: "Обсудить графику",
  business: "Обсудить визитку",
  catalog: "Обсудить каталог",
  landing: "Обсудить лендинг",
  maps: "Обсудить оформление",
  support: "Обсудить сопровождение",
};
type Discuss = (s: Service | "", example?: string) => void;

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Игорь — в начало">
      <img alt="" src={publicFile("favicon.svg")} width="38" height="38" />
      Игорь
    </a>
  );
}

function Header({ discuss }: { discuss: Discuss }) {
  const [opened, menu] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia("(min-width:1000px)");
    const close = () => {
      if (wide.matches) menu(false);
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  const links = nav.map(([id, txt]) => (
    <a key={id} href={"#" + id} onClick={() => menu(false)}>
      {txt}
    </a>
  ));
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Logo />
        <nav className="nav" aria-label="Разделы сайта">
          {links}
        </nav>
        <button
          type="button"
          className="button dark head-cta"
          onClick={() => discuss("")}
        >
          Обсудить проект <ArrowUpRight />
        </button>
        <button
          type="button"
          className="menu-btn round"
          onClick={() => menu(true)}
          aria-label="Открыть меню"
          aria-expanded={opened}
        >
          <Menu />
        </button>
      </div>
      {opened && (
        <Dialog
          open
          label="menu-title"
          onClose={() => menu(false)}
          className="mobile-menu"
        >
          <h2 id="menu-title">Меню</h2>
          <nav aria-label="Мобильное меню">{links}</nav>
        </Dialog>
      )}
    </header>
  );
}

function Hero({
  discuss,
  open,
}: {
  discuss: Discuss;
  open: (p: Project) => void;
}) {
  return (
    <section id="for-whom" className="wrap hero">
      <div className="hero-copy">
        <p className="availability">
          <i />
          {hero.status}
        </p>
        <h1>
          {hero.title[0]}
          <br />
          {hero.title[1]}
          <span>.</span>
        </h1>
        <p className="intro">{hero.intro}</p>
        <div className="hero-buttons">
          <button
            type="button"
            className="button orange"
            onClick={() => discuss("")}
          >
            Обсудить задачу <ArrowUpRight />
          </button>
          <a href="#works" className="text-link">
            Смотреть работы <ArrowDown size={19} />
          </a>
        </div>
      </div>
      <div className="scene">
        <button
          className="mock-browser"
          type="button"
          onClick={() => open(auto)}
          aria-label="Рассмотреть сайт автосервиса"
        >
          <span className="browser-top">
            <i />
            <i />
            <i />
          </span>
          <img
            src={asset("motornaya.jpg")}
            alt="Сайт автосервиса Моторная"
            fetchPriority="high"
          />
        </button>
        <button
          className="mock-card"
          type="button"
          onClick={() => open(cashew)}
          aria-label="Посмотреть карточку кешью"
        >
          <img
            src={asset("yoggu-cashew.jpg")}
            alt="Демо карточки товара — кешью в тыквенном йогурте"
            fetchPriority="high"
          />
        </button>
        <img className="star" src={asset("metal.png")} alt="" />
        <svg
          className="scribble"
          viewBox="0 0 188 91"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 43C26 51 91 64 100 28C107 -1 56 6 66 42C77 80 140 77 177 41M150 43Q170 42 181 37L175 63" />
        </svg>
      </div>
    </section>
  );
}

function MapsArt() {
  const src = (file: string) =>
    publicFile("works/gorodskoy-dom/images/" + file);
  return (
    <span className="map-art">
      <span className="profile">
        <img
          src={src("room-hero.webp")}
          loading="lazy"
          alt="Светлый номер гостиницы"
        />
        <span className="profile-text">
          <b>Городской дом</b>
          <small>Гостиница</small>
          <span className="fake-photos">
            {["Стандарт", "Комфорт", "Семейный"].map((s, i) => (
              <span
                key={s}
                style={{
                  backgroundImage:
                    "linear-gradient(transparent,#17130fad),url(" +
                    src("rooms-reception.webp") +
                    ")",
                  backgroundPosition: ["left top", "right top", "left bottom"][
                    i
                  ],
                }}
              >
                {s}
              </span>
            ))}
          </span>
        </span>
      </span>
      <span className="map-pin">
        <MapPin size="65%" />
      </span>
    </span>
  );
}
function Cover({ item, full = false }: { item: Project; full?: boolean }) {
  const site = item.kind === "sites";
  return (
    <span
      className={
        "visual " + item.kind + " visual-" + item.slug + (full ? " full" : "")
      }
      style={{ backgroundColor: item.color }}
    >
      {item.kind === "maps" ? (
        <MapsArt />
      ) : (
        <img
          loading={full ? "eager" : "lazy"}
          alt={item.name + " — " + item.category}
          src={asset(item.slug + (site || item === cashew ? ".jpg" : ".webp"))}
        />
      )}
    </span>
  );
}
function Gallery({
  filter,
  change,
  open,
}: {
  filter: Filter;
  change: (f: Filter) => void;
  open: (p: Project) => void;
}) {
  const [more, setMore] = useState(false);
  const list = projects.filter((p) => filter === "all" || p.kind === filter);
  const shown = more || filter !== "all" ? list : list.slice(0, 6);
  return (
    <section className="wrap section works" id="works">
      <div className="section-top">
        <h2>Портфолио</h2>
        <div className="filters" role="group" aria-label="Выбор работ">
          {(Object.keys(filters) as Filter[]).map((f) => (
            <button
              type="button"
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                change(f);
                setMore(false);
              }}
            >
              {filters[f]}
            </button>
          ))}
        </div>
      </div>
      <div className="works-grid">
        {shown.map((item) => (
          <article key={item.slug} className="work-card">
            <button
              type="button"
              className="cover-btn"
              onClick={() => open(item)}
              aria-label={"Подробнее о работе «" + item.name + "»"}
            >
              <Cover item={item} />
              <span className="open-work">
                <ArrowUpRight />
              </span>
            </button>
            <div className="work-caption">
              <div>
                <h3>
                  <button type="button" onClick={() => open(item)}>
                    {item.name}
                  </button>
                </h3>
                <p>
                  {item.kind === "sites"
                    ? "Демосайт · "
                    : item.kind === "maps"
                      ? "Концепция · "
                      : ""}
                  {item.category}
                </p>
              </div>
              {item.kind === "sites" && (
                <a
                  aria-label={"Открыть сайт «" + item.name + "»"}
                  href={website(item.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Сайт <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="work-footer">
        <p className="portfolio-note">
          Все шесть сайтов — демонстрационные проекты. Данные компаний условные,
          формы ничего не отправляют.
        </p>
        {filter === "all" && (
          <button
            className="button outlined"
            onClick={() => {
              if (more) document.getElementById("works")?.scrollIntoView();
              setMore(!more);
            }}
          >
            {more ? "Свернуть подборку" : "Показать все работы"}
            {more ? <ArrowUp /> : <Plus />}
          </button>
        )}
      </div>
    </section>
  );
}
function Viewer({
  item,
  filter,
  close,
  discuss,
}: {
  item: Project;
  filter: Filter;
  close: () => void;
  discuss: Discuss;
}) {
  const list = projects.filter(
    (p) => filter === "all" || p.kind === filter || p === item,
  );
  const [n, move] = useState(list.indexOf(item));
  const current = list[n];
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(
          (i) =>
            (i + list.length + (e.key === "ArrowRight" ? 1 : -1)) % list.length,
        );
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [list.length]);
  const shift = (by: number) =>
    move((i) => (i + list.length + by) % list.length);
  return (
    <Dialog open label="project-title" onClose={close} className="viewer">
      <div className="viewer-grid">
        <Cover item={current} full />
        <div className="viewer-info" aria-live="polite">
          <p className="eyebrow">
            {current.kind === "sites" ? "Демосайт · " : ""}
            {current.category}
          </p>
          <h2 id="project-title">{current.name}</h2>
          <p>{current.detail}</p>
          <div className="features">
            {current.features.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
          {current.kind === "sites" && (
            <a
              className="text-link"
              href={website(current.slug)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Посмотреть сайт <ArrowUpRight size={19} />
            </a>
          )}
          <button
            type="button"
            className="button dark"
            onClick={() => discuss(current.service, current.name)}
          >
            Хочу похожий проект <ArrowUpRight />
          </button>
          {list.length > 1 && (
            <div className="pager">
              <button
                className="round"
                aria-label="Предыдущая работа"
                onClick={() => shift(-1)}
              >
                <ChevronLeft />
              </button>
              <span>
                {n + 1} / {list.length}
              </span>
              <button
                className="round"
                aria-label="Следующая работа"
                onClick={() => shift(1)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
function Services({
  discuss,
  change,
}: {
  discuss: Discuss;
  change: (f: Filter) => void;
}) {
  const categories: Filter[] = ["cards", "ads", "sites", "maps"];
  return (
    <section className="services section wrap" id="services">
      <h2>Услуги</h2>
      <nav className="service-pages" aria-label="Подробно об услугах">
        <a href={(import.meta.env.MODE === "portable" ? config.siteUrl : import.meta.env.BASE_URL)+"services/cards/"}>Инфографика WB и Ozon</a>
        <a href={(import.meta.env.MODE === "portable" ? config.siteUrl : import.meta.env.BASE_URL)+"services/sites/"}>Разработка сайтов</a>
        <a href={(import.meta.env.MODE === "portable" ? config.siteUrl : import.meta.env.BASE_URL)+"services/presentations/"}>Презентации и КП</a>
        <a href={(import.meta.env.MODE === "portable" ? config.siteUrl : import.meta.env.BASE_URL)+"services/ads/"}>Рекламный дизайн</a>
        <a download="portfolio-igor.pdf" href={(import.meta.env.MODE === "portable" ? config.siteUrl : import.meta.env.BASE_URL)+"portfolio-igor.pdf"}>Скачать портфолио · PDF</a>
      </nav>
      <div className="service-grid">
        {services.map((s, i) => {
          const Icon = serviceIcons[i];
          return (
            <article key={s.id}>
              <Icon className="service-icon" size={32} strokeWidth={1.7} />
              <h3>{s.title}</h3>
              <p>{s.lead}</p>
              <details>
                <summary>
                  Что входит <ChevronDown size={18} />
                </summary>
                <p>{s.body}</p>
                <p>
                  <b>Для начала</b> — {s.need}
                </p>
              </details>
              <div className="service-links">
                <a
                  href={"?show=" + categories[i] + "#works"}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
                      return;
                    e.preventDefault();
                    change(categories[i]);
                    document.getElementById("works")?.scrollIntoView();
                  }}
                >
                  Примеры
                </a>
                <button onClick={() => discuss(s.id)}>
                  Обсудить <ArrowUpRight size={17} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
function Prices({ discuss }: { discuss: Discuss }) {
  return (
    <section className="wrap section split" id="formats">
      <div className="intro-col">
        <h2>Стоимость</h2>
        <p>
          Расскажите о задаче, и я рассчитаю стоимость. До начала работы
          согласуем объём, сроки и количество правок.
        </p>
      </div>
      <div>
        {formats.map((f) => (
          <div className="quote" key={f.id}>
            <details>
              <summary>
                <Plus size={20} />
                <span>
                  {f.name}
                  <small>{config.prices[f.id] ?? f.unit}</small>
                </span>
              </summary>
              <p>
                {f.text}{" "}
                {!config.prices[f.id] &&
                  "Стоимость обсуждается после ознакомления с задачей."}
              </p>
              {f.id === "cards" && (
                <a
                  className="text-link"
                  href={config.slideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Один слайд на Kwork <ArrowUpRight size={16} />
                </a>
              )}
            </details>
            <button
              onClick={() => discuss(f.id)}
              className="text-link"
              aria-label={actions[f.id]}
            >
              Обсудить <ArrowUpRight size={17} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
function Contact({ discuss }: { discuss: Discuss }) {
  const [status, copy] = useState("");
  async function copyEmail(address: string) {
    try {
      await navigator.clipboard.writeText(address);
      window.dispatchEvent(new Event("email_copied"));
      copy("Адрес скопирован: " + address);
    } catch {
      copy("Выделите адрес и скопируйте вручную");
    }
  }
  return (
    <footer id="contacts">
      <div className="wrap">
        <div className="contact-top">
          <div>
            <h2>
              Обсудим проект<span>?</span>
            </h2>
            <p>Напишите, что вам нужно и к какому сроку.</p>
          </div>
          <button className="button orange" onClick={() => discuss("")}>
            Описать задачу <ArrowUpRight />
          </button>
        </div>
        <div className="contact-links">
          <a
            href={"mailto:" + contact.email}
            aria-label={"Написать Игорю на " + contact.email}
          >
            <Mail size={21} />
            {contact.email}
          </a>
          <button
            type="button"
            aria-label="Скопировать почту"
            onClick={() => copyEmail(contact.email)}
          >
            {status === "Адрес скопирован: " + contact.email ? (
              <Check size={18} />
            ) : (
              <Copy size={18} />
            )}
          </button>
          <a href={"mailto:" + contact.yandex} aria-label={"Яндекс Почта — " + contact.yandex}>
            <Mail size={21} />{contact.yandex}
          </a>
          <button type="button" aria-label="Скопировать Яндекс Почту" onClick={() => copyEmail(contact.yandex)}>
            {status === "Адрес скопирован: " + contact.yandex ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <a href={config.kwork} target="_blank" rel="noopener noreferrer">
            Профиль Kwork <ArrowUpRight size={18} />
          </a>
          {(["telegram", "max", "vk", "phone"] as const).map(
            (k) =>
              contact[k] && (
                <a key={k} href={(k === "phone" ? "tel:" : "") + contact[k]}>
                  <Send size={17} />
                  {k === "phone" ? contact[k] : k.toUpperCase()}
                </a>
              ),
          )}
        </div>
        <div role="status" className="copied">
          {status}
        </div>
        <div className="end">
          <Logo />
          <a href="#top">
            Наверх <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
  const [brief, showBrief] = useState<{
    service: Service | "";
    example?: string;
  } | null>(null);
  const [filter, setFilter] = useState<Filter>(() => {
    const requested = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("show");
    return requested && Object.hasOwn(filters, requested)
      ? (requested as Filter)
      : "all";
  });
  useEffect(() => {
    if (window.location.hash === "#works")
      document.getElementById("works")?.scrollIntoView({ behavior: "instant" });
  }, []);
  function choose(f: Filter) {
    const url = new URL(window.location.href);
    if (f === "all") url.searchParams.delete("show");
    else url.searchParams.set("show", f);
    url.hash = "works";
    if (window.location.protocol !== "file:")
      window.history.replaceState(null, "", url);
    setFilter(f);
  }
  const [current, setCurrent] = useState<Project | null>(null);
  function discuss(service: Service | "", example?: string) {
    setCurrent(null);
    showBrief({ service, example });
  }
  return (
    <div id="top">
      <a className="skip" href="#works">
        К работам
      </a>
      <Header discuss={discuss} />
      <main>
        <Hero discuss={discuss} open={setCurrent} />
        <Gallery filter={filter} change={choose} open={setCurrent} />
        <Services discuss={discuss} change={choose} />
        <Prices discuss={discuss} />
        <section className="process section wrap" id="process">
          <div id="about">
            <h2>Как я работаю</h2>
            <p>
              Я Игорь. Сам обсуждаю с вами задачу и показываю работу на каждом
              этапе.
            </p>
          </div>
          <ol>
            {[
              [
                "Обсуждаем задачу",
                "Вы присылаете материалы. Я предлагаю формат, цену и сроки.",
              ],
              [
                "Смотрим первый вариант",
                "Согласуем направление на одном экране, карточке или баннере.",
              ],
              [
                "Доводим до запуска",
                "Вношу правки, проверяю результат и передаю готовые материалы.",
              ],
            ].map(([k, v]) => (
              <li key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="section wrap split faq" id="faq">
          <div className="intro-col">
            <h2>Частые вопросы</h2>
            <button
              type="button"
              className="text-link"
              onClick={() => discuss("")}
            >
              Помочь сформулировать задачу <ArrowRight size={18} />
            </button>
          </div>
          <div>
            {faq.map(([q, answer]) => (
              <details key={q} name="questions">
                <summary>
                  {q}
                  <Plus size={21} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Contact discuss={discuss} />
      {current && (
        <Viewer
          item={current}
          filter={filter}
          close={() => setCurrent(null)}
          discuss={discuss}
        />
      )}
      {brief !== null && (
        <Brief
          initial={brief.service}
          example={brief.example}
          onClose={() => showBrief(null)}
        />
      )}
    </div>
  );
}
