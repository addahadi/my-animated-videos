import React from 'react';
import { arabic, mono } from '../../fonts';
import { theme } from '../../theme';
import { world } from '../../theme-world';
import { CoastalMode, StreetPerson } from './Coastal';

const L = theme.light;
const A = theme.accent;
const G = world.agent;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ------------------------------------------------------------------ glyphs (48 x 48, ink stroke) */

type GP = { size?: number; color?: string; fill?: string };
const Svg: React.FC<{ size: number; children: React.ReactNode; color: string; sw?: number }> = ({ size, children, color, sw = 3.4 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    {children}
  </svg>
);

/** culling: a dashed ring around a dot */
export const RingGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <circle cx="24" cy="24" r="17" strokeDasharray="6 5" />
    <circle cx="24" cy="24" r="5" fill={color} />
  </Svg>
);
/** object pooling: two arrows in a loop */
export const RecycleGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <path d="M38 20a15 15 0 0 0-27-4" />
    <path d="M10 8v8h8" />
    <path d="M10 28a15 15 0 0 0 27 4" />
    <path d="M38 40v-8h-8" />
  </Svg>
);
/** LOD: three nested squares, fewer details outward */
export const LodGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <rect x="5" y="5" width="38" height="38" rx="5" strokeDasharray="5 5" />
    <rect x="13" y="13" width="22" height="22" rx="4" />
    <path d="M19 24h10M24 19v10" />
  </Svg>
);
/** utility AI: three bars, the tallest crowned */
export const BarsGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <path d="M10 42V26M24 42V12M38 42V32" strokeWidth={6} />
    <path d="M18 8l3 3 3-5 3 5 3-3" strokeWidth={2.6} />
  </Svg>
);
export const ForkGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <path d="M14 6v12a5 5 0 0 0 10 0V6M19 6v36M34 42V6c-5 3-6 10-6 16h6" />
  </Svg>
);
export const BedGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <path d="M5 38V12M5 30h38v8M43 30v-6a6 6 0 0 0-6-6H22v12" />
    <circle cx="13" cy="23" r="4" />
    <path d="M34 6h6l-6 6h6" strokeWidth={2.6} />
  </Svg>
);
export const RunGlyph: React.FC<GP> = ({ size = 48, color = L.ink }) => (
  <Svg size={size} color={color}>
    <circle cx="30" cy="8" r="4" />
    <path d="M18 18l8-4 6 6 6 2M26 14l-4 12 8 6-2 10M22 26l-6 8H8M6 20h7M4 27h6" />
  </Svg>
);
export const FaceGlyph: React.FC<GP> = ({ size = 48, color = L.ink, fill = 'none' }) => (
  <Svg size={size} color={color}>
    <circle cx="24" cy="24" r="17" fill={fill} />
    <circle cx="18" cy="21" r="1.6" fill={color} />
    <circle cx="30" cy="21" r="1.6" fill={color} />
    <path d="M18 31c4 3 8 3 12 0" />
  </Svg>
);
export const PantsGlyph: React.FC<GP> = ({ size = 48, color = L.ink, fill = 'none' }) => (
  <Svg size={size} color={color}>
    <path d="M13 6h22l3 36h-10l-4-22-4 22H10z" fill={fill} />
    <path d="M13 12h22" />
  </Svg>
);
export const HairGlyph: React.FC<GP> = ({ size = 48, color = L.ink, fill = 'none' }) => (
  <Svg size={size} color={color}>
    <path d="M9 30c-2-14 6-24 15-24s17 10 15 24c-3-6-6-9-9-10-4 4-12 6-18 5z" fill={fill} />
    <path d="M12 30c1 7 6 12 12 12s11-5 12-12" />
  </Svg>
);
export const StopwatchGlyph: React.FC<GP & { hand?: number }> = ({ size = 48, color = L.ink, hand = 0 }) => (
  <Svg size={size} color={color}>
    <circle cx="24" cy="27" r="16" />
    <path d="M20 5h8M24 5v6M36 12l3-3" />
    <path d={`M24 27 L${24 + 11 * Math.sin(hand * Math.PI * 2)} ${27 - 11 * Math.cos(hand * Math.PI * 2)}`} />
  </Svg>
);

/* ------------------------------------------------------------------ NpcToken */

/**
 * A person from above in the token language: round card with a head (`face` colour) on shoulders (`shirt` colour).
 * `kind` hero = the viewer (yellow ring). `ghost` 0..1 turns it into a dashed outline (deleted). Optional `tag` (Mono pill).
 * Position in the parent's coordinates (world px on a CityMap, screen px on a panel).
 */
