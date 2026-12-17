"""Synthesize the music bed for gta6-npcs (numpy only, no downloads).

Original track, C major, 104 BPM, light "city" groove on the timeline's sections:
  hook pulse -> groove from the camera test -> cut to silence on the lag stutter (scene 4) and on the
  0.35 s hold before the culling payoff -> groove through the three tricks -> thin bed under the share card,
  the comment prompt and the save frame -> resolve and fade.
Mixed ~20 dB under the voice (RMS) and baked, so Remotion plays it at volume 1.
Run from the workspace root: .venv/Scripts/python.exe -I videos/gta-npcs/make_audio.py
"""
import json, wave
from pathlib import Path
import numpy as np

SR = 48000
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "public" / "gta6-npcs"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(77)

TL = json.loads((ROOT / "plans/gta6-npcs-timeline.json").read_text(encoding="utf-8"))
DUR = TL["durationSec"]
N = int(round(DUR * SR))
BEAT = 60 / 104
EV = {sc["id"]: sc for sc in TL["scenes"]}
DROP = EV[2]["startSec"]
DARK = [(EV[4]["startSec"], EV[5]["startSec"])]
SILENT = [(EV[4]["events"]["stutter"], EV[4]["events"]["lagStamp"] + 0.1), (EV[6]["startSec"] - 0.4, EV[6]["startSec"])]
THIN = [(EV[10]["startSec"], EV[11]["startSec"]), (EV[14]["startSec"], EV[15]["startSec"])]
CTA_IN = EV[16]["startSec"]
IMPACTS = [(EV[4]["events"]["ms100"], 0.55), (EV[4]["events"]["lagStamp"], 0.45), (EV[6]["events"]["buildAhead"], 0.4),
           (EV[9]["events"]["result"], 0.6), (EV[11]["startSec"], 0.35), (EV[13]["events"]["gunshot"], 0.5)]


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(d):
    return np.arange(int(SR * d)) / SR


def lowpass(sig, fc):
    f = np.fft.rfftfreq(len(sig), 1 / SR)
    return np.fft.irfft(np.fft.rfft(sig) / np.sqrt(1 + (f / fc) ** 4), len(sig))


def highpass(sig, fc):
    f = np.fft.rfftfreq(len(sig), 1 / SR)
    return np.fft.irfft(np.fft.rfft(sig) * (1 - 1 / np.sqrt(1 + (f / fc) ** 4)), len(sig))


def add(buf, at, sig, gain=1.0):
    i = int(round(at * SR))
    if i >= len(buf) or i + len(sig) <= 0:
        return
    j = min(len(buf), i + len(sig))
    buf[max(i, 0):j] += gain * sig[max(0, -i):j - i]


def env(n, a=0.005, r=0.2):
    x = np.arange(n) / SR
    return np.clip(x / a, 0, 1) * np.exp(-x / r)


def kick():
    x = tt(0.35)
    f = 48 + 90 * np.exp(-x * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(x), 0.002, 0.12)


def hat(open_=False):
    x = tt(0.18 if open_ else 0.05)
    return highpass(rng.standard_normal(len(x)), 7000) * env(len(x), 0.001, 0.06 if open_ else 0.015)


def bass(note, d):
    x = tt(d)
    f = midi(note)
    s = 0.7 * np.sin(2 * np.pi * f * x) + 0.3 * np.sign(np.sin(2 * np.pi * f * x)) * 0.5
    return lowpass(s, 300) * env(len(x), 0.004, d * 0.6)


def pad(notes, d, fc=1400):
    x = tt(d)
    s = sum(np.sin(2 * np.pi * midi(n) * x * (1 + k * 0.003)) for n in notes for k in (-1, 1))
    a = np.minimum(1, np.minimum(x / 0.4, (d - x) / 0.5).clip(0))
    return lowpass(s, fc) * a / (2 * len(notes))


def pluck(note, d=0.3):
    x = tt(d)
    f = midi(note)
    s = np.sign(np.sin(2 * np.pi * f * x)) * 0.5 + np.sin(2 * np.pi * 2 * f * x) * 0.3
    return lowpass(s, 2200) * env(len(x), 0.002, 0.09)


