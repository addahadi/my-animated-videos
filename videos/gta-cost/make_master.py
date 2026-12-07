"""Build the narration master for gta6-cost (main cut).

audio1..audio8 in order. Clip 1 = script lines 1-2, clip 2 = line 3, clip 3 = line 4, clip 4 = line 5,
clip 5 = lines 6-7, clip 6 = line 8, clip 7 = lines 10-11, clip 8 = lines 12-13.
Line 9 (share line) was not recorded: a 2.5 s visual-only share beat sits after clip 6 (SHARE_HOLD).
If the creator records it as audio9.ogg, set SHARE_CLIP below and rerun; every later time shifts.
Only leading/trailing silence is trimmed. Clip 3 is split at its 0.18 s pause before "مليار و150 مليون"
to add a 0.35 s hold (the reveal). Originals in inputs/ are never modified. Run from the workspace root:
  .venv/Scripts/python.exe -I videos/gta-cost/make_master.py
"""
import json, subprocess, wave, tempfile, os
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
INP = Path(__file__).resolve().parent / "inputs"
OUT = Path(__file__).resolve().parent
FFMPEG = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
SR, TAIL, FADE = 48000, 4.0, 0.008
SHARE_HOLD = 2.5          # silence after clip 6 for the visual-only share card
SHARE_CLIP = None         # e.g. ("audio9.ogg", srcIn, srcOut) once recorded
# (clip, srcIn, srcOut, gapAfter)
CLIPS = [
    ("audio1.ogg", 1.72, 7.10, 0.25),
    ("audio2.ogg", 1.00, 11.80, 0.25),
    ("audio3.ogg", 0.80, 14.76, 0.35),   # hold before the result
    ("audio3.ogg", 14.76, 18.40, 0.30),
    ("audio4.ogg", 0.95, 3.70, 0.25),
    ("audio5.ogg", 0.95, 21.15, 0.25),
    ("audio6.ogg", 0.65, 21.55, SHARE_HOLD),
    ("audio7.ogg", 1.05, 25.60, 0.35),   # hold before the 9-women line
    ("audio8.ogg", 1.85, 7.36, 0.0),
]
if SHARE_CLIP:
    CLIPS[6] = (CLIPS[6][0], CLIPS[6][1], CLIPS[6][2], 0.25)
    CLIPS.insert(7, (*SHARE_CLIP, 0.25))


def decode(path):
    fd, tmp = tempfile.mkstemp(suffix=".wav"); os.close(fd)
    try:
        subprocess.run([str(FFMPEG), "-v", "error", "-y", "-i", str(path), "-ac", "1", "-ar", str(SR), tmp], check=True)
        with wave.open(tmp) as w:
            return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
    finally:
        os.remove(tmp)


cache, parts, edit, t = {}, [], [], 0.0
for name, a, b, gap in CLIPS:
    if name not in cache:
        cache[name] = decode(INP / name)
    x = cache[name][int(round(a * SR)):int(round(b * SR))].copy()
    f = int(FADE * SR); ramp = np.linspace(0, 1, f, dtype=np.float32)
    x[:f] *= ramp; x[-f:] *= ramp[::-1]
    parts.append(x)
    edit.append({"clip": name, "srcInSec": a, "srcOutSec": b,
                 "masterStartSec": round(t, 3), "masterEndSec": round(t + len(x) / SR, 3)})
    t += len(x) / SR
    if gap:
        parts.append(np.zeros(int(round(gap * SR)), np.float32)); t += gap
speech_end = t
parts.append(np.zeros(int(round(TAIL * SR)), np.float32))
y = np.clip(np.concatenate(parts), -32768, 32767).astype(np.int16)
with wave.open(str(OUT / "narration-master.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
info = {"file": "videos/gta-cost/narration-master.wav", "samples": len(y), "durationSec": round(len(y) / SR, 3),
        "speechEndSec": round(speech_end, 3), "tailSec": TAIL, "shareHoldSec": 0 if SHARE_CLIP else SHARE_HOLD,
        "notRecorded": [] if SHARE_CLIP else ["script line 9 (share line): ابعث الفيديو لصاحبك اللي يقول البرمجة ساهلة."],
        "narrationEdit": edit}
(OUT / "narration-master.json").write_text(json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8")
print(json.dumps({k: v for k, v in info.items() if k != "notRecorded"}, indent=1))
