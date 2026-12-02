# Build notes: gta6-police-memory

- Composition: `Gta6PoliceMemory` (`src/videos/gta6-police-memory/`), 1080x1920, 30 fps, 3239 frames (107.97 s).
- Final: `out/gta6-police-memory.mp4` (H.264 + AAC). Preview: `out/gta6-police-memory-preview.mp4` (half scale).
- Review stills: `out/stills/gta6-police-memory/` (contact sheets `a-0.jpg` … `h-0.jpg`).
- Studio: `npx remotion studio`, then pick `Gta6PoliceMemory`.

## Pipeline (all scripts in `videos/GTA_Police/`, run from the workspace root)

1. `make_master.py`: joins `inputs/audio1-9.ogg` into `narration-master.wav` (silence trimmed only, holds as in the plan).
2. `build_timeline.py`: writes `plans/gta6-police-memory-timeline.json`.
3. `make_captions.py`: copies the voice to `public/gta6-police-memory/voice.wav`, writes `captions.json`, `captions.srt` and the timeline copy in `src/videos/gta6-police-memory/`.
4. `make_audio.py`: synthesizes the music bed (`public/gta6-police-memory/music.wav`, about 20 dB under the voice) and the new shared SFX `public/sfx/siren-soft.wav`.
5. `stills.mjs <--sec …>` and `sheet.py`: review stills and contact sheets.

## Approximate / to check by ear

- **Caption word timing is approximate**: words are spread over the voiced parts of each scene, anchored to real pauses (no ASR on the final text).
- **Caption wording is my best reading of the recording**, not the script, where they differ: «بصح كيفاش؟» (line 1), «بصح كيفاش يقرر» (line 4), no «عينين، قواعد، وذاكرة» in line 9, «ابعث الفيديو» (line 10). Edit `CAPTION` in `make_captions.py` and re-run it if any word is wrong.
- Event times inside each clip come from pauses and a draft ASR; a visual can be 0.2 to 0.3 s off its word. Fix by editing the event in `build_timeline.py`, then re-run steps 2 and 3.

## Deviations from the plan

- Scene 5: the police turns toward the sound (north), not onto the car, so the cone never covers the car while the voice says «ما شافكش».
- Scene 8: the mini map vignettes under each state were not built; each state card has an icon instead.
- Scene 7: «1 / 3» became «حالة وحدة برك», because RTL reversed the numbers.
- Scene 14: the camera follows the car instead of holding, so the car stays in the content zone.
- The registry for this video is local (`REGISTRY` in `Video.tsx`): its scenes read named events, not the `SceneProps` shape of `src/lib/registry.ts`. Timeline scenes that show one continuous picture share a component (1-2, 4-5, 7-8, 9-10, 12+15).
- Line 12 (not recorded) is not on screen. The end card has no voice.

## Shared code changed

- `src/components/world/TopCaption.tsx`: the font-size estimate now assumes wider Arabic glyphs (0.66 instead of 0.56 per char), because long pages were overflowing the pill. This also slightly shrinks long pages in `WorldStyleDemo`.
- `src/lib/sfx.tsx`: added `siren-soft`.
- New components (listed in `src/components/COMPONENTS.md`): `VisionCone`, `HearingRing`, `StateBadge`, `GhostCar` (world/Sensors.tsx), `EraChip` (world/Hud.tsx), `CarGlyph`, `SoundGlyph` (world/Glyphs.tsx), `EvidenceBoard`, `PollCard` (world/Boards.tsx), `StateMachine` (StateMachine.tsx).

## Assets

- Logos: `public/gta6-police-memory/images/gta-series-logo.png` and `gta6-logo.png` (Wikimedia Commons, public domain), used on panels only. GTA 5 stays a text chip: no free logo.
- Missing SFX: none. Music: original, synthesized locally.

## Worth a human look

- Scene 6 (radar): the four cones are readable, but the car is small at 0.62 zoom.
- Scene 9 (49-51 s): the two police cars overlap near the ghost; their SEARCH badges stack.
- Scene 15: the strike lines are placed by geometry. Check that they sit centred on the shirt and car slots.
- A first final render failed once on a transient asset read (Remotion `readFile`); the retry was clean.

## Not done

- TikTok cut: waiting for its own recording and plan.