export const NpcToken: React.FC<{
  x: number;
  y: number;
  size?: number;
  face?: string;
  shirt?: string;
  hair?: string;
  kind?: 'npc' | 'hero' | 'deleted';
  p?: number;
  ghost?: number;
  tag?: string;
  tagTone?: 'ink' | 'red' | 'blue' | 'yellow';
  zoom?: number;
}> = ({ x, y, size = 64, face = '#E8C9A8', shirt = A.blue, hair = L.ink, kind = 'npc', p = 1, ghost = 0, tag, tagTone = 'ink', zoom = 1 }) => {
  const coastal = React.useContext(CoastalMode);
  if (p <= 0.001) return null;
  const g = clamp01(ghost);
  const ring = kind === 'hero' ? G.hero : kind === 'deleted' ? A.red : G.neutral;
  const tagBg = { ink: L.ink, red: A.red, blue: A.blue, yellow: A.yellow }[tagTone];
  const tagFg = tagTone === 'yellow' ? L.ink : '#F4F4F0';
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: Math.min(1, p * 3), scale: `${0.4 + 0.6 * Math.min(p, 1.1)}` }}>
      {/* solid body */}
      {coastal ? <StreetPerson size={size*1.12} opacity={1-g} face={face} shirt={shirt} hair={hair} hero={kind==='hero'}/> : <div
        style={{
          position: 'absolute',
          left: -size / 2,
          top: -size / 2,
          width: size,
          height: size,
          borderRadius: '50%',
          background: ring,
          border: `3px solid ${G.stroke}`,
          boxSizing: 'border-box',
          boxShadow: `5px 7px 0 ${G.shadow}`,
          overflow: 'hidden',
          opacity: 1 - g,
        }}
      >
        <div style={{ position: 'absolute', left: size * 0.12, right: size * 0.12, bottom: -size * 0.18, height: size * 0.5, borderRadius: '50% 50% 0 0', background: shirt, border: `2.5px solid ${G.stroke}` }} />
        <div style={{ position: 'absolute', left: size * 0.3, top: size * 0.14, width: size * 0.34, height: size * 0.34, borderRadius: '50%', background: face, border: `2.5px solid ${G.stroke}` }} />
        <div style={{ position: 'absolute', left: size * 0.3, top: size * 0.1, width: size * 0.34, height: size * 0.14, borderRadius: '50% 50% 20% 20%', background: hair }} />
      </div>}
      {/* dashed ghost (deleted) */}
      {g > 0.01 && (
        <div style={{ position: 'absolute', left: -size / 2, top: -size / 2, width: size, height: size, borderRadius: '50%', border: `3px dashed ${A.red}`, background: 'rgba(230,88,86,0.08)', boxSizing: 'border-box', opacity: g }} />
      )}
      {tag && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: -size / 2 - 40 / zoom,
            translate: '-50% 0px',
            scale: `${1 / zoom}`,
            transformOrigin: '50% 100%',
            padding: '4px 12px',
            borderRadius: 10,
            background: tagBg,
            color: tagFg,
            border: `2.5px solid ${L.ink}`,
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 22,
            whiteSpace: 'nowrap',
          }}
        >
          {tag}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ BudgetBar (HUD) */

/**
 * A time/space budget as a HUD bar: fill = `value`, an ink limit line at `limit` (both in `unit`), scale `max`.
 * The part over the limit is red; the whole bar turns green when `value <= limit` and `good` is set.
 * Fills right to left (RTL). Reusable for RAM, battery, frame time.
 */
export const BudgetBar: React.FC<{
  value: number;
  limit: number;
  max: number;
  unit?: string;
  label?: string;
  p?: number;
  flash?: number;
  y?: number;
  width?: number;
}> = ({ value, limit, max, unit = 'ms', label = 'FRAME', p = 1, flash = 0, y = world.layout.hudY, width = 640 }) => {
  if (p <= 0.001) return null;
  const h = 46;
  const x0 = 540 - width / 2;
  const fx = (v: number) => (clamp01(v / max) * width);
  const over = value > limit + 0.01;
  const fill = over ? L.ink : A.green;
  const limW = fx(limit);
  const valW = fx(value);
  return (
    <div style={{ position: 'absolute', left: x0, top: y - h / 2, width, height: h, opacity: Math.min(1, p * 2), scale: `${0.85 + 0.15 * Math.min(p, 1)}` }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 14, background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, overflow: 'hidden', boxSizing: 'border-box' }}>
        {/* RTL: the bar grows from the right edge */}
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: Math.min(valW, limW), background: fill }} />
        {over && <div style={{ position: 'absolute', right: limW, top: 0, bottom: 0, width: Math.max(0, valW - limW), background: A.red }} />}
      </div>
      {/* the limit line */}
      <div style={{ position: 'absolute', right: limW - 3, top: -12, width: 6, height: h + 24, borderRadius: 3, background: flash > 0 ? (Math.sin(flash * 40) > 0 ? A.red : L.ink) : L.ink }} />
      <div style={{ position: 'absolute', right: limW - 40, top: h + 12, width: 80, textAlign: 'center', fontFamily: mono, fontWeight: 800, fontSize: 20, color: L.ink }}>
        {limit} {unit}
      </div>
      {/* label + readout on the left */}
      <div style={{ position: 'absolute', right: width + 16, top: 0, height: h, display: 'flex', alignItems: 'center', fontFamily: mono, fontWeight: 800, fontSize: 26, color: over ? A.red : L.ink, whiteSpace: 'nowrap' }}>
        {Math.round(value)} {unit}
      </div>
      <div style={{ position: 'absolute', left: width + 16, top: 0, height: h, display: 'flex', alignItems: 'center', fontFamily: mono, fontWeight: 700, fontSize: 18, color: L.mono, whiteSpace: 'nowrap' }}>
        {label}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ LodRings */

