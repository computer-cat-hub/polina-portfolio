import WorksView from '@/components/WorksView';
import { projects } from '@/content/projects';

export const metadata = { title: 'Работы', description: 'Все проекты: графический дизайн, интерьеры, архитектура, объекты и 3D. 2020 — 2026.' };

export default function Works() {
  return (
    <>
      <section className="grid page-head">
        <h1 className="display xl" data-reveal>Работы <sup className="mute">{projects.length}</sup></h1>
        <p className="lead mute" data-reveal>Книги, курсы и презентации, интерьеры, архитектурные концепции и арт-объекты. Часть проектов сделана в бюро OGO × WOW вместе с архитектором Дарием Назаровым.</p>
      </section>
      <WorksView />
    </>
  );
}
