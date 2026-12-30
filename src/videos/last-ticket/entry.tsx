import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { LastTicket, TOTAL_FRAMES } from './Video';
/** Small entry for this video only: bundles faster than src/index.tsx. */
registerRoot(() => <Composition id="LastTicket" component={LastTicket} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ captions: true }} />);
