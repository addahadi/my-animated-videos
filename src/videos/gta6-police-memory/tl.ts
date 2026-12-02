import timeline from './timeline.json';

export type GtaScene = {
  id: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  voiceover: string;
  component: string;
  props: Record<string, unknown>;
  events: Record<string, number>;
  onScreenText: string;
  sfx: string[];
  tool: string;
  role: string;
};

export const SCENES = timeline.scenes as unknown as GtaScene[];
export const FPS = timeline.fps;
export const TOTAL_FRAMES = SCENES[SCENES.length - 1].endFrame;

const byId = (id: number) => {
  const s = SCENES.find((x) => x.id === id);
  if (!s) throw new Error(`gta6-police-memory timeline: scene ${id} missing`);
  return s;
};

/** Absolute time (s) of a named timeline event. All animation timing goes through this. */
export const E = (id: number, name: string) => {
  const v = byId(id).events[name];
  if (v === undefined) throw new Error(`gta6-police-memory timeline: scene ${id} event "${name}" missing`);
  return v;
};

/** [start, end] of a scene in seconds. */
export const R = (id: number): [number, number] => {
  const s = byId(id);
  return [s.startSec, s.endSec];
};

export const inScene = (t: number, id: number) => t >= byId(id).startSec && t < byId(id).endSec;
