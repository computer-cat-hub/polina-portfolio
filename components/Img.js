'use client';
import { useEffect, useRef, useState } from 'react';

// Картинка проекта: srcset (900 / 2000 px), размеры против прыжков вёрстки, плавное появление.
export default function Img({ m, alt = '', sizes = '100vw', eager = false, fit, className = '' }) {
  const ref = useRef(null);
  const [ok, setOk] = useState(false);
  useEffect(() => { if (ref.current?.complete) setOk(true); }, []);
  if (!m) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={m.srcSmall}
      srcSet={`${m.srcSmall} 900w, ${m.src} 2000w`}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setOk(true)}
      className={`img ${ok ? 'is-in' : ''} ${fit ? 'fit' : ''} ${className}`}
    />
  );
}
