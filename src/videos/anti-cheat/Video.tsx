import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HeaderStrip } from '../../components/Canvas';
import { TopCaption, type KeyPage } from '../../components/world/TopCaption';
import { SfxTrack, type SfxCue } from '../../lib/sfx';
import { SceneClockProvider } from '../../lib/time';
import { theme } from '../../theme';
import captionData from './captions.json';
import { Early, Fog, Hidden, Hook, Ram, Wallhack } from './scenesA';
import { Caught, Decoy, Ending, Expose, Share, Shoot, Verdict } from './scenesB';
import { E, TOTAL_FRAMES, scene } from './tl';

export { TOTAL_FRAMES };
const PAGES = (captionData as { pages: KeyPage[] }).pages;
const SHOTS: { from: number; to: number; C: React.FC }[] = [
  { from: 1, to: 2, C: Hook }, { from: 3, to: 3, C: Ram }, { from: 4, to: 4, C: Hidden }, { from: 5, to: 5, C: Wallhack },
  { from: 6, to: 6, C: Fog }, { from: 7, to: 7, C: Early }, { from: 8, to: 8, C: Decoy }, { from: 9, to: 9, C: Shoot },
  { from: 10, to: 10, C: Share }, { from: 11, to: 11, C: Expose }, { from: 12, to: 12, C: Caught }, { from: 13, to: 13, C: Verdict }, { from: 14, to: 14, C: Ending },
];
const cue = (at: number, name: string, volume = 0.28): SfxCue => ({ at, name, volume });
const CUES: SfxCue[] = [
  cue(0.03, 'zoom'), cue(E(1, 'behind'), 'pop'), cue(E(1, 'track'), 'draw', 0.2), cue(E(2, 'proof') + 0.4, 'stamp'), cue(E(2, 'xray'), 'scan', 0.3),
  cue(E(3, 'server') - 0.45, 'pop-soft'), cue(E(3, 'enemy') - 0.2, 'pop'), cue(E(3, 'xyz'), 'tick', 0.6), cue(E(3, 'xyz') + 0.25, 'tick', 0.6), cue(E(3, 'xyz') + 0.5, 'tick', 0.6), cue(E(3, 'send'), 'whoosh-short'), cue(E(3, 'ram'), 'lock', 0.4),
  cue(E(4, 'cover') - 0.3, 'whoosh-short'), cue(E(4, 'hide'), 'pop'), cue(E(4, 'ram') + 0.3, 'ding', 0.2),
  cue(E(5, 'cheat'), 'pop'), cue(E(5, 'read'), 'scan', 0.2), cue(E(5, 'calc'), 'whoosh-short'), cue(E(5, 'draw'), 'draw', 0.25), cue(E(5, 'term'), 'stamp'),
  cue(E(6, 'shut'), 'lock', 0.45), cue(E(6, 'enemy'), 'pop-soft'), cue(E(6, 'nosend'), 'strike'), cue(E(6, 'empty'), 'buzz', 0.2), cue(E(6, 'valorant'), 'pop'), cue(E(6, 'term'), 'stamp'),
  cue(E(7, 'travel'), 'whoosh', 0.2), cue(E(7, 'popout'), 'hit', 0.22), cue(E(7, 'early'), 'pop'), cue(E(7, 'window'), 'glow', 0.18), cue(E(7, 'peek'), 'pop'),
  cue(E(8, 'plan') + 0.2, 'pop'), cue(E(8, 'give'), 'whoosh-short'), cue(E(8, 'cod'), 'stamp', 0.22), cue(E(8, 'ghost'), 'morph', 0.25), cue(E(8, 'only'), 'pop'),
  cue(E(9, 'happy'), 'ding', 0.2), cue(E(9, 'shoot'), 'tick-roll', 0.6), cue(E(9, 'air'), 'pop', 0.4),
  cue(E(10, 'friend') + 0.15, 'whoosh-short'), cue(E(10, 'shout'), 'hit', 0.22),
  cue(E(11, 'expose'), 'pop'), cue(E(11, 'normal'), 'pop-soft'), cue(E(12, 'spot'), 'buzz', 0.22), cue(E(12, 'block'), 'lock', 0.5),
  cue(E(13, 'ask'), 'pop'), cue(E(13, 'cant'), 'stamp'), cue(E(13, 'ghost'), 'morph', 0.22), cue(E(13, 'caught'), 'stamp', 0.35),
  cue(E(14, 'call') - 0.7, 'pop'), cue(E(14, 'call') - 0.36, 'pop'), cue(E(14, 'just') + 0.4, 'ding', 0.2), cue(E(14, 'voiceEnd') + 0.6, 'scan', 0.2),
];

export type AntiCheatProps = { captions: boolean };
export const AntiCheat: React.FC<AntiCheatProps> = ({ captions = true }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const end = E(14, 'voiceEnd') + 0.2;
  const footage = t < scene(3).startSec || (t >= scene(13).startSec && t < E(13, 'ghost'));
  return (
    <AbsoluteFill style={{ background: theme.light.bgEdge }}>
      {SHOTS.map(({ from, to, C }) => {
        const a = scene(from);
        const b = scene(to);
        return (
          <Sequence key={from} name={a.component} from={a.startFrame} durationInFrames={b.endFrame - a.startFrame} premountFor={fps}>
            <SceneClockProvider value={{ startSec: a.startFrame / fps, endSec: b.endFrame / fps }}><C /></SceneClockProvider>
          </Sequence>
        );
      })}
      {!footage && t < end && <HeaderStrip tag="HOW IT WORKS · ANTI-CHEAT" />}
      <TopCaption pages={PAGES} hidden={!captions || t >= end + 0.1} />
      <Audio src={staticFile('anti-cheat/voice.wav')} />
      <Audio src={staticFile('anti-cheat/music.wav')} />
      <SfxTrack cues={CUES} />
    </AbsoluteFill>
  );
};
