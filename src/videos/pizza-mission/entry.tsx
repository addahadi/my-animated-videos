import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { PizzaTest } from './Video';
import { FPS, FRAMES, H, W } from './shared';
/** Small entry for this video only: bundles faster than src/index.tsx. */
registerRoot(() => <Composition id="PizzaTest" component={PizzaTest} durationInFrames={FRAMES} fps={FPS} width={W} height={H} />);
