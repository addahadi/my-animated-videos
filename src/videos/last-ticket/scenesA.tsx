import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { GridCanvas } from '../../components/Canvas';
import { DrawPath } from '../../components/Diagram';
import { Card, Mono, StickerPill, XStamp } from '../../components/Labels';
import { MatchTicket, Person, StockDb } from '../../components/Ticket';
import { mix, pop, ramp, useClock } from '../../lib/time';
import { EASE_IN_OUT, SPRING } from '../../theme';
import { A, AMIN, Ar, Chip, D, L, Term, TicketPhone, XL, XR, YACINE } from './kit';
import { E, scene } from './tl';

/** 1-2: real stadium, the last ticket, two presses, then one ticket becomes two. */
export const Hook: React.FC = () => {
  const { t, fps } = useClock();
  const drop = pop(t, -0.08, fps, SPRING.heavy);
  const ph = pop(t, E(1, 'phones'), fps, SPRING.soft);
  const pressAt = E(1, 'press');
  const press = ramp(t, pressAt, pressAt + 0.12) * (1 - ramp(t, pressAt + 0.45, pressAt + 0.65));
  const q = pop(t, E(1, 'question'), fps);
  const s2 = scene(2).startSec;
  const paper = ramp(t, s2 - 0.1, s2 + 0.35);
  const first = pop(t, E(2, 'first'), fps);
  const wait = pop(t, E(2, 'wait'), fps);
  const split = ramp(t, E(2, 'split'), E(2, 'split') + 0.55, EASE_IN_OUT);
  const ty = mix(mix(650, 790, Math.min(1.04, drop)), 592, ph);
  const w = mix(620, 385, ph);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img src={staticFile('last-ticket/images/stadium.jpg')} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', scale: `${1.04 + t * 0.03}`, filter: 'contrast(1.05) saturate(1.1)' }} />
        <AbsoluteFill style={{ background: `rgba(223,225,220,${ph * 0.5})` }} />
      </AbsoluteFill>
      {paper > 0 && <AbsoluteFill style={{ opacity: paper }}><GridCanvas drift={t * 8} /></AbsoluteFill>}
      {t < E(1, 'question') && <StickerPill text="آخر تذكرة!" tone="red" p={1} size={84} rotate={-3} style={{ left: 540, top: 330, translate: '-50% 0' }} />}
      {t >= E(1, 'question') && t < s2 + 0.2 && <StickerPill text="شكون يدّيها؟" tone="yellow" p={q} size={92} rotate={-3} style={{ left: 540, top: 320, translate: '-50% 0' }} />}
      {/* the other tickets sell out in the first second */}
      {t < 1.3 && [[-1, -9], [1, 8], [-1, 13], [1, -15], [-1, -20]].map(([dir, r], i) => {
        const go = ramp(t, 0.1 + i * 0.15, 0.55 + i * 0.15, EASE_IN_OUT);
        return <MatchTicket key={i} x={540 + dir * (70 + i * 14 + go * 1000)} y={ty + 40 + i * 24 - go * 160} width={560} seat={['B-04', 'C-21', 'A-09', 'D-13', 'B-30'][i]} rotate={r + go * dir * 35} />;
      })}
      {split <= 0 && <MatchTicket x={540} y={ty} width={w} rotate={Math.sin(t * 2.2) * 3 - 2} />}
      {split > 0 && [XR, XL].map((x) => <MatchTicket key={x} x={mix(540, x, split)} y={mix(592, 600, split)} width={mix(385, 345, split)} tone="red" rotate={x > 540 ? 4 * split : -4 * split} />)}
      {ph > 0.01 && (
        <>
          <TicketPhone x={mix(1300, XR, ph)} y={1010} press={press} accent={A.blue} result={split > 0.9 ? 'ok' : null} />
          <TicketPhone x={mix(-220, XL, ph)} y={1010} press={press} accent={A.yellow} result={split > 0.9 ? 'ok' : null} />
          <Person x={mix(1300, XR + 120, ph)} y={1250} size={132} {...AMIN} name={undefined} mood={split > 0.9 ? 'happy' : 'calm'} look={-0.6} />
          <Person x={mix(-220, XL - 120, ph)} y={1250} size={132} {...YACINE} name={undefined} mood={split > 0.9 ? 'happy' : 'calm'} look={0.6} />
        </>
      )}
      {t >= E(2, 'first') && t < E(2, 'split') && <StickerPill text="ضغط هو الأول؟" tone="blue" p={first} size={50} style={{ left: XR, top: 672, translate: '-50% 0' }} />}
      {t >= E(2, 'wait') && t < E(2, 'split') && <XStamp p={wait} size={150} style={{ left: XR - 75, top: 632 }} />}
      {split > 0 && <StickerPill text="تتباع للزوج؟!" tone="red" p={pop(t, E(2, 'split') + 0.3, fps)} size={80} rotate={-3} style={{ left: 540, top: 330, translate: '-50% 0' }} />}
      {paper < 0.5 && (
        <div style={{ position: 'absolute', left: 165, top: 1440, background: 'rgba(11,15,21,0.72)', borderRadius: 10, padding: '6px 14px' }}>
          <Mono size={18} color="#F4F4F0">PHOTO: FAN OF THE PAGE · CC BY-SA 2.0</Mono>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** One request to the database and its answer. Scenes 3, 4 and 9 run the same picture on purpose. */
const Request: React.FC<{ x: number; ask: number; answer: number; text: string; good: boolean }> = ({ x, ask, answer, text, good }) => {
  const { t, fps } = useClock();
  const up = ramp(t, ask, ask + 0.75, EASE_IN_OUT);
  const down = ramp(t, answer, answer + 0.45, EASE_IN_OUT);
  const sx = x > 540 ? 1 : -1;
  const line = ramp(t, ask - 0.35, ask + 0.2);
  return (
    <>
      <DrawPath d={`M${x} 1010 V880 Q${x} 800 ${540 + sx * 60} 800`} p={line} color={D.glow} width={7} dashed />
      {up > 0 && down < 0.02 && <Chip x={x - sx * 14} y={mix(990, 850, up)} text="مازال كاين؟" p={pop(t, ask, fps)} />}
      {down > 0 && <Chip x={x - sx * 14} y={mix(850, 965, down)} text={text} bg={good ? A.green : A.red} color="#fff" size={48} />}
    </>
  );
};

/** 3-4: the same question twice, the same answer twice, and a counter that never moved. */
export const Ask: React.FC = () => {
  const { t, fps } = useClock();
  const second = t >= scene(4).startSec;
  const dbp = pop(t, E(3, 'db'), fps, SPRING.soft);
  const amin = pop(t, E(3, 'show'), fps);
  const yac = pop(t, E(4, 'show'), fps);
  const pulse = Math.max(0, 1 - Math.abs(t - E(3, 'one') - 0.2) * 3, 1 - Math.abs(t - E(4, 'one') - 0.2) * 3);
  const still = pop(t, E(4, 'still'), fps);
  const showStill = t >= E(4, 'still') && t < E(4, 'answer') + 1.4;
  const pr = E(3, 'press');
  const press = ramp(t, pr, pr + 0.12) * (1 - ramp(t, pr + 0.4, pr + 0.6));
  const phoneOut = ramp(t, E(3, 'db') - 0.25, E(3, 'db') + 0.1);
  return (
    <AbsoluteFill>
      <GridCanvas mode="dark" drift={t * 8} />
      {phoneOut < 1 && <div style={{ opacity: 1 - phoneOut }}><TicketPhone x={540} y={720} w={340} press={press} accent={A.blue} p={amin} /></div>}
      <Person x={mix(540, XR, phoneOut)} y={mix(1130, 1110, phoneOut)} size={175} {...AMIN} p={amin} dark mood={t > E(3, 'answer') + 0.4 ? 'happy' : 'calm'} look={-0.6} />
      <Person x={XL} y={1110} size={175} {...YACINE} p={yac} dark mood={t > E(4, 'answer') + 0.4 ? 'happy' : 'calm'} look={0.6} />
      {dbp > 0.01 && <StockDb x={540} y={605} value={1} p={dbp} pulse={pulse} />}
      <Request x={XR} ask={E(3, 'ask')} answer={E(3, 'answer')} text="إيه، وحدة" good />
      {second && <Request x={XL} ask={E(4, 'ask')} answer={E(4, 'answer')} text="إيه، وحدة" good />}
      {showStill && <StickerPill text="مازال ما تنقّصتش!" tone="yellow" p={still} size={48} rotate={-3} style={{ left: 540, top: 385, translate: '-50% 0' }} />}
    </AbsoluteFill>
  );
};

/** 5: both paid, one seat, one long awkward look. */
export const DoubleSale: React.FC = () => {
  const { t, fps } = useClock();
  const a = pop(t, E(5, 'buyA'), fps);
  const b = pop(t, E(5, 'buyY'), fps);
  const paid = pop(t, E(5, 'paid'), fps);
  const seat = ramp(t, E(5, 'seat') - 0.15, E(5, 'seat') + 0.3);
  const land = ramp(t, E(5, 'seat') + 0.05, E(5, 'seat') + 0.6, EASE_IN_OUT);
  const meet = pop(t, E(5, 'meet'), fps, SPRING.soft);
  const stare = ramp(t, E(5, 'stare'), E(5, 'stare') + 0.15);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      {seat < 1 && (
        <div style={{ opacity: 1 - seat }}>
          <Person x={XR} y={900} size={220} {...AMIN} mood={a > 0.5 ? 'happy' : 'calm'} />
          <Person x={XL} y={900} size={220} {...YACINE} mood={b > 0.5 ? 'happy' : 'calm'} />
          <StickerPill text="خلّص ✓" tone="green" p={paid} size={52} style={{ left: XR, top: 1120, translate: '-50% 0' }} />
          <StickerPill text="خلّص ✓" tone="green" p={paid} size={52} style={{ left: XL, top: 1120, translate: '-50% 0' }} />
        </div>
      )}
      {seat > 0 && (
        <Card lift style={{ left: 165, top: 420, width: 750, height: 860, overflow: 'hidden', opacity: seat }}>
          <Img src={staticFile('last-ticket/images/seats.jpg')} style={{ position: 'absolute', width: 1290, left: -178, top: -800, scale: `${1 + seat * 0.02}` }} />
        </Card>
      )}
      <MatchTicket x={mix(XR, 640, land)} y={mix(650, 555, land)} width={350} tone="red" rotate={mix(3, 7, land)} opacity={Math.min(1, a * 3)} scale={0.6 + 0.4 * a} />
      <MatchTicket x={mix(XL, 440, land)} y={mix(650, 565, land)} width={350} tone="red" rotate={mix(-3, -7, land)} opacity={Math.min(1, b * 3)} scale={0.6 + 0.4 * b} />
      {seat > 0.5 && stare === 0 && <StickerPill text="كرسي واحد" tone="yellow" p={pop(t, E(5, 'seat') + 0.5, fps)} size={54} style={{ left: 540, top: 690, translate: '-50% 0' }} />}
      {meet > 0.01 && (
        <>
          <Person x={mix(1000, 642, meet)} y={930} size={225} {...AMIN} name={undefined} mood={stare > 0.5 ? 'shock' : 'happy'} look={-stare} p={meet} />
          <Person x={mix(80, 438, meet)} y={930} size={225} {...YACINE} name={undefined} mood={stare > 0.5 ? 'shock' : 'happy'} look={stare} p={meet} />
        </>
      )}
      {stare > 0 && <Ar x={540} y={745} size={130} color={A.red} p={pop(t, E(5, 'stare'), fps)}>؟!</Ar>}
    </AbsoluteFill>
  );
};

/** 6: name the bug on a time line, then show that the result depends on who gets there first. */
export const Race: React.FC = () => {
  const { t, fps } = useClock();
  const race = pop(t, E(6, 'race'), fps, SPRING.soft);
  const gap = ramp(t, E(6, 'gap'), E(6, 'gap') + 0.5);
  const inP = pop(t, E(6, 'gap') + 0.35, fps);
  const f1 = ramp(t, E(6, 'flip'), E(6, 'flip') + 0.4, EASE_IN_OUT);
  const f2 = ramp(t, E(6, 'flip2'), E(6, 'flip2') + 0.35, EASE_IN_OUT);
  const k = f1 - f2;
  const y0 = 760;
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <Term y={400} term="Race Condition" gloss="زوج يتسابقو على نفس الحاجة" p={pop(t, E(6, 'term'), fps)} />
      {race > 0.01 && (
        <div style={{ opacity: Math.min(1, race * 2) }}>
          <DrawPath d={`M880 ${y0} H200`} p={race} width={8} arrow />
          <Chip x={795} y={y0 - 75} text="كاين؟" bg={AMIN.color} size={40} />
          <Chip x={285} y={y0 - 75} text="شراء" bg={AMIN.color} size={40} />
          {[795, 285].map((x) => <div key={x} style={{ position: 'absolute', left: x - 14, top: y0 - 14, width: 28, height: 28, borderRadius: 99, background: L.ink }} />)}
          <div style={{ position: 'absolute', left: 285 + (1 - gap) * 510, width: 510 * gap, top: y0 - 24, height: 48, background: A.yellow, opacity: 0.8, borderRadius: 10, border: gap > 0.05 ? `3px solid ${L.ink}` : 'none', boxSizing: 'border-box' }} />
          <Chip x={540} y={y0 + 80} text="ياسين دخل هنا" bg={A.yellow} p={inP} size={42} />
        </div>
      )}
      {race > 0.01 && (
        <>
          <Person x={mix(XR, XL, k)} y={1070} size={175} {...AMIN} p={race} mood={k < 0.5 ? 'happy' : 'sad'} />
          <Person x={mix(XL, XR, k)} y={1070} size={175} {...YACINE} p={race} mood={k < 0.5 ? 'sad' : 'happy'} />
          <MatchTicket x={540} y={1090} width={225} />
          <StickerPill text="1" tone="green" p={race} rotate={0} size={48} style={{ left: XR + 62, top: 955 }} />
        </>
      )}
    </AbsoluteFill>
  );
};
