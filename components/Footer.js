import Link from 'next/link';
import { person, nav } from '@/content/site';
import CopyEmail from './CopyEmail';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="grid f-top">
        <div className="f-cta">
          <span className="mute">Новый проект</span>
          <CopyEmail className="f-mail" />
        </div>
        <ul className="f-links">
          <li><a href={`https://t.me/${person.telegram}`} target="_blank" rel="noreferrer">Telegram ↗</a></li>
          <li><a href={`https://t.me/${person.channel}`} target="_blank" rel="noreferrer">Канал OGO × WOW ↗</a></li>
          <li><a href={person.hse} target="_blank" rel="noreferrer">HSE Design ↗</a></li>
        </ul>
        <nav className="f-nav">{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      </div>
      <div className="f-word" aria-hidden="true">{person.nameEn}</div>
      <div className="grid f-bottom mute">
        <span className="f-a">© {new Date().getFullYear()} {person.name}</span>
        <span className="f-b">{person.city} · работаю удалённо</span>
        <a className="f-c" href="#top">Наверх ↑</a>
      </div>
    </footer>
  );
}
