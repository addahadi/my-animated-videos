"""Remove steady background noise (low rumble, 50 Hz hum, room hiss) from the gta6-npcs recordings.

Reads videos/gta-npcs/audioN.ogg (never modified) and writes videos/gta-npcs/clean/audioN.wav (48 kHz mono).
Method, numpy only: STFT spectral gating. A noise profile is taken per clip from its quietest 20% of
frames (the room between phrases), any bin that doesn't rise clearly above it is turned down by up to
REDUCE_DB, the mask is smoothed in time and frequency to avoid "musical noise", and everything under
70 Hz (rumble) is removed. Voice is untouched where it is louder than the noise. Run from the workspace root:
  .venv/Scripts/python.exe -I videos/gta-npcs/denoise.py
"""
import subprocess, wave, tempfile, os
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
FFMPEG = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
SR, N, HOP = 48000, 2048, 512
REDUCE_DB, N_STD = 20.0, 1.5


def decode(path):
    fd, tmp = tempfile.mkstemp(suffix=".wav"); os.close(fd)
    try:
        subprocess.run([str(FFMPEG), "-v", "error", "-y", "-i", str(path), "-ac", "1", "-ar", str(SR), tmp], check=True)
        with wave.open(tmp) as w:
            return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    finally:
        os.remove(tmp)


def stft(x):
    win = np.hanning(N).astype(np.float32)
    pad = np.concatenate([np.zeros(N), x, np.zeros(N)]).astype(np.float32)
    frames = np.lib.stride_tricks.sliding_window_view(pad, N)[::HOP] * win
    return np.fft.rfft(frames, axis=1), win, len(pad)


def istft(S, win, n_pad, n_out):
    frames = np.fft.irfft(S, n=N, axis=1) * win
    y = np.zeros(n_pad, np.float32); wsum = np.zeros(n_pad, np.float32)
    for i, fr in enumerate(frames):
        y[i * HOP:i * HOP + N] += fr; wsum[i * HOP:i * HOP + N] += win ** 2
    y /= np.maximum(wsum, 1e-6)
    return y[N:N + n_out]


def smooth(m, ft=2, tt=3):
    k = np.ones(2 * ft + 1) / (2 * ft + 1)
    m = np.apply_along_axis(lambda r: np.convolve(r, k, "same"), 1, m)
    k = np.ones(2 * tt + 1) / (2 * tt + 1)
    return np.apply_along_axis(lambda c: np.convolve(c, k, "same"), 0, m)


def clean(x):
    S, win, n_pad = stft(x)
    mag = np.abs(S); db = 20 * np.log10(mag + 1e-10)
    energy = db.mean(axis=1)
    real = energy > -120                                   # skip the zero padding at both ends
    quiet = real & (energy <= np.percentile(energy[real], 20))
    thresh = db[quiet].mean(axis=0) + N_STD * db[quiet].std(axis=0)
    mask = smooth((db > thresh).astype(np.float32))
    floor = 10 ** (-REDUCE_DB / 20)
    gain = floor + (1 - floor) * mask
    fr = np.fft.rfftfreq(N, 1 / SR)
    gain *= np.clip((fr - 50) / 30, 0, 1)[None, :]        # high-pass: 0 under 50 Hz, full from 80 Hz
    return istft(S * gain, win, n_pad, len(x)), quiet


def rms_db(v):
    return 20 * np.log10(np.sqrt(np.mean(v ** 2)) + 1e-9)


(HERE / "clean").mkdir(exist_ok=True)
for i in range(1, 13):
    x = decode(HERE / f"audio{i}.ogg")
    y, _ = clean(x)
    hop = SR // 20
    lv = np.array([rms_db(x[k:k + hop]) for k in range(0, len(x) - hop, hop)])
    lo = lv <= np.percentile(lv, 15); hi = lv >= np.percentile(lv, 80)
    ly = np.array([rms_db(y[k:k + hop]) for k in range(0, len(y) - hop, hop)])
    print(f"audio{i}: noise {lv[lo].mean():.0f} -> {ly[lo].mean():.0f} dB | voice {lv[hi].mean():.0f} -> {ly[hi].mean():.0f} dB")
    out = np.clip(y * 32767, -32768, 32767).astype(np.int16)
    with wave.open(str(HERE / "clean" / f"audio{i}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
