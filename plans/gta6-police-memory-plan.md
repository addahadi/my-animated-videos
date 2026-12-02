# Plan: كيفاش يخمم البوليس في GTA (وعلاش GTA 6 ما ينساش)

- Promise: Police in GTA isn't really "smart". It has eyes, a few rules and a memory, and GTA 6 changed mainly the memory.
- Audience: general (gamers) with a technical core | Length: 107.98 s (104.98 s of speech + 3.0 s end card), measured from the joined audio
- Visual spine: **one paper city and one persistent HUD.** The viewer is the yellow car token. Police are red tokens that carry a small state badge (PATROL / CHASE / SEARCH) and a blue vision cone. The HUD is a wanted-level meter with a **memory tray** under it. In GTA 5 the tray has one slot (the last known position) and it empties with the meter. In GTA 6 it has four slots that **stay full when the meter empties**. That single difference is the whole video, shown as a state change.
- Hardest idea: the state machine (a "brain" that is only 3 states and 3 arrows) -> a 3-node panel that lights one state at a time, each arrow drawn on its trigger word. Then the PATROL/CHASE/SEARCH badge stays on every police token for the rest of the video, so the diagram lives on the map.
- Style: **World** (`plans/style-world.md`). Game AI and "a system that watches and reacts" is the guide's own example for World. Mixed-in Report scenes: the save frame (scene 17, Report card on the grid canvas) and the shared `EndCard`.

## Audio