export type LodRing = { r: number; label: string; p: number };

/**
 * Concentric dashed blue rings around a point (world or screen px), each drawn by its own `p` (0..1, sweeps the circle)
 * and labelled with an Arabic pill on top. `zoom` keeps labels a constant screen size inside a scaled CityMap.
 */
export const LodRings: React.FC<{ x: number; y: number; rings: LodRing[]; zoom?: number; fill?: boolean; labelAt?: 'top' | 'bottom' }> = ({ x, y, rings, zoom = 1, fill = true, labelAt = 'top' }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
    <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {rings.map((r, i) => {
        const c = 2 * Math.PI * r.r;
        const p = clamp01(r.p);
        if (p <= 0.001) return null;
        // the dashed outline is drawn dash by dash (clockwise from the top) so `p` sweeps it in
        const n = Math.max(12, Math.round(c / (30 / zoom)));
        const shown = Math.floor(n * p);
        const da = (2 * Math.PI) / n;
        const arcs = [];
        for (let k = 0; k < shown; k++) {
          const a0 = -Math.PI / 2 + k * da;
          const a1 = a0 + da * 0.6;
          arcs.push(`M${r.r * Math.cos(a0)} ${r.r * Math.sin(a0)} A${r.r} ${r.r} 0 0 1 ${r.r * Math.cos(a1)} ${r.r * Math.sin(a1)}`);
        }
        return (
          <g key={i}>
            {fill && <circle r={r.r} fill={A.blue} fillOpacity={0.07 * p} />}
            <path d={arcs.join(' ')} fill="none" stroke={A.blue} strokeWidth={5 / zoom} strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
    {rings.map((r, i) => {
      const p = clamp01(r.p);
      if (p <= 0.05 || !r.label) return null;
      return (
        <div
          key={`l${i}`}
          dir="rtl"
          style={{
            position: 'absolute',
            left: 0,
            top: labelAt === 'top' ? -r.r : r.r,
            translate: '-50% -50%',
            scale: `${(0.6 + 0.4 * p) / zoom}`,
            padding: '8px 22px 2px',
            borderRadius: 999,
            background: A.blue,
            color: '#F4F4F0',
            border: `3px solid ${L.ink}`,
            fontFamily: arabic,
            fontWeight: 800,
            fontSize: 34,
            whiteSpace: 'nowrap',
            opacity: Math.min(1, p * 2),
          }}
        >
          {r.label}
        </div>
      );
    })}
  </div>
);

/* ------------------------------------------------------------------ PoolBin */

/**
 * The object pool: a blue box with a recycle mark and slots for idle objects.
 * `count` idle tokens are drawn as small dots inside; `glow` 0..1 highlights it when something goes in or out.
 */
export const PoolBin: React.FC<{ x: number; y: number; w?: number; h?: number; p?: number; count?: number; glow?: number; label?: string }> = ({
  x,
  y,
  w = 220,
  h = 150,
  p = 1,
  count = 3,
  glow = 0,
  label = 'POOL',
}) => {
  if (p <= 0.001) return null;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * Math.min(p, 1.08)}` }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 24,
          background: `rgba(85,107,209,${0.16 + 0.2 * glow})`,
          border: `4px solid ${A.blue}`,
          boxShadow: theme.shadow.card,
          boxSizing: 'border-box',
        }}
      />
      <div style={{ position: 'absolute', left: 0, right: 0, top: -22, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 14px', borderRadius: 999, background: A.blue, border: `3px solid ${L.ink}`, color: '#F4F4F0', fontFamily: mono, fontWeight: 800, fontSize: 22 }}>
          <RecycleGlyph size={26} color="#F4F4F0" />
          {label}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 18, right: 18, top: 40, bottom: 18, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignContent: 'center' }}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} style={{ width: 38, height: 38, borderRadius: '50%', border: `3px dashed ${L.ink}`, background: 'rgba(238,238,234,0.7)', opacity: 0.8 }} />
        ))}
      </div>
    </div>
  );
};
