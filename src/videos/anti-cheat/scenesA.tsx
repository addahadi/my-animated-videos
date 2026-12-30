import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, Freeze, interpolate, staticFile } from 'remotion';
import { GridCanvas } from '../../components/Canvas';
import { DrawPath } from '../../components/Diagram';
import { Card, Mono, StickerPill } from '../../components/Labels';
import { Person } from '../../components/Ticket';
import { ArLine, CoordCard, Crosshair, Fighter, Monitor, RamStick, ServerFace, WallCard } from '../../components/world/Arena';
import { display } from '../../fonts';
import { mix, pop, ramp, sec, useClock } from '../../lib/time';
import { EASE_IN_OUT, SPRING, theme } from '../../theme';
import { E, scene } from './tl';

const L = theme.light;
const A = theme.accent;
export const ENEMY = '#8C9DEB';
export const YOU = A.yellow;
export const CHEAT = '#EE8A88';

export const Term: React.FC<{ y: number; term: string; gloss?: string; p: number }> = ({ y, term, gloss, p }) => (
  <div style={{ position: 'absolute', left: 90, right: 90, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: Math.min(1, p * 3), scale: `${0.7 + 0.3 * p}` }}>
    <div style={{ background: A.yellow, color: L.ink, border: `4px solid ${L.ink}`, borderRadius: 22, padding: '14px 34px', fontFamily: display, fontWeight: 900, fontSize: 72, lineHeight: 1, whiteSpace: 'nowrap', boxShadow: '6px 8px 0 rgba(11,15,21,0.2)' }}>{term}</div>
    {gloss && <div style={{ position: 'relative', height: 56, width: 900 }}><ArLine x={450} y={28} size={44}>{gloss}</ArLine></div>}
  </div>
);

export const FootageNote: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', left: 165, top: 1430, background: 'rgba(11,15,21,0.75)', borderRadius: 10, padding: '6px 14px' }}><Mono size={20} color="#F4F4F0">{text}</Mono></div>
);

/** where the hidden player stands in the portrait crop, read from the matching X-ray clip (clip seconds -> px) */
const HIDDEN_T = [2, 2.5, 3, 3.5, 4, 4.5, 5];
const HIDDEN_X = [206, 327, 313, 256, 277, 419, 632];
export const CROSS = { x: 682, y: 1230 };
export const HOOK_IN = 1.2;
const XRAY_IN = 2.0;

