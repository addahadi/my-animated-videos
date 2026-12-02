"""Write plans/gta6-police-memory-timeline.json. Times are master seconds (narration-master.wav).
Event times come from silencedetect pauses + a draft ASR: check them by ear in Remotion Studio.
Run from the workspace root: .venv/Scripts/python.exe videos/GTA_Police/build_timeline.py"""
import json
from pathlib import Path

FPS = 30
DUR = 107.98
ROOT = Path(__file__).resolve().parents[2]


def f(s):
    return int(round(s * FPS))


# id, start, end, component, role, voiceover, onScreenText, sfx, props, events {name: master sec}
S = [
    (1, 0.00, 3.72, "MapChase", "hook", "البوليس في GTA 6 يتفكر وجهك. (بصح) كيفاش؟", "البوليس يتفكرك 👀",
     ["siren-soft", "pop", "hit"], {"era": "GTA 6", "meter": 4, "slots": ["face", "?", "?", "?"], "hookSticker": True},
     {"hookText": 0.0, "faceSlot": 1.45, "faceHit": 1.75, "questionMarks": 2.46}),
    (2, 3.72, 7.65, "MapEscape", "open loop", "في GTA 5، تهرب شوية، يغيبو النجوم، وينساوك كأنك ما درت والو.", "GTA 5 ينساك",
     ["whoosh", "tick-roll", "strike"], {"era": "GTA 5", "meterFrom": 4, "meterTo": 0},
     {"eraChip": 3.72, "carEscapes": 4.40, "meterDrain": 5.05, "slotWipe": 5.75, "stampNothing": 6.70}),
    (3, 7.65, 12.46, "TitlePanel", "explain", "باش نفهمو واش تبدل، خلينا نشوفو كيفاش يخمم البوليس في اللعبة، بشكل مبسط.", "كيفاش يخمم البوليس؟",
     ["whoosh-short", "pop", "pop-soft"], {"logo": "gta6-police-memory/images/gta-series-logo.png", "chapters": ["عينين", "قواعد", "ذاكرة"]},
     {"compare5vs6": 7.75, "title": 8.75, "chapterSlots": 9.80, "simplified": 10.95}),
    (4, 12.46, 18.50, "MapVisionCone", "explain", "أول حاجة: واش يشوف الشرطي؟ قدامو كاين مثلث، هذا هو المجال اللي يشوف فيه، اسمو vision cone.", "1. واش يشوف: vision cone",
     ["pop", "draw", "ding"], {"chapter": 1, "policeState": "PATROL"},
     {"chapterPill": 12.70, "zoomPolice": 13.70, "coneDraw": 15.30, "conePulse": 16.00, "term": 17.30}),
    (5, 18.50, 22.55, "MapHearing", "explain", "وزيد يسمع: إذا تيريت قريب منو، يجي حتى لو ما شافكش.", "ويسمع 👂",
     ["hum", "hit", "whoosh-short"], {"chapter": 1},
     {"hearRing": 18.45, "shot": 19.85, "policeTurns": 20.80, "notSeenTag": 21.60}),
    (6, 22.55, 27.05, "MapRadarCones", "explain", "وفي GTA 5 هاد المثلثات تبانلك في الـ radar. ما دخلتش للمثلث؟ ما شافكش.", "ما دخلتش للمثلث؟ ما شافكش",
     ["zoom", "steps", "ding"], {"era": "GTA 5", "cones": 4},
     {"zoomOut": 22.55, "radarTag": 23.30, "heroSlips": 24.70, "safeTick": 26.15}),
    (7, 27.05, 34.45, "StateMachinePanel", "explain", "ودروك (بصح): كيفاش يقرر واش يدير؟ كيما بزاف ألعاب، كاين حاجة اسمها state machine. بشكل مبسط، الشرطي ديما يكون في حالة وحدة من ثلاثة.", "2. القواعد: state machine",
     ["pop", "ding", "pop-soft"], {"chapter": 2, "states": ["PATROL", "CHASE", "SEARCH"]},
     {"chapterPill": 27.15, "policeDisc": 27.85, "term": 29.85, "simplified": 31.00, "statesDim": 32.20, "oneOfThree": 33.40}),
    (8, 34.45, 43.52, "StateMachinePanel", "aha (hardest idea)", "ما كاين والو؟ يدور في الحومة: patrol. شافك؟ يتبعك: chase. ضيعك؟ يقلب عليك: search. وكل ما تصرا حاجة، يبدل الحالة. هذا هو العقل نتاعو كامل.", "patrol · chase · search",
     ["tick", "draw", "hit", "draw", "scan", "draw", "stamp"], {"chapter": 2, "miniMap": True},
     {"patrolOn": 34.45, "seenArrow": 36.25, "chaseOn": 37.20, "lostArrow": 38.30, "searchOn": 38.80, "cycle": 39.55, "backArrow": 40.70, "wholeBrain": 41.75, "stamp": 42.40}),
    (9, 43.52, 51.40, "MapLastKnown", "explain", "والذاكرة؟ في GTA 5، تقريبا حاجة وحدة برك: آخر بلاصة شافك فيها، اسمها last known position. البوليس يقلب حولها، والنجوم يرمشو.", "3. الذاكرة: آخر بلاصة",
     ["pop", "pop", "ding", "scan"], {"chapter": 3, "era": "GTA 5", "slots": ["pin"], "policeState": "SEARCH"},
     {"chapterPill": 43.55, "oneSlot": 45.30, "ghostPin": 46.15, "pinSlot": 46.60, "term": 47.85, "searchZone": 48.80, "meterBlink": 50.30}),
    (10, 51.40, 56.65, "MapWipe", "explain", "وإذا بعدت وما شافكش حتى واحد مدة، يرجع لـ patrol، وكلش يتمسح.", "وكلش يتمسح",
     ["whoosh", "tick", "strike"], {"era": "GTA 5", "policeState": "PATROL"},
     {"heroAway": 51.35, "clock": 52.30, "backToPatrol": 54.10, "meterEmpty": 54.60, "eraseSweep": 55.25}),
    (11, 56.65, 58.70, "TwistPanel", "re-hook", "وهنا GTA 6 بدلت القاعدة.", "GTA 6 بدلت القاعدة",
     ["hit", "stamp"], {"logo": "gta6-police-memory/images/gta6-logo.png"},
     {"logo": 56.70, "stamp": 58.15}),
    (12, 58.70, 64.97, "HudSlots", "explain", "تحت النجوم ولاو يبانو icons صغار حمر: كاميرا، وجه، حوايج، طوموبيل. كل واحد فيهم، حاجة البوليس يعرفها عليك.", "كاميرا · وجه · حوايج · طوموبيل",
     ["zoom", "pop", "pop", "pop", "pop", "ding"], {"era": "GTA 6", "slots": ["camera", "face", "shirt", "car"]},
     {"zoomHud": 58.70, "slotsAppear": 59.95, "camera": 60.50, "face": 61.05, "shirt": 61.40, "car": 61.75, "labels": 62.25, "policeLink": 63.35}),
    (13, 64.97, 72.35, "EvidenceBoard", "explain", "بشكل مبسط، اللعبة ولات تحل عليك ملف. صورتك كاميرا؟ تتسجل. شافك شرطي بهاد الحوايج؟ يتسجلو حتى هوما.", "ملف عليك 📁",
     ["pop-soft", "pop", "shutter", "pop", "draw", "pop"], {"items": ["camera", "shirt"], "grows": True},
     {"simplified": 64.97, "folderOpens": 65.80, "fileTitle": 67.00, "cameraCard": 67.70, "shutter": 68.60, "shirtCard": 69.45, "string": 70.40, "grows": 71.40}),
    (14, 72.35, 81.27, "MapRecognize", "aha", "والملف هذا ما يتمسحش كي تغيب النجوم. حتى بعد ما تهرب، شرطي يشوف نفس الطوموبيل ولا نفس الحوايج، يقارن مع الملف... ويعرفك، والمطاردة تعاود.", "نفس الطوموبيل = يعرفك",
     ["tick-roll", "lock", "steps", "scan", "stamp", "siren-soft"], {"era": "GTA 6", "slots": ["camera", "face", "shirt", "car"]},
     {"meterDrain": 72.40, "slotsStay": 73.40, "calmDrive": 74.25, "coneCatches": 75.30, "compare": 77.40, "match": 78.75, "chaseAgain": 79.30}),
    (15, 81.27, 84.65, "HudBreakMatch", "explain", "لهذا بدل حوايجك، وبدل الطوموبيل ولا لونها.", "بدل حوايجك والطوموبيل",
     ["strike", "strike", "ding"], {"era": "GTA 6"},
     {"shirtStrike": 81.30, "carStrike": 82.45, "colourSwatch": 83.40, "noMatch": 84.00}),
    (16, 84.65, 92.40, "MapWitness", "explain", "وزيد الشهود: حتى NPC عادي في الشارع، يشوفك تدير مشكل، يقدر يعيط للبوليس. هكذا البوليس يعرف عليك من غير ما يشوفك.", "الشاهد يعيط 📞",
     ["pop", "pop", "hit", "draw", "pop", "stamp"], {"era": "GTA 6"},
     {"witnessTag": 84.95, "npc": 85.90, "trouble": 87.10, "callLine": 88.50, "pinAppears": 89.95, "stamp": 91.10}),
    (17, 92.40, 98.56, "RecapCard", "save frame", "إذن البوليس في GTA ماشي ذكي ياسر. والفرق بين GTA 5 وGTA 6 ماشي في الذكاء... في الذاكرة.", "الفرق: الذاكرة",
     ["whoosh-short", "pop", "pop", "pop", "strike", "ding"], {"hud": False, "rows": ["عينين: vision cone", "قواعد: patrol · chase · search", "ذاكرة: آخر بلاصة / ملف"]},
     {"card": 92.40, "rows": 92.80, "notSmart": 94.20, "columns": 94.85, "sameBrain": 96.80, "memoryRow": 97.55}),
    (18, 98.56, 101.56, "ShareBeat", "share", "ابعث الفيديو لصاحبك اللي ديما يجيب 5 نجوم.", "لصاحبك مول النجوم ⭐",
     ["whoosh-short", "pop"], {"pips": 5},
     {"text": 98.55, "sendIcon": 99.30, "pipsFill": 100.55}),
    (19, 101.56, 105.60, "PollQuestion", "comment prompt", "وانت، 6 نجوم وراك: تهرب ولا تبدل حوايجك؟", "تهرب ولا تبدل حوايجك؟",
     ["pop", "tick-roll", "pop", "pop"], {"pips": 6, "options": ["نهرب", "نبدل حوايجي"]},
     {"question": 101.55, "pips": 102.40, "optA": 103.30, "optB": 103.75}),
    (20, 105.60, DUR, "EndCard", "follow CTA", "(silence; script line 12 was not recorded)", "Runtime.tech",
     ["whoosh"], {"shared": True}, {"endCard": 105.60}),
]

