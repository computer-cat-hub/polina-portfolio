import Art from '@/components/Art';
import { person, cv } from '@/content/site';

export const metadata = { title: 'Обо мне' };

function Table({ title, rows }) {
  return (
    <section>
      <div className="grid sec-head"><h2>{title}</h2></div>
      <ol className="rows">
        {rows.map(([a, b, c]) => (
          <li key={a + b} className="grid row"><span className="c12 mute">{a}</span><span className="c3">{b}</span><span className="c45 mute">{c}</span></li>
        ))}
      </ol>
    </section>
  );
}

export default function About() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display">Обо мне</h1>
      </section>
      <div className="grid about">
        <div className="about-ph">
          <Art type="letter" ratio={4 / 5} palette={['#111', '#ddd', '#f2f2f0']} seed="portrait" label={person.name} title="Место для портрета" />
        </div>
        <div className="about-txt">
          <p className="lead">Графический дизайнер и архитектор. Делаю айдентику, навигацию, презентации и издания для архитектуры и интерьеров.</p>
          <p>По образованию — дизайнер интерьера и графический дизайнер, поэтому одинаково уверенно работаю с планировкой и со шрифтом. Преподаю в НИУ ВШЭ и МАРШ: InDesign, визуализацию, подачу проекта.</p>
          <p>Люблю системы, которые команда может вести сама: сетки, шаблоны, гайдлайны.</p>
          <dl className="facts">
            <dt>Инструменты</dt><dd>{cv.tools.join(', ')}</dd>
            <dt>Город</dt><dd>{person.city}, работаю удалённо</dd>
          </dl>
        </div>
      </div>
      <Table title="Опыт" rows={cv.experience} />
      <Table title="Образование" rows={cv.education} />
      <Table title="Награды" rows={cv.awards} />
    </>
  );
}
