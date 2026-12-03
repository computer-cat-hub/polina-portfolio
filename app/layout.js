import { IBM_Plex_Mono } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const mono = IBM_Plex_Mono({ subsets: ['latin', 'cyrillic'], weight: ['300', '400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  title: { default: 'Полина Ишукова — графический дизайн для интерьера и архитектуры', template: '%s — Полина Ишукова' },
  description: 'Графический дизайнер: айдентика в архитектуре, презентации, издания, интерьеры. Москва, удалённо.',
  openGraph: { locale: 'ru_RU', type: 'website' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={mono.variable}>
      <body>
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