/** 1-2: real replay, one question, then the same moment with the spectator X-ray. */
export const Hook: React.FC = () => {
  const { t, fps, frame } = useClock();
  const s2 = scene(2).startSec;
  const xr = E(2, 'xray');
  const clip = HOOK_IN + t;
  const hx = interpolate(clip, HIDDEN_T, HIDDEN_X, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ring = 1 + Math.sin(t * 7) * 0.06;
  const behind = pop(t, E(1, 'behind'), fps);
  const f2 = sec(s2, fps);
  const fx = sec(xr, fps);
  const wipe = ramp(t, xr, xr + 0.35, EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ background: L.ink }}>
      <AbsoluteFill style={{ scale: `${1.03 + t * 0.006}`, transformOrigin: '63% 64%' }}>
        <Freeze frame={f2 - 1} active={frame >= f2}>
          <OffthreadVideo muted src={staticFile('anti-cheat/clip-normal.mp4')} trimBefore={sec(HOOK_IN, fps)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: t >= s2 ? 'saturate(0.35) brightness(0.8)' : undefined }} />
        </Freeze>
      </AbsoluteFill>
      {frame >= fx - 5 && (
        <Sequence from={fx} layout="none">
          <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)` }}>
            <OffthreadVideo muted src={staticFile('anti-cheat/clip-xray.mp4')} trimBefore={sec(XRAY_IN, fps)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </AbsoluteFill>
        </Sequence>
      )}
      {t < s2 && <Crosshair x={CROSS.x} y={CROSS.y} size={150 * ring} color={A.red} />}
      {t < s2 && <StickerPill text="يلعب مليح ولا يغشّ؟" tone="yellow" p={1} size={76} rotate={-3} style={{ left: 540, top: 500, translate: '-50% 0' }} />}
      {t >= E(1, 'behind') && clip < 4.9 && (
        <>
          <div style={{ position: 'absolute', left: hx - 62, top: CROSS.y - 105, width: 124, height: 220, borderRadius: 26, border: '7px dashed #fff', boxSizing: 'border-box', opacity: behind }} />
          <StickerPill text="خصمو هنا" tone="blue" p={behind} size={46} rotate={-3} style={{ left: Math.max(200, hx), top: CROSS.y - 205, translate: '-50% 0' }} />
          <DrawPath d={`M${CROSS.x - 90} ${CROSS.y} L${hx + 85} ${CROSS.y}`} p={ramp(t, E(1, 'track') - 0.4, E(1, 'track'))} color={A.red} width={9} dashed />
        </>
      )}
      {t >= E(2, 'proof') && t < xr && <StickerPill text="لقطة وحدة ≠ دليل" tone="red" p={pop(t, E(2, 'proof') + 0.4, fps)} size={78} rotate={-4} style={{ left: 540, top: 760, translate: '-50% 0' }} />}
      {t >= xr && <StickerPill text="كيفاش يشوف مورا الحيط؟" tone="yellow" p={pop(t, xr + 0.35, fps)} size={64} rotate={-3} style={{ left: 540, top: 500, translate: '-50% 0' }} />}
      <FootageNote text={t >= xr ? 'CS2 REPLAY · SPECTATOR X-RAY ON' : 'CS2 REPLAY · EDITED, X-RAY REMOVED'} />
    </AbsoluteFill>
  );
};

/** 3: enemy position -> server -> your PC -> RAM. */
export const Ram: React.FC = () => {
  const { t, fps } = useClock();
  const sv = pop(t, E(3, 'server') - 0.45, fps, SPRING.soft);
  const en = pop(t, E(3, 'enemy') - 0.2, fps);
  const x0 = E(3, 'xyz');
  const shown = t < x0 ? 0 : t < x0 + 0.25 ? 1 : t < x0 + 0.5 ? 2 : 3;
  const card = pop(t, E(3, 'enemy') + 0.35, fps);
  const go = ramp(t, E(3, 'send'), E(3, 'ram') + 0.1, EASE_IN_OUT);
  const ram = pop(t, E(3, 'send') - 0.35, fps, SPRING.soft);
  const glow = Math.max(0, 1 - Math.abs(t - E(3, 'ram') - 0.35) * 1.8);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <DrawPath d="M390 620 H480" p={ramp(t, E(3, 'enemy'), E(3, 'enemy') + 0.4)} dashed arrow />
      <DrawPath d="M640 780 V1000" p={ramp(t, E(3, 'send') - 0.3, E(3, 'send') + 0.2)} dashed arrow />
      {en > 0.01 && <Fighter x={275} y={620} h={250} color={ENEMY} p={en} phase={t * 6} />}
      {en > 0.01 && <ArLine x={275} y={790} size={46} p={en}>خصمك</ArLine>}
      <ServerFace x={640} y={610} size={290} p={sv} look={t > E(3, 'send') ? 0 : -1} />
      <RamStick x={540} y={1130} p={ram} glow={glow} />
      {ram > 0.3 && <ArLine x={540} y={1345} size={46} p={ramp(t, E(3, 'memory'), E(3, 'memory') + 0.3)}>الذاكرة لي تخدم بيها اللعبة</ArLine>}
      {ram > 0.3 && t < E(3, 'memory') && <ArLine x={270} y={975} size={46} p={ram}>البيسي تاعك</ArLine>}
      {card > 0.01 && <CoordCard x={mix(640, 540, go)} y={mix(860, 1106, go)} w={mix(370, 330, go)} p={card} shown={shown} glow={glow} rotate={Math.sin(go * Math.PI) * -5} />}
    </AbsoluteFill>
  );
};

const View: React.FC<{ y?: number; label?: string; border?: string; p?: number; children?: React.ReactNode }> = ({ y = 700, label = 'الشاشة', border, p = 1, children }) => (
  <>
    <Monitor x={540} y={y} w={720} h={420} border={border} p={p}>{children}</Monitor>
    <StickerPill text={label} tone="ink" p={p} rotate={0} size={38} style={{ left: 890, top: y - 238, translate: '-100% 0' }} />
  </>
);

/** 4: the screen hides him, the memory does not. */
export const Hidden: React.FC = () => {
  const { t, fps } = useClock();
  const wall = ramp(t, E(4, 'cover') - 0.35, E(4, 'cover') + 0.25, EASE_IN_OUT);
  const shake = ramp(t, E(4, 'hide'), E(4, 'hide') + 0.2);
  const inRam = t >= E(4, 'ram');
  const glow = inRam ? 0.6 + 0.4 * Math.sin((t - E(4, 'ram')) * 7) : 0;
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <div style={{ opacity: inRam ? 0.75 : 1 }}>
        <View>
          <Fighter x={360} y={250} h={250} color={ENEMY} phase={t * 5} p={1 - ramp(t, E(4, 'cover') + 0.25, E(4, 'cover') + 0.3)} />
          <WallCard x={mix(1150, 360, wall)} y={250} w={430} h={300} />
          {t < E(4, 'ram') && <Crosshair x={360} y={250} size={80} />}
        </View>
      </div>
      {shake > 0 && <StickerPill text="مخبّي ✓" tone="green" p={pop(t, E(4, 'hide'), fps)} size={56} style={{ left: 300, top: 890, translate: '-50% 0' }} />}
      <RamStick x={540} y={1130} glow={glow} />
      <CoordCard x={540} y={1106} glow={glow * 0.6} />
      {inRam && <StickerPill text="بصح هنا باين!" tone="red" p={pop(t, E(4, 'ram') + 0.3, fps)} size={58} rotate={-4} style={{ left: 700, top: 925, translate: '-50% 0' }} />}
    </AbsoluteFill>
  );
};

/** 5: the cheat reads the same numbers and paints them over the wall. */
export const Wallhack: React.FC = () => {
  const { t, fps } = useClock();
  const c = pop(t, E(5, 'cheat'), fps);
  const read = ramp(t, E(5, 'read'), E(5, 'read') + 0.5);
  const up = ramp(t, E(5, 'calc'), E(5, 'draw'), EASE_IN_OUT);
  const draw = ramp(t, E(5, 'draw'), E(5, 'draw') + 0.7);
  const term = pop(t, E(5, 'term'), fps);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <View border={draw > 0.5 ? A.red : undefined}>
        <WallCard x={360} y={250} w={430} h={300} />
        <Fighter x={360} y={250} h={250} kind="outline" p={draw} phase={t * 5} />
        {draw > 0.5 && <Crosshair x={360} y={215} size={90} color={A.red} lock={draw} />}
      </View>
      <DrawPath d="M250 1000 V930" p={ramp(t, E(5, 'calc') - 0.2, E(5, 'calc') + 0.3)} color={A.red} width={8} arrow />
      <RamStick x={600} y={1130} w={620} glow={read * 0.5} />
      <CoordCard x={600} y={1108} w={310} glow={read * (1 - up)} />
      {up > 0 && up < 1 && <CoordCard x={mix(600, 540, up)} y={mix(1108, 700, up)} w={mix(310, 200, up)} fake={false} />}
      <Person x={235} y={1110} size={185} color={CHEAT} hair="curly" p={c} look={read > 0 ? 1 : 0} mood={draw > 0.5 ? 'happy' : 'calm'} />
      <ArLine x={285} y={1255} size={42} color={A.red} p={c}>برنامج الغشّ</ArLine>
      {term > 0.01 && <Term y={1300} term="Wallhack" p={term} />}
    </AbsoluteFill>
  );
};

/** 6: the server simply says nothing while the enemy is hidden. */
export const Fog: React.FC = () => {
  const { t, fps } = useClock();
  const shut = t >= E(6, 'shut');
  const wall = pop(t, E(6, 'enemy') - 0.1, fps, SPRING.soft);
  const no = pop(t, E(6, 'nosend'), fps);
  const search = t >= E(6, 'search') && t < E(6, 'empty');
  const empty = t >= E(6, 'empty');
  const val = pop(t, E(6, 'valorant'), fps);
  const swap = ramp(t, E(6, 'valorant') - 0.15, E(6, 'valorant') + 0.15);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <div style={{ opacity: 1 - swap }}>
        <Fighter x={270} y={630} h={240} color={ENEMY} p={wall} phase={t * 5} />
        {wall > 0.01 && <WallCard x={270} y={mix(420, 640, Math.min(1, wall))} w={210} h={230} opacity={Math.min(0.93, wall * 2)} />}
        <DrawPath d="M690 780 V990" p={ramp(t, E(6, 'nosend') - 0.2, E(6, 'nosend') + 0.2)} dashed color={L.faded} width={7} />
      </div>
      <div style={{ translate: `${swap * 60}px 0px` }}>
        <ServerFace x={690} y={610} size={290} mood={shut ? 'closed' : 'awake'} look={wall > 0.3 ? -1 : 0} />
      </div>
      {shut && t < E(6, 'nosend') && <StickerPill text="🤐 ششش" tone="yellow" p={pop(t, E(6, 'shut') + 0.1, fps)} size={52} rotate={4} style={{ left: 690, top: 830, translate: '-50% 0' }} />}
      {no > 0.01 && swap < 1 && <div style={{ opacity: 1 - swap }}><StickerPill text="ما يبعثش" tone="red" p={no} size={52} rotate={-4} style={{ left: 690, top: 850, translate: '-50% 0' }} /></div>}
      <RamStick x={600} y={1130} w={620} empty={empty} />
      {!empty && <ArLine x={600} y={1108} size={90} color={L.mono}>؟</ArLine>}
      <Person x={235} y={1110} size={185} color={CHEAT} hair="curly" look={search ? Math.sin(t * 9) : 1} mood={empty ? 'sad' : 'calm'} p={pop(t, scene(6).startSec - 0.3, fps)} />
      {empty && t < E(6, 'valorant') && <StickerPill text="والو!" tone="red" p={pop(t, E(6, 'empty') + 0.05, fps)} size={64} style={{ left: 300, top: 940, translate: '-50% 0' }} />}
      {val > 0.01 && (
        <Card lift style={{ left: 180, top: 520, width: 270, height: 200, opacity: Math.min(1, val * 3), scale: `${0.7 + 0.3 * val}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Img src={staticFile('anti-cheat/images/valorant.svg')} style={{ width: 215 }} />
        </Card>
      )}
      {t >= E(6, 'term') && <Term y={810} term="Fog of War" gloss="ما تشوفوش؟ ما نقولكش" p={pop(t, E(6, 'term'), fps)} />}
    </AbsoluteFill>
  );
};

