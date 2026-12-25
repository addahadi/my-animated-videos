"""Run from the workspace root. Rebuild the local recording, chart and voice guide."""
from pathlib import Path
import json, wave, subprocess
import numpy as np
from PIL import Image
import imageio_ffmpeg

src=Path('src/videos/shazam')
assets=Path('public/shazam')
plan=json.loads((src/'timeline.json').read_text(encoding='utf-8-sig'))
rate=48000
spf=rate//plan['fps']
length=plan['durationInFrames']
cursor=0
for scene in plan['scenes']:
    assert scene['startFrame']==cursor
    for key in ('start','end'):
        assert round(scene[key+'Sec']*plan['fps'])==scene[key+'Frame']
    cursor=scene['endFrame']
assert cursor==length
voice=bytearray(length*spf*2)
for clip in plan['voiceEdits']:
    raw=subprocess.check_output([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-i',clip['source'],'-ar',str(rate),'-ac','1','-f','s16le','-'])
    voice[clip['startFrame']*spf*2:clip['endFrame']*spf*2]=raw[clip['inFrame']*spf*2:clip['outFrame']*spf*2]
assert len(voice)==length*spf*2
def wav(name,data):
    with wave.open(str(assets/name),'wb') as w:
        w.setparams((1,2,rate,0,'NONE',''))
        w.writeframes(data)
if (assets/'guide.wav').exists():
    with wave.open(str(assets/'guide.wav')) as w:
        assert w.readframes(w.getnframes())==voice
else:
    wav('guide.wav',voice)

# Original double-course plucked-string arrangement, 120 bpm.
track=np.zeros(12*rate)
rng=np.random.default_rng(42)
def pick(at,note,level,duration):
    i=round(at*rate)
    t=np.arange(min(round(duration*rate),len(track)-i))/rate
    hz=440*2**((note-69)/12)
    env=(1-np.exp(-t*550))*np.minimum(1,(duration-t)*14)
    for k,g in enumerate([1,.56,.24,.15,.11,.04,.05,.025],1):
        phase=2*np.pi*hz*k*(t+.00006*(1-np.exp(-t*80)))
        track[i:i+len(t)]+=level*g*env*np.exp(-(2.3+k*.86)*t)*(np.sin(phase)+.55*np.sin(phase*1.003))
    track[i:i+len(t)]+=level*.06*env*rng.normal(size=len(t))*np.exp(-90*t)
onsets=[0,.36,.50,1,1.5,2]
for j,melody in enumerate([[67,67,69,67,72,71],[67,67,69,67,74,72],[67,67,79,76,72,71,69],[77,77,76,72,74,72]]):
    for pos,note in zip(onsets+[2.5],melody):
        pick(j*3+pos,note,.76 if pos==.36 else 1, .145 if pos==.36 else .9)
    for pos,bass in zip([.5,2],[[48,43],[43,48],[48,41],[43,48]][j]):
        pick(j*3+pos,bass,.45,.95)
        pick(j*3+pos+.02,bass+7,.26,.7)
        pick(j*3+pos+.49,bass+19,.17,.4)
for delay,gain in [(.067,.12),(.107,.09),(.193,.06)]:
    d=int(rate*delay)
    track[d:]+=track[:-d]*gain
track=np.tanh(track*.68)*.62
pcm=(track*32767).astype('<i2')
wav('birthday.wav',pcm.tobytes())
sample=pcm[rate*3:rate*6].astype(float)/32768
mix=np.zeros(length*spf)
for win in plan['music']['windows']:
    mix[win['startFrame']*spf:win['endFrame']*spf]=sample
for scene,event,name in [(3,1,'whoosh-short'),(10,1,'tick'),(16,2,'lock')]:
    i=plan['scenes'][scene-1]['props']['events'][event]*spf
    raw=subprocess.check_output([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-i',f'public/sfx/{name}.wav','-ar',str(rate),'-ac','1','-f','f32le','-'])
    fx=np.frombuffer(raw,dtype='<f4')
    mix[i:i+len(fx)]+=.065*fx
wav('cues.wav',(mix*32767).astype('<i2').tobytes())

frames=np.lib.stride_tricks.sliding_window_view(np.pad(sample,1024),2048)[::256]
spec=np.abs(np.fft.rfft(frames*np.hanning(2048)))[:,:96].T
db=20*np.log10(np.maximum(spec/spec.max(),1e-6))
val=np.clip((db[::-1]+55)/55,0,1)
palette=np.array([[34,43,68],[42,68,101],[57,119,150],[129,225,200],[255,248,198]])
rgb=np.stack([np.interp(val,np.linspace(0,1,5),c) for c in palette.T],axis=-1)
Image.fromarray(rgb.astype('uint8')).resize((660,440),Image.Resampling.BILINEAR).save(assets/'spectrum.png')
peaks=[]
for start in [.5,1.5]:
    col=round(start*rate/256)
    y,x=np.unravel_index(spec[13:33,col:col+20].argmax(),(20,20))
    peaks.append(dict(time=(x+col)*256/rate,hz=round((y+13)*rate/2048),height=(y+13.5)/96))
def bars(data):
    v=np.array([np.max(np.abs(a)) for a in np.array_split(data,96)])
    return (v/v.max()).round(3).tolist()
(src/'signal.json').write_text(json.dumps(dict(sample=bars(sample),track=bars(track),peaks=peaks,onsets=onsets)))
print(peaks)
