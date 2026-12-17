import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BrainIcon } from '../../../components/Icons';
import { Mono, Stamp, StickerPill } from '../../../components/Labels';
import { TermLabel } from '../../../components/Web';
import { CityMap, type Cam } from '../../../components/world/CityMap';
import { CoastalMode } from '../../../components/world/Coastal';
import { LodRings, NpcToken, PoolBin, StopwatchGlyph } from '../../../components/world/GameAi';
import { GhostCar, VisionCone } from '../../../components/world/Sensors';
import { CarToken, Ping } from '../../../components/world/Tokens';
import { arabic, mono } from '../../../fonts';
import { mix, pop, ramp, useClock, window01 } from '../../../lib/time';
import { EASE_IN_OUT, SPRING, theme } from '../../../theme';
import { world } from '../../../theme-world';
import { E, R } from '../tl';
import { CROWD, LANE, Pill, camLerp, look, toScreen, turn } from './common';

const L = theme.light;
const A = theme.accent;
const HERO_LOOK = { face: '#E8C9A8', shirt: A.yellow, hair: L.ink };

/* ------------------------------------------------------------------ 1 + 15: turn around, the NPC is gone */

const HX = 960 - LANE;
const HY0 = 2300;
const HOOK_SPEED = 70;

type VanishTimes = { t0: number; pass: number; ghost: number; turnAt: number; puff: number; q: number };

const VanishShot: React.FC<{ t: number; fps: number; v: VanishTimes; children?: React.ReactNode; ring?: number }> = ({ t, fps, v, children, ring = 0 }) => {
  const tt = t - v.t0;
  const heroY = HY0 - HOOK_SPEED * tt;
  const cam: Cam = { x: 960, y: heroY - 40, scale: 1.35 };
  // the NPC walks down the other lane and passes you at `pass`
  const npcSpeed = 170;
  const stopAt = v.ghost - v.t0;
  const npcT = Math.min(tt, stopAt);
  const npcY = HY0 - HOOK_SPEED * (v.pass - v.t0) + npcSpeed * (npcT - (v.pass - v.t0));
  const coneAng = turn(0, 180, ramp(t, v.turnAt, v.turnAt + 0.7, EASE_IN_OUT));
  const ghost = ramp(t, v.ghost, v.ghost + 0.3);
  const puff = ramp(t, v.puff, v.puff + 0.35);
  const npc = look('hook');
  const q = pop(t, v.q, fps, SPRING.pop);
  const ns = toScreen(cam, HX + 2 * LANE, npcY);
  return (
    <>
      <CityMap cam={cam} seed={11}>
        {ring > 0 && <LodRings x={HX} y={heroY} rings={[{ r: 300, label: '', p: ring }]} zoom={cam.scale} />}
        <VisionCone x={HX} y={heroY} angle={coneAng} length={360} spread={30} p={pop(t, v.t0 - 0.5, fps, SPRING.soft)} />
        <NpcToken x={HX + 2 * LANE} y={npcY} {...npc} ghost={ghost} p={1 - puff} zoom={cam.scale} />
        {t >= v.puff && <Ping x={HX + 2 * LANE} y={npcY} u={(t - v.puff) / 0.6} size={160} color={A.red} />}
        <NpcToken x={HX} y={heroY} {...HERO_LOOK} kind="hero" size={74} />
      </CityMap>
      {q > 0.01 && (
        <div style={{ position: 'absolute', left: ns.x - 40, top: ns.y - 60, width: 80, textAlign: 'center', fontFamily: arabic, fontWeight: 900, fontSize: 110, color: A.red, opacity: Math.min(1, q * 3), scale: `${0.5 + 0.5 * q}` }}>
          ؟
        </div>
      )}
      {children}
    </>
  );
};

export const HookMap: React.FC = () => {
  const { t, fps } = useClock();
  const [, e1] = R(1);
  const v: VanishTimes = { t0: 0, pass: 0.55, ghost: E(1, 'turnAway') - 0.2, turnAt: E(1, 'turnAway'), puff: E(1, 'npcPuff'), q: E(1, 'qMark') };
  const hook = 1 - ramp(t, e1 - 0.3, e1);
  return (
    <VanishShot t={t} fps={fps} v={v}>
      <StickerPill text="دور… يغبّر 👀" tone="yellow" p={t < 0.05 ? 1 : 1 + 0.04 * Math.sin(t * 6) * (1 - ramp(t, 2, 3))} rotate={-3} size={82} style={{ left: 540, top: 1170, translate: '-50% 0px', opacity: hook }} />
      <Img src={staticFile('gta6-npcs/images/gta6-logo.png')} style={{ position: 'absolute', left: 90, top: 470, height: 110, opacity: hook }} />
    </VanishShot>
  );
};

