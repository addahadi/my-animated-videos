import React from 'react';
import { CallGlyph } from '../../../components/Banking';
import { ClockIcon, EyeIcon } from '../../../components/Icons';
import { Mono, Stamp, StickerPill } from '../../../components/Labels';
import { TermLabel, UserGlyph } from '../../../components/Web';
import { DrawPath } from '../../../components/Diagram';
import { CityMap, type Cam } from '../../../components/world/CityMap';
import { SoundGlyph } from '../../../components/world/Glyphs';
import { ZoneOverlay } from '../../../components/world/Hud';
import { GhostCar, HearingRing, StateBadge, VisionCone, type BadgeTone } from '../../../components/world/Sensors';
import { CarToken, DotToken, Ping } from '../../../components/world/Tokens';
import { pop, ramp, useClock, window01 } from '../../../lib/time';
import { EASE_IN_OUT, SPRING, theme } from '../../../theme';
import { E, R } from '../tl';
import { LANE, at, camLerp, ChapterTag, dist, toScreen, turn } from './common';

const L = theme.light;
const A = theme.accent;

type State = { text: string; tone: BadgeTone };
const PATROL: State = { text: 'PATROL', tone: 'ink' };
const CHASE: State = { text: 'CHASE', tone: 'red' };
const SEARCH: State = { text: 'SEARCH', tone: 'blue' };
const HUH: State = { text: '?', tone: 'yellow' };

/** state that changes at given times: [[t, state], ...]; returns current state and a pop spring since the last change */
const stateAt = (t: number, fps: number, steps: [number, State][]) => {
  let cur = steps[0];
  for (const s of steps) if (t >= s[0]) cur = s;
  return { s: cur[1], p: pop(t, cur[0], fps, SPRING.pop) };
};

const pulse = (t: number, speed = 5) => (Math.sin(t * speed) + 1) / 2;

/* ------------------------------------------------------------------ 1-2: chase, GTA 5 forgets */

const HERO_1: [number, number][] = [[1240 + LANE, 2750], [1240 + LANE, 1400 + LANE], [2400, 1400 + LANE]];
const COP_1: [number, number][] = [[1240 + LANE, 3020], [1240 + LANE, 500]];

export const ChaseMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s1] = R(1);
  const [s2] = R(2);
  const hero = at(HERO_1, dist(t, s1, 300));
  const cop = at(COP_1, dist(t, s1, 300, E(2, 'meterDrain'), 1.3));
  const follow: Cam = { x: 1240, y: hero.y - 40, scale: 1.2 };
  const camAt2: Cam = { x: 1240, y: at(HERO_1, dist(s2, s1, 300)).y - 40, scale: 1.2 };
  const cam = t < s2 ? follow : camLerp(camAt2, { x: 1400, y: 1460, scale: 0.95 }, ramp(t, s2, s2 + 1.5, EASE_IN_OUT));
  const st = stateAt(t, fps, [
    [s1, CHASE],
    [E(2, 'meterDrain'), SEARCH],
    [E(2, 'slotWipe'), PATROL],
  ]);
  const cross = at([[300, 1760 - LANE], [2300, 1760 - LANE]], dist(t, s1 - 2, 280));
  const cross2 = at([[2300, 2100 + LANE], [300, 2100 + LANE]], dist(t, s1, 240));
  const hook = 1 - ramp(t, s2 - 0.25, s2);
  const nothing = pop(t, E(2, 'stampNothing'), fps, SPRING.snappy);
  const siren = t < E(2, 'meterDrain');
  return (
    <>
      <CityMap cam={cam} tints={[{ x1: 1240 + LANE, y1: 2700, x2: 1240 + LANE, y2: 1421, color: A.red, p: siren ? ramp(t, 0.2, 2.5) : 1 - ramp(t, E(2, 'meterDrain'), E(2, 'meterDrain') + 0.6), opacity: 0.35 }]}>
        <CarToken x={cross.x} y={cross.y} angle={cross.angle} kind="neutral" t={t} />
        <CarToken x={cross2.x} y={cross2.y} angle={cross2.angle} kind="neutral" t={t} />
        {siren && <Ping x={cop.x} y={cop.y} u={((t * 1.4) % 1)} size={220} color={A.red} />}
        <CarToken x={cop.x} y={cop.y} angle={cop.angle} kind="threat" t={t} siren={siren} />
        <StateBadge x={cop.x} y={cop.y} text={st.s.text} tone={st.s.tone} p={st.p} zoom={cam.scale} />
        <CarToken x={hero.x} y={hero.y} angle={hero.angle} kind="hero" t={t} />
      </CityMap>
      {/* hook text on screen from frame 0 */}
      <StickerPill text="البوليس يتفكرك" tone="yellow" p={t < 0.05 ? 1 : 1 + 0.04 * Math.sin(t * 6) * (1 - ramp(t, 2, 3))} rotate={-3} size={74} icon={<EyeIcon size={58} />} style={{ left: 540, top: 700, translate: '-50% 0px', opacity: hook }} />
      <Stamp text="ما درت والو" p={nothing} size={76} rotate={-8} style={{ left: 540, top: 1160, translate: '-50% -50%' }} />
    </>
  );
};

