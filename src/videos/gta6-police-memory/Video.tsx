import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HeaderStrip } from '../../components/Canvas';
import { TopCaption, type KeyPage } from '../../components/world/TopCaption';
import { SfxTrack } from '../../lib/sfx';
import { SceneClockProvider, ramp } from '../../lib/time';
import { theme } from '../../theme';
import captionData from './captions.json';
import { HudLayer } from './HudLayer';
import { ChaseMap, HudCloseMap, LastKnownMap, RadarMap, RecognizeMap, SensesMap, WitnessMap } from './scenes/Maps';
import { EndScene, EvidencePanel, PollQuestion, RecapCard, ShareBeat, StateMachinePanel, TitlePanel, TwistPanel } from './scenes/Panels';
import { CUES } from './sfx';
import { R, SCENES } from './tl';

export { SCENES as scenes, TOTAL_FRAMES } from './tl';

const PAGES = (captionData as { pages: KeyPage[] }).pages;

/**
 * Timeline `component` -> scene. Several timeline scenes share one component when the picture is continuous
 * (same map or panel); those components animate on absolute narration time, so the cut between them is invisible.
 */
const REGISTRY: Record<string, React.FC> = {
  MapChase: ChaseMap,
  MapEscape: ChaseMap,
  TitlePanel,
  MapVisionCone: SensesMap,
  MapHearing: SensesMap,
  MapRadarCones: RadarMap,
  StateMachinePanel,
  MapLastKnown: LastKnownMap,
  MapWipe: LastKnownMap,
  TwistPanel,
  HudSlots: HudCloseMap,
  EvidenceBoard: EvidencePanel,
  MapRecognize: RecognizeMap,
  HudBreakMatch: HudCloseMap,
  MapWitness: WitnessMap,
  RecapCard,
  ShareBeat,
  PollQuestion,
  EndCard: EndScene,
};

const HeaderLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const [a] = R(2);
  const [z] = R(20);
  if (t < a || t >= z) return null;
  return <HeaderStrip tag="HOW IT WORKS · GAME AI" mode="light" p={ramp(t, a, a + 0.45)} />;
};

export type Gta6PoliceProps = { captions: boolean };

export const Gta6PoliceMemory: React.FC<Gta6PoliceProps> = ({ captions = true }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: theme.light.bgEdge }}>
      {SCENES.map((s) => {
        const Comp = REGISTRY[s.component];
        if (!Comp) throw new Error(`No component registered for "${s.component}"`);
        return (
          <Sequence key={s.id} name={`${s.id} ${s.component}`} from={s.startFrame} durationInFrames={s.endFrame - s.startFrame} premountFor={fps}>
            <SceneClockProvider value={{ startSec: s.startSec, endSec: s.endSec }}>
              <Comp />
            </SceneClockProvider>
          </Sequence>
        );
      })}
      <HudLayer />
      <HeaderLayer />
      <TopCaption pages={PAGES} hidden={!captions || t >= R(20)[0]} />
      <Audio src={staticFile('gta6-police-memory/voice.wav')} />
      <Audio src={staticFile('gta6-police-memory/music.wav')} volume={1} />
      <SfxTrack cues={CUES} />
    </AbsoluteFill>
  );
};
