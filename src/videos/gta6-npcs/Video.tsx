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
import { AiLodMap, CallbackMap, CameraTestMap, CullingMap, HookMap, LodMap, OverloadMap } from './scenes/Maps';
import { CombosPanel, EndScene, FrameBudgetPanel, PoolPanel, SavePanel, SharePanel, UtilityPanel, ViewerPanel } from './scenes/Panels';
import { CUES } from './sfx';
import { R, SCENES } from './tl';

export { SCENES as scenes, TOTAL_FRAMES } from './tl';

const PAGES = (captionData as { pages: KeyPage[] }).pages;

/**
 * Timeline `component` -> scene. Scenes 5-7 share one continuous map (CullingMap animates on absolute
 * narration time, so the cuts between them are invisible).
 */
const REGISTRY: Record<string, React.FC> = {
  HookVanish: HookMap,
  CameraTest: CameraTestMap,
  FrameBudget: FrameBudgetPanel,
  CrowdOverload: OverloadMap,
  CullingRing: CullingMap,
  CityBuildsAhead: CullingMap,
  RecycleNpc: CullingMap,
  PoolTerm: PoolPanel,
  OutfitCombos: CombosPanel,
  ShareNpcFriend: SharePanel,
  LodBuildings: LodMap,
  AiLodRings: AiLodMap,
  UtilityScores: UtilityPanel,
  ViewerScores: ViewerPanel,
  CallbackVanish: CallbackMap,
  SaveFrame: SavePanel,
  EndCard: EndScene,
};

const HeaderLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const [a] = R(2);
  const [z] = R(17);
  if (t < a || t >= z) return null;
  return <HeaderStrip tag="HOW IT WORKS · GTA NPCs" mode="light" p={ramp(t, a, a + 0.45)} />;
};

export type Gta6NpcsProps = { captions: boolean };

export const Gta6Npcs: React.FC<Gta6NpcsProps> = ({ captions = true }) => {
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
      <TopCaption pages={PAGES} hidden={!captions || t >= R(16)[0]} />
      <Audio src={staticFile('gta6-npcs/voice.wav')} />
      <Audio src={staticFile('gta6-npcs/music.wav')} volume={1} />
      <SfxTrack cues={CUES} />
    </AbsoluteFill>
  );
};
