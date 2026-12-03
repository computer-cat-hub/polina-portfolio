import Link from 'next/link';

export const metadata = { title: 'Страница не найдена' };

export default function NotFound() {
  return (
    <section className="grid page-head nf">
      <h1 className="display xl">404</h1>
      <p className="lead mute">Такой страницы нет. Возможно, проект переехал.</p>
      <p className="nf-links"><Link href="/">На главную</Link> · <Link href="/works/">Все работы</Link></p>
    </section>
  );
}