/* ------------------------------------------------------------------ 4-5: sight and hearing */

const COP_X0 = 700;
const copX = (t: number) => COP_X0 + 45 * (Math.min(t, E(5, 'policeTurns')) - R(4)[0]);
const HERO_5: [number, number][] = [[960 - LANE, 600], [960 - LANE, 1290]];

export const SensesMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s4] = R(4);
  const [s5] = R(5);
  const cx = copX(t);
  const cy = 1400 + LANE;
  const wide: Cam = { x: 1000, y: 1440, scale: 0.95 };
  const close: Cam = { x: copX(E(4, 'zoomPolice') + 1) + 120, y: 1440, scale: 1.35 };
  const mid: Cam = { x: cx - 110, y: 1380, scale: 1.1 };
  const cam = t < s5 ? camLerp(wide, close, ramp(t, E(4, 'zoomPolice'), E(4, 'zoomPolice') + 1.2, EASE_IN_OUT)) : camLerp(close, mid, ramp(t, s5 - 0.1, s5 + 0.9, EASE_IN_OUT));
  const hero = at(HERO_5, dist(t, s5 - 0.4, 420));
  const turnP = ramp(t, E(5, 'policeTurns'), E(5, 'policeTurns') + 0.6, EASE_IN_OUT);
  // turns toward the sound (north), not onto the car: it heard you, it didn't see you
  const ang = turn(90, 0, turnP);
  const cone = ramp(t, E(4, 'coneDraw'), E(4, 'coneDraw') + 0.7, EASE_IN_OUT);
  const conePulse = window01(t, E(4, 'conePulse'), E(4, 'conePulse') + 1.2) * pulse(t, 9);
  const ring = ramp(t, E(5, 'hearRing'), E(5, 'hearRing') + 0.7, EASE_IN_OUT);
  const shot = E(5, 'shot');
  const st = stateAt(t, fps, [
    [s4, PATROL],
    [E(5, 'policeTurns'), HUH],
  ]);
  const chapter = pop(t, E(4, 'chapterPill'), fps, SPRING.pop) * (1 - ramp(t, E(4, 'chapterPill') + 3, E(4, 'chapterPill') + 3.4));
  const term = pop(t, E(4, 'term'), fps, SPRING.pop) * (1 - ramp(t, s5 - 0.2, s5));
  const notSeen = pop(t, E(5, 'notSeenTag'), fps, SPRING.pop);
  const bang = pop(t, shot, fps, SPRING.snappy) * (1 - ramp(t, shot + 0.9, shot + 1.2));
  const heroIn = t >= s5 - 0.4;
  const hs = toScreen(cam, hero.x, hero.y);
  return (
    <>
      <CityMap cam={cam}>
        <HearingRing x={cx} y={cy} r={320} p={ring} pulse={window01(t, shot, shot + 1.2)} />
        <VisionCone x={cx} y={cy} angle={ang} length={380} spread={26} p={cone} pulse={conePulse} />
        {heroIn && t >= shot && <Ping x={hero.x} y={hero.y} u={(t - shot) / 0.9} size={420} color={A.yellow} />}
        {heroIn && t >= shot && <Ping x={hero.x} y={hero.y} u={(t - shot - 0.3) / 0.9} size={420} color={A.yellow} />}
        <CarToken x={cx} y={cy} angle={ang} kind="threat" t={t} siren={false} />
        <StateBadge x={cx} y={cy} text={st.s.text} tone={st.s.tone} p={st.p} zoom={cam.scale} />
        {heroIn && <CarToken x={hero.x} y={hero.y} angle={hero.angle} kind="hero" t={t} />}
      </CityMap>
      <ChapterTag index={0} p={chapter} />
      <TermLabel term="vision cone" gloss="المجال اللي يشوف فيه" p={term} size={46} style={{ left: 540, top: 1150, translate: '-50% 0px' }} />
      {heroIn && bang > 0.01 && <StickerPill text="BANG" tone="yellow" p={bang} rotate={-8} size={40} style={{ left: hs.x - 70, top: hs.y - 150 }} />}
      <StickerPill text="ما شافكش… سمعك" tone="blue" p={notSeen} rotate={-3} size={54} icon={<SoundGlyph size={46} color="#F4F4F0" />} style={{ left: 540, top: 1180, translate: '-50% 0px' }} />
    </>
  );
};

