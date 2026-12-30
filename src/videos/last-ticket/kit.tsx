import React from 'react';
import { DeviceMock } from '../../components/Device';
import { Card } from '../../components/Labels';
import { MatchTicket } from '../../components/Ticket';
import { arabic, display } from '../../fonts';
import { theme } from '../../theme';

export const L = theme.light;
export const D = theme.dark;
export const A = theme.accent;
/** one colour per person for the whole video. The first speaker sits on the right (RTL). */
export const AMIN = { color: '#8C9DEB', name: 'أمين', hair: 'short' as const };
export const YACINE = { color: A.yellow, name: 'ياسين', hair: 'curly' as const };
export const XR = 760;
export const XL = 320;

export const Ar: React.FC<{ x: number; y: number; size?: number; color?: string; p?: number; children: React.ReactNode; strike?: number }> = ({ x, y, size = 64, color = L.ink, p = 1, children, strike = 0 }) => (
  <div style={{ position: 'absolute', left: x, top: y, translate: '-50% -50%', opacity: Math.min(1, p * 3), scale: `${0.8 + 0.2 * p}` }}>
    <div dir="rtl" lang="ar" style={{ position: 'relative', fontFamily: arabic, fontWeight: 900, fontSize: size, lineHeight: 1.25, color, whiteSpace: 'nowrap' }}>
      {children}
      {strike > 0 && <div style={{ position: 'absolute', right: -12, top: '46%', height: 11, width: `calc(${strike * 100}% + ${24 * strike}px)`, background: A.red, borderRadius: 9, rotate: '-2deg' }} />}
    </div>
  </div>
);

/** Latin technical term with its Arabic meaning. */
export const Term: React.FC<{ y: number; term: string; gloss: string; p: number; dark?: boolean }> = ({ y, term, gloss, p, dark }) => (
  <div style={{ position: 'absolute', left: 165, width: 750, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: Math.min(1, p * 3), scale: `${0.7 + 0.3 * p}` }}>
    <div style={{ background: A.yellow, color: L.ink, border: `4px solid ${L.ink}`, borderRadius: 22, padding: '14px 34px', fontFamily: display, fontWeight: 900, fontSize: 68, lineHeight: 1, whiteSpace: 'nowrap', boxShadow: '6px 8px 0 rgba(11,15,21,0.2)' }}>{term}</div>
    <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 42, lineHeight: 1.3, color: dark ? D.text : L.ink, whiteSpace: 'nowrap' }}>{gloss}</div>
  </div>
);

/** Phone with an invented ticket app. result: null = buy button, ok = bought, no = sold out. */
export const TicketPhone: React.FC<{ x: number; y: number; w?: number; press?: number; result?: 'ok' | 'no' | null; stock?: string; ticket?: boolean; accent?: string; p?: number }> = ({ x, y, w = 300, press = 0, result = null, stock = 'بقات وحدة', ticket = true, accent = L.ink, p = 1 }) => {
  const h = w * 1.86;
  const k = w / 300;
  const bg = result === 'ok' ? A.green : result === 'no' ? A.red : L.ink;
  const label = result === 'ok' ? 'شريتها ✓' : result === 'no' ? 'خلاصو' : 'شراء';
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, p * 3) }}>
      <DeviceMock width={w} height={h}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 64 * k, textAlign: 'center', fontFamily: arabic, fontWeight: 800, fontSize: 38 * k, color: L.ink }}>آخر التذاكر</div>
        {ticket && <MatchTicket x={132 * k} y={205 * k} width={226 * k} />}
        <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 288 * k, textAlign: 'center', fontFamily: arabic, fontWeight: 800, fontSize: 40 * k, color: A.red }}>{stock}</div>
        <div style={{ position: 'absolute', left: 26 * k, right: 26 * k, top: 380 * k, height: 92 * k, borderRadius: 24 * k, background: bg, border: `${4 * k}px solid ${press > 0.05 || result ? L.ink : accent}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: arabic, fontWeight: 900, fontSize: (result === 'ok' ? 40 : 48) * k, whiteSpace: 'nowrap', paddingTop: 6 * k, scale: `${1 - press * 0.1}`, boxShadow: `0 ${8 * (1 - press) * k}px 0 rgba(11,15,21,0.35)` }}>{label}</div>
        {press > 0.02 && <div style={{ position: 'absolute', left: 132 * k, top: 426 * k, width: 150 * k, height: 150 * k, translate: '-50% -50%', borderRadius: 999, border: `${7 * k}px solid ${accent}`, opacity: press, scale: `${1.5 - press * 0.6}` }} />}
      </DeviceMock>
    </div>
  );
};

export const Tick: React.FC<{ p: number; bad?: number; size?: number }> = ({ p, bad = 0, size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
    <circle cx={50} cy={50} r={44} fill={bad > 0.5 ? A.red : p > 0.02 ? A.green : L.surface} stroke={L.ink} strokeWidth={5} strokeDasharray={p > 0.02 || bad > 0.5 ? undefined : '10 9'} />
    {bad > 0.5 ? <path d="M33 33L67 67M67 33L33 67" stroke="#fff" strokeWidth={11} strokeLinecap="round" /> : <path d="M28 52L44 68L73 35" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, p)} opacity={p > 0.02 ? 1 : 0} />}
  </svg>
);

/** Chat-like chip that travels between a person and the database. */
export const Chip: React.FC<{ x: number; y: number; text: string; bg?: string; color?: string; p?: number; size?: number }> = ({ x, y, text, bg = L.surface, color = L.ink, p = 1, size = 44 }) => (
  <Card style={{ left: x, top: y, translate: '-50% -50%', borderRadius: 999, background: bg, padding: `${size * 0.26}px ${size * 0.66}px ${size * 0.12}px`, opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * p}` }}>
    <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: size, lineHeight: 1.25, color, whiteSpace: 'nowrap' }}>{text}</div>
  </Card>
);
