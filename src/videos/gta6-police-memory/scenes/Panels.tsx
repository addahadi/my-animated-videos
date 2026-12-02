import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { SendGlyph } from '../../../components/Banking';
import { GridCanvas } from '../../../components/Canvas';
import { EndCard } from '../../../components/EndCard';
import { BrainIcon, CameraIcon, SearchIcon } from '../../../components/Icons';
import { Card, Mono, Stamp, StickerPill } from '../../../components/Labels';
import { StateMachine, type SMState } from '../../../components/StateMachine';
import { ShirtIcon, TermLabel, UserGlyph } from '../../../components/Web';
import { EvidenceBoard, PollCard } from '../../../components/world/Boards';
import { CityMap } from '../../../components/world/CityMap';
import { CarGlyph } from '../../../components/world/Glyphs';
import { LevelMeter } from '../../../components/world/Hud';
import { IconDisc } from '../../../components/world/Panel';
import { VisionCone } from '../../../components/world/Sensors';
import { CarToken } from '../../../components/world/Tokens';
import { arabic, display } from '../../../fonts';
import { mix, pop, ramp, useClock, window01 } from '../../../lib/time';
import { EASE_IN_OUT, SPRING, theme } from '../../../theme';
import { E, R } from '../tl';
import { ChapterRow, ChapterTag, LANE } from './common';

const L = theme.light;
const A = theme.accent;

const Grid: React.FC<{ t: number }> = ({ t }) => <GridCanvas mode="light" drift={t * 12} spacing={240} />;

