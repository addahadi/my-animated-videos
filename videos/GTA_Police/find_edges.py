"""Print speech in/out per clip from RMS loudness (20 ms frames, > -38 dBFS, runs >= 0.12 s)."""
import subprocess, wave, tempfile, os, sys
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parents[2]; INP = Path(__file__).resolve().parent / "inputs"
FF = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"; SR = 48000
def decode(p):
    fd, tmp = tempfile.mkstemp(suffix=".wav"); os.close(fd)
    subprocess.run([str(FF), "-v", "error", "-y", "-i", str(p), "-ac", "1", "-ar", str(SR), tmp], check=True)
    with wave.open(tmp) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
    os.remove(tmp); return x
for f in sorted(INP.glob("*.ogg")):
    x = decode(f) / 32768; n = int(0.02 * SR); fr = len(x) // n
    db = 20 * np.log10(np.sqrt((x[:fr*n].reshape(fr, n) ** 2).mean(1)) + 1e-9)
    on = db > -38; runs = []; i = 0
    while i < fr:
        if on[i]:
            j = i
            while j < fr and on[j]: j += 1
            if j - i >= 6: runs.append((i * 0.02, j * 0.02))
            i = j
        else: i += 1
    print(f.name, round(len(x)/SR, 3), "first", runs[0], "last", runs[-1], "noise", round(np.percentile(db, 10), 1))
