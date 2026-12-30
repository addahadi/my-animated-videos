import React from 'react';
import { AbsoluteFill, Freeze, Img, OffthreadVideo, staticFile } from 'remotion';
import { SendGlyph } from '../../components/Banking';
import { GridCanvas } from '../../components/Canvas';
import { DrawPath } from '../../components/Diagram';
import { EndCard } from '../../components/EndCard';
import { Card, Stamp, StickerPill } from '../../components/Labels';
import { Person } from '../../components/Ticket';
import { ArLine, CoordCard, Crosshair, Fighter, RamStick, ServerFace, WallCard } from '../../components/world/Arena';
import { mix, pop, ramp, sec, useClock } from '../../lib/time';
import { EASE_IN_OUT, SPRING, theme } from '../../theme';
import { CHEAT, CROSS, ENEMY, FootageNote, HOOK_IN, YOU } from './scenesA';
import { E, scene } from './tl';

const L = theme.light;
const A = theme.accent;
const Sim: React.FC = () => <ArLine x={850} y={1335} size={30} color={L.mono}>تمثيل</ArLine>;

/** 8: the server hands the cheat a position that belongs to nobody. */
export const Decoy: React.FC = () => {
  const { t, fps } = useClock();
  const two = t >= E(8, 'cod') - 0.1;
  const give = ramp(t, E(8, 'give'), E(8, 'give') + 1.0, EASE_IN_OUT);
  const cod = pop(t, E(8, 'cod'), fps);
  const gh = pop(t, E(8, 'ghost'), fps, SPRING.soft);
  const walk = Math.sin(Math.max(0, t - E(8, 'copy')) * 2.4) * 105;
  const only = ramp(t, E(8, 'only'), E(8, 'only') + 0.3);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      {!two && (
        <>
          <ServerFace x={540} y={630} size={330} mood="wink" p={pop(t, scene(8).startSec - 0.2, fps)} />
          {t < E(8, 'give') && <StickerPill text="خطّة جديدة 😏" tone="yellow" p={pop(t, E(8, 'plan') + 0.2, fps)} size={64} style={{ left: 540, top: 880, translate: '-50% 0' }} />}
          <RamStick x={600} y={1150} w={620} glow={give > 0.9 ? 0.6 : 0} />
          {give > 0 && <CoordCard x={mix(540, 600, give)} y={mix(850, 1128, give)} w={310} fake values={['777', '00', '13']} rotate={Math.sin(give * Math.PI) * 6} />}
          {give > 0.6 && <StickerPill text="مزوّرة" tone="red" p={pop(t, E(8, 'give') + 0.8, fps)} size={50} rotate={-6} style={{ left: 790, top: 985, translate: '-50% 0' }} />}
          <Person x={235} y={1130} size={185} color={CHEAT} hair="curly" look={1} mood={give > 0.9 ? 'happy' : 'calm'} />
        </>
      )}
      {two && (
        <>
          <Card lift style={{ left: 540, top: 462, translate: '-50% 0', padding: 0, overflow: 'hidden', background: '#000', opacity: Math.min(1, cod * 3), scale: `${0.7 + 0.3 * cod}` }}>
            <Img src={staticFile('anti-cheat/images/call-of-duty.svg')} style={{ display: 'block', width: 390, height: 140 }} />
          </Card>
          <Card style={{ left: 165, top: 640, width: 750, height: 300, overflow: 'hidden' }}>
            <Fighter x={375 + walk} y={150} h={230} color={ENEMY} phase={t * 6} />
          </Card>
          <Card style={{ left: 165, top: 980, width: 750, height: 300, overflow: 'hidden', background: only > 0 ? '#F9DAD8' : L.surface }}>
            <Fighter x={375 + walk} y={150} h={230} kind="ghost" p={gh} phase={t * 6} />
          </Card>
          <StickerPill text="لاعب حقيقي" tone="blue" p={pop(t, E(8, 'copy') - 0.2, fps)} size={42} rotate={2} style={{ left: 895, top: 615, translate: '-100% 0' }} />
          <StickerPill text={only > 0 ? 'غير الغشّاش يشوفو' : 'ما كاش منو!'} tone="red" p={pop(t, only > 0 ? E(8, 'only') : E(8, 'ghost') + 0.3, fps)} size={42} rotate={2} style={{ left: 895, top: 955, translate: '-100% 0' }} />
          {only > 0 && <Person x={245} y={1130} size={150} color={CHEAT} hair="curly" mood="happy" look={1} p={pop(t, E(8, 'only'), fps)} />}
          <Sim />
        </>
      )}
    </AbsoluteFill>
  );
};

