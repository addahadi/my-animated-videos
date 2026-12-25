import subprocess as sp,wave, numpy as np, pathlib as pl,sys
from PIL import Image
d=pl.Path("out")
import imageio_ffmpeg
ff=imageio_ffmpeg.get_ffmpeg_exe()
def run(*args):
 return sp.check_output([ff,'-loglevel','error','-y',*map(str,args)])
head=d/'wifi-b-synced.mp4'
old=d/'wifi-100-mega.mp4'
if 'review' in sys.argv:
 frames=[0,6,36,80,94,109,135,159,179,192,209,224,233,234,254]
 sheet=Image.new('RGB',(950,1014))
 for j,f in enumerate(frames):
  raw=run('-ss',f/30,'-i',head,'-frames:v',1,'-vf','scale=190:338','-pix_fmt','rgb24','-f','rawvideo','-')
  sheet.paste(Image.frombytes('RGB',(190,338),raw),(190*(j%5),338*(j//5)))
 sheet.save('out/hook-b-review.jpg',quality=93)
 sys.exit()
def pcm(file,mono=False):
 return np.frombuffer(run('-i',file,'-ar',48000,'-ac',1 if mono else 2,'-f','s16le','-'),'<i2').reshape(-1,1 if mono else 2).astype(float)
cut=234*1600
src=pl.Path("videos/100mg/hook-b.ogg")
x=pcm(old)[86*1600:].copy()
x[:cut]=pcm('public/gta6-npcs/music.wav')[173*1600:173*1600+cut]*.79
x[:31200]*=np.linspace(0,1,31200)[:,None]
for when,name,level in [(.03,'pop-soft',.14),(1.28,'tick',.12),(2.58,'pop',.11),(2.99,'whoosh-short',.12),(3.43,'tick',.11),(4.14,'tick',.1),(4.7,'ding',.085),(5.55,'whoosh-short',.12),(7.25,'tick',.12)]:
 s=pcm('public/sfx/'+name+'.wav');i=int(when*48000);n=min(len(s),cut-i);x[i:i+n]+=s[:n]*level
if src.exists():
 v=pcm(src,True)
 start,end=np.where(abs(v[:,0])>500)[0][[0,-1]]
 v=v[round(.59*48000):round(8.18*48000)]
 print('take length',len(v)/48000)
 assert len(v)<=cut
 ref=pcm('public/wifi-100-mega/voice.wav',True)[:cut]
 v*=min(28000/abs(v).max(),np.std(ref)/np.std(v))
 x[:len(v)]+=v
assert src.exists()
name='wifi-hook-b'
x[cut-480:cut]*=np.linspace(1,0,480)[:,None]
x[cut:cut+240]*=np.linspace(0,1,240)[:,None]
print('peak',abs(x[:cut]).max())
with wave.open('public/wifi-100-mega/hook-b.wav','wb') as w:
 w.setparams((2,2,48000,0,'NONE','NONE'));w.writeframes(np.clip(x[:cut],-32768,32767).astype('<i2').tobytes())
if 'mix' in sys.argv:sys.exit()
with wave.open('out/wifi-b-audio.wav','wb') as w:
 w.setparams((2,2,48000,0,'NONE','NONE'));w.writeframes(np.clip(x[:2759*1600],-32768,32767).astype('<i2').tobytes())
run('-ss','16.166667','-i',old,'-map','0:v','-c','copy','out/wifi-b-tail.mp4')
(d/'wifi-b-list.txt').write_text('file wifi-b-synced.mp4\nfile wifi-b-tail.mp4\n')
run('-f','concat','-safe',0,'-i','out/wifi-b-list.txt','-i','out/wifi-b-audio.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','faststart',d/(name+'.mp4'))
run('-i',d/(name+'.mp4'),'-t',13,'-vf','scale=540:960','-c:v','libx264','-preset','veryfast','-crf',20,'-c:a','copy',d/(name+'-preview.mp4'))


