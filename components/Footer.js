import Link from 'next/link';
import { person, nav } from '@/content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="grid">
        <span className="f-a">© {new Date().getFullYear()} {person.name}</span>
        <nav className="f-b">{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <span className="f-c mute">Демо-контент: проекты вымышленные</span>
      </div>
    </footer>
  );
}
