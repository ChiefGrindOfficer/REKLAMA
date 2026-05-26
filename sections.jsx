// sections.jsx — page sections for the agency landing


const SERVICES = [
  {
    num: '01',
    title: 'Вывески',
    desc: 'Объёмные буквы с подсветкой, лайтбоксы, неон. Делаем то, что читается с другой стороны улицы — днём и ночью.',
    chips: ['Объёмные буквы', 'Лайтбоксы', 'Неон', 'Контражур'],
    Icon: window.IconLightbox,
  },
  {
    num: '02',
    title: 'Наружная реклама',
    desc: 'Билборды, штендеры, крышные установки, навигация. Полный цикл: согласование, монтаж, обслуживание.',
    chips: ['Билборды', 'Крышные', 'Навигация', 'Штендеры'],
    Icon: window.IconMount,
  },
  {
    num: '03',
    title: 'Широкоформатная печать',
    desc: 'Баннеры до 5 м без шва, сетка, плёнки для авто и витрин. Разрешение, при котором не видны точки в упор.',
    chips: ['Баннеры', 'Сетка', 'Плёнка', 'Постеры'],
    Icon: window.IconBanner,
  },
  {
    num: '04',
    title: 'Композитные фасады',
    desc: 'Облицовка зданий алюминиевыми композитными панелями. Сложные фактуры, вентилируемые системы, расчёт раскладки.',
    chips: ['ACP', 'Вент. фасад', 'Раскладка', 'Цоколи'],
    Icon: window.IconFacade,
  },
  {
    num: '05',
    title: 'Интерьер и торговая среда',
    desc: 'Оформление магазинов и шоурумов изнутри: ресепшен, навигация, графика на стенах, торговое оборудование.',
    chips: ['Ресепшен', 'Wayfinding', 'POS', 'Брендинг стен'],
    Icon: window.IconInterior,
  },
  {
    num: '06',
    title: 'Плёнка и оклейка',
    desc: 'Брендирование транспорта, витрин и стекла. Архитектурная плёнка, антивандальная защита, тонировка.',
    chips: ['Авто', 'Витрины', 'Стекло', 'Защита'],
    Icon: window.IconFilm,
  },
];

const CASES = [
  { name: 'ТЦ «Стэлуцэ»',     typ: 'Композитный фасад · 1 400 м²',   span: 'case-1' },
  { name: 'Кофейня Trei',     typ: 'Объёмные буквы + лайтбокс',      span: 'case-2' },
  { name: 'Auto Plaza',       typ: 'Крышная установка',              span: 'case-3' },
  { name: 'Pharma 24/7',      typ: 'Неон + входная группа',          span: 'case-4' },
  { name: 'Banca Codru',      typ: 'Навигация по сети, 18 точек',    span: 'case-5' },
  { name: 'Lukoil Chișinău',  typ: 'Брендирование колонок',          span: 'case-6' },
  { name: 'IUVA Brașov',      typ: 'Баннеры широкоформат, 2 800 м²', span: 'case-7' },
];

const PROCESS = [
  { num: '01', title: 'Бриф и замер', dur: '1–3 дня', desc: 'Выезжаем на объект, замеряем, фотографируем, согласуем задачу.' },
  { num: '02', title: 'Проект',        dur: '3–7 дней', desc: 'Дизайн, конструктив, спецификация материалов и узлов. Утверждение.' },
  { num: '03', title: 'Производство',  dur: '5–14 дней', desc: 'Свой цех: ЧПУ, фрезеровка, печать, сборка. Без посредников.' },
  { num: '04', title: 'Монтаж',        dur: '1–4 дня',   desc: 'Промышленные альпинисты, автовышки, кран-манипулятор. Сдача под ключ.' },
];

const CLIENTS = [
  'STELUȚA', 'CODRU', 'TREI', 'AUTO·PL', 'PHARMA', 'IUVA',
  'LUKOIL', 'KAUFLAND·MD', 'ORHEI·VIT', 'METRO', 'FORTUS', 'LINELLA',
];

const TICKER_ITEMS = [
  'Кишинёв · Бэлць · Бендер · Тираспол · Брашов · Бухарест',
  'Свой цех 1 200 м²',
  'Срок производства от 5 дней',
  'Промышленные альпинисты в штате',
  'Согласование с примэрией',
  '23 года на рынке MD/RO',
];

