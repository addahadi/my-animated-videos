import React from 'react';
import { arabic, mono } from '../fonts';
import { theme } from '../theme';
import { DrawPath } from './Diagram';

const L = theme.light;
const A = theme.accent;

export type SMTone = 'ink' | 'red' | 'blue' | 'green' | 'yellow';
const toneBg: Record<SMTone, string> = { ink: L.ink, red: A.red, blue: A.blue, green: A.green, yellow: A.yellow };

export type SMState = {
  id: string;
  label: string; // Latin state name (mono caps)
  sub?: string; // Arabic gloss under the name
  x: number; // centre, screen px
  y: number;
  tone: SMTone;
  icon?: React.ReactNode;
  p: number; // appear spring
  on: number; // 0..1 lit (active state)
  dim?: number; // 0..1 fade when not active
};
export type SMArrow = { from: string; to: string; label: string; p: number; bend?: number; hl?: number };

/**
 * Generic state machine diagram (Report card language): state cards that light up one at a time and
 * labelled arrows (trigger words) that draw between them. Works for game AI, traffic lights, order status, TCP…
 * Arrows use quadratic curves; `bend` (px) pushes the curve to the arrow's left.
 */
export const StateMachine: React.FC<{ states: SMState[]; arrows: SMArrow[]; cardW?: number; cardH?: number }> = ({ states, arrows, cardW = 260, cardH = 120 }) => {
  const byId = Object.fromEntries(states.map((s) => [s.id, s]));
  const trim = (ux: number, uy: number) => 1 / Math.sqrt((ux / (cardW / 2 + 16)) ** 2 + (uy / (cardH / 2 + 16)) ** 2);
  return (
    <>
      {arrows.map((a, i) => {
        const s = byId[a.from];
        const e = byId[a.to];
        if (!s || !e) return null;
        const dx = e.x - s.x;
        const dy = e.y - s.y;
        const len = Math.hypot(dx, dy);
        const ux = dx / len;
        const uy = dy / len;
        const bend = a.bend ?? 60;
        const nx = uy;
        const ny = -ux;
        const ts = trim(ux, uy);
        const x0 = s.x + ux * ts;
        const y0 = s.y + uy * ts;
        const x1 = e.x - ux * ts;
        const y1 = e.y - uy * ts;
        const cx = (x0 + x1) / 2 + nx * bend;
        const cy = (y0 + y1) / 2 + ny * bend;
        const lx = (x0 + x1) / 4 + cx / 2;
        const ly = (y0 + y1) / 4 + cy / 2;
        const hl = a.hl ?? 0;
        const lp = Math.max(0, Math.min(1, (a.p - 0.5) * 2));
        return (
          <React.Fragment key={i}>
            <DrawPath d={`M${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} p={a.p} arrow width={6} color={hl > 0.5 ? A.red : L.ink} />
            <div
              dir="rtl"
              style={{
                position: 'absolute',
                left: lx,
                top: ly,
                translate: '-50% -50%',
                padding: '6px 20px 0',
                height: 52,
                borderRadius: 999,
                background: hl > 0.5 ? A.yellow : L.surface,
                border: `3px solid ${L.ink}`,
                boxShadow: '4px 5px 0 rgba(11,15,21,0.15)',
                fontFamily: arabic,
                fontWeight: 800,
                fontSize: 32,
                color: L.ink,
                display: 'flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                opacity: lp,
                scale: `${(0.7 + 0.3 * lp) * (1 + hl * 0.08)}`,
              }}
            >
              {a.label}
            </div>
          </React.Fragment>
        );
      })}
      {states.map((s) => {
        const on = Math.max(0, Math.min(1, s.on));
        const lit = on > 0.5;
        return (
          <div
            key={s.id}
            style={{
              position: 'absolute',
              left: s.x - cardW / 2,
              top: s.y - cardH / 2,
              width: cardW,
              height: cardH,
              borderRadius: 22,
              background: L.surface,
              border: `3px solid ${L.ink}`,
              boxSizing: 'border-box',
              boxShadow: lit ? theme.shadow.lift : theme.shadow.card,
              overflow: 'hidden',
              opacity: Math.min(1, s.p * 3) * (1 - (s.dim ?? 0) * 0.55),
              scale: `${(0.6 + 0.4 * Math.min(s.p, 1.08)) * (1 + 0.07 * on)}`,
            }}
          >
            <div style={{ position: 'absolute', inset: 0, background: toneBg[s.tone], opacity: on }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              {s.icon && <div style={{ width: 54, height: 54, borderRadius: 14, background: L.surface, border: `2.5px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 30, letterSpacing: '0.08em', color: lit && s.tone !== 'yellow' ? '#F4F4F0' : L.ink, lineHeight: 1.1 }}>{s.label}</span>
                {s.sub && (
                  <span dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 28, color: lit && s.tone !== 'yellow' ? '#F4F4F0' : L.inkSoft, lineHeight: 1.1 }}>
                    {s.sub}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};
