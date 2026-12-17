import React from 'react';
import { random } from 'remotion';
import { type Cam } from '../../../components/world/CityMap';
import { arabic } from '../../../fonts';
import { mix } from '../../../lib/time';
import { theme } from '../../../theme';

const L = theme.light;
const A = theme.accent;

export const LANE = 21;

export const camLerp = (a: Cam, b: Cam, p: number): Cam => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), scale: mix(a.scale, b.scale, p) });

/** world point -> screen point for a camera (CityMap puts cam.x/cam.y at 540/960) */
export const toScreen = (cam: Cam, x: number, y: number) => ({ x: 540 + (x - cam.x) * cam.scale, y: 960 + (y - cam.y) * cam.scale });

/** Unwrap an angle so a rotation goes the short way */
export const turn = (from: number, to: number, p: number) => {
  let d = to - from;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return from + d * p;
};

/* NPC looks: varied but never yellow (= you), red (= deleted / too costly) or green (= fits the budget) */
const FACES = ['#E8C9A8', '#C99B74', '#8D5B3F', '#F1D7BD', '#B07D56'];
const SHIRTS = [A.blue, '#474648', '#C9BC92', '#9DB4E8', '#D9A07A', '#E9E3D0', '#6F7F9E'];
const HAIRS = [L.ink, '#5A3A22', '#B98A4E', '#3B3B3B'];
export const look = (seed: string | number) => ({
  face: FACES[Math.floor(random(`f${seed}`) * FACES.length)],
  shirt: SHIRTS[Math.floor(random(`s${seed}`) * SHIRTS.length)],
  hair: HAIRS[Math.floor(random(`h${seed}`) * HAIRS.length)],
});

/** Crowd dots on the city roads (world px), deterministic. */
export const CROWD = Array.from({ length: 520 }).map((_, i) => {
  const vertical = random(`cv${i}`) > 0.5;
  const xs = [380, 700, 960, 1240, 1560, 1860, 2180];
  const ys = [420, 760, 1080, 1400, 1760, 2100, 2460, 2800, 3160];
  const side = random(`cs${i}`) > 0.5 ? LANE + 14 : -LANE - 14;
  if (vertical) return { x: xs[Math.floor(random(`cx${i}`) * xs.length)] + side, y: 200 + random(`cy${i}`) * 3200, v: (random(`cd${i}`) - 0.5) * 60, vertical, c: SHIRTS[i % SHIRTS.length] };
  return { x: 100 + random(`cx${i}`) * 2200, y: ys[Math.floor(random(`cy${i}`) * ys.length)] + side, v: (random(`cd${i}`) - 0.5) * 60, vertical, c: SHIRTS[i % SHIRTS.length] };
});

/** Pill with an Arabic label, centred on (x, y) in screen px. */
export const Pill: React.FC<{ text: string; x: number; y: number; p: number; tone?: 'ink' | 'yellow' | 'blue' | 'red' | 'green'; size?: number; rotate?: number; icon?: React.ReactNode }> = ({
  text,
  x,
  y,
  p,
  tone = 'ink',
  size = 44,
  rotate = 0,
  icon,
}) => {
  if (p <= 0.001) return null;
  const bg = { ink: L.ink, yellow: A.yellow, blue: A.blue, red: A.red, green: A.green }[tone];
  const fg = tone === 'yellow' ? L.ink : '#F4F4F0';
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      <div
        dir={/[؀-ۿ]/.test(text) ? 'rtl' : 'ltr'}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          translate: '-50% -50%',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: `${size * 0.3}px ${size * 0.6}px ${size * 0.16}px`,
          borderRadius: 999,
          background: bg,
          color: fg,
          border: `3px solid ${L.ink}`,
          boxShadow: theme.shadow.card,
          fontFamily: arabic,
          fontWeight: 800,
          fontSize: size,
          whiteSpace: 'nowrap',
          opacity: Math.min(1, p * 3),
          scale: `${0.6 + 0.4 * Math.min(p, 1.08)}`,
          rotate: `${rotate}deg`,
        }}
      >
        {icon}
        <span>{text}</span>
      </div>
    </div>
  );
};
