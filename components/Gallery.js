'use client';
import { useCallback, useEffect, useState } from 'react';
import Img from './Img';

const pad = (n) => String(n).padStart(2, '0');

// Раскладка: широкие (≥1.9) и первая после обложки — во всю ширину, остальные парами.
// В паре ширина пропорциональна пропорции картинки, поэтому высоты совпадают.
function rows(items) {
  const out = [];
  let i = 0;
  while (i < items.length) {
    const a = items[i];
    const b = items[i + 1];
    if (a.ratio >= 1.9 || !b || b.ratio >= 1.9) { out.push([a]); i += 1; }
    else { out.push([a, b]); i += 2; }
  }
  return out;
}

export default function Gallery({ media, title, start = 0 }) {
  const [open, setOpen] = useState(-1);
  const total = media.length;
  const items = media.map((m, i) => ({ ...m, i })).slice(start);

  const go = useCallback((d) => setOpen((o) => (o + d + total) % total), [total]);
  useEffect(() => {
    if (open < 0) return undefined;
    const key = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', key);
    document.documentElement.classList.add('lock');
    return () => { document.removeEventListener('keydown', key); document.documentElement.classList.remove('lock'); };
  }, [open, go]);

  const cur = open >= 0 ? media[open] : null;

  return (
    <>
      <div className="gallery">
        {rows(items).map((r) => (
          <div className={`g-row ${r.length === 1 && r[0].ratio < 1.25 ? 'solo-narrow' : ''}`} key={r[0].i}>
            {r.map((m) => (
              <figure key={m.i} style={{ flexGrow: m.ratio, flexBasis: 0 }} data-reveal>
                <button type="button" className="g-btn" onClick={() => setOpen(m.i)} aria-label={`Открыть изображение ${m.i + 1} из ${total}`}>
                  <Img m={m} alt={m.caption || `${title}, изображение ${m.i + 1}`} sizes={r.length === 1 ? '100vw' : '50vw'} />
                </button>
                <figcaption className="mute"><span>{pad(m.i + 1)}</span>{m.caption ? <span>{m.caption}</span> : null}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>

      {cur ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(-1)}>
          <div className="lb-top" onClick={(e) => e.stopPropagation()}>
            <span>{title}</span>
            <span className="mute">{pad(open + 1)} / {pad(total)}{cur.caption ? ` — ${cur.caption}` : ''}</span>
            <button type="button" onClick={() => setOpen(-1)}>Закрыть ✕</button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cur.src} alt={cur.caption || title} className="lb-img" onClick={(e) => { e.stopPropagation(); go(1); }} />
          <button type="button" className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Предыдущее">←</button>
          <button type="button" className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Следующее">→</button>
        </div>
      ) : null}
    </>
  );
}