export const CallbackMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s] = R(15);
  const puffAt = E(15, 'npcPuff');
  const v: VanishTimes = { t0: s - 3.2, pass: s - 2.6, ghost: puffAt - 0.6, turnAt: puffAt - 0.75, puff: puffAt, q: puffAt + 0.3 };
  const labels = ['culling', 'pooling', 'LOD'];
  const wink = pop(t, E(15, 'wink'), fps, SPRING.pop);
  return (
    <VanishShot t={t} fps={fps} v={v} ring={ramp(t, puffAt, puffAt + 0.6)}>
      {labels.map((l, i) => (
        <Pill key={l} text={l} x={540 + (i - 1) * 250} y={1250} p={pop(t, E(15, 'labelsOn') + i * 0.12, fps, SPRING.pop)} tone="blue" size={40} />
      ))}
      <StickerPill text="دروك تعرف علاش 😉" tone="yellow" p={wink} rotate={-3} size={72} style={{ left: 540, top: 760, translate: '-50% 0px' }} />
    </VanishShot>
  );
};

/* ------------------------------------------------------------------ 2: the camera test on a red car */

export const CameraTestMap: React.FC = () => {
  const { t, fps } = useClock();
  const [s2] = R(2);
  const heroY = HY0 - HOOK_SPEED * s2;
  const cam = camLerp({ x: 960, y: heroY - 40, scale: 1.35 }, { x: 960, y: heroY - 170, scale: 1.05 }, ramp(t, s2, s2 + 1.2, EASE_IN_OUT));
  const car = { x: 960 + LANE, y: heroY - 330 };
  const toCar = ramp(t, E(2, 'try') + 0.2, E(2, 'redCar'), EASE_IN_OUT);
  const away = ramp(t, E(2, 'turn'), E(2, 'turn') + 0.5, EASE_IN_OUT);
  const back = ramp(t, E(2, 'turnBack'), E(2, 'turnBack') + 0.5, EASE_IN_OUT);
  const ang = turn(turn(turn(180, 0, toCar), 180, away), 0, back);
  const lit = window01(t, E(2, 'redCar'), E(2, 'turn'), 0.2, 0.2);
  const ghost = ramp(t, E(2, 'turn') + 0.45, E(2, 'turn') + 0.7);
  const steps = [
    { text: 'شوف', at: E(2, 'redCar') },
    { text: 'دور', at: E(2, 'turn') },
    { text: 'ارجع', at: E(2, 'turnBack') },
  ];
  const chipsP = pop(t, E(2, 'try'), fps, SPRING.pop);
  const gone = pop(t, E(2, 'gone'), fps, SPRING.pop);
  const notBug = pop(t, E(2, 'notBug'), fps, SPRING.snappy);
  const trick = pop(t, E(2, 'trick'), fps, SPRING.pop);
  const cs = toScreen(cam, car.x, car.y);
  const tease = ramp(t, E(2, 'budgetTease'), E(2, 'budgetTease') + 0.7, EASE_IN_OUT);
  const teaseP = pop(t, E(2, 'budgetTease') - 0.3, fps, SPRING.pop);
  return (
    <>
      <CityMap cam={cam} seed={11}>
        <VisionCone x={HX} y={heroY} angle={ang} length={380} spread={28} pulse={lit} />
        {ghost < 1 && <CarToken x={car.x} y={car.y} angle={0} kind="threat" siren={false} opacity={1 - ghost} />}
        <GhostCar x={car.x} y={car.y} angle={0} p={ghost} zoom={cam.scale} />
        {lit > 0.01 && <Ping x={car.x} y={car.y} u={((t - E(2, 'redCar')) * 1.4) % 1} size={200} color={A.blue} />}
        <NpcToken x={HX} y={heroY} {...HERO_LOOK} kind="hero" size={74} />
      </CityMap>
      {/* the three steps */}
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', gap: 22, opacity: Math.min(1, chipsP * 3) * (1 - ramp(t, E(2, 'notBug') - 0.2, E(2, 'notBug'))) }}>
        {steps.map((s, i) => {
          const on = t >= s.at;
          return (
            <div key={i} style={{ padding: '14px 30px 6px', borderRadius: 999, background: on ? A.yellow : L.surface, border: `3px ${on ? 'solid' : 'dashed'} ${L.ink}`, fontFamily: arabic, fontWeight: 800, fontSize: 46, color: L.ink, scale: on ? `${0.9 + 0.1 * pop(t, s.at, fps, SPRING.pop)}` : '0.9', boxShadow: on ? theme.shadow.card : 'none' }}>
              {i + 1}. {s.text}
            </div>
          );
        })}
      </div>
      <Pill text="راحت!" x={cs.x} y={cs.y - 110} p={gone * (1 - ramp(t, E(2, 'notBug') + 0.6, E(2, 'notBug') + 0.9))} tone="red" size={46} rotate={-4} />
      <Stamp text="ماشي bug" p={notBug} size={86} rotate={-8} style={{ left: 540, top: 1180, translate: '-50% -50%' }} />
      <StickerPill text="حيلة ✓" tone="green" p={trick} rotate={3} size={64} style={{ left: 540, top: 1290, translate: '-50% 0px' }} />
      {teaseP > 0.01 && (
        <div style={{ position: 'absolute', left: 540 - 60, top: mix(780, 440, tease), width: 120, height: 120, borderRadius: '50%', background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, teaseP * 3) * (1 - ramp(t, R(2)[1] - 0.25, R(2)[1])), scale: `${mix(1, 0.6, tease)}` }}>
          <StopwatchGlyph size={78} hand={t * 0.8} />
        </div>
      )}
    </>
  );
};

