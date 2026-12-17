# Build notes: gta6-npcs (main cut)

Composition `Gta6Npcs` (1080 × 1920, 30 fps, 3603 frames = 120.10 s). Source: `src/videos/gta6-npcs/`. Preview `out/gta6-npcs-preview.mp4`, final `out/gta6-npcs.mp4`.

## Audio

- **Noise removal (creator's request, 2026-12-07).** `videos/gta-npcs/denoise.py` cleans each recording into `videos/gta-npcs/clean/audioN.wav`. The originals are untouched.
  - Method: numpy STFT spectral gating with a per-clip noise profile (the quietest 20% of frames), turned down by up to 20 dB, with the mask smoothed in time and frequency, plus a high-pass below 50–80 Hz.
  - Measured result: the background between phrases dropped from about −36…−44 dB to −53…−66 dB (≈ 20 dB quieter). The voice level changed by only 1–3 dB, mostly the removed low rumble.
  - Clip 7 was the noisiest (50/100 Hz hum). It went from −35 to −56 dB.
- `make_master.py` now reads the cleaned clips and evens out the voice level per clip (the loud 20% of each clip is set to −14 dBFS, peak ceiling −1 dBFS). No words were cut or reordered.
- Music: `videos/gta-npcs/make_audio.py` synthesizes an original bed (C major, 104 BPM) locally into `public/gta6-npcs/music.wav`, about 20 dB under the voice. It goes silent during the lag stutter (scene 4) and the hold before the culling payoff.
- SFX: all cues use files that already exist in `public/sfx/`. None are missing.

## Captions

`videos/gta-npcs/make_captions.py` writes the recorded wording (see the plan's "Audio" section). **Word timing is approximate**: words are spread over the voiced parts of each scene, with punctuation anchored to real pauses. A CapCut copy is in `public/gta6-npcs/captions.srt`. Turn captions off with `--props='{"captions":false}'`.

## New shared components

- `src/components/world/GameAi.tsx`: `NpcToken`, `BudgetBar`, `LodRings`, `PoolBin` and 11 glyphs.
- `src/components/Scores.tsx`: `ScoreBars`, `FilmStrip`.

All are listed in `COMPONENTS.md`.

## Deviations from the plan

- Scene 6 shows "build ahead / tear down behind" by veiling everything outside the ring (the unbuilt city) plus two pills. It does not animate individual blocks; this is the plan's MVP option.
- Scene 7: the "+ms" cost ticks float up toward the HUD bar. The followed NPC (#07) is drawn on screen above the map, not on the map itself.
- Scene 11: far blocks are simplified with two veil bands (detailed / simple / "box"), not by morphing each block. This is the plan's MVP option.
- Scene 12: the «30» tag is shown as «👤 × 30».
- Scene 6's `Stamp` «تتبنى قدامك» was replaced by the green and red pills («تتبنى قدامك» / «وتتهدم موراك»), so the same words don't appear twice.
- End card: no next-video teaser (still undecided).

## Needs a human eye

- Check the term timings by ear (culling ≈ 40.0 s, object pooling ≈ 54.8 s, LOD ≈ 75.3 s, utility AI ≈ 105.5 s).
- Check the in points of clips 1 and 7 (a possible soft «الـ» / «و»).
- Listen to the denoised voice on headphones. If it sounds "underwater" anywhere, lower `REDUCE_DB` in `denoise.py` (e.g. 14) and rerun `denoise.py`, `make_master.py`, `make_captions.py` and `make_audio.py`.