scenes, prev = [], 0.0
for sid, a, b, comp, role, vo, ost, sfx, props, ev in S:
    assert abs(a - prev) < 1e-9 and b > a, (sid, a, prev)
    prev = b
    for k, v in ev.items():
        assert a - 0.4 <= v <= b, (sid, k, v)
    scenes.append({"id": sid, "startSec": a, "endSec": b, "startFrame": f(a), "endFrame": f(b), "voiceover": vo,
                   "component": comp, "props": props, "events": ev, "onScreenText": ost, "sfx": sfx,
                   "tool": "remotion", "role": role})
assert abs(prev - DUR) < 1e-9

master = json.loads((ROOT / "videos/GTA_Police/narration-master.json").read_text(encoding="utf-8"))
out = {"fps": FPS, "width": 1080, "height": 1920, "audioFile": "videos/GTA_Police/narration-master.wav",
       "durationSec": DUR, "durationFrames": f(DUR), "style": "world", "slug": "gta6-police-memory",
       "narrationEdit": master["narrationEdit"],
       "notRecorded": ["script line 12: الهروب ساهل. الصعيب... باش ينساوك."],
       "scenes": scenes}
(ROOT / "plans/gta6-police-memory-timeline.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
print(len(scenes), "scenes,", f(DUR), "frames")
