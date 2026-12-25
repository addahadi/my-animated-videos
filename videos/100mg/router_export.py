import subprocess as sp,imageio_ffmpeg as im, pathlib as pl, json
from PIL import Image
ff=im.get_ffmpeg_exe()
def run(*a):
 return sp.check_output([ff,'-v','error','-y',*a])
old='out/wifi-story.mp4'
new='out/wifi-story-router.mp4'
run('-i',old,'-map','0:v','-c:v','copy','-frames:v','165','out/router-start.mp4')
run('-ss','7.8','-i',old,'-map','0:v','-c:v','copy','out/router-end.mp4')
pl.Path('out/router-pieces.txt').write_text('file router-start.mp4\nduration 5.5\nfile wifi-router-insert.mp4\nduration 2.3\nfile router-end.mp4\n')
run('-f','concat','-safe','0','-i','out/router-pieces.txt','-i',old,'-map','0:v:0','-map','1:a:0','-c','copy','-movflags','faststart',new)
sheet=Image.new('RGB',(5*203,3*360))
for i,f in enumerate([155,164,165,169,173,178,187,196,204,209,218,225,233,234,246]):
 raw=run('-ss',str(f/30),'-i',new,'-frames:v','1','-vf','scale=202:360','-pix_fmt','rgb24','-f','rawvideo','-')
 sheet.paste(Image.frombytes('RGB',(202,360),raw),(203*(i%5),360*(i//5)))
sheet.save('out/router-review.jpg',quality=93)
def hashes(p,stream):
 return sp.check_output(['node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe','-v','error','-select_streams',stream,'-show_packets','-show_data_hash','sha256','-show_entries','packet=pts,dts,data_hash','-of','csv=p=0',p]).splitlines()
for stream in ['a','v']:
 a,b=[hashes(p,stream) for p in (old,new)]
 diff=[i for i,(x,y) in enumerate(zip(a,b)) if x!=y]
 print(stream,len(a),len(b),len(diff),diff[:4],diff[-4:])
 assert len(a)==len(b)
 if stream=='a':assert not diff
 else:assert not [i for i in diff if i>234 or (i<165 and i!=0)]
run('-i',new,'-t','10','-vf','scale=540:960','-c:v','libx264','-preset','veryfast','-crf','17','-c:a','copy','-movflags','faststart','out/wifi-router-preview.mp4')
