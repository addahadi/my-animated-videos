import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraIcon, LockIcon, PinIcon } from '../../components/Icons';
import { StickerPill } from '../../components/Labels';
import { ShirtIcon, UserGlyph } from '../../components/Web';
import { CarGlyph } from '../../components/world/Glyphs';
import { EraChip, LevelMeter, SlotTray } from '../../components/world/Hud';
import { mix, pop, ramp, window01 } from '../../lib/time';
import { SPRING, theme } from '../../theme';
import { HUD_ORIGIN, hudPoint, slotCenter } from './scenes/common';
import { E, R } from './tl';

const L = theme.light;
const A = theme.accent;

/** piecewise meter value / alert (0..1) over the whole video, from timeline events */
const meterAt = (t: number) => {
  const blink = (Math.sin(t * 11) + 1) / 2 > 0.5 ? 1 : 0.25;
  // hook: wanted at 4, red
  if (t < R(2)[0]) return { v: 4, a: 1 };
  if (t < R(5)[0]) return { v: mix(4, 0, ramp(t, E(2, 'meterDrain'), E(2, 'meterDrain') + 0.8)), a: 1 - ramp(t, E(2, 'meterDrain'), E(2, 'meterDrain') + 0.8) };
  if (t < R(6)[0]) return { v: ramp(t, E(5, 'policeTurns'), E(5, 'policeTurns') + 0.4), a: 1 };
  if (t < R(9)[0]) return { v: 1 - ramp(t, R(6)[0], R(6)[0] + 0.4), a: 1 };
  if (t < R(10)[0]) return { v: mix(0, 3, ramp(t, R(9)[0] + 0.1, R(9)[0] + 0.8)), a: t >= E(9, 'meterBlink') ? blink : 1 };
  if (t < R(11)[0]) return { v: mix(3, 0, ramp(t, E(10, 'meterEmpty'), E(10, 'meterEmpty') + 0.6)), a: t < E(10, 'backToPatrol') ? blink : 0.3 };
  if (t < R(12)[0]) return { v: 0, a: 0 };
  if (t < R(14)[0]) return { v: mix(0, 3, ramp(t, R(12)[0] + 0.2, R(12)[0] + 1)), a: 1 };
  if (t < R(15)[0]) {
    const drain = mix(3, 0, ramp(t, E(14, 'meterDrain'), E(14, 'meterDrain') + 0.8));
    const back = ramp(t, E(14, 'chaseAgain'), E(14, 'chaseAgain') + 0.7);
    return { v: drain + 3 * back, a: t < E(14, 'meterDrain') + 0.8 ? 1 : back };
  }
  if (t < R(16)[0]) return { v: mix(3, 0, ramp(t, E(15, 'noMatch'), E(15, 'noMatch') + 0.6)), a: 1 };
  return { v: mix(0, 2, ramp(t, E(16, 'pinAppears'), E(16, 'pinAppears') + 0.6)), a: 1 };
};

const ICON = 46;

/**
 * Persistent World HUD: era chip + level meter (y 500) + memory tray (y 600). Lives above the scenes so it
 * never jumps between cuts. Hidden for the save frame and after (scenes 17-20).
 */
