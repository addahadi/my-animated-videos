import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ChoiceButton, SendGlyph, ShieldGlyph } from '../../../components/Banking';
import { GridCanvas } from '../../../components/Canvas';
import { ComboReels } from '../../../components/Cost';
import { EndCard } from '../../../components/EndCard';
import { BuildingGlyph, BulbGlyph, CommentIcon, EyeIcon, HouseIcon } from '../../../components/Icons';
import { Card, Mono, StickerPill } from '../../../components/Labels';
import { FilmStrip, ScoreBars } from '../../../components/Scores';
import { ShirtIcon, TermLabel, UserGlyph } from '../../../components/Web';
import { CityMap } from '../../../components/world/CityMap';
import { CoastalMode, CoastalMap } from '../../../components/world/Coastal';
import { BarsGlyph, BedGlyph, FaceGlyph, ForkGlyph, HairGlyph, LodGlyph, LodRings, NpcToken, PantsGlyph, PoolBin, RecycleGlyph, RingGlyph, RunGlyph, StopwatchGlyph } from '../../../components/world/GameAi';
import { CarGlyph } from '../../../components/world/Glyphs';
import { VisionCone } from '../../../components/world/Sensors';
import { Ping } from '../../../components/world/Tokens';
import { arabic, display, mono } from '../../../fonts';
import { mix, pop, ramp, useClock } from '../../../lib/time';
import { EASE_IN_OUT, SPRING, theme } from '../../../theme';
import { E, R } from '../tl';
import { LANE, Pill, look } from './common';

const L = theme.light;
const A = theme.accent;

const Grid: React.FC<{ t: number }> = ({ t }) => <GridCanvas mode="light" drift={t * 12} spacing={240} />;
const fade = (t: number, id: number) => 1 - ramp(t, R(id)[1] - 0.2, R(id)[1]);

/* ------------------------------------------------------------------ 3: 30 frames a second, 33 ms each */

const MiniFrame: React.FC<{ i: number }> = ({ i }) => React.useContext(CoastalMode) ? (
  <div style={{position:'absolute',inset:0,overflow:'hidden'}}>
    <div style={{position:'absolute',left:-127,top:-235,transformOrigin:'0 0',transform:'scale(.176)'}}>
      <CoastalMap wash={.13}/>
    </div>
    {[0,1].map(n=><div key={n} style={{position:'absolute',top:74,left:75+n*24+(i%12)*4,width:12,height:12,
      borderRadius:'50%',border:'2px solid #162131',background:n?'#d1eb6b':'#34bfc9'}}/>)}
  </div>
) : (
  <div style={{ position: 'absolute', inset: 0, background: '#DFE1DC' }}>
    <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 10, borderLeft: `2px dashed rgba(11,15,21,0.3)` }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 70, height: 10, borderTop: `2px dashed rgba(11,15,21,0.3)` }} />
    <div style={{ position: 'absolute', left: 44, top: 12, width: 60, height: 44, borderRadius: 6, background: '#CDD4F2', border: `2px solid ${L.ink}` }} />
    <div style={{ position: 'absolute', left: 116, top: 88, width: 56, height: 46, borderRadius: 6, background: '#F3E2A8', border: `2px solid ${L.ink}` }} />
    <div style={{ position: 'absolute', left: 30 + ((i * 7) % 120), top: 60 + ((i * 3) % 20), width: 18, height: 18, borderRadius: '50%', background: A.yellow, border: `2px solid ${L.ink}` }} />
  </div>
);

