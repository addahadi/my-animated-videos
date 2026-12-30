# Plan: آخر تذكرة… شكون يدّيها؟

- Promise: how a site can sell one ticket twice, and how the database stops it.
- Audience: general with a technical core | Length: 74.9667 s (2249 frames, 30 fps), from the 12 recorded clips
- Style: Report (plans/style.md). Two people and one ticket stay put while labels change. Dark blueprint means inside the database.
- Colour meaning: أمين blue, ياسين yellow, red sold twice or failed, green safe.
- Hardest idea: arriving at the lock first beats pressing first -> scene 10 lanes.
- Test: the GTA NPC recipe outside gaming. Watch shares and saves per 1,000 views against Shazam and WiFi at 24 h and day 4.

## Cover frame

Frame at about 3.7 s: ticket, two phones and «شكون يدّيها؟».

## Storyboard

| # | In-Out (s) | Voiceover as recorded | Picture | Purpose | Role |
|---|---|---|---|---|---|
| 1 | 0.00-4.90 | بقات تذكرة وحدة لماتش الجزائر… زوج ضغطو «شراء» في نفس الوقت شكون يدّيها؟ | Algiers stadium photo with push-in. Several tickets fly off and one stays. Two phones press «شراء» together. | Shows scarcity and the conflict before any explanation | hook |
| 2 | 4.90-8.40 | تقولّي لي ضغط هو الأول؟ استنّى… بالاك تتباع للزوج! | The "pressed first?" tag is crossed out. The ticket splits into two red copies. | Turns the obvious answer into a problem | open loop |
| 3 | 8.40-14.53 | شوف أمين يضغط «شراء» والسيت يسأل قاعدة البيانات مازال كاين تذاكر؟ تقولّو: إيه بقات وحدة | Blueprint. أمين asks the database, the counter shows 1, answer «إيه، وحدة». | Makes the invisible check visible | explain |
| 4 | 14.53-20.17 | وقبل ما تتنقّص التذكرة يدخل ياسين ويسأل نفس السؤال وتجاوبو نفس الجواب إيه بقات وحدة | Exactly the same picture for ياسين while the counter is still 1. | The repetition is the bug | explain |
| 5 | 20.17-26.40 | أمين شرى وياسين شرى زوج خلّصو والكرسي واحد برك تخيّلهم كي يتلاقاو في الستاد! | Both pay, two tickets land on one real seat, the two faces stare. 0.6 s hold. | Human consequence and joke | aha |
| 6 | 26.40-31.83 | هاذي يسمّوها Race Condition زوج يتسابقو على نفس الحاجة والنتيجة تتبدّل على حساب شكون يسبق | Time line with the gap between "ask" and "buy". First and second place swap. | Names the bug after viewers saw it | term |
| 7 | 31.83-41.77 | والحل؟ كيما كابينة تاع القياس في الحانوت أمين يدخل ويغلق الباب وياسين يستنّى برّا قاعدة البيانات تقفل على التذكرة بنفس الطريقة هاذا هو الـLock | Fitting room door closes, then turns into a locked database row. | Familiar analogy for a lock | explain |
| 8 | 41.77-50.10 | والباب مغلوق لازم يصراو زوج حوايج التذكرة تتنقّص وتتسجّل باسم أمين يا يصراو في زوج يا ما يصرا والو هاذي يسمّوها Transaction | Two rows change together. A failed run resets both. | All or nothing | explain |
| 9 | 50.10-55.23 | دروك يتحلّ الباب يدخل ياسين ويسأل مازال كاين؟ صفر خلاصو التذاكر | Scene 3 picture again. The lock opens and the counter now shows 0. | Same test, different answer | explain |
| 10 | 55.23-64.53 | دروك نرجعو للسؤال شكون يدّيها؟ ماشي ديما لي ضغط هو الأول لي لحق الطلب تاعو للقفل هو الأول تقدر تضغط قبلو بصح الكونكسيون ثقيلة ويدّيها هو | Two lanes to the lock. ياسين presses first, أمين arrives first. Labelled «مثال». | Answers the opening question | payoff |
| 11 | 64.53-67.90 | ابعثها لصاحبك لي ديما يقولك «استنّى نشريوها غدوة» | Friend says «استنّى، نشريوها غدوة», the ticket fades, «خلاصو». | Share line | share |
| 12 | 67.90-74.97 | والمرّة الجاية كي تكون التذكرة قدّامك وتضغط ويقولك «خلاصو» راك تعرف واش صرا | The buy screen again with the lock visible, then the shared end card. | Callback | callback |

## Audio edit

Only outer silence was trimmed. Clip 10 also loses a click after the last word. No words were cut or reordered. 12 ms fades, small level matching per clip, then -15 LUFS.

| Clip | Source in-out (s) | Starts at (s) | Gain (dB) | Gap after (s) |
|---|---|---|---|---|
| audio1.ogg | 1.77-6.4 | 0.00 | 2.54 | 0.27 |
| audio2.ogg | 2.37-5.59 | 4.90 | -0.63 | 0.28 |
| audio3.ogg | 1.6-7.52 | 8.40 | -0.11 | 0.213 |
| audio4.ogg | 1.93-7.36 | 14.53 | 0.27 | 0.203 |
| audio5.ogg | 2.05-7.67 | 20.17 | -0.44 | 0.613 |
| audio6.ogg | 0.88-6.05 | 26.40 | 1.44 | 0.263 |
| audio7.ogg | 1.5-11.23 | 31.83 | 0.11 | 0.203 |
| audio8.ogg | 0.34-8.42 | 41.77 | -0.13 | 0.253 |
| audio9.ogg | 1.69-6.42 | 50.10 | -0.7 | 0.403 |
| audio10.ogg | 0.6-9.55 | 55.23 | 1.85 | 0.35 |
| audio11.ogg | 1.67-4.76 | 64.53 | -0.5 | 0.277 |
| audio12.ogg | 1.97-6.31 | 67.90 | 0.61 | 2.727 |

## Images

| File | Scene | Source | Licence |
|---|---|---|---|
| public/last-ticket/images/stadium.jpg | 1 | [Nelson Mandela Stadium](https://commons.wikimedia.org/wiki/File:Nelson_Mandela_Stadium.jpg), Fan of the page | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Credit required, ShareAlike |
| public/last-ticket/images/seats.jpg | 5 | [Maxence Pira, Unsplash](https://unsplash.com/photos/rows-of-green-plastic-seats-in-a-stadium-7m5mZSggw9c) | [Unsplash licence](https://unsplash.com/license) |

hook-flags.mp4 was not used: Berlin club banners do not fit an Algeria match, and a crop without them is too small.

## Script feedback

- Recorded take adds «برك» in clip 5 and drops «تاعك» in clip 10. Captions follow the take.
- No separate TikTok recording was found. Only the main cut is planned.