/* ------------------------------------------------------------------ 6: the cones on the GTA 5 radar */

const RADAR_COPS: { x: number; y: number; a: number }[] = [
  { x: 960 + LANE, y: 1660, a: 0 },
  { x: 900, y: 1400 - LANE, a: 270 },
  { x: 1560 - LANE, y: 1900, a: 180 },
  { x: 1600, y: 1080 + LANE, a: 90 },
];
const HERO_6: [number, number][] = [[1240 + LANE, 2450], [1240 + LANE, 700]];

export const RadarMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s6, e6] = R(6);
  const cam = camLerp({ x: 1240, y: 1650, scale: 0.78 }, { x: 1240, y: 1640, scale: 0.62 }, ramp(t, s6, s6 + 0.8, EASE_IN_OUT));
  const hero = at(HERO_6, dist(t, E(6, 'heroSlips') - 0.8, 400));
  const tag = pop(t, E(6, 'radarTag'), fps, SPRING.pop);
  const tick = pop(t, E(6, 'safeTick'), fps, SPRING.pop);
  return (
    <>
      <CityMap cam={cam}>
        {RADAR_COPS.map((c, i) => {
          const a = c.a + 9 * Math.sin(t * 1.3 + i * 1.7);
          return (
            <React.Fragment key={i}>
              <VisionCone x={c.x} y={c.y} angle={a} length={420} spread={26} p={pop(t, s6 + 0.1 + i * 0.12, fps, SPRING.soft)} />
              <CarToken x={c.x} y={c.y} angle={a} kind="threat" t={t} siren={false} />
            </React.Fragment>
          );
        })}
        <CarToken x={hero.x} y={hero.y} angle={hero.angle} kind="hero" t={t} scale={1.25} />
      </CityMap>
      <div style={{ position: 'absolute', left: 540 - 330, top: 960 - 330, width: 660, height: 660, borderRadius: '50%', border: `5px solid ${L.ink}`, opacity: 0.18 * ramp(t, s6, s6 + 0.6) * (1 - ramp(t, e6 - 0.3, e6)) }} />
      <StickerPill text="RADAR · GTA 5" tone="ink" p={tag} rotate={-3} size={40} style={{ left: 540, top: 700, translate: '-50% 0px' }} />
      <StickerPill text="ما شافكش ✓" tone="green" p={tick} rotate={3} size={58} style={{ left: 540, top: 1190, translate: '-50% 0px' }} />
    </>
  );
};

