import React from 'react';
import { arabic, display, mono } from '../../fonts';
import { theme } from '../../theme';
import { world } from '../../theme-world';
import { Card } from '../Labels';

const L = theme.light;
const A = theme.accent;
const M = world.map;

/** Arabic (or mixed) line centred on x/y. Latin terms must be wrapped in <bdi>. */
export const ArLine: React.FC<{ x: number; y: number; size?: number; color?: string; p?: number; children: React.ReactNode }> = ({ x, y, size = 48, color = L.ink, p = 1, children }) => (
  <div dir="rtl" lang="ar" style={{ position: 'absolute', left: x, top: y, translate: '-50% -50%', opacity: Math.min(1, p * 3), scale: `${0.8 + 0.2 * p}`, fontFamily: arabic, fontWeight: 900, fontSize: size, lineHeight: 1.25, color, whiteSpace: 'nowrap', textAlign: 'center' }}>
    {children}
  </div>
);

export type ServerMood = 'awake' | 'closed' | 'wink' | 'alert';
/** Game server with a face. closed = says nothing, wink = plays a trick, alert = caught something. */
export const ServerFace: React.FC<{ x: number; y: number; size?: number; mood?: ServerMood; look?: number; p?: number; label?: string }> = ({ x, y, size = 250, mood = 'awake', look = 0, p = 1, label = 'SERVER' }) => {
  const mouth = { awake: 'M84 118 Q100 130 116 118', closed: 'M80 121 H120', wink: 'M80 114 Q102 136 122 112', alert: 'M90 116 h20 v12 h-20 Z' }[mood];
  const eye = mood === 'alert' ? 17 : 14;
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: Math.min(1, p * 3), scale: `${0.7 + 0.3 * p}` }}>
      <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: 'visible', display: 'block' }}>
        <rect x={20} y={18} width={172} height={172} rx={20} fill="rgba(11,15,21,0.18)" />
        <rect x={14} y={10} width={172} height={172} rx={20} fill={M.districts[0]} stroke={L.ink} strokeWidth={4} />
        <path d="M14 48 H186 M14 146 H186" stroke={L.ink} strokeWidth={3} />
        {[34, 52, 70].map((cx, i) => <circle key={cx} cx={cx} cy={29} r={6} fill={mood === 'alert' ? A.red : i === 0 ? A.green : L.surface} stroke={L.ink} strokeWidth={2.5} />)}
        <path d="M110 29 H168 M34 164 H166" stroke={L.ink} strokeWidth={5} strokeLinecap="round" strokeDasharray="12 9" />
        {[68, 132].map((cx, i) => mood === 'wink' && i === 1
          ? <path key={cx} d={`M${cx - 15} 86 Q${cx} 74 ${cx + 15} 86`} fill="none" stroke={L.ink} strokeWidth={5} strokeLinecap="round" />
          : <g key={cx}><circle cx={cx} cy={82} r={eye} fill="#fff" stroke={L.ink} strokeWidth={3.5} /><circle cx={cx + look * 6} cy={83} r={6.5} fill={L.ink} /></g>)}
        <path d={mouth} fill={mood === 'alert' ? L.ink : 'none'} stroke={L.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {mood === 'closed' && [88, 100, 112].map((cx) => <path key={cx} d={`M${cx} 114 v14`} stroke={L.ink} strokeWidth={4} strokeLinecap="round" />)}
      </svg>
      <div style={{ textAlign: 'center', marginTop: -6, fontFamily: mono, fontWeight: 800, fontSize: 24, letterSpacing: '0.12em', color: L.ink }}>{label}</div>
    </div>
  );
};

