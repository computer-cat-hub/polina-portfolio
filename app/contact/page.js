import CopyEmail from '@/components/CopyEmail';
import { person } from '@/content/site';

export const metadata = { title: 'Контакты', description: 'Почта и Telegram Полины Ишуковой. Москва, работаю удалённо.' };

export default function Contact() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display xl" data-reveal>Расскажите о&nbsp;проекте</h1>
        <p className="lead mute" data-reveal>Что нужно сделать, к какому сроку и в каком бюджете. Отвечу с вопросами и предварительной оценкой.</p>
      </section>
      <ol className="rows contact-rows">
        <li className="grid row" data-reveal><span className="c12 mute">Почта</span><span className="c345 big"><CopyEmail /></span></li>
        <li className="grid row" data-reveal><span className="c12 mute">Telegram</span><a className="c345 big" href={`https://t.me/${person.telegram}`} target="_blank" rel="noreferrer">@{person.telegram} ↗</a></li>
        <li className="grid row" data-reveal><span className="c12 mute">Канал бюро</span><a className="c345" href={`https://t.me/${person.channel}`} target="_blank" rel="noreferrer">t.me/{person.channel} ↗</a></li>
        <li className="grid row" data-reveal><span className="c12 mute">Портфолио ВШЭ</span><a className="c345" href={person.hse} target="_blank" rel="noreferrer">hsedesign.ru ↗</a></li>
        <li className="grid row" data-reveal><span className="c12 mute">Город</span><span className="c345">{person.city}, работаю удалённо, часовой пояс МСК</span></li>
      </ol>
    </>
  );
}