/* ------------------------------------------------------------------ 9-10: GTA 5 memory = last known position */

const HERO_9: [number, number][] = [[1240 + LANE, 2247], [1240 + LANE, 1400 - LANE], [380 + LANE, 1400 - LANE], [380 + LANE, 900]];
const COP_9A: [number, number][] = [[1240 + LANE, 2697], [1240 + LANE, 1470]];
const COP_9B: [number, number][] = [[2400, 1400 - LANE], [1440, 1400 - LANE]];
const GHOST = { x: 1240 + LANE, y: 1395 };

export const LastKnownMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s9] = R(9);
  const away = E(10, 'heroAway');
  const cam = t < away
    ? camLerp({ x: 1150, y: 1900, scale: 1 }, { x: 1150, y: 1500, scale: 1 }, ramp(t, s9, E(9, 'ghostPin'), EASE_IN_OUT))
    : camLerp({ x: 1150, y: 1500, scale: 1 }, { x: 930, y: 1300, scale: 0.78 }, ramp(t, away, away + 1.3, EASE_IN_OUT));
  const hero = at(HERO_9, dist(t, s9, 330));
  const leave = ramp(t, E(10, 'backToPatrol'), E(10, 'backToPatrol') + 3);
  const copA0 = at(COP_9A, dist(t, s9, 330, E(9, 'ghostPin') + 0.4, 1.6));
  const copB0 = at(COP_9B, dist(t, E(9, 'ghostPin') + 0.3, 420, E(9, 'searchZone') - 0.5, 0.8));
  const searching = t >= E(9, 'searchZone') && t < E(10, 'backToPatrol');
  const sweep = searching ? 38 * Math.sin((t - E(9, 'searchZone')) * 2.2) : 0;
  const copA = { x: copA0.x, y: copA0.y - leave * 520, angle: copA0.angle + sweep };
  const copB = { x: copB0.x, y: copB0.y, angle: copB0.angle - sweep };
  const copBx = copB.x;
  const st = stateAt(t, fps, [
    [s9, CHASE],
    [E(9, 'ghostPin') + 0.25, HUH],
    [E(9, 'searchZone'), SEARCH],
    [E(10, 'backToPatrol'), PATROL],
  ]);
  const ghost = pop(t, E(9, 'ghostPin'), fps, SPRING.pop);
  const erase = ramp(t, E(10, 'eraseSweep'), E(10, 'eraseSweep') + 0.6);
  const zone = pop(t, E(9, 'searchZone'), fps, SPRING.pop) * (1 - erase);
  const chapter = pop(t, E(9, 'chapterPill'), fps, SPRING.pop) * (1 - ramp(t, E(9, 'chapterPill') + 2.6, E(9, 'chapterPill') + 3));
  const term = window01(t, E(9, 'term'), E(9, 'searchZone') + 1.2, 0.15, 0.3);
  const clock = pop(t, E(10, 'clock'), fps, SPRING.pop) * (1 - erase);
  const wiped = pop(t, E(10, 'eraseSweep') + 0.3, fps, SPRING.snappy);
  const siren = t < E(9, 'ghostPin') + 0.25;
  const gs = toScreen(cam, GHOST.x, GHOST.y);
  return (
    <>
      <CityMap cam={cam}>
        <ZoneOverlay x={GHOST.x - 230} y={GHOST.y - 210} w={460} h={420} label="يقلب هنا" p={zone} pulse={pulse(t, 6)} />
        <GhostCar x={GHOST.x} y={GHOST.y} angle={0} p={ghost} fade={erase} zoom={cam.scale} />
        <VisionCone x={copA.x} y={copA.y} angle={copA.angle} length={380} p={1} />
        <VisionCone x={copB.x} y={copB.y} angle={copB.angle} length={380} p={ramp(t, E(9, 'ghostPin') + 0.3, E(9, 'ghostPin') + 0.9)} />
        <CarToken x={copA.x} y={copA.y} angle={copA.angle} kind="threat" t={t} siren={siren || searching} />
        <CarToken x={copBx} y={copB.y} angle={copB.angle} kind="threat" t={t} siren={searching} />
        <StateBadge x={copA.x} y={copA.y} text={st.s.text} tone={st.s.tone} p={st.p} zoom={cam.scale} />
        {t > E(9, 'ghostPin') + 0.3 && <StateBadge x={copBx} y={copB.y} text={st.s.text} tone={st.s.tone} p={st.p} zoom={cam.scale} />}
        <CarToken x={hero.x} y={hero.y} angle={hero.angle} kind="hero" t={t} scale={t > away ? 1.25 : 1} />
      </CityMap>
      <ChapterTag index={2} p={chapter} />
      <TermLabel term="last known position" gloss="آخر بلاصة شافك فيها" p={term} size={42} style={{ left: 540, top: 1205, translate: '-50% 0px' }} />
      {clock > 0.01 && (
        <div style={{ position: 'absolute', left: gs.x - 90, top: gs.y + 190, opacity: Math.min(1, clock * 3), scale: `${0.6 + 0.4 * clock}` }}>
          <StickerPill text="مدة…" tone="ink" p={1} rotate={-4} size={44} icon={<ClockIcon size={42} color="#F4F4F0" hand={(t - E(10, 'clock')) * 2} />} style={{ left: 0, top: 0 }} />
        </div>
      )}
      <StickerPill text="كلش يتمسح" tone="red" p={wiped} rotate={-4} size={60} style={{ left: 540, top: 1180, translate: '-50% 0px' }} />
    </>
  );
};

