'use client';
import { useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectIndex from './ProjectIndex';
import { projects, categories } from '@/content/projects';

// Все работы: фильтр по типу и вид «сетка / индекс». Выбор вида запоминается в браузере.
export default function WorksView() {
  const [cat, setCat] = useState('Все');
  const [view, setView] = useState('grid');
  useEffect(() => {
    try { const v = localStorage.getItem('works-view'); if (v === 'grid' || v === 'list') setView(v); } catch { /* приватный режим */ }
  }, []);
  const pick = (v) => { setView(v); try { localStorage.setItem('works-view', v); } catch { /* приватный режим */ } };
  const list = projects.filter((p) => cat === 'Все' || p.cat === cat);
  const count = (c) => (c === 'Все' ? projects.length : projects.filter((p) => p.cat === c).length);

  return (
    <>
      <div className="grid toolbar">
        <div className="filters">
          {['Все', ...categories].map((c) => (
            <button key={c} type="button" className={c === cat ? 'on' : ''} onClick={() => setCat(c)} aria-pressed={c === cat}>
              {c}<sup>{count(c)}</sup>
            </button>
          ))}
        </div>
        <div className="views">
          {[['grid', 'Сетка'], ['list', 'Индекс']].map(([v, l]) => (
            <button key={v} type="button" className={v === view ? 'on' : ''} onClick={() => pick(v)} aria-pressed={v === view}>{l}</button>
          ))}
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid cards" key={cat}>
          {list.map((p) => <ProjectCard key={p.slug} p={p} className="span4" sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />)}
        </div>
      ) : (
        <ProjectIndex list={list} />
      )}
    </>
  );
}
