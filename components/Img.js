// Картинка из public/img с учётом basePath (GitHub Pages).
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Img({ src, w, h, alt, eager = false }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${base}/img/${src}`} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
}
