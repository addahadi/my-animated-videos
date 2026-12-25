# Runtime.tech presenter

Run `npm run studio` in the project. Under Runtime-tech, open CharacterStudio and use the Props panel. CharacterLibrary shows all nine samples on frame zero. Scrub from frame one to see each combination move.

## Use inside a scene

From src/videos/<slug>/Video.tsx, import the presenter and place it in a Sequence for local frame timing.

```tsx
import {Sequence} from 'remotion';
import {Presenter} from '../../components/character/Presenter';

export const Reaction = () => (
  <Sequence from={45} durationInFrames={75}>
    <Presenter
      width={880}
      style={{position:'absolute',bottom:0,left:100}}
      pose="present" expression="happy"
      cues={[
        {from:0,to:4,mouth:'M'},
        {from:4,to:10,mouth:'A'},
        {from:10,to:16,mouth:'O'},
        {from:16,to:22,mouth:'closed'},
      ]}
    />
  </Sequence>
);
```

All nine expressions work with all eight poses. Change pose or expression on a cut. Poses switch instantly. For a still set motion={0} and blink={false}. Flip mirrors the entire drawing. Look ranges from -1 to 1 before mirroring. Tilt is in degrees, with -10 to 10 recommended. Width includes gesture space on both sides. Anchor the bottom edge at the frame boundary.

Expressions include confident, neutral, happy, surprised, skeptical, worried, angry, laughing and thinking.
Poses include point, rest, wave, present, shrug, celebrate, think and thumbsUp.

Mouth priority starts with an explicit mouth prop, then the first matching cue (local start inclusive, end exclusive), then the talking loop if enabled, then the expression default. Shapes are closed, smile, A, O, E, M and F. The talking loop is a silent placeholder. Time cues to recorded speech for synchronization.

The original public/character/pointing.png supplies the hair, face outline and pointing hand. Keep that file at its original size. The other features and gestures use SVG. Only the controls composition uses Zod 4. For the isolated preview, copy the PNG to build/presenter/character/ and run this from the project root.

```
npx remotion render src/components/character/preview.tsx CharacterLibrary out/character/preview.mp4 --public-dir=build/presenter --frames=1-404 --scale=0.666667
```

