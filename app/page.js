import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import ProjectIndex from '@/components/ProjectIndex';
import Strip from '@/components/Strip';
import { projects, featured } from '@/content/projects';
import { person, services } from '@/content/site';

const pad = (n) => String(n).padStart(2, '0');

// Редакционная раскладка избранного: ширина в колонках, пропорция, сдвиг вниз.
const layout = [
  { span: 'c-1-8', ratio: 4 / 3 },
  { span: 'c-9-13', ratio: 4 / 5, drop: true },
  { span: 'c-1-5', ratio: 3 / 4 },
  { span: 'c-6-13', ratio: 16 / 10, drop: true },
  { span: 'c-1-7', ratio: 1 },
  { span: 'c-7-13', ratio: 1 },
  { span: 'c-2-9', ratio: 16 / 10 },
  { span: 'c-9-13', ratio: 3 / 4, drop: true },
];

export default function Home() {
  return (
    <>
      <section className="grid hero">
        <p className="hero-kicker mute" data-reveal>(Портфолио, 2019 — 2026)</p>
        <h1 className="display xl hero-title" data-reveal>
          Графический дизайнер и&nbsp;архитектор. Превращаю интерьеры и&nbsp;архитектуру в&nbsp;ясные презентации, книги, сайты и&nbsp;фирменные стили.
        </h1>
        <dl className="facts hero-facts" data-reveal>
          <dt>Сейчас</dt><dd>IND Architects</dd>
          <dt>Преподаю</dt><dd>Школа дизайна НИУ ВШЭ, МАРШ</dd>
          <dt>Бюро</dt><dd>OGO × WOW, 2019 — 2024</dd>
          <dt>Статус</dt><dd><span className="dot" />{person.status}</dd>
        </dl>
      </section>

      <Strip />

      <section>
        <div className="grid sec-head" data-reveal>
          <h2>Избранное <sup className="mute">{pad(featured.length)}</sup></h2>
          <Link href="/works/" className="r">Все работы ({projects.length}) →</Link>
        </div>
        <div className="grid feat">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} p={p} ratio={layout[i].ratio} className={`${layout[i].span} ${layout[i].drop ? 'drop' : ''}`} sizes="(max-width: 600px) 100vw, 60vw" eager={i < 2} />
          ))}
        </div>
      </section>

      <section>
        <div className="grid sec-head" data-reveal><h2>Индекс <sup className="mute">{pad(projects.length)}</sup></h2><span className="r mute hint">Наведите на строку</span></div>
        <ProjectIndex />
      </section>

      <section>
        <div className="grid sec-head" data-reveal><h2>Услуги</h2><Link href="/services/" className="r">Сроки и этапы →</Link></div>
        <ol className="rows">
          {services.map((s, i) => (
            <li key={s.title} className="grid row svc-row" data-reveal>
              <span className="c1 mute">{pad(i + 1)}</span>
              <span className="c2 svc-name">{s.title}</span>
              <span className="c34 mute">{s.text}</span>
              <span className="c5">{s.term}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
