# كيفاش يخمم البوليس في GTA (وعلاش GTA 6 ما ينساش)

- Audience: general (gamers) with a technical core
- Pillar: how things work (game AI)
- Promise: Police in GTA is not "smart": it is senses, a few rules and a memory. GTA 6's difference from GTA 5 is mainly the memory.
- Target length: 110 s | Words: 290 | Est. duration: 105 to 118 s
- Assumptions: idea and hook adapted from the Instagram reference (references/new_style/, GTA 6 vs GTA 5 police), with the technical angle the creator asked for: perception, state machine, last known position, memory. Rockstar's code is not public, so the technical parts describe how game AI usually works, said as "بشكل مبسط". Style: World.

## Hook options

What the reference (67k likes) does in its first 13 s: it opens in the middle of a chase, names something every player has lived ("في GTA 5 أول ما تفلت من الشرطة ينسونك على طول"), breaks it ("بس في GTA 6 الموضوع اختلف تماماً") and only then reveals the payoff ("الشرطة صارت تذكر وجهك وملابسك وحتى سيارتك"). The contrast and the "you" are what make it work. Its weak point is speed: the payoff lands at 9 s. Our hooks keep the contrast but land the payoff inside 3 s.

| # | Pattern | Spoken (first 3 s) | Frame-1 text |
|---|---------|--------------------|--------------|
| 1 | Contrast (the reference's engine, faster) | في GTA 5 تهرب وينساوك. في GTA 6... يتفكرو وجهك. | GTA 5 ينساك · GTA 6 لا 👀 |
| 2 | Threat to "you" | بدلت الطوموبيل؟ البوليس في GTA 6 مازال يعرفك. | بدلت الطوموبيل؟ مازال يعرفك |
| 3 | Myth break (technical) | البوليس في GTA ما عندو حتى عقل... ومع هذا يشدك. | البوليس ما عندو عقل 🧠❌ |
| 4 | Hidden mechanism | مثلث صغير هو اللي يقرر يشدوك ولا لا. | مثلث يقرر يشدوك؟ 🔺 |
| 5 | One change | GTA 6 زادت للبوليس حاجة وحدة: الذاكرة. | GTA 6 + ذاكرة 🧠 |
| 6 | Direct question | علاش البوليس في GTA 5 ينساك بالخف هكذا؟ | علاش ينساك بالخف؟ |
| 7 | Hidden thing + question (in the script) | البوليس في GTA 6 يتفكر وجهك. كيفاش؟ | البوليس يتفكرك 👀 |

**Both cuts keep their original hooks (the creator's pick): main = #7, TikTok = "في GTA 5 تهرب وينساوك. في GTA 6 لا." Claude's earlier recommendation was #1 for the main cut and #2 for the TikTok cut:**
- #1 keeps the exact engine that got the reference 67k likes (a memory every GTA player has, then the break), but says the payoff ("يتفكرو وجهك") at about 2.5 s instead of 9 s. The frame-1 text works without sound. Line 2 then opens the technical loop ("ماشي سحر..."), so the hook pulls in gamers and the body delivers the Runtime.tech explanation.
- #2 is the sharpest for TikTok: it starts with a question aimed at the viewer and a twist in one breath, and it is different from the main hook as the TikTok rules require.
- Backup: #3 if you want the video to feel more "tech channel" than "gaming channel". It is a bolder claim, and line 9 ("ماشي ذكي ياسر: عينين، قواعد، وذاكرة") pays it off.
(chosen for the main cut: #7, the creator's pick; the main script below uses it)

## Script (main cut: Instagram / Facebook)
| # | Time | Voiceover (Darija) | On-screen text |
|---|------|--------------------|----------------|
| 1 | 0-3s | البوليس في GTA 6 يتفكر وجهك. كيفاش؟ | البوليس يتفكرك 👀 |
| 2 | 3-11s | في GTA 5، تهرب شوية، يغيبو النجوم، وينساوك كأنك ما درت والو. باش نفهمو واش تبدل، خلينا نشوفو كيفاش يخمم البوليس في اللعبة، بشكل مبسط. | كيفاش يخمم البوليس؟ |
| 3 | 11-23s | أول حاجة: واش يشوف الشرطي؟ قدامو كاين مثلث، هذا هو المجال اللي يشوف فيه، اسمو vision cone. وزيد يسمع: إذا تيريت قريب منو، يجي حتى لو ما شافكش. وفي GTA 5 هاد المثلثات تبانلك في الـ radar. ما دخلتش للمثلث؟ ما شافكش. | 1. واش يشوف: vision cone |
| 4 | 23-38s | ودروك: كيفاش يقرر واش يدير؟ كيما بزاف ألعاب، كاين حاجة اسمها state machine. بشكل مبسط، الشرطي ديما يكون في حالة وحدة من ثلاثة. ما كاين والو؟ يدور في الحومة: patrol. شافك؟ يتبعك: chase. ضيعك؟ يقلب عليك: search. وكل ما تصرا حاجة، يبدل الحالة. هذا هو العقل نتاعو كامل. | 2. القواعد: patrol · chase · search |
| 5 | 38-52s | والذاكرة؟ في GTA 5، تقريبا حاجة وحدة برك: آخر بلاصة شافك فيها، اسمها last known position. البوليس يقلب حولها، والنجوم يرمشو. وإذا بعدت وما شافكش حتى واحد مدة، يرجع لـ patrol، وكلش يتمسح. | 3. الذاكرة: آخر بلاصة |
| 6 | 52-68s | وهنا GTA 6 بدلت القاعدة. تحت النجوم ولاو يبانو icons صغار حمر: كاميرا، وجه، حوايج، طوموبيل. كل واحد فيهم، حاجة البوليس يعرفها عليك. بشكل مبسط، اللعبة ولات تحل عليك ملف. صورتك كاميرا؟ تتسجل. شافك شرطي بهاد الحوايج؟ يتسجلو حتى هوما. والملف يكبر. | ملف عليك 📁 |
| 7 | 68-80s | والملف هذا ما يتمسحش كي تغيب النجوم. حتى بعد ما تهرب، شرطي يشوف نفس الطوموبيل ولا نفس الحوايج، يقارن مع الملف... ويعرفك، والمطاردة تعاود. لهذا بدل حوايجك، وبدل الطوموبيل ولا لونها. | نفس الطوموبيل = يعرفك |
| 8 | 80-89s | وزيد الشهود: حتى NPC عادي في الشارع، يشوفك تدير مشكل، يقدر يعيط للبوليس. هكذا البوليس يعرف عليك من غير ما يشوفك. | الشاهد يعيط 📞 |
| 9 | 89-97s | إذن البوليس في GTA ماشي ذكي ياسر: عينين، قواعد، وذاكرة. والفرق بين GTA 5 وGTA 6 ماشي في الذكاء... في الذاكرة. | الفرق: الذاكرة |
| 10 | 97-101s | ابعثها لصاحبك اللي ديما يجيب 5 نجوم. | لصاحبك مول النجوم ⭐ |
| 11 | 101-105s | وانت، 6 نجوم وراك: تهرب ولا تبدل حوايجك؟ | تهرب ولا تبدل حوايجك؟ |
| 12 | 105-110s | الهروب ساهل. الصعيب... باش ينساوك. | الصعيب: باش ينساوك |

## TikTok cut
- Target length: 35 s | Words: 80 | Est. duration: 31 to 35 s | Ending: loop
- Hook options: 1. في GTA 5 تهرب وينساوك. في GTA 6 لا. 2. البوليس في GTA عندو 3 حوايج برك. (chosen: 1)

| # | Time | Voiceover (Darija) | On-screen text |
|---|------|--------------------|----------------|
| 1 | 0-2s | في GTA 5 تهرب وينساوك. في GTA 6 لا. | GTA 6 ما ينساوكش 👀 |
| 2 | 2-8s | البوليس في GTA عندو عينين: مثلث قدامو، vision cone. إذا ما دخلتش فيه، ما شافكش. | vision cone |
| 3 | 8-14s | وعندو حالات: يدور، يتبعك، يقلب عليك. هادي اسمها state machine. | patrol · chase · search |
| 4 | 14-20s | في GTA 5، الذاكرة نتاعو غير آخر بلاصة شافك فيها. تبعد، يرجع يدور، وكلش يتمسح. | آخر بلاصة برك |
| 5 | 20-28s | في GTA 6، ولا عندو ملف عليك: وجهك، حوايجك، طوموبيلتك. والملف ما يتمسحش. يشوف نفس الطوموبيل؟ يعرفك. | ملف عليك 📁 |
| 6 | 28-33s | ابعثها لصاحبك مول النجوم. 6 نجوم: تهرب ولا تبدل حوايجك؟ | تهرب ولا تبدل؟ |
| 7 | 33-35s | والفرق كامل في الذاكرة: | (loops into frame 1) |

## Publishing kit
- Cover text (max 5 words): كيفاش يخمم البوليس؟
- Caption (IG/FB): البوليس في GTA ماشي ذكي ياسر: عينين، قواعد، وذاكرة 🧠 وفي GTA 6 الذاكرة ولات ما تنساش وجهك، حوايجك وطوموبيلتك 👀 وانت، 6 نجوم وراك: تهرب ولا تبدل حوايجك؟
- Caption (TikTok): GTA 6 police AI البوليس wanted level
  في GTA 6 البوليس ما ينساش 👀
  تهرب ولا تبدل حوايجك؟
- Hashtags IG: #gta6 #gtavi #gta5 #gamedev #gameai #runtimetech #قيمرز #dz
- Hashtags TikTok: #gta6 #gtavi #gamedev #قيمرز #dz
- Pinned comment: 6 نجوم وراك: واش أول حاجة دير؟ 👇
- Part 2 or follow-up idea: كيفاش يمشي الـ NPC في المدينة بلا ما يضرب الحيوط (pathfinding / navmesh), or how a witness NPC decides to call the police.

## Recording notes
- Record the main cut and the TikTok cut as two separate takes. Suggested file names: `gta6-police-memory.wav` and `gta6-police-memory-tiktok.wav`.
- Say the English terms (vision cone, state machine, patrol, chase, search, last known position) clearly and a little slower; they become on-screen labels.
- Main line 12 and TikTok line 7 end on a pause; TikTok line 7 flows straight back into the hook.

## Verify before recording
- Accuracy framing: Rockstar has not published how its police AI is coded. Vision cones, the state machine and last known position are standard game-AI techniques and match what GTA 5 shows the player (cones on the radar, flashing stars while searching). The script says "بشكل مبسط" and "بزاف ألعاب تخدم بـ..." instead of claiming Rockstar's exact code.
- [VERIFY] GTA 6 heat icons: guides agree on red icons for face, clothes and car under the stars; some add weapon, partner or CCTV, and some describe preview footage. The script names only camera, face, clothes and car.
- [VERIFY] "The file is not cleared when the stars go away": guides say heat icons don't clear with the wanted level; confirm in-game or in a guide.
- [VERIFY] Witnesses calling the police: true in GTA 5; check that GTA 6 does the same.
