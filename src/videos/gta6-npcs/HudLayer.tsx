import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BarsGlyph, BudgetBar, LodGlyph, RecycleGlyph, RingGlyph } from '../../components/world/GameAi';
import { SlotTray } from '../../components/world/Hud';
import { mix, pop, ramp } from '../../lib/time';
import { SPRING } from '../../theme';
import { E, R } from './tl';

export const BUDGET = { limit: 33, max: 110 };

/** NPC brain time per frame (ms), piecewise over the whole video from timeline events */
export const budgetAt = (t: number) => {
  let v = 0;
  v = mix(v, 100, ramp(t, E(4, 'budgetRise'), E(4, 'ms100')));
  v = mix(v, 45, ramp(t, E(5, 'budgetDrop'), E(5, 'budgetDrop') + 0.7));
  // creating / deleting every second costs: small bumps
  const churn = ramp(t, E(7, 'costTicks'), E(7, 'costTicks') + 0.4) * (1 - ramp(t, E(8, 'budgetDrop'), E(8, 'budgetDrop') + 0.5));
  v += 8 * churn + (churn > 0.5 ? 2 * Math.sin(t * 18) : 0);
  v = mix(v, 38, ramp(t, E(8, 'budgetDrop'), E(8, 'budgetDrop') + 0.6));
  v = mix(v, 20, ramp(t, E(12, 'slot3'), E(12, 'slot3') + 0.8));
  return v;
};

/**
 * Persistent HUD: frame budget bar (y 500) + the four tricks tray (y 600). Born in scene 3, hidden for the save frame.
 */
export const HudLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const born = E(3, 'hudBudgetIn');
  const [saveAt] = R(16);
  if (t < born - 0.1 || t >= saveAt + 0.3) return null;
  const out = ramp(t, saveAt - 0.1, saveAt + 0.25);
  const p = pop(t, born, fps, SPRING.pop);
  const flash = t >= E(4, 'limitLine') && t < E(4, 'limitLine') + 1.2 ? t - E(4, 'limitLine') : 0;
  const slots = ['slot1', 'slot2', 'slot3', 'slot4'] as const;
  const sceneOf = { slot1: 5, slot2: 8, slot3: 12, slot4: 13 } as const;
  const fills = slots.map((s) => pop(t, E(sceneOf[s], s), fps, SPRING.pop));
  const ic = 46;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - out }}>
      <BudgetBar value={budgetAt(t)} limit={BUDGET.limit} max={BUDGET.max} label="NPC / FRAME" p={p} flash={flash} />
      <SlotTray
        icons={[<RingGlyph key="c" size={ic} />, <RecycleGlyph key="p" size={ic} />, <LodGlyph key="l" size={ic} />, <BarsGlyph key="u" size={ic} />]}
        fills={fills}
        p={pop(t, born + 0.25, fps, SPRING.pop)}
        labels={['culling', 'pooling', 'LOD', 'utility AI'].map((l, i) => (fills[i] > 0.3 ? l : ''))}
      />
    </div>
  );
};