/* ------------------------------------------------------------------ 12 and 15: HUD close-ups over a veiled map */

export const HudCloseMap: React.FC = () => {
  const { t, fps } = useClock();
  const s12 = R(12);
  const s15 = R(15);
  const is15 = t >= s15[0];
  const cam: Cam = is15 ? { x: 1240, y: 1500, scale: 1.1 } : { x: 1240, y: 1640 - (t - s12[0]) * 6, scale: 1.05 };
  const link = ramp(t, E(12, 'policeLink'), E(12, 'policeLink') + 0.7, EASE_IN_OUT);
  const copS = { x: 540, y: 1130 };
  const noMatch = pop(t, E(15, 'noMatch'), fps, SPRING.pop);
  const huh = pop(t, E(15, 'noMatch') - 0.2, fps, SPRING.pop);
  return (
    <>
      <CityMap cam={cam} veil={0.55}>
        {!is15 && <CarToken x={1240 + LANE} y={1600} angle={0} kind="hero" t={t} />}
      </CityMap>
      {!is15 && link > 0 && (
        <>
          <DrawPath d={`M ${copS.x} ${copS.y - 70} L ${copS.x} 770`} p={link} dashed color={A.blue} width={6} arrow />
          <div style={{ position: 'absolute', left: copS.x, top: copS.y, width: 0, height: 0, scale: '1.6', opacity: Math.min(1, link * 3) }}>
            <CarToken x={0} y={0} angle={0} kind="threat" t={t} />
          </div>
          <StickerPill text="البوليس يعرف" tone="blue" p={pop(t, E(12, 'policeLink') + 0.4, fps, SPRING.pop)} rotate={-3} size={44} style={{ left: copS.x + 70, top: copS.y - 40 }} />
        </>
      )}
      {is15 && (
        <>
          <div style={{ position: 'absolute', left: copS.x, top: copS.y + 20, width: 0, height: 0, scale: '1.6' }}>
            <CarToken x={0} y={0} angle={0} kind="threat" t={t} siren={false} />
          </div>
          <StateBadge x={copS.x} y={copS.y + 20} text="?" tone="yellow" p={huh} dy={100} />
          <StickerPill text="ما يعرفكش" tone="green" p={noMatch} rotate={-3} size={56} style={{ left: 540, top: 1230, translate: '-50% 0px' }} />
        </>
      )}
    </>
  );
};

