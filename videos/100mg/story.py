from pathlib import Path
import numpy as np, subprocess as sp, wave, json, sys, imageio_ffmpeg
ff=imageio_ffmpeg.get_ffmpeg_exe()
def run(*args):
 return sp.check_output([ff,'-v','error','-y',*map(str,args)])
def read(p):
 return np.frombuffer(run('-i',p,'-ar',48000,'-ac',2,'-f','s16le','-'),'<i2').reshape(-1,2).astype(float)
def write(p,x):
 with wave.open(str(p),'wb') as w:
  w.setparams((2,2,48000,0,'NONE','NONE'));w.writeframes(np.clip(x,-32767,32767).astype('<i2').tobytes())
base=Path("src/videos/wifi-100-mega")
track='public/wifi-100-mega/story.wav'
if 'export' in sys.argv:
 run('-i','out/wifi-story-picture.mp4','-i',track,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','faststart','out/wifi-story.mp4')
 run('-i','out/wifi-story.mp4','-vf','scale=540:960','-c:v','libx264','-crf',23,'-preset','veryfast','-c:a','copy','-movflags','faststart','out/wifi-story-preview.mp4')
 sys.exit()
old=read('public/wifi-100-mega/voice.wav')
parts=[]; cues={};n=0
def add(name,src,a,b):
 global n
 v=(read('videos/100mg/audio-v2-'+str(src)+'.ogg') if src else old)[a*1600:b*1600].copy()
 assert len(v)==(b-a)*1600
 if src:
  v*=min(24500/abs(v).max(),np.std(old[1063*1600:2003*1600])/np.std(v))
 v[:320]*=np.linspace(0,1,320)[:,None];v[-480:]*=np.linspace(1,0,480)[:,None]
 cues[name]=n
 print(name,n,round(n/30,2),round(np.std(v)),round(abs(v).max()))
 parts.append(v);n+=b-a
add('hook',0,0,234)
add('talk',1,47,272)
add('clear',2,25,167)
add('binary',3,58,156)
add('tech',0,1063,2003)
add('compare',4,24,264)
add('test',0,2299,2613)
add('end',5,5,163)
cues['duration']=n
print(cues,n/30)
(base/'story.json').write_text(json.dumps(cues,indent=2))
x=np.concatenate(parts)
# Restore the full first word of scene 13, which began just before the old caption.
i=cues['tech']*1600
x[i:i+16*1600]=old[1053*1600:1069*1600]
x[i+16*1600:i+16*1600+160]*=np.linspace(0,1,160)[:,None]
bg=read('public/gta6-npcs/music.wav')[173*1600:173*1600+len(x)]
t=np.arange(len(x))/48000
r=lambda a:np.clip((t-a),0,1)
gain=(.79-.19*(r(cues['tech']/30-1)-r(cues['compare']/30-.5)))*(1-r(n/30-1.3))
x+=bg*gain[:,None]
x[:234*1600]=read('public/wifi-100-mega/hook-b.wav')
for key,s,name,vol in [('talk',.07,'pop-soft',.11),('talk',4.42,'whoosh-short',.11),('talk',6.86,'pop',.07),('clear',.18,'tick',.08),('clear',2.73,'whoosh-short',.1),('binary',1.74,'tick',.09),('tech',.05,'whoosh-short',.11),('tech',12.7,'tick',.08),('tech',19.8,'ding',.05),('compare',1.4,'tick',.1),('compare',3.25,'whoosh-short',.11),('compare',4.06,'tick',.1),('test',2.65,'tick',.1),('test',4.23,'tick',.1),('test',7.5,'tick',.1),('end',.02,'pop-soft',.14),('end',4.26,'ding',.1)]:
 y=read('public/sfx/'+name+'.wav')
 i=cues[key]*1600+round(s*48000)
 l=min(len(y),len(x)-i)
 x[i:i+l]+=y[:l]*vol
print(abs(x).max())
write(track,x)
