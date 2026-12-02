import type { SfxCue } from '../../lib/sfx';
import { E } from './tl';

/** SFX cue sheet anchored to named timeline events: [sceneId, event, name, volume, offsetSec]. */
type Row = [number, string, string, number, number?];

const ROWS: Row[] = [
  // 1 hook
  [1, 'hookText', 'siren-soft', 0.35, 0],
  [1, 'hookText', 'pop-soft', 0.35, 0.05],
  [1, 'faceSlot', 'pop', 0.5],
  [1, 'faceHit', 'hit', 0.45],
  [1, 'questionMarks', 'tick', 0.6],
  // 2 GTA 5 forgets
  [2, 'carEscapes', 'whoosh', 0.35],
  [2, 'meterDrain', 'tick-roll', 0.35],
  [2, 'slotWipe', 'strike', 0.5],
  [2, 'stampNothing', 'stamp', 0.6],
  // 3 title
  [3, 'compare5vs6', 'pop-soft', 0.35],
  [3, 'title', 'whoosh-short', 0.35],
  [3, 'chapterSlots', 'pop', 0.4],
  [3, 'simplified', 'pop-soft', 0.35],
  // 4-5 sight and hearing
  [4, 'chapterPill', 'pop', 0.45],
  [4, 'zoomPolice', 'zoom', 0.4],
  [4, 'coneDraw', 'draw', 0.45],
  [4, 'term', 'ding', 0.35],
  [5, 'hearRing', 'hum', 0.3],
  [5, 'shot', 'hit', 0.55],
  [5, 'policeTurns', 'whoosh-short', 0.35],
  [5, 'notSeenTag', 'pop', 0.45],
  // 6 radar
  [6, 'zoomOut', 'zoom', 0.4],
  [6, 'radarTag', 'pop', 0.4],
  [6, 'heroSlips', 'steps', 0.3],
  [6, 'safeTick', 'ding', 0.4],
  // 7-8 state machine
  [7, 'chapterPill', 'pop', 0.45],
  [7, 'policeDisc', 'pop-soft', 0.4],
  [7, 'term', 'ding', 0.35],
  [7, 'simplified', 'pop-soft', 0.35],
  [7, 'statesDim', 'pop', 0.4],
  [7, 'oneOfThree', 'tick', 0.6],
  [8, 'patrolOn', 'tick', 0.6],
  [8, 'seenArrow', 'draw', 0.4],
  [8, 'chaseOn', 'hit', 0.45],
  [8, 'lostArrow', 'draw', 0.4],
  [8, 'searchOn', 'scan', 0.35],
  [8, 'cycle', 'tick-roll', 0.3],
  [8, 'backArrow', 'draw', 0.4],
  [8, 'wholeBrain', 'whoosh-short', 0.3],
  [8, 'stamp', 'stamp', 0.6],
  // 9-10 last known position
  [9, 'chapterPill', 'pop', 0.45],
  [9, 'oneSlot', 'pop-soft', 0.35],
  [9, 'ghostPin', 'pop', 0.45],
  [9, 'pinSlot', 'pop', 0.45],
  [9, 'term', 'ding', 0.35],
  [9, 'searchZone', 'scan', 0.35],
  [9, 'meterBlink', 'tick-roll', 0.3],
  [10, 'heroAway', 'whoosh', 0.3],
  [10, 'clock', 'tick-roll', 0.3],
  [10, 'backToPatrol', 'tick', 0.6],
  [10, 'eraseSweep', 'strike', 0.55],
  // 11 twist
  [11, 'logo', 'hit', 0.6],
  [11, 'stamp', 'stamp', 0.7],
  // 12 the four icons
  [12, 'zoomHud', 'zoom', 0.4],
  [12, 'camera', 'pop', 0.5],
  [12, 'face', 'pop', 0.5],
  [12, 'shirt', 'pop', 0.5],
  [12, 'car', 'pop', 0.5],
  [12, 'labels', 'ding', 0.3],
  [12, 'policeLink', 'draw', 0.4],
  // 13 the file
  [13, 'simplified', 'pop-soft', 0.35],
  [13, 'folderOpens', 'whoosh-short', 0.35],
  [13, 'cameraCard', 'pop', 0.45],
  [13, 'shutter', 'shutter', 0.55],
  [13, 'shirtCard', 'pop', 0.45],
  [13, 'string', 'draw', 0.35],
  [13, 'grows', 'pop', 0.45],
  [13, 'grows', 'pop', 0.4, 0.2],
  // 14 recognised
  [14, 'meterDrain', 'tick-roll', 0.35],
  [14, 'slotsStay', 'lock', 0.55],
  [14, 'coneCatches', 'tick', 0.6],
  [14, 'compare', 'scan', 0.4],
  [14, 'match', 'stamp', 0.65],
  [14, 'chaseAgain', 'siren-soft', 0.4],
  // 15 break the match
  [15, 'shirtStrike', 'strike', 0.55],
  [15, 'carStrike', 'strike', 0.55],
  [15, 'colourSwatch', 'pop-soft', 0.35],
  [15, 'noMatch', 'ding', 0.4],
  // 16 witnesses
  [16, 'witnessTag', 'pop', 0.4],
  [16, 'npc', 'pop', 0.45],
  [16, 'trouble', 'hit', 0.5],
  [16, 'callLine', 'draw', 0.4],
  [16, 'pinAppears', 'pop', 0.5],
  [16, 'stamp', 'stamp', 0.6],
  // 17 save frame
  [17, 'card', 'whoosh-short', 0.35],
  [17, 'rows', 'pop-soft', 0.35],
  [17, 'notSmart', 'pop', 0.4],
  [17, 'columns', 'pop', 0.4],
  [17, 'sameBrain', 'tick', 0.6],
  [17, 'memoryRow', 'ding', 0.45],
  // 18 share
  [18, 'text', 'whoosh-short', 0.35],
  [18, 'sendIcon', 'pop', 0.45],
  [18, 'pipsFill', 'tick-roll', 0.3],
  // 19 question
  [19, 'question', 'pop', 0.4],
  [19, 'pips', 'tick-roll', 0.3],
  [19, 'optA', 'pop', 0.45],
  [19, 'optB', 'pop', 0.45],
  // 20 end
  [20, 'endCard', 'whoosh', 0.35, 0.05],
  [20, 'endCard', 'pop', 0.4, 0.3],
  [20, 'endCard', 'pop', 0.45, 1.0],
];

export const CUES: SfxCue[] = ROWS.map(([id, ev, name, volume, offset = 0]) => ({ at: E(id, ev) + offset, name, volume }));
