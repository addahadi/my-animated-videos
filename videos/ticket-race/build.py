"""last-ticket: voice master, captions, timeline and music bed, all from the 12 original clips (never edited).
Run from the workspace root: .venv/Scripts/python.exe videos/ticket-race/build.py
"""
import json, re, subprocess, wave
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[2]; HERE=ROOT/'videos/ticket-race'; PUB=ROOT/'public/last-ticket'
FF=str(next((Path.home()/'AppData/Roaming/Python/Python313/site-packages/imageio_ffmpeg/binaries').glob('ffmpeg*.exe')))
SR=48000; FPS=30; SPF=SR//FPS
# clip: (source in, speech end, source out, gap after, role, component, on-screen text, captions "word@source_seconds | page break", events)
C={
1:(1.77,6.30,6.40,.25,'hook','Hook','آخر تذكرة · شكون يدّيها؟','بقات@1.85 تذكرة@2.26 وحدة@2.66 | لماتش@3.02 الجزائر…@3.26 | زوج@3.78 ضغطو@4.2 «شراء»@4.52 | في@4.76 نفس@4.94 الوقت@5.2 | شكون@5.62 يدّيها؟@5.9',dict(phones=3.5,press=4.5,question=5.5)),
2:(2.37,5.49,5.59,.25,'open loop','Hook','تتباع للزوج؟','تقولّي@2.45 لي@2.7 ضغط@2.86 | هو@3.12 الأول؟@3.25 | استنّى…@3.88 | بالاك@4.54 تتباع@4.78 للزوج!@5.06',dict(first=2.75,wait=3.85,split=4.7)),
3:(1.60,7.42,7.52,.2,'explain','Ask','أمين: كاين؟ 1','شوف@1.68 أمين@1.94 | يضغط@2.44 «شراء»@2.72 | والسيت@3.06 يسأل@3.4 | قاعدة@3.62 البيانات@4.06 | مازال@4.6 كاين@4.9 تذاكر؟@5.2 | تقولّو:@5.89 إيه@6.2 | بقات@6.44 وحدة@6.66',dict(show=1.7,press=2.4,db=3.4,ask=4.5,answer=6.05,one=6.4)),
4:(1.93,7.26,7.36,.2,'explain','Ask','ياسين: كاين؟ 1','وقبل@2.01 ما@2.24 | تتنقّص@2.38 التذكرة@2.7 | يدخل@3.14 ياسين@3.6 | ويسأل@4.02 نفس@4.36 السؤال@4.54 | وتجاوبو@5.16 نفس@5.5 الجواب@5.78 | إيه@6.18 بقات@6.44 وحدة@6.7',dict(still=2.25,show=3.05,ask=4.1,answer=6.0,one=6.4)),
5:(2.05,7.57,7.67,.6,'aha','DoubleSale','زوج تذاكر، كرسي واحد','أمين@2.13 شرى@2.4 | وياسين@2.73 شرى@3.4 | زوج@3.7 خلّصو@4.05 | والكرسي@4.73 واحد@5.05 برك@5.38 | تخيّلهم@5.91 كي@6.25 يتلاقاو@6.42 | في@6.74 الستاد!@6.9',dict(buyA=2.3,buyY=3.3,paid=3.75,seat=4.6,meet=5.85,stare=6.5)),
6:(.88,5.95,6.05,.25,'term','Race','Race Condition','هاذي@0.97 يسمّوها@1.12 | Race@1.56 Condition@1.8 | زوج@2.36 يتسابقو@2.55 | على@3.02 نفس@3.16 الحاجة@3.42 | والنتيجة@3.96 تتبدّل@4.5 | على@5.0 حساب@5.12 | شكون@5.4 يسبق@5.66',dict(term=1.45,race=2.3,gap=3.0,flip=4.4,flip2=5.35)),
7:(1.50,11.13,11.23,.2,'explain','Lock','Lock','والحل؟@1.58 | كيما@2.44 كابينة@2.6 | تاع@2.98 القياس@3.12 | في@3.5 الحانوت@3.62 | أمين@4.08 يدخل@4.55 | ويغلق@4.93 الباب@5.32 | وياسين@5.8 يستنّى@6.25 برّا@6.68 | قاعدة@7.5 البيانات@7.8 | تقفل@8.25 على@8.55 التذكرة@8.74 | بنفس@9.12 الطريقة@9.38 | هاذا@9.84 هو@10.08 الـLock@10.3',dict(q=1.55,room=2.35,enter=4.2,shut=5.1,wait=6.1,db=7.2,lock=8.2,term=10.15)),
8:(.34,8.32,8.42,.25,'explain','Txn','Transaction: الكل ولا والو','والباب@0.42 مغلوق@0.7 | لازم@1.08 يصراو@1.3 | زوج@1.6 حوايج@1.75 | التذكرة@2.12 تتنقّص@2.9 | وتتسجّل@3.54 باسم@4.1 أمين@4.36 | يا@5.08 يصراو@5.25 | في@5.68 زوج@5.78 | يا@6.1 ما@6.28 | يصرا@6.45 والو@6.75 | هاذي@7.08 يسمّوها@7.28 | Transaction@7.74',dict(two=1.25,minus=2.8,name=3.5,both=5.1,none=6.1,back=7.0,term=7.6)),
9:(1.69,6.32,6.42,.4,'explain','Zero','ياسين: كاين؟ 0','دروك@1.77 يتحلّ@1.95 الباب@2.26 | يدخل@2.6 ياسين@2.9 | ويسأل@3.4 | مازال@3.84 كاين؟@4.28 | صفر@5.13 | خلاصو@5.46 التذاكر@5.82',dict(open=1.9,enter=2.55,ask=3.5,zero=5.0,sold=5.4)),
10:(.60,9.50,9.55,.35,'payoff','Payoff','ماشي لي ضغط… لي لحق للقفل','دروك@0.68 نرجعو@0.88 للسؤال@1.15 | شكون@1.55 يدّيها؟@1.84 | ماشي@2.58 ديما@2.78 | لي@2.92 ضغط@3.02 | هو@3.34 الأول@3.48 | لي@3.86 لحق@3.98 | الطلب@4.46 تاعو@4.82 | للقفل@5.16 | هو@5.56 الأول@5.68 | تقدر@6.18 تضغط@6.7 قبلو@7.06 | بصح@7.44 الكونكسيون@7.72 ثقيلة@8.14 | ويدّيها@8.75 هو@9.26',dict(notfirst=2.5,strike=3.4,lanes=3.8,lock=5.05,pressY=6.3,pressA=7.2,slow=7.6,takes=8.7)),
11:(1.67,4.66,4.76,.25,'share','Share','لصاحبك تاع «غدوة»','ابعثها@1.75 لصاحبك@2.05 | لي@2.42 ديما@2.52 يقولك@2.75 | «استنّى@3.2 نشريوها@3.65 | غدوة»@4.38',dict(friend=1.7,quote=3.05,fade=4.2)),
12:(1.97,6.21,6.31,2.7,'callback','Callback','سبقك للقفل','والمرّة@2.05 الجاية@2.32 | كي@2.58 تكون@2.7 | التذكرة@2.95 قدّامك@3.42 | وتضغط@3.94 | ويقولك@4.42 «خلاصو»@4.78 | راك@5.28 تعرف@5.5 | واش@5.75 صرا@5.92',dict(press=3.9,sold=4.7,know=5.2)),
}
script=dict((int(a),b.strip()) for a,b in re.findall(r'^\| (\d+) \| [^|]+\| ([^|]+)\|',(ROOT/'scripts/last-ticket.md').read_text(encoding='utf-8').split('## TikTok cut')[0],re.M))
def dec(i):
    r=subprocess.run([FF,'-v','error','-nostdin','-i',str(HERE/f'audio{i}.ogg'),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,'f4').copy()
raw={i:dec(i) for i in C}
def rms(a):
    b=a[:len(a)//2400*2400].reshape(-1,2400); e=np.sqrt((b**2).mean(1)); return np.sqrt((e[e>e.max()*.1]**2).mean())
target=np.median([rms(raw[i][int(C[i][0]*SR):int(C[i][2]*SR)]) for i in C])
f=0; scenes=[]; pages=[]; parts=[]; edit=[]
for i,(a,se,b,gap,role,comp,txt,caps,ev) in C.items():
    x=raw[i][round(a*SR):round(b*SR)].copy(); g=float(np.clip(target/rms(x),.7,1.45)); x*=g
    n=int(SR*.012); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n)
    nf=int(np.ceil(len(x)/SPF+gap*FPS)); s0=f/FPS; at=lambda s:round(s0+s-a,3)
    seg=np.zeros(nf*SPF,'f4'); seg[:len(x)]=x; parts.append(seg)
    ws=[[ (w.rsplit('@',1)[0],float(w.rsplit('@',1)[1])) for w in p.split()] for p in caps.split('|')]
    flat=[w for p in ws for w in p]; k=0
    for p in ws:
        out=[]
        for w,s in p:
            k+=1; e=flat[k][1] if k<len(flat) else se
            out.append(dict(text=w,startMs=round(at(s)*1000),endMs=round(at(min(e,s+.75))*1000)))
        pages.append(dict(startMs=out[0]['startMs'],endMs=out[-1]['endMs'],words=out))
    events={k2:at(v) for k2,v in ev.items()}; events['voiceEnd']=at(se)
    scenes.append(dict(id=i,startSec=round(s0,4),endSec=round((f+nf)/FPS,4),startFrame=f,endFrame=f+nf,voiceover=' '.join(w for w,_ in flat),scriptLine=script[i],component=comp,props={},events=events,onScreenText=txt,sfx=[],tool='remotion',role=role))
    edit.append(dict(clip=f'audio{i}.ogg',sourceIn=a,sourceOut=b,outSec=round(s0,4),gainDb=round(20*np.log10(g),2),gapAfter=round((nf*SPF-len(x))/SR,3)))
    f+=nf
v=np.concatenate(parts); DUR=f/FPS
def save(p,a):
    a=np.clip(a,-1,1)
    with wave.open(str(p),'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype('<i2').tobytes())
tmp=HERE/'narration-raw.wav'; save(tmp,v)
def ln(extra): return subprocess.run([FF,'-hide_banner','-nostdin','-y','-i',str(tmp),'-af','loudnorm=I=-15:TP=-1.5:LRA=11'+extra]+(['-f','null','-'] if 'print' in extra and 'measured' not in extra else ['-ar',str(SR),'-ac','1',str(PUB/'voice.wav')]),capture_output=True,text=True,check=True).stderr
m=json.loads(re.findall(r'\{[^{}]+\}',ln(':print_format=json'))[-1])
ln(f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
tmp.unlink()
# ---- music: original quiet bed, A minor, 96 BPM
N=len(v); t=np.arange(N)/SR; mu=np.zeros(N); beat=60/96; hz=lambda k:440*2**((k-69)/12)
ch=[(57,60,64),(53,57,60),(48,52,55),(55,59,62)]
ST={s['id']:s['startSec'] for s in scenes}; EV={s['id']:s['events'] for s in scenes}
def add(at_,x):
    a=int(at_*SR)
    if 0<=a<N: x=x[:N-a]; mu[a:a+len(x)]+=x
b=0
while b*beat<DUR:
    T=b*beat; c=ch[(b//8)%4]; quiet=EV[5]['stare']<T<ST[6] or ST[11]<T<ST[12]
    d=np.arange(int(.5*SR))/SR
    if b%8==0:
        L=np.arange(int(8*beat*SR))/SR; env=np.minimum(1,L/.6)*np.minimum(1,(8*beat-L)/.6)
        add(T,sum(np.sin(2*np.pi*hz(k)*L)+.3*np.sin(2*np.pi*hz(k)*2.003*L) for k in c)*env*.10)
    if not quiet:
        if b%2==0: add(T,np.sin(2*np.pi*(48*d+6*(1-np.exp(-d*28))))*np.exp(-d*10)*.5)
        add(T,np.sin(2*np.pi*hz(c[b%3]+12)*d)*np.exp(-d*9)*.22); add(T+beat/2,np.sin(2*np.pi*hz(c[(b+1)%3]+12)*d)*np.exp(-d*12)*.12)
    b+=1
mu*=np.minimum(1,t/.4)*np.clip((DUR-t)/1.6,0,1)
def load(p):
    with wave.open(str(p)) as w: return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
vv=load(PUB/'voice.wav'); mu*=rms(vv)*10**(-21/20)/np.sqrt((mu**2).mean()); save(PUB/'music.wav',mu)
tl=dict(fps=FPS,width=1080,height=1920,durationSec=round(DUR,4),durationFrames=f,audioFile='public/last-ticket/voice.wav',style='report',narrationEdit=edit,scenes=scenes)
for p in (ROOT/'plans/last-ticket-timeline.json',ROOT/'src/videos/last-ticket/timeline.json'): p.write_text(json.dumps(tl,ensure_ascii=False,indent=1),encoding='utf-8')
(ROOT/'src/videos/last-ticket/captions.json').write_text(json.dumps(dict(pages=pages),ensure_ascii=False),encoding='utf-8')
ts=lambda ms:f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
(PUB/'captions.srt').write_text('\n'.join(f"{i+1}\n{ts(p['startMs'])} --> {ts(p['endMs'])}\n{' '.join(w['text'] for w in p['words'])}\n" for i,p in enumerate(pages)),encoding='utf-8')
bad=[p for p in pages for w in p['words'] if w['endMs']<=w['startMs']]
assert all(x['endFrame']==y['startFrame'] for x,y in zip(scenes,scenes[1:])) and not bad and abs(len(vv)-N)<SPF,(bad,len(vv),N)
print('dur',DUR,'frames',f,'voice LUFS in',m['input_i'],'peak out',round(20*np.log10(abs(vv).max()),2)); print([(s['id'],round(s['startSec'],2)) for s in scenes]); print([e['gainDb'] for e in edit])
