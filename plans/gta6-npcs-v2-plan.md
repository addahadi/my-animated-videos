# GTA 6 · كامل كيف كيف؟ — Runtime.tech V2

- **Promise** — Viewers understand how a game can make a city feel alive by spending more work on nearby decisions.
- **Audience** — General gamers and curious developers. Main cut 117.20 s, 3516 frames, 1080×1920 at 30 fps. H.264 delivery.
- **Concept chain** — Two runners and a crowd (comparison) → time per picture (scale) → too many decisions (cause and effect) → reuse people (sequence) → vary decisions with distance (invisible process) → choose an action (comparison).
- **Hardest idea** — Someone can move without choosing a new path on every frame. Give scene 12 the full 11.7 s. Compare a nearby fork, a distant route and a street count in one view.
- **Visual spine** — The two runner marks become two off-white city tokens. Blue means simulation, yellow identifies the player, red signals excess cost, green indicates a fit.
- **Style** — [World](style-world.md) because distance changes behaviour. Carry over the [Report](style.md) panels for numbers, choices and recap. Reference 06-world-hud.jpg informs the persistent meter.

## Cover frame

Use the held beach frame with both runners in blue rings and the real GTA VI mark. Title «كامل يخمّمو كيف كيف؟». Check the centre square crop. Frame zero opens on motion with «GTA 6 · كامل كيف كيف؟» already visible.

## Audio and sync

[Approved words](../scripts/gta6-npcs-v2.md) · [New take](../videos/gta-npcs/audioV2.ogg) · [Timing master](../videos/gta-npcs/narration-v2.wav) · [Timeline](gta6-npcs-v2-timeline.json)

The source runs 10.602667 s. Keep samples 80000 through 468799 at 48 kHz. Preserve both interior pauses, match the original loudness method and use 10 ms edge fades. No speed change. At frame 243 append the original narration master from sample 528000 (11.00 s), including its four-second tail. For existing body captions and sound cues subtract 87 frames once. Ignore the old first two caption groups and their effects.

Silence detection at −35 dB for 250 ms found the outer quiet sections. A second pass at −26 dB for 85 ms separated the phrases. Approximate source speech → edit time follows. Check the softer syllables by ear before locking karaoke. The transcript only informed timing.

| Source s | Edit s | Cue |
|---|---|---|
| 1.78–3.43 | 0.11–1.76 | Fast first line. Catch each runner separately. |
| 3.74–5.62 | 2.07–3.96 | Move attention behind the pair, then hold the question. |
| 6.26–9.46 | 4.59–7.79 | Longer final question. Reveal the city on «مدينة كاملة» and catch «تقطّع» with one skipped visual step. |

## Storyboard

Frame numbers are absolute, zero-based, end exclusive. Event names and frame numbers below map to the JSON. Scene 2 begins during the second breath. The voice resumes at frame 138.

