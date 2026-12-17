"""Build the narration master for gta6-npcs (main cut).

Recordings: videos/gta-npcs/audio1.ogg .. audio12.ogg (originals are never modified).
Clip -> script line: 1 = L1, 2 = L2, 3 = L3, 4 = L4, 5 = L5-6, 6 = L7, 7 = L8, 8 = L9, 9 = L10 (share),
10 = L11-12, 11 = L13, 12 = L14-15. Every recorded line is used once, in order.
Reads the denoised copies in clean/ (made by denoise.py), and evens out the voice level per clip
(loud 20% of each clip -> TARGET_DB) so no clip sounds quieter than the others.
Only the silence before and after each clip is trimmed. Clip 5 is cut at its own pause before
«يعني المدينة تتبنى» to add a 0.35 s hold (the culling payoff). Run from the workspace root:
  .venv/Scripts/python.exe -I videos/gta-npcs/make_master.py
"""
import json, subprocess, wave, tempfile, os
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
INP = OUT / "clean"
FFMPEG = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
SR, TAIL, FADE = 48000, 4.0, 0.010
TARGET_DB, PEAK = -14.0, 0.89   # voice level per clip; peak ceiling ~ -1 dBFS
# (clip, srcIn, srcOut, gapAfter)
CLIPS = [
    ("audio1.wav", 1.00, 4.25, 0.20),    # L1 hook
    ("audio2.wav", 0.25, 7.55, 0.25),    # L2 the camera test
    ("audio3.wav", 1.55, 11.65, 0.25),   # L3 30 frames / 33 ms
    ("audio4.wav", 1.35, 12.75, 0.30),   # L4 10,000 NPCs = 100 ms
    ("audio5.wav", 2.25, 10.06, 0.35),   # L5 culling (hold before the payoff)
    ("audio5.wav", 10.06, 12.95, 0.25),  # L6 the city builds in front of you
    ("audio6.wav", 1.80, 11.05, 0.15),   # L7 recycling
    ("audio7.wav", 1.40, 3.45, 0.25),    # L8 object pooling
    ("audio8.wav", 1.65, 10.15, 0.30),   # L9 90,000
    ("audio9.wav", 2.30, 6.15, 0.30),    # L10 share line
    ("audio10.wav", 1.10, 22.45, 0.25),  # L11-12 LOD + AI LOD
    ("audio11.wav", 1.05, 17.05, 0.30),  # L13 utility AI (hold before the question)
    ("audio12.wav", 1.85, 11.05, 0.0),   # L14-15 question + callback
]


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
        raw = decode(INP / name)
        hop = SR // 20
        lv = np.array([np.sqrt(np.mean(raw[k:k + hop] ** 2)) for k in range(0, len(raw) - hop, hop)])
        loud = 20 * np.log10(np.mean(lv[lv >= np.percentile(lv, 80)]) / 32768)
        g = 10 ** ((TARGET_DB - loud) / 20)
        g = min(g, PEAK * 32768 / (np.abs(raw).max() + 1))
        cache[name] = raw * g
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
info = {"file": "videos/gta-npcs/narration-master.wav", "samples": len(y), "durationSec": round(len(y) / SR, 3),
        "speechEndSec": round(speech_end, 3), "tailSec": TAIL, "narrationEdit": edit}
(OUT / "narration-master.json").write_text(json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8")
print(json.dumps({k: v for k, v in info.items() if k != "narrationEdit"}))
for e in edit: print(e)
