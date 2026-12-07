import React from 'react';
import { ImageCard } from '../../../components/Banking';
import { Counter } from '../../../components/Diagram';
import { FormulaStrip, InvoiceCard, PeopleGrid, RangeScale } from '../../../components/Cost';
import { Mono, SpeechBubble, Stamp, StickerPill, ValueTag } from '../../../components/Labels';
import { arabic, display } from '../../../fonts';
import { mix, ramp } from '../../../lib/time';
import { EASE_IN, EASE_IN_OUT, EASE_OUT } from '../../../theme';
import { E, R as RANGE } from '../tl';
import { A, BURJ, Chapter, D, GTA_LOGO, Headline, INVOICE, L, LogoPanel, Logo, Ltr, ROCKSTAR_LOGO, StaffStrip, salaryRows, useScene } from './parts';

const TWO_B = 2_000_000_000;

/* ================================================================ 1-2 hook -> invoice */

/**
 * Scenes 1 and 2 (one continuous picture). Frame 0: GTA VI logo, the hanging price tag already swinging and the
 * hook text. The counter rolls to $2,000,000,000 and lands with a hit, a yellow «?» pops. Then «والسر؟»,
 * the tag flies off and the invoice slides up: row 1 «شهريات» is written, three rows stay «؟», the staff grid fills.
 */
export const HookInvoice: React.FC = () => {
  const { t, P, R } = useScene();
  const roll = ramp(t, E(1, 'counterRoll'), E(1, 'counterDone'), EASE_OUT);
  const hit = 1 - ramp(t, E(1, 'counterDone'), E(1, 'counterDone') + 0.35);
  const landed = t >= E(1, 'counterDone');
  const tagP = P(-0.2, 'pop');
  const sway = Math.sin(t * 3.1) * 3.2 * Math.exp(-t * 0.6);
  const q = P(E(1, 'qSticker'));
  const logo = P(-0.35, 'soft');
  const hook = P(-0.3, 'soft');
  // scene 2
  const secret = P(E(2, 'secret'));
  const away = ramp(t, E(2, 'billIn') - 0.15, E(2, 'billIn') + 0.35, EASE_IN);
  const hookOut = ramp(t, E(2, 'secret') - 0.1, E(2, 'secret') + 0.2, EASE_IN);
  const bill = P(E(2, 'billIn'), 'soft');
  const rowsP = [0, 1, 2, 3].map((i) => P(E(2, 'billIn') + 0.25 + i * 0.12));
  const write = R(E(2, 'salaryRow'), E(2, 'salaryRow') + 0.5);
  const grid = R(E(2, 'peopleGrid'), E(2, 'peopleGrid') + 1.0);
  const gridLabel = P(E(2, 'peopleGrid') + 0.35);

  return (
    <>
      {/* hook layer */}
      <div style={{ opacity: 1 - away, translate: `0px ${-away * 260}px`, scale: `${1 - away * 0.15}` }}>
        <div style={{ opacity: Math.min(1, logo * 3), scale: `${0.85 + 0.15 * logo}` }}>
          <Logo img={GTA_LOGO} width={360} style={{ left: 360, top: 390 }} />
        </div>
        <div style={{ position: 'absolute', left: 540, top: 690, rotate: `${sway}deg`, transformOrigin: '0px 0px' }}>
          <ValueTag
            p={tagP}
            string={56}
            size={80}
            caption="GTA 6 · BUDGET?"
            value={<Counter value={roll * TWO_B} prefix="$" />}
            style={{ left: 0, top: 0, translate: '-50% 0px', scale: `${1 + 0.07 * hit * (landed ? 1 : 0)}` }}
          />
          <StickerPill text="?" tone="yellow" p={q} rotate={8} size={64} style={{ left: 268, top: -46 }} />
        </div>
      </div>
      <div style={{ opacity: 1 - hookOut }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, display: 'flex', justifyContent: 'center', opacity: Math.min(1, hook * 3), scale: `${0.9 + 0.1 * hook}` }}>
          <div
            dir="rtl"
            style={{ padding: '18px 40px 8px', borderRadius: 22, background: A.yellow, border: `3px solid ${L.ink}`, boxShadow: '6px 8px 0 rgba(11,15,21,0.18)', fontFamily: arabic, fontWeight: 900, fontSize: 84, color: L.ink, lineHeight: 1.1, whiteSpace: 'nowrap', rotate: '-2deg' }}
          >
            <Ltr>GTA 6</Ltr> = 2 مليار $؟
          </div>
        </div>
      </div>
      {secret > 0.001 && (
        <div style={{ opacity: 1 - away }}>
          <SpeechBubble text="والسر؟" p={secret} size={70} tail="right" style={{ left: 380, top: 1050 }} />
        </div>
      )}

      {/* invoice layer */}
      {bill > 0.001 && (
        <>
          <InvoiceCard width={INVOICE.width} title={INVOICE.title} heading={INVOICE.heading} p={bill} rows={salaryRows(write, undefined, rowsP)} style={{ left: INVOICE.left, top: INVOICE.top }} />
          <StaffStrip shown={grid} />
          <StickerPill text="آلاف الناس" tone="blue" p={gridLabel} rotate={-4} size={40} style={{ left: 640, top: 1000 }} />
        </>
      )}
    </>
  );
};

