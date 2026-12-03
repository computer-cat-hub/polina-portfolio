'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { person, nav } from '@/content/site';

export default function Header() {
  const path = usePathname() || '/';
  return (
    <header className="site-header">
      <div className="grid">
        <Link href="/" className="h-name">{person.name}</Link>
        <nav className="h-nav">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className={path.startsWith(href.replace(/\/$/, '')) ? 'on' : ''}>{label}</Link>
          ))}
        </nav>
        <a className="h-mail mute" href={`mailto:${person.email}`}>{person.email}</a>
      </div>
    </header>
  );
}
