'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { projects } from '@/content/projects';

const pad = (n) => String(n).padStart(2, '0');

// Индекс проектов строками. На десктопе при наведении за курсором едет обложка.
export default function ProjectIndex({ list = projects }) {
  const [hover, setHover] = useState(null);
  const box = useRef(null);
  const move = (e) => {
    if (!box.current) return;
    box.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 90}px, 0)`;
  };
  return (
    <div className="index" onMouseMove={move} onMouseLeave={() => setHover(null)}>
      <ol className="rows">
        <li className="grid row head mute">
          <span className="c1">№</span><span className="c2">Проект</span><span className="c3">Тип</span><span className="c4">Место</span><span className="c5">Год</span>
        </li>
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/works/${p.slug}/`} className="grid row idx-row" onMouseEnter={() => setHover(p)} onFocus={() => setHover(null)}>
              <span className="c1 mute">{pad(projects.indexOf(p) + 1)}</span>
              <span className="c2 idx-title">{p.short}</span>
              <span className="c3 mute">{p.kind}</span>
              <span className="c4 mute">{p.place}</span>
              <span className="c5">{p.year}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className={`idx-preview ${hover ? 'on' : ''}`} ref={box} aria-hidden="true">
        {projects.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.slug} src={p.coverImg?.srcSmall} alt="" loading="lazy" className={hover?.slug === p.slug ? 'on' : ''} />
        ))}
      </div>
    </div>
  );
}