/* ================================================================ 3 rumor check */

export const RumorCheck: React.FC = () => {
  const { t, P, R } = useScene();
  const [s0, s1] = RANGE(3);
  const tag = P(s0 - 0.25, 'soft');
  const stamp = P(E(3, 'rumorStamp'), 'snappy');
  const rock = P(E(3, 'rockstar'));
  const chip = P(E(3, 'noNumber'));
  const strike = R(E(3, 'noNumber') + 0.35, E(3, 'noNumber') + 0.7);
  const chipOut = R(E(3, 'bubble') - 0.2, E(3, 'bubble'));
  const bubble = P(E(3, 'bubble'));
  const burj = P(E(3, 'burjCard'), 'soft');
  const push = ramp(t, E(3, 'burjCard'), s1, EASE_IN_OUT);
  const burjTag = P(E(3, 'burjTag'));
  const eq = P(E(3, 'burjCard') + 0.25);
  return (
    <>
      <div style={{ position: 'absolute', left: 330, top: 420 }}>
        <ValueTag p={tag} string={34} size={46} caption="RUMOR?" value="$2,000,000,000" style={{ left: 0, top: 0, translate: '-50% 0px', opacity: 1 - 0.35 * Math.min(1, stamp) }} />
        <Stamp text="إشاعة" p={stamp} size={80} rotate={-12} style={{ left: 0, top: 110, translate: '-50% 0px' }} />
      </div>
      <LogoPanel img={ROCKSTAR_LOGO} size={200} p={rock} style={{ left: 660, top: 400 }} />
      <div style={{ opacity: 1 - chipOut }}>
        <div style={{ position: 'absolute', left: 660, top: 640 }}>
          <StickerPill text="الرقم؟" tone="ink" p={chip} rotate={-3} size={44} style={{ left: 0, top: 0 }} />
          {strike > 0 && <div style={{ position: 'absolute', left: -8, top: 34, height: 8, width: 200 * strike, background: A.red, borderRadius: 4, rotate: '-6deg' }} />}
        </div>
      </div>
      <SpeechBubble p={bubble} tail="right" size={50} style={{ left: 370, top: 640 }}>
        <span>ما فاتش</span>
        <span dir="ltr" style={{ fontFamily: display, fontWeight: 900 }}>
          $1.5B
        </span>
      </SpeechBubble>
      {burj > 0.001 && (
        <>
          <ImageCard src={BURJ.src} natural={{ w: BURJ.w, h: BURJ.h }} crop={{ x: 250, y: 110, w: 300, h: 500 }} width={280} height={466} p={burj} push={push} tilt={-1.5} style={{ left: 230, top: 800 }} />
          <div style={{ position: 'absolute', left: 560, top: 960, fontFamily: display, fontWeight: 900, fontSize: 80, color: L.ink, opacity: Math.min(1, eq * 3), translate: '-50% 0px' }}>≈</div>
          <ValueTag p={burjTag} string={50} size={68} caption="BURJ KHALIFA" value="$1.5B" style={{ left: 740, top: 880, translate: '-50% 0px' }} />
        </>
      )}
    </>
  );
};

