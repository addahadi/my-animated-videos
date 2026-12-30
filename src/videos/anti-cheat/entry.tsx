import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { AntiCheat, TOTAL_FRAMES } from './Video';
/** Small entry for this video only: bundles faster than src/index.tsx. */
registerRoot(() => <Composition id="AntiCheat" component={AntiCheat} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ captions: true }} />);
