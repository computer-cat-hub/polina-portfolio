import Link from 'next/link';
import Media from './Media';

const pad = (n) => String(n).padStart(2, '0');

export default function ProjectCard({ p, n }) {
  const cover = { ...p.media[0], ratio: 4 / 3 };
  return (
    <Link href={`/works/${p.slug}/`} className="card">
      <div className="card-img"><Media m={cover} p={p} /></div>
      <div className="card-cap">
        <span className="mute">{pad(n)}</span>
        <span>{p.title}</span>
        <span className="mute r">{p.year}</span>
      </div>
      <div className="card-cat mute">{p.cat}</div>
    </Link>
  );
}
