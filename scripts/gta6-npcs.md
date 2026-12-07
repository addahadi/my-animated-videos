# الـ NPC في GTA: كي تدور، يختفي (كيفاش اللعبة تعيّش مدينة كاملة)

- Audience: general (gamers) with a technical core
- Pillar: how things work (game engineering)
- Promise: An open-world city isn't fully alive. The game only builds the people near you, recycles them and gives the far ones a smaller brain, because it has about 33 ms per frame to compute everything.
- Target length: 95 s | Words: 232 | Est. duration: 90 to 101 s
- Assumptions: follow-up promised on the gta6-cost end card («الجاي: NPCs تاع GTA 6»). Rockstar has not published how GTA 6's NPCs are coded, so every technique is said as "how games like GTA do it" (culling, object pooling, AI LOD, utility AI are standard open-world techniques). The 10,000 NPC and 0.01 ms numbers are an illustration, said with «نقولو». Applies the Dec 7 report: the share line comes right after the pooling payoff, spoken; the comment question comes before ~85% of the runtime; no silent beat anywhere. Style suggestion for the planner: World.

## Hook options

| # | Pattern | Spoken (first 2 to 3 s) | Frame-1 text |
|---|---------|--------------------|--------------|
| 1 | Hidden thing (aimed at "you") | الـ NPC اللي فاتك... كي تدور، يختفي. | كي تدور… يختفي 👀 |
| 2 | Myth break | المدينة في GTA ما كايناش... غير حداك. | المدينة غير حداك 🏙️ |
| 3 | Number | آلاف الـ NPC، والجهاز ما يطيحش. كيفاش؟ | آلاف NPC… كيفاش؟ |

**Chosen: #1.** Every GTA player has seen it without knowing why (turn the camera and the cars or people around you change). It's a gap the viewer can test themselves, and line 2 makes them do it in their head. #2 is the backup; it's also the closing line, so the video loops if you pick it.

## Script (main cut: Instagram / Facebook)
| # | Time | Voiceover (Darija) | On-screen text |
|---|------|--------------------|----------------|
| 1 | 0-3s | الـ NPC اللي فاتك... كي تدور، يختفي. | كي تدور… يختفي 👀 |
| 2 | 3-10s | جرب: شوف طوموبيل حمرا، دور الكاميرا، وارجع. راحت. ماشي bug، هادي حيلة باش اللعبة تقدر تعيش. | ماشي bug… حيلة |
| 3 | 10-19s | اللعبة لازم تحسب كلش تقريبا 30 مرة في الثانية. يعني عندها 33 millisecond برك: الضو، الطوموبيلات، البوليس... والناس. | 33 ms للصورة ⏱️ |
| 4 | 19-27s | نقولو كل NPC يخمم غير 0.01 millisecond. عشرة آلاف NPC؟ 100 millisecond. ثلاث مرات قد الوقت اللي عندها. اللعبة تولي تقطع. | 10,000 × 0.01 = 100 ms ❌ |
| 5 | 27-39s | الحيلة الأولى: المدينة ما تعيشش كاملة. اللعبة تخلق الناس غير في دايرة حداك. اللي قدامك يتصور، واللي موراك يتمسح. هادي اسمها culling. | culling: غير حداك |
| 6 | 39-43s | يعني المدينة تتبنى قدامك... وتتهدم موراك. | تتبنى قدامك 🏗️ |
| 7 | 43-54s | بصح تخلق وتمسح في كل ثانية، حتى هي تكلف. لهذا بزاف ألعاب يعاودو يستعملو نفس الـ NPC: الراجل اللي تمسح موراك، يرجع قدامك بوجه آخر وحوايج أخرى. | نفس الـ NPC… وجه جديد |
| 8 | 54-58s | هادي اسمها object pooling. | object pooling ♻️ |
| 9 | 58-67s | وعلاش ما تحسش؟ بالحساب: 20 وجه، 30 قميجة، 15 سروال، 10 تاع شعر. ضربهم: 90 ألف واحد مختلف. | 90,000 شخص 🤯 |
| 10 | 67-71s | ابعثها لصاحبك اللي عايش كيما NPC، نفس الطريق كل يوم. | لصاحبك الـ NPC 😅 |
| 11 | 71-79s | الحيلة الثالثة: حتى العقل يصغر مع البعد. هادي اسمها AI LOD، يعني level of detail. | العقل يصغر 🧠 |
| 12 | 79-86s | القريب منك يشوفك ويختار وين يروح. اللي بعيد يتبع طريقو برك. واللي بعيد بزاف؟ غير رقم في جدول. | قريب · بعيد · رقم |
| 13 | 86-96s | والقريب كيفاش يختار؟ بشكل مبسط، يعطي نقطة لكل حاجة: جيعان 0.8، عيان 0.3، خايف 0. ويدير الأكبر. تيري؟ خايف تطلع لـ 1... ويهربو كامل. هادي اسمها utility AI. | جيعان 0.8 · خايف 1 |
| 14 | 96-100s | وانت، لو تكون NPC في GTA 6، واش تكون؟ بوليسي، سارق، ولا اللي يتمشى برك؟ | بوليسي، سارق ولا يتمشى؟ |
| 15 | 100-103s | المدينة في GTA ما كايناش... غير حداك. | المدينة غير حداك |