// ─────────────────────────────────────────────────────────────────────────────
function Nav({ accent }) {
  return (
    <nav className="nav">
      <div className="wrap nav-row">
        <a href="#top" className="logo">
          <span className="mark" style={{ background: accent, color: 'var(--accent-ink)' }}>А</span>
          АГЕНТСТВО
          <span className="mono-sm" style={{ marginLeft: 6 }}>/ MD-RO</span>
        </a>
        <div className="nav-links">
          <a href="#services">Услуги</a>
          <a href="#works">Работы</a>
          <a href="#process">Процесс</a>
          <a href="#clients">Клиенты</a>
          <a href="#contact">Контакты</a>
        </div>
        <a className="nav-cta" href="#contact">
          Заявка <ArrowRight />
        </a>
      </div>
      <div className="wrap">
        <div className="ticker">
          <div className="ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Hero({ variant }) {
  return (
    <section id="top" className="hero" data-variant={variant}>
      <div className="wrap">
        {variant === 'poster' && <HeroPoster />}
        {variant === 'split'  && <HeroSplit />}
        {variant === 'marquee'&& <HeroMarquee />}
      </div>
    </section>
  );
}

function HeroPoster() {
  return (
    <div className="hero-inner">
      <div style={{ display:'flex', flexDirection:'column', gap: 28 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 }}>
          <span className="hero-tag"><span className="dot" />В работе · 7 объектов</span>
          <span className="mono">[ 01 / HERO · POSTER ]</span>
        </div>
        <h1 className="display hero-title">
          Видно<br/>
          <span className="accent">за километр.</span><br/>
          <span className="stroke">Делаем то,</span><br/>
          что видно.
        </h1>
        <p className="hero-sub">
          Рекламное производство полного цикла в Молдове и Румынии. Вывески, наружка, широкоформатная печать
          и облицовка фасадов композитными панелями. Свой цех, свой монтаж, своё слово.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary">Рассчитать проект <ArrowUpRight /></a>
          <a href="#works"   className="btn btn-ghost">Смотреть работы <ArrowRight /></a>
        </div>
      </div>
      <div className="hero-meta">
        <div className="cell">
          <span className="mono-sm">с 2003</span>
          <span className="num">23 года</span>
          <span className="mono-sm">на рынке MD/RO</span>
        </div>
        <div className="cell">
          <span className="mono-sm">сдано</span>
          <span className="num">620+</span>
          <span className="mono-sm">объектов</span>
        </div>
        <div className="cell">
          <span className="mono-sm">цех</span>
          <span className="num">1 200 м²</span>
          <span className="mono-sm">кишинёв</span>
        </div>
        <div className="cell">
          <span className="mono-sm">монтаж</span>
          <span className="num">24/7</span>
          <span className="mono-sm">альпинисты + автовышки</span>
        </div>
      </div>
    </div>
  );
}

function HeroSplit() {
  return (
    <div className="hero-inner">
      <div style={{ display:'flex', flexDirection:'column', gap:28 }}>
        <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>
          <span className="hero-tag"><span className="dot" />MD · RO</span>
          <span className="mono">[ 01 / HERO · SPLIT ]</span>
        </div>
        <h1 className="display hero-title">
          Наружная<br/>
          реклама,<br/>
          <span className="accent">которая</span><br/>
          <span className="stroke">работает.</span>
        </h1>
        <p className="hero-sub">
          От идеи до монтажа на 12-метровой высоте. Делаем вывески, баннеры, неон и облицовку фасадов
          композитными панелями по Молдове и Румынии.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary">Написать в WhatsApp <ArrowUpRight /></a>
          <a href="#services" className="btn btn-ghost">Услуги <ArrowRight /></a>
        </div>
      </div>
      <div className="hero-img ph">
        <span className="idx">IMG-01 / HERO</span>
        <span className="lbl">фото: монтаж объёмных букв · ночь</span>
      </div>
    </div>
  );
}

function HeroMarquee() {
  const words = ['ВЫВЕСКИ', '·', 'НАРУЖКА', '·', 'ФАСАДЫ', '·', 'НЕОН', '·', 'БАННЕРЫ', '·', 'ПЛЁНКА', '·', 'МОНТАЖ', '·'];
  return (
    <div className="hero-inner" style={{ paddingBottom: 0 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:32, flexWrap:'wrap' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:18, maxWidth: 720 }}>
          <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>
            <span className="hero-tag"><span className="dot" />Принимаем заявки</span>
            <span className="mono">[ 01 / HERO · MARQUEE ]</span>
          </div>
          <h1 className="display" style={{ fontSize: 'clamp(42px, 6.2vw, 104px)' }}>
            Молдова и Румыния. <span className="accent">23 года.</span> 620+ объектов. <span className="stroke">Один цех.</span>
          </h1>
        </div>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary">Заявка в Telegram <ArrowUpRight /></a>
        </div>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {[...words, ...words, ...words].map((w,i) =>
            w === '·' ? <span key={i} className="dot" /> : <span key={i}>{w}</span>
          )}
        </div>
      </div>
      <div className="hero-meta" style={{ borderTop: 0, paddingTop: 0, marginTop: 8 }}>
        <div className="cell"><span className="mono-sm">с 2003</span><span className="num">23 года</span></div>
        <div className="cell"><span className="mono-sm">сдано</span><span className="num">620+</span></div>
        <div className="cell"><span className="mono-sm">цех</span><span className="num">1 200 м²</span></div>
        <div className="cell"><span className="mono-sm">альпинисты</span><span className="num">в штате</span></div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Brand marquee — wordmark-style placeholders styled differently so they read
// as separate logos rather than one font specimen.
const BRANDS = [
  { name: 'STELUȚA',     style: 'is-round',  sup: '® TC' },
  { name: 'CODRU',       style: 'is-bar' },
  { name: 'TREI',        style: 'is-stroke', sup: 'coffee' },
  { name: 'AUTO PLAZA',  style: 'is-round' },
  { name: 'PHARMA 24',   style: 'is-bar',    sup: 'MD' },
  { name: 'IUVA',        style: 'is-stroke', sup: 'BV/RO' },
  { name: 'LUKOIL',      style: 'is-round' },
  { name: 'KAUFLAND',    style: 'is-bar' },
  { name: 'ORHEI·VIT',   style: 'is-stroke' },
  { name: 'METRO C&C',   style: 'is-round',  sup: '✦' },
  { name: 'FORTUS',      style: 'is-bar' },
  { name: 'LINELLA',     style: 'is-stroke', sup: 'retail' },
  { name: 'MOLDCELL',    style: 'is-round' },
  { name: 'AGROSTORE',   style: 'is-bar',    sup: 'agri' },
];

function BrandStrip() {
  const items = [...BRANDS, ...BRANDS]; // duplicate for seamless loop
  return (
    <section aria-label="Клиенты — бегущая строка" className="brand-strip">
      <div className="brand-strip-inner">
        {items.map((b, i) => (
          <React.Fragment key={i}>
            <span className={`brand-mark ${b.style || ''}`}>
              {b.style === 'is-round' && <span className="bullet" style={{ borderRadius: '50%' }} />}
              {b.style !== 'is-bar' && b.style !== 'is-round' && b.style !== 'is-stroke' && <span className="bullet" />}
              <span>{b.name}</span>
              {b.sup && <span className="sup">{b.sup}</span>}
            </span>
            <span className="brand-dot" />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function SectionHead({ index, kicker, title, meta }) {
  return (
    <div className="sec-head">
      <div className="tag">
        <span className="mono">{index}</span>
        <span className="mono">{kicker}</span>
      </div>
      <h2 className="sec-title">{title}</h2>
      <div className="mono meta-r">{meta}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Services({ variant }) {
  return (
    <section id="services" className="rule-bot">
      <div className="wrap">
        <SectionHead
          index="[ 02 / УСЛУГИ ]"
          kicker="ШЕСТЬ НАПРАВЛЕНИЙ"
          title={<>Что мы делаем —<br/><span style={{ color:'var(--accent)' }}>и видно за километр</span></>}
          meta={<>Полный цикл:<br/>проект → производство → монтаж → обслуживание</>}
        />
        {variant === 'grid' ? <ServicesGrid /> : <ServicesList />}
      </div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <div className="services-grid">
      {SERVICES.map((s) => (
        <article className="svc" key={s.num}>
          <div className="svc-head">
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <span className="svc-num">{s.num} / 06</span>
              <h3>{s.title}</h3>
            </div>
            <div className="svc-icon"><s.Icon /></div>
          </div>
          <p>{s.desc}</p>
          <div className="svc-list">
            {s.chips.map((c) => <span key={c} className="chip">{c}</span>)}
          </div>
          <div className="svc-arrow"><ArrowUpRight /></div>
        </article>
      ))}
    </div>
  );
}

function ServicesList() {
  return (
    <div className="services-list">
      {SERVICES.map((s) => (
        <div className="svc-row" key={s.num}>
          <span className="num">{s.num}</span>
          <h3 className="name">{s.title}</h3>
          <p className="desc">{s.desc}</p>
          <span className="arr"><ArrowRight /></span>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Portfolio() {
  return (
    <section id="works" className="rule-bot">
      <div className="wrap">
        <SectionHead
          index="[ 03 / РАБОТЫ ]"
          kicker="ИЗБРАННОЕ · 2023–2025"
          title="Кейсы"
          meta={<>620+ сданных объектов.<br/>Здесь — семь.</>}
        />
        <div className="portfolio">
          {CASES.map((c, i) => (
            <a key={i} className={`case ${c.span}`} href="#">
              <div className="ph">
                <span className="idx">CASE-{String(i+1).padStart(2,'0')}</span>
                <span className="lbl">{c.typ}</span>
              </div>
              <div className="meta">
                <div>
                  <h4>{c.name}</h4>
                  <span className="typ">{c.typ}</span>
                </div>
                <ArrowUpRight size={18} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Process() {
  return (
    <section id="process" className="rule-bot">
      <div className="wrap">
        <SectionHead
          index="[ 04 / ПРОЦЕСС ]"
          kicker="ОТ БРИФА ДО МОНТАЖА"
          title={<>Четыре этапа.<br/><span className="stroke" style={{ WebkitTextStroke:'2px var(--fg)', color:'transparent' }}>Один подрядчик.</span></>}
          meta={<>Средний срок проекта<br/>под ключ: 14–28 дней</>}
        />
        <div className="process">
          {PROCESS.map((p) => (
            <div className="step" key={p.num}>
              <span className="dur">{p.dur}</span>
              <div className="big">{p.num}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Clients() {
  return (
    <section id="clients" className="rule-bot">
      <div className="wrap">
        <SectionHead
          index="[ 05 / КЛИЕНТЫ ]"
          kicker="КОМУ ВЕРИМ НА СЛОВО"
          title="Работаем с теми, у кого вывеска должна стоять годами"
          meta={<>Среди клиентов:<br/>сети, банки, АЗС, девелоперы</>}
        />
        <div className="clients">
          {CLIENTS.map((c) => (
            <div className="client" key={c}>{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section id="contact" className="rule-bot">
      <div className="wrap cta-strip">
        <div className="mono" style={{ marginBottom: 20 }}>[ 06 / КОНТАКТ ]</div>
        <h2 className="cta-title">
          Пишите.<br/>
          Считаем — <span className="accent">бесплатно.</span>
        </h2>
        <div className="cta-row">
          <p className="lead">
            Расскажите задачу в мессенджер — пришлём смету и сроки в течение рабочего дня.
            Выезд на объект и замер по Кишинёву и пригороду — за наш счёт.
          </p>
          <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
            <a className="msg-btn msg-btn--wa" href="https://wa.me/37300000000">
              <span className="ic"><WhatsAppIcon /></span> WhatsApp · +373
            </a>
            <a className="msg-btn msg-btn--tg" href="https://t.me/agentstvo">
              <span className="ic"><TgIcon /></span> Telegram · @agentstvo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div>
            <h5>Адрес цеха</h5>
            <ul>
              <li>Кишинёв, ул. Узинелор 14А</li>
              <li>пн–пт · 09:00 — 19:00</li>
              <li>сб · 10:00 — 16:00</li>
            </ul>
          </div>
          <div>
            <h5>Связь</h5>
            <ul>
              <li><a href="tel:+37300000000">+373 (___) __-__-__</a></li>
              <li><a href="mailto:hello@agentstvo.md">hello@agentstvo.md</a></li>
              <li><a href="#">WhatsApp</a></li>
              <li><a href="#">Telegram</a></li>
            </ul>
          </div>
          <div>
            <h5>Услуги</h5>
            <ul>
              {SERVICES.slice(0,4).map((s) => <li key={s.num}><a href="#services">{s.title}</a></li>)}
            </ul>
          </div>
          <div>
            <h5>География</h5>
            <ul>
              <li>Кишинёв · Бэлць · Бендер</li>
              <li>Тираспол · Кагул · Орхей</li>
              <li>Брашов · Бухарест · Яссы</li>
            </ul>
          </div>
        </div>

        <div className="ft-logo">АГЕНТСТВО®</div>

        <div className="ft-bot">
          <span>© 2003–2026 · MD-RO · Все права</span>
          <span>v 04.26 · собрано в кишинёве</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Nav, Hero, Services, Portfolio, Process, Clients, CTA, Footer, SectionHead, BrandStrip,
});