/** 9: joy, a beat, then a magazine into thin air. */
export const Shoot: React.FC = () => {
  const { t, fps } = useClock();
  const s = E(9, 'shoot');
  const firing = t >= s && t < s + 1.05;
  const after = t >= E(9, 'air');
  const kick = firing ? Math.sin(t * 60) * 5 : 0;
  const zoom = ramp(t, E(9, 'happy') - 0.3, E(9, 'happy') + 0.3, EASE_IN_OUT);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <WallCard x={540} y={1270} w={750} h={70} />
      <Fighter x={270} y={890} h={330} kind="ghost" phase={t * 2} p={after ? 1 - ramp(t, E(9, 'air') + 0.3, E(9, 'air') + 0.8) : 1} />
      {firing && [0, 1, 2, 3, 4].map((i) => {
        const u = ((t - s) * 3.2 + i / 5) % 1;
        return <div key={i} style={{ position: 'absolute', left: 440 - u * 420, top: 922 + (i - 2) * 16, width: 70, height: 10, borderRadius: 9, background: A.yellow, border: `3px solid ${L.ink}`, boxSizing: 'border-box' }} />;
      })}
      {firing && Math.floor(t * 15) % 2 === 0 && <Stamp text="✹" p={1} size={110} rotate={0} color={A.yellow} style={{ left: 385, top: 845, border: 'none', outline: 'none', background: 'none' }} />}
      <Person x={760 + kick} y={910} size={mix(260, 320, zoom)} color={CHEAT} hair="curly" look={-1} mood={after && t > E(9, 'air') + 0.7 ? 'shock' : t >= E(9, 'happy') - 0.2 ? 'happy' : 'calm'} />
      <svg width={190} height={90} viewBox="0 0 190 90" style={{ position: 'absolute', left: 470 + kick, top: 905, overflow: 'visible' }}><path d="M4 22 H60 V12 H176 V44 H150 L160 82 H128 L120 46 H98 L90 72 H74 L78 46 H60 V34 H4 Z" fill={L.inkSoft} stroke={L.ink} strokeWidth={5} strokeLinejoin="round" /></svg>
      {after && <StickerPill text="على الهوا! 😂" tone="yellow" p={pop(t, E(9, 'air'), fps)} size={92} rotate={-4} style={{ left: 540, top: 540, translate: '-50% 0' }} />}
      <Sim />
    </AbsoluteFill>
  );
};

/** 10: the friend who says it after every death. */
export const Share: React.FC = () => {
  const { t, fps } = useClock();
  const f = pop(t, E(10, 'friend') - 0.1, fps);
  const sh = pop(t, E(10, 'shout'), fps);
  const send = pop(t, E(10, 'friend') + 0.15, fps);
  const bob = sh > 0.5 ? Math.sin(t * 26) * 4 : 0;
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <Person x={540 + bob} y={1050} size={400} color={YOU} p={f} mood={sh > 0.4 ? 'shock' : 'sad'} look={sh > 0.4 ? 0 : -0.5} />
      {sh > 0.01 && <StickerPill text="راه يغشّ!" tone="red" p={sh} size={130} rotate={-5} style={{ left: 540, top: 600, translate: '-50% 0' }} />}
      {sh <= 0.01 && <StickerPill text="مات للمرة 7" tone="ink" p={pop(t, E(10, 'friend') + 0.7, fps)} size={56} rotate={3} style={{ left: 540, top: 690, translate: '-50% 0' }} />}
      <Card lift style={{ left: 180, top: 500, width: 130, height: 130, borderRadius: 999, background: A.green, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, send * 3), scale: `${0.6 + 0.4 * send}`, rotate: `${Math.sin(t * 5) * 6}deg` }}>
        <SendGlyph size={70} color="#fff" />
      </Card>
    </AbsoluteFill>
  );
};

