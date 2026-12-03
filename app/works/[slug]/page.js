import Link from 'next/link';
import { notFound } from 'next/navigation';
import Media from '@/components/Media';
import { projects, getProject } from '@/content/projects';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.lead } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];

  return (
    <article>
      <div className="grid crumbs mute">
        <Link href="/works/">← Работы</Link>
        <span className="r">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      </div>

      <section className="grid page-head">
        <h1 className="display">{p.title}</h1>
        <p className="lead">{p.lead}</p>
      </section>

      <div className="grid project-meta">
        <dl className="facts">
          <dt>Клиент</dt><dd>{p.client}</dd>
          <dt>Год</dt><dd>{p.year}</dd>
          <dt>Место</dt><dd>{p.place}</dd>
          <dt>Тип</dt><dd>{p.cat}</dd>
          <dt>Роль</dt><dd>{p.role}</dd>
        </dl>
        <div className="body">{p.text.map((t) => <p key={t}>{t}</p>)}</div>
      </div>

      <div className="grid gallery">
        {p.media.map((m, k) => (
          <figure key={k} style={{ gridColumn: `span ${m.span || 12}` }}>
            <Media m={m} p={p} i={k} />
            <figcaption className="mute">{String(k + 1).padStart(2, '0')}</figcaption>
          </figure>
        ))}
      </div>

      <nav className="grid pager">
        <Link href={`/works/${prev.slug}/`} className="prev"><span className="mute">← Предыдущий</span><br />{prev.title}</Link>
        <Link href={`/works/${next.slug}/`} className="next"><span className="mute">Следующий →</span><br />{next.title}</Link>
      </nav>
    </article>
  );
}
