"""anti-cheat: voice master, captions, timeline and music bed from the 14 original clips (never edited).
Run from anywhere: .venv/Scripts/python.exe videos/anti-cheat/build.py
Word times are spread by word length between measured pauses, so highlights are approximate."""
import json, re, subprocess, wave
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[2]; SRC=ROOT/'out/game-cheating'; PUB=ROOT/'public/anti-cheat'
FF=str(next((Path.home()/'AppData/Roaming/Python/Python313/site-packages/imageio_ffmpeg/binaries').glob('ffmpeg*.exe')))
SR=48000; FPS=30; SPF=SR//FPS
# clip: gap after, role, component, on-screen text, spoken segments (start, end, words; | = caption page, * = key word), events (source seconds)
C={
1:(.12,'hook','Hook','يلعب مليح ولا يغشّ؟',[(2.34,4.03,'هذا راه يلعب مليح | ولا راه *يغشّ؟'),(4.38,6.53,'خصمو مورا *الحيط | وهو ديجا يتبّع فيه')],dict(behind=4.4,track=5.5)),
2:(.25,'question','Hook','كيفاش يشوف مورا الحيط؟',[(1.73,3.95,'لقطة وحدة ما تثبت والو | بصح لوكان راه يغشّ'),(4.21,5.44,'كيفاش يقدر يشوف | مورا *الحيط؟')],dict(proof=1.75,xray=4.1)),
3:(.2,'explain','Ram','X, Y, Z ← RAM',[(1.83,5.20,'في بزاف ألعاب | السيرفر يبعث للبيسي تاعك | بلاصة خصمك بالأرقام'),(5.59,6.33,'*X *Y *Z'),(6.81,8.03,'والبيسي يحطّهم في الـ *RAM'),(8.15,9.64,'الذاكرة لي تخدم | بيها اللعبة')],dict(server=2.4,enemy=3.9,xyz=5.55,send=6.6,ram=7.4,memory=8.15)),
4:(.2,'explain','Hidden','مخبّي في الشاشة، مكتوب في الـRAM',[(2.55,3.99,'اللعبة تشوف بلي | الحيط يغطّيه'),(4.15,4.85,'ما تورّيهولكش'),(5.21,6.51,'يعني خصمك مخبّي | في الشاشة'),(6.69,8.66,'بصح بلاصتو راهي مكتوبة | في الـ *RAM')],dict(cover=3.2,hide=4.2,screen=5.3,ram=6.8)),
5:(.25,'term','Wallhack','Wallhack',[(1.97,3.99,'هنا برنامج الغشّ | يقرا هاذيك الأرقام'),(4.42,5.56,'يحسب وين تجي | في الشاشة'),(5.66,6.87,'ويرسم خصمك | فوق الحيط'),(7.18,8.15,'هاذا هو الـ *Wallhack')],dict(cheat=2.0,read=3.0,calc=4.4,draw=5.65,term=7.4)),
6:(.25,'explain','Fog','Fog of War',[(1.43,1.87,'الحل؟'),(2.24,3.09,'السيرفر *يسكت'),(3.32,5.84,'خصمك مورا الحيط؟ | ما يبعثش بلاصتو ڨاع | للبيسي تاعك'),(6.25,8.05,'الغشّاش يفتّش في الـ RAM | ما يلقى *والو'),(8.46,10.62,'Valorant دارتها | ويسمّوها *Fog~of~War')],dict(shut=2.3,enemy=3.3,nosend=4.3,search=6.2,empty=7.4,valorant=8.4,term=9.7)),
7:(.25,'explain','Early','لازم يوصل شوية قبل',[(.62,2.03,'بصح الكونكسيون | تاخد *وقت'),(2.34,4.04,'لوكان السيرفر يستنّى | حتى يبان خصمك'),(4.46,5.72,'يخرجلك فجأة من والو'),(6.03,7.40,'لازم يبعثهولك | شوية *قبل'),(7.64,9.41,'وفي هاذيك الشوية | الغشّاش يقدر يشوفو')],dict(travel=.7,wait=2.35,popout=4.45,early=6.0,window=7.6,peek=8.5)),
8:(.2,'reveal','Decoy','لاعب ما كاش منو',[(.40,1.54,'مالا بدّلو الخطّة'),(1.99,3.73,'نعطو الغشّاش حاجة | يقراها غير هو'),(4.12,5.98,'Call~of~Duty زادت لاعب | ما كاش *منو'),(6.28,8.84,'ينسخ حركة | اللاعب الحقيقي | ويبان غير *للغشّاش')],dict(plan=.45,give=2.1,cod=4.1,ghost=5.1,copy=6.3,only=7.7)),
9:(.55,'joke','Shoot','يتيري على الهوا',[(.52,1.60,'تخيّل الغشّاش يشوفو يفرح'),(2.06,3.27,'ويتيري على *الهوا!')],dict(happy=.9,shoot=2.15,air=2.75)),
10:(.3,'share','Share','لصاحبك تاع «راه يغشّ!»',[(2.26,4.04,'ابعثها لصاحبك | لي كل ما يقتلوه'),(4.13,5.61,'يقول لي قتلني | راه *يغشّ!')],dict(friend=2.3,shout=4.2)),
11:(.2,'explain','Expose','فضح روحو',[(.26,1.28,'وهنا *يفضح روحو'),(1.41,3.85,'اللاعب العادي ما عندوش علاش | يتبّع واحد ما يشوفوش')],dict(expose=.6,normal=1.4,follow=2.6)),
12:(.3,'payoff','Caught','تكشفو… وتقدر تبلوكيه',[(.13,2.63,'وبهاذ الطريقة | اللعبة *تكشف الغشّاش | وتبلوكيه')],dict(spot=1.1,block=2.0)),
13:(.3,'callback','Verdict','لقطة وحدة ما تكفيش',[(.43,1.76,'دروك نرجعو | للاعب تاعنا'),(2.11,3.16,'يلعب مليح | ولا *يغشّ؟'),(3.49,5.08,'من لقطة وحدة | ما نقدروش نحكمو'),(5.24,7.70,'بصح لوكان يتبّع | واحد ما كاش منو | راه *حصل')],dict(ask=2.1,cant=3.5,ghost=5.25,caught=7.1)),
14:(2.1,'ending','Ending','قالولك غشّاش؟',[(.17,1.86,'ونتا شحال من مرة | قالولك *غشّاش'),(2.24,3.38,'ونتا كنت غير | تلعب *مليح؟')],dict(call=1.2,just=2.2)),
}
script=dict((int(a),b.strip()) for a,b in re.findall(r'^\| (\d+) \| [^|]+\| ([^|]+)\|',(ROOT/'scripts/anti-cheat.md').read_text(encoding='utf-8'),re.M))
def dec(i):
    r=subprocess.run([FF,'-v','error','-nostdin','-i',str(SRC/f'audio_{i}.ogg'),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,'f4').copy()
raw={i:dec(i) for i in C}; IN={i:max(0,C[i][4][0][0]-.08) for i in C}; OUT={i:min(len(raw[i])/SR,C[i][4][-1][1]+.12) for i in C}
def rms(a):
    b=a[:len(a)//2400*2400].reshape(-1,2400); e=np.sqrt((b**2).mean(1)); return np.sqrt((e[e>e.max()*.1]**2).mean())
target=np.median([rms(raw[i][int(IN[i]*SR):int(OUT[i]*SR)]) for i in C])
f=0; scenes=[]; pages=[]; parts=[]; edit=[]
for i,(gap,role,comp,txt,segs,ev) in C.items():
    a,b=IN[i],OUT[i]; x=raw[i][round(a*SR):round(b*SR)].copy(); g=float(np.clip(target/rms(x),.7,1.45)); x*=g
    n=int(SR*.012); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n)
    nf=int(np.ceil(len(x)/SPF+gap*FPS)); s0=f/FPS; at=lambda s:round(s0+s-a,3)
    seg=np.zeros(nf*SPF,'f4'); seg[:len(x)]=x; parts.append(seg); said=[]
    for s,e,txts in segs:
        pp=[p.split() for p in txts.split('|')]; W=[max(2,len(w.strip('*')))+1 for p in pp for w in p]; k=0; T=s; u=(e-s)/sum(W)
        for p in pp:
            ws=[]
            for w in p:
                T2=T+W[k]*u; k+=1; ws.append(dict(text=w.strip('*').replace('~',' '),startMs=round(at(T)*1000),endMs=round(at(T2)*1000),**({'key':True} if w[0]=='*' else {}))); T=T2
            said+= [w['text'] for w in ws]; pages.append(dict(startMs=ws[0]['startMs'],endMs=ws[-1]['endMs'],words=ws))
    events={k2:at(v) for k2,v in ev.items()}; events['voiceEnd']=at(segs[-1][1])
    scenes.append(dict(id=i,startSec=round(s0,4),endSec=round((f+nf)/FPS,4),startFrame=f,endFrame=f+nf,voiceover=' '.join(said),scriptLine=script[i],component=comp,props={},events=events,onScreenText=txt,sfx=[],tool='remotion',role=role))
    edit.append(dict(clip=f'audio_{i}.ogg',sourceIn=round(a,3),sourceOut=round(b,3),outSec=round(s0,4),gainDb=round(20*np.log10(g),2),gapAfter=round((nf*SPF-len(x))/SR,3)))
    f+=nf
v=np.concatenate(parts); DUR=f/FPS
def save(p,a):
    with wave.open(str(p),'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
tmp=ROOT/'videos/anti-cheat/narration-raw.wav'; save(tmp,v)
base='loudnorm=I=-15:TP=-1.5:LRA=11'
m=json.loads(re.findall(r'\{[^{}]+\}',subprocess.run([FF,'-hide_banner','-nostdin','-i',str(tmp),'-af',base+':print_format=json','-f','null','-'],capture_output=True,text=True,check=True).stderr)[-1])
subprocess.run([FF,'-v','error','-nostdin','-y','-i',str(tmp),'-af',base+f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true",'-ar',str(SR),'-ac','1',str(PUB/'voice.wav')],check=True); tmp.unlink()
# original quiet bed, D minor, 100 BPM
N=len(v); t=np.arange(N)/SR; mu=np.zeros(N); beat=.6; hz=lambda k:440*2**((k-69)/12)
ch=[(50,57,65),(46,53,62),(53,60,69),(48,55,64)]; ST={s['id']:s['startSec'] for s in scenes}; EV={s['id']:s['events'] for s in scenes}
def add(at_,x):
    a=int(at_*SR)
    if 0<=a<N: x=x[:N-a]; mu[a:a+len(x)]+=x
b=0; d=np.arange(int(.5*SR))/SR
while b*beat<DUR:
    T=b*beat; c=ch[(b//8)%4]; quiet=EV[9]['happy']+.4<T<ST[11]
    if b%8==0:
        Lx=np.arange(int(8*beat*SR))/SR; env=np.minimum(1,Lx/.6)*np.minimum(1,(8*beat-Lx)/.6); add(T,sum(np.sin(2*np.pi*hz(k)*Lx)+.3*np.sin(2*np.pi*hz(k)*2.003*Lx) for k in c)*env*.10)
    if not quiet:
        if b%2==0: add(T,np.sin(2*np.pi*(46*d+6*(1-np.exp(-d*28))))*np.exp(-d*10)*.5)
        add(T,np.sin(2*np.pi*hz(c[b%3]+12)*d)*np.exp(-d*10)*.2); add(T+beat*.75,np.sin(2*np.pi*hz(c[(b+2)%3]+12)*d)*np.exp(-d*14)*.12)
    b+=1
mu*=np.minimum(1,t/.4)*np.clip((DUR-t)/1.6,0,1)
with wave.open(str(PUB/'voice.wav')) as w: vv=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
mu*=rms(vv)*10**(-21/20)/np.sqrt((mu**2).mean()); save(PUB/'music.wav',mu)
tl=dict(fps=FPS,width=1080,height=1920,durationSec=round(DUR,4),durationFrames=f,audioFile='public/anti-cheat/voice.wav',style='world',narrationEdit=edit,scenes=scenes)
for p in (ROOT/'plans/anti-cheat-timeline.json',ROOT/'src/videos/anti-cheat/timeline.json'): p.write_text(json.dumps(tl,ensure_ascii=False,indent=1),encoding='utf-8')
(ROOT/'src/videos/anti-cheat/captions.json').write_text(json.dumps(dict(pages=pages),ensure_ascii=False),encoding='utf-8')
ts=lambda ms:f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
(PUB/'captions.srt').write_text('\n'.join(f"{i+1}\n{ts(p['startMs'])} --> {ts(p['endMs'])}\n{' '.join(w['text'] for w in p['words'])}\n" for i,p in enumerate(pages)),encoding='utf-8')
assert all(x['endFrame']==y['startFrame'] for x,y in zip(scenes,scenes[1:])) and abs(len(vv)-N)<SPF and all(p['startMs']<=q['startMs'] for p,q in zip(pages,pages[1:]))
print('dur',DUR,'frames',f,'peak dB',round(20*np.log10(abs(vv).max()),2),'in LUFS',m['input_i'])
for s,e in zip(scenes,edit): print(s['id'],s['startSec'],s['endSec'],e['gainDb'],s['events'])