/** 11: same empty wall, two very different aims. */
export const Expose: React.FC = () => {
  const { t, fps } = useClock();
  const gx = 540 + Math.sin(t * 2.6) * 190;
  const n = pop(t, E(11, 'normal') - 0.15, fps);
  const lock = ramp(t, E(11, 'follow') - 0.3, E(11, 'follow') + 0.2);
  const Row: React.FC<{ y: number; bad?: boolean; p: number }> = ({ y, bad, p }) => (
    <div style={{ opacity: Math.min(1, p * 3) }}>
      <Card style={{ left: 165, top: y, width: 750, height: 330, overflow: 'hidden', background: bad ? '#F9DAD8' : '#E2F1E8' }}>
        <WallCard x={300} y={175} w={440} h={210} opacity={0.55} />
        {bad && <Fighter x={gx - 240} y={175} h={210} kind="ghost" phase={t * 6} />}
        <Crosshair x={bad ? gx - 240 : 300} y={165} size={100} color={bad ? A.red : L.ink} lock={bad ? lock : 0} />
      </Card>
      <Person x={790} y={y + 165} size={160} color={bad ? CHEAT : YOU} hair={bad ? 'curly' : 'short'} look={bad ? (gx - 540) / 190 : 0.6} mood={bad ? 'happy' : 'calm'} />
    </div>
  );
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <Row y={940} p={n} />
      <Row y={540} bad p={1} />
      <StickerPill text="يتبّع… والو!" tone="red" p={pop(t, E(11, 'expose'), fps)} size={50} style={{ left: 330, top: 505, translate: '-50% 0' }} />
      <StickerPill text="ما يشوف والو" tone="green" p={n} size={50} style={{ left: 330, top: 905, translate: '-50% 0' }} />
      <Sim />
    </AbsoluteFill>
  );
};

/** 12: spotted. The label keeps the "can" that the recording leaves out. */
export const Caught: React.FC = () => {
  const { t, fps } = useClock();
  const spot = pop(t, E(12, 'spot'), fps);
  const block = pop(t, E(12, 'block') + 0.1, fps, SPRING.heavy);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <ServerFace x={540} y={620} size={310} mood={spot > 0.3 ? 'alert' : 'awake'} look={0} />
      <DrawPath d="M540 800 V900" p={ramp(t, E(12, 'spot') - 0.2, E(12, 'spot') + 0.2)} color={A.red} width={9} arrow />
      <Person x={540} y={1050} size={250} color={CHEAT} hair="curly" mood={spot > 0.3 ? 'shock' : 'happy'} look={0} />
      {spot > 0.01 && block < 0.01 && <Crosshair x={540} y={1050} size={330} color={A.red} lock={spot} />}
      {spot > 0.01 && <StickerPill text="تكشفو!" tone="red" p={spot} size={64} rotate={-5} style={{ left: 290, top: 850, translate: '-50% 0' }} />}
      {block > 0.01 && [0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: 'absolute', left: 405 + i * 62, top: mix(700, 905, Math.min(1, block)), width: 22, height: 290, borderRadius: 11, background: L.ink, opacity: Math.min(1, block * 3) }} />)}
      {block > 0.01 && <StickerPill text="وتقدر تبلوكيه" tone="ink" p={block} size={62} rotate={-2} style={{ left: 540, top: 1215, translate: '-50% 0' }} />}
    </AbsoluteFill>
  );
};