/* ------------------------------------------------------------------ 14: the file survives, same car = recognised */

const HERO_14: [number, number][] = [[1240 + LANE, 2350], [1240 + LANE, 300]];
const COP_14 = { x: 1580, y: 1760 - LANE };
const COP_14_PATH: [number, number][] = [[1580, 1760 - LANE], [1240 + LANE, 1760 - LANE], [1240 + LANE, 300]];

const heroD14 = (t: number) => {
  const s = R(14)[0];
  const c = E(14, 'coneCatches');
  const g = E(14, 'chaseAgain');
  if (t < c) return 200 * (t - s);
  if (t < g) return 200 * (c - s) + 90 * (t - c);
  return 200 * (c - s) + 90 * (g - c) + 260 * (t - g);
};

export const RecognizeMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s14] = R(14);
  const hero = at(HERO_14, heroD14(t));
  const chase = E(14, 'chaseAgain');
  const cop = t < chase ? { ...COP_14, angle: 270 } : at(COP_14_PATH, dist(t, chase, 330));
  const cam: Cam = { x: 1350, y: hero.y + 110, scale: 1 };
  const inCone = t >= E(14, 'coneCatches') - 0.4;
  const match = E(14, 'match');
  const cmp = E(14, 'compare');
  const scan = window01(t, cmp, match + 0.2, 0.2, 0.2);
  const st = stateAt(t, fps, [
    [s14, PATROL],
    [cmp, HUH],
    [chase, CHASE],
  ]);
  const calm = pop(t, E(14, 'calmDrive'), fps, SPRING.pop) * (1 - ramp(t, E(14, 'coneCatches'), E(14, 'coneCatches') + 0.3));
  const known = pop(t, match, fps, SPRING.snappy);
  const hs = toScreen(cam, hero.x, hero.y);
  return (
    <>
      <CityMap cam={cam} tints={[{ x1: 1240 + LANE, y1: 1760, x2: 1240 + LANE, y2: 400, color: A.red, p: ramp(t, chase, chase + 1.4, EASE_IN_OUT), opacity: 0.35 }]}>
        <VisionCone x={cop.x} y={cop.y} angle={cop.angle} length={400} spread={22} p={1} pulse={inCone ? pulse(t, 8) : 0} alert={t >= match ? 1 : 0} />
        {scan > 0 && <Ping x={hero.x} y={hero.y} u={((t - cmp) % 0.8) / 0.8} size={260} color={A.blue} />}
        <CarToken x={cop.x} y={cop.y} angle={cop.angle} kind="threat" t={t} siren={t >= chase} />
        <StateBadge x={cop.x} y={cop.y} text={st.s.text} tone={st.s.tone} p={st.p} zoom={cam.scale} />
        <CarToken x={hero.x} y={hero.y} angle={hero.angle} kind="hero" t={t} />
      </CityMap>
      <StickerPill text="0 نجوم… نجيت؟" tone="green" p={calm} rotate={-3} size={48} style={{ left: 540, top: 1200, translate: '-50% 0px' }} />
      {scan > 0 && (
        <div style={{ position: 'absolute', left: hs.x + 60, top: hs.y - 30, opacity: scan }}>
          <Mono size={24} color={L.ink} style={{ background: A.blue, color: '#F4F4F0', padding: '6px 12px', borderRadius: 10, border: `3px solid ${L.ink}` }}>
            COMPARE…
          </Mono>
        </div>
      )}
      <Stamp text="يعرفك" p={known} size={86} rotate={-10} style={{ left: 540, top: 1190, translate: '-50% -50%' }} />
    </>
  );
};

/* ------------------------------------------------------------------ 16: witnesses */

