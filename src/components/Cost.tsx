import React, { useMemo } from 'react';
import { random } from 'remotion';
import { arabic, display, mono } from '../fonts';
import { theme } from '../theme';
import { Mono } from './Labels';

/*
 * Components first built for gta6-cost, written generic so later videos can reuse them:
 * InvoiceCard, PeopleGrid, FormulaStrip, RangeScale, DeadlineBar, ComboReels, ModuleCard,
 * NetworkGraph (+ ringLayout, allPairs), Hairball, CityPiece, MocapRig (+ rigPose).
 * All of them are presentational: progress values come from the scene, nothing reads the clock.
 */

const L = theme.light;
const D = theme.dark;
const A = theme.accent;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const isArabic = (s: string) => /[؀-ۿ]/.test(s);

/* ------------------------------------------------------------------ InvoiceCard */

export type InvoiceRow = {
  label: string;
  value?: string;
  /** row entrance 0..1 (spring ok) */
  p?: number;
  /** 0 = unknown row («؟», dashed), 1 = filled */
  known?: number;
  /** beige highlight 0..1 */
  hl?: number;
  /** value pill tone */
  tone?: 'ink' | 'yellow' | 'blue' | 'green' | 'red';
  dim?: number;
};

const pillFill = { ink: L.ink, yellow: A.yellow, blue: A.blue, green: A.green, red: A.red } as const;

/**
 * A receipt card: mono title + Arabic heading, numbered rows (unknown rows show «؟» with a dashed outline
 * until `known` turns 1), optional footer. "Where does the money go" videos fill it one row per chapter.
 */
export const InvoiceCard: React.FC<{
  width: number;
  title: string;
  heading?: string;
  rows: InvoiceRow[];
  p?: number;
  rowH?: number;
  labelSize?: number;
  footer?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width, title, heading, rows, p = 1, rowH = 104, labelSize = 46, footer, style }) => (
  <div
    style={{
      position: 'absolute',
      width,
      background: L.surface,
      border: `3px solid ${L.ink}`,
      borderRadius: theme.radius.card,
      boxShadow: theme.shadow.lift,
      padding: '24px 28px 28px',
      boxSizing: 'border-box',
      opacity: Math.min(1, p * 2.5),
      translate: `0px ${(1 - Math.min(p, 1)) * 70}px`,
      scale: `${0.94 + 0.06 * p}`,
      ...style,
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Mono size={22} color={L.ink} weight={800}>
          {title}
        </Mono>
        <Mono size={16} color={L.mono}>
          NO. 0006 · ESTIMATE
        </Mono>
      </div>
      {heading && (
        <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 48, color: L.ink, lineHeight: 1, paddingTop: 6 }}>
          {heading}
        </div>
      )}
    </div>
    <div style={{ height: 0, borderTop: `3px dashed rgba(11,15,21,0.35)`, marginBottom: 16 }} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {rows.map((r, i) => {
        const rp = r.p ?? 1;
        const known = clamp01(r.known ?? 1);
        const hl = clamp01(r.hl ?? 0);
        const tone = r.tone ?? 'ink';
        if (rp <= 0.001) return <div key={i} style={{ height: rowH }} />;
        return (
          <div
            key={i}
            dir="rtl"
            style={{
              position: 'relative',
              height: rowH,
              borderRadius: 18,
              border: `${known > 0.5 ? 2.5 : 3}px ${known > 0.5 ? 'solid' : 'dashed'} ${hl > 0.01 ? A.gold : known > 0.5 ? 'rgba(11,15,21,0.75)' : 'rgba(11,15,21,0.4)'}`,
              background: hl > 0.01 ? `rgba(233,227,208,${0.4 + 0.6 * hl})` : known > 0.5 ? '#F6F6F2' : 'rgba(238,238,234,0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              padding: '0 22px',
              boxSizing: 'border-box',
              opacity: Math.min(1, rp * 2.5) * (1 - (r.dim ?? 0) * 0.55),
              translate: `${(1 - Math.min(rp, 1)) * -40}px 0px`,
              scale: `${0.92 + 0.08 * Math.min(rp, 1.04)}`,
            }}
          >
            <Mono size={20} color={L.mono} weight={800}>
              {String(i + 1).padStart(2, '0')}
            </Mono>
            <div style={{ position: 'relative', flex: 1, height: '100%' }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: arabic,
                  fontWeight: 900,
                  fontSize: 54,
                  color: L.faded,
                  opacity: 1 - known,
                }}
              >
                ؟
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: arabic,
                  fontWeight: 800,
                  fontSize: labelSize,
                  color: L.ink,
                  whiteSpace: 'nowrap',
                  paddingTop: 6,
                  opacity: known,
                  clipPath: `inset(0 0 0 ${(1 - known) * 100}%)`,
                }}
              >
                {r.label}
              </div>
            </div>
            <div
              dir="ltr"
              style={{
                padding: '8px 16px',
                borderRadius: 999,
                background: known > 0.5 && r.value ? pillFill[tone] : 'transparent',
                border: `2.5px ${known > 0.5 && r.value ? 'solid' : 'dashed'} ${known > 0.5 && r.value ? L.ink : 'rgba(11,15,21,0.35)'}`,
              }}
            >
              <Mono size={24} weight={800} color={known > 0.5 && r.value ? (tone === 'yellow' ? L.ink : '#FFFFFF') : L.faded}>
                {known > 0.5 && r.value ? r.value : '$ ???'}
              </Mono>
            </div>
          </div>
        );
      })}
    </div>
    {footer}
  </div>
);