/** 13: back to the replay, but the verdict happens in the drawn arena, never on the real player. */
export const Verdict: React.FC = () => {
  const { t, fps, frame, startSec } = useClock();
  const cant = E(13, 'cant');
  const stop = sec(cant - startSec, fps);
  const g = E(13, 'ghost');
  const paper = ramp(t, g - 0.2, g + 0.1);
  const gx = 540 + Math.sin(t * 2.6) * 200;
  const got = pop(t, E(13, 'caught'), fps, SPRING.heavy);
  return (
    <AbsoluteFill style={{ background: L.ink }}>
      <AbsoluteFill style={{ scale: `${1.03 + (t - startSec) * 0.01}`, transformOrigin: '63% 64%' }}>
        <Freeze frame={stop} active={frame >= stop}>
          <OffthreadVideo muted src={staticFile('anti-cheat/clip-normal.mp4')} trimBefore={sec(HOOK_IN, fps)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: t >= cant ? 'saturate(0.35) brightness(0.8)' : undefined }} />
        </Freeze>
      </AbsoluteFill>
      {paper < 1 && <Crosshair x={CROSS.x} y={CROSS.y} size={150} color={A.red} />}
      {t >= E(13, 'ask') - 0.1 && t < cant && <StickerPill text="يلعب مليح ولا يغشّ؟" tone="yellow" p={pop(t, E(13, 'ask') - 0.1, fps)} size={76} rotate={-3} style={{ left: 540, top: 500, translate: '-50% 0' }} />}
      {t >= cant && paper < 1 && <StickerPill text="لقطة وحدة ما تكفيش" tone="red" p={pop(t, cant, fps)} size={76} rotate={-3} style={{ left: 540, top: 760, translate: '-50% 0' }} />}
      {paper < 1 && <FootageNote text="CS2 REPLAY · EDITED, X-RAY REMOVED" />}
      {paper > 0 && (
        <AbsoluteFill style={{ opacity: paper }}>
          <GridCanvas drift={t * 8} />
          <WallCard x={540} y={760} w={740} h={330} opacity={0.6} />
          <Fighter x={gx} y={760} h={280} kind="ghost" phase={t * 6} />
          <Crosshair x={gx} y={735} size={130} color={A.red} lock={1} />
          <DrawPath d={`M540 1010 L${gx} 860`} p={1} color={A.red} width={7} dashed />
          <Person x={540} y={1170} size={250} color={CHEAT} hair="curly" look={(gx - 540) / 200} mood={got > 0.3 ? 'shock' : 'happy'} />
          {got <= 0.01 && <StickerPill text="ما كاش منو 👻" tone="yellow" p={pop(t, g + 0.8, fps)} size={58} rotate={-3} style={{ left: 540, top: 490, translate: '-50% 0' }} />}
          {got > 0.01 && <Stamp text="حصل!" p={got} size={170} rotate={-8} style={{ left: 540, top: 880, translate: '-50% -50%', background: 'rgba(238,238,234,0.92)', mixBlendMode: 'normal' }} />}
          <Sim />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** 14: the viewer's own story, then the shared end card. */
export const Ending: React.FC = () => {
  const { t, fps } = useClock();
  const e0 = E(14, 'voiceEnd') + 0.25;
  const bg = ramp(t, e0, e0 + 0.3);
  const just = t >= E(14, 'just');
  const spots: [number, number, number][] = [[300, 620, -6], [770, 590, 5], [285, 850, 4], [790, 840, -5], [540, 520, 2]];
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <Person x={540} y={1000} size={380} color={YOU} mood={just ? 'happy' : 'sad'} look={0} p={pop(t, scene(14).startSec - 0.15, fps)} />
      {spots.map(([x, y, r], i) => <StickerPill key={i} text="غشّاش!" tone="red" p={pop(t, E(14, 'call') - 0.7 + i * 0.17, fps)} size={58} rotate={r} style={{ left: x, top: y, translate: '-50% 0' }} />)}
      {just && <StickerPill text="غير نلعب مليح 😎" tone="green" p={pop(t, E(14, 'just') + 0.4, fps)} size={72} rotate={-3} style={{ left: 540, top: 1195, translate: '-50% 0' }} />}
      {bg > 0 && (
        <EndCard bg={bg} mark={pop(t, e0 + 0.1, fps, SPRING.soft)} scan={ramp(t, e0 + 0.4, e0 + 1.1)} tagline={ramp(t, e0 + 0.4, e0 + 0.7)} button={pop(t, e0 + 0.55, fps)} buttonText="تابع باش ما يفوتكش الجاي" drift={t * 8}
          objects={<><Fighter x={400} y={780} h={280} color={ENEMY} phase={t * 5} /><Fighter x={680} y={780} h={280} kind="ghost" phase={t * 5} /></>} />
      )}
    </AbsoluteFill>
  );
};