| # | In–out (s) | Voiceover (Darija) | Representation and purpose | Motion and build steps (frames) | On-screen text | SFX / music | Tool | Role |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.00–4.33 | شوف هاد الزوج اللي راهم يجرو في GTA 6… والناس اللي موراهم… تحسبهم كامل يخمّمو كيف كيف؟ | Play the 46-frame crop. Track each runner with a blue ring. Freeze on the final step. During the first breath soften the two rings and draw three thinner rings behind them. Pair the groups with a single ؟ on كيف كيف. | play 0 · runnerA 6 · runnerB 13 · freeze 45 · backgroundLead 54 · behind 73 · comparison 91 · question 112 | GTA 6 · كامل كيف كيف؟ | shutter, tick | Remotion | hook |
| 2 | 4.33–8.10 | كيفاش الألعاب تخلّيك تحسّ بلي مدينة كاملة عايشة، بلا ما تقطّع؟ | Ease out of the crop during the breath. Keep the runners fixed relative to the sand. Convert rings to tokens, fan out streets around them, skip one movement on تقطّع, then enclose the map in the first film cell. | pullBack 130 · wide 153 · tokenize 166 · city 182 · traffic 202 · stutter 221 · filmCell 235 | مدينة كاملة بلا تقطاع؟ | whoosh-short, tick | Remotion | open loop |
| 3 | 8.10–18.43 | اللعبة كيما فيلم: 30 صورة في الثانية. وقبل كل صورة، لازم تحسب كلش: الضو، الطوموبيلات، البوليس... والناس. يعني عندها 33 millisecond برك، أقل من غمضة عين. | Grid-canvas panel. A `FilmStrip` of 30 small map frames scrolls by with a counter «30 / ثانية». One frame zooms into a card with a 4-row checklist, one icon per spoken word (bulb, car, police badge, people). Then a stopwatch shows **33 ms** next to a blink icon labelled ≈150 ms, so "less than a blink" is something you can see. The budget bar is born here and flies up into the HUD. | filmStrip 266 · count30 276 · oneFrame 312 · light 368 · cars 384 · police 402 · people 423 · stopwatch 464 · ms33 477 · hudBudgetIn 491 · blink 520 | 30 صورة · 33 ms ⏱️ | whoosh-short, tick-roll, pop, pop, pop, pop, ding, pop-soft | Remotion | explain (hard) |
| 4 | 18.43–30.13 | ودروك نقولو كل NPC يخمم غير 0.01 millisecond. عشرة آلاف NPC؟ يوصلو 100 millisecond. والوقت اللي عندها 33 برك. الصورة تعطل... واللعبة تولي تقطع. | Back on the map, zoomed out. One NPC gets a Mono tag «0.01 ms». Then the whole city fills with 10,000 dots (`WorldDots`) and a `Counter` rolls to 10,000. **The budget bar overflows**: its fill runs past the 33 ms line to 100 ms and turns red. Then the picture itself stutters (frozen frames, not shake) with a red «LAG» stamp, so the cost is felt as lag. | assume 570 · oneNpc 591 · cost001 624 · crowdFill 675 · budgetRise 720 · ms100 736 · limitLine 786 · stutter 828 · lagStamp 867 | 100 ms > 33 ms ❌ | pop, pop, tick-roll, buzz, hit, strike | Remotion | explain (scale) |
| 5 | 30.13–38.30 | الحيلة الأولى: المدينة ما تعيشش كاملة. اللعبة تخلق الناس غير في دايرة حداك. اللي قدامك يتصور، واللي موراك يتمسح. هادي اسمها culling. | `ChapterPill` «1 · culling». The crowd vanishes and the city is empty. A **dashed blue spawn ring** (`ZoneOverlay`, circular) is drawn around the yellow token. As it walks, NPC tokens pop in at the front edge of the ring and the ones leaving the back edge turn red and erase. | chapterPill 906 · emptyCity 927 · ring 1002 · spawnFront 1036 · deleteBack 1070 · term 1114 · slot1 1120 · budgetDrop 1128 | culling: غير حداك | pop-soft, zoom, draw, pop, pop, strike, ding | Remotion | explain |
| 6 | 38.30–41.43 | يعني المدينة تتبنى قدامك... وتتهدم موراك. | Same map, pulled out a little. The ring now carries the whole world: blocks and tokens assemble in front (rise and pop), and behind they flatten back to dashed outlines. It's the image people will remember. | heroWalks 1149 · buildAhead 1168 · tearBehind 1198 · stamp 1216 | تتبنى قدامك 🏗️ | pop, pop, strike | Remotion | aha |
| 7 | 41.43–50.83 | بصح تخلق وتمسح في كل ثانية، حتى هي تكلف. (لهذا) بزاف ألعاب يعاودو يستعملو نفس الـ NPC: الراجل اللي تمسح موراك، يرجع قدامك بوجه آخر وحوايج أخرى. | The ring keeps spawning and deleting: each create and delete puts a small red tick on the budget bar (it costs). `ChapterPill` «2 · pooling». Then **one** NPC is followed: erased behind, it drops into a blue pool box at the side, and comes out in front with a new face colour and a new shirt (glyph swap). It's visibly the same token, because a small «#07» id tag stays on it. | churn 1258 · costTicks 1298 · chapterPill 1334 · sameNpc 1383 · manBehind 1416 · intoPool 1438 · outFront 1454 · newFace 1474 · newShirt 1490 | نفس الـ NPC… وجه جديد | tick, tick, buzz, pop-soft, whoosh-short, pop, pop | Remotion | explain |
| 8 | 50.83–53.17 | وهادي (التقنية) اسمها object pooling. | Panel: the blue pool box (`PoolBin`, new) with 5 NPC tokens cycling out and back in, like a loop. | poolBox 1527 · term 1556 · slot2 1570 · budgetDrop 1576 | object pooling ♻️ | pop, ding | Remotion | explain |
| 9 | 53.17–61.93 | بصح (علاش ما تحسش)؟ بالحساب: 20 وجه، 30 قميجة، 15 سروال، 10 تاع شعر. ضربهم: 90 ألف واحد مختلف. | Panel: `ComboReels` (existing, from the cost video's testing scene) with 4 reels (وجه 20 · قميجة 30 · سروال 15 · شعر 10). Each reel spins and lands on its spoken number. Then × signs and a `Counter` roll to **90,000**. The panel finishes on a grid of small different people (`PeopleGrid` with varied glyphs). | why 1626 · math 1652 · faces 1682 · shirts 1698 · pants 1720 · hair 1748 · multiply 1774 · roll 1798 · result 1815 · crowdGrid 1832 | 90,000 شخص 🤯 | pop, tick, tick, tick, tick, whoosh, tick-roll, hit | Remotion | aha |
| 10 | 61.93–66.10 | ابعثها لصاحبك اللي عايش كيما NPC، نفس الطريق، نفس اللبسة، كل يوم. | **Share beat**, voiced and right after the 90,000 payoff. The line is large text with a send icon. Under it, a small NPC token walks a dashed **closed loop** (home → work → home) with tags «نفس الطريق» and «نفس اللبسة». The loop is the joke. | card 1858 · sendIcon 1874 · loopRoute 1911 · sameClothes 1936 · everyDay 1953 | لصاحبك الـ NPC 😅 | whoosh-short, pop, draw, pop | Remotion | share |
| 11 | 66.10–76.00 | الحيلة الثالثة: الـ NPC البعيد ما يخممش بزاف. كيما العمارة البعيدة، اللعبة ترسمها بلا تفاصيل. هادي اسمها AI LOD، level of detail. والعقل حتى هو عندو LOD. | `ChapterPill` «3 · LOD». A re-hook at 57%. The map zooms out. Near blocks keep their floor-plan details, while far blocks lose them in steps: detailed → simple → a plain box. A dashed line marks each step. Then the same idea is applied to the brain: a `BrainIcon` with the same 3 steps. | chapterPill 1983 · farNpc 2010 · zoomOut 2067 · lodSimplify 2110 · term 2170 · termLong 2188 · brainLod 2232 | العقل حتى هو LOD 🧠 | pop-soft, zoom, morph, ding, pop | Remotion | re-hook / explain |
| 12 | 76.00–87.70 | القريب منك عندو عقل كامل: يشوفك، ويختار وين يروح. اللي بعيد شوية يمشي في طريق مرسوم برك. واللي بعيد بزاف؟ ماهوش حتى إنسان، غير رقم: هاد الشارع فيه 30 واحد. تقرب؟ الرقم يولي ناس. | **The hardest idea.** `LodRings`: 3 dashed blue rings drawn one per spoken distance. Ring 1: tokens with a brain badge and a small `VisionCone` (existing) that turns toward you, plus a choice arrow. Ring 2: tokens slide on a dashed rail with no choices. Ring 3: no tokens, just a Mono tag «30» on a street. The yellow token walks toward it, and the tag bursts into 30 dots. | ring1 2280 · brainBadge 2302 · looks 2320 · chooses 2340 · ring2 2374 · rail 2408 · ring3 2446 · notHuman 2470 · numberTag 2500 · count30 2541 · approach 2562 · numberToPeople 2588 · slot3 2607 | قريب: عقل · بعيد: طريق · بزاف: رقم | draw, pop, pop, draw, pop, morph, pop, ding | Remotion | explain (hardest idea) |
| 13 | 87.70–104.00 | والـ NPC القريب كيفاش يخمم؟ بشكل مبسط، كل حاجة عندها نقطة: جيعان 0.8، عيان 0.3، خايف 0. القيمة الأكبر هي اللي تربح، في هاد الحالة يروح ياكل. (كون) تيري؟ خايف تطلع لـ 1، تولي هي الأكبر... ويهرب. هادي اسمها utility AI. | Panel: one NPC card (the ring-1 token, enlarged) with `ScoreBars`: 3 horizontal bars, each with a Mono value and an action icon (fork = ياكل, bed = يرقد, running = يهرب). The highest bar gets a 🏆 crown, and an arrow leads to its action. Then a gunshot `Ping` (red) hits: the «خايف» bar shoots to 1, the crown jumps to it, and the token runs off the card. | npcCard 2631 · simplified 2690 · hungry 2746 · tired 2778 · scared 2814 · biggestWins 2860 · goEat 2919 · gunshot 2950 · scaredTo1 2988 · newWinner 3010 · flees 3034 · term 3076 · slot4 3092 | الأكبر يربح 🏆 | pop, pop-soft, tick, tick, tick, ding, pop, hit, tick-roll, whoosh, ding | Remotion | explain + aha |
| 14 | 104.00–109.83 | وانت، لو كنت NPC دروك، واش هي النقطة الأكبر عندك؟ جيعان ولا عيان؟ قولها في الكومنت. | **Comment prompt.** The same `ScoreBars` card now has a yellow «انت» token on it (you are the NPC). The bars are empty with «؟» values. Two `ChoiceButton`s appear: «جيعان» (yellow) and «عيان» (blue), plus a comment icon. | youCard 3122 · question 3184 · optHungry 3218 · optTired 3236 · comment 3258 | جيعان ولا عيان؟ 👇 | pop, pop, pop, pop, pop-soft | Remotion | comment prompt |
| 15 | 109.83–113.23 | والمرة الجاية كي يغبّر NPC موراك... راك تعرف علاش. | Return to the city from scene 5. One token disappears behind the player. The filled tray connects this moment to the explanation. | mapBack 3297 · npcPuff 3322 · labelsOn 3344 · wink 3360 | دروك تعرف علاش 😉 | steps, whoosh-short, pop, ding | Remotion | payoff |
| 16 | 113.23–115.40 | — | **Save frame**: a Report `Card` on the grid canvas, HUD hidden. Title «كيفاش اللعبة تعيّش مدينة» with a «33 ms / صورة» chip. Four rows, each with an icon: culling = غير الناس اللي حداك · object pooling = نفس الـ NPC بوجه جديد · AI LOD = البعيد = طريق ولا رقم · utility AI = النقطة الأكبر تربح. Fully readable for 2+ s. | card 3399 · rows 3405 · holdUntil 3461 | 33 ms · 4 حيل | pop, pop, pop, pop, ding | Remotion | save frame |
| 17 | 115.40–117.20 | — | Shared `EndCard` (defaults from style.md section 12). The objects are a yellow token and a dashed ring. Teaser: none by default (see Risks). | in 3464 · button 3483 | Runtime.tech | whoosh-short, ding | Remotion | follow CTA |

### Beach handoff

- Frames 0–45 use the silent vertical clip. Track both heads through the moving frames. At frame 45 match the full source at frame 697 (23.233 s). The equivalent source rectangle is x 1420, y 0, width 1216, height 2160. At the hold the heads are near (1632, 990) and (1968, 1068) in source pixels. Anchor the rings to the same image transform.
- Frames 46–129 keep the people still. One quiet shutter at 45 and one tick at 112. Use the natural gaps at 53–62 and 119–138 to change the viewer’s focus. Leave room around the faces.
- Frames 130–153 open the image into a centred landscape panel on the World paper background. Ease from the initial crop to the full 3840×2160 source, shrinking the panel height with it. This brings in the crowd beyond the vertical edges. Avoid stretching or inventing scenery.
- Frames 166–202 replace the beach with the map beneath the same markers. The pair keeps moving while the distant dots take one step. One missed step at 221 illustrates lag. At 235 outline the map as a film frame, then cut to FrameBudget on 243. Label the 30 fps example «نقولو 30 صورة» in the panel.
- Captions use RTL Cairo bold at 68 px, 2–4 words per group, with the active word highlighted. Isolate GTA 6 as LTR. Keep the World top pill below y=250 and all key elements inside x=72–900, y=270–1450. Use labels ≥48 px. Retire the teaser as captions take over. Keep any licensed bed about 20 dB below narration and omit trailer audio.

## Engagement map

- Hook and open loop — The viewer picks out two runners, then wonders whether the crowd thinks like them. The different update rhythms preview the answer silently.
- Re-hooks — The budget overflows at 18.43–30.13 s. Clothing combinations explain variety before the share beat. At 76.00–87.70 s the three distance bands answer the opening question.
- Share — Keep the recorded friend joke and repeated route at 61.93–66.10 s. Comment — Keep the existing hungry/tired choice at 104.00 s. Avoid adding prompts to the hook.
- Loop — The disappearance at 109.83 s recalls the map. The final dashed ring visually matches the opening markers.
- Save — Hold the four techniques together at 113.23–115.40 s. Follow — Use the existing Runtime.tech card through 117.20 s.
- Compare retention at 3 s, the 8.10 s handoff and 15 s against the original on each platform.

## Retention check

Distinct cue frames per consecutive 10 s window, including scene starts, with a final 7.2 s window: 18, 12, 7, 12, 11, 14, 10, 9, 10, 7, 12, 10. Longest gap between cues is 2.50 s. These are planned changes. Check the muted preview after animation.

## Images

| Id | Scene | What it shows | File | Source | Licence / status |
|---|---|---|---|---|---|
| Beach | 1–2 | Runners and wide hold | videos/gta-npcs/vice-beach-vertical.mp4 and GTAVI_Trailer_1.mp4 in the same folder | [Rockstar Trailer 1](https://www.rockstargames.com/VI/media/videos) | Local footage, copyrighted. Confirm reuse rights before posting. |
| Logo | Cover | GTA VI | public/gta6-npcs/images/gta6-logo.png | [Existing asset record](gta6-cost-plan.md) | Existing brand asset |

## Components and assets

| Name | Status | Scenes | Effort |
|---|---|---|---|
| BeachFocus with tracked rings | New | 1 | M |
| CrowdToCity with image-to-token positions | New | 2 | M |
| TopCaption and audio cues | Existing, new timings | 1–2 | M |
| Original scene components, HUD and end card | Existing, shift as a unit | 3–17 | S per scene for review |

S under 30 minutes. M about 1–2 hours.

## Build order

1. Load the V2 master, align caption groups by ear, then offset the existing body once.
2. Check frame zero and the crop match at 45. Build the two opening components and inspect 129–153 and 235–243 frame by frame.
3. Confirm the distance payoff in scene 12, then check the rest of the body, recap and last frame. Inspect mixed Arabic and Latin text on a phone.

## MVP fallback

Cut directly to the wide still at 130 and dissolve its marked crowd into the map at 182. Keep both breaths and the film-cell handoff.

## Script feedback

Keep all three recorded lines. The pullback connects the second question to the third. No pickup required.

## Risks

- The trailer illustrates crowd density. It cannot verify Rockstar’s AI. Keep the worked numbers illustrative. For scene 5 distinguish skipping drawing from removing a simulated character with a short label «خارج الصورة ≠ تمسح».
- Source timings are approximate at word level. Check «موراهم», «كيف كيف» and «تقطّع» by ear. Avoid old absolute HUD and SFX timestamps when integrating.
- A separate TikTok short awaits its own recording. This plan covers the main V2 edit.
