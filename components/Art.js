// Генеративные обложки-заглушки (SVG). Один и тот же seed — одна и та же картинка.
function rng(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}

const W = 1000;
const MONO = 'var(--font-mono), ui-monospace, monospace';

function Plan({ H, r, c }) {
  const m = 90, x0 = m, y0 = m, x1 = W - m, y1 = H - m;
  const vx = x0 + (x1 - x0) * (0.35 + r() * 0.25);
  const hy = y0 + (y1 - y0) * (0.4 + r() * 0.2);
  const vx2 = vx + (x1 - vx) * (0.45 + r() * 0.2);
  const door = (x, y, s, rot) => <path d={`M${x} ${y} l${s} 0 A${s} ${s} 0 0 0 ${x} ${y - s}`} transform={`rotate(${rot} ${x} ${y})`} fill="none" stroke={c[0]} strokeWidth="1.5" opacity=".6" />;
  return (
    <g fill="none" stroke={c[0]}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} strokeWidth="8" />
      <line x1={vx} y1={y0} x2={vx} y2={y1 - 70} strokeWidth="5" />
      <line x1={vx} y1={hy} x2={x1} y2={hy} strokeWidth="5" />
      <line x1={vx2} y1={hy} x2={vx2} y2={y1} strokeWidth="5" />
      {door(vx, y1 - 70, 60, 0)}
      {door(vx2 - 70, hy, 60, 90)}
      <rect x={x0 + 40} y={y1 - 40 - (y1 - y0) * 0.22} width={(vx - x0) * 0.55} height={(y1 - y0) * 0.22} fill={c[1]} stroke="none" />
      <circle cx={vx + (vx2 - vx) / 2} cy={y0 + (hy - y0) / 2} r={Math.min(vx2 - vx, hy - y0) * 0.22} fill={c[1]} stroke="none" />
      {[...Array(6)].map((_, i) => <line key={i} x1={vx2 + 20} y1={hy + 30 + i * 24} x2={x1 - 30} y2={hy + 30 + i * 24} strokeWidth="1" opacity=".5" />)}
      <text x={x0} y={y0 - 30} fontFamily={MONO} fontSize="22" fill={c[0]} stroke="none">ПЛАН 1:100</text>
      <text x={x1} y={y0 - 30} fontFamily={MONO} fontSize="22" fill={c[0]} stroke="none" textAnchor="end">{Math.round(60 + r() * 180)} м²</text>
    </g>
  );
}

function Arch({ H, r, c }) {
  const n = 3 + Math.floor(r() * 3), gap = 40, m = 80;
  const w = (W - m * 2 - gap * (n - 1)) / n, top = H * (0.25 + r() * 0.1), base = H - m;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const x = m + i * (w + gap);
        return <path key={i} d={`M${x} ${base} V${top + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${top + w / 2} V${base} Z`} fill={i === Math.floor(n / 2) ? c[0] : c[1]} />;
      })}
      <line x1={m} y1={base + 0.5} x2={W - m} y2={base + 0.5} stroke={c[0]} strokeWidth="2" />
    </g>
  );
}