/* ------------------------------------------------------------------ 4: 10,000 NPCs, 100 ms, lag */

const CrowdLayer: React.FC<{ t: number; from: number; dur: number; fade?: number; scale: number }> = ({ t, from, dur, fade = 0, scale }) => {
  const coastal=React.useContext(CoastalMode);
  if(fade>=1)return null;
  if(coastal)return <svg width="2400" height="3600" style={{position:'absolute',opacity:1-fade}}>
    {CROWD.map((c,i)=>{
      const p=ramp(t,from+i*dur/CROWD.length,from+i*dur/CROWD.length+.15);
      const d=c.v*t;
      const x=c.vertical?c.x:100+((c.x+d+4300)%2200);
      const y=c.vertical?200+((c.y+d+6200)%3200):c.y;
      return p>0&&<g key={i} transform={`translate(${x} ${y}) scale(${p/scale})`}>
        <rect x="-8" y="-1" width="16" height="12" rx="5" stroke={L.ink} strokeWidth="2" fill={c.c}/>
        <circle cy="-5" r="6" stroke={L.ink} strokeWidth="2" fill={i%2?'#edc59a':'#b87e5f'}/>
      </g>;
    })}
  </svg>;
  return (
  <>
    {CROWD.map((c, i) => {
      const on = ramp(t, from + (i / CROWD.length) * dur, from + (i / CROWD.length) * dur + 0.15);
      if (on <= 0.01) return null;
      const d = c.v * t;
      const r = 22 / Math.max(scale, 0.5);
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: (c.vertical ? c.x : c.x + d) - r / 2,
            top: (c.vertical ? c.y + d : c.y) - r / 2,
            width: r,
            height: r,
            borderRadius: '50%',
            background: c.c,
            border: `${2.5 / Math.max(scale, 0.5)}px solid ${L.ink}`,
            opacity: on * (1 - fade),
          }}
        />
      );
    })}
  </>
);

};
export const OverloadMap: React.FC = () => {
  const { t: t0, fps } = useClock();
  const st = E(4, 'stutter');
  // lag: after `stutter` the picture only updates every ~0.33 s
  const t = t0 >= st ? st + Math.floor((t0 - st) / 0.34) * 0.34 : t0;
  const [s4] = R(4);
  const one = { x: 1240 + LANE, y: 1760 - LANE - 2 };
  const cam = camLerp({ x: 1240, y: 1700, scale: 1.25 }, { x: 1200, y: 1800, scale: 0.56 }, ramp(t, E(4, 'crowdFill') - 0.2, E(4, 'crowdFill') + 1.4, EASE_IN_OUT));
  const assume = pop(t0, E(4, 'assume'), fps, SPRING.pop);
  const oneP = pop(t, E(4, 'oneNpc'), fps, SPRING.pop);
  const costTag = t >= E(4, 'cost001') ? '0.01 ms' : 'NPC';
  const count = Math.round(mix(1, 10000, ramp(t, E(4, 'crowdFill'), E(4, 'budgetRise'))));
  const countP = pop(t, E(4, 'crowdFill'), fps, SPRING.pop);
  const over = pop(t, E(4, 'ms100'), fps, SPRING.snappy);
  const lag = pop(t0, E(4, 'lagStamp'), fps, SPRING.snappy);
  const freeze = t0 >= st ? 1 : 0;
  return (
    <>
      <CityMap cam={cam} seed={11}>
        <CrowdLayer t={t} from={E(4, 'crowdFill')} dur={1.3} scale={cam.scale} />
        <NpcToken x={one.x} y={one.y} {...look('one')} p={oneP} tag={costTag} tagTone={t >= E(4, 'cost001') ? 'yellow' : 'ink'} zoom={cam.scale} size={70} />
      </CityMap>
      <StickerPill text="نقولو" tone="red" p={assume * (1 - ramp(t0, E(4, 'crowdFill') - 0.3, E(4, 'crowdFill')))} rotate={-5} size={48} style={{ left: 540, top: 740, translate: '-50% 0px' }} />
      {countP > 0.01 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center', opacity: Math.min(1, countP * 3) }}>
          <div style={{ padding: '10px 30px', borderRadius: 20, background: L.ink, color: '#F4F4F0', border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, fontFamily: mono, fontWeight: 800, fontSize: 54 }}>
            {count.toLocaleString('en-US')} NPC
          </div>
        </div>
      )}
      <StickerPill text="100 ms > 33 ms" tone="red" p={over} rotate={-3} size={58} style={{ left: 540, top: 740, translate: '-50% 0px' }} />
      {freeze > 0 && <div style={{ position: 'absolute', left: 60, top: 1150, fontFamily: mono, fontWeight: 800, fontSize: 30, color: A.red, opacity: Math.sin(t0 * 20) > 0 ? 1 : 0.3 }}>● LAG</div>}
      <Stamp text="يقطع" p={lag} size={110} rotate={-10} style={{ left: 540, top: 1000, translate: '-50% -50%' }} />
    </>
  );
};