def riser(d):
    x = tt(d)
    n = rng.standard_normal(len(x))
    out = np.zeros_like(n)
    for k in range(8):  # sweep a band upward in chunks
        a, b = k * len(x) // 8, (k + 1) * len(x) // 8
        out[a:b] = highpass(lowpass(n[a:b], 800 * 2 ** (k * 0.5)), 300 * 2 ** (k * 0.5))
    return out * (x / d) ** 2


def impact():
    x = tt(1.2)
    return (np.sin(2 * np.pi * 45 * x) * env(len(x), 0.002, 0.35) + lowpass(rng.standard_normal(len(x)), 900) * env(len(x), 0.001, 0.08))


# chord loop: C - Am - F - G (one bar each); darker Am - Bb under the overload
PROG = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])]
DARKC = [(45, [57, 60, 64]), (46, [58, 62, 65])]
ARP = [72, 76, 79, 76, 72, 79, 77, 76]

mus = np.zeros(N)
bar = 4 * BEAT


def inside(t, spans):
    return any(a <= t < b for a, b in spans)


t = 0.0
while t < DROP - 0.05:
    add(mus, t, lowpass(bass(48, BEAT / 2), 200), 0.5)
    add(mus, t + BEAT / 4, hat(), 0.12)
    t += BEAT / 2
add(mus, 0.0, pad([60, 64, 67], DROP, 800), 0.32)
add(mus, max(0.0, DROP - 1.2), riser(1.2), 0.18)
add(mus, DROP, impact(), 0.45)

b0, k = DROP, 0
while b0 < CTA_IN:
    dark = inside(b0, DARK)
    thin = inside(b0, THIN)
    root, chord = DARKC[k % 2] if dark else PROG[k % 4]
    plen = min(bar, CTA_IN - b0)
    add(mus, b0, pad(chord, plen, 900 if dark else 1700), 0.32 if thin else 0.42)
    for s in range(8):
        ts = b0 + s * BEAT / 2
        if ts >= CTA_IN:
            continue
        if not thin:
            if s % 2 == 0:
                add(mus, ts, bass(root - 12 if root > 44 else root, BEAT / 2), 0.5)
            if s in (0, 4) or (s == 7 and dark):
                add(mus, ts, kick(), 0.5)
            if not dark and s in (1, 3, 6):
                add(mus, ts, pluck(ARP[s]), 0.1)
        add(mus, ts + BEAT / 4 if s % 2 else ts, hat(s == 6), 0.09 if thin else 0.13)
        if dark:
            add(mus, ts, pluck(ARP[s] - 12), 0.14)
        if thin and s % 2 == 0:
            add(mus, ts, pluck([72, 76, 79, 84][s // 2]), 0.08)
    b0 += bar
    k += 1

for a0, a1 in SILENT:
    i0, i1 = int(a0 * SR), int(a1 * SR)
    f = int(0.06 * SR)
    mus[i0:i0 + f] *= np.linspace(1, 0, f)
    mus[i0 + f:i1] = 0
    mus[i1:i1 + f] *= np.linspace(0, 1, f)
for at, g in IMPACTS:
    add(mus, at - 0.03, impact(), g)

add(mus, CTA_IN, pad([60, 64, 67, 72], DUR - CTA_IN, 1700), 0.45)
add(mus, CTA_IN, bass(36, 2.0), 0.45)
for i, n in enumerate([72, 76, 79, 84, 79, 76]):
    add(mus, CTA_IN + i * BEAT / 2, pluck(n), 0.11)

fi = int(0.05 * SR)
mus[:fi] *= np.linspace(0.4, 1, fi)
fo = int(1.0 * SR)
mus[-fo:] *= np.linspace(1, 0, fo) ** 1.5


def rms(x):
    return np.sqrt((x ** 2).mean())


# Level: ~20 dB under the voice's speech RMS
with wave.open(str(HERE / "narration-master.wav")) as w:
    voice = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
v_rms = rms(voice[np.abs(voice) > 0.01])
mus *= (v_rms * 10 ** (-20 / 20)) / rms(mus[: int(CTA_IN * SR)])
peak = np.abs(mus).max()
if peak > 0.5:
    mus *= 0.5 / peak


def write(path, x):
    y = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())


write(OUT / "music.wav", mus)
print(json.dumps({"music": str(OUT / "music.wav"), "durationSec": len(mus) / SR,
                  "musicRmsDb": float(round(20 * np.log10(rms(mus)), 1)), "voiceRmsDb": float(round(20 * np.log10(v_rms), 1))}, indent=1))
