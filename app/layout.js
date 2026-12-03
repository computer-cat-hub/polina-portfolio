import { Inter_Tight, IBM_Plex_Mono, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const sans = Inter_Tight({ subsets: ['latin', 'cyrillic'], weight: ['300', '400', '500'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin', 'cyrillic'], weight: '400', variable: '--font-mono', display: 'swap' });
const serif = Cormorant_Garamond({ subsets: ['latin', 'cyrillic'], weight: '400', style: 'italic', variable: '--font-serif', display: 'swap' });

export const metadata = {
  title: 'Полина Ишукова — графический дизайн для архитектуры и интерьеров',
  description: 'Полина Ишукова — графический дизайнер для архитектуры и интерьеров: дизайн презентаций, вёрстка сайтов, брендинг, фирменный стиль. Москва, удалённо.',
  openGraph: {
    title: 'Полина Ишукова — графический дизайн для архитектуры и интерьеров',
    description: 'Презентации концепций, издания, айдентика и сайты для бюро, девелоперов и культурных проектов.',
    locale: 'ru_RU',
    type: 'website',
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
