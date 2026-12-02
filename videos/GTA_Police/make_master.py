"""Build the narration master for gta6-police-memory.

audio1..audio9 in order (audio6 is named audio6ogg.ogg). Clip 1 = script lines 1-2,
clips 2-7 = lines 3-8, clip 8 = lines 9-10, clip 9 = line 11. Line 12 was not recorded.
Only leading/trailing silence is trimmed (RMS > -38 dBFS + silencedetect, ~0.1 s padding).
Gaps: 0.45 s before the GTA 6 twist (audio5), 0.35 s before the recap (audio8),
0.30 s before the question (audio9), 0.25 s elsewhere; 3.0 s tail for the end card.
Originals in inputs/ are never modified. Run from the workspace root:
  .venv/Scripts/python.exe videos/GTA_Police/make_master.py
"""
import json, subprocess, wave, tempfile, os
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
INP = Path(__file__).resolve().parent / "inputs"
OUT = Path(__file__).resolve().parent
FFMPEG = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
SR, TAIL, FADE = 48000, 3.0, 0.008
# (clip, srcIn, srcOut, gapAfter)
CLIPS = [
    ("audio1.ogg", 2.28, 14.62, 0.25),
    ("audio2.ogg", 1.28, 15.62, 0.25),
    ("audio3.ogg", 1.64, 17.86, 0.25),
    ("audio4.ogg", 1.68, 14.46, 0.45),
    ("audio5.ogg", 1.80, 17.14, 0.25),
    ("audio6ogg.ogg", 1.26, 13.32, 0.25),
    ("audio7.ogg", 1.58, 9.02, 0.35),
    ("audio8.ogg", 0.86, 9.70, 0.30),
    ("audio9.ogg", 1.05, 4.32, 0.0),
]

def decode(path):
    fd, tmp = tempfile.mkstemp(suffix=".wav"); os.close(fd)
    try:
        subprocess.run([str(FFMPEG), "-v", "error", "-y", "-i", str(path), "-ac", "1", "-ar", str(SR), tmp], check=True)
        with wave.open(tmp) as w:
            return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
    finally:
        os.remove(tmp)

parts, edit, t = [], [], 0.0
for name, a, b, gap in CLIPS:
    x = decode(INP / name)[int(round(a * SR)):int(round(b * SR))].copy()
    f = int(FADE * SR); ramp = np.linspace(0, 1, f, dtype=np.float32)
    x[:f] *= ramp; x[-f:] *= ramp[::-1]
    parts.append(x)
    edit.append({"clip": name, "srcInSec": a, "srcOutSec": b,
                 "masterStartSec": round(t, 3), "masterEndSec": round(t + len(x) / SR, 3)})
    t += len(x) / SR
    if gap: parts.append(np.zeros(int(round(gap * SR)), np.float32)); t += gap
speech_end = t
parts.append(np.zeros(int(round(TAIL * SR)), np.float32))
y = np.clip(np.concatenate(parts), -32768, 32767).astype(np.int16)
with wave.open(str(OUT / "narration-master.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
info = {"file": "videos/GTA_Police/narration-master.wav", "samples": len(y), "durationSec": len(y) / SR,
        "speechEndSec": round(speech_end, 3), "tailSec": TAIL, "unusedTakes": [], "notRecorded": ["script line 12"],
        "narrationEdit": edit}
(OUT / "narration-master.json").write_text(json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8")
print(json.dumps(info, indent=1))
