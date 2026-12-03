import { person } from '@/content/site';

export const metadata = { title: 'Контакты' };

export default function Contact() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display">Контакты</h1>
        <p className="lead mute">Расскажите о проекте: что нужно сделать, к какому сроку и какой бюджет. Отвечу с вопросами и предварительной оценкой.</p>
      </section>
      <ol className="rows contact-rows">
        <li className="grid row"><span className="c12 mute">Почта</span><a className="c345 big" href={`mailto:${person.email}`}>{person.email}</a></li>
        <li className="grid row"><span className="c12 mute">Telegram</span><a className="c345 big" href={`https://t.me/${person.telegram}`}>@{person.telegram}</a></li>
        <li className="grid row"><span className="c12 mute">Город</span><span className="c345">{person.city}, работаю удалённо</span></li>
      </ol>
    </>
  );
}
