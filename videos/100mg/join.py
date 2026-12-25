from pathlib import Path
import sys,subprocess as sp,imageio_ffmpeg as im, json
from PIL import Image
ff=im.get_ffmpeg_exe()
def run(*args):
 return sp.check_output([ff,'-v','error','-y',*map(str,args)])
def review(name,frames):
 sheet=Image.new('RGB',(190*5,338*((len(frames)+4)//5)))
 for i,f in enumerate(frames):
  raw=run('-ss',f/30,'-i',f'out/wifi-{name}.mp4','-frames:v',1,'-vf','scale=190:338','-pix_fmt','rgb24','-f','rawvideo','-')
  sheet.paste(Image.frombytes('RGB',(190,338),raw),(190*(i%5),338*(i//5)))
 sheet.save('out/story-'+name+'.jpg',quality=90)
if 'intro' in sys.argv:
 run('-i','out/wifi-b-synced.mp4','-frames:v','234','-an','-c:v','libx264','-preset','veryfast','-crf','13','-pix_fmt','yuv420p','-video_track_timescale','90000','out/wifi-opener.mp4')
 review('lesson',[9,116,223,352,449,505,601,713,859,928])
elif 'talk' in sys.argv:
 review('talk',[1,46,86,133,167,202,218,232,287,318,348,366,397,430,461])
else:
 pieces=['opener','talk','lesson','payoff']
 for name,n in zip(pieces,[234,465,940,712]):
  probe=json.loads(sp.check_output(['node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe','-v','error','-show_entries','stream=nb_frames,time_base','-of','json',f'out/wifi-{name}.mp4']))['streams'][0]
  print(name,probe)
  assert int(probe['nb_frames'])==n and probe['time_base']=='1/90000'
 Path('out/story-list.txt').write_text(''.join(f'file wifi-{p}.mp4\n' for p in pieces))
 run('-f','concat','-safe','0','-i','out/story-list.txt','-c:v','copy','out/wifi-story-picture.mp4')
 sp.run([sys.executable,'videos/100mg/story.py','export'],check=True)
 review('payoff',[0,44,90,120,140,164,207,247,321,389,449,505,545,570,612,642,667,682,690,710])
 review('story',[0,6,233,234,698,699,1638,1639,2193,2350])


