import data from './timeline.json';
export const SCENES = data.scenes;
export const TOTAL_FRAMES = data.durationFrames;
const byId = new Map(SCENES.map((s) => [s.id, s]));
export const scene = (id: number) => {
  const s = byId.get(id);
  if (!s) throw new Error(`scene ${id} missing`);
  return s;
};
/** absolute time (s) of a named event */
export const E = (id: number, name: string): number => {
  const v = (scene(id).events as Record<string, number | undefined>)[name];
  if (v === undefined) throw new Error(`event ${id}.${name} missing`);
  return v;
};
