import { person, cv } from '@/content/site';

export const metadata = { title: 'Обо мне', description: 'Полина Ишукова — графический дизайнер и архитектор, преподаватель Школы дизайна НИУ ВШЭ и МАРШ, сооснователь бюро OGO × WOW.' };
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

function Table({ title, rows }) {
  return (
    <section>
      <div className="grid sec-head" data-reveal><h2>{title} <sup className="mute">{String(rows.length).padStart(2, '0')}</sup></h2></div>
      <ol className="rows">
        {rows.map(([a, b, c]) => (
          <li key={a + b} className="grid row" data-reveal><span className="c12 mute">{a}</span><span className="c3">{b}</span><span className="c45 mute">{c}</span></li>
        ))}
      </ol>
    </section>
  );
}

export default function About() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display xl" data-reveal>Обо мне</h1>
      </section>
      <div className="grid about">
        <figure className="about-ph" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/img/polina.jpg`} alt={person.name} width={852} height={870} />
          <figcaption className="mute">{person.name}, {person.city}</figcaption>
        </figure>
        <div className="about-txt" data-reveal>
          <p className="lead">Графический дизайнер и архитектор. Собираю интерьерные и архитектурные проекты в ясную подачу: презентации, книги, сайты, фирменные стили.</p>
          <p>Работаю в IND Architects: концепции интерьеров, презентации для заказчиков, визуализация. С 2019 по 2024 год вместе с архитектором Дарием Назаровым вела бюро OGO × WOW: интерьеры Dr. Head в Петербурге, павильон «Экран» для фестиваля Signal, исследования советского модернизма и виртуальных миров.</p>
          <p>Преподаю в Школе дизайна НИУ ВШЭ и в архитектурной школе МАРШ: типографику, InDesign, Blender. Люблю системы, которые команда потом ведёт сама, — сетки, шаблоны, гайдлайны.</p>
          <dl className="facts">
            <dt>Инструменты</dt><dd>{cv.tools.join(', ')}</dd>
            <dt>Город</dt><dd>{person.city}, работаю удалённо</dd>
          </dl>
        </div>
      </div>
      <Table title="Опыт" rows={cv.experience} />
      <Table title="Конкурсы и награды" rows={cv.awards} />
      <Table title="Реализации и выставки" rows={cv.shows} />
      <Table title="Образование" rows={cv.education} />
    </>
  );
}
