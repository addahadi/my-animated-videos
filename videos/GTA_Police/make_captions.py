"""Captions + build copies for gta6-police-memory.

Caption text = the RECORDED wording (CAPTION below; it differs from the script in a few places,
see plans/gta6-police-memory-plan.md "Audio"). Word timing is APPROXIMATE: words are spread over the
voiced parts of each scene (RMS > -32 dBFS) in proportion to word length, punctuation anchored to real pauses.
Key words (yellow chip in TopCaption) are listed in KEYS.

Outputs:
  public/gta6-police-memory/voice.wav           copy of videos/GTA_Police/narration-master.wav
  public/gta6-police-memory/captions.srt        for CapCut
  src/videos/gta6-police-memory/captions.json
  src/videos/gta6-police-memory/timeline.json   plan timeline copy (audioFile -> public copy)
Run: .venv/Scripts/python.exe -I videos/GTA_Police/make_captions.py
"""
import json, re, shutil, sys, wave
from pathlib import Path
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parents[2]
SLUG = "gta6-police-memory"
TL = json.loads((ROOT / f"plans/{SLUG}-timeline.json").read_text(encoding="utf-8"))
SRC_AUDIO = ROOT / TL["audioFile"]
PUB = ROOT / "public" / SLUG
PUB.mkdir(parents=True, exist_ok=True)
shutil.copyfile(SRC_AUDIO, PUB / "voice.wav")

with wave.open(str(SRC_AUDIO)) as w:
    SR = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
HOP = 0.02
win = int(SR * HOP)
n = len(x) // win
db = 20 * np.log10(np.sqrt((x[: n * win].reshape(n, win) ** 2).mean(1)) + 1e-9)
voiced = db > -32


def runs(a, b):
    i0, i1 = int(a / HOP), min(int(b / HOP), n)
    out, s = [], None
    for i in range(i0, i1):
        if voiced[i] and s is None:
            s = i
        if not voiced[i] and s is not None:
            out.append([s * HOP, i * HOP]); s = None
    if s is not None:
        out.append([s * HOP, i1 * HOP])
    merged = []
    for r in out:
        if merged and r[0] - merged[-1][1] < 0.12:
            merged[-1][1] = r[1]
        else:
            merged.append(r)
    return [r for r in merged if r[1] - r[0] >= 0.08]


PUNCT = re.compile(r"[،,.؟?!:…]+$")
# Latin phrases kept as ONE caption token so RTL lines keep their LTR order
GLUE = [("GTA 6", "⁦GTA 6⁩"), ("GTA 5", "⁦GTA 5⁩"), ("vision cone", "⁦vision cone⁩"),
        ("state machine", "⁦state machine⁩"), ("last known position", "⁦last known position⁩")]


def glue(text):
    for x, y in GLUE:
        text = text.replace(x, y)
    return text


SEGMENTS = {}
CAPTION = {
    1: "البوليس في GTA 6 يتفكر وجهك. بصح كيفاش؟",
    2: "في GTA 5، تهرب شوية، يغيبو النجوم، وينساوك كأنك ما درت والو.",
    3: "باش نفهمو واش تبدل، خلينا نشوفو كيفاش يخمم البوليس في اللعبة، بشكل مبسط.",
    4: "أول حاجة: واش يشوف الشرطي؟ قدامو كاين مثلث، هذا هو المجال اللي يشوف فيه، اسمو vision cone.",
    5: "وزيد يسمع: إذا تيريت قريب منو، يجي حتى لو ما شافكش.",
    6: "وفي GTA 5 هاد المثلثات تبانلك في الـradar. ما دخلتش للمثلث؟ ما شافكش.",
    7: "بصح كيفاش يقرر واش يدير؟ كيما بزاف ألعاب، كاين حاجة اسمها state machine. بشكل مبسط، الشرطي ديما يكون في حالة وحدة من ثلاثة.",
    8: "ما كاين والو؟ يدور في الحومة: patrol. شافك؟ يتبعك: chase. ضيعك؟ يقلب عليك: search. وكل ما تصرا حاجة، يبدل الحالة. هذا هو العقل نتاعو كامل.",
    9: "والذاكرة؟ في GTA 5، تقريبا حاجة وحدة برك: آخر بلاصة شافك فيها، اسمها last known position. البوليس يقلب حولها، والنجوم يرمشو.",
    10: "وإذا بعدت وما شافكش حتى واحد مدة، يرجع لـpatrol، وكلش يتمسح.",
    11: "وهنا GTA 6 بدلت القاعدة.",
    12: "تحت النجوم ولاو يبانو icons صغار حمر: كاميرا، وجه، حوايج، طوموبيل. كل واحد فيهم، حاجة البوليس يعرفها عليك.",
    13: "بشكل مبسط، اللعبة ولات تحل عليك ملف. صورتك كاميرا؟ تتسجل. شافك شرطي بهاد الحوايج؟ يتسجلو حتى هوما.",
    14: "والملف هذا ما يتمسحش كي تغيب النجوم. حتى بعد ما تهرب، شرطي يشوف نفس الطوموبيل ولا نفس الحوايج، يقارن مع الملف... ويعرفك، والمطاردة تعاود.",
    15: "لهذا بدل حوايجك، وبدل الطوموبيل ولا لونها.",
    16: "وزيد الشهود: حتى NPC عادي في الشارع، يشوفك تدير مشكل، يقدر يعيط للبوليس. هكذا البوليس يعرف عليك من غير ما يشوفك.",
    17: "إذن البوليس في GTA ماشي ذكي ياسر. والفرق بين GTA 5 وGTA 6 ماشي في الذكاء... في الذاكرة.",
    18: "ابعث الفيديو لصاحبك اللي ديما يجيب 5 نجوم.",
    19: "وانت، 6 نجوم وراك: تهرب ولا تبدل حوايجك؟",
}
KEYS = {"وجهك", "ينساوك", "يخمم", "مثلث", "vision cone", "يسمع", "radar", "state machine", "patrol", "chase", "search",
        "last known position", "يتمسح", "القاعدة", "icons", "ملف", "يتمسحش", "ويعرفك", "حوايجك", "الشهود", "يعيط", "الذاكرة",
        "لصاحبك", "تبدل"}
