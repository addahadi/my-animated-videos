import React from 'react';
import { ChoiceButton, SendGlyph } from '../../../components/Banking';
import { DeadlineBar, Hairball, InvoiceCard, NetworkGraph, allPairs, ringLayout, type NetNode } from '../../../components/Cost';
import { Counter, DrawPath, quadPoint } from '../../../components/Diagram';
import { EndCard } from '../../../components/EndCard';
import { BookGlyph, BossGlyph, CalendarGlyph, ClockIcon, CommentIcon, EyesGlyph, FigureGlyph } from '../../../components/Icons';
import { Card, Mono, Stamp, StickerPill, XStamp } from '../../../components/Labels';
import { TermLabel, UserGlyph } from '../../../components/Web';
import { arabic, display, mono } from '../../../fonts';
import { mix, ramp } from '../../../lib/time';
import { EASE_IN, EASE_IN_OUT, EASE_OUT } from '../../../theme';
import { E, R as RANGE } from '../tl';
import { A, Chapter, Headline, INVOICE, L, useScene } from './parts';

/* ================================================================ 16 share beat (no voice) */

export const ShareCard: React.FC = () => {
  const { t, P } = useScene();
  const card = P(E(16, 'card'), 'soft');
  const eyes = P(E(16, 'card') + 0.35);
  const send = ramp(t, E(16, 'sendIcon'), E(16, 'sendIcon') + 0.8, EASE_IN_OUT);
  const friend = P(E(16, 'sendIcon') - 0.1);
  const from: [number, number] = [300, 990];
  const ctrl: [number, number] = [520, 1180];
  const to: [number, number] = [770, 1050];
  const [px, py] = quadPoint(from, ctrl, to, send);
  return (
    <>
      <Card lift style={{ left: 170, top: 480, width: 740, height: 400, opacity: Math.min(1, card * 3), scale: `${0.85 + 0.15 * card}`, rotate: '-1.5deg', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
        <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 80, color: L.ink, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
          ابعثو لصاحبك
        </div>
        <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 54, color: L.ink, lineHeight: 1.1, whiteSpace: 'nowrap', padding: '8px 22px 2px', background: A.beige, borderRadius: 14 }}>
          اللي يقول البرمجة ساهلة
        </div>
      </Card>
      <div style={{ position: 'absolute', left: 790, top: 420, width: 130, height: 130, borderRadius: 99, background: A.yellow, border: `3px solid ${L.ink}`, boxShadow: '4px 6px 0 rgba(11,15,21,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, eyes * 3), scale: `${0.5 + 0.5 * eyes}`, rotate: `${-12 + 8 * Math.sin(t * 4)}deg` }}>
        <EyesGlyph size={86} />
      </div>
      <DrawPath d={`M${from[0]} ${from[1]} Q ${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`} p={send} dashed width={4} color={L.ink} opacity={0.45} />
      <div style={{ position: 'absolute', left: from[0] - 60, top: from[1] - 60, width: 120, height: 120, borderRadius: 99, background: L.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, card * 3), scale: `${0.6 + 0.4 * card}` }}>
        <SendGlyph size={60} color="#F4F4F0" />
      </div>
      {send > 0 && send < 1 && (
        <div style={{ position: 'absolute', left: px - 30, top: py - 30, rotate: '20deg' }}>
          <SendGlyph size={60} fill={A.yellow} />
        </div>
      )}
      <Card style={{ left: to[0] - 10, top: to[1] - 90, width: 170, height: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: Math.min(1, friend * 3), scale: `${0.6 + 0.4 * friend}` }}>
        <UserGlyph size={70} fill={A.blue} />
        <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 34, color: L.ink }}>صاحبك</span>
      </Card>
    </>
  );
};

/* ================================================================ 17-18 manager question -> Brooks's law */

