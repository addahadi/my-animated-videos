"""Write plans/gta6-cost-timeline.json. Times are master seconds (videos/gta-cost/narration-master.wav).
Anchors are given in SOURCE clip seconds (silencedetect pauses + a draft ASR) and converted with the
narrationEdit table, so rerunning make_master.py (e.g. after recording the share line) keeps them right.
Check event times by ear in Remotion Studio. Run from the workspace root:
  .venv/Scripts/python.exe -I videos/gta-cost/build_timeline.py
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
        if e["clip"] == f"audio{clip}.ogg" and e["srcInSec"] - 0.6 <= t <= e["srcOutSec"] + 0.05:
            return round(e["masterStartSec"] + max(0.0, t - e["srcInSec"]), 2)
    raise ValueError((clip, t))


def end_of(clip):
    return [e for e in EDIT if e["clip"] == f"audio{clip}.ogg"][-1]["masterEndSec"]


def f(s):
    return int(round(s * FPS))


# start (master s), component, role, voiceover, onScreenText, sfx, props, events {name: master s}
S = [
    (0.0, "HookPriceTag", "hook", "GTA 6 كلفت 2 مليار دولار؟", "GTA 6 = 2 مليار $؟",
     ["whoosh-short", "tick-roll", "hit"],
     {"logo": "gta6-cost/images/gta6-logo.png", "tag": "$2,000,000,000", "sticker": "?"},
     {"hookText": 0.0, "tagSwing": 0.15, "counterRoll": 0.35, "counterDone": m(1, 3.30), "qSticker": m(1, 3.40)}),
    (m(1, 3.62), "SalaryReveal", "open loop", "والسر؟ أغلب هاد الدراهم شهريات... تاع آلاف الناس.", "أغلبها = شهريات",
     ["pop", "whoosh-short", "pop", "pop-soft"],
     {"bill": {"title": "GTA 6 · INVOICE", "rows": ["شهريات", "?", "?", "?"]}},
     {"secret": m(1, 3.75), "billIn": m(1, 4.35), "salaryRow": m(1, 5.45), "peopleGrid": m(1, 6.10)}),
    (m(2, 0.95), "RumorCheck", "explain", "بصح أولا: الـ 2 مليار إشاعة. Rockstar ما قالتش الرقم، غير قالت بلي ما فاتش مليار ونص، يعني سومة Burj Khalifa.",
     "2 مليار = إشاعة · Rockstar: < 1.5 مليار",
     ["stamp", "pop", "pop", "whoosh-short", "ding"],
     {"rockstarLogo": "gta6-cost/images/rockstar-logo.png", "burj": "gta6-cost/images/burj-khalifa.jpg",
      "burjCrop": {"x": 250, "y": 110, "w": 300, "h": 500}},
     {"header": m(2, 1.05), "rumorStamp": m(2, 2.30), "rockstar": m(2, 2.90), "noNumber": m(2, 3.95),
      "bubble": m(2, 5.20), "burjCard": m(2, 6.60), "burjTag": m(2, 7.25)}),
    (m(2, 7.80), "CostScale", "explain", "ومع هذا، كل التقديرات راهي تقول بلي أكثر من مليار دولار.", "أكثر من مليار $ (تقديرات)",
     ["draw", "pop", "ding"],
     {"scale": {"min": 0, "max": 2.0, "unit": "B$"}, "rumor": 2.0, "cap": 1.5, "estimate": 1.0},
     {"scaleDraw": m(2, 7.85), "capMarker": m(2, 8.40), "rumorFaded": m(2, 8.90), "estimateBracket": m(2, 10.25)}),
    (m(3, 0.70), "TeamCounter", "re-hook", "خلينا نحسبو بشكل مبسط. Rockstar وصلت لـ 4,700 خدام.", "حساب مبسط · 4,700 خدام",
     ["pop-soft", "tick-roll", "ding"],
     {"chapter": "حساب مبسط", "sub": "SIMPLIFIED MATH", "staff": 4700, "dots": 470, "dotValue": 10},
     {"chapterPill": m(3, 0.85), "rockstar": m(3, 2.30), "dotsFill": m(3, 2.60), "staffCount": m(3, 3.30)}),
    (m(3, 4.70), "SalaryFormula", "explain", "نقولو في المتوسط 3000 خدامين عليها، كل واحد يكلف 4000 دولار في الشهر، مدة 8 سنين.",
     "3000 × 4000$ × 8 سنين", ["pop", "pop", "pop", "tick"],
     {"mode": "dark", "terms": [{"value": "3000", "label": "PEOPLE"}, {"value": "$4000", "label": "/ MONTH"},
                                {"value": "8", "label": "YEARS"}], "assumption": "نقولو"},
     {"assume": m(3, 4.75), "people3000": m(3, 5.75), "salary4000": m(3, 8.75), "years8": m(3, 10.55)}),
    (m(3, 11.40), "SalaryResult", "aha", "3000 ضرب 4000 ضرب 96 شهر... مليار و150 مليون دولار. غير الشهريات.",
     "3000 × 4000$ × 96 ≈ 1.15 مليار $", ["tick", "tick", "tick", "tick-roll", "hit", "pop"],
     {"mode": "dark", "result": 1150000000, "markerOn": "CostScale"},
     {"t3000": m(3, 12.15), "t4000": m(3, 12.85), "t96": m(3, 13.80), "hold": m(3, 14.76) - 0.30,
      "resultRoll": m(3, 14.80), "resultHit": m(3, 16.10), "onlySalaries": m(3, 17.05)}),
    (m(4, 0.80), "WhyQuestion", "re-hook", "بصح سؤال: علاش لعبة تحتاج آلاف الناس؟", "علاش آلاف الناس؟",
     ["whoosh-short", "pop"], {"chapter": "علاش؟"},
     {"pill": m(4, 0.95), "question": m(4, 1.85), "qMarks": m(4, 2.90)}),
    (m(5, 0.85), "EngineBox", "explain", "خاطر GTA ماشي لعبة برك، هي software ضخم. كاين اللي يكتبو الـ engine، المحرك اللي يحسب الفيزيك، الضو، والطوموبيلات.",
     "engine = المحرك", ["pop", "draw", "pop", "pop", "pop"],
     {"chapter": "1 · ENGINE", "chips": ["PHYSICS", "LIGHT", "CARS"], "billRow": "engine + tools"},
     {"chapterPill": m(5, 1.00), "software": m(5, 2.75), "engineBox": m(5, 4.30), "physics": m(5, 5.85),
      "light": m(5, 6.45), "cars": m(5, 6.95)}),
    (m(5, 7.55), "ToolsBox", "explain", "وكاين اللي يكتبو tools: برامج داخلية باش الفنانين يبنيو المدينة. يعني software باش يصنعو software.",
     "software باش يصنعو software", ["pop", "draw", "pop", "ding"],
     {"chapter": "2 · TOOLS", "toolName": "CITY EDITOR"},
     {"chapterPill": m(5, 7.65), "toolsCard": m(5, 8.70), "artistUses": m(5, 10.30), "loopArrow": m(5, 11.80),
      "term": m(5, 13.05)}),
    (m(5, 14.10), "CityBuild", "explain", "ومن بعد الفنانين يبنيو كل عمارة، كل حانوت، كل شارع. وممثلين يلبسو motion capture باش كل حركة تبان حقيقية.",
     "كل عمارة = خدمة بنادم", ["pop", "pop", "pop", "draw", "ding"],
     {"chapter": "3 · ART", "buildings": 12, "mocapDots": 13},
     {"chapterPill": m(5, 14.20), "building": m(5, 15.60), "shop": m(5, 16.45), "street": m(5, 17.00),
      "mocapRig": m(5, 17.55), "mocapTerm": m(5, 18.80), "motionLine": m(5, 19.95)}),
    (m(6, 0.55), "TestCombo", "explain", "والأصعب هو الـ testing، يعني تجرب اللعبة وتقلب على الأخطاء. تخيل: طوموبيل، في الليل، تحت الشتا، في شارع معين، وسط mission.",
     "testing = تقلب على الأخطاء", ["pop", "pop", "tick", "tick", "tick", "tick", "tick"],
     {"chapter": "4 · TESTING", "reels": ["CAR", "NIGHT", "RAIN", "STREET", "MISSION"]},
     {"chapterPill": m(6, 0.65), "term": m(6, 1.20), "gloss": m(6, 2.05), "car": m(6, 4.55), "night": m(6, 5.35),
      "rain": m(6, 5.85), "street": m(6, 6.55), "mission": m(6, 7.35)}),
    (m(6, 8.15), "ComboExplode", "aha", "هادي غير حالة وحدة من ملايين.", "1 من ملايين",
     ["pop", "whoosh", "tick-roll"], {"cols": 40, "rows": 60},
     {"oneCase": m(6, 8.30), "multiply": m(6, 9.10), "millions": m(6, 9.85)}),
    (m(6, 10.55), "Regression", "explain (hard)", "وزيد: تصلح حاجة صغيرة في البوليس، تطيح mission ما عندها حتى علاقة. هذا اسمو regression: تصلح هنا، يتكسر لهيه.",
     "regression = تصلح هنا، تكسر لهيه", ["pop", "tick", "hit", "pop", "draw", "hit"],
     {"nodes": ["POLICE", "MISSION"], "hiddenLink": True},
     {"policeCard": m(6, 10.70), "fix": m(6, 11.70), "missionBreak": m(6, 13.05), "noLink": m(6, 13.85),
      "term": m(6, 15.55), "fixHere": m(6, 16.25), "breakThere": m(6, 16.95)}),
    (m(6, 17.95), "QATeams", "explain", "لهذا كاين فرق كاملة خدمتها غير تعاود تجرب كلش من جديد.", "فرق كاملة تعاود تجرب",
     ["pop", "tick", "tick", "tick"], {"rows": 4, "checks": 6, "billRow": "testing"},
     {"teams": m(6, 18.10), "loop": m(6, 19.40), "recheck": m(6, 20.40)}),
    (end_of(6) + 0.05, "ShareCard", "share (visual only)", "(line 9 not recorded: visual-only share beat)",
     "ابعثو لصاحبك اللي يقول البرمجة ساهلة 👀", ["whoosh-short", "pop"],
     {"text": "ابعثو لصاحبك اللي يقول البرمجة ساهلة", "icon": "send"},
     {"card": end_of(6) + 0.10, "sendIcon": end_of(6) + 0.70}),
    (m(7, 0.95), "ChoiceQuestion", "comment prompt", "ودروك عندي سؤال: لو كنت انت المدير، باش تكمل اللعبة بكري: تزيد الناس ولا تزيد الوقت؟ قولها في الكومنت.",
     "تزيد ناس ولا وقت؟", ["pop", "pop", "pop", "pop-soft"],
     {"options": [{"label": "+ ناس", "tone": "blue"}, {"label": "+ وقت", "tone": "yellow"}]},
     {"question": m(7, 1.15), "boss": m(7, 2.60), "optPeople": m(7, 4.55), "optTime": m(7, 5.30), "comment": m(7, 6.20)}),
    (m(7, 7.30), "BrooksLaw", "aha", "أغلبية الناس يقولو نزيدو الناس. بصح في البرمجة كاين قاعدة اسمها Brooks's law: كي تزيد ناس لمشروع معطل، يتعطل أكثر.",
     "Brooks's law: تزيد ناس = يتعطل أكثر", ["pop", "stamp", "pop", "draw", "hit"],
     {"deadline": {"from": "2025", "to": "2026"}},
     {"votePeople": m(7, 7.40), "but": m(7, 10.25), "term": m(7, 11.90), "addPeople": m(7, 13.30), "lateMore": m(7, 15.05)}),
    (m(7, 15.95), "Onboarding", "explain", "علاش؟ كل واحد جديد لازم يتعلم، ولازم يتفاهم مع الآخرين.", "يتعلم + يتفاهم",
     ["pop", "draw", "draw"], {"existing": 4},
     {"why": m(7, 16.05), "newcomer": m(7, 16.70), "learn": m(7, 17.80), "talkLines": m(7, 18.60)}),
    (m(7, 19.65), "NetworkGrow", "explain (hardest idea)", "10 ناس عندهم 45 خط تواصل.", "10 ناس = 45 خط",
     ["draw", "tick-roll", "ding"], {"n": 10, "lines": 45, "formula": "n(n-1)/2"},
     {"nodes": m(7, 19.70), "linesDraw": m(7, 20.20), "count45": m(7, 21.00), "formula": m(7, 21.60)}),
    (m(7, 22.15), "NetworkExplode", "aha", "4,700؟ أكثر من 11 مليون خط تواصل.", "4,700 = 11 مليون خط",
     ["whoosh", "tick-roll", "hit", "stamp"], {"n": 4711, "lines": 11094405},
     {"zoomOut": m(7, 22.20), "countRoll": m(7, 23.40), "count11M": m(7, 24.15), "stamp": m(7, 25.10)}),
    (m(8, 1.75), "NineMonths", "aha", "كيما يقولو: 9 نساء ما يجيبوش طفل في شهر.", "9 نساء ≠ طفل في شهر",
     ["pop", "pop", "stamp"], {"figures": 9},
     {"figures": m(8, 2.40), "calendar": m(8, 3.90), "xStamp": m(8, 4.30)}),
    (m(8, 4.60), "SaveFrame", "save frame / payoff", "إذن الدراهم تشري الناس... بصح ما تشريش الوقت.", "الدراهم ما تشريش الوقت",
     ["pop", "pop", "pop", "pop", "ding", "stamp"],
     {"bill": {"title": "GTA 6 · INVOICE", "rows": [["شهريات", "≈ $1.15B"], ["engine + tools", "SOFTWARE"],
                                                    ["فن + motion capture", "PEOPLE"], ["testing", "QA"]],
               "footer": ["الدراهم تشري الناس ✓", "ما تشريش الوقت ✗"], "formula": "n(n-1)/2"}},
     {"billIn": m(8, 4.65), "rows": m(8, 4.90), "buyPeople": m(8, 5.95), "notTime": m(8, 6.90), "holdUntil": SPEECH_END + 2.0}),
    (SPEECH_END + 2.0, "EndCard", "follow CTA", "", "Runtime.tech", ["whoosh-short", "ding"],
     {"objects": ["bill", "network"], "stamp": "EXPLAINED", "tagline": "TECH · EXPLAINED SIMPLY", "buttonText": "FOLLOW",
      "teaser": "GTA 6 NPCs"},
     {"in": SPEECH_END + 2.05, "button": SPEECH_END + 2.80}),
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
                   "style": "report-dark" if props.get("mode") == "dark" else "report"})
scenes[0]["startFrame"] = 0
scenes[-1]["endFrame"] = f(DUR)
for a, b in zip(scenes, scenes[1:]):
    assert a["endFrame"] == b["startFrame"]

tl = {"fps": FPS, "width": 1080, "height": 1920, "audioFile": "videos/gta-cost/narration-master.wav",
      "durationSec": DUR, "durationFrames": f(DUR), "style": "report", "slug": "gta6-cost",
      "narrationEdit": EDIT, "notRecorded": M["notRecorded"], "scenes": scenes}
(ROOT / "plans/gta6-cost-timeline.json").write_text(json.dumps(tl, indent=2, ensure_ascii=False), encoding="utf-8")
for s in scenes:
    print(f'{s["id"]:>2} {s["startSec"]:7.2f}-{s["endSec"]:7.2f} ({s["endSec"]-s["startSec"]:5.2f}) {s["component"]:<15} {s["role"]}')
print("frames", f(DUR))
