import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import { projects, categories } from '@/content/projects';
import { person, services } from '@/content/site';

const pad = (n) => String(n).padStart(2, '0');

export default function Home() {
  return (
    <>
      <section className="grid intro">
        <h1 className="display">Графический дизайн для&nbsp;интерьера и&nbsp;архитектуры. Айдентика, навигация, презентации, издания.</h1>
        <dl className="facts">
          <dt>Направления</dt><dd>{categories.join(', ')}</dd>
          <dt>Город</dt><dd>{person.city}, работаю удалённо</dd>
          <dt>Статус</dt><dd>Открыта к проектам с января</dd>
        </dl>
      </section>

      <section>
        <div className="grid sec-head"><h2>Избранные проекты</h2><Link href="/works/" className="r">Все работы ({projects.length}) →</Link></div>
        <div className="grid cards">
          {projects.slice(0, 6).map((p, i) => <ProjectCard key={p.slug} p={p} n={i + 1} />)}
        </div>
      </section>

      <section>
        <div className="grid sec-head"><h2>Услуги</h2><Link href="/services/" className="r">Подробнее →</Link></div>
        <ol className="rows">
          {services.map((s, i) => (
            <li key={s.title} className="grid row">
              <span className="c1 mute">{pad(i + 1)}</span>
              <span className="c2">{s.title}</span>
              <span className="c34 mute">{s.text}</span>
              <span className="c5">{s.term}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
