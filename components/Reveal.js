'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Плавное появление блоков с атрибутом data-reveal при прокрутке.
// Класс .motion ставит скрипт в <head> (layout.js), если анимации не отключены; без него всё видно сразу.
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    const scan = () => document.querySelectorAll('[data-reveal]:not(.in):not([data-seen])').forEach((el) => { el.setAttribute('data-seen', ''); io.observe(el); });
    scan();
    // карточки, появившиеся после фильтра или смены вида
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); document.querySelectorAll('[data-seen]:not(.in)').forEach((el) => el.removeAttribute('data-seen')); };
  }, [path]);
  return null;
}