## TikTok cut
- Target length: 35 s | Words: 80 | Est. duration: 31 to 35 s | Ending: loop (the last line flows into the hook)
- Hook options: 1. دور الكاميرا في GTA... والناس يختفو. 2. المدينة في GTA ما كايناش، غير حداك. (chosen: 1)

| # | Time | Voiceover (Darija) | On-screen text |
|---|------|--------------------|----------------|
| 1 | 0-2s | دور الكاميرا في GTA... والناس يختفو. | دور الكاميرا… يختفو 👀 |
| 2 | 2-8s | ماشي bug. اللعبة عندها 33 millisecond باش تحسب كلش. ما تقدرش تعيّش مدينة كاملة. | 33 ms برك ⏱️ |
| 3 | 8-15s | لهذا تخلق الناس غير في دايرة حداك. اللي موراك يتمسح. هادي اسمها culling. | culling: غير حداك |
| 4 | 15-23s | والراجل اللي تمسح؟ يرجع قدامك بوجه آخر وحوايج أخرى. نفس الـ NPC، هادي اسمها object pooling. | نفس الـ NPC ♻️ |
| 5 | 23-27s | 20 وجه، 30 قميجة، 15 سروال، 10 شعر: 90 ألف واحد. | 90,000 شخص 🤯 |
| 6 | 27-33s | ابعثها لصاحبك اللي عايش كيما NPC. ولو تكون NPC في GTA 6: بوليسي، سارق ولا تتمشى برك؟ | بوليسي، سارق ولا يتمشى؟ |
| 7 | 33-35s | المرة الجاية، جرب: | (loops into frame 1) |

## Publishing kit
- Cover text (max 5 words): كي تدور… يختفي 👀
- Caption (IG/FB):
  الـ NPC اللي فاتك في GTA... كي تدور، يختفي 👀
  المدينة ما تعيشش كاملة: اللعبة تبني الناس غير حداك، تعاود تستعمل نفس الـ NPC بوجه جديد، والبعيد يولي غير رقم.
  في الفيديو: 33 millisecond، culling، object pooling، AI LOD و utility AI.
  📌 ابعثها لصاحبك اللي عايش كيما NPC.
  وانت، لو تكون NPC في GTA 6: بوليسي، سارق ولا اللي يتمشى برك؟ 👇
- Caption (TikTok):
  GTA 6 NPC كيفاش يخدمو الـ NPC في GTA
  دور الكاميرا... والناس يختفو 👀
  بوليسي، سارق ولا تتمشى برك؟
- Hashtags IG: #gta6 #gtavi #npc #gamedev #gameai #runtimetech #قيمرز #برمجة
- Hashtags TikTok: #gta6 #npc #gamedev #قيمرز #برمجة
- Pinned comment: أنا نكون اللي يتمشى برك 😅 وانت؟ 👇
- Part 2 or follow-up idea: «كيفاش يمشي الـ NPC بلا ما يضرب الحيوط» (navmesh and crowds), or the parked topic «GTA 6 ماشي على PC: علاش ما يبورتيوهاش الهاكرز؟» (reverse engineering).

## Recording notes
- Record the main cut and the TikTok cut as two separate takes. Suggested file names: `gta6-npcs.wav` and `gta6-npcs-tiktok.wav`.
- Say the English terms (culling, object pooling, AI LOD, level of detail, utility AI, millisecond) clearly and a little slower; they become on-screen labels.
- Record line 10 (the share line). It is short on purpose. Don't skip it: in the cost video the share line wasn't recorded, and the silent card in its place lost about 6 in 10 of the remaining viewers.
- Say the numbers in lines 4, 9 and 13 slowly, with a small pause before the result (100 millisecond, 90 ألف, 1).
- Main line 15 echoes hook option #2. TikTok line 7 ends on a rising tone and flows straight back into the hook.

## Verify before recording
- Accuracy framing: Rockstar has not published how GTA 6's NPCs work. Culling, object pooling, AI LOD and utility AI are standard open-world techniques. The script says «بزاف ألعاب» and «بشكل مبسط» and never says "Rockstar's code does X".
- [VERIFY] "About 30 times a second" for GTA 6 on console: Rockstar's 30 fps target was widely reported. If a 60 fps mode exists, the line still holds ("تقريبا 30 مرة" = 33 ms; at 60 fps it would be 16 ms, an even tighter budget).
- [VERIFY] The "turn the camera and the car is gone" test is well known in GTA V. Check that it still happens in GTA 6 before recording line 2. If not, change line 2 to «في GTA 5 جرب...».
- The 10,000 NPCs, 0.01 ms, and 20/30/15/10 numbers are illustrations, not GTA 6 data. The script frames them with «نقولو» and «بالحساب».
