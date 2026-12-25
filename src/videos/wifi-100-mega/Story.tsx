import React from 'react';
import {AbsoluteFill,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {GridCanvas,HeaderStrip} from '../../components/Canvas';
import {TopCaption} from '../../components/world/TopCaption';
import {world} from '../../theme-world';
import {mono,display} from '../../fonts';
import {hookArt,storyArt} from './Video';
import {WifiHookB} from './HookB';
import S from './story.json';
const {I,W,B,Y,G,R,mint,sky,box,text,label,pivot,loc,indices,unit,ease,mix,modem,handset,Apartment,timing}=hookArt;
const {Symbols,pages}=storyArt;
export const storyDuration=S.duration;
const go=(t:number,a:number,b:number)=>ease(unit((t-a)/(b-a)));
const spring=(t:number,a=0)=>1-Math.exp(-10*Math.max(t-a,0))*Math.cos(14*Math.max(t-a,0));
function hero(x:number,y:number,k:number,t:number,mood:number,wink=0,look=0){
 const blink=1-.95*Math.pow(Math.max(0,Math.cos(2.35*t-2)),60);
 return <g transform={loc(x,y+6*Math.sin(4*t),k,2*Math.sin(t*3))}>
 {modem(0,0,t)}
 <rect x={-54} y={-13} width={108} height={39} rx={8} fill={I} strokeWidth={1}/>
 {[-1,1].map(i=><g key={i} transform={loc(21*i,5,1,-i*15*Math.max(0,-mood))}>
 <ellipse rx={7} ry={10*blink*(i>0?1-.94*wink:1)} fill={W} stroke="none"/>
 <circle cx={look*3} cy={2} r={3.6} fill={I} stroke="none" opacity={i>0?1-wink:1}/></g>)}
 <path d={'M-7 17Q0 '+(17+7*mood)+' 7 17'} stroke={Y} strokeWidth={2.7}/>
 </g>
}
function Lesson({f}:{f:number}){
 const c=timing(f-S.tech+1063),t=f/30;
 const worried=c.id===16||c.id===17&&c.p<.65;
 return <><g transform={pivot(520,500,.94+.018*Math.sin(c.t*1.5))}><Symbols {...c}/></g>
 <g transform={loc(518,1375,1)}>{hero(0,0,1.12,t,worried?-1:1,0,Math.sin(t*2))}
 {worried?label(152,-20,90,'؟',Y,42):c.id>=17?label(152,-20,90,'✓',mint,42,mono):null}</g></>
}
const cues:[number,string][]=[
[0,'تخيّل روحك'],[.66,'تهدر مع صاحبك'],[1.52,'وهو واقف قدّامك'],[2.74,'تقدر تهدر نورمال'],[3.54,'ويفهمك'],[4.51,'بصح كي يبعد عليك'],[5.41,'وكاين بزاف حسّ'],[6.35,'داير بيكم'],[6.86,'واش تدير؟'],
[7.5,'تولّي تهدر بشويّة'],[8.62,'وتفصّل فالهدرة'],[9.42,'باش يفهمك'],[10.28,'المودام تاعك'],[10.92,'يدير حاجة'],[11.52,'تشبه لهادي'],
[12.23,'بصح المودام'],[12.98,'ما يهدرش بالكلمات'],[14.04,'يهدر بالأصفار'],[14.82,'والواحدات'],[15.5,''],
];
const after:[number,string][]=[
 [0,'ودروك فهمت علاش'],[.86,'تقدر تلقى'],[1.45,'95 ميغا'],[2.13,'قدّام المودام'],[3.32,'وفي الشومبرة'],[4,'غير 20؟'],[4.84,'المودام راه'],[5.55,'ينقص فالديبي'],[6.32,'باش ينقّص احتمال'],[7.1,'الغلط فالداتا'],
 [8,'دروك جرّبها نتا'],[9.06,'بنفس التليفون'],[9.86,'ونفس السيرفر'],[10.6,'قيس الديبي'],[11.39,'وين تقعد ديما'],[12.36,'ومن بعد'],[12.96,'قدّام المودام'],[14,'إذا لقيت فرق كبير'],[15.21,'جرّب تبدّل البلاصة'],[16.59,'تاع المودام'],[17.14,'وعاود قيس'],[17.8,'وين كنت قاعد'],
 [18.47,'يعني المرّة الجاية'],[19.28,'كي تلقى الويفي ثقيل'],[20.26,'ما تسبّش المودام'],[21.46,'بالاك مسكين'],[22.12,'راه غير يحاول'],[22.9,'يفهّم تليفونك'],[23.74,'']
];
function timed(rows:[number,string][],offset:number){
 return rows.slice(0,-1).map(([s,line],j)=>{
 const words=line.split(' '),a=offset/30+s,b=offset/30+rows[j+1][0];
 return {startMs:a*1000,endMs:b*1000,words:words.map((text,i)=>({text,key:/المودام|صاحبك|حسّ|بشويّة|الأصفار|الواحدات|الديبي|الغلط|تليفونك|95|20|السيرفر|تدير/.test(text),startMs:1000*mix(a,b,i/words.length),endMs:1000*mix(a,b,(i+1)/words.length)}))};
 });
}
const captions=[...timed(cues,S.talk),...timed(after,S.compare)];
function friend(x:number,y:number,k:number,t:number,right:boolean,confused:number,speaking:number){
 const skin=right?'#cc8964':'#ffcd99',col=right?G:B;
 return <g transform={loc(x,y+6*Math.sin(5*t),k,(right?-1:1)*(4+4*confused+2*Math.sin(t*5)))}>
 <path d="M-95 155V122Q-90 73 -24 69H24Q90 73 95 122V155Z" fill={col} strokeWidth={6}/>
 <path d="M-25 49V84Q0 110 25 84V49Z" fill={skin} strokeWidth={5}/>
 {[-1,1].map(i=><circle key={i} cx={i*75} cy={3} r={17} fill={skin} strokeWidth={5}/>)}
 <rect x={-75} y={-84} width={150} height={158} rx={59} fill={skin} strokeWidth={6}/>
 {right?<>{indices(6).map(i=><circle key={i} cx={-59+i*23} cy={-61-18*Math.sin(i*.63)} r={27} stroke="none" fill={I}/>)}
 <path d="M-74 -1H-8L-1 3 6 -1H68" strokeWidth={7}/></>:<>
 <path d="M-83 -42Q-85 -109 0 -110Q80 -109 80 -42Z" fill={Y} strokeWidth={6}/>
 {box(-83,-55,197,22,Y,10)}<circle cy={-83} r={12} fill={W}/></>}
 {[-1,1].map(i=><g key={i} transform={loc(32*i+(right?-6:6),-1)}>
 {right&&<circle r={27} fill={W} strokeWidth={5}/>}
 <ellipse cx={right?-5:5} rx={6} ry={10-9*Math.pow(Math.max(0,Math.cos(t*3)),55)} fill={I}/>
 <path d="M-10 -31h20" transform={'rotate('+(-i*confused*25)+')'} strokeWidth={5}/></g>)}
 {right?<path d={'M-20 38 Q-4 '+(57-33*confused)+' 12 38'} strokeWidth={6}/>:<ellipse cx={10} cy={38} rx={14} ry={4+speaking*10} fill={I}/>}
 <path d="M-31 115v21m62 -21v21" stroke={W} strokeWidth={6}/></g>
}
function Talk({t}:{t:number}){
 const far=go(t,4.26,5.27),clear=go(t,7.42,8.04),switcher=go(t,10,10.6),bits=go(t,13.47,14.1);
 const noise=far*(1-clear),x=286-80*far,x2=748+83*far;
 const talk=.5+.5*Math.sin(33*t-18*clear);
 const u=go(t,14.95,15.55);
 return <g transform={pivot(520,935,1-.24*u,0,0,-132*u)} opacity={1-u}>
 <g opacity={1-switcher}>
 <path d="M122 1153H927" strokeWidth={5}/>
 {indices(6).map(i=><path key={i} d={'M'+(134+i*145)+' 1177h73'} strokeWidth={5} opacity={.17}/>)}
 {friend(x,945,1.29-.17*far,t,false,0,talk)}
 {friend(x2,945,1.29-.17*far,t+.4,true,noise,0)}
 <g transform={loc(x2,658,1-.15*far,-6)}>{box(-83,-66,166,113,noise>.5?Y:mint,34,6)}
 <path d="M-22 46l25 27 4 -27" fill={noise>.5?Y:mint}/>{text(0,-9,noise>.5?'؟':'✓',67,I,noise>.5?undefined:mono)}</g>
 </g>
 <g opacity={switcher} transform={pivot(520,900,.65+.35*spring(t,10.05))}>
 {hero(224,947,1.78,t,1,0,1)}{handset(830,926,1.42,5*Math.sin(t*3),0)}
 {bits>.1&&<g opacity={bits}>{label(520,618,415,'0   1   0   1',Y,61,mono)}</g>}</g>
 {indices(23).map(i=>{
 const a=t*4+i*4.32;return <path key={i} d="M-18 0l12 -12 12 22 14 -14" strokeWidth={6} stroke={i%2?R:I} opacity={noise*.86} transform={loc(355+(i*127)%335+Math.sin(a)*32,735+(i*77)%395+32*Math.cos(a),.8+i%3*.1,a*15)}/>})}
 {indices(5).map(i=>{
 const v=(i*.2+t*.69-.36*Math.max(0,t-7.5)+10)%1;
 const h=914+26*Math.sin(v*6.28)+noise*Math.sin(i+t*12)*94;
 const size=Math.sin(Math.PI*v)**.55*(1+.22*clear);
 return <g key={i} transform={loc(mix(x+113,x2-107,v),h,size,noise*35*Math.cos(t*7+i))}>
 {box(-32,-34,64,68,noise>.55?Y:bits>.4?mint:sky,15,3)}
 {bits>.4?text(0,0,i%2,44,I,mono):<path d="M-15 -6V6M0 -17V17M15 -9V9" strokeWidth={7}/>}</g>})}
 {label(520,1275,582,t<4.4?'الهدرة واضحة':t<7.56?'البُعد والتشويش':t<10.23?'بشويّة… كلمة بكلمة':t<13.6?'والمودام؟':'أصفار وواحدات',noise>.5?Y:mint,49)}
 </g>
}
function Compare({t}:{t:number}){
 const walk=go(t,2.86,4.2),finish=go(t,4.76,5.33),val=Math.round(95-75*walk);
 return <g>
 <g opacity={1-finish} transform={pivot(520,923,1-.3*finish,0,0,-280*finish)}>
 <Apartment {...timing(371+Math.round(85*(1-walk)))}/>
 {box(133,464,772,160,W,24)}
 {text(711,537,walk>.52?'فالشمبرة':'قدّام المودام',46)}
 {text(265,537,String(val),96,I,display)}{text(421,548,'Mbps',38,I,mono)}
 <rect x={176} y={595} width={680} height={10} rx={5} fill={sky} stroke="none"/><rect x={176} y={595} width={6.8*val} height={10} rx={5} fill={B} stroke="none"/>
 {label(520,1404,332,'مثال توضيحي',I,45)}
 </g>
 <g opacity={finish} transform={pivot(520,938,.7+.3*finish,0,0,300*(1-finish))}>
 {hero(520,857,3.45,t,go(t,5.75,6.55)*2-1)}
 {label(520,1130,565,'ديبي أقلّ',Y,55)}
 <g transform={loc(520,1280,spring(t,6.27))}>{label(0,0,565,'احتمال الغلط ينقص',mint,50)}</g></g></g>
}
function Test({t}:{t:number}){
 const slide=go(t,6.25,7.79),up=go(t,.1,.48);
 return <g transform={pivot(520,900,.95+.05*up)}>
 {text(520,519,'جرّبها في دارك',65)}
 {hero(729-247*slide,774-95*Math.sin(Math.PI*slide),1.5,t,1,0,-1+2*slide)}
 {handset(294+222*go(t,3.95,4.6)-222*go(t,6,6.8),765,1,-6+12*Math.sin(t*2),0)}
 {box(115,913,810,487,W,28,10)}
 {text(520,986,'نفس التليفون ونفس السيرفر',45)}
 {['وين تقعد ديما','قدّام المودام','بدّل بلاصتو وعاود قيس'].map((v,i)=>{
 const h=1086+i*115,a=[2.53,4.36,7.1][i],q=go(t,a,a+.32);
 return <g key={i} opacity={.29+.71*q} transform={pivot(520,h,1+.04*Math.sin(q*Math.PI),0,-37*(1-q))}>
 {box(157,h-46,722,92,i===1?sky:mint,17)}{text(550,h,v,42)}
 <circle cx={223} cy={h} r={31} fill={I}/>{text(223,h,i+1,34,W,mono)}</g>})}
 </g>
}
function Bye({t}:{t:number}){
 const turn=go(t,2.83,3.62),wink=go(t,4.34,4.48)-go(t,4.65,4.83),arrive=go(t,3.2,4.23);
 return <g>
 <circle cx={520} cy={913} r={353} fill={sky} stroke="none"/>
 <g transform={loc(520,600,1-.25*turn)}>{label(0,0,628,t<2.96?'ما تسبّش المودام!':'راه يحاول يفهّم تليفونك',turn>.5?mint:Y,48)}</g>
 {hero(508-193*turn,977-60*Math.sin(turn*Math.PI),3.91-1.47*turn,t,-1+2*turn,wink,turn)}
 <g transform={loc(818,928,spring(t,3),turn*8-8)}>{handset(0,0,1.44,0,0)}</g>
 <g transform={loc(466+319*arrive,919-106*Math.sin(arrive*Math.PI),Math.sin(Math.PI*arrive)**.5)}>
 {box(-52,-36,104,72,Y,9,6)}<path d="M-46 -29L0 7 46 -29" strokeWidth={6}/></g>
 <g transform={loc(810,718,spring(t,4.15))}><circle r={61} fill={G}/><path d="M-27 0l19 22 41 -46" strokeWidth={12}/></g>
 </g>
}
function Scenes({f}:{f:number}){
 if(f<S.tech)return <Talk t={(f-S.talk)/30}/>;
 if(f<S.compare)return <Lesson f={f}/>;
 if(f<S.test)return <Compare t={(f-S.compare)/30}/>;
 if(f<S.end)return <Test t={(f-S.test)/30}/>;
 return <Bye t={(f-S.end)/30}/>;
}

export function Story(){
 const f=useCurrentFrame();
 if(f<S.talk)return <WifiHookB routerOnly/>;
 return <AbsoluteFill style={{backgroundColor:W}}>
 <Audio src={staticFile('wifi-100-mega/story.wav')}/>
 <GridCanvas spacing={world.map.gridStep} drift={f*.24}/><HeaderStrip tag={f<S.tech?'01   /   WI-FI':f<S.compare?'02   /   SIGNAL':'03   /   WI-FI'}/>
 <svg width="1080" height="1920" style={{position:'absolute'}} stroke={I} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round">
 <Scenes f={f}/>
 </svg>
 {f>=S.tech&&f<S.compare?<Sequence from={S.tech-1063}><TopCaption pages={pages.filter(p=>p.startMs<2003*1000/30-1)}/></Sequence>:<TopCaption pages={captions}/>}
 </AbsoluteFill>
}

