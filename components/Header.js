'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { person, nav } from '@/content/site';
import Clock from './Clock';

export default function Header() {
  const path = usePathname() || '/';
  return (
    <header className="site-header">
      <div className="grid">
        <Link href="/" className="h-name">{person.name}</Link>
        <span className="h-role mute">Графический дизайн<br />для интерьера и архитектуры</span>
        <nav className="h-nav" aria-label="Разделы">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className={path.startsWith(href.replace(/\/$/, '')) ? 'on' : ''}>{label}</Link>
          ))}
        </nav>
        <span className="h-time mute"><Clock /></span>
      </div>
    </header>
  );
}
