import React from 'react';
import { ShieldGlyph } from '../../../components/Banking';
import { ComboReels, CityPiece, MocapRig, ModuleCard, rigMarkers, rigPose, type Reel } from '../../../components/Cost';
import { DrawPath, NodeBox } from '../../../components/Diagram';
import { BugGlyph, BuildingGlyph, BulbGlyph, CursorIcon, FlagGlyph, GearGlyph, MoonGlyph, PhysicsGlyph, RainGlyph, RoadGlyph, ShopIcon, WrenchGlyph } from '../../../components/Icons';
import { Card, Mono, PacketChip, StickerPill } from '../../../components/Labels';
import { BrowserCard, TermLabel, UserGlyph } from '../../../components/Web';
import { CarGlyph } from '../../../components/world/Glyphs';
import { arabic } from '../../../fonts';
import { mix, ramp } from '../../../lib/time';
import { EASE_IN, EASE_IN_OUT, EASE_OUT } from '../../../theme';
import { E, R as RANGE } from '../tl';
import { A, Chapter, DoneChip, L, useScene } from './parts';

/** small blue "1 بنادم" chip (every object is someone's work) */
const PersonChip: React.FC<{ p: number; text?: string }> = ({ p, text = '1 بنادم' }) => (
  <div
    dir="rtl"
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 14px 2px',
      borderRadius: 999,
      background: A.blue,
      border: `2.5px solid ${L.ink}`,
      fontFamily: arabic,
      fontWeight: 800,
      fontSize: 28,
      color: '#FFFFFF',
      opacity: Math.min(1, p * 3),
      scale: `${0.6 + 0.4 * p}`,
    }}
  >
    <UserGlyph size={26} color="#FFFFFF" />
    <span>{text}</span>
  </div>
);

/* ================================================================ 9 engine */

