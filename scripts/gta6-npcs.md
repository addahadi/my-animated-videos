# الـ NPC في GTA: دور، يغبّر (كيفاش اللعبة تعيّش مدينة كاملة)

- Audience: general (gamers) with a technical core
- Pillar: how things work (game engineering)
- Promise: An open-world city isn't fully alive. The game only builds the people near you, recycles them and gives the far ones a smaller brain, because it has about 33 ms per frame to compute everything.
- Target length: 105 s | Words: 276 | Est. duration: 106 to 120 s
- Assumptions: follow-up promised on the gta6-cost end card («الجاي: NPCs تاع GTA 6»). Rockstar has not published how GTA 6's NPCs are coded, so every technique is said as "how games like GTA do it" (culling, object pooling, AI LOD, utility AI are standard open-world techniques). The 10,000 NPC and 0.01 ms numbers are an illustration, said with «نقولو». Applies the Dec 7 report: the share line comes right after the pooling payoff, spoken; the comment question comes before ~85% of the runtime; no silent beat anywhere. Style suggestion for the planner: World.

## Hook options

| # | Pattern | Spoken (first 2 to 3 s) | Frame-1 text |
|---|---------|--------------------|--------------|
| 1 | Hidden thing (aimed at "you"), chosen | الـ NPC اللي جاز حداك... دور، يغبّر. | دور… يغبّر 👀 |
| 2 | Myth break (place) | المدينة في GTA ما كايناش... غير حداك. | المدينة غير حداك 🏙️ |
| 3 | Number | آلاف الـ NPC، والجهاز ما يطيحش. كيفاش؟ | آلاف NPC… كيفاش؟ |

**Chosen: #1.** The creator's original idea («الـ NPC اللي فاتك... كي تدور، يختفي»), reworded on 2026-12-07: «جاز حداك» says "walked past you" more clearly than «فاتك», «دور» is shorter and more direct than «كي تدور», and «يغبّر» is everyday Algerian where «يختفي» sounds like Modern Standard Arabic. Six words, and the twist is the last word. Every GTA player has seen it happen without knowing why, and line 2 lets them test it in their head.

## Script (main cut: Instagram / Facebook)
| # | Time | Voiceover (Darija) | On-screen text |
|---|------|--------------------|----------------|
| 1 | 0-3s | الـ NPC اللي جاز حداك... دور، يغبّر. | دور… يغبّر 👀 |
| 2 | 3-10s | جرب: شوف طوموبيل حمرا، دور الكاميرا، وارجع. راحت. ماشي bug، هادي حيلة باش اللعبة تقدر تعيش. | ماشي bug… حيلة |
| 3 | 10-20s | اللعبة كيما فيلم: 30 صورة في الثانية. وقبل كل صورة، لازم تحسب كلش: الضو، الطوموبيلات، البوليس... والناس. يعني عندها 33 millisecond برك، أقل من غمضة عين. | 30 صورة · 33 ms ⏱️ |
| 4 | 20-29s | ودروك نقولو كل NPC يخمم غير 0.01 millisecond. عشرة آلاف NPC؟ يوصلو 100 millisecond. والوقت اللي عندها 33 برك. الصورة تعطل... واللعبة تولي تقطع. | 100 ms > 33 ms ❌ |
| 5 | 27-39s | الحيلة الأولى: المدينة ما تعيشش كاملة. اللعبة تخلق الناس غير في دايرة حداك. اللي قدامك يتصور، واللي موراك يتمسح. هادي اسمها culling. | culling: غير حداك |
| 6 | 39-43s | يعني المدينة تتبنى قدامك... وتتهدم موراك. | تتبنى قدامك 🏗️ |
| 7 | 43-54s | بصح تخلق وتمسح في كل ثانية، حتى هي تكلف. الحيلة الثانية: بزاف ألعاب يعاودو يستعملو نفس الـ NPC: الراجل اللي تمسح موراك، يرجع قدامك بوجه آخر وحوايج أخرى. | نفس الـ NPC… وجه جديد |
| 8 | 54-58s | هادي اسمها object pooling. | object pooling ♻️ |
| 9 | 58-67s | وعلاش ما تحسش؟ بالحساب: 20 وجه، 30 قميجة، 15 سروال، 10 تاع شعر. ضربهم: 90 ألف واحد مختلف. | 90,000 شخص 🤯 |
| 10 | 67-71s | ابعثها لصاحبك اللي عايش كيما NPC، نفس الطريق كل يوم. | لصاحبك الـ NPC 😅 |
| 11 | 71-81s | الحيلة الثالثة: البعيد ما يخممش بزاف. كيما العمارة البعيدة، اللعبة ترسمها بلا تفاصيل. هادي اسمها LOD، level of detail. والعقل حتى هو عندو LOD. | العقل حتى هو LOD 🧠 |
| 12 | 81-93s | القريب منك عندو عقل كامل: يشوفك، ويختار وين يروح. اللي بعيد شوية يمشي في طريق مرسوم برك. واللي بعيد بزاف؟ ماهوش حتى إنسان، غير رقم: هاد الشارع فيه 30 واحد. تقرب؟ الرقم يولي ناس. | قريب: عقل · بعيد: طريق · بزاف: رقم |
| 13 | 93-104s | والقريب كيفاش يختار؟ بشكل مبسط، كل حاجة عندها نقطة: جيعان 0.8، عيان 0.3، خايف 0. الأكبر يربح: يروح ياكل. تيري؟ خايف تطلع لـ 1، تولي هي الأكبر... ويهرب. هادي اسمها utility AI. | الأكبر يربح 🏆 |
| 14 | 104-108s | وانت، لو كنت NPC دروك، واش هي النقطة الأكبر عندك؟ جيعان ولا عيان؟ قولها في الكومنت. | جيعان ولا عيان؟ 👇 |
| 15 | 108-112s | والمرة الجاية كي يغبّر NPC موراك... راك تعرف علاش. | دروك تعرف علاش 😉 |

