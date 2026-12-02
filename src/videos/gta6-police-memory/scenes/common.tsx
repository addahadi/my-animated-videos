import React from 'react';
import { along, type Cam } from '../../../components/world/CityMap';
import { BrainIcon, EyeIcon } from '../../../components/Icons';
import { arabic } from '../../../fonts';
import { mix } from '../../../lib/time';
import { theme } from '../../../theme';
import { world } from '../../../theme-world';

const L = theme.light;
const A = theme.accent;

export const LANE = 21;

export const camLerp = (a: Cam, b: Cam, p: number): Cam => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), scale: mix(a.scale, b.scale, p) });

/** world point -> screen point for a camera (CityMap puts cam.x/cam.y at 540/960) */
export const toScreen = (cam: Cam, x: number, y: number) => ({ x: 540 + (x - cam.x) * cam.scale, y: 960 + (y - cam.y) * cam.scale });

/**
 * Distance driven at time t: constant `speed` from t0, optional eased stop that starts at `stopAt` and lasts `stopDur`.
 */
export const dist = (t: number, t0: number, speed: number, stopAt = Infinity, stopDur = 1) => {
  const tt = Math.max(0, t - t0);
  const s0 = stopAt - t0;
  if (tt <= s0) return speed * tt;
  const u = Math.min(1, (tt - s0) / stopDur);
  return speed * s0 + speed * stopDur * (u - (u * u) / 2);
};

export const at = (pts: [number, number][], d: number) => along(pts, d);

/** Unwrap an angle so a rotation goes the short way */
export const turn = (from: number, to: number, p: number) => {
  let d = to - from;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return from + d * p;
};

/* ---------- HUD geometry (SlotTray in src/components/world/Hud.tsx) ---------- */

export const SLOT = { d: 92, gap: 26 };
/** screen centre of slot i of an n-slot tray (slot 0 on the right, RTL) */
export const slotCenter = (i: number, n: number) => {
  const total = n * SLOT.d + (n - 1) * SLOT.gap;
  return { x: 540 + total / 2 - SLOT.d / 2 - i * (SLOT.d + SLOT.gap), y: world.layout.slotsY };
};
/** HUD zoom is a scale about this point */
export const HUD_ORIGIN = { x: 540, y: 560 };
export const hudPoint = (p: { x: number; y: number }, zoom: number) => ({ x: HUD_ORIGIN.x + (p.x - HUD_ORIGIN.x) * zoom, y: HUD_ORIGIN.y + (p.y - HUD_ORIGIN.y) * zoom });

/* ---------- chapter tracker (عينين · قواعد · ذاكرة) ---------- */

const RulesGlyph: React.FC<{ size?: number; color?: string }> = ({ size = 40, color = L.ink }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <circle cx="24" cy="10" r="6" />
    <circle cx="10" cy="37" r="6" />
    <circle cx="38" cy="37" r="6" />
    <path d="M20 15l-6 16M28 15l6 16M16 37h16" />
  </svg>
);

export const CHAPTERS = [
  { label: 'عينين', icon: (s: number, c?: string) => <EyeIcon size={s} color={c} /> },
  { label: 'قواعد', icon: (s: number, c?: string) => <RulesGlyph size={s} color={c} /> },
  { label: 'ذاكرة', icon: (s: number, c?: string) => <BrainIcon size={s} color={c} /> },
];

/**
 * The three-part tracker. `fills[i]` 0..1 = chapter i opened (yellow), `current` = highlighted chapter index (or -1).
 * Boxes are dashed while empty. `size` scales the whole row.
 */
export const ChapterRow: React.FC<{ p: number; fills: number[]; current?: number; y: number; scale?: number; stagger?: number[] }> = ({ p, fills, current = -1, y, scale = 1, stagger }) => {
  const w = 236;
  const h = 104;
  const gap = 26;
  const total = 3 * w + 2 * gap;
  return (
    <div dir="rtl" style={{ position: 'absolute', left: 540 - total / 2, top: y - h / 2, width: total, height: h, display: 'flex', gap, scale: `${scale}` }}>
      {CHAPTERS.map((c, i) => {
        const q = stagger ? stagger[i] : p;
        const f = Math.max(0, Math.min(1, fills[i] ?? 0));
        const cur = current === i;
        return (
          <div
            key={i}
            style={{
              position: 'relative',
              width: w,
              height: h,
              borderRadius: 22,
              border: `3px ${f > 0.5 ? 'solid' : 'dashed'} ${f > 0.5 ? L.ink : 'rgba(11,15,21,0.5)'}`,
              background: f > 0.5 ? (cur ? A.yellow : L.surface) : 'rgba(238,238,234,0.55)',
              boxShadow: f > 0.5 ? theme.shadow.card : 'none',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              opacity: Math.min(1, q * 3) * (f > 0.5 && !cur && current >= 0 ? 0.6 : 1),
              scale: `${(0.6 + 0.4 * Math.min(q, 1.08)) * (cur ? 1.06 : 1)}`,
            }}
          >
            <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 30, color: L.mono, position: 'absolute', top: 6, right: 14 }}>{i + 1}</span>
            {c.icon(40, f > 0.5 ? L.ink : L.mono)}
            <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 40, color: f > 0.5 ? L.ink : L.mono, paddingTop: 6 }}>{f > 0.5 ? c.label : '؟'}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Compact chapter pill shown when a chapter opens: "1 · عينين" with its icon. */
export const ChapterTag: React.FC<{ index: number; p: number; y?: number }> = ({ index, p, y = 735 }) => {
  if (p <= 0.001) return null;
  const c = CHAPTERS[index];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y - 34, height: 68, display: 'flex', justifyContent: 'center' }}>
      <div
        dir="rtl"
        style={{
          height: 68,
          padding: '0 30px',
          borderRadius: 999,
          background: A.yellow,
          border: `3px solid ${L.ink}`,
          boxShadow: theme.shadow.card,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: arabic,
          fontWeight: 800,
          fontSize: 40,
          color: L.ink,
          opacity: Math.min(1, p * 3),
          scale: `${0.6 + 0.4 * Math.min(p, 1.08)}`,
          whiteSpace: 'nowrap',
        }}
      >
        {c.icon(38)}
        <span style={{ paddingTop: 6 }}>
          {index + 1} · {c.label}
        </span>
      </div>
    </div>
  );
};