/* ================================================================ 4 the range */

const SCALE_TICKS = [
  { value: 0, label: '$0' },
  { value: 0.5, label: '$0.5B' },
  { value: 1, label: '$1B' },
  { value: 1.5, label: '$1.5B' },
  { value: 2, label: '$2B' },
];

export const CostScale: React.FC = () => {
  const { t, P, R } = useScene();
  const head = P(E(4, 'scaleDraw'));
  const draw = ramp(t, E(4, 'scaleDraw'), E(4, 'scaleDraw') + 0.8, EASE_OUT);
  const rumor = P(E(4, 'scaleDraw') + 0.45);
  const cap = P(E(4, 'capMarker'));
  const faded = R(E(4, 'rumorFaded'), E(4, 'rumorFaded') + 0.4);
  const bracket = P(E(4, 'estimateBracket'), 'snappy');
  const chip = P(E(4, 'estimateBracket') + 0.35);
  return (
    <>
      <Headline p={head} size={60} style={{ top: 430 }}>
        قداه كلفت بالصح؟
      </Headline>
      <RangeScale
        width={720}
        min={0}
        max={2}
        ticks={SCALE_TICKS}
        p={draw}
        style={{ left: 180, top: 600 }}
        bracket={{ from: 1, to: 1.5, label: 'تقديرات', p: bracket }}
        marks={[
          { value: 2, label: '$2B', sub: 'RUMOR', p: rumor, tone: 'red', faded, struck: faded, above: true },
          { value: 1.5, label: '≤ $1.5B', sub: 'ROCKSTAR', p: cap, tone: 'ink' },
        ]}
      />
      <StickerPill text="أكثر من مليار $" tone="yellow" p={chip} rotate={-3} size={60} style={{ left: 540, top: 1000, translate: '-50% 0px' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1120, display: 'flex', justifyContent: 'center', opacity: Math.min(1, chip * 2) }}>
        <Mono size={22}>ESTIMATES · NOT OFFICIAL</Mono>
      </div>
    </>
  );
};

/* ================================================================ 5-7 the salary maths */

const GRID = { n: 468, cols: 26, dot: 20, gap: 7 }; // 1 dot = 10 people (26 x 18, ~4,700)
const GRID_W = GRID.cols * (GRID.dot + GRID.gap) - GRID.gap;

/**
 * Scenes 5, 6 and 7 (one continuous picture). 5: «حساب مبسط», Rockstar, 470 dots (1 = 10 people) and the
 * 4,700 counter. 6 (blueprint): the grid moves up, 3000 lit, the formula builds one term per spoken number.
 * 7: terms tick, 8 YEARS -> 96 MONTHS, the 0.35 s hold, the result rolls to $1,150,000,000 and lands on the ruler.
 */
