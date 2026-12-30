import React from 'react';
import { arabic, display, mono } from '../fonts';
import { theme } from '../theme';

const L = theme.light;
const A = theme.accent;

export type Mood = 'happy' | 'calm' | 'shock' | 'sad';

/** Drawn face with a name label. `look` -1..1 moves the eyes, `mood` changes mouth and brows. No real person. */
export const Person: React.FC<{
  x: number;
  y: number;
  size?: number;
  color: string;
  name?: string;
  mood?: Mood;
  look?: number;
  p?: number;
  hair?: 'short' | 'curly';
  dark?: boolean;
}> = ({ x, y, size = 170, color, name, mood = 'calm', look = 0, p = 1, hair = 'short', dark }) => {
  const mouth = {
    happy: 'M36 65 Q50 80 64 65',
    calm: 'M40 68 H60',
    shock: 'M44 68 a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0',
    sad: 'M38 73 Q50 61 62 73',
  }[mood];
  const eye = mood === 'shock' ? 7.5 : 5;
  const brow = mood === 'shock' ? -6 : 0;
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * p}` }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible', display: 'block' }}>
        <circle cx={53} cy={54} r={43} fill="rgba(11,15,21,0.18)" />
        <circle cx={50} cy={50} r={43} fill={color} stroke={L.ink} strokeWidth={3} />
        {hair === 'short' ? (
          <path d="M10 40 C12 10 40 2 56 6 C80 8 90 24 90 40 C78 28 62 27 50 27 C36 27 22 30 10 40Z" fill={L.ink} />
        ) : (
          <g fill={L.ink}>
            {[[14, 32], [24, 18], [39, 10], [55, 8], [71, 14], [84, 26], [30, 24], [50, 19], [68, 23]].map(([cx, cy]) => (
              <circle key={`${cx}`} cx={cx} cy={cy} r={11} />
            ))}
          </g>
        )}
        {[33, 67].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={50} r={eye + 4} fill="#fff" stroke={L.ink} strokeWidth={2} />
            <circle cx={cx + look * 4} cy={50.5} r={4.2} fill={L.ink} />
            <path d={`M${cx - 9} ${37 + brow} h18`} stroke={L.ink} strokeWidth={3.4} strokeLinecap="round" />
          </g>
        ))}
        <path d={mouth} fill={mood === 'shock' ? L.ink : 'none'} stroke={L.ink} strokeWidth={3.6} strokeLinecap="round" />
      </svg>
      {name && (
        <div dir="rtl" style={{ textAlign: 'center', marginTop: 6, fontFamily: arabic, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: dark ? theme.dark.text : L.ink, whiteSpace: 'nowrap' }}>
          {name}
        </div>
      )}
    </div>
  );
};

/** Match ticket, centred on x/y. `tone` red = sold twice, green = safely owned. Invented, no real issuer. */
export const MatchTicket: React.FC<{ x: number; y: number; width?: number; tone?: 'paper' | 'red' | 'green'; rotate?: number; opacity?: number; owner?: string; seat?: string; scale?: number }> = ({
  x,
  y,
  width = 460,
  tone = 'paper',
  rotate = 0,
  opacity = 1,
  owner,
  seat = 'A-17',
  scale = 1,
}) => {
  const h = width * 0.46;
  const k = width / 460;
  const fill = tone === 'red' ? '#F6C3C1' : tone === 'green' ? '#C4E6D3' : L.surface;
  const bar = tone === 'red' ? A.red : tone === 'green' ? A.green : L.ink;
  return (
    <div style={{ position: 'absolute', left: x - width / 2, top: y - h / 2, width, height: h, rotate: `${rotate}deg`, opacity, scale: `${scale}` }}>
      <svg width={width} height={h} viewBox="0 0 460 211.6" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {['rgba(11,15,21,0.2)', fill].map((f, i) => (
          <path
            key={i}
            transform={i ? undefined : 'translate(7 10)'}
            d="M18 2 H442 a16 16 0 0 1 16 16 V84 a22 22 0 0 0 0 44 V194 a16 16 0 0 1 -16 16 H18 a16 16 0 0 1 -16 -16 V128 a22 22 0 0 0 0 -44 V18 a16 16 0 0 1 16 -16Z"
            fill={f}
            stroke={i ? L.ink : 'none'}
            strokeWidth={4}
          />
        ))}
        <path d="M338 16 V196" stroke={L.ink} strokeWidth={3} strokeDasharray="8 9" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={366} y={34 + i * 18.5} width={62} height={[8, 4, 11, 5, 9, 4, 7, 10][i]} fill={bar} />
        ))}
      </svg>
      <div dir="rtl" style={{ position: 'absolute', left: 30 * k, top: 26 * k, width: 290 * k, height: 160 * k, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: arabic, fontWeight: 900, fontSize: 50 * k, lineHeight: 1.15, color: L.ink, whiteSpace: 'nowrap' }}>{owner ?? 'ماتش الجزائر'}</div>
        <div dir="ltr" style={{ fontFamily: mono, fontWeight: 800, fontSize: 22 * k, letterSpacing: '0.1em', color: L.mono }}>SEAT</div>
        <div dir="ltr" style={{ fontFamily: display, fontWeight: 900, fontSize: 56 * k, lineHeight: 1, color: tone === 'red' ? A.red : L.ink }}>{seat}</div>
      </div>
    </div>
  );
};

/** Database drum with a big stock counter. */
export const StockDb: React.FC<{ x: number; y: number; value: number | string; p?: number; tone?: string; pulse?: number; label?: string }> = ({ x, y, value, p = 1, tone = theme.dark.marker, pulse = 0, label = 'باقي' }) => (
  <div style={{ position: 'absolute', left: x - 190, top: y - 190, width: 380, height: 380, opacity: Math.min(1, p * 3), scale: `${0.8 + 0.2 * p + pulse * 0.05}` }}>
    <svg width={380} height={380} viewBox="0 0 380 380" style={{ position: 'absolute', overflow: 'visible', filter: `drop-shadow(0 0 ${14 + pulse * 26}px ${tone})` }}>
      <path d="M20 60 V320 C20 392 360 392 360 320 V60" fill={theme.dark.panel} stroke={tone} strokeWidth={5} />
      <ellipse cx={190} cy={60} rx={170} ry={48} fill="#3E5A80" stroke={tone} strokeWidth={5} />
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 116, textAlign: 'center' }}>
      <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 42, lineHeight: 1, color: theme.dark.mono }}>{label}</div>
      <div style={{ fontFamily: display, fontWeight: 900, fontSize: 190, lineHeight: 1, color: tone }}>{value}</div>
    </div>
  </div>
);
