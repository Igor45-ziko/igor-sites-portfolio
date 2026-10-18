import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Check,
  Plus,
  Minus,
  Menu,
  Mail,
  Send,
  Phone,
  MessageCircle,
  Code2,
  MousePointer2,
  Layers3,
} from "lucide-react";
import { audiences, faq, formats, included, nav, steps, works } from "./data";
import Dialog from "./components/Dialog";
import Brief from "./components/Brief";
import config from "../site.config.json";
const asset = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;
const workUrl = (slug: string) => `${import.meta.env.BASE_URL}works/${slug}/`;
function Star() {
  return (
    <svg
      className="star-icon"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="9"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M50 8v84M8 50h84M20 20l60 60M20 80l60-60" />
    </svg>
  );
}
function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Игорь — в начало">
      <span className="logo-sign">и.</span>
      <span>
        игорь<small>сайты для бизнеса</small>
      </span>
    </a>
  );
}
function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <span className="eyebrow section-label">
      <span>{number} /</span>
      {children}
    </span>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const media = matchMedia("(min-width: 1000px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Основная навигация">
          {nav.slice(0, -1).map(([id, title]) => (
            <a href={`#${id}`} key={id}>
              {title}
              {id === "works" && <sup>06</sup>}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contacts">
          Обсудить проект <ArrowUpRight size={19} />
        </a>
        <button
          className="menu-toggle"
          aria-label="Открыть меню"
          aria-expanded={open}
          aria-controls="mobile-links"
          onClick={() => setOpen(true)}
        >
          <Menu size={25} />
        </button>
      </div>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        label="menu-title"
        className="menu-dialog"
      >
        <p id="menu-title" className="eyebrow">
          ИГОРЬ · САЙТЫ ДЛЯ БИЗНЕСА
        </p>
        <nav id="mobile-links" aria-label="Мобильная навигация">
          {nav.map(([id, title], i) => (
            <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small>
              {title}
              <ArrowUpRight size={24} />
            </a>
          ))}
        </nav>
        <p className="menu-caption">
          От идеи — к сайту,
          <br /> которым хочется делиться.
        </p>
      </Dialog>
    </header>
  );
}
export default function App() {
  const [filter, setFilter] = useState("all"),
    [brief, setBrief] = useState<string | null>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const contacts = config.contacts as {
    telegram: string | null;
    email: string | null;
    phone: string | null;
    max: string | null;
    vk: string | null;
  };
  const hasContacts = !!(
    contacts.telegram ||
    contacts.email ||
    contacts.phone ||
    contacts.max ||
    contacts.vk
  );
  const filtered = works.filter((w) => filter === "all" || w.group === filter);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.05 },
    );
    const items = document.querySelectorAll(".reveal");
    items.forEach((x) => {
      x.classList.add("will-reveal");
      observer.observe(x);
    });
    return () => {
      observer.disconnect();
      items.forEach((x) => x.classList.remove("will-reveal"));
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <div id="top" />
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="hero-meta">
              <span>
                <span className="tiny-star">
                  <Star />
                </span>
                ЧАСТНЫЙ ВЕБ-РАЗРАБОТЧИК
              </span>
              <span>ДЛЯ МАСТЕРОВ И МАЛОГО БИЗНЕСА</span>
            </div>
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 id="hero-title">
                  Ваше дело
                  <br /> заслуживает
                  <br /> <span>хорошего сайта.</span>
                </h1>
                <p>
                  Я Игорь. Создаю сайты, которые помогают мастерам и небольшому
                  бизнесу выглядеть профессионально.
                </p>
                <div className="hero-actions">
                  <a href="#works" className="button button-yellow">
                    Посмотреть работы <ArrowDown size={19} />
                  </a>
                  <a href="#contacts" className="hero-discuss">
                    Обсудить ваш сайт <ArrowUpRight size={19} />
                  </a>
                </div>
              </div>
              <div
                className="hero-art"
                aria-label="Примеры двух демонстрационных сайтов"
              >
                <div className="art-orbit" />
                <div className="art-cross" aria-hidden="true">
                  <Star />
                </div>
                <a
                  className="hero-window window-back"
                  href={workUrl("maria-orlova")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Открыть демо-сайт Мария Орлова"
                >
                  <span className="window-bar">
                    <i />
                    <i />
                    <i />
                    <span>Мария Орлова · частный кондитер</span>
                  </span>
                  <img
                    src={asset("maria-orlova.jpg")}
                    alt="Настоящий скриншот сайта кондитера: торты в тёплой розовой палитре"
                    width="1440"
                    height="1000"
                    fetchPriority="high"
                  />
                </a>
                <a
                  className="hero-window window-front"
                  href={workUrl("liniya-doma")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Открыть демо-сайт Линия Дома"
                >
                  <span className="window-bar">
                    <i />
                    <i />
                    <i />
                    <span>Линия Дома · мебель на заказ</span>
                  </span>
                  <img
                    src={asset("liniya-doma.jpg")}
                    alt="Настоящий скриншот сайта мебельной мастерской: интерьер и крупная типографика"
                    width="1440"
                    height="1000"
                    fetchPriority="high"
                  />
                </a>
                <div className="art-note">
                  <ArrowUpRight size={26} />
                  <span>
                    Не только картинки.
                    <br /> <strong>Сайты можно открыть.</strong>
                  </span>
                </div>
              </div>
            </div>
            <div className="hero-bottom">
              <span>Дизайн + разработка + адаптив</span>
              <span>
                Вы общаетесь с тем, кто делает сайт <ArrowUpRight size={15} />
              </span>
              <a href="#works">
                06 демонстрационных работ <ArrowDown size={15} />
              </a>
            </div>
          </div>
        </section>

        <section
          className="section audience"
          id="for-whom"
          aria-labelledby="audience-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <SectionLabel number="01">ДЛЯ КОГО</SectionLabel>
                <h2 id="audience-title">
                  Хорошее дело.
                  <br /> <span>Достойная подача.</span>
                </h2>
              </div>
              <p>
                Вы умеете делать свою работу.
                <br /> Я помогу понятно рассказать о ней в интернете.
              </p>
            </div>
            <div className="audience-grid">
              {audiences.map((item, i) => (
                <article className="audience-card reveal" key={item.title}>
                  <div>
                    <item.icon size={29} strokeWidth={1.4} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="approach" aria-labelledby="approach-title">
          <div className="container approach-inner">
            <h2 id="approach-title">
              Без агентского масштаба.
              <br /> <span>С вниманием к деталям.</span>
            </h2>
            <div className="approach-points">
              <p>
                <Check size={18} />
                <span>
                  Общение напрямую
                  <strong>Обсуждаем задачу без цепочки посредников.</strong>
                </span>
              </p>
              <p>
                <Check size={18} />
                <span>
                  По делу, а не по шаблону
                  <strong>
                    Структура и функции подбираются под ваш проект.
                  </strong>
                </span>
              </p>
              <p>
                <Check size={18} />
                <span>
                  Понятный результат
                  <strong>Рабочий сайт, исходники и инструкции.</strong>
                </span>
              </p>
            </div>
          </div>
        </section>

        <section
          className="section portfolio"
          id="works"
          aria-labelledby="works-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <SectionLabel number="02">ПОРТФОЛИО</SectionLabel>
                <h2 id="works-title">
                  Меньше обещаний.
                  <br /> <span>Больше открытых вкладок.</span>
                </h2>
              </div>
              <p>
                Шесть разных задач. Шесть характеров.
                <br /> Откройте сайты и попробуйте их в работе.
              </p>
            </div>
            <div className="portfolio-note">
              <span className="demo-badge">ДЕМОНСТРАЦИОННЫЕ ПРОЕКТЫ</span>
              <p>
                Самостоятельные работы для портфолио, не клиентские заказы.
                Компании и данные вымышлены. Формы учебные и ничего не
                отправляют.
              </p>
            </div>
            <div className="filters" aria-label="Категории работ">
              {[
                ["all", "Все работы", "06"],
                ["services", "Сервисы и услуги", "04"],
                ["makers", "Мастера и производство", "02"],
              ].map(([id, title, count]) => (
                <button
                  key={id}
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {title}
                  <span>{count}</span>
                </button>
              ))}
            </div>
            <p className="sr-only" role="status">
              Показано проектов: {filtered.length}
            </p>
            <div className="works-grid" ref={gallery}>
              {filtered.map((work) => (
                <article
                  className="work-card"
                  key={work.slug}
                  style={{ "--project-color": work.color } as CSSProperties}
                >
                  <a
                    href={workUrl(work.slug)}
                    className="work-image"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Посмотреть сайт «${work.name}» — новая вкладка`}
                  >
                    <span className="work-number">
                      0{works.indexOf(work) + 1} / 06
                    </span>
                    <div className="project-browser">
                      <div className="browser-top">
                        <span />
                        <span />
                        <span />
                        <small>{work.category}</small>
                        <ArrowUpRight size={13} />
                      </div>
                      <img
                        src={asset(`${work.slug}.jpg`)}
                        alt={`Скриншот работающего демонстрационного сайта «${work.name}»`}
                        width="1440"
                        height="1000"
                        loading="lazy"
                      />
                    </div>
                    <span className="image-open">
                      <ArrowUpRight size={23} />
                    </span>
                  </a>
                  <div className="work-info">
                    <span className="work-category">
                      {work.category}
                      <span>ДЕМО</span>
                    </span>
                    <h3>{work.name}</h3>
                    <p>{work.description}</p>
                    <div className="work-tags">
                      {work.features.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="work-actions">
                      <a
                        href={workUrl(work.slug)}
                        className="text-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Посмотреть сайт <ArrowUpRight size={18} />
                      </a>
                      <details>
                        <summary>
                          О проекте <Plus size={16} />
                        </summary>
                        <p>{work.detail}</p>
                      </details>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section included-section"
          id="services"
          aria-labelledby="included-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <SectionLabel number="03">ЧТО ДЕЛАЮ</SectionLabel>
                <h2 id="included-title">
                  Не просто красивый экран.
                  <br /> <span>Продуманный сайт целиком.</span>
                </h2>
              </div>
              <p>
                От структуры до деталей, которые замечаешь,
                <br /> когда действительно пользуешься сайтом.
              </p>
            </div>
            <div className="included-grid">
              {included.map((item, i) => (
                <article className="included-card reveal" key={item.title}>
                  <span className="included-number">0{i + 1}</span>
                  <item.icon size={26} strokeWidth={1.4} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section formats-section"
          id="formats"
          aria-labelledby="formats-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <SectionLabel number="04">ФОРМАТЫ И СТОИМОСТЬ</SectionLabel>
                <h2 id="formats-title">
                  Начнём с того,
                  <br /> <span>что нужно вашему делу.</span>
                </h2>
              </div>
              <p>
                {config.priceNote}
                <br /> Без случайной цифры до знакомства с проектом.
              </p>
            </div>
            <div className="formats-grid">
              {formats.map((format) => (
                <article
                  className={`format-card ${format.id === "business" ? "format-highlight" : ""}`}
                  key={format.id}
                >
                  <div className="format-top">
                    <span>/{format.number}</span>
                    {format.id === "business" && (
                      <span>ДЛЯ ЗНАКОМСТВА С БИЗНЕСОМ</span>
                    )}
                  </div>
                  <h3>{format.name}</h3>
                  <p className="format-for">{format.for}</p>
                  <p>{format.text}</p>
                  <ul>
                    {format.items.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="format-price">
                    {config.prices[format.id as keyof typeof config.prices] ??
                      "Обсуждается после ознакомления с задачей"}
                    <span>Состав работ согласуем перед началом</span>
                  </div>
                  <button
                    className={`button ${format.id === "business" ? "button-dark" : "button-outline"}`}
                    onClick={() => setBrief(format.id)}
                  >
                    Обсудить{" "}
                    {format.id === "landing"
                      ? "лендинг"
                      : format.id === "catalog"
                        ? "каталог"
                        : "сайт"}{" "}
                    <ArrowUpRight size={18} />
                  </button>
                </article>
              ))}
            </div>
            <p className="formats-note">
              Онлайн-оплата, сложные интеграции, тексты, домен и хостинг не
              подразумеваются автоматически — их необходимость и условия
              обсуждаем отдельно.
            </p>
          </div>
        </section>

        <section
          className="section process-section"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="container process-layout">
            <div className="process-intro">
              <SectionLabel number="05">КАК РАБОТАЕМ</SectionLabel>
              <h2 id="process-title">
                Понятно,
                <br /> что происходит
                <br /> <span>на каждом шаге.</span>
              </h2>
              <p>
                Сначала договоримся о задаче.
                <br /> Потом перейдём к пикселям и коду.
              </p>
              <a className="text-link" href="#contacts">
                Начать разговор <ArrowUpRight size={19} />
              </a>
            </div>
            <ol className="steps">
              {steps.map(([title, text], i) => (
                <li className="reveal" key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <ArrowDown size={23} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="section about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="container about-layout">
            <div className="about-visual reveal">
              <div className="about-art-top">
                <span>ДИЗАЙН / РАЗРАБОТКА</span>
                <Code2 size={24} />
              </div>
              <div className="about-monogram" aria-hidden="true">
                и<span>.</span>
              </div>
              <div className="about-art-bottom">
                <span>
                  Игорь<small>Частный веб-разработчик</small>
                </span>
                <span className="about-star" aria-hidden="true">
                  <Star />
                </span>
              </div>
            </div>
            <div className="about-copy">
              <SectionLabel number="06">ОБО МНЕ</SectionLabel>
              <h2 id="about-title">
                За этим сайтом —<br /> <span>один человек. Я, Игорь.</span>
              </h2>
              <p className="about-lead">
                Делаю сайты для тех, кто занят своим делом и хочет достойно
                представить его в интернете.
              </p>
              <p>
                Мне важны понятная структура, аккуратная визуальная подача и
                удобство в мелочах. Чтобы человек мог посмотреть работы,
                разобраться в предложении и найти способ связаться.
              </p>
              <p>
                В портфолио собраны мои учебные проекты для разных ниш. Они
                открыты: можно проверить, как устроены страницы, адаптив и
                интерактивы.
              </p>
              <div className="tool-tags">
                <span>
                  <Code2 size={15} />
                  React + TypeScript
                </span>
                <span>
                  <Layers3 size={15} />
                  Vite
                </span>
                <span>
                  <MousePointer2 size={15} />
                  Дизайн и интерфейсы
                </span>
              </div>
              <a className="text-link" href="#works">
                Посмотреть, как это выглядит <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        </section>

        <section
          className="section faq-section"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="container faq-layout">
            <div>
              <SectionLabel number="07">ОТВЕТЫ НА ВОПРОСЫ</SectionLabel>
              <h2 id="faq-title">
                До первого
                <br /> <span>«давайте обсудим».</span>
              </h2>
              <p className="faq-intro">
                О процессе, материалах и том,
                <br /> что именно вы видите в портфолио.
              </p>
            </div>
            <div className="faq-list">
              {faq.map(([q, a]) => (
                <details key={q} name="portfolio-faq">
                  <summary>
                    {q}
                    <span>
                      <Plus className="faq-plus" size={20} />
                      <Minus className="faq-minus" size={20} />
                    </span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          className="contacts-section"
          id="contacts"
          aria-labelledby="contacts-title"
        >
          <div className="container">
            <SectionLabel number="08">ДАВАЙТЕ ЗНАКОМИТЬСЯ</SectionLabel>
            <div className="contacts-layout">
              <div>
                <h2 id="contacts-title">
                  Расскажите
                  <br /> о вашем деле<span className="contact-period">.</span>
                </h2>
                <p>
                  Чем занимаетесь? Для кого нужен сайт?
                  <br /> Что хочется показать или изменить?
                </p>
                <button className="brief-button" onClick={() => setBrief("")}>
                  Помочь сформулировать задачу <ArrowUpRight size={18} />
                </button>
              </div>
              <div className="contact-links">
                {contacts.telegram && (
                  <a
                    href={contacts.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Send size={23} />
                    <span>
                      Написать в Telegram
                      <small>
                        {contacts.telegram.replace("https://t.me/", "@")}
                      </small>
                    </span>
                    <ArrowUpRight size={25} />
                  </a>
                )}
                {contacts.email && (
                  <a href={`mailto:${contacts.email}`}>
                    <Mail size={23} />
                    <span>
                      Написать<small>{contacts.email}</small>
                    </span>
                    <ArrowUpRight size={25} />
                  </a>
                )}
                {contacts.phone && (
                  <a href={`tel:${contacts.phone}`}>
                    <Phone size={23} />
                    <span>
                      Позвонить<small>{contacts.phone}</small>
                    </span>
                    <ArrowUpRight size={25} />
                  </a>
                )}
                {(["max", "vk"] as const).map(
                  (channel) =>
                    contacts[channel] && (
                      <a
                        href={contacts[channel]!}
                        key={channel}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle size={23} />
                        <span>
                          {channel === "max"
                            ? "Написать в MAX"
                            : "Написать во ВКонтакте"}
                        </span>
                        <ArrowUpRight size={25} />
                      </a>
                    ),
                )}
                {!hasContacts && (
                  <p className="contacts-pending">
                    Контакты пока не опубликованы.
                  </p>
                )}
                <p className="contact-note">
                  Без длинного брифа на первом шаге.
                  <br /> Для начала достаточно описать идею.
                </p>
              </div>
            </div>
            <div className="contact-end">
              <span>ВАШЕ ДЕЛО ЗАСЛУЖИВАЕТ ХОРОШЕГО САЙТА</span>
              <ArrowRight size={26} />
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-top">
          <Logo />
          <p>
            Сайты для мастеров
            <br /> и малого бизнеса
          </p>
          <a href="#top" className="text-link">
            Наверх <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Игорь</span>
          <p>
            Все шесть работ — демонстрационные проекты для портфолио.
            <br /> Учебные формы на этих сайтах не отправляют заявки.
          </p>
          <a
            href="https://github.com/Igor45-ziko/igor-sites-portfolio"
            target="_blank"
            rel="noopener noreferrer"
          >
            Исходники <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
      {brief !== null && (
        <Brief initial={brief} onClose={() => setBrief(null)} />
      )}
    </>
  );
}
