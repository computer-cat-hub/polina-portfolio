import Link from 'next/link';
import { projects } from '@/content/projects';

// Бесконечная лента обложек. Список повторён дважды — сдвиг на −50% даёт бесшовный цикл.
export default function Strip() {
  const list = [...projects, ...projects];
  return (
    <div className="strip" aria-label="Проекты">
      <div className="strip-track">
        {list.map((p, i) => (
          <Link key={`${p.slug}-${i}`} href={`/works/${p.slug}/`} className="strip-item" tabIndex={i < projects.length ? 0 : -1} aria-hidden={i >= projects.length}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.coverImg.srcSmall} alt={i < projects.length ? p.title : ''} width={p.coverImg.w} height={p.coverImg.h} loading={i < 5 ? 'eager' : 'lazy'} />
            <span className="strip-cap"><span>{p.short}</span><span className="mute">{p.year}</span></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
