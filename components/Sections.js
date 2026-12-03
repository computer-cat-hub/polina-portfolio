import Img from './Img';
import { person, hero, projects, services, about } from '@/content/site';

const pad = (n) => String(n).padStart(2, '0');

export function Header() {
  return (
    <header>
      <div className="wrap grid">
        <a className="logo mono" href="#top">{person.name}</a>
        <nav className="mono">
          <a href="#works">Работы</a>
          <a href="#services">Услуги</a>
          <a href="#about">О себе</a>
          <a href="#contact">Контакты</a>
        </nav>
      </div>
    </header>
  );
}

function SectionHead({ n, title, right }) {
  return (
    <div className="grid sh">
      <span className="n mono">{pad(n)}</span>
      <h2>{title}</h2>
      <span className="r mono mute">{right}</span>
    </div>
  );
}

export function Hero() {
  return (
    <div className="wrap hero">
      <div className="grid">
        <h1 className="reveal">Графический дизайн для&nbsp;архитектуры и&nbsp;<em>интерьеров</em></h1>
        <div className="meta mono">
          {hero.meta.map(([k, v]) => (
            <div key={k}><span className="mute">{k}</span><br />{v}</div>
          ))}
        </div>
      </div>
      <div className="grid hero-img">
        <p className="cap mono mute">{hero.caption}</p>
        <figure className="reveal"><Img {...hero.image} eager /></figure>
      </div>
    </div>
  );
}

function Project({ p, i }) {
  return (
    <article className="project grid" id={`p-${p.id}`}>
      <div className="info">
        <span className="mono mute">{pad(i + 1)} / {p.kind}</span>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <dl className="mono">
          {p.facts.map(([k, v]) => [<dt key={`t${k}`}>{k}</dt>, <dd key={`d${k}`}>{v}</dd>])}
        </dl>
      </div>
      <div className="media">
        {p.media.map((m) => (
          <figure key={m.src} className={`${m.cls === 'full' ? '' : m.cls} reveal`.trim()}>
            <Img {...m} />
            {m.cap && <figcaption className="mono mute">{m.cap}</figcaption>}
          </figure>
        ))}
      </div>
    </article>
  );
}

export function Works() {
  return (
    <section id="works" className="wrap">
      <SectionHead n={1} title="Избранные работы" right="2019 — 2026" />
      <ol className="index mono">
        {projects.map((p, i) => (
          <li key={p.id}>
            <a href={`#p-${p.id}`}>
              <span className="i">{pad(i + 1)}</span>
              <span className="t">{p.short || p.title}</span>
              <span className="k mute">{p.listKind || p.kind}</span>
              <span className="y">{p.year}</span>
            </a>
          </li>
        ))}
      </ol>
      {projects.map((p, i) => <Project key={p.id} p={p} i={i} />)}
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="wrap">
      <SectionHead n={2} title="Что я делаю" right="Для бюро, девелоперов, культурных проектов" />
      <div className="grid services">
        {services.map((s, i) => (
          <div className="svc" key={s.title}>
            <span className="mono mute">{pad(i + 1)}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="mono">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function List({ title, rows }) {
  return (
    <div>
      <h4 className="mono mute">{title}</h4>
      <ul>{rows.map(([a, b]) => <li key={a}>{a}<span>{b}</span></li>)}</ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="wrap">
      <SectionHead n={3} title="О себе" right={person.name} />
      <div className="grid about">
        <figure className="ph reveal"><Img {...about.photo} /></figure>
        <div className="txt">
          <p className="lead">Я архитектор по практике и графический дизайнер по образованию. Помогаю архитектуре и интерьерам <em>быть понятыми</em> — в презентации, книге, айдентике и на сайте.</p>
          <div className="cols">
            <List title="Опыт" rows={about.experience} />
            <List title="Образование и награды" rows={about.education} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [user, domain] = person.email.split('@');
  return (
    <section id="contact" className="wrap contact">
      <SectionHead n={4} title="Контакты" right="Почта или Telegram" />
      <div className="grid">
        <p className="big"><a href={`mailto:${person.email}`}>{user}<br />@{domain}</a></p>
        <div className="row mono">
          <div><span className="mute">Telegram</span><br /><a href={`https://t.me/${person.telegram}`}>@{person.telegram}</a></div>
          <div><span className="mute">Город</span><br />{person.city}</div>
          <div><span className="mute">Формат</span><br />Удалённо, проектно</div>
          <div><span className="mute">Для кого</span><br />Бюро, девелоперы, культура</div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap">
      <div className="grid mono mute">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <a href="#top">Наверх ↑</a>
      </div>
    </footer>
  );
}
