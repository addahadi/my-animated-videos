import imageio_ffmpeg as ff,subprocess as sp,json
from pathlib import Path
import numpy as np
import wave
import argparse
args=argparse.ArgumentParser()
args.add_argument('--v2',action='store_true')
v2=args.parse_args().v2
f=ff.get_ffmpeg_exe()
def run(*args):
    sp.run([f,'-loglevel','error','-y',*args],check=True)
def check(path):
    streams=json.loads(sp.check_output(['node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,avg_frame_rate,duration','-of','json',path]))['streams']
    print(path,streams)
    v,a=streams
    assert v['codec_name']=='h264' and v['avg_frame_rate']=='30/1' and v['nb_frames']=='2222'
    assert a['codec_name']=='aac' and abs(float(v['duration'])-float(a['duration']))<1/30
    assert v['height']==v['width']*16/9
    pcm=np.frombuffer(sp.check_output([f,'-v','error','-i',path,'-vn','-ar','48000','-ac','1','-f','f32le','-']),dtype='<f4')
    def wav(name):
        with wave.open(f'public/shazam/{name}.wav') as w:
            return np.frombuffer(w.readframes(w.getnframes()),dtype='<i2')/32768
    expected=wav('guide')+wav('cues')*.63
    for start,end in [(0,77),(77,167),(167,439),(439,529),(529,2132),(2132,2222)]:
        a,b=start*1600,end*1600
        corr=np.corrcoef(expected[a:b],pcm[a:b])[0,1]
        print(start,end,round(corr,4))
        assert corr>.95
# Mix from the source samples to avoid encoder offset in the Remotion soundtrack.
Path('out/shazam-plan').mkdir(parents=True,exist_ok=True)
base='out/shazam-v2' if v2 else 'out/shazam'
master=base+'.mp4'
run('-i',master,'-i','public/shazam/guide.wav','-i','public/shazam/cues.wav','-filter_complex','[2:a]volume=0.63[m];[1:a][m]amix=inputs=2:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','out/shazam-plan/web.mp4')
check('out/shazam-plan/web.mp4')
Path('out/shazam-plan/web.mp4').replace(master)
preview=base+'-preview.mp4'
run('-i',master,'-vf','scale=540:960:flags=lanczos','-c:v','libx264','-preset','veryfast','-crf','20','-c:a','copy','-movflags','+faststart',preview)
check(preview)
run('-ss','2.67','-i',master,'-frames:v','1',base+'-cover.png')
if v2:
    run('-ss',str(707/30),'-i',preview,'-t',str((2061-707)/30),'-c:v','libx264',
        '-preset','veryfast','-crf','18','-c:a','aac','-movflags','+faststart',base+'-explanation.mp4')