export const HudLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t >= R(17)[0] + 0.3) return null;
  const out = ramp(t, R(17)[0] - 0.05, R(17)[0] + 0.25);

  // zoom on the HUD in scenes 12 and 15
  const zoom = 1 + 0.22 * Math.max(window01(t, R(12)[0], R(12)[1], 0.6, 0.4), window01(t, R(15)[0], R(15)[1], 0.5, 0.4));

  const era = t < R(2)[0] ? 'GTA 6' : t < R(11)[0] ? 'GTA 5' : 'GTA 6';
  const flashAt = t < R(11)[0] ? R(2)[0] : R(11)[0];
  const flash = t >= R(2)[0] ? 1 - ramp(t, flashAt + 0.2, flashAt + 0.9) : 0;
  const m = meterAt(t);

  // memory tray: which layout, visibility, fills
  type Tray = { n: number; p: number; fills: number[]; alert: number; icons: React.ReactNode[]; labels?: string[] };
  const ic = (red: boolean) => {
    const c = red ? '#F4F4F0' : L.ink;
    return [<CameraIcon key="c" size={ICON} color={c} />, <UserGlyph key="u" size={ICON} color={c} />, <ShirtIcon key="s" size={ICON} color={c} fill={red ? A.red : A.blue} />, <CarGlyph key="k" size={ICON} color={c} />];
  };
  let tray: Tray | null = null;
  if (t < R(3)[0]) {
    const wipe = ramp(t, E(2, 'slotWipe'), E(2, 'slotWipe') + 0.4);
    tray = { n: 4, p: pop(t, -0.4, fps, SPRING.pop) * (1 - ramp(t, R(3)[0] - 0.3, R(3)[0])), fills: [0, pop(t, E(1, 'faceSlot'), fps, SPRING.pop) * (1 - wipe), 0, 0], alert: 1 - wipe, icons: ic(true) };
  } else if (t >= E(9, 'oneSlot') && t < R(11)[0]) {
    const erase = ramp(t, E(10, 'eraseSweep'), E(10, 'eraseSweep') + 0.5);
    tray = { n: 1, p: pop(t, E(9, 'oneSlot'), fps, SPRING.pop) * (1 - ramp(t, R(11)[0] - 0.3, R(11)[0])), fills: [pop(t, E(9, 'pinSlot'), fps, SPRING.pop) * (1 - erase)], alert: 0, icons: [<PinIcon key="p" size={ICON} fill={A.yellow} />] };
  } else if (t >= E(12, 'slotsAppear')) {
    const order = ['camera', 'face', 'shirt', 'car'];
    const red = t >= E(12, 'camera') + 0.15;
    tray = {
      n: 4,
      p: pop(t, E(12, 'slotsAppear'), fps, SPRING.pop),
      fills: order.map((k) => pop(t, E(12, k), fps, SPRING.pop)),
      alert: red ? 1 : 0,
      icons: ic(red),
      labels: t >= E(12, 'labels') && t < R(13)[0] ? ['كاميرا', 'وجه', 'حوايج', 'طوموبيل'] : undefined,
    };
  }

  // hook: the three empty slots pulse "؟"
  const qPulse = t < R(2)[0] ? window01(t, E(1, 'questionMarks'), R(2)[0], 0.1, 0.3) * (0.5 + 0.5 * Math.sin((t - E(1, 'questionMarks')) * 14)) : 0;

  // scene 14: lock badge (the file is not erased) and compare ring on the car slot
  const lock = pop(t, E(14, 'slotsStay'), fps, SPRING.pop) * (1 - ramp(t, R(16)[0] - 0.3, R(16)[0]));
  const compare = window01(t, E(14, 'compare'), E(14, 'match') + 0.4, 0.2, 0.3);
  // scene 15: strikes on shirt (2) and car (3), colour swatch on the car slot
  const strike = (name: string) => ramp(t, E(15, name), E(15, name) + 0.3) * (1 - ramp(t, R(16)[0] - 0.3, R(16)[0]));
  const swatch = pop(t, E(15, 'colourSwatch'), fps, SPRING.pop) * (1 - ramp(t, R(16)[0] - 0.3, R(16)[0]));

  const sc = (i: number) => hudPoint(slotCenter(i, 4), zoom);

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out }}>
      <div style={{ position: 'absolute', inset: 0, scale: `${zoom}`, transformOrigin: `${HUD_ORIGIN.x}px ${HUD_ORIGIN.y}px` }}>
        <EraChip text={era} p={pop(t, -0.5, fps, SPRING.pop)} flash={flash} />
        <LevelMeter value={m.v} alert={m.a} p={pop(t, -0.5, fps, SPRING.pop)} />
        {tray && <SlotTray icons={tray.icons} fills={tray.fills} p={tray.p} alert={tray.alert} labels={tray.labels} />}
        {qPulse > 0 && tray && tray.n === 4 &&
          [0, 2, 3].map((i) => {
            const c = slotCenter(i, 4);
            return <div key={i} style={{ position: 'absolute', left: c.x - 50, top: c.y - 50, width: 100, height: 100, borderRadius: '50%', border: `4px solid ${A.yellow}`, opacity: qPulse }} />;
          })}
      </div>
      {/* overlays in screen space (follow the zoom through hudPoint) */}
      {lock > 0.01 && (
        <div style={{ position: 'absolute', left: 540, top: hudPoint({ x: 540, y: 600 }, zoom).y + 56 * zoom + 8, width: 0, height: 0, opacity: Math.min(1, lock * 3), scale: `${0.5 + 0.5 * lock}` }}>
          <StickerPill text="ما يتمسحش" tone="ink" p={1} rotate={-2} size={34} icon={<LockIcon size={34} color="#F4F4F0" />} style={{ left: 0, top: 0, translate: '-50% 0px' }} />
        </div>
      )}
      {compare > 0 && <div style={{ position: 'absolute', left: sc(3).x - 58, top: sc(3).y - 58, width: 116, height: 116, borderRadius: '50%', border: `6px solid ${A.yellow}`, opacity: compare * (0.6 + 0.4 * Math.sin(t * 16)) }} />}
      {(['shirtStrike', 'carStrike'] as const).map((name, k) => {
        const s = strike(name);
        if (s <= 0.001) return null;
        const c = sc(2 + k);
        const r = 60 * zoom;
        return (
          <svg key={name} width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
            <line x1={c.x - r} y1={c.y + r} x2={c.x - r + 2 * r * s} y2={c.y + r - 2 * r * s} stroke={L.ink} strokeWidth={10} strokeLinecap="round" />
          </svg>
        );
      })}
      {swatch > 0.01 && (
        <div style={{ position: 'absolute', left: sc(3).x - 70, top: sc(3).y + 70 * zoom, display: 'flex', gap: 8, opacity: Math.min(1, swatch * 3), scale: `${0.5 + 0.5 * swatch}` }}>
          {[A.yellow, A.green, A.blue].map((c, i) => (
            <div key={i} style={{ width: 40, height: 40, borderRadius: 10, background: c, border: `3px solid ${L.ink}`, translate: `0px ${i === Math.floor((t * 3) % 3) ? -6 : 0}px` }} />
          ))}
        </div>
      )}
    </div>
  );
};

