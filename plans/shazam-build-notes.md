# Shazam · Runtime.tech

The main Instagram and Facebook composition is `Shazam` in [Root.tsx](../src/Root.tsx). It uses [the planned edit](shazam-timeline.json), 2,222 frames at 30 fps. See the [storyboard](shazam-plan.md) for the in and out points of all 12 original recordings. The separate TikTok cut still needs its own recording and plan.

## Rebuild

- Run `python videos/shazam/prepare.py` from the project root with NumPy, Pillow and imageio-ffmpeg installed. This validates the edit, rebuilds the ignored WAV files from the OGG sources and regenerates the chart and signal data. It checks an existing voice guide against the original clips.
- Run `npm run studio` and choose Shazam. The captions prop defaults to true. Disable it if finishing captions elsewhere.
- Use `npx remotion render src/index.tsx Shazam out/shazam.mp4 --codec=h264 --crf=18 --jpeg-quality=86 --pixel-format=yuv420p`. On a machine with little space, first copy public/shazam into out/shazam-static/shazam and add `--public-dir=out/shazam-static`. The project font loader needs network access.
- Full export in [out/shazam.mp4](../out/shazam.mp4), [half-size review](../out/shazam-preview.mp4) and [cover](../out/shazam-cover.png).

## Editorial decisions

- The challenge uses a local instrumental arrangement of Happy Birthday. The full [12-second recording](../public/shazam/birthday.wav) was synthesized here. No commercial recording was sampled. The same 00:03–00:06 phrase plays three times. Only the music windows and three quiet cues are added to the voice guide. No music bed competes with the demonstration.
- The chart is computed from those three seconds. The measured peaks near 445 and 586 Hz are FFT bins. The explanatory codes, index times and candidate songs are illustrative. The simulated title card is labeled محاكاة. No live recognition test was performed.
- The paper flip uses the shared short whoosh, the code click uses tick, and the match uses lock. The last six frames restore the contest for the loop. The explanatory scenes use a local component map and shared Report components. The pair animation shows one worked pair, then reveals more codes together.
- Caption phrases use the storyboard and listening cues. Timing within a phrase is estimated from word length. Review the fast index line around 40–48 seconds and the two-song reveal around 58–65 seconds on a phone. The recorded closing question is preserved.
- The original recordings, script, style guide and planning files are unchanged.

## Final audio and export checks

After rendering run `python videos/shazam/finish.py`. This replaces the render soundtrack with an AAC mix of the 48 kHz voice guide and cues at 0.63 gain, preserving the encoded picture. The original renderer audio failed the sample alignment check. The rebuilt audio correlates above 0.999 with the intended mix in all six sections in both exports. The script also creates the smaller review and cover.

Verified 2,222 frames, 30 fps, H.264 and AAC. Video measures 74.066667 seconds and audio 74.066 seconds. TypeScript passed. Checked 28 stills including opening, closing, scene midpoints, the time axis and the comparison.
