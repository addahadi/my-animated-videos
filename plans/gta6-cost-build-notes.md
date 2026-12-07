# Build notes: gta6-cost

- Composition: `Gta6Cost` (`src/videos/gta6-cost/`), 1080x1920, 30 fps, 3486 frames (116.2 s; narration 116.19 s).
- Final: `out/gta6-cost.mp4` (H.264 + AAC). Preview: `out/gta6-cost-preview.mp4` (half scale, 3486 frames, audio present).
- Review stills: `out/stills/gta6-cost/` (contact sheets `a-0.jpg` … `e-0.jpg`).
- Studio: `npx remotion studio`, then pick `Gta6Cost`. Captions off: `--props='{"captions":false}'`.
- Style: Report (`plans/style.md`); scenes 6-7 on the dark blueprint canvas.

## Pipeline (scripts in `videos/gta-cost/`, run from the workspace root)

1. `make_master.py` + `build_timeline.py` (from planning): narration master and `plans/gta6-cost-timeline.json`.
2. `make_captions.py`: copies the voice to `public/gta6-cost/voice.wav`, writes `captions.json`, `captions.srt` and the timeline copy in `src/videos/gta6-cost/`.
3. `make_audio.py`: synthesizes the original music bed `public/gta6-cost/music.wav` (about 20 dB under the voice, silent on the 0.35 s reveal hold, impacts on $1.15B, the «بصح» stamp and 11 million).
4. `stills.mjs <frames | --sec …>` and `sheet.py <name> <frames…>`: review stills and contact sheets.

The original recordings in `videos/gta-cost/inputs/` and the master WAV were not modified.

## Approximate / to check by ear

- **Caption word timing is approximate**: words are spread over the voiced parts of each scene in proportion to word length, anchored to real pauses (no ASR on the final text). Caption wording = the recorded wording from the plan.
- Event times come from silence detection and a draft ASR (plan "Risks"). Check by ear in Studio, especially the term ticks in scene 7 (28-30 s) and the reel locks in scene 12 (62-65 s). Fix an event in `build_timeline.py`, then re-run it and `make_captions.py`.

## Deviations from the plan

- Scene 14: POLICE is on the right and MISSION on the left (RTL reading order: «تصلح هنا» first, then «يتكسر لهيه»). The plan had them the other way round.
- Scene 5: the staff grid is 468 dots (26 x 18) instead of 470, so there is no stray partial row. Still 1 dot = 10 people.
- Scenes 10, 11, 15: "the invoice row ticks in" is shown as a green «✓ row» chip at the end of each chapter, not a second invoice on screen. The full invoice returns in scene 23.
- Scene 18: the stamp on «+ ناس» says «غلط»; the vote split (80% / 20%) is illustrative, not data.
- Scene 22: the calendar card reads «طفل في شهر» with a red X; the 👀 sticker in scene 16 is a drawn glyph (no emoji font).
- Scene 21: the hairball is a seeded texture (420 nodes), labelled with the real count; the formula chip says n = 4,711 (the voice says «أكثر من 11 مليون», true for 4,700 and 4,711).
- Scene 24: follow button text «تابع باش ما يفوتكش الجاي» (same as previous videos; style.md section 12 still open), teaser «الجاي: NPCs تاع GTA 6».
- Line 9 (share line) was not recorded: scene 16 is a 2.45 s visual-only share card with whoosh + pop and the music bed under it.

## Shared code changed (all backward compatible)

- `DrawPath` (Diagram.tsx): the dashed mask now uses `userSpaceOnUse`; perfectly horizontal or vertical dashed lines used to vanish (zero-height bounding box).
- `CaptionPill`: `wordSpacing: 0.12em` (Tajawal's space is too narrow after «ر/و/ا»; word-spacing does not break letter joining).
- `ImageCard`: new optional `crop` prop. `ChoiceButton`: blue / yellow tones and an `icon` prop.
- New components in `src/components/Cost.tsx` and glyphs in `Icons.tsx`, listed in `COMPONENTS.md`.

## Missing assets

- None. All SFX used exist in `public/sfx/`; the three images from the plan are in `public/gta6-cost/images/`.

## Worth a human look

- Scene 7 term ticks against «3000 ضرب 4000 ضرب 96» (ASR timing).
- Scene 12 reel locks against «طوموبيل، في الليل، تحت الشتا، في شارع معين، وسط mission».
- Scene 11 motion-capture figures: simple front-view march, could be polished.

## Script suggestion (not applied)

- Record line 9 («ابعث الفيديو لصاحبك اللي يقول البرمجة ساهلة», ~3 s) as `inputs/audio9.ogg` and set `SHARE_CLIP` in `make_master.py`; the share card then becomes voiced. Everything after it moves by about +0.5 s; re-run the four scripts and re-render.
