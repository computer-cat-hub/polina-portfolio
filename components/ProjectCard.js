import Link from 'next/link';
import Img from './Img';
import { projects } from '@/content/projects';

const pad = (n) => String(n).padStart(2, '0');

// Карточка: обложка в заданной пропорции, номер, название, год, тип.
export default function ProjectCard({ p, ratio = 4 / 3, sizes = '(max-width: 600px) 100vw, 50vw', className = '', eager }) {
  const n = projects.indexOf(p) + 1;
  return (
    <Link href={`/works/${p.slug}/`} className={`card ${className}`} data-reveal>
      <div className={`card-img ${p.coverFit === 'contain' ? 'contain' : ''}`} style={{ aspectRatio: ratio }}>
        <Img m={p.coverImg} alt={p.title} sizes={sizes} fit eager={eager} />
      </div>
      <div className="card-cap">
        <span className="mute">{pad(n)}</span>
        <span className="card-title">{p.short}</span>
        <span className="mute r">{p.year}</span>
      </div>
      <div className="card-cat mute">{p.cat} · {p.kind}</div>
    </Link>
  );
}
