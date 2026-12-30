import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame } from 'remotion';
import { arabic, display } from '../../fonts';
import { theme } from '../../theme';
import { Stage } from './Stage';
import { FRAMES, H, W, WIPE } from './shared';

const Chip: React.FC<{ value: string; unit: string; label: string; side: 'left' | 'right'; color: string }> = ({ value, unit, label, side, color }) => (
  <div style={{ position: 'absolute', top: 1330, [side]: side === 'left' ? 64 : 150, width: 210, padding: '14px 0 12px', borderRadius: 24, background: 'rgba(11,15,21,.82)', borderBottom: `7px solid ${color}`, textAlign: 'center', color: '#fff' }}>
    <div dir="ltr" style={{ fontFamily: display, fontWeight: 900, fontSize: 76, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{value}<span style={{ fontSize: 34, marginLeft: 4 }}>{unit}</span></div>
    <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 700, fontSize: 32, marginTop: 4, opacity: 0.85 }}>{label}</div>
  </div>
);
const Line: React.FC<{ from: number; to: number; a: string; b?: string }> = ({ from, to, a, b }) => {
  const f = useCurrentFrame(); if (f < from || f >= to) return null;
  const y = interpolate(f, [from, from + 7], [24, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <div dir="rtl" style={{ position: 'absolute', top: 262, left: 60, right: 60, textAlign: 'center', fontFamily: arabic, fontWeight: 900, fontSize: 74, lineHeight: 1.22, color: '#fff', textShadow: '0 4px 0 rgba(11,15,21,.55), 0 6px 26px rgba(11,15,21,.75)', transform: `translateY(${y}px)`, opacity: interpolate(f, [from, from + 5], [from ? 0 : 1, 1], { extrapolateRight: 'clamp' }) }}>
      {a}{b ? <div style={{ color: theme.accent.yellow }}>{b}</div> : null}
    </div>
  );
};

/** Five-second look test for episode 2 of من الصفر للواقع. Silent on purpose. */
export const PizzaTest: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [WIPE[0], WIPE[1]], [-20, W + 20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const rough = f <= WIPE[1], final = f >= WIPE[0];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {rough ? <Stage variant="rough" /> : null}
      {final ? <Stage variant="final" clip={rough ? `inset(0 ${Math.max(0, W - x)}px 0 0)` : undefined} /> : null}
      {final && rough ? <div style={{ position: 'absolute', top: 0, left: x - 5, width: 10, height: H, background: '#FFF6D8', boxShadow: `0 0 34px 12px ${theme.accent.yellow}` }} /> : null}
      <AbsoluteFill style={{ background: 'linear-gradient(rgba(11,15,21,.34), transparent 26%)' }} />
      <Line from={0} to={WIPE[0] + 6} a="البيتزا راهي تبرد…" b="والليفرور راكب على صندوقة!" />
      <Line from={WIPE[1] + 2} to={FRAMES} a="نفس الطريق" b="نفس الكاميرا" />
      <Chip side="left" value={`${Math.round(80 - f / 25)}`} unit="°" label="البيتزا" color={theme.accent.red} />
      <Chip side="right" value={`${Math.round(40 + 1.6 * Math.sin(f / 19))}`} unit="" label="كم/س" color={theme.accent.green} />
    </AbsoluteFill>
  );
};
