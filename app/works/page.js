import WorksView from '@/components/WorksView';

export const metadata = { title: 'Работы' };

export default function Works() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display">Работы</h1>
        <p className="lead mute">Интерьеры, графический дизайн и айдентика для архитектуры. 2022 — 2026.</p>
      </section>
      <WorksView />
    </>
  );
}