- Script: `scripts/gta6-police-memory.md` (main cut, hook #7).
- Recordings: `videos/GTA_Police/inputs/audio1.ogg` … `audio9.ogg` (clip 6 is named `audio6ogg.ogg`). Originals untouched.
- Master: `videos/GTA_Police/narration-master.wav` (48 kHz mono, 107.98 s), built by `videos/GTA_Police/make_master.py`. In/out points are in `narration-master.json` and in `narrationEdit` in the timeline.
- Clip → script line: clip 1 = lines 1-2, clips 2-7 = lines 3-8, clip 8 = lines 9-10, clip 9 = line 11. Every recorded line is used once, in order.
- Edits: only the silence before and after each clip was trimmed (0.9 to 2.3 s per clip, 12.6 s in total). No words were cut or reordered, and pauses inside the clips are kept.
- Holds (silence added between clips): 0.45 s before the GTA 6 twist (scene 11), 0.35 s before the recap, 0.30 s before the question, 0.25 s everywhere else. There is a 3.0 s tail for the comment buttons and the end card.
- **Differences between the recording and the script** (from silence detection and a draft ASR, so check them by ear):
  1. **Line 12 ("الهروب ساهل. الصعيب... باش ينساوك.") was not recorded.** The video ends on the question, then the end card.
  2. Line 9 seems to skip "عينين، قواعد، وذاكرة". The draft ASR goes straight from "ماشي ذكي ياسر" to "والفرق". The recap card shows the three parts anyway, so the visual is unchanged.
  3. Line 6 seems to end at "يتسجلو حتى هوما", without "والملف يكبر". The board still grows visually at 71.4 s.
  4. Line 1 may be "… وجهك. بصح كيفاش؟" and line 4 may open with "بصح" instead of "ودروك". Line 10 says "ابعث الفيديو" instead of "ابعثها". Captions must match the voice, so confirm the exact words.

## Cover frame

A top-down crop of the paper city: the yellow car in the centre, two red police tokens with blue cones. The HUD sits above them with an empty meter but **four full red memory slots** (camera, face, shirt, car). Cover text in the caption pill: «كيفاش يخمم البوليس؟», with «البوليس» in the yellow chip. Readable in grid view because of the four red circles over a light map.

## Storyboard

Master seconds. Each visual leads its word by 0.2 to 0.4 s (the event times in the timeline already include that lead). The caption is always the top karaoke `TopCaption`. "HUD" means `LevelMeter` (hudY 500) + `SlotTray` (slotsY 600) + a small era chip (`GTA 5` / `GTA 6`, ink Mono pill) to the left of the meter.

| # | In-Out (s) | Voiceover (Darija) | Representation (what and why) | Motion and build steps | On-screen text | SFX / music | Tool | Role |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.00-3.72 | البوليس في GTA 6 يتفكر وجهك. (بصح) كيفاش؟ | Map already moving: the yellow car speeds through the city, a red police token chases it. HUD: era `GTA 6`, meter at 4, tray of 4 slots. It shows the result first: the police already "has" you. | 0.0 camera pans, hook sticker «البوليس يتفكرك 👀» large at y≈820. 1.45 face slot pops red (hit at 1.75 on «وجهك»). 2.46 the other 3 slots flash «؟» (open loop). | البوليس يتفكرك 👀 | soft siren loop, pop, hit | Remotion | hook |
| 2 | 3.72-7.65 | في GTA 5، تهرب شوية، يغيبو النجوم، وينساوك كأنك ما درت والو. | Same map, the old rule: escape and everything resets. | 3.72 era chip flips to `GTA 5`. 4.40 the car slips out of the cone and the police slows. 5.05 meter drains 4→0. 5.75 the face slot is wiped (dashed ring returns). 6.70 stamp «ما درت والو». | GTA 5 ينساك | whoosh, tick-roll, strike | Remotion | open loop |
| 3 | 7.65-12.46 | باش نفهمو واش تبدل، خلينا نشوفو كيفاش يخمم البوليس في اللعبة، بشكل مبسط. | Grid-canvas title panel. The real Grand Theft Auto wordmark (image) sits above a big title. Three dashed chapter slots (عينين · قواعد · ذاكرة) form the table of contents that the next chapters fill in. | 7.75 chips `GTA 5` → `؟` → `GTA 6`. 8.75 the logo and title «كيفاش يخمم البوليس؟» rise in. 9.80 three empty chapter slots pop right to left. 10.95 sticker «بشكل مبسط». | كيفاش يخمم البوليس؟ | whoosh-short, pop, pop-soft | Remotion | explain |
| 4 | 12.46-18.50 | أول حاجة: واش يشوف الشرطي؟ قدامو كاين مثلث… اسمو vision cone. | Map, close on one police token (badge PATROL). Its sight is a **blue translucent triangle** (blue = the system's reach). | 12.70 chapter pill «1 · عينين». 13.70 camera zooms on the police token. 15.30 the cone draws out from its nose (on «مثلث»). 16.00 the cone pulses. 17.30 `TermLabel` «vision cone · المجال اللي يشوف». | 1. واش يشوف: vision cone | pop, draw, ding | Remotion | explain |
| 5 | 18.50-22.55 | وزيد يسمع: إذا تيريت قريب منو، يجي حتى لو ما شافكش. | The same token gets a dashed **hearing circle**. The car is behind it, outside the cone but inside the circle. | 18.45 dashed circle grows (ear icon tag). 19.85 a yellow ping at the car (the shot). 20.80 the police token turns toward the car and the badge goes from PATROL to `؟`. 21.60 tag «ما شافكش، سمعك». | ويسمع 👂 | hum, hit, whoosh-short | Remotion | explain |
| 6 | 22.55-27.05 | وفي GTA 5 هاد المثلثات تبانلك في الـ radar. ما دخلتش للمثلث؟ ما شافكش. | Zoom out: 4 police tokens with cones, the way a player sees them on the GTA 5 radar (drawn in our style, not a copy of the game's radar). The car weaves between the cones. | 22.55 zoom out, era `GTA 5`. 23.30 tag `RADAR`. 24.70 the car passes right at the edge of a cone. 26.15 green tick sticker «ما شافكش ✓». | ما دخلتش للمثلث؟ ما شافكش | zoom, steps, ding | Remotion | explain |
| 7 | 27.05-34.45 | (ودروك) كيفاش يقرر واش يدير؟ … state machine. بشكل مبسط، الشرطي ديما يكون في حالة وحدة من ثلاثة. | Panel: the police token in an `IconDisc`, then a `StateMachine` diagram: 3 rounded cards in a triangle. | 27.15 chapter pill «2 · قواعد». 27.85 police disc pops. 29.85 `TermLabel` «state machine». 31.00 sticker «بشكل مبسط». 32.20 three dim cards appear (PATROL, CHASE, SEARCH). 33.40 a «1 / 3» marker: only one card can be lit. | 2. القواعد: state machine | pop, ding, pop-soft | Remotion | explain |
| 8 | 34.45-43.52 | ما كاين والو؟ يدور في الحومة: patrol. شافك؟ يتبعك: chase. ضيعك؟ يقلب عليك: search. وكل ما تصرا حاجة، يبدل الحالة. هذا هو العقل نتاعو كامل. | Same diagram, built progressively. Each state lights with its colour and a mini map vignette under it. Arrows are labelled with their triggers (شافك / ضيعك / مدة). | 34.45 PATROL lit (neutral). 36.25 arrow «شافك» draws. 37.20 CHASE lit red. 38.30 arrow «ضيعك». 38.80 SEARCH lit blue (magnifier). 39.55 fast cycle through all three. 40.70 arrow «مدة» back to PATROL. 41.75 diagram shrinks into a brain outline. 42.40 stamp «هذا هو كامل». | patrol · chase · search | tick, draw, hit, draw, scan, draw, stamp | Remotion | aha (hardest idea) |
| 9 | 43.52-51.40 | والذاكرة؟ في GTA 5، تقريبا حاجة وحدة برك: آخر بلاصة شافك فيها، last known position. البوليس يقلب حولها، والنجوم يرمشو. | Back on the map, era `GTA 5`. The tray shows **one** slot. A dashed yellow "ghost" of the car marks where it was last seen. | 43.55 chapter pill «3 · ذاكرة». 45.30 the tray shrinks to 1 slot. 46.15 ghost + pin. 46.60 pin fills the slot. 47.85 `TermLabel` «last known position». 48.80 `ZoneOverlay` around the pin and police badges go SEARCH. 50.30 meter pips blink. | 3. الذاكرة: آخر بلاصة | pop, pop, ding, scan | Remotion | explain |
| 10 | 51.40-56.65 | وإذا بعدت وما شافكش حتى واحد مدة، يرجع لـ patrol، وكلش يتمسح. | Same map: the car drives far away, time passes, and the memory is erased. | 51.35 the car leaves the zone. 52.30 clock tag (time running). 54.10 badges go PATROL. 54.60 meter empty. 55.25 an eraser sweep over the slot and the ghost. **0.45 s hold** before the twist. | وكلش يتمسح | whoosh, tick, strike | Remotion | explain |
| 11 | 56.65-58.70 | وهنا GTA 6 بدلت القاعدة. | Hard cut to a panel: the real GTA VI logo (image), big. | 56.70 logo pops in. 58.15 stamp «بدلت القاعدة». | GTA 6 بدلت القاعدة | hit, stamp | Remotion | re-hook |
| 12 | 58.70-64.97 | تحت النجوم ولاو يبانو icons صغار حمر: كاميرا، وجه، حوايج، طوموبيل. كل واحد فيهم، حاجة البوليس يعرفها عليك. | Zoom on the HUD over a veiled map, era `GTA 6`. The tray now has 4 slots, filled **one per spoken word**. This answers the hook's «؟» slots. | 58.70 zoom on the HUD. 59.95 4 dashed slots. 60.50 camera, 61.05 face, 61.40 shirt, 61.75 car (each red, pop). 62.25 labels under the slots. 63.35 a dashed blue line from a police token to the tray. | كاميرا · وجه · حوايج · طوموبيل | zoom, pop ×4, ding | Remotion | explain |
| 13 | 64.97-72.35 | بشكل مبسط، اللعبة ولات تحل عليك ملف. صورتك كاميرا؟ تتسجل. شافك شرطي بهاد الحوايج؟ يتسجلو حتى هوما. | Panel: `EvidenceBoard` (new): a folder card «ملف» with your silhouette, and item cards pinned with red string. | 64.97 sticker «بشكل مبسط». 65.80 folder opens. 67.00 title «ملف». 67.70 camera card pinned, shutter at 68.60. 69.45 shirt card pinned. 70.40 red string draws. 71.40 the board grows (scale 1.0→1.05 plus a counter), standing in for the unrecorded «والملف يكبر». | ملف عليك 📁 | pop-soft, pop, shutter, pop, draw, pop | Remotion | explain |
| 14 | 72.35-81.27 | والملف هذا ما يتمسحش كي تغيب النجوم. حتى بعد ما تهرب، شرطي يشوف نفس الطوموبيل ولا نفس الحوايج، يقارن مع الملف... ويعرفك، والمطاردة تعاود. | Map, era `GTA 6`, shown as the opposite of scene 10: **the meter empties but the 4 slots stay red** (lock icon on the tray). | 72.40 meter drains. 73.40 slots stay and a lock pops: «ما يتمسحش». 74.25 the car drives calmly. 75.30 a PATROL token's cone touches it. 77.40 scan lines between the car and the car slot. 78.75 stamp «MATCH · يعرفك». 79.30 badge CHASE, meter refills, sirens. | نفس الطوموبيل = يعرفك | tick-roll, lock, steps, scan, stamp, siren | Remotion | aha |
| 15 | 81.27-84.65 | لهذا بدل حوايجك، وبدل الطوموبيل ولا لونها. | Close-up of the HUD tray: the advice is shown as **breaking the match**. | 81.30 shirt slot struck out. 82.45 car slot struck out. 83.40 a colour swatch flips on the car slot. 84.00 the police scan returns «؟» (no match). | بدل حوايجك والطوموبيل | strike, strike, ding | Remotion | explain |
| 16 | 84.65-92.40 | وزيد الشهود: حتى NPC عادي في الشارع، يشوفك تدير مشكل، يقدر يعيط للبوليس. هكذا البوليس يعرف عليك من غير ما يشوفك. | Map: a neutral `DotToken` (user icon) on a pavement, far from every cone. | 84.95 tag «الشهود». 85.90 NPC highlighted with «NPC». 87.10 trouble ping at the car. 88.50 the NPC gets a call icon and a dashed blue line runs to a police token. 89.95 a pin appears on the car although no cone touches it. 91.10 stamp «من غير ما يشوفك». | الشاهد يعيط 📞 | pop, pop, hit, draw, pop, stamp | Remotion | explain |
| 17 | 92.40-98.56 | إذن البوليس في GTA ماشي ذكي ياسر. والفرق بين GTA 5 وGTA 6 ماشي في الذكاء... في الذاكرة. | **Save frame** (Report `Card`/`MiniUI` on the grid canvas, HUD hidden): a cheat sheet in two columns, GTA 5 and GTA 6. Rows: عينين (vision cone), قواعد (patrol · chase · search), ذاكرة (آخر بلاصة / ملف). | 92.40 card in. 92.80 rows build. 94.20 sticker «ماشي ذكي». 94.85 the GTA 5 / GTA 6 column heads. 96.80 the first two rows get «=» (same in both games). 97.55 the memory row is highlighted yellow and its GTA 6 cell reads «ملف ما يتمسحش». Fully readable for 4+ s. | الفرق: الذاكرة | whoosh-short, pop ×3, strike, ding | Remotion | save frame |
| 18 | 98.56-101.56 | ابعث الفيديو لصاحبك اللي ديما يجيب 5 نجوم. | **Share beat**: the line as large text with a send icon, above a meter of 5 full pips («مول النجوم»). | 98.55 text in. 99.30 send icon pops. 100.55 5 pips fill. Held 3.0 s. | لصاحبك مول النجوم ⭐ | whoosh-short, pop | Remotion | share |
| 19 | 101.56-105.60 | وانت، 6 نجوم وراك: تهرب ولا تبدل حوايجك؟ | Comment prompt: a full red 6-pip meter, then two `ChoiceButton`s. | 101.55 question. 102.40 6 pips fill red. 103.30 button «نهرب». 103.75 button «نبدل حوايجي». Held to 105.6 (tail). | تهرب ولا تبدل حوايجك؟ | pop, tick-roll, pop, pop | Remotion | comment prompt |
| 20 | 105.60-107.98 | (silence) | Shared `EndCard` (defaults from style.md section 12). | 105.60 end card. | Runtime.tech | whoosh | Remotion | follow CTA |

Music: one soft, royalty-free tension bed (`public/gta6-fake-download/music.wav` can be reused if it fits), ducked about 20 dB under the voice. It cuts to silence for 0.45 s at 56.2 (the twist) and comes back at scene 11.

## Engagement map

- Hook (0-2 s): motion at frame 1 (chase), the hook text «البوليس يتفكرك 👀» on screen at 0.0, and the face slot pops red on «وجهك». The first visual is the outcome (the police has you), not a setup.
- Open loops: (1) three «؟» slots in the hook, filled in scene 12. (2) Three dashed chapter slots in scene 3 (عينين · قواعد · ذاكرة), filled chapter by chapter.
- Re-hooks: 12.5 s (chapter 1, the cone), 27 s (chapter 2), 43.5 s (chapter 3), and **56.7 s, the twist** (hold + GTA VI logo + stamp).
- Save frame: scene 17, a two-column cheat sheet, about 6 s.
- Comment prompt: scene 19, «تهرب ولا تبدل حوايجك؟» with two buttons. The pinned comment from the script backs it up.
- Share moment: scene 18, its own 3.0 s beat. The counterintuitive moment comes earlier, in scene 14 (the meter is empty but they still know you).
- Follow CTA: the end card only. No spoken follow request.
- Loop ending: none. The last spoken line is a question, and the recorded audio has no line that loops back to frame 1.

## Retention check

- Visual changes per 10 s: 0-10: 9 · 10-20: 8 · 20-30: 7 · 30-40: 8 · 40-50: 8 · 50-60: 7 · 60-70: 10 · 70-80: 8 · 80-90: 8 · 90-100: 8 · 100-108: 5.
- Longest static stretch: about 1.9 s (96.80→97.55 is 0.75 s; 101.56→102.40 is 0.84 s; scene 19's last change is at 103.75, then the end card at 105.60, so 1.85 s). Under 6 s everywhere. The token motion and camera drift are continuous on every map scene.

## Images

| Id | Scene | What it shows (and why an image) | File | Source URL | Licence / status |
|----|-------|----------------------------------|------|------------|------------------|
| gta-series-logo | 3 | Real Grand Theft Auto wordmark: the brand the video is about (brand-logo rule) | `public/gta6-police-memory/images/gta-series-logo.png` (960×774) | https://commons.wikimedia.org/wiki/File:Grand_Theft_Auto_logo_series.svg | Public domain (text logo), downloaded and checked |
| gta6-logo | 11 | Real GTA VI logo at the twist «GTA 6 بدلت القاعدة» | `public/gta6-police-memory/images/gta6-logo.png` (960×745) | https://commons.wikimedia.org/wiki/File:Grand_Theft_Auto_VI_logo.svg | Public domain (text logo), downloaded and checked |
| gta5-logo | (none) | GTA V logo | not used | not on Wikimedia Commons (non-free) | `GTA 5` stays a text chip. Optional: the creator can supply the logo |

Logos go on panels only, never on the map or on anything fake. The `Runtime.tech` header stays in every body scene. No game screenshots or footage.

## Components and assets

| Name | New / existing | Used in scenes | Effort |
|------|----------------|----------------|--------|
| `CityMap`, `CarToken` (hero / threat + siren), `DotToken`, `Ping` | existing (world) | 1, 2, 4-6, 9, 10, 14, 16 | S |
| `LevelMeter`, `SlotTray`, `ZoneOverlay`, `IconDisc`, `TopCaption` | existing (world) | HUD throughout, 7, 9 | S |
| `HeaderStrip`, `GridCanvas`, `StickerPill`, `Stamp`, `XStamp`, `TermLabel`, `ChapterPill`, `MiniUI`/`Card`, `ChoiceButton`, `ImageCard`, `EndCard` | existing | 3, 7, 11, 13, 17-20 | S |
| `VisionCone` (blue translucent triangle with a dashed edge attached to a token, `length`, `spread`, `p`, `pulse`; plus a dashed `HearingRing`) | **new**, world, reusable for any game-AI or sensor topic | 4-6, 14, 16 | M |
| `StateBadge` (small Mono pill above a token: PATROL / CHASE / SEARCH / ?) | **new**, world | 4-10, 14, 16 | S |
| `StateMachine` (N state cards + labelled arrows that draw, `active`, `arrowsP`) | **new**, shared (any state machine: traffic light, TCP, order status) | 7, 8 | M |
| `EvidenceBoard` (folder card + pinned item cards + red string) | **new**, listed in style-world section 5 as not built yet | 13 | M |
| `GhostCar` (dashed outline of the car token + pin) | **new**, tiny | 9, 10 | S |
| `EraChip` (`GTA 5` / `GTA 6` HUD pill, flips) | **new**, tiny | HUD | S |
| Slot glyphs: camera, face, shirt, car, pin (from `CameraIcon`, `UserGlyph`, `ShirtIcon`, `PinIcon` + a car glyph) | mostly existing | 1, 9, 12-15 | S |
| `siren-soft` SFX | **new** (generate it like the others in `public/sfx/`, or skip; unknown names are skipped) | 1, 14 | S |

## Build order

1. Copy the audio to `public/gta6-police-memory/voice.wav`, write the captions (from the confirmed wording), set up the composition `Gta6PoliceMemory` and the HUD layer.
2. Scene 1 (hook) with the cone, badge and era chip, which validates the new components.
3. Payoff: scenes 14, 12 and 17 (the aha, the slots, the save frame), then 18-20.
4. Middle: 4-6, 7-8 (state machine), 9-10, 11, 13, 15, 16, then 2-3.

## MVP fallback

- Scene 8: a static 3-card diagram, lighting one card per word, with no arrow drawing or mini vignettes.
- Scene 13: reuse `ProfileCard` (the "file about you" that fills row by row) instead of building `EvidenceBoard`.
- Scene 6: reuse scene 4's single cone with a `RADAR · GTA 5` tag instead of 4 tokens.
- Scene 16: a call icon and a dashed line only, with no NPC walking.

## Script feedback

- **Line 12 is missing from the recording.** Recording it would give the video its intended ending (an aphorism after the question). Recommended: re-record only that line (`audio10.ogg`). It is about 3 s, and it would go after a 0.3 s gap, before the end card. If you skip it, the plan works as is.
- Nothing else needs re-recording. The skipped "عينين، قواعد، وذاكرة" (line 9) and "والملف يكبر" (line 6) are covered by visuals.

## Risks

- **Wanted-level stars:** `plans/style-world.md` section 11 forbids copying the reference's star meter, so the wanted level is the World `LevelMeter` (pips), even though the voice says «النجوم». The muted test still works because the pips fill, blink and drain on the words. If you want star-shaped pips for this video only, that is a style change and needs your approval.
- **Accuracy:** Rockstar's code isn't public. The visuals keep «بشكل مبسط» stickers on scenes 3, 7 and 13. The [VERIFY] items in the script (GTA 6 icons, the file not clearing, witnesses in GTA 6) are unchanged. Confirm them before publishing.
- **Reference overlap:** the World reference video covers the same topic. Use only its devices (moving tokens, HUD slots), never its look, wording or poll (style-world section 11). Our slots use our own icons, our poll has our own options, and there is no night palette.
- The ASR-based event times and the exact words (see Audio, differences 1-4) must be checked by ear in Studio before captions are final.
- **TikTok cut:** waiting for its recording (`gta6-police-memory-tiktok`). It will reuse scenes 1, 4, 8, 9/10, 12, 14 and 19.
