import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionPill, type CaptionPage } from '../../components/CaptionPill';
import { GridCanvas, HeaderStrip, ScanLine } from '../../components/Canvas';
import { SfxTrack } from '../../lib/sfx';
import { SceneClockProvider, mix, ramp, useClock } from '../../lib/time';
import { EASE_IN, EASE_IN_OUT, theme } from '../../theme';
import captionData from './captions.json';
import { CityBuild, EngineBox, QATeams, Regression, TestCombo, ToolsBox } from './scenes/Chapters';
import { EndScene, ManagerChoice, Network, NineMonths, SaveFrame, ShareCard } from './scenes/Endgame';
import { CostScale, HookInvoice, RumorCheck, SalaryMath, WhyQuestion } from './scenes/Money';
import { CUES } from './sfx';
import { E, R, SCENES, type GtaScene } from './tl';

export { SCENES as scenes, TOTAL_FRAMES } from './tl';

const PAGES = (captionData as { pages: CaptionPage[] }).pages;

/**
 * Timeline `component` -> scene. Scenes that share one picture (1-2, 5-7, 12-13, 17-18, 19-21) map to the same
 * component; it animates on absolute narration time, so the cut between their Sequences is invisible.
 */
const REGISTRY: Record<string, React.FC> = {
  HookPriceTag: HookInvoice,
  SalaryReveal: HookInvoice,
  RumorCheck,
  CostScale,
  TeamCounter: SalaryMath,
  SalaryFormula: SalaryMath,
  SalaryResult: SalaryMath,
  WhyQuestion,
  EngineBox,
  ToolsBox,
  CityBuild,
  TestCombo,
  ComboExplode: TestCombo,
  Regression,
  QATeams,
  ShareCard,
  ChoiceQuestion: ManagerChoice,
  BrooksLaw: ManagerChoice,
  Onboarding: Network,
  NetworkGrow: Network,
  NetworkExplode: Network,
  NineMonths,
  SaveFrame,
  EndCard: EndScene,
};

/** scenes whose picture continues into the next timeline scene: no exit fade */
const CONTINUES = new Set([1, 5, 6, 12, 17, 19, 20]);
/** scenes inside a shared picture: no camera push (it would jump at the cut) */
const SHARED = new Set([1, 2, 5, 6, 7, 12, 13, 17, 18, 19, 20, 21]);
const LAST = SCENES[SCENES.length - 1].id;
const EXIT_SEC = 0.22;

const SceneShell: React.FC<{ scene: GtaScene; children: React.ReactNode }> = ({ scene, children }) => {
  const { t, startSec, endSec } = useClock();
  const exit = CONTINUES.has(scene.id) || scene.id === LAST ? 0 : ramp(t, endSec - EXIT_SEC, endSec, EASE_IN);
  const push = SHARED.has(scene.id) ? 1 : mix(1, 1.02, ramp(t, startSec, endSec, EASE_IN_OUT));
  return <AbsoluteFill style={{ opacity: 1 - exit, scale: `${push * (1 - exit * 0.02)}`, transformOrigin: '540px 860px' }}>{children}</AbsoluteFill>;
};

/** Light canvas everywhere; the blueprint (scenes 6-7) wipes down with a scan line and fades out at the end of 7. */
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const [d0] = R(6);
  const [, d1] = R(7);
  const reveal = ramp(t, d0, d0 + 0.4, EASE_IN_OUT);
  const out = ramp(t, d1 - 0.3, d1, EASE_IN);
  const on = t >= d0 && t < d1;
  return (
    <>
      <GridCanvas mode="light" drift={frame * 0.35} spacing={240} />
      {on && (
        <AbsoluteFill style={{ clipPath: `inset(0 0 ${(1 - reveal) * 100}% 0)`, opacity: 1 - out }}>
          <GridCanvas mode="dark" drift={t * 12} spacing={220} />
        </AbsoluteFill>
      )}
      {on && reveal > 0 && reveal < 1 && <ScanLine y={reveal * 1920} />}
    </>
  );
};

/** Runtime.tech header from scene 3 to the end of the save frame (dark over the blueprint). */
const HeaderLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const a = E(3, 'header');
  const [, z] = R(23);
  if (t < a || t >= z) return null;
  const dark = t >= R(6)[0] + 0.2 && t < R(7)[1] - 0.15;
  return <HeaderStrip tag="HOW IT WORKS · GTA 6 BUDGET" mode={dark ? 'dark' : 'light'} p={ramp(t, a, a + 0.45) * (1 - ramp(t, z - EXIT_SEC, z, EASE_IN))} />;
};

export type Gta6CostProps = { captions: boolean };

export const Gta6Cost: React.FC<Gta6CostProps> = ({ captions = true }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: theme.light.bgEdge }}>
      <Background />
      {SCENES.map((s) => {
        const Comp = REGISTRY[s.component];
        if (!Comp) throw new Error(`No component registered for "${s.component}"`);
        return (
          <Sequence key={s.id} name={`${s.id} ${s.component}`} from={s.startFrame} durationInFrames={s.endFrame - s.startFrame} premountFor={fps}>
            <SceneClockProvider value={{ startSec: s.startSec, endSec: s.endSec }}>
              <SceneShell scene={s}>
                <Comp />
              </SceneShell>
            </SceneClockProvider>
          </Sequence>
        );
      })}
      <HeaderLayer />
      <CaptionPill pages={PAGES} hidden={!captions || t >= R(LAST)[0]} />
      <Audio src={staticFile('gta6-cost/voice.wav')} />
      <Audio src={staticFile('gta6-cost/music.wav')} volume={1} />
      <SfxTrack cues={CUES} />
    </AbsoluteFill>
  );
};