export const SalaryMath: React.FC = () => {
  const { t, P, R } = useScene();
  const dark = t >= RANGE(6)[0];
  const sub = P(E(5, 'chapterPill') + 0.2);
  const rock = P(E(5, 'rockstar'));
  const fill = ramp(t, E(5, 'dotsFill'), E(5, 'staffCount') + 0.4, EASE_OUT);
  const count = ramp(t, E(5, 'dotsFill'), E(5, 'staffCount'), EASE_OUT);
  const countP = P(E(5, 'dotsFill') - 0.1);
  const legend = P(E(5, 'staffCount') + 0.2);
  // 6: grid moves up and shrinks, 3000 lit
  const up = ramp(t, RANGE(6)[0] + 0.05, RANGE(6)[0] + 0.7, EASE_IN_OUT);
  const lit = mix(1, 300 / 468, ramp(t, E(6, 'people3000'), E(6, 'people3000') + 0.7, EASE_IN_OUT));
  const assume = P(E(6, 'assume'));
  const term = [P(E(6, 'people3000')), P(E(6, 'salary4000')), P(E(6, 'years8'))];
  // 7
  const gridOut = ramp(t, RANGE(7)[0], RANGE(7)[0] + 0.5, EASE_IN);
  const lift = ramp(t, RANGE(7)[0], RANGE(7)[0] + 0.55, EASE_IN_OUT);
  const ticks = [P(E(7, 't3000'), 'snappy'), P(E(7, 't4000'), 'snappy'), P(E(7, 't96'), 'snappy')];
  const morph = ramp(t, E(7, 't96') - 0.45, E(7, 't96') - 0.1, EASE_IN_OUT);
  const hlAt = (i: number) => {
    const ev = [E(7, 't3000'), E(7, 't4000'), E(7, 't96')];
    return ramp(t, ev[i] - 0.05, ev[i] + 0.1) * (1 - ramp(t, ev[i] + 0.55, ev[i] + 0.8));
  };
  const resultP = P(E(7, 'resultRoll') - 0.05, 'soft');
  const result = ramp(t, E(7, 'resultRoll'), E(7, 'resultHit'), EASE_OUT);
  const hit = t >= E(7, 'resultHit') ? 1 - ramp(t, E(7, 'resultHit'), E(7, 'resultHit') + 0.4) : 0;
  const scale = ramp(t, E(7, 'resultRoll') + 0.5, E(7, 'resultRoll') + 1.1, EASE_OUT);
  const marker = P(E(7, 'resultHit'), 'pop');
  const only = P(E(7, 'onlySalaries'));

  const gridScale = mix(1, 0.62, up);
  const gridTop = mix(640, 470, up);
  const in7 = t >= RANGE(7)[0];
  const formulaTop = mix(900, 470, lift);
  const yearsValue = (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ opacity: 1 - morph }}>8</span>
      <span style={{ position: 'absolute', left: '50%', top: 0, translate: '-50% 0px', opacity: morph, color: D.delta }}>96</span>
    </span>
  );

  return (
    <>
      {!dark && (
        <>
          <Chapter text="حساب مبسط" at={E(5, 'chapterPill')} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 384, display: 'flex', justifyContent: 'center', opacity: Math.min(1, sub * 3) }}>
            <Mono size={20}>SIMPLIFIED MATH</Mono>
          </div>
        </>
      )}
      {/* staff row: Rockstar + counter (scene 5 only) */}
      <div style={{ opacity: 1 - up }}>
        <LogoPanel img={ROCKSTAR_LOGO} size={130} p={rock} style={{ left: 760, top: 455 }} />
        <div dir="rtl" style={{ position: 'absolute', right: 340, top: 462, display: 'flex', alignItems: 'baseline', gap: 18, opacity: Math.min(1, countP * 3) }}>
          <Counter value={count * 4700} style={{ fontSize: 110, color: L.ink, lineHeight: 1 }} />
          <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 56, color: L.ink }}>خدام</span>
        </div>
      </div>
      {/* the grid */}
      <div style={{ opacity: 1 - gridOut }}>
        <div style={{ position: 'absolute', left: 540 - (GRID_W * gridScale) / 2, top: gridTop, width: GRID_W, scale: `${gridScale}`, transformOrigin: '0 0' }}>
          <PeopleGrid
            n={GRID.n}
            cols={GRID.cols}
            dot={GRID.dot}
            gap={GRID.gap}
            shown={fill}
            lit={lit}
            color={A.blue}
            stroke={dark ? D.bg : L.ink}
            dimColor={dark ? D.panel : L.faded}
            style={{ left: 0, top: 0 }}
          />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: mix(1150, 790, up), display: 'flex', justifyContent: 'center', opacity: Math.min(1, legend * 3) }}>
          <Mono size={22} color={dark ? D.mono : L.mono}>
            {up > 0.5 ? '3000 LIT · 1 DOT = 10 PEOPLE' : '1 DOT = 10 PEOPLE'}
          </Mono>
        </div>
      </div>
      {dark && (
        <>
          <StickerPill text="نقولو" tone="red" p={assume} rotate={6} size={44} style={{ left: 790, top: 400, opacity: 1 - lift }} />
          <FormulaStrip
            mode="dark"
            termW={200}
            size={60}
            style={{ left: 540, top: formulaTop, translate: '-50% 0px' }}
            terms={[
              { value: '3000', label: 'PEOPLE', p: term[0], tick: in7 ? ticks[0] : 0, hl: hlAt(0) },
              { value: '$4000', label: '/ MONTH', p: term[1], tick: in7 ? ticks[1] : 0, hl: hlAt(1), color: D.delta },
              {
                value: yearsValue,
                label: morph > 0.5 ? 'MONTHS' : 'YEARS',
                p: term[2],
                tick: in7 ? ticks[2] : 0,
                hl: hlAt(2),
              },
            ]}
          />
          {in7 && (
            <>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', opacity: Math.min(1, resultP * 3), scale: `${(0.8 + 0.2 * resultP) * (1 + 0.08 * hit)}` }}>
                <div style={{ fontFamily: display, fontWeight: 900, fontSize: 82, color: D.delta, textShadow: '0 0 26px rgba(230,207,109,0.55)', lineHeight: 1 }}>
                  <span style={{ color: D.mono }}>= </span>
                  <Counter value={result * 1_150_000_000} prefix="$" />
                </div>
              </div>
              <div style={{ opacity: Math.min(1, scale * 2) }}>
                <RangeScale
                  mode="dark"
                  width={720}
                  min={0}
                  max={2}
                  ticks={SCALE_TICKS}
                  p={scale}
                  style={{ left: 180, top: 800 }}
                  bracket={{ from: 1, to: 1.5, label: 'تقديرات', p: scale }}
                  marks={[{ value: 1.15, label: '$1.15B', sub: 'SALARIES ONLY', p: marker, tone: 'mint' }]}
                />
              </div>
              <StickerPill text="غير الشهريات" tone="yellow" p={only} rotate={-4} size={52} style={{ left: 540, top: 1150, translate: '-50% 0px' }} />
            </>
          )}
        </>
      )}
    </>
  );
};

