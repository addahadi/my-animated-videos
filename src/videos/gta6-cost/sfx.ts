import type { SfxCue } from '../../lib/sfx';
import { E } from './tl';

/** SFX cue sheet anchored to named timeline events: [sceneId, event, name, volume, offsetSec]. */
type Row = [number, string, string, number, number?];

const ROWS: Row[] = [
  // 1 hook
  [1, 'hookText', 'whoosh-short', 0.35],
  [1, 'counterRoll', 'tick-roll', 0.4],
  [1, 'counterDone', 'hit', 0.5],
  [1, 'qSticker', 'pop', 0.4],
  // 2 invoice
  [2, 'secret', 'pop', 0.45],
  [2, 'billIn', 'whoosh-short', 0.4],
  [2, 'salaryRow', 'pop', 0.45],
  [2, 'peopleGrid', 'pop-soft', 0.4],
  // 3 rumor
  [3, 'rumorStamp', 'stamp', 0.6],
  [3, 'rockstar', 'pop', 0.45],
  [3, 'noNumber', 'pop', 0.4],
  [3, 'noNumber', 'strike', 0.45, 0.35],
  [3, 'bubble', 'pop-soft', 0.4],
  [3, 'burjCard', 'whoosh-short', 0.35],
  [3, 'burjTag', 'ding', 0.35],
  // 4 range
  [4, 'scaleDraw', 'draw', 0.4],
  [4, 'capMarker', 'pop', 0.45],
  [4, 'rumorFaded', 'strike', 0.4],
  [4, 'estimateBracket', 'ding', 0.4],
  // 5 staff
  [5, 'chapterPill', 'pop-soft', 0.4],
  [5, 'rockstar', 'pop', 0.4],
  [5, 'dotsFill', 'tick-roll', 0.35],
  [5, 'staffCount', 'ding', 0.35],
  // 6 formula
  [6, 'assume', 'pop', 0.4],
  [6, 'people3000', 'pop', 0.45],
  [6, 'salary4000', 'pop', 0.45],
  [6, 'years8', 'pop', 0.45],
  // 7 result
  [7, 't3000', 'tick', 0.6],
  [7, 't4000', 'tick', 0.6],
  [7, 't96', 'tick', 0.6],
  [7, 'resultRoll', 'tick-roll', 0.4],
  [7, 'resultHit', 'hit', 0.55],
  [7, 'onlySalaries', 'pop', 0.45],
  // 8 why
  [8, 'pill', 'whoosh-short', 0.35],
  [8, 'question', 'pop-soft', 0.35],
  [8, 'qMarks', 'pop', 0.4],
  // 9 engine
  [9, 'chapterPill', 'pop', 0.45],
  [9, 'software', 'draw', 0.35],
  [9, 'engineBox', 'pop', 0.45],
  [9, 'physics', 'pop', 0.4],
  [9, 'light', 'pop', 0.4],
  [9, 'cars', 'pop', 0.4],
  // 10 tools
  [10, 'chapterPill', 'pop', 0.45],
  [10, 'toolsCard', 'whoosh-short', 0.35],
  [10, 'artistUses', 'draw', 0.35],
  [10, 'artistUses', 'pop', 0.4, 0.9],
  [10, 'loopArrow', 'draw', 0.4],
  [10, 'term', 'ding', 0.35],
  // 11 art
  [11, 'chapterPill', 'pop', 0.45],
  [11, 'building', 'pop', 0.45],
  [11, 'shop', 'pop', 0.45],
  [11, 'street', 'pop', 0.45],
  [11, 'mocapRig', 'pop-soft', 0.4],
  [11, 'motionLine', 'draw', 0.4],
  [11, 'motionLine', 'ding', 0.35, 0.75],
  // 12 testing (the lock sound lands with the reel, which locks just before the word)
  [12, 'chapterPill', 'pop', 0.45],
  [12, 'term', 'pop', 0.4],
  [12, 'gloss', 'pop', 0.4],
  [12, 'car', 'lock', 0.45, -0.12],
  [12, 'night', 'lock', 0.45, -0.12],
  [12, 'rain', 'lock', 0.45, -0.12],
  [12, 'street', 'lock', 0.45, -0.12],
  [12, 'mission', 'lock', 0.5, -0.12],
  // 13 millions
  [13, 'oneCase', 'pop', 0.4],
  [13, 'multiply', 'whoosh', 0.4],
  [13, 'millions', 'tick-roll', 0.35],
  // 14 regression
  [14, 'policeCard', 'pop', 0.45],
  [14, 'fix', 'tick', 0.6, 0.4],
  [14, 'missionBreak', 'hit', 0.55],
  [14, 'noLink', 'pop', 0.4],
  [14, 'term', 'draw', 0.45],
  [14, 'breakThere', 'hit', 0.4],
  // 15 QA
  [15, 'teams', 'pop', 0.45],
  [15, 'loop', 'draw', 0.35],
  [15, 'recheck', 'tick', 0.55, 0.2],
  [15, 'recheck', 'tick', 0.55, 0.4],
  [15, 'recheck', 'tick', 0.55, 0.6],
  // 16 share
  [16, 'card', 'whoosh-short', 0.4],
  [16, 'sendIcon', 'whoosh', 0.3],
  [16, 'sendIcon', 'pop', 0.45, 0.75],
  // 17 question
  [17, 'question', 'pop', 0.4],
  [17, 'boss', 'pop', 0.45],
  [17, 'optPeople', 'pop', 0.45],
  [17, 'optTime', 'pop', 0.45],
  [17, 'comment', 'pop-soft', 0.4],
  // 18 Brooks law
  [18, 'votePeople', 'tick-roll', 0.3],
  [18, 'but', 'stamp', 0.6],
  [18, 'term', 'pop', 0.45],
  [18, 'addPeople', 'pop-soft', 0.4],
  [18, 'lateMore', 'hit', 0.55],
  // 19-21 network
  [19, 'why', 'pop', 0.4],
  [19, 'newcomer', 'whoosh-short', 0.35],
  [19, 'learn', 'pop', 0.4],
  [19, 'talkLines', 'draw', 0.4],
  [20, 'nodes', 'pop-soft', 0.4],
  [20, 'linesDraw', 'draw', 0.4],
  [20, 'count45', 'ding', 0.4],
  [21, 'zoomOut', 'whoosh', 0.4],
  [21, 'countRoll', 'tick-roll', 0.4],
  [21, 'count11M', 'hit', 0.55],
  [21, 'stamp', 'stamp', 0.6],
  // 22 nine women
  [22, 'figures', 'pop', 0.4],
  [22, 'calendar', 'pop', 0.45],
  [22, 'xStamp', 'stamp', 0.55],
  // 23 save frame
  [23, 'billIn', 'whoosh-short', 0.35],
  [23, 'rows', 'pop-soft', 0.35],
  [23, 'buyPeople', 'ding', 0.4],
  [23, 'notTime', 'pop', 0.45],
  [23, 'notTime', 'stamp', 0.55, 0.35],
  // 24 end card
  [24, 'in', 'whoosh-short', 0.35],
  [24, 'button', 'ding', 0.35],
];

export const CUES: SfxCue[] = ROWS.map(([id, ev, name, volume, offset = 0]) => ({ at: E(id, ev) + offset, name, volume }));
