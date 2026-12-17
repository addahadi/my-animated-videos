"""Write plans/gta6-npcs-timeline.json. Times are master seconds (videos/gta-npcs/narration-master.wav).
Anchors are SOURCE clip seconds (energy pauses + a draft faster-whisper pass on Darija, so approximate)
converted through narrationEdit; rerunning make_master.py after a re-record keeps them aligned.
Event times already include the 0.2-0.3 s visual lead. Check them by ear in Remotion Studio.
  .venv/Scripts/python.exe -I videos/gta-npcs/build_timeline.py
"""
import json, sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
FPS = 30
ROOT = Path(__file__).resolve().parents[2]
M = json.loads((Path(__file__).resolve().parent / "narration-master.json").read_text(encoding="utf-8"))
EDIT, DUR, SPEECH_END = M["narrationEdit"], M["durationSec"], M["speechEndSec"]


def m(clip, t):
    """source time in audioN.ogg -> master seconds"""
    for e in EDIT:
        if e["clip"] == f"audio{clip}.wav" and e["srcInSec"] - 0.6 <= t <= e["srcOutSec"] + 0.05:
            return round(e["masterStartSec"] + max(0.0, t - e["srcInSec"]), 2)
    raise ValueError((clip, t))


def start_of(i):  # i = index in narrationEdit
    return EDIT[i]["masterStartSec"]


def f(s):
    return int(round(s * FPS))


HUD = {"budget": {"limitMs": 33}, "slots": ["culling", "pooling", "LOD", "utility AI"]}

