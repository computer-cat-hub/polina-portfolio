import { IBM_Plex_Mono } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import './globals.css';

const mono = IBM_Plex_Mono({ subsets: ['latin', 'cyrillic'], weight: ['300', '400', '500'], variable: '--font-mono', display: 'swap' });
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const site = 'https://computer-cat-hub.github.io';

export const metadata = {
  metadataBase: new URL(site),
  title: { default: 'Полина Ишукова — графический дизайн для интерьера и архитектуры', template: '%s — Полина Ишукова' },
  description: 'Графический дизайнер и архитектор: презентации, книги, сайты и фирменные стили для интерьеров и архитектуры. Павильон «Экран» для Signal 2023, Dr. Head, курсы в НИУ ВШЭ и МАРШ.',
  openGraph: { locale: 'ru_RU', type: 'website', siteName: 'Полина Ишукова', images: [{ url: `${base}/og.jpg`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

// Ставит .motion до первой отрисовки, чтобы блоки не мигали; при «уменьшить движение» анимаций нет.
const motion = "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motion }} />
      </head>
      <body id="top">
        <a href="#main" className="skip">К содержанию</a>
        <Header />
        <main className="site-main" id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