export const EngineBox: React.FC = () => {
  const { t, P } = useScene();
  const term = P(E(9, 'software'));
  const box = P(E(9, 'engineBox'));
  const gloss = P(E(9, 'engineBox') + 0.35);
  const team = P(E(9, 'engineBox') + 0.55);
  const spin = Math.max(0, t - E(9, 'engineBox')) * 50;
  const chips = [
    { at: E(9, 'physics'), label: 'PHYSICS', icon: <PhysicsGlyph size={40} />, x: 270 },
    { at: E(9, 'light'), label: 'LIGHT', icon: <BulbGlyph size={40} fill={A.beige} />, x: 540 },
    { at: E(9, 'cars'), label: 'CARS', icon: <CarGlyph size={40} />, x: 810 },
  ];
  return (
    <>
      <Chapter text="1 · ENGINE" at={E(9, 'chapterPill')} />
      <TermLabel term="SOFTWARE" gloss="ماشي لعبة برك: software ضخم" p={term} size={40} style={{ left: 540, top: 410, translate: '-50% 0px' }} />
      <div style={{ opacity: Math.min(1, box * 3), scale: `${0.6 + 0.4 * box}` }}>
        <NodeBox icon={<GearGlyph size={130} angle={spin} fill={A.beige} />} label="ENGINE" width={320} height={280} style={{ left: 380, top: 620 }} />
      </div>
      <StickerPill text="المحرك" tone="ink" p={gloss} rotate={5} size={42} style={{ left: 640, top: 590 }} />
      {/* the people who write it */}
      <Card style={{ left: 170, top: 660, width: 180, height: 200, opacity: Math.min(1, team * 3), scale: `${0.6 + 0.4 * team}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <div style={{ display: 'flex', gap: 2 }}>
          <UserGlyph size={48} fill={A.blue} />
          <UserGlyph size={48} fill={A.blue} />
          <UserGlyph size={48} fill={A.blue} />
        </div>
        <Mono size={20} color={L.ink}>
          DEVS
        </Mono>
      </Card>
      <DrawPath d="M350 760 H380" p={team} width={4} dashed />
      {chips.map((c, i) => {
        const p = P(c.at);
        const plug = ramp(t, c.at, c.at + 0.35, EASE_OUT);
        return (
          <React.Fragment key={i}>
            <DrawPath d={`M${c.x} 1040 C ${c.x} 980, 540 960, 540 905`} p={plug} width={4} color={L.ink} opacity={0.55} />
            <PacketChip label={c.label} icon={c.icon} size={24} style={{ left: c.x, top: 1040 + (1 - Math.min(p, 1)) * 60, translate: '-50% 0px', opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * p}` }} />
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ================================================================ 10 tools */

const MAP = { left: 150, top: 30, w: 520, h: 370 };

export const ToolsBox: React.FC = () => {
  const { t, P } = useScene();
  const win = P(E(10, 'toolsCard'), 'soft');
  const drag = ramp(t, E(10, 'artistUses'), E(10, 'artistUses') + 0.9, EASE_IN_OUT);
  const drop = P(E(10, 'artistUses') + 0.9);
  const artist = P(E(10, 'artistUses') - 0.3);
  const loop = [P(E(10, 'loopArrow')), P(E(10, 'loopArrow') + 0.3), P(E(10, 'loopArrow') + 0.6)];
  const arrows = [ramp(t, E(10, 'loopArrow') + 0.15, E(10, 'loopArrow') + 0.5), ramp(t, E(10, 'loopArrow') + 0.45, E(10, 'loopArrow') + 0.8)];
  const term = P(E(10, 'term'));
  const done = P(E(10, 'term') + 0.55);
  // dragged block: from toolbar slot (x 60, y 130) to the map spot (x 470, y 210), in window-content px
  const bx = mix(60, 465, drag);
  const by = mix(130, 300, drag) - Math.sin(drag * Math.PI) * 60;
  const placed = drag >= 1;
  return (
    <>
      <Chapter text="2 · TOOLS" at={E(10, 'chapterPill')} />
      <div style={{ opacity: Math.min(1, win * 3), scale: `${0.9 + 0.1 * win}`, translate: `0px ${(1 - Math.min(win, 1)) * 50}px` }}>
        <BrowserCard width={700} height={480} url="city-editor · internal tool" style={{ left: 190, top: 420 }}>
          {/* toolbar */}
          <div style={{ position: 'absolute', left: 20, top: 30, width: 100, height: 370, borderRadius: 16, border: `2.5px solid ${L.ink}`, background: '#E4E5E0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around' }}>
            <BuildingGlyph size={54} fill={A.beige} />
            <ShopIcon size={50} />
            <RoadGlyph size={50} />
          </div>
          {/* map */}
          <div
            style={{
              position: 'absolute',
              left: MAP.left,
              top: MAP.top,
              width: MAP.w,
              height: MAP.h,
              borderRadius: 16,
              border: `2.5px solid ${L.ink}`,
              background: '#E9EAE5',
              backgroundImage: `linear-gradient(${L.gridMajor} 2px, transparent 2px), linear-gradient(90deg, ${L.gridMajor} 2px, transparent 2px)`,
              backgroundSize: '52px 52px',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: 0, right: 0, top: 150, height: 44, background: '#C9CCD2' }} />
            <div style={{ position: 'absolute', left: 180, top: 0, bottom: 0, width: 44, background: '#C9CCD2' }} />
            {[
              [30, 40, 110, 90],
              [250, 30, 90, 100],
              [30, 230, 120, 110],
              [400, 240, 90, 100],
            ].map(([x, y, w, h], i) => (
              <div key={i} style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 8, background: L.surface, border: `2.5px solid ${L.ink}` }} />
            ))}
            {placed && <div style={{ position: 'absolute', left: 260, top: 220, width: 110, height: 100, borderRadius: 8, background: A.beige, border: `3px solid ${L.ink}`, scale: `${0.8 + 0.2 * drop}` }} />}
          </div>
          {!placed && drag > 0 && (
            <div style={{ position: 'absolute', left: bx - 40, top: by - 40, width: 80, height: 80, borderRadius: 10, background: A.beige, border: `3px solid ${L.ink}`, boxShadow: theme_lift, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BuildingGlyph size={50} />
            </div>
          )}
          {artist > 0.01 && (
            <div style={{ position: 'absolute', left: bx + 10, top: by + 10, opacity: Math.min(1, artist * 3) }}>
              <CursorIcon size={56} fill="#FFFFFF" />
              <div style={{ position: 'absolute', left: 36, top: 40, display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 999, background: A.blue, border: `2.5px solid ${L.ink}` }}>
                <UserGlyph size={26} color="#FFFFFF" />
                <Mono size={16} color="#FFFFFF" weight={800}>
                  ARTIST
                </Mono>
              </div>
            </div>
          )}
        </BrowserCard>
      </div>
      {/* software that makes software */}
      {[
        { label: 'TOOLS', x: 260, p: loop[0], icon: <WrenchGlyph size={32} /> },
        { label: 'ENGINE', x: 540, p: loop[1], icon: <GearGlyph size={32} /> },
        { label: 'GAME', x: 820, p: loop[2], icon: <FlagGlyph size={32} fill={A.beige} /> },
      ].map((c, i) => (
        <PacketChip key={i} label={c.label} icon={c.icon} size={24} style={{ left: c.x, top: 960, translate: '-50% 0px', opacity: Math.min(1, c.p * 3), scale: `${0.6 + 0.4 * c.p}` }} />
      ))}
      <DrawPath d="M352 990 H430" p={arrows[0]} arrow width={5} />
      <DrawPath d="M650 990 H718" p={arrows[1]} arrow width={5} />
      <StickerPill text="software باش يصنعو software" tone="ink" p={term} rotate={-2} size={44} style={{ left: 540, top: 1080, translate: '-50% 0px' }} />
      <DoneChip text="engine + tools" p={done} style={{ left: 540, top: 1190, translate: '-50% 0px' }} />
    </>
  );
};
const theme_lift = '10px 16px 30px rgba(11,15,21,0.22)';

/* ================================================================ 11 art + motion capture */

export const CityBuild: React.FC = () => {
  const { t, P } = useScene();
  const pieces = [
    { kind: 'building' as const, at: E(11, 'building'), x: 180 },
    { kind: 'shop' as const, at: E(11, 'shop'), x: 430 },
    { kind: 'street' as const, at: E(11, 'street'), x: 680 },
  ];
  const rig = P(E(11, 'mocapRig'), 'soft');
  const markers = ramp(t, E(11, 'mocapRig') + 0.2, E(11, 'mocapRig') + 1.0);
  const term = P(E(11, 'mocapTerm'));
  const avatar = P(E(11, 'motionLine') - 0.1, 'soft');
  const trace = ramp(t, E(11, 'motionLine'), E(11, 'motionLine') + 0.7, EASE_OUT);
  const done = P(E(11, 'motionLine') + 0.75);
  const walk = Math.max(0, t - E(11, 'mocapRig')) * 5.2;
  const pose = rigPose(walk);
  const size = 340;
  const k = size / 400;
  const actor = { x: 200, y: 880 };
  const av = { x: 710, y: 880 };
  const pts = rigMarkers(pose);
  const keyIdx = [0, 5, 6, 11, 12];
  return (
    <>
      <Chapter text="3 · ART" at={E(11, 'chapterPill')} />
      {pieces.map((pc, i) => {
        const p = P(pc.at);
        return <CityPiece key={i} kind={pc.kind} p={p} width={220} height={250} style={{ left: pc.x, top: 420 }} chip={<PersonChip p={P(pc.at + 0.2)} />} />;
      })}
      <TermLabel term="MOTION CAPTURE" gloss="كل حركة تبان حقيقية" p={term} size={38} style={{ left: 540, top: 700, translate: '-50% 0px' }} />
      <MocapRig walk={walk} variant="actor" size={size} p={rig} markerP={markers} style={{ left: actor.x, top: actor.y }} />
      <div style={{ position: 'absolute', left: actor.x + 100 * k, top: actor.y + 400 * k + 6, translate: '-50% 0px', opacity: Math.min(1, rig * 3) }}>
        <Mono size={18}>ACTOR · 13 MARKERS</Mono>
      </div>
      <MocapRig walk={walk} variant="avatar" size={size} p={avatar} style={{ left: av.x, top: av.y }} />
      <div style={{ position: 'absolute', left: av.x + 100 * k, top: av.y + 400 * k + 6, translate: '-50% 0px', opacity: Math.min(1, avatar * 3) }}>
        <Mono size={18}>IN GAME</Mono>
      </div>
      {keyIdx.map((i) => {
        const [x, y] = pts[i];
        const x0 = actor.x + x * k;
        const y0 = actor.y + y * k;
        const x1 = av.x + x * k;
        return <DrawPath key={i} d={`M${x0} ${y0} L${x1} ${y0}`} p={trace} dashed width={3} color={A.blue} opacity={0.7} />;
      })}
      <DoneChip text="فن + motion capture" p={done} style={{ left: 540, top: 1262, translate: '-50% 0px' }} />
    </>
  );
};

/* ================================================================ 12-13 testing combinations */

const REELS: { label: string; icon: Reel['icon']; ev: string }[] = [
  { label: 'CAR', icon: (s) => <CarGlyph size={s} fill={A.beige} />, ev: 'car' },
  { label: 'NIGHT', icon: (s) => <MoonGlyph size={s} fill={A.beige} />, ev: 'night' },
  { label: 'RAIN', icon: (s) => <RainGlyph size={s} />, ev: 'rain' },
  { label: 'STREET', icon: (s) => <RoadGlyph size={s} />, ev: 'street' },
  { label: 'MISSION', icon: (s) => <FlagGlyph size={s} fill={A.beige} />, ev: 'mission' },
];
const CELL = 132;
const ROW_W = 5 * CELL + 4 * 14;
const GRID13 = { cols: 40, rows: 60, size: 14, left: 260, top: 420 };

/** Scenes 12 and 13: term, the five reels lock one per spoken word, then the case shrinks into one cell of millions. */
export const TestCombo: React.FC = () => {
  const { t, P } = useScene();
  const term = P(E(12, 'term'));
  const gloss = P(E(12, 'gloss'));
  const reelsIn = P(E(12, 'car') - 0.7);
  const caseChip = P(E(12, 'mission') + 0.35);
  // 13
  const one = ramp(t, E(13, 'oneCase'), E(13, 'oneCase') + 0.6, EASE_IN_OUT);
  const shrink = ramp(t, E(13, 'multiply') - 0.15, E(13, 'multiply') + 0.25, EASE_IN);
  const wave = ramp(t, E(13, 'multiply'), E(13, 'multiply') + 0.9, EASE_OUT);
  const counter = P(E(13, 'millions'));
  const topOut = ramp(t, E(13, 'oneCase') - 0.1, E(13, 'oneCase') + 0.3);

  const reels: Reel[] = REELS.map((r) => {
    const at = E(12, r.ev);
    return { label: r.label, icon: r.icon, spin: Math.min(t, at) - (E(12, 'car') - 0.7), lock: P(at - 0.12, 'snappy') };
  });
  // the row (centre 540, 840) moves to the yellow cell and shrinks
  const cc = { col: 20, row: 30 };
  const cellX = GRID13.left + cc.col * GRID13.size + GRID13.size / 2;
  const cellY = GRID13.top + cc.row * GRID13.size + GRID13.size / 2;
  const rowScale = mix(1, 0.42, one) * mix(1, GRID13.size / (ROW_W * 0.42), shrink);
  const rowX = mix(540, cellX, shrink);
  const rowY = mix(mix(860, 840, one), cellY, shrink);
  const maxD = Math.hypot(GRID13.cols, GRID13.rows) / 2;

  return (
    <>
      <div style={{ opacity: 1 - topOut }}>
        <Chapter text="4 · TESTING" at={E(12, 'chapterPill')} />
        <TermLabel term="TESTING" gloss="تجرب اللعبة" p={term} size={44} style={{ left: 540, top: 410, translate: '-50% 0px' }} />
        <StickerPill text="وتقلب على الأخطاء" tone="red" p={gloss} rotate={-3} size={44} icon={<BugGlyph size={40} color="#FFFFFF" />} style={{ left: 540, top: 600, translate: '-50% 0px' }} />
        <StickerPill text="CASE #1" tone="ink" p={caseChip} rotate={3} size={28} style={{ left: 540, top: 1090, translate: '-50% 0px' }} />
      </div>
      {wave > 0 && (
        <svg width={GRID13.cols * GRID13.size} height={GRID13.rows * GRID13.size} style={{ position: 'absolute', left: GRID13.left, top: GRID13.top }}>
          {Array.from({ length: GRID13.cols * GRID13.rows }).map((_, i) => {
            const c = i % GRID13.cols;
            const r = Math.floor(i / GRID13.cols);
            const d = Math.hypot(c - cc.col, r - cc.row) / maxD;
            const s = Math.max(0, Math.min(1, (wave * 1.25 - d) * 5));
            if (s <= 0) return null;
            const me = c === cc.col && r === cc.row;
            const g = (GRID13.size - 3) * s;
            return (
              <rect
                key={i}
                x={c * GRID13.size + (GRID13.size - g) / 2}
                y={r * GRID13.size + (GRID13.size - g) / 2}
                width={g}
                height={g}
                rx={2}
                fill={me ? A.yellow : '#C5C9CF'}
                stroke={me ? L.ink : 'none'}
                strokeWidth={me ? 2 : 0}
              />
            );
          })}
        </svg>
      )}
      {shrink < 1 && (
        <div style={{ position: 'absolute', left: rowX, top: rowY, width: ROW_W, height: 220, translate: '-50% -50%', scale: `${rowScale}`, opacity: Math.min(1, reelsIn * 3) }}>
          <ComboReels reels={reels} cell={CELL} p={reelsIn} style={{ left: 0, top: 0 }} />
        </div>
      )}
      {wave > 0.3 && (
        <div style={{ position: 'absolute', left: cellX, top: cellY, width: 60, height: 60, translate: '-50% -50%', borderRadius: 99, border: `4px solid ${L.ink}`, scale: `${1 + 0.3 * Math.sin(t * 6)}` }} />
      )}
      {counter > 0.01 && (
        <Card lift style={{ left: 540, top: 1020, translate: '-50% 0px', padding: '18px 36px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: Math.min(1, counter * 3), scale: `${0.6 + 0.4 * counter}` }}>
          <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 66, color: L.ink, whiteSpace: 'nowrap', lineHeight: 1.1 }}>
            1 من ملايين
          </div>
          <Mono size={20}>1 CASE / MILLIONS OF CASES</Mono>
        </Card>
      )}
    </>
  );
};

/* ================================================================ 14 regression */

export const Regression: React.FC = () => {
  const { t, P } = useScene();
  const cards = P(E(14, 'policeCard'));
  const wrench = ramp(t, E(14, 'fix'), E(14, 'fix') + 0.5, EASE_IN_OUT);
  const wrenchP = P(E(14, 'fix') - 0.15);
  const wrenchOut = ramp(t, E(14, 'fix') + 0.55, E(14, 'fix') + 0.8);
  const ok = P(E(14, 'fix') + 0.4, 'snappy');
  const broken = ramp(t, E(14, 'missionBreak'), E(14, 'missionBreak') + 0.35, EASE_OUT);
  const shake = t > E(14, 'missionBreak') ? Math.sin((t - E(14, 'missionBreak')) * 60) * 8 * Math.max(0, 1 - (t - E(14, 'missionBreak')) / 0.5) : 0;
  const bug = P(E(14, 'missionBreak') + 0.2);
  const gap = P(E(14, 'noLink'));
  const link = ramp(t, E(14, 'term'), E(14, 'term') + 0.7, EASE_OUT);
  const gapOut = ramp(t, E(14, 'term'), E(14, 'term') + 0.3);
  const term = P(E(14, 'term') + 0.25);
  const here = P(E(14, 'fixHere'));
  const there = P(E(14, 'breakThere'));
  const police = { x: 610, y: 480 };
  const mission = { x: 190, y: 480 };
  return (
    <>
      <ModuleCard label="POLICE" icon={<ShieldGlyph size={96} fill={A.beige} />} width={280} height={250} p={cards} ok={ok} style={{ left: police.x, top: police.y }} />
      <ModuleCard label="MISSION" icon={<FlagGlyph size={96} fill={A.beige} />} width={280} height={250} p={P(E(14, 'policeCard') + 0.15)} broken={broken} style={{ left: mission.x + shake, top: mission.y }} />
      {wrenchP > 0.01 && (
        <div style={{ position: 'absolute', left: police.x + 190, top: police.y + 150, opacity: Math.min(1, wrenchP * 3) * (1 - wrenchOut), rotate: `${-30 + 60 * Math.sin(wrench * Math.PI * 2)}deg`, transformOrigin: '10px 50px' }}>
          <WrenchGlyph size={90} fill={L.surface} stroke={3.5} />
        </div>
      )}
      <StickerPill text="BUG" tone="red" p={bug} rotate={-8} size={28} icon={<BugGlyph size={30} color="#FFFFFF" />} style={{ left: mission.x - 10, top: mission.y + 200 }} />
      {/* "no link" between them */}
      <div style={{ opacity: 1 - gapOut }}>
        <DrawPath d="M478 605 H602" p={gap} dashed width={5} color={L.inkSoft} opacity={0.6} />
        <StickerPill text="حتى علاقة؟" tone="ink" p={gap} rotate={-3} size={36} style={{ left: 540, top: 770, translate: '-50% 0px' }} />
      </div>
      {/* the hidden link */}
      <DrawPath d="M750 735 C 750 900, 330 900, 330 735" p={link} dashed width={6} color={A.red} />
      <div style={{ position: 'absolute', left: 540, top: 838, translate: '-50% 0px', opacity: Math.min(1, link * 2) }}>
        <div style={{ padding: '6px 14px', borderRadius: 999, background: L.surface, border: `2.5px solid ${A.red}` }}>
          <Mono size={18} color={A.red} weight={800}>
            HIDDEN LINK · SHARED CODE
          </Mono>
        </div>
      </div>
      <TermLabel term="REGRESSION" gloss="تصلح هنا، يتكسر لهيه" p={term} size={46} style={{ left: 540, top: 960, translate: '-50% 0px' }} />
      <StickerPill text="تصلح هنا" tone="green" p={here} rotate={-4} size={38} style={{ left: police.x + 140, top: police.y - 50, translate: '-50% 0px' }} />
      <StickerPill text="يتكسر لهيه" tone="red" p={there} rotate={4} size={38} style={{ left: mission.x + 140, top: mission.y - 50, translate: '-50% 0px' }} />
    </>
  );
};

/* ================================================================ 15 QA teams */

const CHECKS = 6;

export const QATeams: React.FC = () => {
  const { t, P } = useScene();
  const rows = [0, 1, 2, 3].map((i) => P(E(15, 'teams') + i * 0.12));
  const loopP = ramp(t, E(15, 'loop'), E(15, 'loop') + 0.6, EASE_OUT);
  const loopChip = P(E(15, 'loop') + 0.3);
  const reset = ramp(t, E(15, 'recheck'), E(15, 'recheck') + 0.15);
  const done = P(E(15, 'recheck') + 0.6);
  const check = (r: number, c: number) => {
    const first = ramp(t, E(15, 'teams') + 0.3 + (r * CHECKS + c) * 0.035, E(15, 'teams') + 0.4 + (r * CHECKS + c) * 0.035);
    const again = ramp(t, E(15, 'recheck') + 0.15 + (r * CHECKS + c) * 0.025, E(15, 'recheck') + 0.25 + (r * CHECKS + c) * 0.025);
    return reset < 1 ? first * (1 - reset) : again;
  };
  return (
    <>
      {rows.map((p, r) => (
        <Card key={r} style={{ left: 250, top: 420 + r * 150, width: 660, height: 124, opacity: Math.min(1, p * 3), translate: `${(1 - Math.min(p, 1)) * 60}px 0px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {Array.from({ length: CHECKS }).map((_, c) => {
              const v = check(r, c);
              return (
                <div key={c} style={{ width: 52, height: 52, borderRadius: 12, border: `3px solid ${L.ink}`, background: v > 0.5 ? A.green : L.surface, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {v > 0.01 && (
                    <svg width="34" height="34" viewBox="0 0 24 24" style={{ scale: `${v}` }}>
                      <path d="M4 12l5 5 11-11" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Mono size={18} color={L.mono} style={{ marginRight: 8 }}>{`QA ${r + 1}`}</Mono>
            <UserGlyph size={44} fill={A.blue} />
            <UserGlyph size={44} fill={A.blue} />
            <UserGlyph size={44} fill={A.blue} />
          </div>
        </Card>
      ))}
      <DrawPath d="M225 440 C 140 440, 140 980, 225 980" p={loopP} arrow width={6} color={L.ink} />
      <StickerPill text="من جديد" tone="ink" p={loopChip} rotate={-6} size={38} style={{ left: 170, top: 1030 }} />
      <DoneChip text="testing" p={done} style={{ left: 600, top: 1040, translate: '-50% 0px' }} />
    </>
  );
};

