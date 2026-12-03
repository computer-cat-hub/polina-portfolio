// Статический экспорт для GitHub Pages.
// На Pages сайт живёт по адресу /polina-portfolio/, локально (next dev) — в корне.
const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/polina-portfolio' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
