import React from 'react';
import { AbsoluteFill } from 'remotion';
import { GridCanvas } from '../../components/Canvas';
import { DrawPath } from '../../components/Diagram';
import { EndCard } from '../../components/EndCard';
import { LockIcon } from '../../components/Icons';
import { Card, SpeechBubble, StickerPill } from '../../components/Labels';
import { MatchTicket, Person, StockDb } from '../../components/Ticket';
import { arabic } from '../../fonts';
import { mix, pop, ramp, useClock } from '../../lib/time';
import { EASE_IN_OUT, SPRING } from '../../theme';
import { A, AMIN, Ar, Chip, D, L, Term, Tick, TicketPhone, XL, XR, YACINE } from './kit';
import { E, scene } from './tl';

const Padlock: React.FC<{ x: number; y: number; size: number; open: number; p?: number; fill?: string }> = ({ x, y, size, open, p = 1, fill = A.yellow }) => (
  <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * p}` }}>
    <LockIcon size={size} open={open} fill={fill} color={L.ink} />
  </div>
);

/** 7: a shop fitting room that turns into a locked database row. */
export const Lock: React.FC = () => {
  const { t, fps } = useClock();
  const room = pop(t, E(7, 'room'), fps, SPRING.soft);
  const enter = ramp(t, E(7, 'enter'), E(7, 'enter') + 0.8, EASE_IN_OUT);
  const shut = ramp(t, E(7, 'shut'), E(7, 'shut') + 0.4, EASE_IN_OUT);
  const db = ramp(t, E(7, 'db'), E(7, 'db') + 0.5);
  const lock = pop(t, E(7, 'lock'), fps);
  const wait = t > E(7, 'wait');
  const q = pop(t, E(7, 'q'), fps);
  const x0 = 370;
  const w = 340;
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      {db > 0 && <AbsoluteFill style={{ opacity: db }}><GridCanvas mode="dark" drift={t * 8} /></AbsoluteFill>}
      {t < E(7, 'room') + 0.15 && <Ar x={540} y={800} size={190} p={q}>والحل؟</Ar>}
      {room > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, opacity: Math.min(1, room * 2) }}>
          {/* cabin */}
          <Card style={{ left: x0, top: 560, width: w, height: 560, borderRadius: 18, background: db > 0.5 ? D.panel : '#D9C9A6', border: `5px solid ${db > 0.5 ? D.marker : L.ink}`, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 95, top: 40, width: 140, height: 250, borderRadius: 70, background: 'rgba(255,255,255,0.4)', opacity: 1 - db }} />
          </Card>
          <Person x={mix(850, 540, enter)} y={960} size={190} {...AMIN} name={undefined} mood="happy" look={-0.5} />
          {/* door, hinged on the left */}
          <div style={{ position: 'absolute', left: x0, top: 560, width: w * shut, height: 560, borderRadius: 18, background: db > 0.5 ? '#2C4C78' : '#B98B58', border: shut > 0.02 ? `5px solid ${db > 0.5 ? D.marker : L.ink}` : 'none', boxSizing: 'border-box', overflow: 'hidden' }}>
            {db < 0.5 && [140, 280, 420].map((y) => <div key={y} style={{ position: 'absolute', left: 0, right: 0, top: y, height: 4, background: 'rgba(11,15,21,0.25)' }} />)}
          </div>
          <div dir="rtl" style={{ position: 'absolute', left: 300, width: 480, top: 480, textAlign: 'center', fontFamily: arabic, fontWeight: 900, fontSize: 48, color: db > 0.5 ? D.text : L.ink }}>{db > 0.5 ? 'قاعدة البيانات' : 'كابينة القياس'}</div>
          {db > 0.5 && <MatchTicket x={540} y={760} width={270} />}
          {shut > 0.9 && <Padlock x={540} y={db > 0.5 ? 970 : 840} size={db > 0.5 ? 170 : 130} open={db > 0.5 ? 1 - Math.min(1, lock) : 0} p={db > 0.5 ? 1 : pop(t, E(7, 'shut') + 0.4, fps)} />}
          <Person x={240} y={960} size={175} {...YACINE} dark={db > 0.5} mood={wait ? 'sad' : 'calm'} look={Math.sin(t * 3) * 0.8} p={room} />
          {wait && <StickerPill text="استنّى" tone="yellow" p={pop(t, E(7, 'wait'), fps)} size={46} style={{ left: 240, top: 780, translate: '-50% 0' }} />}
          {db > 0.5 && <StickerPill text="أمين لداخل" tone="blue" p={pop(t, E(7, 'db') + 0.5, fps)} size={40} rotate={0} style={{ left: 540, top: 1150, translate: '-50% 0' }} />}
        </div>
      )}
      <Term y={325} term="Lock" gloss="" p={pop(t, E(7, 'term'), fps)} dark />
    </AbsoluteFill>
  );
};

/** 8: two changes behind one locked door: both, or neither. */
export const Txn: React.FC = () => {
  const { t, fps } = useClock();
  const two = pop(t, E(8, 'two'), fps, SPRING.soft);
  const none = t >= E(8, 'none') && t < E(8, 'back');
  const m = none ? 0 : pop(t, t >= E(8, 'back') ? E(8, 'back') : E(8, 'minus'), fps);
  const n = none ? 0 : pop(t, t >= E(8, 'back') ? E(8, 'back') : E(8, 'name'), fps);
  const both = t >= E(8, 'both') && t < E(8, 'none') ? pop(t, E(8, 'both'), fps) : 0;
  const rows = [
    { label: 'التذاكر', off: '1', on: '0', p: m },
    { label: 'الاسم', off: '؟', on: 'أمين', p: n },
  ];
  return (
    <AbsoluteFill>
      <GridCanvas mode="dark" drift={t * 8} />
      <Card lift style={{ left: 165, top: 590, width: 750, height: 590, borderWidth: 6, borderColor: none ? A.red : A.yellow, background: '#DDE3EA' }} />
      <Padlock x={540} y={590} size={150} open={0} />
      {rows.map((r, i) => (
        <Card key={r.label} style={{ left: 205, top: 700 + i * 220, width: 670, height: 180, opacity: Math.min(1, two * 3), translate: `0px ${(1 - Math.min(1, two)) * (40 + i * 30)}px`, background: none ? '#F6D2D0' : r.p > 0.5 ? '#D3EBDD' : L.surface }}>
          <div dir="rtl" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', fontFamily: arabic, fontWeight: 900, color: L.ink }}>
            <span style={{ fontSize: 56, width: 190 }}>{r.label}</span>
            <span style={{ fontSize: 86, paddingTop: 10, scale: `${1 + (r.p > 0 && r.p < 0.95 ? 0.12 : 0)}` }}>{r.p > 0.3 ? r.on : r.off}</span>
            <Tick p={r.p} bad={none ? 1 : 0} />
          </div>
        </Card>
      ))}
      {both > 0 && <StickerPill text="في زوج" tone="green" p={both} size={72} style={{ left: 540, top: 1195, translate: '-50% 0' }} />}
      {none && <StickerPill text="ولا والو" tone="red" p={pop(t, E(8, 'none'), fps)} size={72} style={{ left: 540, top: 1195, translate: '-50% 0' }} />}
      <Term y={325} term="Transaction" gloss="الكل… ولا والو" p={pop(t, E(8, 'term'), fps)} dark />
    </AbsoluteFill>
  );
};

/** 9: same picture as scenes 3-4, but now the counter has moved. */
export const Zero: React.FC = () => {
  const { t, fps } = useClock();
  const open = ramp(t, E(9, 'open'), E(9, 'open') + 0.35);
  const yac = ramp(t, E(9, 'enter'), E(9, 'enter') + 0.6, EASE_IN_OUT);
  const ask = E(9, 'ask');
  const zero = E(9, 'zero');
  const up = ramp(t, ask, ask + 0.6, EASE_IN_OUT);
  const down = ramp(t, zero, zero + 0.35, EASE_IN_OUT);
  const pulse = Math.max(0, 1 - Math.abs(t - zero - 0.15) * 3);
  return (
    <AbsoluteFill>
      <GridCanvas mode="dark" drift={t * 8} />
      <StockDb x={540} y={605} value={t >= zero ? 0 : '?'} tone={t >= zero ? '#FF8A86' : D.marker} pulse={pulse} />
      {t < zero && <Padlock x={540} y={415} size={150} open={open} fill={open > 0.5 ? A.green : A.yellow} />}
      <Person x={XR + 20} y={1110} size={175} {...AMIN} dark mood="happy" look={-0.4} />
      <MatchTicket x={XR + 15} y={940} width={260} tone="green" owner="أمين" rotate={3} />
      <Person x={mix(130, XL, yac)} y={1110} size={175} {...YACINE} dark mood={down > 0.6 ? 'sad' : 'calm'} look={0.6} p={0.4 + 0.6 * yac} />
      <DrawPath d="M320 1010 V880 Q320 800 480 800" p={ramp(t, ask - 0.3, ask + 0.2)} color={D.glow} width={7} dashed />
      {up > 0 && down < 0.02 && <Chip x={334} y={mix(990, 850, up)} text="مازال كاين؟" p={pop(t, ask, fps)} />}
      {down > 0 && <Chip x={334} y={mix(850, 955, down)} text="لا، صفر" bg={A.red} color="#fff" size={48} />}
      {t >= E(9, 'sold') && <StickerPill text="خلاصو التذاكر" tone="red" p={pop(t, E(9, 'sold'), fps)} size={76} rotate={-3} style={{ left: 540, top: 360, translate: '-50% 0' }} />}
    </AbsoluteFill>
  );
};

/** 10: pressing first is not arriving first. Yacine is "you". */
export const Payoff: React.FC = () => {
  const { t, fps } = useClock();
  const lanes = ramp(t, E(10, 'lanes'), E(10, 'lanes') + 0.6);
  const pY = E(10, 'pressY');
  const pA = E(10, 'pressA');
  const arrive = E(10, 'takes') - 0.15;
  const goA = ramp(t, pA + 0.1, arrive, EASE_IN_OUT);
  const goY = ramp(t, pY + 0.1, arrive + 1.2, (x) => x) * 0.62;
  const won = ramp(t, E(10, 'takes'), E(10, 'takes') + 0.45, EASE_IN_OUT);
  const lockP = pop(t, E(10, 'lock'), fps);
  const strike = ramp(t, E(10, 'strike'), E(10, 'strike') + 0.35);
  const introOut = 1 - ramp(t, E(10, 'notfirst') - 0.3, E(10, 'notfirst'));
  const y0 = 965;
  const y1 = 735;
  const bang = (at: number) => Math.max(0, 1 - Math.abs(t - at - 0.1) * 5);
  const top = mix(700, 588, lanes);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      {introOut > 0 && <div style={{ opacity: introOut }}><Ar x={540} y={440} size={110} p={pop(t, scene(10).startSec + 0.1, fps)}>شكون يدّيها؟</Ar></div>}
      {t >= E(10, 'notfirst') && <Ar x={540} y={390} size={62} p={pop(t, E(10, 'notfirst'), fps)} strike={strike} color={strike > 0.5 ? L.mono : L.ink}>لي ضغط هو الأول</Ar>}
      {t >= E(10, 'lock') && <StickerPill text="لي لحق للقفل هو الأول" tone="green" p={lockP} size={58} rotate={-2} style={{ left: 540, top: 440, translate: '-50% 0' }} />}
      {lanes > 0 && (
        <>
          <DrawPath d={`M${XR} ${y0} V${y1} H640`} p={lanes} color={A.blue} width={14} />
          <DrawPath d={`M${XL} ${y0} V${y1} H440`} p={lanes} color={A.yellow} width={14} dashed />
        </>
      )}
      <MatchTicket x={mix(540, XR, won)} y={mix(top, 860, won)} width={mix(mix(330, 215, lanes), 250, won)} tone={won > 0.5 ? 'green' : 'paper'} owner={won > 0.5 ? 'أمين' : undefined} />
      {lanes > 0 && <Padlock x={540} y={762} size={mix(120, 145, Math.min(1, lockP))} open={goA >= 1 ? 0 : 0.9} p={lanes} fill={goA >= 1 ? A.green : A.yellow} />}
      <Person x={XR} y={1080} size={180} {...AMIN} mood={won > 0.5 ? 'happy' : 'calm'} look={-0.5} />
      <Person x={XL} y={1080} size={180} {...YACINE} mood={won > 0.5 ? 'shock' : 'calm'} look={0.5} />
      {t >= pY && <StickerPill text="نتا ضغطت 1" tone="yellow" p={pop(t, pY, fps)} size={42} rotate={0} style={{ left: XL, top: 1250, translate: '-50% 0', scale: `${1 + bang(pY) * 0.1}` }} />}
      {t >= pA && <StickerPill text="هو ضغط 2" tone="blue" p={pop(t, pA, fps)} size={42} rotate={0} style={{ left: XR, top: 1250, translate: '-50% 0', scale: `${1 + bang(pA) * 0.1}` }} />}
      {goY > 0 && <Dot x={XL} y={mix(y0, y1, goY)} color={A.yellow} />}
      {goA > 0 && goA < 1 && <Dot x={goA < 0.7 ? XR : mix(XR, 620, (goA - 0.7) / 0.3)} y={goA < 0.7 ? mix(y0, y1, goA / 0.7) : y1} color={AMIN.color} />}
      {t >= E(10, 'slow') && <StickerPill text="كونكسيون ثقيلة" tone="red" p={pop(t, E(10, 'slow'), fps)} size={38} style={{ left: XL - 58, top: 660, translate: '-50% 0' }} />}
      {t >= pY && <Card style={{ left: 480, top: 1010, width: 120, height: 58, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: arabic, fontWeight: 800, fontSize: 36, paddingTop: 5 }}>مثال</Card>}
    </AbsoluteFill>
  );
};
const Dot: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <div style={{ position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 99, background: color, border: `5px solid ${L.ink}`, boxSizing: 'border-box', boxShadow: '3px 5px 0 rgba(11,15,21,0.2)' }} />
);

/** 11: the friend who always says tomorrow. */
export const Share: React.FC = () => {
  const { t, fps } = useClock();
  const f = pop(t, E(11, 'friend'), fps, SPRING.soft);
  const q = pop(t, E(11, 'quote'), fps);
  const fade = ramp(t, E(11, 'fade'), E(11, 'fade') + 0.5);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <Ar x={540} y={450} size={58} p={f}>ابعثها لصاحبك تاع «غدوة»</Ar>
      <Person x={710} y={1000} size={320} color="#E9B08E" hair="short" mood={fade > 0.5 ? 'shock' : 'happy'} look={-0.8} p={f} />
      <SpeechBubble p={q} tail="right" size={66} style={{ right: 230, top: 625 }}>
        <span>استنّى، نشريوها غدوة</span>
      </SpeechBubble>
      <MatchTicket x={345} y={1010} width={350} rotate={mix(-4, -14, fade)} opacity={(1 - fade * 0.65) * Math.min(1, f * 3)} />
      {fade > 0 && <StickerPill text="خلاصو" tone="red" p={pop(t, E(11, 'fade'), fps)} size={82} rotate={-9} style={{ left: 345, top: 955, translate: '-50% 0' }} />}
    </AbsoluteFill>
  );
};

/** 12: the opening screen again, now with the lock visible, then the shared end card. */
export const Callback: React.FC = () => {
  const { t, fps } = useClock();
  const p = pop(t, scene(12).startSec, fps, SPRING.soft);
  const pr = E(12, 'press');
  const press = ramp(t, pr, pr + 0.12) * (1 - ramp(t, pr + 0.4, pr + 0.55));
  const sold = t >= E(12, 'sold');
  const know = pop(t, E(12, 'know'), fps);
  const end = E(12, 'voiceEnd') + 0.3;
  const bg = ramp(t, end - 0.15, end + 0.2);
  return (
    <AbsoluteFill>
      <GridCanvas drift={t * 8} />
      <TicketPhone x={420} y={840} w={430} press={press} accent={A.yellow} p={p} result={sold ? 'no' : null} stock={sold ? 'بقات 0' : 'بقات وحدة'} />
      <Person x={235} y={1190} size={170} {...YACINE} name={undefined} mood={sold ? 'sad' : 'happy'} look={0.7} p={p} />
      {know > 0.01 && (
        <>
          <Padlock x={785} y={690} size={210} open={0} p={know} fill={A.green} />
          <StickerPill text="سبقك للقفل" tone="yellow" p={know} size={50} style={{ left: 778, top: 820, translate: '-50% 0' }} />
          <Person x={785} y={1020} size={190} {...AMIN} name={undefined} mood="happy" look={-0.7} p={know} />
        </>
      )}
      {bg > 0 && (
        <EndCard
          bg={bg}
          mark={pop(t, end + 0.1, fps, SPRING.soft)}
          scan={ramp(t, end + 0.5, end + 1.2)}
          tagline={ramp(t, end + 0.4, end + 0.8)}
          button={pop(t, end + 0.6, fps)}
          buttonText="تابع باش ما يفوتكش الجاي"
          drift={t * 8}
          objects={
            <>
              <MatchTicket x={540} y={690} width={430} tone="green" owner="أمين" rotate={-3} />
              <Person x={795} y={830} size={170} {...AMIN} name={undefined} mood="happy" />
              <Person x={285} y={830} size={170} {...YACINE} name={undefined} mood="sad" look={0.8} />
            </>
          }
        />
      )}
    </AbsoluteFill>
  );
};
