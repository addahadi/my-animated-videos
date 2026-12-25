"""Measure candidate landmarks from the same recording used by the challenge.
The numeric labels are short lookup IDs in this teaching example.
"""
from pathlib import Path
import json, wave
import numpy as np
from PIL import Image

folder = Path('public/shazam')
with wave.open(str(folder/'birthday.wav')) as w:
    rate = w.getframerate()
    pcm = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2') / 32768
clip = pcm[3*rate:6*rate]
# 100 ms Hann window, 10 ms hop, plotted 0–1200 Hz.
size = rate//10
hop = rate//100
def spectrum(audio):
    windows = np.lib.stride_tricks.sliding_window_view(np.pad(audio, size//2), size)[::hop]
    return abs(np.fft.rfft(windows * np.hanning(size)))[:, :121].T

spec = spectrum(clip)
contrast = np.clip((20*np.log10(np.maximum(spec/spec.max(),1e-5))+48)/48,0,1)
palette = np.array([[34,43,68],[38,54,80],[44,86,117],[67,149,172],[129,225,200],[245,255,248]])
rgb = np.stack([np.interp(contrast[::-1],np.linspace(0,1,6),c) for c in palette.T],axis=-1)
Image.fromarray(rgb.astype('uint8')).resize((1200,820), Image.Resampling.BICUBIC).save(folder/'landmarks.png')

def peak(field, time, hz):
    r = hz//10
    c = int(time*100)
    band = field[r-3:r+4,c:c+9]
    y,x = np.unravel_index(band.argmax(),band.shape)
    return dict(t=round((c+int(x))/100,2),hz=10*(r-3+int(y)))

# Prefer separated peaks for phone legibility. Bin their anchors to 100 ms.
choices = [(0,390),(.5,440),(1,780),(1.5,590),(2,520),(2.5,390)]
def landmarks(field,offset):
    return [peak(field,t+offset,hz) for t,hz in choices]
points = landmarks(spec,0)
print(points)
print(landmarks(spectrum(pcm),3))
def fingerprints(points):
    for a,b in zip(points, points[1:]):
        dt = round(b['t']-a['t'],1)
        key = a['hz'], b['hz'], dt
        yield key, round(np.floor(a['t']*10)/10,1)

catalog = dict(fingerprints(landmarks(spectrum(pcm),3)))
codes=[]
for key,t in fingerprints(points):
    assert round(catalog[key]-t,2)==3
    code = sorted(catalog).index(key)+1
    codes.append(dict(id=code,t=t,track=catalog[key],delta=key[2]))
print(codes)
Path('src/videos/shazam/pairs.json').write_text(json.dumps(dict(points=points,codes=codes),indent=2))