## TikTok cut
- Target length: 35 s | Words: 80 | Est. duration: 31 to 35 s | Ending: loop (the last line flows into the hook)
- Hook options: 1. دور الكاميرا في GTA... والناس يغبّرو. 2. المدينة في GTA ما كايناش، غير حداك. (chosen: 1)

| # | Time | Voiceover (Darija) | On-screen text |
|---|------|--------------------|----------------|
| 1 | 0-2s | دور الكاميرا في GTA... والناس يغبّرو. | دور الكاميرا… يغبّرو 👀 |
| 2 | 2-8s | ماشي bug. اللعبة عندها 33 millisecond باش تحسب كلش. ما تقدرش تعيّش مدينة كاملة. | 33 ms برك ⏱️ |
| 3 | 8-15s | لهذا تخلق الناس غير في دايرة حداك. اللي موراك يتمسح. هادي اسمها culling. | culling: غير حداك |
| 4 | 15-23s | والراجل اللي تمسح؟ يرجع قدامك بوجه آخر وحوايج أخرى. نفس الـ NPC، هادي اسمها object pooling. | نفس الـ NPC ♻️ |
| 5 | 23-27s | 20 وجه، 30 قميجة، 15 سروال، 10 شعر: 90 ألف واحد. | 90,000 شخص 🤯 |
| 6 | 27-33s | ابعثها لصاحبك اللي عايش كيما NPC. ولو تكون NPC في GTA 6: بوليسي، سارق ولا تتمشى برك؟ | بوليسي، سارق ولا يتمشى؟ |
| 7 | 33-35s | المرة الجاية، جرب: | (loops into frame 1) |

## Publishing kit
- Cover text (max 5 words): دور… يغبّر 👀
- Caption (IG/FB):
  الـ NPC اللي جاز حداك في GTA... دور، يغبّر 👀
  المدينة ما تعيشش كاملة: اللعبة تبني الناس غير حداك، تعاود تستعمل نفس الـ NPC بوجه جديد، والبعيد يولي غير رقم.
  في الفيديو: 33 millisecond، culling، object pooling، AI LOD و utility AI.
  📌 ابعثها لصاحبك اللي عايش كيما NPC.
  وانت، لو كنت NPC دروك: واش هي النقطة الأكبر عندك؟ جيعان ولا عيان؟ 👇
- Caption (TikTok):
  GTA 6 NPC كيفاش يخدمو الـ NPC في GTA
  دور الكاميرا... والناس يغبّرو 👀
  بوليسي، سارق ولا تتمشى برك؟
- Hashtags IG: #gta6 #gtavi #npc #gamedev #gameai #runtimetech #قيمرز #برمجة
- Hashtags TikTok: #gta6 #npc #gamedev #قيمرز #برمجة
- Pinned comment (IG/FB): أنا: عيان 0.9 😅 وانت؟ 👇
- Pinned comment (TikTok): أنا نكون اللي يتمشى برك 😅 وانت؟ 👇
- Part 2 or follow-up idea: «كيفاش يمشي الـ NPC بلا ما يضرب الحيوط» (navmesh and crowds), or the parked topic «GTA 6 ماشي على PC: علاش ما يبورتيوهاش الهاكرز؟» (reverse engineering).

## Recording notes
- Record the main cut and the TikTok cut as two separate takes. Suggested file names: `gta6-npcs.wav` and `gta6-npcs-tiktok.wav`.
- Say the English terms (culling, object pooling, AI LOD, level of detail, utility AI, millisecond) clearly and a little slower; they become on-screen labels.
- Record line 10 (the share line). It is short on purpose. Don't skip it: in the cost video the share line wasn't recorded, and the silent card in its place lost about 6 in 10 of the remaining viewers.
- Say the numbers in lines 4, 9 and 13 slowly, with a small pause before the result (100 millisecond, 90 ألف, 1).
- Main line 14 reuses the scores from line 13, so viewers can answer with one word. Main line 15 calls back to the hook («يغبّر») and ends on a small pause. TikTok line 7 ends on a rising tone and flows straight back into the hook.

## Verify before recording
- Accuracy framing: Rockstar has not published how GTA 6's NPCs work. Culling, object pooling, AI LOD and utility AI are standard open-world techniques. The script says «بزاف ألعاب» and «بشكل مبسط» and never says "Rockstar's code does X".
- [VERIFY] "About 30 times a second" for GTA 6 on console: Rockstar's 30 fps target was widely reported. If a 60 fps mode exists, the line still holds ("تقريبا 30 مرة" = 33 ms; at 60 fps it would be 16 ms, an even tighter budget).
- [VERIFY] The "turn the camera and the car is gone" test is well known in GTA V. Check that it still happens in GTA 6 before recording line 2. If not, change line 2 to «في GTA 5 جرب...».
- The 10,000 NPCs, 0.01 ms, and 20/30/15/10 numbers are illustrations, not GTA 6 data. The script frames them with «نقولو» and «بالحساب».
