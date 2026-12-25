# Runtime.tech · Game lag

Remotion 4.0.530 · game-lag · World · Main Reel only. Studio from the project root with `npx remotion studio`. Select game-lag. Source in src/videos/game-lag and public/game-lag. Preview out/game-lag-preview.mp4 and final out/game-lag.mp4. The early preview has less vertical caption padding. The TikTok cut awaits a recording and plan.

## Timing and export

The fixed guide is plans/game-lag-guide.flac. Studio uses a PCM copy. Source files and the planning documents are untouched. The build timeline follows the guide, with eight exclusive ends moved to frames 481, 757, 888, 1211, 1283, 1649, 1847 and 2329 for scenes 4, 6, 7, 9, 10, 12, 14 and 17 respectively. Each next scene starts on that same frame. No additional narration edits. The separate SRT and 118 caption pages use phrase cues from listening and approximate word highlights by length. CaptionTrack adapts the World TopCaption locally. Custom SVG panels and HUD use the existing grid, fonts and LevelMeter.

Standard preview encoding put the voice 42.6 ms late. Both delivered files pair the video stream with a direct AAC encode from the guide. Run `node src/videos/game-lag/render.cjs --replace` for the same workflow. Use --preview for the smaller version. The script needs Python imageio_ffmpeg or FFMPEG_BINARY. Type checking passed. Reviewed 30 stills and caption sheets. Decoded all 2,758 frames in each MP4. Final H.264 1080 × 1920 at 30 fps, 91.933 s. At 8 kHz waveform comparison every scene peaks at zero offset versus the guide. This checks audio placement, not phoneme-level highlight alignment.

## Editorial review

Gameplay muted. No music or effects requested. The footage is cropped to emphasize the crate and hide the webcam. The enlarged 22 HP inset comes from the same replay. The illustrative diagram uses the same red crate and a yellow shoulder. It cannot establish the actual opponent view or cause. Check the word highlights around the English terms on a phone. No re-record needed. Confirm reuse rights with the footage owner before publishing the [CS2 ClipZone excerpt](https://www.youtube.com/watch?v=F1jICGpRsaY&t=14s).

## V2 · Hardware revision

The creator prefers conventional network equipment for this CS2 episode. Use the rack server and dual-antenna router throughout. LEDs show activity, checking and confirmation. No faces, whistle or character movements. The packet path clears the antennas. Preserve the first export for comparison.

The revised exports are out/game-lag-v2.mp4 and out/game-lag-v2-preview.mp4. In Studio use game-lag. The narration stream was copied from V1 and the encoded audio hashes match. Both videos passed a full decode at 2,758 frames and the guide comparison found zero offset in all 20 scenes. Caption timing is unchanged, with estimated word highlights. The existing source permission note still applies.