/* ------------------------------------------------------------------ PeopleGrid */

/**
 * Head-count grid: `n` dots in `cols` columns, filled right-to-left row by row as `shown` goes 0..1.
 * Dots with index < lit * n use `color`, the rest are dimmed. `pulse` 0..1 adds a soft wave.
 */
export const PeopleGrid: React.FC<{
  n: number;
  cols: number;
  dot: number;
  gap: number;
  shown?: number;
  lit?: number;
  color?: string;
  dimColor?: string;
  stroke?: string;
  pulse?: number;
  phase?: number;
  style?: React.CSSProperties;
}> = ({ n, cols, dot, gap, shown = 1, lit = 1, color = A.blue, dimColor = L.faded, stroke = L.ink, pulse = 0, phase = 0, style }) => {
  const rows = Math.ceil(n / cols);
  const step = dot + gap;
  const w = cols * step - gap;
  const h = rows * step - gap;
  const visible = shown * (n + 12);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', overflow: 'visible', ...style }}>
      {Array.from({ length: n }).map((_, i) => {
        const row = Math.floor(i / cols);
        const col = cols - 1 - (i % cols);
        const s = clamp01((visible - i) / 12);
        if (s <= 0) return null;
        const on = i < lit * n;
        const wave = pulse > 0 ? 1 + 0.18 * pulse * Math.max(0, Math.sin(phase * 5 - (row + col) * 0.35)) : 1;
        return (
          <circle
            key={i}
            cx={col * step + dot / 2}
            cy={row * step + dot / 2}
            r={(dot / 2) * s * wave}
            fill={on ? color : dimColor}
            stroke={stroke}
            strokeWidth={on ? 1.6 : 1}
            opacity={on ? 1 : 0.55}
          />
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ FormulaStrip */

export type FormulaTerm = { value: React.ReactNode; label: string; p: number; hl?: number; tick?: number; color?: string };

/** One line of a calculation: term boxes (big value + mono unit) joined by an operator. LTR. */
export const FormulaStrip: React.FC<{
  terms: FormulaTerm[];
  op?: string;
  mode?: 'light' | 'dark';
  termW?: number;
  size?: number;
  style?: React.CSSProperties;
}> = ({ terms, op = '×', mode = 'dark', termW = 200, size = 64, style }) => {
  const dark = mode === 'dark';
  return (
    <div dir="ltr" style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: 14, ...style }}>
      {terms.map((tm, i) => {
        const q = tm.p;
        const hl = clamp01(tm.hl ?? 0);
        const tick = clamp01(tm.tick ?? 0);
        return (
          <React.Fragment key={i}>
            {i > 0 && (
              <div style={{ fontFamily: display, fontWeight: 900, fontSize: size * 0.8, color: dark ? D.mono : L.inkSoft, opacity: Math.min(1, q * 3) }}>{op}</div>
            )}
            <div
              style={{
                position: 'relative',
                width: termW,
                padding: '18px 0 14px',
                borderRadius: 20,
                background: dark ? D.panel : L.surface,
                border: `3px solid ${hl > 0.5 ? (dark ? D.delta : L.ink) : dark ? D.glow : L.ink}`,
                boxShadow: dark ? `0 0 ${18 + 22 * hl}px ${hl > 0.5 ? 'rgba(230,207,109,0.55)' : D.glow}` : theme.shadow.card,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                opacity: Math.min(1, q * 3),
                scale: `${(0.6 + 0.4 * q) * (1 + 0.06 * hl)}`,
              }}
            >
              <div style={{ fontFamily: display, fontWeight: 900, fontSize: size, lineHeight: 1, color: tm.color ?? (dark ? D.text : L.ink), whiteSpace: 'nowrap' }}>{tm.value}</div>
              <Mono size={20} color={dark ? D.mono : L.mono}>
                {tm.label}
              </Mono>
              {tick > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    right: -16,
                    top: -16,
                    width: 44,
                    height: 44,
                    borderRadius: 99,
                    background: dark ? D.marker : A.green,
                    border: `3px solid ${dark ? D.bg : L.ink}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    scale: `${tick}`,
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <path d="M4 12l5 5 11-11" fill="none" stroke={dark ? D.bg : '#FFFFFF'} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ RangeScale */

export type ScaleMark = {
  value: number;
  label: React.ReactNode;
  sub?: string;
  p: number;
  tone: 'ink' | 'red' | 'yellow' | 'mint' | 'blue';
  faded?: number;
  struck?: number;
  /** put the label above the bar (keep clear of a bracket) */
  above?: boolean;
};

/**
 * Horizontal money/number ruler (light or blueprint), LTR from min to max: labelled ticks,
 * marks (line + triangle + label under the bar) and an optional bracket over a range with a label above.
 */
export const RangeScale: React.FC<{
  width: number;
  min: number;
  max: number;
  ticks: { value: number; label: string }[];
  p: number;
  marks?: ScaleMark[];
  bracket?: { from: number; to: number; label: string; p: number };
  mode?: 'light' | 'dark';
  style?: React.CSSProperties;
}> = ({ width, min, max, ticks, p, marks = [], bracket, mode = 'light', style }) => {
  const dark = mode === 'dark';
  const x = (v: number) => ((v - min) / (max - min)) * width;
  const ink = dark ? D.text : L.ink;
  const soft = dark ? D.mono : L.mono;
  const toneColor = { ink, red: A.red, yellow: dark ? D.delta : A.yellow, mint: D.marker, blue: A.blue };
  const barH = 30;
  return (
    <div dir="ltr" style={{ position: 'absolute', width, height: 260, ...style }}>
      {/* bracket above the bar */}
      {bracket && bracket.p > 0.001 && (
        <div style={{ position: 'absolute', left: x(bracket.from), width: x(bracket.to) - x(bracket.from), top: 0, height: 110, opacity: Math.min(1, bracket.p * 3) }}>
          <div
            dir="rtl"
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              translate: '-50% 0px',
              padding: '8px 22px 2px',
              borderRadius: 999,
              background: A.yellow,
              border: `3px solid ${L.ink}`,
              fontFamily: arabic,
              fontWeight: 800,
              fontSize: 38,
              color: L.ink,
              whiteSpace: 'nowrap',
              scale: `${0.6 + 0.4 * bracket.p}`,
            }}
          >
            {bracket.label}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 70,
              height: 26,
              borderTop: `5px solid ${dark ? D.delta : L.ink}`,
              borderLeft: `5px solid ${dark ? D.delta : L.ink}`,
              borderRight: `5px solid ${dark ? D.delta : L.ink}`,
              borderRadius: '8px 8px 0 0',
              background: 'rgba(238,206,97,0.35)',
              scale: `${Math.min(bracket.p, 1.05)} 1`,
            }}
          />
        </div>
      )}
      {/* bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 100,
          width,
          height: barH,
          borderRadius: 10,
          border: `3px solid ${dark ? D.mono : L.ink}`,
          background: dark ? `linear-gradient(90deg, ${D.rulerFrom}55, ${D.rulerTo}88)` : L.surface,
          boxShadow: dark ? `0 0 22px rgba(92,131,165,0.6)` : theme.shadow.card,
          boxSizing: 'border-box',
          clipPath: `inset(-20px ${(1 - p) * 100}% -20px -20px)`,
        }}
      >
        {bracket && bracket.p > 0.001 && (
          <div style={{ position: 'absolute', left: x(bracket.from), width: (x(bracket.to) - x(bracket.from)) * Math.min(1, bracket.p), top: 0, bottom: 0, background: A.yellow, opacity: 0.85 }} />
        )}
      </div>
      {/* ticks */}
      {ticks.map((tk, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x(tk.value),
            top: 100 + barH,
            opacity: clamp01((p * ticks.length - i) * 1.5) * (marks.some((m) => !m.above && m.p > 0.3 && Math.abs(x(m.value) - x(tk.value)) < 60) ? 0 : 1),
          }}
        >
          <div style={{ position: 'absolute', left: -1.5, top: 0, width: 3, height: 14, background: soft }} />
          <div style={{ position: 'absolute', left: 0, top: 18, translate: '-50% 0px' }}>
            <Mono size={20} color={soft}>
              {tk.label}
            </Mono>
          </div>
        </div>
      ))}
      {/* marks */}
      {marks.map((m, i) => {
        if (m.p <= 0.001) return null;
        const c = toneColor[m.tone];
        const fade = 1 - 0.6 * (m.faded ?? 0);
        const struck = clamp01(m.struck ?? 0);
        const mx = x(m.value);
        const edge = mx > width - 90 ? '-85%' : mx < 90 ? '-15%' : '-50%';
        return (
          <div key={i} style={{ position: 'absolute', left: mx, top: 84, opacity: Math.min(1, m.p * 3) * fade }}>
            <div style={{ position: 'absolute', left: -3, top: m.above ? -14 : 0, width: 6, height: barH + 32, background: c, borderRadius: 3, boxShadow: m.tone === 'mint' ? `0 0 14px ${D.marker}` : 'none' }} />
            {!m.above && (
              <svg width="30" height="20" viewBox="0 0 30 20" style={{ position: 'absolute', left: -15, top: barH + 36 }}>
                <path d="M15 0 L30 20 L0 20 z" fill={c} />
              </svg>
            )}
            <div style={{ position: 'absolute', left: 0, top: m.above ? -86 : barH + 62, translate: `${edge} 0px`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, scale: `${0.7 + 0.3 * Math.min(m.p, 1.05)}` }}>
              <div style={{ position: 'relative', fontFamily: `${display}, ${arabic}`, fontWeight: 900, fontSize: 46, lineHeight: 1, color: c, whiteSpace: 'nowrap', textShadow: m.tone === 'mint' ? '0 0 16px rgba(129,225,200,0.7)' : undefined }}>
                {m.label}
                {struck > 0 && <div style={{ position: 'absolute', left: -6, top: '48%', height: 6, width: `calc(${struck * 100}% + 12px)`, background: A.red, borderRadius: 3 }} />}
              </div>
              {m.sub && (
                <Mono size={18} color={soft}>
                  {m.sub}
                </Mono>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ DeadlineBar */

/**
 * Project timeline bar: the bar runs from 0 to `done` (0..1 of the track). The part before `deadline`
 * is blue, the overrun past it red. A dashed deadline line with a flag and mono label.
 */
export const DeadlineBar: React.FC<{
  width: number;
  p: number;
  done: number;
  deadline: number;
  startLabel?: string;
  deadlineLabel?: string;
  style?: React.CSSProperties;
}> = ({ width, p, done, deadline, startLabel = 'START', deadlineLabel = 'DEADLINE', style }) => {
  const h = 70;
  const dx = deadline * width;
  const end = done * width;
  return (
    <div dir="ltr" style={{ position: 'absolute', width, height: h + 120, ...style }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 50,
          width,
          height: h,
          borderRadius: 16,
          border: `3px solid ${L.ink}`,
          background: 'rgba(238,238,234,0.7)',
          boxSizing: 'border-box',
          overflow: 'hidden',
          clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.min(end, dx), background: A.blue }} />
        {end > dx && (
          <div
            style={{
              position: 'absolute',
              left: dx,
              top: 0,
              bottom: 0,
              width: end - dx,
              background: `repeating-linear-gradient(135deg, ${A.red} 0px, ${A.red} 14px, #D84C4A 14px, #D84C4A 28px)`,
            }}
          />
        )}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 50 + h + 12, opacity: p }}>
        <Mono size={20} color={L.mono}>
          {startLabel}
        </Mono>
      </div>
      {/* deadline line */}
      <div style={{ position: 'absolute', left: dx - 2, top: 30, width: 4, height: h + 46, backgroundImage: `repeating-linear-gradient(180deg, ${L.ink} 0px, ${L.ink} 10px, transparent 10px, transparent 18px)`, opacity: p }} />
      <div style={{ position: 'absolute', left: dx, top: 0, translate: '-50% 0px', opacity: p, display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="26" height="26" viewBox="0 0 48 48" fill="none" stroke={L.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 44V5" />
          <path d="M10 7h26l-6 8 6 8H10" fill={L.ink} />
        </svg>
        <Mono size={20} color={L.ink} weight={800}>
          {deadlineLabel}
        </Mono>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ ComboReels */

export type Reel = { label: string; icon: (size: number, color?: string) => React.ReactNode; lock: number; spin: number };

/**
 * Slot-machine reels: every reel scrolls through all the reels' icons (offset from `spin`, in cells)
 * until its `lock` spring lands it on its own icon. Locked reels get an ink border and their mono label.
 */
export const ComboReels: React.FC<{ reels: Reel[]; cell?: number; gap?: number; p?: number; style?: React.CSSProperties }> = ({ reels, cell = 132, gap = 14, p = 1, style }) => {
  const n = reels.length;
  const ch = cell * 1.2;
  return (
    <div dir="ltr" style={{ position: 'absolute', display: 'flex', gap, opacity: Math.min(1, p * 3), scale: `${0.8 + 0.2 * p}`, ...style }}>
      {reels.map((r, i) => {
        const free = r.spin * 7 + i * 1.7;
        // land on the next strip slot that shows this reel's own icon
        const target = Math.ceil((free - i) / n) * n + i;
        const off = free + (target - free) * r.lock;
        const base = Math.floor(off);
        const locked = r.lock > 0.6;
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                position: 'relative',
                width: cell,
                height: ch,
                borderRadius: 20,
                background: L.surface,
                border: `${locked ? 4 : 3}px solid ${locked ? L.ink : 'rgba(11,15,21,0.5)'}`,
                boxShadow: locked ? theme.shadow.card : 'inset 0 10px 16px rgba(11,15,21,0.12), inset 0 -10px 16px rgba(11,15,21,0.12)',
                overflow: 'hidden',
                boxSizing: 'border-box',
              }}
            >
              {[-1, 0, 1, 2].map((k) => {
                const idx = (((base + k) % n) + n) % n;
                const y = (base + k - off) * ch;
                return (
                  <div key={k} style={{ position: 'absolute', left: 0, right: 0, top: y, height: ch, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: locked ? 1 : 0.75 }}>
                    {reels[idx].icon(cell * 0.56)}
                  </div>
                );
              })}
            </div>
            <div style={{ height: 30, opacity: clamp01((r.lock - 0.5) * 3) }}>
              <Mono size={20} color={L.ink} weight={800}>
                {r.label}
              </Mono>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ ModuleCard */

/**
 * A software module / system as a card (icon + mono label). `ok` 0..1 adds a green border and tick badge,
 * `broken` 0..1 turns it red with crack lines drawn across.
 */
export const ModuleCard: React.FC<{
  label: string;
  icon: React.ReactNode;
  width?: number;
  height?: number;
  p?: number;
  ok?: number;
  broken?: number;
  style?: React.CSSProperties;
}> = ({ label, icon, width = 280, height = 260, p = 1, ok = 0, broken = 0, style }) => {
  const b = clamp01(broken);
  const o = clamp01(ok);
  const border = b > 0.3 ? A.red : o > 0.3 ? A.green : L.ink;
  return (
    <div
      style={{
        position: 'absolute',
        width,
        height,
        borderRadius: theme.radius.card,
        background: b > 0.3 ? '#F6E3E1' : L.surface,
        border: `${o > 0.3 || b > 0.3 ? 4 : 3}px solid ${border}`,
        boxShadow: theme.shadow.card,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        opacity: Math.min(1, p * 3),
        scale: `${0.6 + 0.4 * p}`,
        ...style,
      }}
    >
      {icon}
      <Mono size={28} color={L.ink} weight={800}>
        {label}
      </Mono>
      {b > 0.01 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: 'absolute', left: -3, top: -3, overflow: 'visible' }}>
          <path
            d={`M${width * 0.62} -4 L${width * 0.52} ${height * 0.3} L${width * 0.66} ${height * 0.42} L${width * 0.46} ${height * 0.7} L${width * 0.56} ${height + 4}`}
            fill="none"
            stroke={A.red}
            strokeWidth={6}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={`${b} 1`}
          />
          <path d={`M${width * 0.66} ${height * 0.42} L${width * 0.86} ${height * 0.5}`} fill="none" stroke={A.red} strokeWidth={4} pathLength={1} strokeDasharray={`${clamp01(b * 2 - 1)} 1`} />
        </svg>
      )}
      {o > 0.01 && (
        <div
          style={{
            position: 'absolute',
            right: -20,
            top: -20,
            width: 58,
            height: 58,
            borderRadius: 99,
            background: A.green,
            border: `3px solid ${L.ink}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            scale: `${o}`,
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24">
            <path d="M4 12l5 5 11-11" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ NetworkGraph */

export type NetNode = { x: number; y: number; p: number; tone?: 'blue' | 'yellow' | 'red' | 'faded'; size?: number };
export type NetEdge = { a: number; b: number; p: number; color?: string; width?: number; opacity?: number };

/** points on a circle, first one at `rot` degrees (0 = top), clockwise */
export const ringLayout = (n: number, cx: number, cy: number, r: number, rot = 0) =>
  Array.from({ length: n }).map((_, i) => {
    const a = ((rot + (360 * i) / n - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });

/** every unordered pair (i < j), ordered so pairs that involve later nodes come later */
export const allPairs = (n: number) => {
  const out: [number, number][] = [];
  for (let j = 1; j < n; j++) for (let i = 0; i < j; i++) out.push([i, j]);
  return out;
};

const nodeFill = { blue: A.blue, yellow: A.yellow, red: A.red, faded: L.faded };

/** People as discs (person silhouette inside) joined by communication lines that draw from a to b. */
export const NetworkGraph: React.FC<{ nodes: NetNode[]; edges: NetEdge[]; w?: number; h?: number; nodeSize?: number; style?: React.CSSProperties }> = ({
  nodes,
  edges,
  w = 1080,
  h = 1920,
  nodeSize = 76,
  style,
}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style }}>
    {edges.map((e, i) => {
      const q = clamp01(e.p);
      if (q <= 0.001) return null;
      const A0 = nodes[e.a];
      const B0 = nodes[e.b];
      if (!A0 || !B0) return null;
      return (
        <line
          key={i}
          x1={A0.x}
          y1={A0.y}
          x2={A0.x + (B0.x - A0.x) * q}
          y2={A0.y + (B0.y - A0.y) * q}
          stroke={e.color ?? L.ink}
          strokeWidth={e.width ?? 4}
          strokeLinecap="round"
          opacity={e.opacity ?? 0.8}
        />
      );
    })}
    {nodes.map((nd, i) => {
      if (nd.p <= 0.001) return null;
      const s = (nd.size ?? nodeSize) / 2;
      const k = (0.5 + 0.5 * nd.p) * s;
      const fill = nodeFill[nd.tone ?? 'blue'];
      const glyph = nd.tone === 'yellow' ? L.ink : '#FFFFFF';
      return (
        <g key={i} transform={`translate(${nd.x} ${nd.y})`} opacity={Math.min(1, nd.p * 3)}>
          <circle r={k} fill={fill} stroke={L.ink} strokeWidth={3} />
          <circle cx={0} cy={-k * 0.22} r={k * 0.24} fill={glyph} />
          <path d={`M${-k * 0.45} ${k * 0.5} a${k * 0.45} ${k * 0.42} 0 0 1 ${k * 0.9} 0 z`} fill={glyph} />
        </g>
      );
    })}
  </svg>
);

/**
 * Dense "hairball" network texture: `n` seeded nodes in a disc, each joined to `degree` random others.
 * A picture of scale (not a literal drawing). Drawn as one SVG path, memoised.
 */
export const Hairball: React.FC<{ n?: number; degree?: number; r: number; cx: number; cy: number; seed?: string; color?: string; p?: number; opacity?: number }> = ({
  n = 420,
  degree = 7,
  r,
  cx,
  cy,
  seed = 'hairball',
  color = A.red,
  p = 1,
  opacity = 0.22,
}) => {
  const { pts, d } = useMemo(() => {
    const pts = Array.from({ length: n }).map((_, i) => {
      const rr = Math.sqrt(random(`${seed}-r-${i}`)) * r;
      const a = random(`${seed}-a-${i}`) * Math.PI * 2;
      return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)] as const;
    });
    let path = '';
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < degree; k++) {
        const j = Math.floor(random(`${seed}-e-${i}-${k}`) * n);
        if (j === i) continue;
        path += `M${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}L${pts[j][0].toFixed(1)} ${pts[j][1].toFixed(1)}`;
      }
    }
    return { pts, d: path };
  }, [n, degree, r, cx, cy, seed]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: clamp01(p) }}>
      <path d={d} stroke={color} strokeWidth={1.1} opacity={opacity} fill="none" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.2} fill={color} opacity={0.75} />
      ))}
    </svg>
  );
};

/* ------------------------------------------------------------------ CityPiece */

/** Drawn city object in a card: a building, a shop or a street (generic, no brands), with an optional chip. */
export const CityPiece: React.FC<{ kind: 'building' | 'shop' | 'street'; width?: number; height?: number; p?: number; chip?: React.ReactNode; style?: React.CSSProperties }> = ({
  kind,
  width = 220,
  height = 250,
  p = 1,
  chip,
  style,
}) => {
  const W = 200;
  const H = 170;
  return (
    <div
      style={{
        position: 'absolute',
        width,
        height,
        borderRadius: theme.radius.card,
        background: L.surface,
        border: `3px solid ${L.ink}`,
        boxShadow: theme.shadow.card,
        boxSizing: 'border-box',
        opacity: Math.min(1, p * 3),
        scale: `${0.5 + 0.5 * p}`,
        translate: `0px ${(1 - Math.min(p, 1)) * 40}px`,
        ...style,
      }}
    >
      <svg width={width - 6} height={height - 70} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 10 }}>
        <g stroke={L.ink} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
          {kind === 'building' && (
            <>
              <rect x={62} y={18} width={76} height={146} fill={A.beige} />
              <rect x={138} y={70} width={38} height={94} fill="#DADDE3" />
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x={72 + (i % 3) * 20} y={30 + Math.floor(i / 3) * 30} width={12} height={16} fill={i % 4 === 1 ? A.yellow : L.surface} strokeWidth={2.5} />
              ))}
              <path d="M24 164h160" />
            </>
          )}
          {kind === 'shop' && (
            <>
              <rect x={38} y={62} width={124} height={102} fill={L.surface} />
              <path d="M30 62l12-30h116l12 30z" fill={A.beige} />
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M${42 + i * 23.2} 32l-3 30`} strokeWidth={2.5} />
              ))}
              <rect x={56} y={92} width={44} height={36} fill="#DADDE3" strokeWidth={2.5} />
              <rect x={114} y={96} width={32} height={68} fill={A.beige} strokeWidth={2.5} />
              <path d="M20 164h160" />
            </>
          )}
          {kind === 'street' && (
            <>
              <path d="M8 110h184M8 160h184" />
              <rect x={8} y={110} width={184} height={50} fill="#C9CCD2" stroke="none" />
              <path d="M8 110h184M8 160h184" />
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M${18 + i * 40} 135h22`} stroke="#FFFFFF" strokeWidth={5} />
              ))}
              <path d="M40 110V48M40 48h18" />
              <circle cx={62} cy={50} r={7} fill={A.beige} strokeWidth={2.5} />
              <path d="M150 110V70" />
              <circle cx={150} cy={58} r={20} fill="#B8D3BC" />
            </>
          )}
        </g>
      </svg>
      {chip && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 14, display: 'flex', justifyContent: 'center' }}>{chip}</div>}
    </div>
  );
};

/* ------------------------------------------------------------------ MocapRig */

type Pt = [number, number];
export type RigPose = {
  head: Pt;
  neck: Pt;
  hip: Pt;
  sh: [Pt, Pt];
  el: [Pt, Pt];
  ha: [Pt, Pt];
  hp: [Pt, Pt];
  kn: [Pt, Pt];
  ft: [Pt, Pt];
};

/** Walk-cycle pose in a 200 x 400 box (feet at y 390). `walk` is the cycle phase in radians. */
export const rigPose = (walk: number): RigPose => {
  // front view, marching in place: knees and feet lift alternately, arms swing up/down in opposition
  const s = Math.sin(walk);
  const lL = Math.max(0, s);
  const lR = Math.max(0, -s);
  const y = -Math.abs(s) * 5;
  return {
    head: [100, 42 + y],
    neck: [100, 86 + y],
    hip: [100, 206 + y],
    sh: [
      [74, 98 + y],
      [126, 98 + y],
    ],
    el: [
      [64, 156 + y - 10 * lR],
      [136, 156 + y - 10 * lL],
    ],
    ha: [
      [60 + 8 * lR, 212 + y - 30 * lR],
      [140 - 8 * lL, 212 + y - 30 * lL],
    ],
    hp: [
      [84, 210 + y],
      [116, 210 + y],
    ],
    kn: [
      [82 - 6 * lL, 300 + y - 34 * lL],
      [118 + 6 * lR, 300 + y - 34 * lR],
    ],
    ft: [
      [82, 388 - 40 * lL],
      [118, 388 - 40 * lR],
    ],
  };
};

/** the 13 marker points of a pose (head, shoulders, elbows, hands, hips, knees, feet) */
export const rigMarkers = (q: RigPose): Pt[] => [q.head, ...q.sh, ...q.el, ...q.ha, ...q.hp, ...q.kn, ...q.ft];

/**
 * Motion-capture figure. `actor`: ink stick figure wearing 13 white markers. `avatar`: the game character,
 * a solid rounded body driven by the same pose. `size` is the rendered height (box is 200 x 400).
 */
export const MocapRig: React.FC<{ walk: number; variant: 'actor' | 'avatar'; size?: number; p?: number; markerP?: number; style?: React.CSSProperties }> = ({
  walk,
  variant,
  size = 360,
  p = 1,
  markerP = 1,
  style,
}) => {
  const q = rigPose(walk);
  const k = size / 400;
  const line = (a: Pt, b: Pt, w: number, c: string) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const actor = variant === 'actor';
  const limb = actor ? 7 : 26;
  const col = actor ? L.ink : '#8A93A6';
  const limbs = (
    <>
      {[0, 1].map((i) => (
        <React.Fragment key={i}>
          {line(q.sh[i], q.el[i], limb, col)}
          {line(q.el[i], q.ha[i], limb, col)}
          {line(q.hp[i], q.kn[i], limb + (actor ? 0 : 4), col)}
          {line(q.kn[i], q.ft[i], limb + (actor ? 0 : 4), col)}
        </React.Fragment>
      ))}
    </>
  );
  return (
    <svg width={200 * k} height={400 * k} viewBox="0 0 200 400" style={{ position: 'absolute', overflow: 'visible', opacity: Math.min(1, p * 3), ...style }}>
      {!actor && (
        <g>
          {[0, 1].map((i) => (
            <React.Fragment key={i}>
              {line(q.sh[i], q.el[i], limb + 6, L.ink)}
              {line(q.el[i], q.ha[i], limb + 6, L.ink)}
              {line(q.hp[i], q.kn[i], limb + 10, L.ink)}
              {line(q.kn[i], q.ft[i], limb + 10, L.ink)}
            </React.Fragment>
          ))}
          <rect x={66} y={q.neck[1] + 2} width={68} height={q.hip[1] - q.neck[1] + 10} rx={22} fill={L.ink} />
        </g>
      )}
      {limbs}
      {actor ? (
        <>
          {line(q.neck, q.hip, 7, L.ink)}
          {line(q.sh[0], q.sh[1], 7, L.ink)}
          {line(q.hp[0], q.hp[1], 7, L.ink)}
          <circle cx={q.head[0]} cy={q.head[1]} r={26} fill={L.surface} stroke={L.ink} strokeWidth={6} />
        </>
      ) : (
        <>
          <rect x={69} y={q.neck[1] + 5} width={62} height={q.hip[1] - q.neck[1] + 4} rx={19} fill={col} />
          <circle cx={q.head[0]} cy={q.head[1]} r={30} fill={col} stroke={L.ink} strokeWidth={4} />
        </>
      )}
      {actor &&
        rigMarkers(q).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={9 * clamp01(markerP * 13 - i)} fill="#FFFFFF" stroke={L.ink} strokeWidth={3} />
        ))}
    </svg>
  );
};

/* ------------------------------------------------------------------ small helpers */

/** Arabic/mixed label sized for a chip (no letter-spacing) */
export const ChipText: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 34, color = L.ink }) => (
  <span dir={typeof children === 'string' && !isArabic(children) ? 'ltr' : 'rtl'} style={{ fontFamily: arabic, fontWeight: 800, fontSize: size, color, lineHeight: 1, whiteSpace: 'nowrap' }}>
    {children}
  </span>
);

export { mono as monoFamily };