/**
 * Scenes 17 and 18. 17: «باش تكمل بكري؟», you are the manager, the two answers and the comment sticker.
 * 18: the answers move up, votes fill (most pick + people), the stamp lands on «+ ناس», Brooks's law,
 * then the late project bar: people join and the overrun grows.
 */
export const ManagerChoice: React.FC = () => {
  const { t, P } = useScene();
  const [s18] = RANGE(18);
  const q = P(E(17, 'question'));
  const boss = P(E(17, 'boss'));
  const optA = P(E(17, 'optPeople'));
  const optB = P(E(17, 'optTime'));
  const comment = P(E(17, 'comment'));
  const out17 = ramp(t, s18 - 0.05, s18 + 0.35, EASE_IN);
  const up = ramp(t, s18, s18 + 0.5, EASE_IN_OUT);
  const votes = ramp(t, E(18, 'votePeople'), E(18, 'votePeople') + 1.2, EASE_OUT);
  const stamp = P(E(18, 'but'), 'snappy');
  const term = P(E(18, 'term'));
  const barIn = ramp(t, E(18, 'addPeople') - 0.6, E(18, 'addPeople') - 0.1, EASE_OUT);
  const joiners = [0, 1, 2].map((i) => P(E(18, 'addPeople') + i * 0.18));
  const grow = ramp(t, E(18, 'lateMore') - 0.25, E(18, 'lateMore') + 0.35, EASE_OUT);
  const late = P(E(18, 'lateMore') + 0.1);
  const shake = t > E(18, 'lateMore') ? Math.sin((t - E(18, 'lateMore')) * 55) * 6 * Math.max(0, 1 - (t - E(18, 'lateMore')) / 0.45) : 0;
  const btnY = mix(880, 440, up);
  const BAR = { left: 180, top: 1030, width: 720 };
  const deadline = 0.6;
  const done = mix(0.74, 0.97, grow);
  return (
    <>
      <div style={{ opacity: 1 - out17 }}>
        <Headline p={q} size={66} style={{ top: 420 }}>
          باش تكمل اللعبة بكري؟
        </Headline>
        <Card style={{ left: 300, top: 545, width: 480, height: 270, opacity: Math.min(1, boss * 3), scale: `${0.6 + 0.4 * boss}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <BossGlyph size={120} fill={A.beige} />
          <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 52, color: L.ink, lineHeight: 1 }}>
            المدير = انت
          </div>
        </Card>
        <StickerPill text="قولها في الكومنت" tone="ink" p={comment} rotate={-3} size={46} icon={<CommentIcon size={44} color="#F4F4F0" />} style={{ left: 540, top: 1080, translate: '-50% 0px' }} />
      </div>
      <ChoiceButton text="+ ناس" tone="blue" p={optA} icon={<UserGlyph size={54} color="#FFFFFF" />} style={{ left: 570, top: btnY, width: 310 }} />
      <ChoiceButton text="+ وقت" tone="yellow" p={optB} icon={<ClockIcon size={54} hand={Math.max(0, t - E(17, 'optTime')) * 0.6} />} style={{ left: 200, top: btnY, width: 310 }} />
      {/* votes */}
      {up > 0.01 && (
        <>
          {[
            { x: 570, v: 0.8, c: A.blue, label: '80%' },
            { x: 200, v: 0.2, c: A.yellow, label: '20%' },
          ].map((b, i) => (
            <div key={i} style={{ position: 'absolute', left: b.x, top: 590, width: 310, opacity: up }}>
              <div style={{ height: 26, borderRadius: 99, border: `3px solid ${L.ink}`, background: L.surface, overflow: 'hidden' }}>
                <div style={{ width: `${b.v * votes * 100}%`, height: '100%', background: b.c }} />
              </div>
              <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
                <Mono size={18}>VOTES</Mono>
                <Mono size={18} color={L.ink}>
                  {Math.round(b.v * votes * 100)}%
                </Mono>
              </div>
            </div>
          ))}
          <Stamp text="غلط" p={stamp} size={72} rotate={-12} style={{ left: 725, top: 572, translate: '-50% 0px', background: 'rgba(238,238,234,0.92)', mixBlendMode: 'normal' }} />
        </>
      )}
      {/* Brooks's law */}
      <TermLabel term="BROOKS'S LAW" gloss="تزيد ناس لمشروع معطل = يتعطل أكثر" p={term} size={46} style={{ left: 540, top: 700, translate: '-50% 0px' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 878, display: 'flex', justifyContent: 'center', opacity: Math.min(1, term * 2) }}>
        <Mono size={20}>FRED BROOKS · 1975</Mono>
      </div>
      {barIn > 0 && (
        <div style={{ translate: `${shake}px 0px` }}>
          <DeadlineBar width={BAR.width} p={barIn} done={done} deadline={deadline} startLabel="PROJECT" deadlineLabel="DEADLINE" style={{ left: BAR.left, top: BAR.top }} />
          {joiners.map((p, i) => (
            <div key={i} style={{ position: 'absolute', left: BAR.left + 40 + i * 70, top: BAR.top + 52 + (1 - Math.min(p, 1)) * -90, width: 62, height: 62, borderRadius: 99, background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 3) }}>
              <UserGlyph size={44} fill={A.blue} />
            </div>
          ))}
          <StickerPill text="يتعطل أكثر" tone="red" p={late} rotate={4} size={40} style={{ left: BAR.left + BAR.width * 0.97, top: BAR.top + 140, translate: '-80% 0px' }} />
        </div>
      )}
    </>
  );
};

/* ================================================================ 19-21 the communication network */

const C = { x: 540, y: 770 };
const R5 = 240;
const R10 = 268;

/**
 * Scenes 19, 20 and 21. 19: four people and their 6 lines, a newcomer (yellow) arrives, learns, then draws one
 * line to each. 20: the ring grows to 10 and all 45 lines draw; the counter lands on 45 and the formula appears.
 * 21: the camera pulls out to a red hairball (a picture of 4,700 people) and the counter rolls to 11,094,405.
 */
export const Network: React.FC = () => {
  const { t, P } = useScene();
  const [s19] = RANGE(19);
  const newcomer = P(E(19, 'newcomer'), 'soft');
  const fly = ramp(t, E(19, 'newcomer'), E(19, 'newcomer') + 0.6, EASE_OUT);
  const learn = P(E(19, 'learn'));
  const talk = ramp(t, E(19, 'talkLines'), E(19, 'talkLines') + 0.6, EASE_OUT);
  const talkChip = P(E(19, 'talkLines') + 0.35);
  const learnOut = ramp(t, E(20, 'nodes') - 0.2, E(20, 'nodes') + 0.1);
  // 20
  const grow = ramp(t, E(20, 'nodes'), E(20, 'nodes') + 0.5, EASE_IN_OUT);
  const lines = ramp(t, E(20, 'linesDraw'), E(20, 'count45') - 0.05, EASE_IN_OUT);
  const formula = P(E(20, 'formula'));
  // 21
  const zoom = ramp(t, E(21, 'zoomOut'), E(21, 'zoomOut') + 1.0, EASE_IN_OUT);
  const hair = ramp(t, E(21, 'zoomOut') + 0.3, E(21, 'countRoll'), EASE_OUT);
  const staff = P(E(21, 'zoomOut') + 0.2);
  const roll = ramp(t, E(21, 'countRoll'), E(21, 'count11M'), EASE_OUT);
  const hit = t >= E(21, 'count11M') ? 1 - ramp(t, E(21, 'count11M'), E(21, 'count11M') + 0.4) : 0;
  const stamp = P(E(21, 'stamp'), 'snappy');

  const p5 = ringLayout(5, C.x, C.y, R5);
  const p10 = ringLayout(10, C.x, C.y, R10);
  // the first 5 of the 10-ring are spread to even positions so the newcomers fill the gaps
  const map5to10 = [0, 2, 4, 6, 8];
  const order = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9];
  const zs = mix(1, 0.2, zoom);
  const zp = (x: number, y: number) => ({ x: C.x + (x - C.x) * zs, y: C.y + (y - C.y) * zs });

  const nodes: NetNode[] = [];
  for (let k = 0; k < 10; k++) {
    const slot = order[k];
    let x: number;
    let y: number;
    let p: number;
    let tone: NetNode['tone'] = 'blue';
    if (k < 5) {
      const a = p5[k];
      const b = p10[map5to10[k]];
      x = mix(a.x, b.x, grow);
      y = mix(a.y, b.y, grow);
      if (k < 4) p = P(s19 - 0.3 + k * 0.08, 'soft');
      else {
        p = newcomer;
        x = mix(1000, x, fly);
        tone = grow > 0.5 ? 'blue' : 'yellow';
      }
    } else {
      const b = p10[slot];
      x = b.x;
      y = b.y;
      p = P(E(20, 'nodes') + 0.1 + (k - 5) * 0.08);
    }
    const z = zp(x, y);
    nodes.push({ x: z.x, y: z.y, p, tone, size: 84 * mix(1, 0.4, zoom) });
  }
  const pairs = allPairs(10);
  const edges = pairs.map(([a, b], i) => {
    let p = 0;
    if (b < 4) p = ramp(t, s19 - 0.1 + i * 0.05, s19 + 0.2 + i * 0.05);
    else if (b === 4) p = talk;
    else p = Math.max(0, Math.min(1, (lines * 36.5 - (i - 10)) / 1.5));
    return { a, b, p, color: b === 4 && grow < 0.5 ? A.yellow : undefined, width: mix(4, 2, zoom), opacity: mix(0.8, 0.5, zoom) };
  });
  const drawn = edges.filter((e) => e.p > 0.98).length;
  const count = t < E(21, 'countRoll') ? drawn : mix(45, 11_094_405, roll);
  const nc = nodes[4];

  return (
    <>
      {t < E(20, 'nodes') + 0.3 && <Chapter text="علاش؟" at={E(19, 'why')} />}
      <Hairball r={375} cx={C.x} cy={C.y} p={hair} seed="gta6-staff" />
      <NetworkGraph nodes={nodes} edges={edges} />
      {/* newcomer's chips */}
      <div style={{ opacity: 1 - learnOut }}>
        <StickerPill text="يتعلم" tone="yellow" p={learn} rotate={-4} size={38} icon={<BookGlyph size={38} />} style={{ left: nc.x - 60, top: nc.y - 130 }} />
        <StickerPill text="يتفاهم" tone="ink" p={talkChip} rotate={4} size={38} style={{ left: nc.x - 40, top: nc.y + 60 }} />
      </div>
      <StickerPill text="4,700 بنادم" tone="blue" p={staff} rotate={-3} size={44} style={{ left: 540, top: 410, translate: '-50% 0px' }} />
      {/* counter */}
      <Card lift style={{ left: 540, top: 1110, translate: '-50% 0px', padding: '14px 34px 10px', display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, P(s19 + 0.2) * 3), scale: `${1 + 0.08 * hit}` }}>
        <Counter value={count} style={{ fontSize: zoom > 0 ? 76 : 84, color: t >= E(21, 'countRoll') ? A.red : L.ink, lineHeight: 1 }} />
        <span dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 44, color: L.ink, whiteSpace: 'nowrap', paddingTop: 6 }}>
          خط تواصل
        </span>
      </Card>
      {formula > 0.01 && (
        <div style={{ position: 'absolute', left: 540, top: 1230, translate: '-50% 0px', opacity: Math.min(1, formula * 3), scale: `${0.7 + 0.3 * formula}` }}>
          <div style={{ padding: '6px 18px', borderRadius: 12, background: L.ink }}>
            <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 26, color: '#F4F4F0', whiteSpace: 'nowrap' }}>{zoom > 0.5 ? 'n(n-1)/2 · n = 4,711' : 'n(n-1)/2 = 10×9/2 = 45'}</span>
          </div>
        </div>
      )}
      <Stamp text="11 مليون" p={stamp} size={96} rotate={-10} style={{ left: 540, top: 720, translate: '-50% 0px', background: 'rgba(238,238,234,0.85)', mixBlendMode: 'normal' }} />
    </>
  );
};

/* ================================================================ 22 nine women, one month */

export const NineMonths: React.FC = () => {
  const { t, P } = useScene();
  const figs = Array.from({ length: 9 }).map((_, i) => P(E(22, 'figures') + i * 0.06));
  const label = P(E(22, 'figures') + 0.5);
  const cal = P(E(22, 'calendar'));
  const x = P(E(22, 'xStamp'), 'snappy');
  const neq = ramp(t, E(22, 'calendar') - 0.2, E(22, 'calendar') + 0.1);
  return (
    <>
      <div dir="rtl" style={{ position: 'absolute', left: 175, width: 730, top: 450, display: 'flex', justifyContent: 'space-between' }}>
        {figs.map((p, i) => (
          <div key={i} style={{ opacity: Math.min(1, p * 3), translate: `0px ${(1 - Math.min(p, 1)) * 40}px` }}>
            <FigureGlyph size={74} fill={A.beige} />
          </div>
        ))}
      </div>
      <StickerPill text="9 نساء" tone="ink" p={label} rotate={-3} size={44} style={{ left: 540, top: 560, translate: '-50% 0px' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 650, display: 'flex', justifyContent: 'center', opacity: neq }}>
        <span style={{ fontFamily: display, fontWeight: 900, fontSize: 110, color: L.ink, lineHeight: 1 }}>{x > 0.5 ? '≠' : '='}</span>
      </div>
      <Card style={{ left: 330, top: 790, width: 420, height: 300, opacity: Math.min(1, cal * 3), scale: `${0.6 + 0.4 * cal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <CalendarGlyph size={120} fill={A.beige} />
        <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 50, color: L.ink, lineHeight: 1 }}>
          طفل في شهر
        </div>
        <Mono size={18}>1 MONTH</Mono>
      </Card>
      <XStamp p={x} size={220} style={{ left: 430, top: 830 }} />
    </>
  );
};

/* ================================================================ 23 save frame */

export const SaveFrame: React.FC = () => {
  const { t, P } = useScene();
  const bill = P(E(23, 'billIn'), 'soft');
  const rows = [0, 1, 2, 3].map((i) => P(E(23, 'rows') + i * 0.15));
  const yes = P(E(23, 'buyPeople'));
  const no = P(E(23, 'notTime'));
  const stamp = P(E(23, 'notTime') + 0.35, 'snappy');
  const formula = ramp(t, E(23, 'notTime') + 0.6, E(23, 'notTime') + 1.0);
  const Badge: React.FC<{ ok: boolean; p: number }> = ({ ok, p }) => (
    <div style={{ width: 54, height: 54, borderRadius: 99, background: ok ? A.green : A.red, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${p}`, flexShrink: 0 }}>
      <svg width="28" height="28" viewBox="0 0 24 24">
        <path d={ok ? 'M4 12l5 5 11-11' : 'M5 5l14 14M19 5L5 19'} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
  const line = (text: string, ok: boolean, p: number) => (
    <div dir="rtl" style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(1, p * 3), translate: `${(1 - Math.min(p, 1)) * -40}px 0px` }}>
      <Badge ok={ok} p={Math.min(1.1, p)} />
      <span style={{ fontFamily: arabic, fontWeight: 900, fontSize: 52, color: ok ? L.ink : A.red, lineHeight: 1.1, paddingTop: 6, whiteSpace: 'nowrap' }}>{text}</span>
    </div>
  );
  return (
    <>
      <InvoiceCard
        width={740}
        title={INVOICE.title}
        heading={INVOICE.heading}
        p={bill}
        rowH={88}
        labelSize={42}
        style={{ left: 170, top: 400 }}
        rows={[
          { label: 'شهريات', value: '≈ $1.15B', tone: 'yellow', p: rows[0], hl: 1 },
          { label: 'engine + tools', value: 'SOFTWARE', tone: 'ink', p: rows[1] },
          { label: 'فن + motion capture', value: 'PEOPLE', tone: 'blue', p: rows[2] },
          { label: 'testing', value: 'QA', tone: 'ink', p: rows[3] },
        ]}
        footer={
          <div style={{ marginTop: 18 }}>
            <div style={{ height: 0, borderTop: `3px dashed rgba(11,15,21,0.35)`, marginBottom: 18 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {line('الدراهم تشري الناس', true, yes)}
              {line('بصح ما تشريش الوقت', false, no)}
            </div>
            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-start', opacity: formula }}>
              <span dir="ltr" style={{ fontFamily: mono, fontWeight: 800, fontSize: 24, color: L.ink, letterSpacing: '0.04em' }}>
                LINES = n(n-1)/2
              </span>
            </div>
          </div>
        }
      />
      <Stamp text="ما يتشراش" p={stamp} size={62} rotate={-8} style={{ left: 520, top: 1195 }} />
    </>
  );
};

/* ================================================================ 24 end card */

export const EndScene: React.FC = () => {
  const { t, P } = useScene();
  const [a] = RANGE(24);
  const objs = P(a + 0.1, 'soft');
  const teaser = P(a + 0.55);
  const p10 = ringLayout(6, 0, 0, 92);
  return (
    <EndCard
      bg={ramp(t, a, a + 0.25)}
      drift={(t - a) * 10}
      mark={P(a + 0.25, 'soft')}
      scan={ramp(t, a + 0.45, a + 1.1, EASE_IN_OUT)}
      tagline={ramp(t, a + 0.6, a + 1.0)}
      stamp={P(a + 0.55, 'snappy')}
      button={P(E(24, 'button'))}
      breathe={t > a + 1.2 ? 1 + 0.03 * Math.sin((t - a) * 5) : 1}
      buttonText="تابع باش ما يفوتكش الجاي"
      objects={
        <>
          <div style={{ position: 'absolute', left: 170, top: 560, width: 700, scale: '0.52', transformOrigin: '0 0', rotate: '-3deg', opacity: Math.min(1, objs * 3) }}>
            <InvoiceCard
              width={700}
              title={INVOICE.title}
              heading={INVOICE.heading}
              rowH={80}
              labelSize={40}
              rows={[
                { label: 'شهريات', value: '≈ $1.15B', tone: 'yellow', hl: 1 },
                { label: 'engine + tools', value: 'SOFTWARE' },
                { label: 'فن + motion capture', value: 'PEOPLE', tone: 'blue' },
                { label: 'testing', value: 'QA' },
              ]}
              style={{ left: 0, top: 0 }}
            />
          </div>
          <Card style={{ left: 640, top: 590, width: 250, height: 250, opacity: Math.min(1, objs * 3), scale: `${0.7 + 0.3 * objs}`, rotate: '3deg' }}>
            <NetworkGraph
              w={250}
              h={250}
              nodeSize={40}
              nodes={p10.map((q) => ({ x: 125 + q.x, y: 125 + q.y, p: 1 }))}
              edges={allPairs(6).map(([a2, b2]) => ({ a: a2, b: b2, p: 1, width: 2.5, opacity: 0.6 }))}
            />
          </Card>
          <StickerPill text="الجاي: NPCs تاع GTA 6" tone="ink" p={teaser} rotate={-3} size={38} style={{ left: 540, top: 440, translate: '-50% 0px' }} />
        </>
      }
    />
  );
};