function Letter({ H, c, label }) {
  const ch = (label || 'A').replace(/[«»"]/g, '').trim()[0].toUpperCase();
  return (
    <g>
      {[...Array(Math.ceil(H / 50))].map((_, i) => <line key={i} x1="0" y1={i * 50} x2={W} y2={i * 50} stroke={c[0]} strokeWidth=".6" opacity=".18" />)}
      {[...Array(13)].map((_, i) => <line key={`v${i}`} x1={(W / 12) * i} y1="0" x2={(W / 12) * i} y2={H} stroke={c[0]} strokeWidth=".6" opacity=".18" />)}
      <text x={W / 2} y={H * 0.5} dominantBaseline="central" textAnchor="middle" fontFamily={MONO} fontWeight="300" fontSize={Math.min(H * 0.85, W * 0.75)} fill={c[0]}>{ch}</text>
      <text x="40" y={H - 40} fontFamily={MONO} fontSize="20" fill={c[0]}>{(label || '').toUpperCase()}</text>
    </g>
  );
}

function Swatch({ H, c }) {
  const m = 80, g = 20, cw = (W - m * 2 - g * 2) / 3;
  return (
    <g fontFamily={MONO} fontSize="20">
      {c.map((col, i) => (
        <g key={i}>
          <rect x={m + i * (cw + g)} y={m} width={cw} height={H - m * 2 - 50} fill={col} stroke="rgba(0,0,0,.14)" strokeWidth="1.5" />
          <text x={m + i * (cw + g)} y={H - m + 5} fill="#111">{col.toUpperCase()}</text>
        </g>
      ))}
    </g>
  );
}

function Sign({ H, r, c }) {
  const s = Math.min(W, H) * 0.62, x = (W - s) / 2, y = (H - s) / 2;
  const num = ['B2', '04', 'Л3', '12', 'A1', '7'][Math.floor(r() * 6)];
  return (
    <g fontFamily={MONO}>
      <rect x={x} y={y} width={s} height={s} fill={c[0]} />
      <text x={x + 40} y={y + 40} dominantBaseline="hanging" fontSize={s * 0.36} fontWeight="300" fill={c[2]}>{num}</text>
      <path d={`M${x + 40} ${y + s - 70} h${s * 0.4} m-36 -36 l36 36 l-36 36`} fill="none" stroke={c[2]} strokeWidth="10" />
      <rect x={x + s - 130} y={y + s - 130} width="90" height="90" fill="none" stroke={c[1]} strokeWidth="8" />
    </g>
  );
}

function Book({ H, r, c }) {
  const pw = W * 0.38, ph = Math.min(H * 0.72, pw * 1.35), x = W / 2 - pw, y = (H - ph) / 2;
  const lines = (x0) => [...Array(Math.floor(ph / 26) - 4)].map((_, i) => <line key={i} x1={x0 + 40} y1={y + 60 + i * 26} x2={x0 + pw - 40 - (i % 5 === 4 ? pw * 0.4 : 0)} y2={y + 60 + i * 26} stroke="#111" strokeWidth="6" opacity=".14" />);
  return (
    <g>
      <rect x={x} y={y} width={pw * 2} height={ph} fill="#fff" stroke="#d6d6d6" />
      <line x1={W / 2} y1={y} x2={W / 2} y2={y + ph} stroke="#d6d6d6" />
      <rect x={x + 40} y={y + 40} width={pw - 80} height={ph * (0.45 + r() * 0.2)} fill={c[0]} />
      {lines(W / 2)}
      <text x={x + 40} y={y + ph - 30} fontFamily={MONO} fontSize="18" fill="#111">{Math.round(10 + r() * 280)}</text>
    </g>
  );
}

function Facade({ H, r, c }) {
  const cols = 6, rows = Math.max(4, Math.round(H / 140)), m = 100;
  const cw = (W - m * 2) / cols, rh = (H - m * 2) / rows;
  return (
    <g>
      <rect x={m - 20} y={m - 20} width={W - m * 2 + 40} height={H - m * 2 + 20} fill="none" stroke={c[0]} strokeWidth="3" />
      {[...Array(rows)].map((_, j) => [...Array(cols)].map((__, i) => (
        <rect key={`${i}-${j}`} x={m + i * cw + 14} y={m + j * rh + 14} width={cw - 28} height={rh - 28} fill={r() > 0.82 ? c[0] : 'none'} stroke={c[0]} strokeWidth="2" />
      )))}
    </g>
  );
}

const MAP = { plan: Plan, arch: Arch, letter: Letter, swatch: Swatch, sign: Sign, book: Book, facade: Facade };

export default function Art({ type = 'plan', ratio = 4 / 3, palette = ['#111', '#ddd', '#f3f3f1'], seed = 'x', label, title }) {
  const H = Math.round(W / ratio);
  const Comp = MAP[type] || Plan;
  const bg = type === 'sign' || type === 'book' ? '#f2f2f0' : palette[2];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title || label} className="art">
      <rect width={W} height={H} fill={bg} />
      <Comp H={H} r={rng(seed)} c={palette} label={label} />
    </svg>
  );
}
