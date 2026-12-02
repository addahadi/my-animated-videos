import React from 'react';
import { PinIcon } from '../Icons';
import { mono } from '../../fonts';
import { theme } from '../../theme';
import { world } from '../../theme-world';

const A = theme.accent;
const G = world.agent;

// What an agent on the map can sense: sight (VisionCone), hearing (HearingRing), its current state (StateBadge),
// and where it last saw the target (GhostCar). All positions in world px, children of CityMap.
// Angles: 0 = up, clockwise (same as CarToken). Blue = the system's reach.

/**
 * Field of view in front of an agent: translucent blue wedge with a dashed edge.
 * `p` grows it out from the apex, `pulse` 0..1 brightens it, `offset` pushes the apex to the token's nose.
 */
export const VisionCone: React.FC<{
  x: number;
  y: number;
  angle: number;
  length?: number;
  spread?: number;
  p?: number;
  pulse?: number;
  offset?: number;
  color?: string;
  alert?: number;
}> = ({ x, y, angle, length = 420, spread = 26, p = 1, pulse = 0, offset = 30, color = G.system, alert = 0 }) => {
  if (p <= 0.001) return null;
  const L = length * Math.min(1, p);
  const r = (spread * Math.PI) / 180;
  const ex = Math.sin(r) * L;
  const ey = -Math.cos(r) * L - offset;
  const d = `M0 ${-offset} L${-ex} ${ey} A ${L} ${L} 0 0 1 ${ex} ${ey} Z`;
  const c = alert > 0.5 ? A.red : color;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, rotate: `${angle}deg` }}>
      <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <path d={d} fill={c} fillOpacity={0.17 + 0.1 * pulse} stroke={c} strokeWidth={4} strokeDasharray="16 12" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Hearing range: dashed ring around an agent. `p` grows it, `pulse` 0..1 brightens the fill. */
export const HearingRing: React.FC<{ x: number; y: number; r?: number; p?: number; pulse?: number; color?: string }> = ({
  x,
  y,
  r = 320,
  p = 1,
  pulse = 0,
  color = G.system,
}) => {
  if (p <= 0.001) return null;
  const R = r * Math.min(1, p);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - R,
        top: y - R,
        width: R * 2,
        height: R * 2,
        borderRadius: '50%',
        border: `4px dashed ${color}`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: color, opacity: 0.07 + 0.08 * pulse }} />
    </div>
  );
};

export type BadgeTone = 'ink' | 'red' | 'blue' | 'yellow' | 'green';
const badgeBg: Record<BadgeTone, string> = { ink: theme.light.ink, red: A.red, blue: A.blue, yellow: A.yellow, green: A.green };

/**
 * Agent state pill floating above a token (screen-upright). `zoom` = camera scale, so the pill keeps
 * its on-screen size. `p` = spring for pop/changes.
 */
export const StateBadge: React.FC<{ x: number; y: number; text: string; tone?: BadgeTone; p?: number; zoom?: number; dy?: number }> = ({
  x,
  y,
  text,
  tone = 'ink',
  p = 1,
  zoom = 1,
  dy = 70,
}) => {
  if (p <= 0.001) return null;
  const k = 1 / zoom;
  return (
    <div style={{ position: 'absolute', left: x, top: y - dy * k, width: 0, height: 0 }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          translate: '-50% -50%',
          scale: `${k * (0.6 + 0.4 * Math.min(p, 1.1))}`,
          opacity: Math.min(1, p * 3),
          height: 44,
          padding: '0 18px',
          borderRadius: 999,
          background: badgeBg[tone],
          border: `3px solid ${theme.light.ink}`,
          boxShadow: '4px 5px 0 rgba(11,15,21,0.18)',
          display: 'flex',
          alignItems: 'center',
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: '0.1em',
          color: tone === 'yellow' ? theme.light.ink : '#F4F4F0',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** "Last seen here": dashed outline of the car token with a pin above it. `p` = appear, `fade` = erase. */
export const GhostCar: React.FC<{ x: number; y: number; angle: number; p?: number; fade?: number; zoom?: number }> = ({ x, y, angle, p = 1, fade = 0, zoom = 1 }) => {
  if (p <= 0.001 || fade >= 0.999) return null;
  const o = Math.min(1, p * 3) * (1 - fade);
  return (
    <>
      <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, rotate: `${angle}deg`, opacity: o }}>
        <div style={{ position: 'absolute', left: -21, top: -37, width: 42, height: 74, borderRadius: 13, border: `4px dashed ${theme.light.ink}`, background: 'rgba(238,206,97,0.35)', boxSizing: 'border-box' }} />
      </div>
      <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: o }}>
        <div style={{ position: 'absolute', left: 0, top: 0, translate: '-50% -100%', scale: `${(1 / zoom) * (0.5 + 0.5 * Math.min(p, 1.1))}`, transformOrigin: '50% 100%', marginTop: -40 }}>
          <PinIcon size={64} fill={A.yellow} />
        </div>
      </div>
    </>
  );
};
