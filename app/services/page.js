import Link from 'next/link';
import { services, process } from '@/content/site';

export const metadata = { title: 'Услуги', description: 'Дизайн презентаций, вёрстка сайтов, брендинг и фирменный стиль для бюро, девелоперов и культурных институций.' };
const pad = (n) => String(n).padStart(2, '0');

export default function Services() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display xl" data-reveal>Услуги</h1>
        <p className="lead mute" data-reveal>Работаю с архитектурными бюро, девелоперами, ресторанами и культурными институциями. Сроки и стоимость — ориентир, точнее после брифа.</p>
      </section>

      <div className="grid svc-grid">
        {services.map((s, i) => (
          <div className="svc" key={s.title} data-reveal>
            <span className="mute">{pad(i + 1)}</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <dl className="facts small"><dt>Срок</dt><dd>{s.term}</dd><dt>Бюджет</dt><dd>{s.price}</dd></dl>
          </div>
        ))}
      </div>

      <section>
        <div className="grid sec-head" data-reveal><h2>Как идёт работа</h2></div>
        <ol className="grid steps">
          {process.map(([t, d], i) => (
            <li key={t} data-reveal><span className="mute">{pad(i + 1)}</span><strong>{t}</strong><span className="mute">{d}</span></li>
          ))}
        </ol>
      </section>

      <section className="grid svc-cta" data-reveal>
        <p className="display">Есть задача? Пришлите бриф или просто опишите проект в двух словах.</p>
        <Link href="/contact/" className="btn">Написать →</Link>
      </section>
    </>
  );
}
