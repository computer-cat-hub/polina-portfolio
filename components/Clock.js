'use client';
import { useEffect, useState } from 'react';
import { person } from '@/content/site';

// Время в Москве: «Москва 14:05». До гидратации — пусто, чтобы не было рассинхрона.
export default function Clock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit', timeZone: person.tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="clock" suppressHydrationWarning>{person.city}{t ? ` ${t}` : ''}</span>;
}