/* ------------------------------------------------------------------ 5-7: culling ring, the city builds in front, recycling */

const CULL_SPEED = 95;
const CULL_Y0 = 2700;
const RING = 300;
/** candidate NPC spots along the roads around the walk */
const SPOTS = (() => {
  const out: { x: number; y: number; k: number }[] = [];
  let k = 0;
  for (const x of [700 + LANE, 960 + LANE + 18, 1240 - LANE]) for (let y = 500; y <= 2900; y += 130) out.push({ x: x + ((k * 37) % 30) - 15, y: y + ((k * 53) % 60), k: k++ });
  for (const y of [760, 1080, 1400, 1760, 2100, 2460, 2800]) for (let x = 600; x <= 1340; x += 120) out.push({ x: x + ((k * 29) % 40), y: y + LANE * ((k % 2) * 2 - 1), k: k++ });
  return out;
})();

export const CullingMap: React.FC = () => {
  const coastal=React.useContext(CoastalMode);
  const { t, fps } = useClock();
  const [s5] = R(5);
  const [s6] = R(6);
  const [s7, e7] = R(7);
  const [s8] = R(8);
  const heroY = CULL_Y0 - CULL_SPEED * Math.max(0, t - s5);
  const cam: Cam = { x: 960, y: heroY - 60, scale: 0.9 };
  const hs = toScreen(cam, HX, heroY);
  const empty = ramp(t, E(5, 'emptyCity'), E(5, 'emptyCity') + 0.8);
  const ringP = ramp(t, E(5, 'ring'), E(5, 'ring') + 0.9, EASE_IN_OUT);
  const R0 = RING * ringP;
  const chapter = pop(t, E(5, 'chapterPill'), fps, SPRING.pop) * (1 - ramp(t, E(5, 'ring') - 0.3, E(5, 'ring')));
  const front = pop(t, E(5, 'spawnFront'), fps, SPRING.pop) * (1 - ramp(t, E(5, 'term') - 0.2, E(5, 'term')));
  const backTag = pop(t, E(5, 'deleteBack'), fps, SPRING.pop) * (1 - ramp(t, E(5, 'term') - 0.2, E(5, 'term')));
  const term = pop(t, E(5, 'term'), fps, SPRING.pop) * (1 - ramp(t, s6 - 0.2, s6));
  // 6: everything outside the ring is "not built"
  const veil = ramp(t, E(6, 'buildAhead') - 0.4, E(6, 'buildAhead') + 0.3) * (1 - ramp(t, s7 + 0.6, s7 + 1.2)) * 0.82;
  const buildP = pop(t, E(6, 'buildAhead'), fps, SPRING.pop) * (1 - ramp(t, s7 - 0.2, s7));
  const tearP = pop(t, E(6, 'tearBehind'), fps, SPRING.pop) * (1 - ramp(t, s7 - 0.2, s7));
  const stamp = pop(t, E(6, 'stamp'), fps, SPRING.snappy) * (1 - ramp(t, s7 - 0.2, s7));
  // 7: churn costs, then follow #07 into the pool and back out with new clothes
  const ticks = window01(t, E(7, 'costTicks'), E(7, 'chapterPill'), 0.1, 0.3);
  const chapter2 = pop(t, E(7, 'chapterPill'), fps, SPRING.pop) * (1 - ramp(t, E(7, 'sameNpc') - 0.3, E(7, 'sameNpc')));
  const poolP = pop(t, E(7, 'sameNpc'), fps, SPRING.pop);
  const sameTag = pop(t, E(7, 'sameNpc'), fps, SPRING.pop);
  const POOL = { x: 840, y: 1180 };
  const behind = { x: hs.x + 10, y: hs.y + 210 };
  const front7 = { x: hs.x, y: hs.y - 150 };
  const into = ramp(t, E(7, 'intoPool'), E(7, 'intoPool') + 0.45, EASE_IN_OUT);
  const outP = ramp(t, E(7, 'outFront'), E(7, 'outFront') + 0.55, EASE_IN_OUT);
  const manP = pop(t, E(7, 'manBehind'), fps, SPRING.pop);
  const pos = t < E(7, 'outFront') ? { x: mix(behind.x, POOL.x, into), y: mix(behind.y, POOL.y, into) } : { x: mix(POOL.x, front7.x, outP), y: mix(POOL.y, front7.y, outP) };
  const inPool = t >= E(7, 'intoPool') + 0.4 && t < E(7, 'outFront');
  const face = t >= E(7, 'newFace') ? '#8D5B3F' : '#F1D7BD';
  const shirt = t >= E(7, 'newShirt') ? '#474648' : A.blue;
  const hair = t >= E(7, 'newFace') ? '#B98A4E' : L.ink;
  const swapPop = Math.max(window01(t, E(7, 'newFace'), E(7, 'newFace') + 0.4, 0.05, 0.3), window01(t, E(7, 'newShirt'), E(7, 'newShirt') + 0.4, 0.05, 0.3));
  const leaving = t >= s8;
  return (
    <>
      <CityMap cam={cam} seed={11}>
        <CrowdLayer t={t} from={s5 - 5} dur={0.01} fade={empty} scale={cam.scale} />
        {ringP > 0 && <LodRings x={HX} y={heroY} rings={[{ r: R0 || 1, label: t < s6 ? 'دايرة حداك' : '', p: ringP }]} zoom={cam.scale} />}
        {ringP > 0.2 &&
          SPOTS.map((spot) => {
            const s=coastal?{...spot,x:spot.k<57?spot.x:spot.x+24*Math.sin(spot.k+t),
              y:spot.k<57?spot.y+32*Math.sin(spot.k+t*.82):spot.y}:spot;
            if(coastal && ((s.k>=57&&[700,960,1240].some(x=>Math.abs(x-s.x)<66)) ||
              (s.k<57&&s.x>950&&s.x<1050&&s.k%2===1)))return null;
            const d = Math.hypot(s.x - HX, s.y - heroY);
            const vis = Math.max(0, Math.min(1, (R0 - d) / 50));
            const isBehind = s.y > heroY;
            const ghost = isBehind ? Math.max(0, Math.min(1, (d - (R0 - 70)) / 50)) * Math.max(0, Math.min(1, (R0 + 110 - d) / 50)) : 0;
            if (vis <= 0.01 && ghost <= 0.01) return null;
            // 7: the man followed into the pool is drawn in screen space, hide his map twin
            return <NpcToken key={s.k} x={s.x} y={s.y} {...look(s.k)} size={60} p={Math.max(vis, ghost * 0.9)} ghost={ghost} zoom={cam.scale} />;
          })}
        <NpcToken x={HX} y={heroY} {...HERO_LOOK} kind="hero" size={74} />
      </CityMap>
      {veil > 0 && (
        <AbsoluteFill
          style={{
            background: world.map.ground,
            opacity: veil,
            WebkitMaskImage: `radial-gradient(circle ${R0 * cam.scale + 6}px at ${hs.x}px ${hs.y}px, transparent 96%, black 100%)`,
            maskImage: `radial-gradient(circle ${R0 * cam.scale + 6}px at ${hs.x}px ${hs.y}px, transparent 96%, black 100%)`,
          }}
        />
      )}
      <Pill text="1 · culling" x={540} y={1340} p={chapter} tone="yellow" size={46} />
      <Pill text="قدامك: يتصور" x={hs.x + 250} y={hs.y - RING * cam.scale - 10} p={front} tone="green" size={38} rotate={3} />
      <Pill text="موراك: يتمسح" x={hs.x - 200} y={hs.y + RING * cam.scale + 30} p={backTag} tone="red" size={38} rotate={-3} />
      <TermLabel term="culling" gloss="غير الناس اللي حداك" p={term} size={46} style={{ left: 540, top: 1310, translate: '-50% 0px' }} />
      <Pill text="تتبنى قدامك" x={540} y={hs.y - RING * cam.scale - 10} p={buildP} tone="green" size={42} />
      <Pill text="وتتهدم موراك" x={540} y={hs.y + RING * cam.scale + 34} p={tearP} tone="red" size={42} />
      {/* 7 */}
      {ticks > 0.01 &&
        [0, 1, 2, 3].map((i) => {
          const u = ((t - E(7, 'costTicks')) * 0.9 + i * 0.25) % 1;
          return (
            <div key={i} style={{ position: 'absolute', left: hs.x + (i % 2 ? 170 : -260), top: mix(hs.y + 60 - i * 40, 560, u), fontFamily: mono, fontWeight: 800, fontSize: 28, color: A.red, opacity: ticks * (1 - u) }}>
              +ms
            </div>
          );
        })}
      <Pill text="2 · pooling" x={540} y={1340} p={chapter2} tone="yellow" size={46} />
      {!leaving && <PoolBin x={POOL.x} y={POOL.y} p={poolP} count={3} glow={Math.max(window01(t, E(7, 'intoPool'), E(7, 'intoPool') + 0.8), window01(t, E(7, 'outFront') - 0.1, E(7, 'outFront') + 0.6))} w={190} h={140} />}
      <Pill text="نفس الـ NPC" x={540} y={1340} p={sameTag * (1 - ramp(t, e7 - 0.2, e7))} tone="ink" size={44} />
      {manP > 0.01 && !inPool && (
        <NpcToken x={pos.x} y={pos.y} face={face} shirt={shirt} hair={hair} size={78 * (1 + 0.15 * swapPop)} p={manP * (t < E(7, 'outFront') ? 1 - 0.6 * into : 0.4 + 0.6 * outP)} tag="#07" tagTone="red" />
      )}
      {t >= E(7, 'newFace') && <Pill text="وجه جديد" x={front7.x + 210} y={front7.y} p={pop(t, E(7, 'newFace'), fps, SPRING.pop)} tone="ink" size={34} rotate={4} />}
      {t >= E(7, 'newShirt') && <Pill text="حوايج أخرى" x={front7.x - 210} y={front7.y} p={pop(t, E(7, 'newShirt'), fps, SPRING.pop)} tone="ink" size={34} rotate={-4} />}
    </>
  );
};

