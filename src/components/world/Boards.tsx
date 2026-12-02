import React from 'react';
import { arabic, display } from '../../fonts';
import { theme } from '../../theme';
import { Mono } from '../Labels';

const L = theme.light;
const A = theme.accent;

export type EvidenceItem = { icon: React.ReactNode; label: string; x: number; y: number; p: number; rotate?: number; string?: number };

/**
 * "What they know about you" (style-world section 5): a Report card (folder tab + mono file label) with the
 * subject in the centre and item cards pinned around it, each linked to the centre by a red string that draws
 * (`string` 0..1). Item positions are relative to the board. `grow` 0..1 = the file gets bigger.
 */
export const EvidenceBoard: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  label: string;
  p: number;
  subject: React.ReactNode;
  items: EvidenceItem[];
  grow?: number;
  count?: string;
}> = ({ x, y, width, height, title, label, p, subject, items, grow = 0, count }) => {
  const cx = width / 2;
  const cy = height / 2 + 20;
  const q = Math.min(1, p);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width, height, opacity: Math.min(1, p * 2.5), translate: `0px ${(1 - q) * 60}px`, scale: `${(0.92 + 0.08 * Math.min(p, 1.03)) * (1 + 0.05 * grow)}` }}>
      <div dir="rtl" style={{ position: 'absolute', right: 40, top: -58, height: 64, padding: '6px 34px 0', borderRadius: '18px 18px 0 0', background: L.ink, color: '#F4F4F0', fontFamily: arabic, fontWeight: 800, fontSize: 38, display: 'flex', alignItems: 'center' }}>
        {title}
      </div>
      <div style={{ position: 'absolute', inset: 0, borderRadius: theme.radius.card, background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.lift }}>
        <div style={{ position: 'absolute', inset: 18, borderRadius: 16, border: '2.5px dashed rgba(11,15,21,0.25)' }} />
        <div style={{ position: 'absolute', left: 36, top: 32, display: 'flex', gap: 16, alignItems: 'center' }}>
          <Mono size={20} color={L.mono}>
            {label}
          </Mono>
          {count && (
            <Mono size={20} color={A.red}>
              {count}
            </Mono>
          )}
        </div>
      </div>
      <svg width={width} height={height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        {items.map((it, i) => {
          const s = Math.max(0, Math.min(1, it.string ?? 0));
          if (s <= 0.001 || it.p <= 0.001) return null;
          const y0 = it.y - 62;
          return <line key={i} x1={it.x} y1={y0} x2={it.x + (cx - it.x) * s} y2={y0 + (cy - y0) * s} stroke={A.red} strokeWidth={5} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: 'absolute', left: cx - 90, top: cy - 90, width: 180, height: 180, borderRadius: '50%', background: A.yellow, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {subject}
      </div>
      {items.map((it, i) => {
        const ip = it.p;
        if (ip <= 0.001) return null;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: it.x - 95,
              top: it.y - 75,
              width: 190,
              height: 150,
              borderRadius: 18,
              background: '#F6F6F2',
              border: `3px solid ${L.ink}`,
              boxShadow: theme.shadow.card,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              opacity: Math.min(1, ip * 3),
              scale: `${0.5 + 0.5 * Math.min(ip, 1.08)}`,
              rotate: `${it.rotate ?? 0}deg`,
            }}
          >
            <div style={{ position: 'absolute', top: -15, left: 80, width: 26, height: 26, borderRadius: '50%', background: A.red, border: `3px solid ${L.ink}` }} />
            {it.icon}
            <span dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 32, color: L.ink, lineHeight: 1.1 }}>
              {it.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export type PollOption = { label: string; icon?: React.ReactNode; p: number; tag: string; tone?: 'red' | 'blue' | 'green' | 'yellow' };

/** "Comment which one" card (style-world section 5): a question and 2 to 4 options, each with a letter tag. */
export const PollCard: React.FC<{ x: number; y: number; width: number; question: string; p: number; options: PollOption[]; label?: string }> = ({
  x,
  y,
  width,
  question,
  p,
  options,
  label = 'COMMENT · A / B',
}) => {
  const tones = { red: A.red, blue: A.blue, green: A.green, yellow: A.yellow };
  return (
    <div style={{ position: 'absolute', left: x, top: y, width, opacity: Math.min(1, p * 2.5), translate: `0px ${(1 - Math.min(p, 1)) * 50}px`, scale: `${0.94 + 0.06 * Math.min(p, 1.03)}` }}>
      <div style={{ borderRadius: theme.radius.card, background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.lift, padding: '26px 30px 30px', boxSizing: 'border-box' }}>
        <Mono size={20} color={L.mono}>
          {label}
        </Mono>
        <div dir="rtl" style={{ marginTop: 14, fontFamily: arabic, fontWeight: 800, fontSize: 52, lineHeight: 1.25, color: L.ink }}>
          {question}
        </div>
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {options.map((o, i) => (
            <div
              key={i}
              dir="rtl"
              style={{
                height: 108,
                borderRadius: 20,
                border: `3px solid ${L.ink}`,
                background: '#F6F6F2',
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '0 24px',
                boxShadow: '5px 7px 0 rgba(11,15,21,0.14)',
                opacity: Math.min(1, o.p * 3),
                translate: `${(1 - Math.min(o.p, 1)) * -60}px 0px`,
                scale: `${0.9 + 0.1 * Math.min(o.p, 1.05)}`,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: tones[o.tone ?? 'yellow'],
                  border: `3px solid ${L.ink}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: display,
                  fontWeight: 900,
                  fontSize: 36,
                  color: (o.tone ?? 'yellow') === 'yellow' ? L.ink : '#F4F4F0',
                }}
              >
                {o.tag}
              </div>
              <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 50, color: L.ink, paddingTop: 6, flex: 1 }}>{o.label}</span>
              {o.icon}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
