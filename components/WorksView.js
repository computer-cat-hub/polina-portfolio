'use client';
import { useState } from 'react';
import Link from 'next/link';
import ProjectCard from './ProjectCard';
import { projects, categories } from '@/content/projects';

const pad = (n) => String(n).padStart(2, '0');

export default function WorksView() {
  const [cat, setCat] = useState('Все');
  const [view, setView] = useState('grid');
  const list = projects.filter((p) => cat === 'Все' || p.cat === cat);
  const count = (c) => (c === 'Все' ? projects.length : projects.filter((p) => p.cat === c).length);

  return (
    <>
      <div className="grid toolbar">
        <div className="filters">
          {['Все', ...categories].map((c) => (
            <button key={c} type="button" className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>
              {c}<sup>{count(c)}</sup>
            </button>
          ))}
        </div>
        <div className="views">
          {[['grid', 'Сетка'], ['list', 'Список']].map(([v, l]) => (
            <button key={v} type="button" className={v === view ? 'on' : ''} onClick={() => setView(v)}>{l}</button>
          ))}
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid cards">
          {list.map((p) => <ProjectCard key={p.slug} p={p} n={projects.indexOf(p) + 1} />)}
        </div>
      ) : (
        <ol className="rows">
          <li className="grid row head mute"><span className="c1">№</span><span className="c2">Проект</span><span className="c3">Тип</span><span className="c4">Клиент</span><span className="c5">Год</span></li>
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/works/${p.slug}/`} className="grid row">
                <span className="c1 mute">{pad(projects.indexOf(p) + 1)}</span>
                <span className="c2">{p.title}</span>
                <span className="c3 mute">{p.cat}</span>
                <span className="c4 mute">{p.client}</span>
                <span className="c5">{p.year}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
