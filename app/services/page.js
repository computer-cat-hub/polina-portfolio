import { services, process } from '@/content/site';

export const metadata = { title: 'Услуги' };
const pad = (n) => String(n).padStart(2, '0');

export default function Services() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display">Услуги</h1>
        <p className="lead mute">Работаю с бюро, девелоперами, ресторанами и культурными институциями. Сроки и стоимость — ориентир, точнее после брифа.</p>
      </section>

      <div className="grid svc-grid">
        {services.map((s, i) => (
          <div className="svc" key={s.title}>
            <span className="mute">{pad(i + 1)}</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <dl className="facts small"><dt>Срок</dt><dd>{s.term}</dd><dt>Бюджет</dt><dd>{s.price}</dd></dl>
          </div>
        ))}
      </div>

      <section>
        <div className="grid sec-head"><h2>Как идёт работа</h2></div>
        <ol className="grid steps">
          {process.map(([t, d], i) => (
            <li key={t}><span className="mute">{pad(i + 1)}</span><strong>{t}</strong><span className="mute">{d}</span></li>
          ))}
        </ol>
      </section>
    </>
  );
}