const Chip: React.FC<{ text: string; p: number; tone?: 'ink' | 'yellow'; size?: number }> = ({ text, p, tone = 'ink', size = 44 }) => (
  <div
    style={{
      height: size * 1.7,
      padding: `0 ${size * 0.55}px`,
      borderRadius: 16,
      background: tone === 'ink' ? L.ink : A.yellow,
      color: tone === 'ink' ? '#F4F4F0' : L.ink,
      border: `3px solid ${L.ink}`,
      boxShadow: theme.shadow.card,
      display: 'flex',
      alignItems: 'center',
      fontFamily: display,
      fontWeight: 900,
      fontSize: size,
      opacity: Math.min(1, p * 3),
      scale: `${0.6 + 0.4 * Math.min(p, 1.08)}`,
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);

/* ------------------------------------------------------------------ 3: title + three chapters */

export const TitlePanel: React.FC = () => {
  const { t, fps } = useClock();
  const cmp = E(3, 'compare5vs6');
  const title = E(3, 'title');
  const chipsOut = ramp(t, title - 0.15, title + 0.2);
  const chips = [0, 1, 2].map((i) => pop(t, cmp + i * 0.22, fps, SPRING.pop));
  const logo = pop(t, title, fps, SPRING.soft);
  const head = pop(t, title + 0.25, fps, SPRING.pop);
  const slots = [0, 1, 2].map((i) => pop(t, E(3, 'chapterSlots') + i * 0.2, fps, SPRING.pop));
  const simple = pop(t, E(3, 'simplified'), fps, SPRING.pop);
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: 1 - chipsOut, translate: `0px ${-chipsOut * 40}px` }}>
        <Chip text="GTA 5" p={chips[0]} />
        <Chip text="?" p={chips[1]} tone="yellow" />
        <Chip text="GTA 6" p={chips[2]} />
      </div>
      {logo > 0.01 && (
        <Img
          src={staticFile('gta6-police-memory/images/gta-series-logo.png')}
          style={{ position: 'absolute', left: 540 - 150, top: 690, width: 300, height: 242, opacity: Math.min(1, logo * 3), scale: `${0.7 + 0.3 * logo}` }}
        />
      )}
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontFamily: arabic, fontWeight: 900, fontSize: 84, color: L.ink, lineHeight: 1.1, opacity: Math.min(1, head * 3), translate: `0px ${(1 - Math.min(head, 1)) * 30}px` }}>
        كيفاش يخمم البوليس؟
      </div>
      <ChapterRow p={1} stagger={slots} fills={[0, 0, 0]} y={1185} />
      <StickerPill text="بشكل مبسط" tone="yellow" p={simple} rotate={6} size={40} style={{ left: 655, top: 745 }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 7-8: the state machine */

const SM_POS = { patrol: { x: 540, y: 770 }, chase: { x: 775, y: 1175 }, search: { x: 305, y: 1175 } };

export const StateMachinePanel: React.FC = () => {
  const { t, fps } = useClock();
  const disc = pop(t, E(7, 'policeDisc'), fps, SPRING.soft);
  const shrink = ramp(t, E(7, 'statesDim'), E(7, 'statesDim') + 0.6, EASE_IN_OUT);
  const term = pop(t, E(7, 'term'), fps, SPRING.pop) * (1 - shrink);
  const simple = pop(t, E(7, 'simplified'), fps, SPRING.pop) * (1 - shrink);
  const one = pop(t, E(7, 'oneOfThree'), fps, SPRING.pop) * (1 - ramp(t, E(8, 'patrolOn') + 1.4, E(8, 'patrolOn') + 1.8));
  const chapter = pop(t, E(7, 'chapterPill'), fps, SPRING.pop) * (1 - ramp(t, E(7, 'chapterPill') + 2.4, E(7, 'chapterPill') + 2.8));
  const sp = (k: number) => pop(t, E(7, 'statesDim') + k * 0.18, fps, SPRING.pop);

  // which state is lit (index: 0 patrol, 1 chase, 2 search)
  const cyc = E(8, 'cycle');
  const back = E(8, 'backArrow');
  let active = -1;
  if (t >= E(8, 'patrolOn')) active = 0;
  if (t >= E(8, 'chaseOn')) active = 1;
  if (t >= E(8, 'searchOn')) active = 2;
  if (t >= cyc && t < back) active = Math.floor((t - cyc) / 0.32) % 3;
  if (t >= back + 0.3) active = 0;
  const on = (i: number) => (active === i ? 1 : 0);
  const dimOthers = active >= 0 ? 1 : 0;

  const states: SMState[] = [
    { id: 'patrol', label: 'PATROL', sub: 'يدور', ...SM_POS.patrol, tone: 'ink', icon: <CarGlyph size={40} />, p: sp(0), on: on(0), dim: dimOthers * (1 - on(0)) },
    { id: 'chase', label: 'CHASE', sub: 'يتبعك', ...SM_POS.chase, tone: 'red', icon: <CarGlyph size={40} fill={A.red} />, p: sp(1), on: on(1), dim: dimOthers * (1 - on(1)) },
    { id: 'search', label: 'SEARCH', sub: 'يقلب', ...SM_POS.search, tone: 'blue', icon: <SearchIcon size={40} />, p: sp(2), on: on(2), dim: dimOthers * (1 - on(2)) },
  ];
  const ar = (name: string) => ramp(t, E(8, name), E(8, name) + 0.7, EASE_IN_OUT);
  const hl = (a: number, b: number) => (t >= a && t < b ? 1 : 0);
  const arrows = [
    { from: 'patrol', to: 'chase', label: 'شافك', p: ar('seenArrow'), bend: 70, hl: hl(E(8, 'seenArrow'), E(8, 'chaseOn') + 0.5) },
    { from: 'chase', to: 'search', label: 'ضيعك', p: ar('lostArrow'), bend: 70, hl: hl(E(8, 'lostArrow'), E(8, 'searchOn') + 0.5) },
    { from: 'search', to: 'patrol', label: 'مدة', p: ar('backArrow'), bend: 70, hl: hl(E(8, 'backArrow'), E(8, 'backArrow') + 0.9) },
  ];

  const whole = ramp(t, E(8, 'wholeBrain'), E(8, 'wholeBrain') + 0.6, EASE_IN_OUT);
  const stamp = pop(t, E(8, 'stamp'), fps, SPRING.snappy);
  const discX = 540;
  const discY = mix(900, 1000, shrink);
  const discS = mix(270, 150, shrink);
  const badge = ['PATROL', 'CHASE', 'SEARCH'][Math.max(0, active)];
  const badgeTone = [L.ink, A.red, A.blue][Math.max(0, active)];
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <ChapterTag index={1} p={chapter} />
      <div style={{ position: 'absolute', inset: 0, scale: `${mix(1, 0.84, whole)}`, transformOrigin: '540px 990px' }}>
        <StateMachine states={states} arrows={arrows} />
        <IconDisc size={discS} p={disc} x={discX} y={discY}>
          <div style={{ position: 'relative', width: 0, height: 0, scale: `${mix(1.9, 1.1, shrink)}` }}>
            <CarToken x={0} y={0} angle={0} kind="threat" t={t} siren={active === 1} />
          </div>
        </IconDisc>
        {active >= 0 && (
          <div style={{ position: 'absolute', left: discX, top: discY + discS / 2 + 4, translate: '-50% 0px', padding: '6px 16px', borderRadius: 999, background: badgeTone, border: `3px solid ${L.ink}` }}>
            <Mono size={22} color="#F4F4F0">
              {badge}
            </Mono>
          </div>
        )}
      </div>
      {whole > 0 && (
        <div style={{ position: 'absolute', left: 120, top: 640, width: 840, height: 680, borderRadius: 60, border: `5px dashed ${L.ink}`, opacity: whole * 0.7, scale: `${0.9 + 0.1 * whole}` }}>
          <div dir="rtl" style={{ position: 'absolute', left: '50%', top: -36, translate: '-50% 0px', height: 66, padding: '6px 26px 0', borderRadius: 999, background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', gap: 12, fontFamily: arabic, fontWeight: 800, fontSize: 38, color: L.ink, whiteSpace: 'nowrap' }}>
            <BrainIcon size={40} />
            العقل نتاعو
          </div>
        </div>
      )}
      <TermLabel term="state machine" gloss="حالة وحدة في كل وقت" p={term} size={50} style={{ left: 540, top: 1120, translate: '-50% 0px' }} />
      <StickerPill text="بشكل مبسط" tone="yellow" p={simple} rotate={6} size={40} style={{ left: 640, top: 730 }} />
      <StickerPill text="حالة وحدة برك" tone="ink" p={one} rotate={-2} size={38} style={{ left: 540, top: 1290, translate: '-50% 0px' }} />
      <Stamp text="هذا هو كامل" p={stamp} size={72} rotate={-8} style={{ left: 540, top: 1260, translate: '-50% -50%' }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 11: the twist */

export const TwistPanel: React.FC = () => {
  const { t, fps } = useClock();
  const logo = pop(t, E(11, 'logo'), fps, SPRING.pop);
  const stamp = pop(t, E(11, 'stamp'), fps, SPRING.snappy);
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <Img
        src={staticFile('gta6-police-memory/images/gta6-logo.png')}
        style={{ position: 'absolute', left: 540 - 270, top: 700, width: 540, height: 419, opacity: Math.min(1, logo * 3), scale: `${0.6 + 0.4 * logo}`, rotate: `${(1 - Math.min(1, logo)) * -6}deg` }}
      />
      <Stamp text="بدلت القاعدة" p={stamp} size={84} rotate={-8} style={{ left: 540, top: 1200, translate: '-50% -50%' }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 13: the file */

export const EvidencePanel: React.FC = () => {
  const { t, fps } = useClock();
  const board = pop(t, E(13, 'folderOpens'), fps, SPRING.soft);
  const simple = pop(t, E(13, 'simplified'), fps, SPRING.pop) * (1 - ramp(t, E(13, 'folderOpens') + 0.6, E(13, 'folderOpens') + 1));
  const grow = ramp(t, E(13, 'grows'), E(13, 'grows') + 0.6, EASE_IN_OUT);
  const item = (name: string) => pop(t, E(13, name), fps, SPRING.pop);
  const str = (a: number) => ramp(t, a, a + 0.5, EASE_IN_OUT);
  const late = (k: number) => pop(t, E(13, 'grows') + k * 0.2, fps, SPRING.pop);
  const flash = window01(t, E(13, 'shutter'), E(13, 'shutter') + 0.25, 0.04, 0.2);
  const count = t >= E(13, 'grows') ? '· 4 ITEMS' : t >= E(13, 'shirtCard') ? '· 2 ITEMS' : t >= E(13, 'cameraCard') ? '· 1 ITEM' : '· 0 ITEMS';
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <EvidenceBoard
        x={150}
        y={745}
        width={780}
        height={540}
        title="ملف عليك"
        label="FILE · WANTED"
        count={count}
        p={board}
        grow={grow}
        subject={<UserGlyph size={110} />}
        items={[
          { icon: <CameraIcon size={52} />, label: 'كاميرا', x: 625, y: 165, p: item('cameraCard'), rotate: 3, string: str(E(13, 'string') - 0.9) },
          { icon: <ShirtIcon size={52} fill={A.blue} />, label: 'حوايج', x: 155, y: 395, p: item('shirtCard'), rotate: -3, string: str(E(13, 'string')) },
          { icon: <CarGlyph size={52} fill={A.yellow} />, label: 'طوموبيل', x: 155, y: 165, p: late(0), rotate: -2, string: str(E(13, 'grows') + 0.2) },
          { icon: <UserGlyph size={52} />, label: 'وجه', x: 625, y: 395, p: late(1), rotate: 2, string: str(E(13, 'grows') + 0.4) },
        ]}
      />
      <div style={{ position: 'absolute', left: 150 + 625 - 95, top: 745 + 165 - 75, width: 190, height: 150, borderRadius: 18, background: '#FFFFFF', opacity: flash * 0.9 }} />
      <StickerPill text="بشكل مبسط" tone="yellow" p={simple} rotate={-4} size={40} style={{ left: 540, top: 1000, translate: '-50% 0px' }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 17: save frame (Report card) */

const Cell: React.FC<{ text: string; p: number; tone?: 'plain' | 'same' | 'hot'; latin?: boolean }> = ({ text, p, tone = 'plain', latin }) => (
  <div
    dir={latin ? 'ltr' : 'rtl'}
    style={{
      flex: 1,
      height: 104,
      borderRadius: 16,
      border: `2.5px solid ${L.ink}`,
      background: tone === 'hot' ? A.red : tone === 'same' ? '#E4E7F3' : '#F6F6F2',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      fontFamily: latin ? display : arabic,
      fontWeight: latin ? 800 : 800,
      fontSize: latin ? 30 : 36,
      lineHeight: 1.1,
      color: tone === 'hot' ? '#F4F4F0' : L.ink,
      padding: '4px 8px 0',
      opacity: Math.min(1, p * 3),
      scale: `${0.8 + 0.2 * Math.min(p, 1.05)}`,
    }}
  >
    {text}
  </div>
);

export const RecapCard: React.FC = () => {
  const { t, fps } = useClock();
  const card = pop(t, E(17, 'card'), fps, SPRING.soft);
  const rows = [0, 1, 2].map((i) => pop(t, E(17, 'rows') + i * 0.3, fps, SPRING.pop));
  const notSmart = pop(t, E(17, 'notSmart'), fps, SPRING.pop);
  const cols = [0, 1].map((i) => pop(t, E(17, 'columns') + i * 0.25, fps, SPRING.pop));
  const cell = (r: number, c: number) => pop(t, E(17, 'columns') + 0.35 + r * 0.18 + c * 0.1, fps, SPRING.pop);
  const same = t >= E(17, 'sameBrain');
  const sameP = pop(t, E(17, 'sameBrain'), fps, SPRING.pop);
  const mem = ramp(t, E(17, 'memoryRow'), E(17, 'memoryRow') + 0.3);
  const data = [
    { icon: (s: number) => <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={L.ink} strokeWidth={3}><path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z" /><circle cx="24" cy="24" r="6" /></svg>, label: 'عينين', a: 'vision cone', b: 'vision cone', latin: true },
    { icon: (s: number) => <SearchIcon size={s} />, label: 'قواعد', a: '3 حالات', b: '3 حالات', latin: false },
    { icon: (s: number) => <BrainIcon size={s} />, label: 'ذاكرة', a: 'آخر بلاصة', b: 'ملف ما يتمسحش', latin: false },
  ];
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <Card style={{ left: 110, top: 610, width: 860, height: 660, opacity: Math.min(1, card * 3), scale: `${0.9 + 0.1 * Math.min(card, 1)}`, rotate: '-0.6deg' }}>
        <div style={{ position: 'absolute', left: 34, right: 34, top: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Mono size={20} color={L.mono}>
            CHEAT SHEET · GAME AI
          </Mono>
          <span dir="rtl" style={{ fontFamily: arabic, fontWeight: 800, fontSize: 46, color: L.ink }}>
            البوليس في GTA
          </span>
        </div>
        <div dir="rtl" style={{ position: 'absolute', left: 34, right: 34, top: 100, display: 'flex', gap: 14, height: 64 }}>
          <div style={{ width: 220 }} />
          {['GTA 5', 'GTA 6'].map((c, i) => (
            <div key={c} style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <Chip text={c} p={cols[i]} tone={i === 1 && mem > 0.5 ? 'yellow' : 'ink'} size={30} />
            </div>
          ))}
        </div>
        {data.map((d, r) => (
          <div
            key={r}
            dir="rtl"
            style={{
              position: 'absolute',
              left: 24,
              right: 24,
              top: 190 + r * 150,
              height: 132,
              padding: '0 10px',
              borderRadius: 22,
              background: r === 2 ? `rgba(238,206,97,${mem})` : 'transparent',
              border: r === 2 && mem > 0.01 ? `3px solid ${L.ink}` : '3px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              opacity: Math.min(1, rows[r] * 3),
              translate: `${(1 - Math.min(rows[r], 1)) * 40}px 0px`,
            }}
          >
            <div style={{ width: 220, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 70, height: 70, borderRadius: 16, background: '#E4E7F3', border: `2.5px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{d.icon(42)}</div>
              <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 44, color: L.ink, paddingTop: 6 }}>{d.label}</span>
            </div>
            <Cell text={d.a} p={cell(r, 0)} latin={d.latin} tone={same && r < 2 ? 'same' : 'plain'} />
            <Cell text={d.b} p={cell(r, 1)} latin={d.latin} tone={same && r < 2 ? 'same' : r === 2 && mem > 0.5 ? 'hot' : 'plain'} />
            {r < 2 && same && (
              <div style={{ position: 'absolute', left: 263, top: 40, width: 52, height: 52, borderRadius: '50%', background: L.ink, color: '#F4F4F0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: display, fontWeight: 900, fontSize: 40, scale: `${sameP}` }}>
                =
              </div>
            )}
          </div>
        ))}
      </Card>
      <StickerPill text="ماشي ذكي ياسر" tone="ink" p={notSmart} rotate={-5} size={40} style={{ left: 150, top: 560 }} />
      <StickerPill text="الفرق: الذاكرة" tone="red" p={pop(t, E(17, 'memoryRow') + 0.2, fps, SPRING.pop)} rotate={4} size={50} style={{ left: 540, top: 1250, translate: '-50% 0px' }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 18: share */

export const ShareBeat: React.FC = () => {
  const { t, fps } = useClock();
  const text = pop(t, E(18, 'text'), fps, SPRING.pop);
  const send = pop(t, E(18, 'sendIcon'), fps, SPRING.pop);
  const fill = ramp(t, E(18, 'pipsFill'), E(18, 'pipsFill') + 0.7);
  const fly = ramp(t, E(18, 'sendIcon') + 0.3, E(18, 'sendIcon') + 1.1, EASE_IN_OUT);
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: arabic, fontWeight: 900, fontSize: 92, color: L.ink, lineHeight: 1.15, opacity: Math.min(1, text * 3), scale: `${0.85 + 0.15 * Math.min(text, 1.05)}` }}>
        ابعثها لصاحبك
        <br />
        <span style={{ display: 'inline-block', background: A.yellow, border: `3px solid ${L.ink}`, borderRadius: 18, padding: '10px 26px 0', fontSize: 78, marginTop: 10 }}>مول النجوم</span>
      </div>
      <div style={{ position: 'absolute', left: 540 - 300, top: 1010, display: 'flex', alignItems: 'center', gap: 60 }}>
        <div style={{ width: 150, height: 150, borderRadius: '50%', background: A.blue, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, send * 3), scale: `${0.5 + 0.5 * send}`, translate: `${fly * 30}px ${-fly * 20}px` }}>
          <SendGlyph size={80} color="#F4F4F0" />
        </div>
        <div style={{ width: 2, height: 1, borderTop: `5px dashed ${L.ink}`, opacity: send, flexGrow: 0, minWidth: 120 * fly }} />
        <div style={{ width: 150, height: 150, borderRadius: 30, background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, send * 3) }}>
          <UserGlyph size={90} />
        </div>
      </div>
      <LevelMeter count={5} value={fill * 5} alert={1} p={pop(t, E(18, 'pipsFill') - 0.2, fps, SPRING.pop)} y={1245} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 19: comment question */

export const PollQuestion: React.FC = () => {
  const { t, fps } = useClock();
  const q = pop(t, E(19, 'question'), fps, SPRING.soft);
  const pips = ramp(t, E(19, 'pips'), E(19, 'pips') + 0.9);
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <LevelMeter count={6} value={pips * 6} alert={1} p={pop(t, E(19, 'pips') - 0.15, fps, SPRING.pop)} y={735} />
      <PollCard
        x={130}
        y={810}
        width={820}
        p={q}
        question="6 نجوم وراك… واش دير؟"
        options={[
          { tag: 'A', label: 'نهرب', tone: 'red', p: pop(t, E(19, 'optA'), fps, SPRING.pop), icon: <CarGlyph size={60} fill={A.yellow} /> },
          { tag: 'B', label: 'نبدل حوايجي', tone: 'blue', p: pop(t, E(19, 'optB'), fps, SPRING.pop), icon: <ShirtIcon size={60} fill={A.blue} /> },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 20: shared end card */

export const EndScene: React.FC = () => {
  const { t, fps } = useClock();
  const [a] = R(20);
  const mini = pop(t, a + 0.15, fps, SPRING.soft);
  return (
    <EndCard
      bg={ramp(t, a, a + 0.25)}
      drift={(t - a) * 10}
      mark={pop(t, a + 0.3, fps, SPRING.soft)}
      scan={ramp(t, a + 0.5, a + 1.2, EASE_IN_OUT)}
      tagline={ramp(t, a + 0.7, a + 1.1)}
      stamp={pop(t, a + 0.6, fps, SPRING.snappy)}
      button={pop(t, a + 1.0, fps, SPRING.pop)}
      breathe={t > a + 1.5 ? 1 + 0.03 * Math.sin((t - a) * 5) : 1}
      buttonText="تابع باش ما يفوتكش الجاي"
      objects={
        <Card style={{ left: 290, top: 540, width: 500, height: 360, overflow: 'hidden', opacity: Math.min(1, mini * 3), scale: `${0.8 + 0.2 * mini}`, rotate: '2deg' }}>
          <div style={{ position: 'absolute', left: (494 - 1080 * 0.46) / 2, top: (354 - 1920 * 0.46) / 2, width: 1080, height: 1920, scale: '0.46', transformOrigin: '0 0' }}>
            <CityMap cam={{ x: 1350, y: 1700, scale: 1.25 }}>
              <VisionCone x={1580} y={1739} angle={270} length={400} spread={22} />
              <CarToken x={1580} y={1739} angle={270} kind="threat" t={t} />
              <CarToken x={1240 + LANE} y={1720} angle={0} kind="hero" t={t} />
            </CityMap>
          </div>
        </Card>
      }
    />
  );
};
