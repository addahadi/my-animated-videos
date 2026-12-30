import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionPill, type CaptionPage } from '../../components/CaptionPill';
import { HeaderStrip } from '../../components/Canvas';
import { SfxTrack, type SfxCue } from '../../lib/sfx';
import { SceneClockProvider } from '../../lib/time';
import { theme } from '../../theme';
import captionData from './captions.json';
import { Ask, DoubleSale, Hook, Race } from './scenesA';
import { Callback, Lock, Payoff, Share, Txn, Zero } from './scenesB';
import { E, TOTAL_FRAMES, scene } from './tl';

export { TOTAL_FRAMES };
const PAGES = (captionData as { pages: CaptionPage[] }).pages;

/** pictures and the timeline scenes they cover */
const SHOTS: { from: number; to: number; C: React.FC }[] = [
  { from: 1, to: 2, C: Hook },
  { from: 3, to: 4, C: Ask },
  { from: 5, to: 5, C: DoubleSale },
  { from: 6, to: 6, C: Race },
  { from: 7, to: 7, C: Lock },
  { from: 8, to: 8, C: Txn },
  { from: 9, to: 9, C: Zero },
  { from: 10, to: 10, C: Payoff },
  { from: 11, to: 11, C: Share },
  { from: 12, to: 12, C: Callback },
];
const cue = (at: number, name: string, volume = 0.3): SfxCue => ({ at, name, volume });
const CUES: SfxCue[] = [
  cue(0.05, 'whoosh-short'), cue(E(1, 'phones'), 'whoosh-short'), cue(E(1, 'press'), 'tick', 0.6), cue(E(1, 'question'), 'pop'),
  cue(E(2, 'first'), 'pop-soft'), cue(E(2, 'wait'), 'strike'), cue(E(2, 'split'), 'hit', 0.25),
  cue(E(3, 'press'), 'tick', 0.6), cue(E(3, 'db'), 'glow', 0.18), cue(E(3, 'ask'), 'whoosh-short', 0.22), cue(E(3, 'one'), 'ding', 0.2),
  cue(E(4, 'still'), 'pop-soft'), cue(E(4, 'ask'), 'whoosh-short', 0.22), cue(E(4, 'one'), 'ding', 0.2),
  cue(E(5, 'buyA'), 'pop'), cue(E(5, 'buyY'), 'pop'), cue(E(5, 'seat'), 'whoosh-short'), cue(E(5, 'stare'), 'buzz', 0.2),
  cue(E(6, 'term'), 'stamp', 0.28), cue(E(6, 'gap'), 'draw', 0.2), cue(E(6, 'flip'), 'whoosh-short', 0.2), cue(E(6, 'flip2'), 'whoosh-short', 0.2),
  cue(E(7, 'shut') + 0.3, 'lock', 0.45), cue(E(7, 'db'), 'morph', 0.22), cue(E(7, 'lock'), 'lock', 0.45), cue(E(7, 'term'), 'stamp', 0.28),
  cue(E(8, 'minus'), 'pop'), cue(E(8, 'name'), 'pop'), cue(E(8, 'both'), 'ding', 0.2), cue(E(8, 'none'), 'strike'), cue(E(8, 'term'), 'stamp', 0.28),
  cue(E(9, 'open'), 'unlock', 0.25), cue(E(9, 'ask'), 'whoosh-short', 0.22), cue(E(9, 'zero'), 'buzz', 0.2), cue(E(9, 'sold'), 'pop'),
  cue(E(10, 'strike'), 'strike'), cue(E(10, 'lock'), 'pop'), cue(E(10, 'pressY'), 'tick', 0.6), cue(E(10, 'pressA'), 'tick', 0.6), cue(E(10, 'takes') - 0.15, 'lock', 0.45),
  cue(E(11, 'quote'), 'pop'), cue(E(11, 'fade'), 'stamp', 0.25), cue(E(12, 'press'), 'tick', 0.6), cue(E(12, 'sold'), 'buzz', 0.2), cue(E(12, 'know'), 'lock', 0.45), cue(E(12, 'voiceEnd') + 0.6, 'scan', 0.2),
];

export type LastTicketProps = { captions: boolean };
export const LastTicket: React.FC<LastTicketProps> = ({ captions = true }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const dark = (t >= scene(3).startSec && t < scene(5).startSec) || (t >= E(7, 'db') + 0.25 && t < scene(10).startSec);
  const end = E(12, 'voiceEnd') + 0.15;
  return (
    <AbsoluteFill style={{ background: theme.light.bgEdge }}>
      {SHOTS.map(({ from, to, C }) => {
        const a = scene(from);
        const b = scene(to);
        return (
          <Sequence key={from} name={a.component} from={a.startFrame} durationInFrames={b.endFrame - a.startFrame} premountFor={fps}>
            <SceneClockProvider value={{ startSec: a.startFrame / fps, endSec: b.endFrame / fps }}>
              <C />
            </SceneClockProvider>
          </Sequence>
        );
      })}
      {t >= scene(3).startSec && t < end && <HeaderStrip tag="HOW IT WORKS · LAST TICKET" mode={dark ? 'dark' : 'light'} />}
      <CaptionPill pages={PAGES} hidden={!captions || t >= end + 0.15} />
      <Audio src={staticFile('last-ticket/voice.wav')} />
      <Audio src={staticFile('last-ticket/music.wav')} />
      <SfxTrack cues={CUES} />
    </AbsoluteFill>
  );
};
