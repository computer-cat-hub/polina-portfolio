'use client';
import { useState } from 'react';
import { person } from '@/content/site';

// Почта: ссылка mailto + кнопка «копировать».
export default function CopyEmail({ className = '' }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* нет доступа к буферу */ }
  };
  return (
    <span className={`copy-email ${className}`}>
      <a href={`mailto:${person.email}`}>{person.email}</a>
      <button type="button" onClick={copy} className="copy-btn mute" aria-live="polite">{done ? 'скопировано' : 'копировать'}</button>
    </span>
  );
}