# start, component, role, voiceover (recorded wording, check by ear), onScreenText, sfx, props, events
S = [
    (0.0, "HookVanish", "hook", "الـ NPC اللي جاز حداك... دور، يغبّر.", "دور… يغبّر 👀",
     ["steps", "whoosh-short", "pop"],
     {"hero": "yellow", "npc": "neutral", "cone": "blue", "hookText": "دور… يغبّر 👀"},
     {"hookText": 0.0, "npcPass": 0.10, "turnAway": m(1, 2.55), "npcPuff": m(1, 3.30), "qMark": m(1, 3.80)}),
    (start_of(1), "CameraTest", "open loop", "جرب: شوف طوموبيل حمرا، دور الكاميرا، وارجع. راحت. ماشي bug، هادي حيلة باش اللعبة تقدر تعيش.",
     "ماشي bug… حيلة", ["pop", "whoosh-short", "whoosh-short", "hit", "stamp", "pop"],
     {"car": "red", "steps": ["شوف", "دور", "ارجع"], "stamp": "ماشي bug", "sticker": "حيلة ✓"},
     {"try": m(2, 0.35), "redCar": m(2, 2.15), "turn": m(2, 2.55), "turnBack": m(2, 3.45), "gone": m(2, 3.80),
      "notBug": m(2, 4.45), "trick": m(2, 5.70), "budgetTease": m(2, 6.90)}),
    (start_of(2), "FrameBudget", "explain (hard)", "اللعبة كيما فيلم: 30 صورة في الثانية. وقبل كل صورة، لازم تحسب كلش: الضو، الطوموبيلات، البوليس... والناس. يعني عندها 33 millisecond برك، أقل من غمضة عين.",
     "30 صورة · 33 ms ⏱️", ["whoosh-short", "tick-roll", "pop", "pop", "pop", "pop", "ding", "pop-soft"],
     {"frames": 30, "checklist": ["الضو", "الطوموبيلات", "البوليس", "الناس"], "budgetMs": 33, "blinkMs": 150, **HUD},
     {"filmStrip": m(3, 2.30), "count30": m(3, 2.65), "oneFrame": m(3, 3.85), "light": m(3, 5.70), "cars": m(3, 6.25),
      "police": m(3, 6.85), "people": m(3, 7.55), "stopwatch": m(3, 8.90), "ms33": m(3, 9.35), "hudBudgetIn": m(3, 9.80),
      "blink": m(3, 10.80)}),
    (start_of(3), "CrowdOverload", "explain (scale)", "ودروك نقولو كل NPC يخمم غير 0.01 millisecond. عشرة آلاف NPC؟ يوصلو 100 millisecond. والوقت اللي عندها 33 برك. الصورة تعطل... واللعبة تولي تقطع.",
     "100 ms > 33 ms ❌", ["pop", "pop", "tick-roll", "buzz", "hit", "strike"],
     {"perNpcMs": 0.01, "npcs": 10000, "totalMs": 100, "assumption": "نقولو", **HUD},
     {"assume": m(4, 1.90), "oneNpc": m(4, 2.60), "cost001": m(4, 3.70), "crowdFill": m(4, 5.40), "budgetRise": m(4, 6.90),
      "ms100": m(4, 7.45), "limitLine": m(4, 9.10), "stutter": m(4, 10.50), "lagStamp": m(4, 11.80)}),
    (start_of(4), "CullingRing", "explain", "الحيلة الأولى: المدينة ما تعيشش كاملة. اللعبة تخلق الناس غير في دايرة حداك. اللي قدامك يتصور، واللي موراك يتمسح. هادي اسمها culling.",
     "culling: غير حداك", ["pop-soft", "zoom", "draw", "pop", "pop", "strike", "ding"],
     {"chapter": "1 · culling", "ringRadius": 320, **HUD},
     {"chapterPill": m(5, 2.30), "emptyCity": m(5, 3.00), "ring": m(5, 5.50), "spawnFront": m(5, 6.65),
      "deleteBack": m(5, 7.75), "term": m(5, 9.25), "slot1": m(5, 9.45), "budgetDrop": m(5, 9.70)}),
    (start_of(5), "CityBuildsAhead", "aha", "يعني المدينة تتبنى قدامك... وتتهدم موراك.", "تتبنى قدامك 🏗️",
     ["pop", "pop", "strike"], {"stamp": "تتبنى قدامك"},
     {"heroWalks": m(5, 10.10), "buildAhead": m(5, 10.70), "tearBehind": m(5, 11.70), "stamp": m(5, 12.30)}),
    (start_of(6), "RecycleNpc", "explain", "بصح تخلق وتمسح في كل ثانية، حتى هي تكلف. (لهذا) بزاف ألعاب يعاودو يستعملو نفس الـ NPC: الراجل اللي تمسح موراك، يرجع قدامك بوجه آخر وحوايج أخرى.",
     "نفس الـ NPC… وجه جديد", ["tick", "tick", "buzz", "pop-soft", "whoosh-short", "pop", "pop"],
     {"chapter": "2 · pooling", "swap": {"face": True, "shirt": True}, **HUD},
     {"churn": m(6, 2.30), "costTicks": m(6, 3.60), "chapterPill": m(6, 4.80), "sameNpc": m(6, 6.45),
      "manBehind": m(6, 7.55), "intoPool": m(6, 8.30), "outFront": m(6, 8.80), "newFace": m(6, 9.50), "newShirt": m(6, 10.00)}),
    (start_of(7), "PoolTerm", "explain", "وهادي (التقنية) اسمها object pooling.", "object pooling ♻️",
     ["pop", "ding"], {"pool": 5, **HUD},
     {"poolBox": m(7, 1.45), "term": m(7, 2.40), "slot2": m(7, 2.90), "budgetDrop": m(7, 3.10)}),
    (start_of(8), "OutfitCombos", "aha", "بصح (علاش ما تحسش)؟ بالحساب: 20 وجه، 30 قميجة، 15 سروال، 10 تاع شعر. ضربهم: 90 ألف واحد مختلف.",
     "90,000 شخص 🤯", ["pop", "tick", "tick", "tick", "tick", "whoosh", "tick-roll", "hit"],
     {"reels": [{"n": 20, "label": "وجه"}, {"n": 30, "label": "قميجة"}, {"n": 15, "label": "سروال"}, {"n": 10, "label": "شعر"}],
      "result": 90000},
     {"why": m(8, 2.70), "math": m(8, 3.55), "faces": m(8, 4.55), "shirts": m(8, 5.10), "pants": m(8, 5.85),
      "hair": m(8, 6.75), "multiply": m(8, 7.65), "roll": m(8, 8.45), "result": m(8, 9.00), "crowdGrid": m(8, 9.55)}),
    (start_of(9), "ShareNpcFriend", "share", "ابعثها لصاحبك اللي عايش كيما NPC، نفس الطريق، نفس اللبسة، كل يوم.",
     "لصاحبك الـ NPC 😅", ["whoosh-short", "pop", "draw", "pop"],
     {"text": "ابعثها لصاحبك اللي عايش كيما NPC", "icon": "send", "loopPath": True},
     {"card": m(9, 2.20), "sendIcon": m(9, 2.80), "loopRoute": m(9, 4.05), "sameClothes": m(9, 4.90), "everyDay": m(9, 5.45)}),
    (start_of(10), "LodBuildings", "re-hook / explain", "الحيلة الثالثة: الـ NPC البعيد ما يخممش بزاف. كيما العمارة البعيدة، اللعبة ترسمها بلا تفاصيل. هادي اسمها AI LOD، level of detail. والعقل حتى هو عندو LOD.",
     "العقل حتى هو LOD 🧠", ["pop-soft", "zoom", "morph", "ding", "pop"],
     {"chapter": "3 · LOD", "levels": ["detailed", "simple", "box"], **HUD},
     {"chapterPill": m(10, 1.00), "farNpc": m(10, 2.00), "zoomOut": m(10, 3.90), "lodSimplify": m(10, 5.35),
      "term": m(10, 7.35), "termLong": m(10, 7.95), "brainLod": m(10, 9.40)}),
    (m(10, 11.00), "AiLodRings", "explain (hardest idea)", "القريب منك عندو عقل كامل: يشوفك، ويختار وين يروح. اللي بعيد شوية يمشي في طريق مرسوم برك. واللي بعيد بزاف؟ ماهوش حتى إنسان، غير رقم: هاد الشارع فيه 30 واحد. تقرب؟ الرقم يولي ناس.",
     "قريب: عقل · بعيد: طريق · بزاف: رقم", ["draw", "pop", "pop", "draw", "pop", "morph", "pop", "ding"],
     {"rings": [{"label": "عقل", "r": 220}, {"label": "طريق", "r": 420}, {"label": "رقم", "r": 640}], "streetCount": 30, **HUD},
     {"ring1": m(10, 11.00), "brainBadge": m(10, 11.75), "looks": m(10, 12.35), "chooses": m(10, 13.00),
      "ring2": m(10, 14.15), "rail": m(10, 15.25), "ring3": m(10, 16.55), "notHuman": m(10, 17.35), "numberTag": m(10, 18.35),
      "count30": m(10, 19.70), "approach": m(10, 20.40), "numberToPeople": m(10, 21.25), "slot3": m(10, 21.90)}),
    (start_of(11), "UtilityScores", "explain + aha", "والـ NPC القريب كيفاش يخمم؟ بشكل مبسط، كل حاجة عندها نقطة: جيعان 0.8، عيان 0.3، خايف 0. القيمة الأكبر هي اللي تربح، في هاد الحالة يروح ياكل. (كون) تيري؟ خايف تطلع لـ 1، تولي هي الأكبر... ويهرب. هادي اسمها utility AI.",
     "الأكبر يربح 🏆", ["pop", "pop-soft", "tick", "tick", "tick", "ding", "pop", "hit", "tick-roll", "whoosh", "ding"],
     {"scores": [{"label": "جيعان", "v": 0.8, "action": "ياكل"}, {"label": "عيان", "v": 0.3, "action": "يرقد"},
                 {"label": "خايف", "v": 0.0, "action": "يهرب"}], "gunshot": {"scared": 1.0}, **HUD},
     {"npcCard": m(11, 1.05), "simplified": m(11, 3.00), "hungry": m(11, 4.90), "tired": m(11, 5.95), "scared": m(11, 7.15),
      "biggestWins": m(11, 8.70), "goEat": m(11, 10.65), "gunshot": m(11, 11.70), "scaredTo1": m(11, 12.95),
      "newWinner": m(11, 13.70), "flees": m(11, 14.50), "term": m(11, 15.90), "slot4": m(11, 16.40)}),
    (start_of(12), "ViewerScores", "comment prompt", "وانت، لو كنت NPC دروك، واش هي النقطة الأكبر عندك؟ جيعان ولا عيان؟ قولها في الكومنت.",
     "جيعان ولا عيان؟ 👇", ["pop", "pop", "pop", "pop", "pop-soft"],
     {"options": [{"label": "جيعان", "tone": "yellow"}, {"label": "عيان", "tone": "blue"}]},
     {"youCard": m(12, 1.90), "question": m(12, 4.00), "optHungry": m(12, 5.10), "optTired": m(12, 5.70), "comment": m(12, 6.45)}),
    (m(12, 7.70), "CallbackVanish", "payoff / loop", "والمرة الجاية كي يغبّر NPC موراك... راك تعرف علاش.", "دروك تعرف علاش 😉",
     ["steps", "whoosh-short", "pop", "ding"], {"labels": ["culling", "pooling", "LOD"], **HUD},
     {"mapBack": m(12, 7.75), "npcPuff": m(12, 8.60), "labelsOn": m(12, 9.30), "wink": m(12, 9.85)}),
    (SPEECH_END + 0.05, "SaveFrame", "save frame", "", "33 ms · 4 حيل",
     ["pop", "pop", "pop", "pop", "ding"],
     {"title": "كيفاش اللعبة تعيّش مدينة", "budget": "33 ms / صورة",
      "rows": [["culling", "غير الناس اللي حداك"], ["object pooling", "نفس الـ NPC بوجه جديد"],
               ["AI LOD", "البعيد = طريق ولا رقم"], ["utility AI", "النقطة الأكبر تربح"]]},
     {"card": SPEECH_END + 0.10, "rows": SPEECH_END + 0.30, "holdUntil": SPEECH_END + 2.20}),
    (SPEECH_END + 2.20, "EndCard", "follow CTA", "", "Runtime.tech", ["whoosh-short", "ding"],
     {"objects": ["npc", "ring"], "stamp": "EXPLAINED", "tagline": "TECH · EXPLAINED SIMPLY", "buttonText": "FOLLOW",
      "teaser": None},
     {"in": SPEECH_END + 2.25, "button": SPEECH_END + 2.90}),
]