/** 7: the network needs time, so the card has to leave before the enemy is visible. */
export const Early: React.FC = () => {
  const { t, fps } = useClock();
  const early = t >= E(7, 'early') - 0.1;
  const tr = ramp(t, E(7, 'travel'), E(7, 'wait') - 0.1, (x) => x);
  const po = pop(t, E(7, 'popout'), fps);
  // time line, right to left: card arrives, then the enemy becomes visible
  const x = (u: number) => 880 - u * 680;
  const line = ramp(t, E(7, 'early') - 0.1, E(7, 'early') + 0.5);
  const arrive = pop(t, E(7, 'early') + 0.55, fps);
  const vis = pop(t, E(7, 'early') + 0.95, fps);
  const win = ramp(t, E(7, 'window'), E(7, 'window') + 0.5);
  const peek = pop(t, E(7, 'peek'), fps);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      {!early && (
        <>
          <View y={1010} label="الشاشة">
            <WallCard x={250} y={250} w={330} h={300} />
            {po > 0.01 && <Fighter x={mix(300, 540, Math.min(1, po))} y={250} h={270} color={ENEMY} phase={t * 5} />}
            {po <= 0.01 && <Crosshair x={520} y={240} size={80} />}
          </View>
          <ServerFace x={790} y={600} size={210} mood={tr > 0 ? 'awake' : 'closed'} />
          {po <= 0.01 && <DrawPath d="M660 610 H190 V780" p={ramp(t, E(7, 'travel') - 0.2, E(7, 'travel') + 0.2)} dashed width={7} />}
          {t < E(7, 'popout') && <CoordCard x={mix(610, 270, tr)} y={610} w={210} />}
          {t < E(7, 'popout') && <StickerPill text={t < E(7, 'wait') ? 'الطريق تاخد وقت' : 'لوكان يستنّى…'} tone="yellow" p={pop(t, t < E(7, 'wait') ? E(7, 'travel') + 0.3 : E(7, 'wait'), fps)} size={48} style={{ left: 440, top: 470, translate: '-50% 0' }} />}
          {po > 0.01 && <StickerPill text="منين خرج؟!" tone="red" p={po} size={72} style={{ left: 410, top: 560, translate: '-50% 0' }} />}
        </>
      )}
      {early && (
        <>
          <StickerPill text="لازم يوصل شوية قبل" tone="yellow" p={pop(t, E(7, 'early'), fps)} size={64} rotate={-2} style={{ left: 540, top: 480, translate: '-50% 0' }} />
          {win > 0 && <div style={{ position: 'absolute', left: x(0.25) - (x(0.25) - x(0.75)) * win, top: 700, width: (x(0.25) - x(0.75)) * win, height: 300, background: 'rgba(230,88,86,0.25)', border: `4px dashed ${A.red}`, borderRadius: 18, boxSizing: 'border-box' }} />}
          <DrawPath d={`M${x(0)} 1000 H${x(1)}`} p={line} width={8} arrow />
          <CoordCard x={x(0.25)} y={800} w={250} p={arrive} glow={win * 0.4} />
          <Fighter x={x(0.75)} y={800} h={210} color={ENEMY} p={vis} phase={t * 5} />
          <ArLine x={x(0.25)} y={1050} size={42} p={arrive}>البلاصة توصل</ArLine>
          <ArLine x={x(0.75)} y={1050} size={42} p={vis}>خصمك يبان</ArLine>
          <Person x={540} y={1200} size={190} color={CHEAT} hair="curly" p={peek} mood="happy" look={-0.8} />
          {win > 0.5 && <ArLine x={555} y={950} size={42} color={A.red} p={win}>هنا يشوفو</ArLine>}
        </>
      )}
    </AbsoluteFill>
  );
};
