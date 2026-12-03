import Art from './Art';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Картинка проекта: настоящий файл (img) или генеративная заглушка (art).
export default function Media({ m, p, i = 0 }) {
  if (m.img) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`${base}/img/${m.img}`} alt={m.alt || p.title} loading="lazy" style={{ aspectRatio: m.ratio }} />;
  }
  return <Art type={m.art} ratio={m.ratio} palette={p.palette} seed={`${p.slug}-${i}`} label={p.title} title={`${p.title}, изображение ${i + 1}`} />;
}
