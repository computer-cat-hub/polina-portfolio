import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import Img from '@/components/Img';
import { projects, getProject } from '@/content/projects';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.lead, openGraph: { title: p.title, description: p.lead, images: [{ url: p.coverImg.src }] } };
}

const pad = (n) => String(n).padStart(2, '0');

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const hero = p.media[0];

  const facts = [
    ['Год', p.year], ['Тип', p.kind], ['Заказчик', p.client], ['Место', p.place], ['Роль', p.role], ['Команда', p.team],
  ].filter(([, v]) => v && v !== '—');

  return (
    <article className="project">
      <div className="grid crumbs mute">
        <Link href="/works/">← Все работы</Link>
        <span className="cr-cat">{p.cat}</span>
        <span className="r">{pad(i + 1)} / {pad(projects.length)}</span>
      </div>

      <header className="grid p-head">
        <h1 className="display xl" data-reveal>{p.title}</h1>
      </header>

      <figure className={`p-hero ${hero.ratio < 1.2 ? 'narrow' : ''}`}>
        <Img m={hero} alt={hero.caption || p.title} eager sizes="100vw" />
      </figure>

      <section className="grid p-meta">
        <dl className="facts" data-reveal>
          {facts.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
        </dl>
        <div className="p-body" data-reveal>
          <p className="lead">{p.lead}</p>
          {p.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
        </div>
      </section>

      {p.media.length > 1 ? <Gallery media={p.media} title={p.title} start={1} /> : null}

      <nav className="next-proj" aria-label="Другие проекты">
        <div className="grid np-bar mute">
          <Link href={`/works/${prev.slug}/`}>← {prev.short}</Link>
          <span className="r">Следующий проект</span>
        </div>
        <Link href={`/works/${next.slug}/`} className="grid np-link">
          <span className="np-title display xl">{next.title} →</span>
          <span className="np-img"><Img m={next.coverImg} alt="" sizes="40vw" fit /></span>
        </Link>
      </nav>
    </article>
  );
}