/** The position card that travels: X, Y, Z. `fake` = red dashed bait. `shown` 0..3 reveals the axes one by one. */
export const CoordCard: React.FC<{ x: number; y: number; w?: number; p?: number; fake?: boolean; shown?: number; glow?: number; values?: [string, string, string]; rotate?: number }> = ({ x, y, w = 330, p = 1, fake, shown = 3, glow = 0, values = ['412', '87', '15'], rotate = 0 }) => {
  const k = w / 330;
  return (
    <div dir="ltr" style={{ position: 'absolute', left: x, top: y, translate: '-50% -50%', width: w, height: 118 * k, boxSizing: 'border-box', borderRadius: 20 * k, border: `${4 * k}px ${fake ? 'dashed' : 'solid'} ${fake ? A.red : L.ink}`, background: fake ? '#F9DAD8' : L.surface, boxShadow: `0 0 0 ${glow * 14}px rgba(238,206,97,0.75), ${theme.shadow.card}`, display: 'flex', opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * p}`, rotate: `${rotate}deg` }}>
      {['X', 'Y', 'Z'].map((a, i) => (
        <div key={a} style={{ flex: 1, borderLeft: i ? `${3 * k}px solid ${fake ? 'rgba(230,88,86,0.4)' : 'rgba(11,15,21,0.18)'}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: shown > i ? 1 : 0.12 }}>
          <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 28 * k, lineHeight: 1.1, color: fake ? A.red : A.blue }}>{a}</span>
          <span style={{ fontFamily: display, fontWeight: 900, fontSize: 46 * k, lineHeight: 1.05, color: fake ? A.red : L.ink }}>{shown > i ? values[i] : '?'}</span>
        </div>
      ))}
    </div>
  );
};

/** A stick of memory with one free slot in the middle (children sit on top, in page coordinates). */
export const RamStick: React.FC<{ x: number; y: number; w?: number; p?: number; glow?: number; empty?: boolean }> = ({ x, y, w = 700, p = 1, glow = 0, empty }) => {
  const h = w * 0.33;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, p * 3), scale: `${0.85 + 0.15 * p}` }}>
      <svg width={w} height={h} viewBox="0 0 700 231" style={{ overflow: 'visible' }}>
        <path d="M10 12 H706 V214 H10 Z" fill="rgba(11,15,21,0.16)" />
        <path d="M2 2 H698 V88 a14 14 0 0 0 0 28 V200 H380 a14 14 0 0 1 -28 0 H2 V116 a14 14 0 0 0 0 -28 Z" fill={M.districts[1]} stroke={L.ink} strokeWidth={4} />
        {Array.from({ length: 26 }, (_, i) => (i === 13 ? null : <rect key={i} x={18 + i * 25.6} y={178} width={15} height={22} fill={A.yellow} stroke={L.ink} strokeWidth={2} />))}
        {[34, 586].map((cx) => <rect key={cx} x={cx} y={34} width={80} height={118} rx={8} fill={L.ink} />)}
        <rect x={150} y={22} width={400} height={142} rx={18} fill={glow > 0 ? `rgba(238,206,97,${0.25 + glow * 0.5})` : L.surface} stroke={L.ink} strokeWidth={3} strokeDasharray="10 9" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: h - 18, textAlign: 'center' }}>
        <span style={{ background: L.ink, color: '#fff', borderRadius: 12, padding: '6px 22px', fontFamily: display, fontWeight: 900, fontSize: 40 }}>RAM</span>
      </div>
      {empty && <div style={{ position: 'absolute', left: 0, right: 0, top: h * 0.2, textAlign: 'center', fontFamily: display, fontWeight: 900, fontSize: 84, lineHeight: 1.1, color: A.red }}>Ø</div>}
    </div>
  );
};