export const FrameBudgetPanel: React.FC = () => {
  const { t, fps } = useClock();
  const [s3] = R(3);
  const strip = pop(t, E(3, 'filmStrip'), fps, SPRING.soft);
  const scroll = Math.max(0, t - E(3, 'filmStrip')) * 4 * (1 - 0.85 * ramp(t, E(3, 'oneFrame'), E(3, 'oneFrame') + 0.5));
  const count = pop(t, E(3, 'count30'), fps, SPRING.pop);
  const card = pop(t, E(3, 'oneFrame'), fps, SPRING.soft);
  const rows = [
    { label: 'الضو', icon: <BulbGlyph size={50} />, at: E(3, 'light') },
    { label: 'الطوموبيلات', icon: <CarGlyph size={50} />, at: E(3, 'cars') },
    { label: 'البوليس', icon: <ShieldGlyph size={50} />, at: E(3, 'police') },
    { label: 'الناس', icon: <UserGlyph size={50} />, at: E(3, 'people') },
  ];
  const watch = pop(t, E(3, 'stopwatch'), fps, SPRING.pop);
  const toWatch = ramp(t, E(3, 'stopwatch') - 0.2, E(3, 'stopwatch') + 0.2);
  const ms = pop(t, E(3, 'ms33'), fps, SPRING.snappy);
  const blink = pop(t, E(3, 'blink'), fps, SPRING.pop);
  const hand = ramp(t, E(3, 'stopwatch'), E(3, 'ms33') + 0.2) * 0.2;
  return (
    <AbsoluteFill style={{ opacity: fade(t, 3) }}>
      <Grid t={t} />
      <FilmStrip y={800} scroll={scroll} p={strip} render={(i) => <MiniFrame i={i} />} highlight={card > 0.05 ? 2 : -1} lift={card} />
      <Pill text="30 صورة / ثانية" x={540} y={950} p={count * (1 - ramp(t, E(3, 'oneFrame') - 0.2, E(3, 'oneFrame')))} tone="yellow" size={46} />
      {/* one frame opens: what it has to compute */}
      <Card style={{ left: 170, top: 930, width: 740, height: 400, opacity: Math.min(1, card * 3) * (1 - toWatch), scale: `${0.85 + 0.15 * Math.min(card, 1)}` }}>
        <div style={{ position: 'absolute', left: 30, top: 22 }}>
          <Mono size={20} color={L.mono}>1 FRAME · قبل الصورة</Mono>
        </div>
        <div dir="rtl" style={{ position: 'absolute', left: 30, right: 30, top: 70, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {rows.map((r, i) => {
            const p = pop(t, r.at, fps, SPRING.pop);
            const last = i === 3;
            return (
              <div key={i} style={{ height: 130, borderRadius: 20, border: `3px solid ${L.ink}`, background: last && p > 0.5 ? A.yellow : L.surface, display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', opacity: Math.min(1, p * 3), scale: `${0.7 + 0.3 * Math.min(p, 1.06)}` }}>
                {r.icon}
                <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 44, color: L.ink, paddingTop: 6 }}>{r.label}</span>
              </div>
            );
          })}
        </div>
      </Card>
      {/* the budget: 33 ms, less than a blink */}
      {watch > 0.01 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, opacity: Math.min(1, watch * 3) }}>
          <div style={{ width: 260, height: 260, borderRadius: '50%', background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${0.6 + 0.4 * Math.min(watch, 1.06)}` }}>
            <StopwatchGlyph size={180} hand={hand} />
          </div>
          <div style={{ fontFamily: display, fontWeight: 900, fontSize: 150, color: L.ink, opacity: Math.min(1, ms * 3), scale: `${0.6 + 0.4 * Math.min(ms, 1.08)}` }}>
            33<span style={{ fontSize: 70 }}> ms</span>
          </div>
        </div>
      )}
      {blink > 0.01 && (
        <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: Math.min(1, blink * 3), scale: `${0.7 + 0.3 * Math.min(blink, 1.06)}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 26px 4px', borderRadius: 999, background: A.yellow, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, fontFamily: arabic, fontWeight: 800, fontSize: 46, color: L.ink }}>
            <EyeIcon size={50} />
            <span>غمضة عين ≈ 150 ms</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 8: object pooling */

export const PoolPanel: React.FC = () => {
  const { t, fps } = useClock();
  const box = pop(t, E(8, 'poolBox'), fps, SPRING.pop);
  const term = pop(t, E(8, 'term'), fps, SPRING.pop);
  const n = 5;
  return (
    <AbsoluteFill style={{ opacity: fade(t, 8) }}>
      <Grid t={t} />
      <PoolBin x={540} y={1010} w={300} h={210} p={box} count={2} glow={0.3 + 0.3 * Math.sin(t * 6)} />
      {/* tokens loop: out of the pool to the street, back in */}
      {Array.from({ length: n }).map((_, i) => {
        const u = (((t - E(8, 'poolBox')) * 0.55 + i / n) % 1 + 1) % 1;
        const a = u * Math.PI * 2;
        const x = 540 + 330 * Math.sin(a);
        const y = 1010 - 200 * Math.cos(a);
        const inside = Math.cos(a) < -0.85;
        return <NpcToken key={i} x={x} y={y} {...look(`pool${i}-${Math.floor((t - E(8, 'poolBox')) * 0.55 + i / n)}`)} size={68} p={box * (inside ? 0.3 : 1)} />;
      })}
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, opacity: box }}>
        <ellipse cx={540} cy={1010} rx={330} ry={200} fill="none" stroke={A.blue} strokeWidth={4} strokeDasharray="14 12" />
      </svg>
      <TermLabel term="object pooling ♻️" gloss="نعاودو نستعملو نفس الـ NPC" p={term} size={50} style={{ left: 540, top: 1270, translate: '-50% 0px' }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 9: 20 x 30 x 15 x 10 = 90,000 */

export const CombosPanel: React.FC = () => {
  const { t, fps } = useClock();
  const why = pop(t, E(9, 'why'), fps, SPRING.pop) * (1 - ramp(t, E(9, 'faces') - 0.3, E(9, 'faces')));
  const math = pop(t, E(9, 'math'), fps, SPRING.pop);
  const keys = ['faces', 'shirts', 'pants', 'hair'] as const;
  const icons = [
    (s: number) => <FaceGlyph size={s} fill="#E8C9A8" />,
    (s: number) => <ShirtIcon size={s} fill={A.blue} />,
    (s: number) => <PantsGlyph size={s} fill="#9DB4E8" />,
    (s: number) => <HairGlyph size={s} fill="#5A3A22" />,
  ];
  const labels = ['×20', '×30', '×15', '×10'];
  const spin = Math.max(0, t - E(9, 'math')) * 1.6;
  const reels = keys.map((k, i) => ({ label: labels[i], icon: icons[i], lock: ramp(t, E(9, k) - 0.1, E(9, k) + 0.35, EASE_IN_OUT), spin }));
  const mult = pop(t, E(9, 'multiply'), fps, SPRING.pop);
  const roll = ramp(t, E(9, 'roll'), E(9, 'result'));
  const result = pop(t, E(9, 'result'), fps, SPRING.snappy);
  const grid = ramp(t, E(9, 'crowdGrid'), E(9, 'crowdGrid') + 0.7);
  const value = Math.round(mix(1, 90000, roll * roll));
  const out = 1 - ramp(t, E(9, 'crowdGrid') - 0.1, E(9, 'crowdGrid') + 0.2);
  return (
    <AbsoluteFill style={{ opacity: fade(t, 9) }}>
      <Grid t={t} />
      <StickerPill text="علاش ما تحسش؟" tone="yellow" p={why} rotate={-3} size={62} style={{ left: 540, top: 760, translate: '-50% 0px' }} />
      <Pill text="بالحساب" x={540} y={740} p={math * (1 - why) * out} tone="ink" size={40} />
      <div style={{ opacity: out }}>
        <ComboReels reels={reels} cell={170} gap={26} p={math} style={{ left: 540 - (4 * 170 + 3 * 26) / 2, top: 830 }} />
        {mult > 0.01 &&
          [0, 1, 2].map((i) => (
            <div key={i} style={{ position: 'absolute', left: 540 - (4 * 170 + 3 * 26) / 2 + 170 * (i + 1) + 26 * i - 2, top: 920, width: 30, textAlign: 'center', fontFamily: display, fontWeight: 900, fontSize: 44, color: L.ink, opacity: Math.min(1, mult * 3) }}>
              ×
            </div>
          ))}
      </div>
      {roll > 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: mix(1150, 760, grid), display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18 }}>
          <div style={{ fontFamily: display, fontWeight: 900, fontSize: mix(150, 110, grid), color: L.ink, scale: `${1 + 0.1 * (result - Math.min(result, 1))}` }}>{value.toLocaleString('en-US')}</div>
          <div style={{ fontFamily: arabic, fontWeight: 800, fontSize: 56, color: L.ink, opacity: Math.min(1, result * 3) }}>شخص 🤯</div>
        </div>
      )}
      {grid > 0 && (
        <div style={{ position: 'absolute', left: 140, top: 930, width: 800, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
          {Array.from({ length: 40 }).map((_, i) => {
            const lk = look(`g${i}`);
            const p = ramp(t, E(9, 'crowdGrid') + i * 0.012, E(9, 'crowdGrid') + 0.25 + i * 0.012);
            return (
              <div key={i} style={{ position: 'relative', width: 84, height: 84 }}>
                <NpcToken x={42} y={42} {...lk} size={78} p={p} />
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 10: share */

export const SharePanel: React.FC = () => {
  const { t, fps } = useClock();
  const text = pop(t, E(10, 'card'), fps, SPRING.pop);
  const send = pop(t, E(10, 'sendIcon'), fps, SPRING.pop);
  const route = ramp(t, E(10, 'loopRoute'), E(10, 'loopRoute') + 0.8, EASE_IN_OUT);
  const clothes = pop(t, E(10, 'sameClothes'), fps, SPRING.pop);
  const daily = pop(t, E(10, 'everyDay'), fps, SPRING.pop);
  // the loop: home (right) -> work (left) -> home, an NPC walks it forever
  const cx = 540;
  const cy = 1190;
  const rx = 270;
  const ry = 95;
  const u = Math.max(0, t - E(10, 'loopRoute')) * 0.45;
  const a = u * Math.PI * 2;
  const per = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
  return (
    <AbsoluteFill style={{ opacity: fade(t, 10) }}>
      <Grid t={t} />
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: arabic, fontWeight: 900, fontSize: 92, color: L.ink, lineHeight: 1.15, opacity: Math.min(1, text * 3), scale: `${0.85 + 0.15 * Math.min(text, 1.05)}` }}>
        ابعثها لصاحبك
        <br />
        <span style={{ display: 'inline-block', background: A.yellow, border: `3px solid ${L.ink}`, borderRadius: 18, padding: '10px 26px 0', fontSize: 70, marginTop: 10 }}>
          اللي عايش كيما <bdi>NPC</bdi> 😅
        </span>
      </div>
      <div style={{ position: 'absolute', left: 540 - 60, top: 950, width: 120, height: 120, borderRadius: '50%', background: A.blue, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, send * 3), scale: `${0.5 + 0.5 * send}` }}>
        <SendGlyph size={66} color="#F4F4F0" />
      </div>
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        <ellipse cx={cx} cy={cy + 40} rx={rx} ry={ry} fill="none" stroke={L.ink} strokeWidth={5} strokeDasharray={`${per * route} ${per}`} opacity={0.75} />
      </svg>
      {route > 0.05 && (
        <>
          <div style={{ position: 'absolute', left: cx + rx - 50, top: cy + 40 - 50, width: 100, height: 100, borderRadius: 22, background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: theme.shadow.card, opacity: route }}>
            <HouseIcon size={64} />
          </div>
          <div style={{ position: 'absolute', left: cx - rx - 50, top: cy + 40 - 50, width: 100, height: 100, borderRadius: 22, background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: theme.shadow.card, opacity: route }}>
            <BuildingGlyph size={64} />
          </div>
          <NpcToken x={cx + rx * Math.cos(a)} y={cy + 40 + ry * Math.sin(a)} face="#E8C9A8" shirt="#474648" size={66} p={route} />
        </>
      )}
      <Pill text="نفس الطريق" x={cx} y={cy - 80} p={route} tone="ink" size={34} />
      <Pill text="نفس اللبسة" x={cx - 170} y={cy + 180} p={clothes} tone="ink" size={34} rotate={-3} />
      <Pill text="كل يوم" x={cx + 170} y={cy + 180} p={daily} tone="ink" size={34} rotate={3} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 13: utility AI */

export const UtilityPanel: React.FC = () => {
  const { t, fps } = useClock();
  const card = pop(t, E(13, 'npcCard'), fps, SPRING.soft);
  const simplified = pop(t, E(13, 'simplified'), fps, SPRING.pop) * (1 - ramp(t, E(13, 'hungry') - 0.2, E(13, 'hungry')));
  const scaredUp = ramp(t, E(13, 'scaredTo1'), E(13, 'scaredTo1') + 0.6, EASE_IN_OUT);
  const rows = [
    { label: 'جيعان', value: 0.8 * ramp(t, E(13, 'hungry'), E(13, 'hungry') + 0.5), p: pop(t, E(13, 'hungry') - 0.2, fps, SPRING.pop), icon: <ForkGlyph size={56} /> },
    { label: 'عيان', value: 0.3 * ramp(t, E(13, 'tired'), E(13, 'tired') + 0.5), p: pop(t, E(13, 'tired') - 0.2, fps, SPRING.pop), icon: <BedGlyph size={56} /> },
    { label: 'خايف', value: scaredUp, p: pop(t, E(13, 'scared') - 0.2, fps, SPRING.pop), icon: <RunGlyph size={56} />, tone: scaredUp > 0.05 ? ('red' as const) : ('ink' as const) },
  ];
  const winner = t >= E(13, 'newWinner') ? 2 : t >= E(13, 'biggestWins') ? 0 : -1;
  const crown = winner === 2 ? pop(t, E(13, 'newWinner'), fps, SPRING.pop) : pop(t, E(13, 'biggestWins'), fps, SPRING.pop);
  // the NPC acts on the winner: walks right to eat, then runs off left after the shot
  const eat = ramp(t, E(13, 'goEat'), E(13, 'goEat') + 0.8, EASE_IN_OUT) * (1 - ramp(t, E(13, 'gunshot'), E(13, 'gunshot') + 0.3));
  const flee = ramp(t, E(13, 'flees'), E(13, 'flees') + 0.7, EASE_IN_OUT);
  const npcX = 540 + 230 * eat - 560 * flee;
  const shot = E(13, 'gunshot');
  const bang = pop(t, shot, fps, SPRING.snappy) * (1 - ramp(t, shot + 1.0, shot + 1.3));
  const term = pop(t, E(13, 'term'), fps, SPRING.pop);
  const actionP = pop(t, E(13, 'goEat') - 0.2, fps, SPRING.pop) * (1 - ramp(t, E(13, 'gunshot'), E(13, 'gunshot') + 0.3));
  return (
    <AbsoluteFill style={{ opacity: fade(t, 13) }}>
      <Grid t={t} />
      {/* the NPC */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, height: 170, overflow: 'hidden', opacity: Math.min(1, card * 3) }}>
        <div style={{ position: 'absolute', left: 120, right: 120, top: 120, borderTop: `4px dashed rgba(11,15,21,0.3)` }} />
        <div style={{ position: 'absolute', left: 540 + 230 - 45, top: 40, width: 90, height: 90, borderRadius: 22, background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, actionP * 3) }}>
          <ForkGlyph size={60} />
        </div>
        <NpcToken x={npcX} y={88} {...look('util')} size={96} p={card} />
        {t >= shot && <Ping x={160} y={88} u={(t - shot) / 0.7} size={260} color={A.red} />}
        {bang > 0.01 && <Pill text="BANG" x={170} y={60} p={bang} tone="red" size={40} rotate={-8} />}
      </div>
      <Pill text="بشكل مبسط" x={540} y={930} p={simplified} tone="ink" size={40} />
      <Card style={{ left: 110, top: 890, width: 860, height: 380, opacity: Math.min(1, pop(t, E(13, 'hungry') - 0.4, fps, SPRING.soft) * 3) }}>
        <ScoreBars rows={rows} winner={winner} crown={crown} width={820} rowH={112} style={{ left: 20, top: 22 }} />
      </Card>
      <TermLabel term="utility AI" gloss="النقطة الأكبر تربح" p={term} size={50} style={{ left: 540, top: 1300, translate: '-50% 0px' }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 14: and you? */

export const ViewerPanel: React.FC = () => {
  const { t, fps } = useClock();
  const you = pop(t, E(14, 'youCard'), fps, SPRING.soft);
  const q = t >= E(14, 'question');
  const rows = [
    { label: 'جيعان', value: q ? 0.5 + 0.35 * Math.abs(Math.sin(t * 2.1)) : 0, p: you, icon: <ForkGlyph size={56} />, unknown: true, tone: 'yellow' as const },
    { label: 'عيان', value: q ? 0.5 + 0.35 * Math.abs(Math.cos(t * 1.7)) : 0, p: you, icon: <BedGlyph size={56} />, unknown: true, tone: 'blue' as const },
  ];
  const optA = pop(t, E(14, 'optHungry'), fps, SPRING.pop);
  const optB = pop(t, E(14, 'optTired'), fps, SPRING.pop);
  const comment = pop(t, E(14, 'comment'), fps, SPRING.pop);
  return (
    <AbsoluteFill style={{ opacity: fade(t, 14) }}>
      <Grid t={t} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: Math.min(1, you * 3) }}>
        <div style={{ position: 'relative', width: 110, height: 110 }}>
          <NpcToken x={55} y={55} face="#E8C9A8" shirt={A.yellow} kind="hero" size={104} />
        </div>
        <span dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 72, color: L.ink }}>
          انت = <bdi>NPC</bdi>
        </span>
      </div>
      <Card style={{ left: 110, top: 850, width: 860, height: 270, opacity: Math.min(1, you * 3) }}>
        <ScoreBars rows={rows} width={820} rowH={112} style={{ left: 20, top: 22 }} />
      </Card>
      <div dir="rtl" style={{ position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', gap: 40 }}>
        <ChoiceButton text="جيعان" tone="yellow" p={optA} icon={<ForkGlyph size={46} />} style={{ position: 'relative' }} />
        <ChoiceButton text="عيان" tone="blue" p={optB} icon={<BedGlyph size={46} color="#F4F4F0" />} style={{ position: 'relative' }} />
      </div>
      <div style={{ position: 'absolute', left: 540 - 50, top: 1320, width: 100, height: 100, borderRadius: '50%', background: L.surface, border: `3px solid ${L.ink}`, boxShadow: theme.shadow.card, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, comment * 3), scale: `${0.5 + 0.5 * comment}`, translate: `0px ${6 * Math.sin(t * 5)}px` }}>
        <CommentIcon size={60} />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 16: save frame */

export const SavePanel: React.FC = () => {
  const { t, fps } = useClock();
  const card = pop(t, E(16, 'card'), fps, SPRING.soft);
  const data = [
    { icon: <RingGlyph size={50} />, term: 'culling', gloss: 'غير الناس اللي حداك' },
    { icon: <RecycleGlyph size={50} />, term: 'object pooling', gloss: 'نفس الـ NPC بوجه جديد' },
    { icon: <LodGlyph size={50} />, term: 'AI LOD', gloss: 'البعيد = طريق ولا رقم' },
    { icon: <BarsGlyph size={50} />, term: 'utility AI', gloss: 'النقطة الأكبر تربح' },
  ];
  return (
    <AbsoluteFill>
      <Grid t={t} />
      <Card style={{ left: 90, top: 560, width: 900, height: 800, opacity: Math.min(1, card * 3), scale: `${0.9 + 0.1 * Math.min(card, 1)}`, rotate: '-0.6deg' }}>
        <div style={{ position: 'absolute', left: 34, right: 34, top: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ padding: '6px 16px', borderRadius: 12, background: L.ink, color: '#F4F4F0', fontFamily: mono, fontWeight: 800, fontSize: 24, whiteSpace: 'nowrap' }}>33 ms / FRAME</div>
          <span dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 44, color: L.ink, whiteSpace: 'nowrap' }}>
            كيفاش اللعبة تعيّش مدينة
          </span>
        </div>
        {data.map((d, i) => {
          const p = pop(t, E(16, 'rows') + i * 0.12, fps, SPRING.pop);
          return (
            <div
              key={i}
              dir="rtl"
              style={{ position: 'absolute', left: 28, right: 28, top: 130 + i * 160, height: 140, borderRadius: 22, border: `3px solid ${L.ink}`, background: i % 2 ? L.surface : '#E4E7F3', display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', opacity: Math.min(1, p * 3), translate: `${(1 - Math.min(p, 1)) * 40}px 0px` }}
            >
              <div style={{ width: 84, height: 84, borderRadius: '50%', background: L.surface, border: `3px solid ${L.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{d.icon}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span dir="ltr" style={{ fontFamily: display, fontWeight: 900, fontSize: 42, color: L.ink, textAlign: 'right' }}>
                  {d.term}
                </span>
                <span style={{ fontFamily: arabic, fontWeight: 800, fontSize: 42, color: L.inkSoft }}>{d.gloss}</span>
              </div>
            </div>
          );
        })}
      </Card>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1390, textAlign: 'center' }}>
        <Mono size={22} color={L.mono}>
          CHEAT SHEET · GAME AI · Runtime.tech
        </Mono>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 17: shared end card */

export const EndScene: React.FC = () => {
  const { t, fps } = useClock();
  const [a] = R(17);
  const mini = pop(t, a + 0.1, fps, SPRING.soft);
  return (
    <EndCard
      bg={ramp(t, a, a + 0.2)}
      drift={(t - a) * 10}
      mark={pop(t, a + 0.2, fps, SPRING.soft)}
      scan={ramp(t, a + 0.35, a + 1.0, EASE_IN_OUT)}
      tagline={ramp(t, a + 0.5, a + 0.9)}
      stamp={pop(t, a + 0.45, fps, SPRING.snappy)}
      button={pop(t, E(17, 'button'), fps, SPRING.pop)}
      breathe={t > a + 1.2 ? 1 + 0.03 * Math.sin((t - a) * 5) : 1}
      buttonText="تابع باش ما يفوتكش الجاي"
      objects={
        <Card style={{ left: 290, top: 540, width: 500, height: 360, overflow: 'hidden', opacity: Math.min(1, mini * 3), scale: `${0.8 + 0.2 * mini}`, rotate: '2deg' }}>
          <div style={{ position: 'absolute', left: (494 - 1080 * 0.46) / 2, top: (354 - 1920 * 0.46) / 2, width: 1080, height: 1920, scale: '0.46', transformOrigin: '0 0' }}>
            <CityMap cam={{ x: 960, y: 1700, scale: 1.2 }} seed={11}>
              <LodRings x={960 - LANE} y={1700} rings={[{ r: 260, label: 'culling', p: 1 }]} zoom={1.2} />
              <VisionCone x={960 - LANE} y={1700} angle={0} length={300} spread={28} />
              <NpcToken x={960 + LANE} y={1560} {...look('end1')} size={60} />
              <NpcToken x={960 + LANE} y={1900} {...look('end2')} size={60} ghost={1} />
              <NpcToken x={960 - LANE} y={1700} face="#E8C9A8" shirt={A.yellow} kind="hero" size={74} />
            </CityMap>
          </div>
        </Card>
      }
    />
  );
};


