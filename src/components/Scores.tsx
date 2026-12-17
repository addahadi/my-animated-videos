import React from 'react';
import { arabic, display, mono } from '../fonts';
import { theme } from '../theme';

const L = theme.light;
const A = theme.accent;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ------------------------------------------------------------------ ScoreBars */

export type ScoreRow = {
  label: string;
  /** shown value 0..1 (animate it from the scene) */
  value: number;
  /** 0..1 row entrance */
  p: number;
  icon?: React.ReactNode;
  /** replace the number by a "؟" */
  unknown?: boolean;
  tone?: 'ink' | 'red' | 'blue' | 'yellow';
};

/**
 * Labelled score bars (utility AI, ranking, votes). Arabic label on the right, bar in the middle (fills right to left),
 * Mono value and an action icon on the left. `winner` = index of the crowned row (or -1), `crown` 0..1 its pop.
 */
export const ScoreBars: React.FC<{ rows: ScoreRow[]; winner?: number; crown?: number; width?: number; rowH?: number; style?: React.CSSProperties }> = ({
  rows,
  winner = -1,
  crown = 0,
  width = 820,
  rowH = 112,
  style,
}) => {
  const labelW = 190;
  const iconW = 96;
  const valW = 110;
  const barW = width - labelW - iconW - valW - 3 * 18;
  return (
    <div style={{ position: 'absolute', width, ...style }}>
      {rows.map((r, i) => {
        const win = i === winner && crown > 0.01;
        const fillC = { ink: L.ink, red: A.red, blue: A.blue, yellow: A.yellow }[r.tone ?? 'ink'];
        return (
          <div
            key={i}
            dir="rtl"
            style={{
              position: 'relative',
              height: rowH,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              opacity: Math.min(1, r.p * 3),
              translate: `${(1 - Math.min(r.p, 1)) * -40}px 0px`,
              borderRadius: 22,
              background: win ? `rgba(238,206,97,${0.55 * clamp01(crown)})` : 'transparent',
              padding: '0 8px',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ width: labelW, fontFamily: arabic, fontWeight: 800, fontSize: 52, color: L.ink, paddingTop: 8, whiteSpace: 'nowrap' }}>{r.label}</div>
            <div style={{ position: 'relative', width: barW, height: 44, borderRadius: 14, background: L.surface, border: `3px solid ${L.ink}`, overflow: 'hidden', boxSizing: 'border-box' }}>
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: `${clamp01(r.value) * 100}%`, background: fillC }} />
            </div>
            <div dir="ltr" style={{ width: valW, textAlign: 'center', fontFamily: display, fontWeight: 900, fontSize: 50, color: L.ink }}>
              {r.unknown ? '؟' : r.value.toFixed(1)}
            </div>
            <div style={{ width: iconW, height: iconW - 10, borderRadius: 18, background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: theme.shadow.card }}>
              {r.icon}
            </div>
            {win && (
              <div style={{ position: 'absolute', right: -26, top: -18, fontSize: 52, scale: `${0.4 + 0.6 * Math.min(crown, 1.1)}`, rotate: '14deg' }}>🏆</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ FilmStrip */

/**
 * A horizontal film strip of small frames scrolling right to left by `scroll` (in frames), with sprocket holes.
 * `render(i)` draws the content of frame i. `highlight` = index (relative to the visible window) to lift, or -1.
 */
export const FilmStrip: React.FC<{
  scroll: number;
  frameW?: number;
  frameH?: number;
  visible?: number;
  p?: number;
  y: number;
  render: (i: number) => React.ReactNode;
  highlight?: number;
  lift?: number;
}> = ({ scroll, frameW = 190, frameH = 150, visible = 6, p = 1, y, render, highlight = -1, lift = 0 }) => {
  if (p <= 0.001) return null;
  const gap = 16;
  const step = frameW + gap;
  const h = frameH + 56;
  const base = Math.floor(scroll);
  const off = (scroll - base) * step;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y - h / 2, height: h, opacity: Math.min(1, p * 2), overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: L.ink }} />
      {[0, 1].map((row) => (
        <div key={row} style={{ position: 'absolute', left: -off % 40, right: 0, top: row ? h - 20 : 6, height: 14, display: 'flex', gap: 22 }}>
          {Array.from({ length: 40 }).map((_, k) => (
            <div key={k} style={{ width: 18, height: 14, borderRadius: 4, background: L.bgCenter, flexShrink: 0 }} />
          ))}
        </div>
      ))}
      {Array.from({ length: visible + 2 }).map((_, k) => {
        const i = base + k;
        const isHi = k === highlight;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: 28,
              left: 1080 - (k + 1) * step + off + gap / 2,
              width: frameW,
              height: frameH,
              borderRadius: 10,
              overflow: 'hidden',
              background: L.surface,
              outline: isHi ? `5px solid ${A.yellow}` : 'none',
              scale: isHi ? `${1 + 0.08 * lift}` : '1',
            }}
          >
            {render(i)}
            <div style={{ position: 'absolute', right: 6, bottom: 4, fontFamily: mono, fontWeight: 800, fontSize: 16, color: L.ink, opacity: 0.6 }}>{((i % 30) + 30) % 30 + 1}</div>
          </div>
        );
      })}
    </div>
  );
};