/** Standing player silhouette seen from the front. outline = wallhack drawing, ghost = decoy that is not there. */
export const Fighter: React.FC<{ x: number; y: number; h?: number; kind?: 'solid' | 'outline' | 'ghost'; color?: string; p?: number; phase?: number }> = ({ x, y, h = 250, kind = 'solid', color = '#8C9DEB', p = 1, phase = 0 }) => {
  const s = Math.sin(phase) * 9;
  const line = kind === 'solid' ? L.ink : A.red;
  const fill = kind === 'solid' ? color : kind === 'outline' ? 'rgba(230,88,86,0.22)' : 'rgba(255,255,255,0.55)';
  const dash = kind === 'ghost' ? '9 8' : undefined;
  return (
    <svg width={h * 0.6} height={h} viewBox="0 0 120 200" style={{ position: 'absolute', left: x - h * 0.3, top: y - h / 2, overflow: 'visible', opacity: Math.min(1, p) }}>
      <g fill={fill} stroke={line} strokeWidth={kind === 'solid' ? 4 : 5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dash}>
        <path d={`M44 118 L${36 - s} 192 H${54 - s} L60 138 L${66 + s} 192 H${84 + s} L76 118 Z`} />
        <path d="M34 62 Q60 48 86 62 L82 124 H38 Z" />
        <path d="M34 66 L22 104 L70 100 L68 88 L44 90 Z" />
        <circle cx={60} cy={30} r={22} />
      </g>
      <path d="M62 92 H122 M100 92 v12" stroke={line} strokeWidth={kind === 'solid' ? 9 : 5} strokeLinecap="round" strokeDasharray={dash} />
      {kind !== 'solid' && <path d="M50 30 h4 M66 30 h4" stroke={A.red} strokeWidth={6} strokeLinecap="round" />}
    </svg>
  );
};

/** Brick wall card. */
export const WallCard: React.FC<{ x: number; y: number; w: number; h: number; opacity?: number }> = ({ x, y, w, h, opacity = 1 }) => {
  const rows = Math.max(2, Math.round(h / 62));
  const rh = h / rows;
  return (
    <svg width={w} height={h} style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, overflow: 'visible', opacity }}>
      <rect x={6} y={8} width={w} height={h} rx={12} fill={M.blockShadow} />
      <rect width={w} height={h} rx={12} fill={M.districts[2]} stroke={L.ink} strokeWidth={4} />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r} stroke={M.detail} strokeWidth={3}>
          {r > 0 && <path d={`M4 ${r * rh} H${w - 4}`} />}
          {Array.from({ length: Math.floor(w / 110) }, (_, c) => { const cx = (c + (r % 2 ? 0.5 : 1)) * 110; return cx < w - 8 ? <path key={c} d={`M${cx} ${r * rh} v${rh}`} /> : null; })}
        </g>
      ))}
    </svg>
  );
};

/** Player's monitor. Children are placed inside the screen (0..w, 0..h). */
export const Monitor: React.FC<{ x: number; y: number; w?: number; h?: number; p?: number; border?: string; children?: React.ReactNode }> = ({ x, y, w = 700, h = 400, p = 1, border = L.ink, children }) => (
  <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, p * 3), scale: `${0.9 + 0.1 * p}` }}>
    <div style={{ position: 'absolute', left: w / 2 - 80, top: h - 4, width: 160, height: 34, background: L.ink, borderRadius: '0 0 18px 18px' }} />
    <Card style={{ inset: 0, overflow: 'hidden', border: `10px solid ${border}`, background: '#DCE7EE' }}>
      <div style={{ position: 'absolute', left: -10, top: -10, width: w, height: h }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: h * 0.26, background: M.districts[4] }} />
        {children}
      </div>
    </Card>
  </div>
);

export const Crosshair: React.FC<{ x: number; y: number; size?: number; color?: string; lock?: number }> = ({ x, y, size = 90, color = L.ink, lock = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible', scale: `${1.15 - lock * 0.15}` }}>
    <circle cx={50} cy={50} r={36} fill="none" stroke="#fff" strokeWidth={12} opacity={0.7} />
    <circle cx={50} cy={50} r={36} fill="none" stroke={color} strokeWidth={6} />
    <path d="M50 2V30M50 70V98M2 50H30M70 50H98" stroke={color} strokeWidth={7} strokeLinecap="round" />
    <circle cx={50} cy={50} r={5} fill={color} />
  </svg>
);