/* ================================================================ 8 why thousands of people */

export const WhyQuestion: React.FC = () => {
  const { t, P } = useScene();
  const bill = P(E(8, 'question') - 0.3, 'soft');
  const rows = [0, 1, 2, 3].map((i) => P(E(8, 'question') - 0.15 + i * 0.1));
  const grid = ramp(t, E(8, 'question'), E(8, 'question') + 0.7, EASE_OUT);
  const pulse = ramp(t, E(8, 'qMarks') - 0.2, E(8, 'qMarks') + 0.3);
  const q = [P(E(8, 'qMarks')), P(E(8, 'qMarks') + 0.15), P(E(8, 'qMarks') + 0.3)];
  return (
    <>
      <Chapter text="علاش؟" at={E(8, 'pill')} />
      <InvoiceCard width={INVOICE.width} title={INVOICE.title} heading={INVOICE.heading} p={bill} rows={salaryRows(1, '≈ $1.15B', rows)} style={{ left: INVOICE.left, top: INVOICE.top }} />
      <StaffStrip shown={grid} pulse={pulse} phase={t} />
      <StickerPill text="آلاف الناس" tone="blue" p={P(E(8, 'question') + 0.3)} rotate={-4} size={40} style={{ left: 640, top: 1000 }} />
      <StickerPill text="؟" tone="blue" p={q[0]} rotate={-8} size={60} style={{ left: 250, top: 1060 }} />
      <StickerPill text="؟" tone="blue" p={q[1]} rotate={6} size={60} style={{ left: 520, top: 1130 }} />
      <StickerPill text="؟" tone="blue" p={q[2]} rotate={-4} size={60} style={{ left: 780, top: 1080 }} />
    </>
  );
};

