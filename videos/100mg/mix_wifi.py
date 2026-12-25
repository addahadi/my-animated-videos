import numpy as np, wave, json, pathlib, subprocess, sys
root=pathlib.Path('out')
t=json.loads(pathlib.Path('plans/wifi-100-mega-timeline.json').read_text('utf8'))
def pcm(path):
 with wave.open(str(path)) as a:
  assert a.getframerate()==48000 and a.getsampwidth()==2
  return np.frombuffer(a.readframes(a.getnframes()),'<i2').reshape(-1,a.getnchannels()).astype(float)
x=np.repeat(pcm(t['audioFile']),2,axis=1)
assert len(x)==t['durationInFrames']*1600
for c in t['scenes']:
 for fx in c['sfx']:
  name,delay={'tick':('tick',0),'plug':('lock',3.5),'slide':('whoosh-short',1)}[fx]
  i=c['startFrame']*1600+int(48000*delay)
  s=pcm('public/sfx/'+name+'.wav')
  print(name,i/48000)
  x[i:i+len(s)]+=.12*s
# Match the cue used by GTA NPC V2, with gentle fades and a quieter lesson.
bg=pcm('public/gta6-npcs/music.wav')[87*1600:87*1600+len(x)]
def ramp(a,b):
 z=np.clip((np.arange(len(x))/48000-t['scenes'][a-1]['startSec'])/(t['scenes'][b-1]['startSec']-t['scenes'][a-1]['startSec']),0,1)
 return .5-.5*np.cos(np.pi*z)
gain=(.79-.19*(ramp(12,13)-ramp(20,21)))
gain*=np.clip(np.arange(len(x))/(48000*.65),0,1)*np.clip((len(x)-np.arange(len(x)))/(48000*1.45),0,1)
bg*=gain[:,None]
print('music vs voice dB',round(10*np.log10(np.mean(bg**2)/np.mean(x**2)),2))
x+=bg
print('peak',np.max(abs(x)))
with wave.open(str(root/'wifi-100-mega-mix.wav'),'wb') as w:
 w.setparams((2,2,48000,0,'NONE','NONE'));w.writeframes(np.clip(np.round(x),-32768,32767).astype('<i2').tobytes())
if len(sys.argv)>1:
 src=pathlib.Path(sys.argv[1])
 subprocess.run(['node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe','-v','error','-y','-i',str(src),'-i',str(root/'wifi-100-mega-mix.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',str(root/'wifi-100-mega.mp4')],check=True)