const NPC = { x: 1172, y: 1720 };
const HERO_16 = { x: 1240 + LANE, y: 1560 };
const COP_16 = { x: 1560 + LANE, y: 1290 };

export const WitnessMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s16] = R(16);
  const cam: Cam = { x: 1260, y: 1560 - (t - s16) * 8, scale: 1.1 };
  const tag = pop(t, E(16, 'witnessTag'), fps, SPRING.pop) * (1 - ramp(t, E(16, 'npc') + 1.4, E(16, 'npc') + 1.8));
  const npc = pop(t, E(16, 'npc'), fps, SPRING.pop);
  const trouble = E(16, 'trouble');
  const call = ramp(t, E(16, 'callLine'), E(16, 'callLine') + 0.8, EASE_IN_OUT);
  const phone = pop(t, E(16, 'callLine') - 0.1, fps, SPRING.pop);
  const pin = pop(t, E(16, 'pinAppears'), fps, SPRING.pop);
  const stamp = pop(t, E(16, 'stamp'), fps, SPRING.snappy);
  const st = stateAt(t, fps, [
    [s16, PATROL],
    [E(16, 'pinAppears'), SEARCH],
  ]);
  const ns = toScreen(cam, NPC.x, NPC.y);
  return (
    <>
      <CityMap cam={cam}>
        <VisionCone x={COP_16.x} y={COP_16.y} angle={0} length={380} p={1} />
        {t >= trouble && [0, 0.35, 0.7].map((o) => <Ping key={o} x={HERO_16.x} y={HERO_16.y} u={(t - trouble - o) / 0.9} size={300} color={A.red} />)}
        {call > 0 && (
          <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
            <line x1={NPC.x} y1={NPC.y} x2={NPC.x + (COP_16.x - NPC.x) * call} y2={NPC.y + (COP_16.y - NPC.y) * call} stroke={A.blue} strokeWidth={7} strokeDasharray="18 14" strokeLinecap="round" />
          </svg>
        )}
        <CarToken x={COP_16.x} y={COP_16.y} angle={0} kind="threat" t={t} siren={t >= E(16, 'pinAppears')} />
        <StateBadge x={COP_16.x} y={COP_16.y} text={st.s.text} tone={st.s.tone} p={st.p} zoom={cam.scale} />
        <CarToken x={HERO_16.x} y={HERO_16.y} angle={0} kind="hero" t={t} />
        <GhostCar x={HERO_16.x} y={HERO_16.y} angle={0} p={pin} zoom={cam.scale} />
        <DotToken x={NPC.x} y={NPC.y} kind="neutral" size={78} p={npc}>
          <UserGlyph size={44} />
        </DotToken>
      </CityMap>
      <StickerPill text="الشهود" tone="ink" p={tag} rotate={-3} size={52} style={{ left: 540, top: 700, translate: '-50% 0px' }} />
      {npc > 0.01 && (
        <div style={{ position: 'absolute', left: ns.x - 150, top: ns.y - 30, opacity: Math.min(1, npc * 3) }}>
          <Mono size={24} style={{ background: L.surface, padding: '6px 12px', borderRadius: 10, border: `3px solid ${L.ink}` }}>
            NPC
          </Mono>
        </div>
      )}
      {phone > 0.01 && (
        <div style={{ position: 'absolute', left: ns.x - 40, top: ns.y - 150, width: 80, height: 80, borderRadius: '50%', background: A.blue, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, phone * 3), scale: `${0.5 + 0.5 * phone}`, rotate: `${Math.sin(t * 18) * 8 * (1 - ramp(t, E(16, 'callLine') + 1, E(16, 'callLine') + 1.6))}deg` }}>
          <CallGlyph size={44} color="#F4F4F0" />
        </div>
      )}
      <Stamp text="من غير ما يشوفك" p={stamp} size={64} rotate={-6} style={{ left: 540, top: 790, translate: '-50% -50%' }} />
    </>
  );
};