/* ------------------------------------------------------------------ 11: LOD for buildings, then for the brain */

const LOD_HERO = { x: HX, y: 1400 };

export const LodMap: React.FC = () => {
  const coastal=React.useContext(CoastalMode);
  const { t, fps } = useClock();
  const [s11, e11] = R(11);
  const cam = camLerp({ x: 1100, y: 1330, scale: 0.8 }, { x: LOD_HERO.x, y: LOD_HERO.y - 20, scale: 0.46 }, ramp(t, E(11, 'zoomOut'), E(11, 'zoomOut') + 1.3, EASE_IN_OUT));
  const hs = toScreen(cam, LOD_HERO.x, LOD_HERO.y);
  const far = { x: 1560 - LANE, y: 1080 + LANE };
  const chapter = pop(t, E(11, 'chapterPill'), fps, SPRING.pop) * (1 - ramp(t, E(11, 'term') - 0.3, E(11, 'term')));
  const farP = pop(t, E(11, 'farNpc'), fps, SPRING.pop);
  const lod = ramp(t, E(11, 'lodSimplify'), E(11, 'lodSimplify') + 1.0, EASE_IN_OUT);
  const r1 = 360 * cam.scale;
  const r2 = 760 * cam.scale;
  const term = pop(t, E(11, 'term'), fps, SPRING.pop) * (1 - ramp(t, E(11, 'brainLod') - 0.2, E(11, 'brainLod')));
  const brains = [0, 1, 2].map((i) => pop(t, E(11, 'brainLod') + i * 0.18, fps, SPRING.pop) * (1 - ramp(t, e11 - 0.2, e11)));
  const bands = [
    { text: 'تفاصيل كاملة', r: r1 * 0.55, tone: 'ink' as const },
    { text: 'بسيطة', r: (r1 + r2) / 2, tone: 'ink' as const },
    { text: 'صندوق', r: r2 + 70, tone: 'ink' as const },
  ];
  return (
    <>
      <CityMap cam={cam} seed={11}>
        <NpcToken x={far.x} y={far.y} {...look('far')} size={66} p={farP} tag="بعيد" tagTone="blue" zoom={cam.scale} />
        {[0, 1, 2, 3].map((i) => (
          <NpcToken key={i} x={LOD_HERO.x + 120 * Math.cos(i * (coastal?Math.PI/2:1.7))} y={LOD_HERO.y + 110 * Math.sin(i * (coastal?Math.PI/2:1.7))} {...look(`near${i}`)} size={60} zoom={cam.scale} />
        ))}
        <NpcToken x={LOD_HERO.x} y={LOD_HERO.y} {...HERO_LOOK} kind="hero" size={78} />
      </CityMap>
      {lod > 0 && (
        <>
          <AbsoluteFill style={{ background: world.map.ground, opacity: 0.5 * lod, WebkitMaskImage: `radial-gradient(circle ${r2}px at ${hs.x}px ${hs.y}px, transparent ${(r1 / r2) * 100}%, black ${(r1 / r2) * 100 + 1}%)`, maskImage: `radial-gradient(circle ${r2}px at ${hs.x}px ${hs.y}px, transparent ${(r1 / r2) * 100}%, black ${(r1 / r2) * 100 + 1}%)` }} />
          <AbsoluteFill style={{ background: '#D9DBD6', opacity: 0.88 * lod, WebkitMaskImage: `radial-gradient(circle ${r2 + 2}px at ${hs.x}px ${hs.y}px, transparent 99%, black 100%)`, maskImage: `radial-gradient(circle ${r2 + 2}px at ${hs.x}px ${hs.y}px, transparent 99%, black 100%)` }} />
          <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
            {[r1, r2].map((r, i) => (
              <circle key={i} cx={hs.x} cy={hs.y} r={r} fill="none" stroke={L.ink} strokeWidth={4} strokeDasharray="14 12" opacity={lod * 0.8} />
            ))}
          </svg>
          {bands.map((b, i) => (
            <Pill key={i} text={b.text} x={Math.min(880, hs.x + b.r * 0.87)} y={hs.y + b.r * 0.5} p={pop(t, E(11, 'lodSimplify') + 0.2 + i * 0.25, fps, SPRING.pop) * (1 - ramp(t, E(11, 'brainLod') - 0.2, E(11, 'brainLod')))} tone={i === 0 ? 'yellow' : b.tone} size={34} />
          ))}
        </>
      )}
      <Pill text="3 · LOD" x={540} y={1340} p={chapter} tone="yellow" size={46} />
      <TermLabel term="LOD" gloss="level of detail" p={term} size={50} style={{ left: 540, top: 1300, translate: '-50% 0px' }} />
      {/* the brain gets the same treatment */}
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 1210, display: 'flex', justifyContent: 'center', gap: 34 }}>
        {[
          { label: 'كامل', op: 1, dash: false },
          { label: 'نص', op: 0.55, dash: false },
          { label: 'رقم', op: 0.25, dash: true },
        ].map((b, i) => (
          <div key={i} style={{ width: 200, height: 200, borderRadius: 26, background: L.surface, border: `3px ${b.dash ? 'dashed' : 'solid'} ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: Math.min(1, brains[i] * 3), scale: `${0.6 + 0.4 * Math.min(brains[i], 1.08)}` }}>
            <div style={{ opacity: b.op }}>{b.dash ? <Mono size={64} color={L.ink} weight={800}>30</Mono> : <BrainIcon size={96} />}</div>
            <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 38, color: L.ink }}>{b.label}</span>
          </div>
        ))}
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ 12: AI LOD rings */

const RING_R = [220, 420, 640];
export const AiLodMap: React.FC = () => {
  const coastal=React.useContext(CoastalMode);
  const { t, fps } = useClock();
  const [s12] = R(12);
  const walk = ramp(t, E(12, 'approach'), E(12, 'approach') + 1.1, EASE_IN_OUT);
  const hero = coastal?{x:HX-150*Math.max(0,2*walk-1),y:1600+160*Math.min(1,2*walk)}:{ x: HX - 150 * walk, y: 1600 + 170 * walk };
  const cam: Cam = { x: 960 - 80 * walk, y: 1600 - 50 + 90 * walk, scale: 0.68 };
  const rings = [
    { r: RING_R[0], label: 'عقل', p: ramp(t, E(12, 'ring1'), E(12, 'ring1') + 0.8) },
    { r: RING_R[1], label: 'طريق', p: ramp(t, E(12, 'ring2'), E(12, 'ring2') + 0.8) },
    { r: RING_R[2], label: 'رقم', p: ramp(t, E(12, 'ring3'), E(12, 'ring3') + 0.8) },
  ];
  // ring 1: full brain, looks at you, chooses where to go
  const near = [200, 330, 75].map((deg, i) => {
    const a = (deg * Math.PI) / 180;
    const x = coastal?[935,990,1054][i]:hero.x + 150 * Math.cos(a);
    const y = coastal?[1450,1610,1728][i]:hero.y + 150 * Math.sin(a);
    const toHero = (Math.atan2(hero.x - x, -(hero.y - y)) * 180) / Math.PI;
    return { x, y, toHero, i };
  });
  const brain = pop(t, E(12, 'brainBadge'), fps, SPRING.pop);
  const looks = ramp(t, E(12, 'looks'), E(12, 'looks') + 0.5);
  const choose = ramp(t, E(12, 'chooses'), E(12, 'chooses') + 0.5);
  // ring 2: walks a drawn path (the ring itself), no choices
  const railP = ramp(t, E(12, 'rail'), E(12, 'rail') + 0.4);
  const mids = [0, 1, 2, 3].map((i) => {
    if(coastal){
      const advance=railP*(t-E(12,'rail'))*24;
      return {x:[700,1240,729,1210][i],y:[1430+advance,1690-advance,1820-advance,1350+advance][i],i};
    }
    const a = i * 1.57 + 0.5 + railP * (t - E(12, 'rail')) * 0.22;
    return { x: hero.x + 330 * Math.cos(a), y: hero.y + 330 * Math.sin(a), i };
  });
  // ring 3: not even people; a number on a street
  const TAG = coastal?{x:700,y:2100}:{ x: 960 - 380, y: 1600 + 430 };
  const farPeople = 1 - ramp(t, E(12, 'notHuman'), E(12, 'notHuman') + 0.6);
  const tagP = pop(t, E(12, 'numberTag'), fps, SPRING.pop);
  const burst = ramp(t, E(12, 'numberToPeople'), E(12, 'numberToPeople') + 0.7, EASE_IN_OUT);
  const pulse = window01(t, E(12, 'count30'), E(12, 'approach'), 0.1, 0.2) * (0.5 + 0.5 * Math.sin((t - E(12, 'count30')) * 12));
  const ts = toScreen(cam, TAG.x, TAG.y);
  return (
    <>
      <CityMap cam={cam} seed={11}>
        <LodRings x={hero.x} y={hero.y} rings={rings} zoom={cam.scale} labelAt="bottom" />
        {/* far people before they become a number */}
        {[0.3, 1.4, 2.6, 3.8, 5.0].map((a, i) => (
          <NpcToken key={`f${i}`} x={coastal?[1450,1020,380,530,1030][i]:hero.x + 540 * Math.cos(a)} y={coastal?[1760,2100,1680,1400,1080][i]:hero.y + 540 * Math.sin(a)} {...look(`far${i}`)} size={56} p={rings[2].p > 0.5 ? 1 : 0} ghost={1 - farPeople} />
        ))}
        {/* middle ring: on the rail */}
        {mids.map((m) => (
          <NpcToken key={`m${m.i}`} x={m.x} y={m.y} {...look(`mid${m.i}`)} size={60} p={ramp(t, E(12, 'ring2') + 0.3 + m.i * 0.1, E(12, 'ring2') + 0.6 + m.i * 0.1)} />
        ))}
        {/* near ring: cones toward you, a brain badge, one choice */}
        {near.map((n) => {
          const p = ramp(t, E(12, 'ring1') + 0.2 + n.i * 0.12, E(12, 'ring1') + 0.5 + n.i * 0.12);
          const ang = turn(n.toHero + 140, n.toHero, looks);
          return (
            <React.Fragment key={`n${n.i}`}>
              <VisionCone x={n.x} y={n.y} angle={ang} length={150} spread={24} p={looks} />
              <NpcToken x={n.x} y={n.y} {...look(`near${n.i}`)} size={64} p={p} />
              {brain > 0.01 && (
                <div style={{ position: 'absolute', left: n.x - 32 / cam.scale, top: n.y - 100 / cam.scale, width: 64 / cam.scale, height: 64 / cam.scale, borderRadius: '50%', background: A.yellow, border: `${3 / cam.scale}px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, brain * 3), scale: `${0.5 + 0.5 * brain}` }}>
                  <BrainIcon size={44 / cam.scale} />
                </div>
              )}
            </React.Fragment>
          );
        })}
        {/* the choice: two dashed options from one near NPC, one becomes solid */}
        {choose > 0.01 &&
          [-35, 35].map((da, k) => {
            const n = near[1];
            const a = ((n.toHero + 180 + da) * Math.PI) / 180;
            const len = 130;
            return (
              <svg key={k} width={1} height={1} style={{ position: 'absolute', left: n.x, top: n.y, overflow: 'visible' }}>
                <line x1={0} y1={0} x2={Math.sin(a) * len * choose} y2={-Math.cos(a) * len * choose} stroke={k === 1 ? A.blue : L.ink} strokeWidth={k === 1 ? 8 : 5} strokeDasharray={k === 1 ? undefined : '10 10'} opacity={k === 1 ? 1 : 0.5} strokeLinecap="round" />
              </svg>
            );
          })}
        {/* the number becomes people */}
        {burst > 0 &&
          Array.from({ length: 30 }).map((_, i) => {
            if(coastal){
              const offset=(Math.floor((i%16)/4)*38+60)*(i%4<2?1:-1)*burst;
              const lane=(i%2?21:-21)*burst;
              return <NpcToken key={i} x={TAG.x+(i<16?offset:lane)} y={TAG.y+(i<16?lane:offset)} {...look(i)} size={35} p={burst}/>;
            }
            const a = i * 2.4;
            const r = 40 + (i % 6) * 26;
            return <NpcToken key={`b${i}`} x={TAG.x + Math.cos(a) * r * burst} y={TAG.y + Math.sin(a) * r * 0.8 * burst} {...look(`b${i}`)} size={36} p={burst} />;
          })}
        <NpcToken x={hero.x} y={hero.y} {...HERO_LOOK} kind="hero" size={78} />
      </CityMap>
      {tagP > 0.01 && burst < 1 && (
        <div style={{ position: 'absolute', left: ts.x, top: ts.y, width: 0, height: 0 }}>
          <div style={{ position: 'absolute', translate: '-50% -50%', padding: '8px 22px', borderRadius: 16, background: L.ink, color: '#F4F4F0', border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, fontFamily: mono, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap', opacity: Math.min(1, tagP * 3) * (1 - burst), scale: `${(0.6 + 0.4 * Math.min(tagP, 1.08)) * (1 + 0.12 * pulse)}` }}>
            👤 × 30
          </div>
        </div>
      )}
    </>
  );
};