KEYS = {glue(k) for k in KEYS}


def strip(w):
    return PUNCT.sub("", w).replace("الـ", "")


pages_out = []


def flush_page(page, sid):
    if page:
        pages_out.append(dict(scene=sid, startMs=page[0]["startMs"], endMs=page[-1]["endMs"], words=list(page)))
        page.clear()


def paginate(timed, sid):
    page = []
    for tw in timed:
        letters = sum(len(p["text"]) for p in page) + len(tw["text"])
        if page and (len(page) >= 4 or letters > 22 or tw["startMs"] - page[-1]["endMs"] > 260):
            flush_page(page, sid)
        page.append(tw)
        if PUNCT.search(tw["text"]):
            flush_page(page, sid)
    flush_page(page, sid)


for sc in TL["scenes"]:
    if sc["id"] not in CAPTION:
        continue
    sc = dict(sc, voiceover=CAPTION[sc["id"]])
    if sc["id"] in SEGMENTS:
        joined = glue(" ".join(p for _, _, p in SEGMENTS[sc["id"]]))
        assert joined.split(" ") == [w for w in glue(sc["voiceover"]).replace("...", "… ").replace("  ", " ").split(" ") if w.strip("… ")], f"scene {sc['id']} segments != voiceover"
        timed = []
        for a, b, phrase in SEGMENTS[sc["id"]]:
            ws = glue(phrase).split(" ")
            wt = np.array([len(re.sub(r"[^\w]", "", w)) + 2.0 for w in ws])
            c = np.concatenate([[0], np.cumsum(wt)]) / wt.sum()
            for i, w in enumerate(ws):
                timed.append(dict(text=w, startMs=round((a + c[i] * (b - a)) * 1000), endMs=round((a + c[i + 1] * (b - a)) * 1000)))
        paginate(timed, sc["id"])
        continue
    words = [wd for wd in glue(sc["voiceover"]).replace("...", "… ").replace("  ", " ").split(" ") if wd.strip("… ")]
    iv = runs(sc["startSec"], sc["endSec"])
    vt = sum(b - a for a, b in iv)
    weights = np.array([len(re.sub(r"[^\w]", "", wd)) + 2.0 for wd in words])
    cw = np.concatenate([[0], np.cumsum(weights)]) / weights.sum()
    acc, pauses = 0.0, []
    for k in range(len(iv) - 1):
        acc += iv[k][1] - iv[k][0]
        if iv[k + 1][0] - iv[k][1] >= 0.16:
            pauses.append(acc / vt)
    punct_idx = [i + 1 for i, wd in enumerate(words) if PUNCT.search(wd) and i < len(words) - 1]
    anchors, last = [(0.0, 0.0)], 0
    for pf in pauses:
        best = None
        for pi in punct_idx:
            if pi <= last:
                continue
            d = abs(cw[pi] - pf)
            if d < 0.16 and (best is None or d < best[0]):
                best = (d, pi)
        if best:
            anchors.append((cw[best[1]], pf)); last = best[1]
    anchors.append((1.0, 1.0))
    wf, vf = zip(*anchors)

    def v2t(v):
        target = v * vt
        for a, b in iv:
            if target <= b - a + 1e-9:
                return a + target
            target -= b - a
        return iv[-1][1]

    timed = []
    for i, wd in enumerate(words):
        s = v2t(float(np.interp(cw[i], wf, vf)))
        e = v2t(float(np.interp(cw[i + 1], wf, vf)))
        timed.append(dict(text=wd, startMs=round(s * 1000), endMs=round(max(e, s + 0.08) * 1000), **({"key": True} if strip(wd) in KEYS else {})))
    paginate(timed, sc["id"])

out_dir = ROOT / "src/videos" / SLUG
out_dir.mkdir(parents=True, exist_ok=True)
(out_dir / "captions.json").write_text(json.dumps(dict(approximate=True, pages=pages_out), ensure_ascii=False, indent=1), encoding="utf-8")
tl = dict(TL)
tl["audioFile"] = f"public/{SLUG}/voice.wav"
(out_dir / "timeline.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1), encoding="utf-8")


def ts(ms):
    h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


srt = "\n".join(f"{i+1}\n{ts(p['startMs'])} --> {ts(p['endMs'])}\n{' '.join(w['text'] for w in p['words'])}\n" for i, p in enumerate(pages_out))
(PUB / "captions.srt").write_text(srt, encoding="utf-8")
print(len(pages_out), "pages")
for p in pages_out:
    print(p["scene"], p["startMs"], p["endMs"], " ".join(w["text"] for w in p["words"]))