scenes = []
for i, (start, comp, role, vo, ost, sfx, props, ev) in enumerate(S):
    end = S[i + 1][0] if i + 1 < len(S) else DUR
    assert end > start, (i, comp)
    for k, v in ev.items():
        assert start - 0.6 <= v <= end + 0.05, (comp, k, v, start, end)
    scenes.append({"id": i + 1, "startSec": round(start, 2), "endSec": round(end, 2),
                   "startFrame": f(start), "endFrame": f(end), "voiceover": vo, "component": comp,
                   "props": props, "events": {k: round(v, 2) for k, v in ev.items()}, "onScreenText": ost,
                   "sfx": sfx, "tool": "remotion", "role": role,
                   "style": "report" if comp in ("SaveFrame", "EndCard", "FrameBudget", "OutfitCombos", "UtilityScores", "ViewerScores", "ShareNpcFriend", "PoolTerm") else "world"})
scenes[0]["startFrame"] = 0
scenes[-1]["endFrame"] = f(DUR)
for a, b in zip(scenes, scenes[1:]):
    assert a["endFrame"] == b["startFrame"]

tl = {"fps": FPS, "width": 1080, "height": 1920, "audioFile": "videos/gta-npcs/narration-master.wav",
      "durationSec": DUR, "durationFrames": f(DUR), "style": "world", "slug": "gta6-npcs",
      "narrationEdit": EDIT, "scenes": scenes}
(ROOT / "plans/gta6-npcs-timeline.json").write_text(json.dumps(tl, indent=2, ensure_ascii=False), encoding="utf-8")
for s in scenes:
    print(f'{s["id"]:>2} {s["startSec"]:7.2f}-{s["endSec"]:7.2f} ({s["endSec"]-s["startSec"]:5.2f}) {s["component"]:<16} {s["role"]}')
    print("     ", " ".join(f"{k}@{v}" for k, v in s["events"].items()))
print("frames", f(DUR))
