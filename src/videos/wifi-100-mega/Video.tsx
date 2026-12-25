import React from 'react';
import {AbsoluteFill,OffthreadVideo,Sequence,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {Audio} from '@remotion/media';
import {GridCanvas,HeaderStrip} from '../../components/Canvas';
import {TopCaption,KeyPage} from '../../components/world/TopCaption';
import {pop,ramp} from '../../lib/time';
import {SPRING,EASE_IN_OUT} from '../../theme';
import {theme} from '../../theme';
import {world} from '../../theme-world';
import {arabic,mono,display} from '../../fonts';
import T from './timeline.json';

export const duration=T.durationInFrames;
const {ink:I,surface:W}=theme.light,{blue:B,green:G,red:R,yellow:Y}=theme.accent;
const [sky,mint,sand,peach]=world.map.districts;
const sec=(v:number)=>Math.round(v*T.fps);
const ease=(v:number)=>v*v*(3-2*v);
const unit=(v:number)=>Math.min(1,Math.max(0,v));
const mix=(x:number,y:number,p:number)=>x+(y-x)*p;
const loc=(x:number,y:number,k=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+k+')';
const indices=(n:number)=>Array.from({length:n},(_,i)=>i);
const progress=(frame:number,id:number)=>{
 const c=T.scenes[id-1];
 return unit((frame-c.startFrame)/(c.endFrame-c.startFrame));
};
// Keep the same absolute event clock through adjacent cues.
function beat(n:number,u=0){const c=T.scenes[n-1];return mix(c.startSec,c.endSec,u)}
const P=(t:number,n:number,u=0,soft=false)=>pop(t,beat(n,u),T.fps,soft?SPRING.soft:SPRING.pop);
const pivot=(x:number,y:number,k:number,r=0,dx=0,dy=0)=>loc(x+dx,y+dy,k,r)+' '+loc(-x,-y);
function stamp(node:React.ReactNode,x:number,y:number,u:number){
 return <g opacity={unit(u*4)} transform={pivot(x,y,.62+.38*u,-7*(1-u),0,38*(1-u))}>{node}</g>
}
function timing(f:number){
 const cue=T.scenes.find(c=>f<c.endFrame)??T.scenes[T.scenes.length-1];
 return {f,id:cue.id,t:f/T.fps,p:progress(f,cue.id),at:(n:number,a=0,b=1)=>ease(unit((progress(f,n)-a)/(b-a)))};
}
type Clock=ReturnType<typeof timing>;
function text(x:number,y:number,s:React.ReactNode,z=48,color:string=I,face:string=arabic){
 return <text x={x} y={y} direction={face===arabic?'rtl':'ltr'} fontFamily={face} fontWeight={800} fontSize={z} textAnchor="middle" dominantBaseline="central" fill={color} stroke="none">{s}</text>;
}
function box(x:number,y:number,w:number,h:number,fill:string=W,r=18,shadow=0){
 return <g>{shadow>0&&<rect x={x+shadow} y={y+shadow+2} width={w} height={h} rx={r} stroke="none" fill={I} opacity={.17}/>}<rect x={x} y={y} width={w} height={h} fill={fill} rx={r} stroke={I} strokeWidth={3}/></g>;
}
function label(x:number,y:number,w:number,s:string,bg:string=I,size=44,font:string=arabic){
 return <g>{box(x-w/2,y-36,w,72,bg,17)}{text(x,y,s,size,bg===I||bg===B?W:I,font)}</g>
}
function arc(x:number,y:number,r:number,a:number,b:number){
 const pt=(k:number)=>[x+r*Math.cos(k),y+r*Math.sin(k)].join(' ');
 return 'M'+pt(a)+' A'+r+' '+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+pt(b);
}
function dial(x:number,y:number,r:number,value:number,n:string,color:string){
 return <g transform={loc(x,y,r/100)}>
 {[0,1].map(i=><path key={i} d={arc(0,0,90,2.38,2.38+4.66*(i?Math.max(.001,value):1))} stroke={i?color:'#47546b'} strokeWidth={12} fill="none" strokeLinecap="round"/>)}
 {text(0,-1,n,69,W,display)}{text(0,52,'Mbps',22,color,mono)}</g>
}
function handset(x:number,y:number,k:number,angle:number,v:number,play=false){
 return <g transform={loc(x,y,k,angle)}>
 {box(-49,-94,98,188,Y,15,4)}<rect x={-42} y={-85} width={84} height={167} rx={11} fill={I}/><rect x={-12} y={-80} width={24} height={4} fill={W} rx={2}/>
 {k>1.45?<>{text(0,-52,'100 Mbps',13,W,mono)}{dial(0,0,36,.65,'65',G)}{box(-28,48,56,20,G,8)}{text(0,58,'+0 DA',10,I,mono)}</>:play?<path d="M-16 -27L25 0L-16 27Z" fill={Y}/>:<>{indices(3).map(i=><path key={i} stroke={Y} strokeWidth={6} fill="none" d={arc(0,16,15+12*i,3.94,5.48)}/>)}<circle cy={17} r={5} fill={Y}/></>}
 </g>
}
function modem(x:number,y:number,t:number,k=1){
 return <g transform={loc(x,y,k)}>
 {indices(3).map(j=>{const u=(j/3+t*.65)%1;return <path key={j} d={arc(0,-18,27+65*u,3.8,5.62)} fill="none" stroke={B} strokeWidth={7} opacity={1-u}/>})}
 <path d="M-49 -10V-62M49 -10V-62" strokeWidth={9} stroke={I}/>
 {box(-65,-20,130,54,B,10,6)}
 {indices(4).map(i=><circle key={i} cx={-42+i*17} cy={6} r={4} fill={i===0?Y:W}/>)}<path d="M22 6H46" stroke={W} strokeWidth={5}/>
 </g>
}
function Plant({x,y}:{x:number;y:number}){
 return <g transform={loc(x,y)}><circle r={34} fill={peach}/>{indices(7).map(i=><ellipse key={i} cx={20} rx={26} ry={12} transform={'rotate('+i*51+')'} fill={i%2?mint:G} strokeWidth={2}/>)}</g>
}
function Apartment({id,t,at,p}:Clock){
 const enter=at(3,.12,.9),walk=at(5,.06,.66),back=at(23,0,.65);
 const joke=at(8,.27,.67)-at(8,.68,.89);
 const travel=(walk-.63*joke)*(1-back);
 const x=interpolate(travel,[0,.5,1],[315,525,690]),y=interpolate(travel,[0,.5,1],[810,1025,1135]);
 const moved=at(22,.13,.77),rx=mix(814,540,moved),ry=mix(1192,954,moved)-100*Math.sin(Math.PI*moved);
 const number=id===3?'?':id===4?'20':id<7?'?':id<=10?String(Math.round(65+30*at(7,0,.38))):id===21?'20':id<24?'?':String(Math.round(54+11*at(24,0,.34)));
 const place=id<4?'واش تبدّل؟':id===4?'فالشمبرة':id<9?'قدّام المودام':id<11?'قدّام المودام':id===22?'نبدّلو بلاصتو':'فالشمبرة';
 const exposed=P(t,10,.08,true);
 const hit=Math.sin(Math.PI*at(7,0,.55))+Math.sin(Math.PI*at(24,0,.53));
 const focus=at(9,.2,.95)*(1-at(11,0,.15));
 const pan=walk-back;
 const camera=pivot(520,960,1+.047*pan+.065*focus-.018*joke,0,-17*pan-19*focus,-11*pan-12*focus);
 return <>
 <g transform={camera}><g opacity={enter} transform={loc(520,957,1+.34*(1-enter))}><g transform={loc(-520,-957)}>
 {box(105,676,824,622,W,24,12)}
 {box(120,691,395,592,mint,10)}{box(526,691,388,592,peach,10)}
 <path d="M520 700V972M520 1090V1280" strokeWidth={13}/><path d="M498 980H545V1082H498" fill={W} stroke="none"/>
 <path d="M516 1084h-95a95 95 0 0 1 95-95" fill="none" strokeDasharray="8 6" opacity={.6}/>
 {box(143,720,118,232,W,12,6)}{box(156,732,92,45,sky,10)}{box(143,794,118,158,sky,8)}
 <path d="M150 814h103M150 824h103" strokeWidth={2}/>
 {box(399,716,90,65,sand,8,4)}<circle cx={444} cy={746} r={20} fill={W}/>
 {box(157,1112,239,138,W,60)}{box(170,1125,213,112,sand,50)}
 {indices(4).map(i=><path key={i} d={'M'+(215+i*37)+' 1140v80'} opacity={.29} strokeDasharray="5 7"/>)}
 <Plant x={454} y={1217}/>
 {box(619,720,266,112,W,18,6)}{[641,753].map(v=><React.Fragment key={v}>{box(v,734,109,82,sky,15)}</React.Fragment>)}{box(610,720,33,116,W,13)}{box(860,720,33,116,W,13)}
 {box(680,895,160,78,sand,36,5)}<circle cx={796} cy={932} r={18} fill={W}/><path d="M703 919h58m-58 14h44" strokeWidth={4}/>
 <Plant x={598} y={1216}/>
 {box(465,930,150,54,theme.accent.beige,6,4)}
 {id>=9&&!moved&&<rect x={455} y={902} width={170} height={89} rx={12} strokeDasharray="12 9" stroke={B} fill="none" strokeWidth={5}/>}
 {id>=5&&<path d="M315 810 Q316 1025 525 1025 L690 1135" fill="none" strokeWidth={5} strokeDasharray="9 13" opacity={.62}/>}
 {id>=9&&<path d={'M315 810L'+rx+' '+ry} stroke={B} strokeWidth={12} strokeDasharray="20 15" strokeDashoffset={-t*45} opacity={.55}/>}
 {label(300,1013,214,'الشمبرة',W,39)}{label(784,1044,198,'الصالون',W,39)}
 {id>4&&<g>{box(281,778,68,66,Y,32)}{text(315,810,'A',42,I,mono)}{id<24&&label(327,907,125,'20',Y,44,mono)}</g>}
 {id>=5&&id<22&&travel<.78&&<g>{box(664,1100,66,66,sky,32)}{text(697,1133,'B',42,I,mono)}</g>}
 <g transform={pivot(rx,ry,1+.18*Math.sin(Math.PI*moved),-13*Math.sin(Math.PI*moved),0,-18*(P(t,22,.68)-P(t,22,.68,true)))}>{modem(rx,ry,t)}</g>
 <g transform={loc(810,1196+exposed*62,1-.39*exposed)}><g transform="translate(-810 -1196)">{box(710,1152,192,92,I,9,5)}{box(721,1162,170,68,'#465470',6)}<path d="M747 1212l29-34m-11 34 29-34" stroke={W} opacity={.65} strokeWidth={5}/>{text(846,1198,'TV',28,W,mono)}</g></g>
 </g></g>
 </g><g opacity={enter} transform={pivot(520,540,1+.026*hit)}>{box(133,464,772,160,W,24,8)}{text(711,537,place,46)}
 <g transform={pivot(265,537,1+.14*hit,-4*hit)}>{text(265,537,number,96,I,display)}</g>{text(421,548,'Mbps',38,I,mono)}
 <rect x={176} y={595} width={680} height={10} rx={5} fill={theme.light.faded} stroke="none"/><rect x={176} y={595} width={680*(number==='?'?id===6?.65:id===23?at(23,.4,.94)*.54:id===5?at(5,.66,1)*.65:0:Number(number)/100)} height={10} rx={5} fill={B} stroke="none"/></g>
 <g transform={camera}>{handset(mix(594,x,enter),mix(900,y,enter)-Math.sin(Math.PI*travel)*18,mix(4.72,.82,enter)+.095*Math.sin(Math.PI*travel)+.07*hit,22*(1-at(3,0,.19))+Math.sin(travel*Math.PI)*9-11*joke,65,id===8)}</g>
 {id===23&&<circle cx={315} cy={810} r={52+37*((p*2)%1)} stroke={B} strokeWidth={6} opacity={1-((p*2)%1)}/>}
 {id===24&&stamp(label(526,1244,474,'20 → 65 Mbps',Y,50,mono),526,1244,P(t,24,.1))}
 </>
}

function Wall({t,id,at}:Clock){
 const u=at(11,.18,.82),v=at(12,.24,.85);
 return <>
 {text(520,549,id===11?'الحيط يبطّأ الموجة؟':'الإشارة تضعف',62)}
 {box(117,670,806,568,W,24,10)}
 <g transform={loc(522,932)}>
 <path d="M-361 0H361" strokeDasharray="10 10" strokeWidth={2}/>
 {indices(9).map(i=><path key={i} d={'M'+(i*80-320)+' -162v324'} opacity={.15} strokeDasharray="6 9"/>)}
 <polyline fill="none" stroke={B} strokeWidth={9} points={indices(361).map(i=>[2*i-360,(i>180?1-u*.69:1)*120*Math.sin((i/40-t*.82)*Math.PI*2)].join(',')).join(' ')}/>
 <g transform={'scale(1 '+(.1+.9*u)+')'}>{box(-37,-217,74,434,peach,4,6)}{indices(10).map(i=><path key={i} d={'M-36 '+(-180+i*40)+'h72m-36 0v'+(i%2?40:-36)} strokeWidth={2}/>)}</g>
 {text(-200,213,'قبل الحيط',41)}{text(200,213,'بعد الحيط',41)}
 </g>
 <g opacity={v} transform={pivot(520,1301,.74+.26*P(t,12,.34))}>{label(520,1301,560,'نفس المدّة، قدّاش من bit؟',sand,42)}</g>
 </>
}
function Symbols({id,p,at,t}:Clock){
 const d=T.symbolDemo,bin=id>=17,noise=id===16||bin;
 const choice=bin?at(17,.4,.9):at(16,.38,.85);
 const main=id===13?'كل زاوية تمثّل رمز':id===14?'كل شكل عندو كود':id===15?'كل رمز يهزّ زوج bits':id===16?'التليفون واش قرا؟':id<19?'نباعدو بين الرموز':id===19?'نفس المدّة':'Rate Adaptation';
 const reveal=id===20?at(20,.7,.82):0;
 const xy=(ang:number)=>[Math.cos(ang*Math.PI/180)*212,-Math.sin(ang*Math.PI/180)*212];
 const angles=bin?d.binaryAnglesDeg:d.anglesDeg;
 const a=xy(angles[0]),dx=d.noiseOffset[0]*212*choice,dy=-d.noiseOffset[1]*212*choice;
 const col=bin?G:R;
 const close=id>=19;
 return <>
 <g transform={pivot(520,538,.92+.08*P(t,id,0,true),0,0,18*(1-P(t,id,0,true)))}>{text(520,538,id===20&&!reveal?'الديبي يتكيّف':main,main==='Rate Adaptation'?65:60,I,id===20&&reveal?display:arabic)}</g>
 {close?<g>
 {box(121,650,798,608,W,26,9)}
 {text(519,724,'مدّة رمز واحد',49)}
 {indices(2).map(i=>{
 const h=810+213*i,fill=i?mint:sky;
 const progress=id===19?at(19,.05,.77):1;
 const spring=P(t,19,.02+i*.12,true);
 return <g key={i} opacity={unit(3*spring)} transform={pivot(416,h,.94+.06*spring,0,(i?1:-1)*155*(1-spring))}>
 {text(791,h+52,i?'شكلين':'٤ أشكال',44)}
 {box(177,h,478,112,fill,16)}
 <rect x={184} y={h+6} width={464*progress} height={100} fill={i?G:B} opacity={.38} stroke="none" rx={12}/>
 {text(416,h+48,i?'1':'10',72,I,mono)}
 {text(416,h+146,i?'1 bit':'2 bits',41,I,mono)}
 </g>})}
 <path d={'M'+(180+468*at(19,.05,.77))+' 786v367'} strokeWidth={6} strokeDasharray="12 9"/>
 {id===20&&stamp(label(520,1285,620,'مثال على تبديل الديبي',Y,44),520,1285,P(t,20,.05))}
 </g>:<>
 {box(140,636,760,649,W,32,9)}
 <g transform={loc(520,947)}>
 {indices(13).map(i=><path key={i} d={'M-327 '+(i*42-252)+'h654 M'+(i*42-252)+' -268v536'} opacity={.085} strokeWidth={2}/>)}
 <circle r={212} fill="none" strokeWidth={4}/>
 <path d="M0 -283V283 M-325 0H325" strokeDasharray="13 9" opacity={.58} strokeWidth={3}/>
 {noise&&<path d="M0 -272V272" strokeWidth={5} strokeDasharray="13 8"/>}
 {id<=15&&<g opacity={1-at(15,.29,.45)} transform={'rotate('+(-135-360*at(13,.02,.95)+90*at(14,.36,.45)-180*at(14,.54,.63)-90*at(14,.71,.81)+90*at(15,.02,.29))+')'}><path d="M0 0H212" strokeWidth={7} stroke={B}/><circle cx={212} r={19} fill={Y}/></g>}
 {id!==13&&angles.map((ang,j)=>{
 const [x,y]=xy(ang),bit=(bin?d.binaryLabels:d.labels)[j];
 const u=id===14?P(t,14,.23+j*.18):bin?P(t,17,.06+j*.09):1;
 const dim=id===15&&j!==2;
 return <g key={j} transform={pivot(x,y,.5+.5*u,0,0,42*(1-u))} opacity={unit(u*3)*(dim?1-.77*at(15,.1,.32):1)}>
 {id===16&&<g opacity={at(16,0,.45)}>{indices(32).map(i=><circle key={i} cx={x+Math.sin(i*87.4+t*.22)*Math.sqrt(i)*15*at(16,0,.55)} cy={y+Math.cos(i*43+t*.25)*Math.sqrt(i)*14*at(16,0,.55)} r={5} fill={B} opacity={.27} stroke="none"/>)}</g>}
 <circle cx={x} cy={y} r={22} fill={j===0&&noise?W:B} strokeWidth={6}/>
 {label(bin?x:x*1.35,bin?-83:y*1.49,109,bit,id===15&&j===2?Y:W,48,mono)}
 </g>})}
 {noise&&choice>.001&&<g transform={loc(a[0],a[1])}>
 <path d={'M0 0L'+dx+' '+dy} strokeWidth={7} stroke={col}/>
 <path d="M-15 -15L15 15M-15 15L15 -15" transform={loc(dx,dy)} stroke={I} strokeWidth={9}/>
 </g>}
 </g>
 {id===13&&label(520,1237,301,'0  1  0  1',Y,42,mono)}
 {id===15&&stamp(label(520,960,290,at(15,.38,.53)>.5?'10 = 2 bits':'1 bit',Y,39,mono),520,960,P(t,15,.1))}
 {noise&&stamp(label(520,bin?1127:969,414,bin?'0  →  0   ✓':'00  →  01   ×',bin?mint:peach,48,mono),520,bin?1127:969,bin?P(t,17,.77):P(t,16,.72))}
 </>}
 </>
}
function Checklist({id,at,p,t}:Clock){
 const wired=id===28;
 return <>
 {text(519,553,wired?'حتى قدّامو ثقيل؟':'جرّبها في دارك',64)}
 {box(115,665,810,640,W,28,9)}
 {wired?<g>
 {stamp(label(520,765,506,'Ethernet',sky,54,mono),520,765,P(t,28,.09))}
 {box(175,903,245,160,I,14)}{box(187,915,221,135,sky,7)}
 {text(297,979,'PC',59,I,mono)}{box(151,1066,289,19,theme.light.faded,6)}
 {modem(763,998,t,1.35)}
 <path d="M421 1004H506Q530 1004 530 1028V1100Q530 1125 555 1125H625Q645 1125 645 1105V1004H673" strokeWidth={14} stroke={B} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1-at(28,.33,.77)}/>
 {text(520,1215,p>.76?'عاود التيست':'اربط بالكابل',51)}
 </g>:<>
 <g opacity={1-at(25,.19,.32)}>{label(520,769,514,'20 → 65 Mbps',Y,52,mono)}</g>
 <g opacity={at(25,.32,.44)}>{text(520,762,'نفس التليفون ونفس السيرفر',51)}</g>
 {['وين تقعد ديما','قدّام المودام','من بعد ما تحرّكو'].map((v,i)=>{
 const h=891+i*137;
 const u=[at(26,0,.2),at(26,.45,.63),at(27,.27,.5)][i];
 const row=P(t,i===2?27:26,[0,.45,.27][i]);
 return <g key={i} opacity={.14+.86*u} transform={pivot(515,h,1+.055*Math.sin(Math.PI*u),0,-75*(1-row))}>
 {box(157,h-57,722,112,i===1?sky:mint,16)}
 {text(811,h,i===1?'B':'A',49,I,mono)}{text(575,h,v,43)}
 {text(298,h,'__ Mbps',34,I,mono)}
 </g>})}
 {id===27&&stamp(label(520,1352,670,'فرق كبير؟ بدّل بلاصة المودام',Y,44),520,1352,P(t,27,.07))}
 </>}
 </>
}
function Finish({p,t}:Clock){
 return <>{text(522,570,'ونتا؟',88)}
 {[0,1].map(i=><g key={i} transform={loc(316+i*408,946+125*(1-P(t,29,.02+i*.19,true)),.78+.22*P(t,29,.02+i*.19),-6*(1-P(t,29,.02+i*.19)))} opacity={unit(3*P(t,29,.02+i*.19))}>
 {box(-186,-275,372,568,i?mint:sky,28,10)}
 {text(0,-192,i?'شحال يوصلك؟':'شحال تخلّص؟',47)}
 <circle r={145} cy={32} fill={I}/>
 {dial(0,32,132,i?unit((p-.5)*2):unit(p*2),'?',i?G:Y)}
 </g>)}</>
}

// The chapter boundaries move. Within a chapter the diagram stays mounted.
const chapters=[
 {n:3,view:Apartment},{n:11,view:Wall},{n:13,view:Symbols},{n:19,view:Symbols},
 {n:21,view:Apartment},{n:25,view:Checklist},{n:28,view:Checklist},{n:29,view:Finish}
];
function Picture(c:Clock){
 const {t,f}=c;
 return <>{chapters.map(({n,view:View},j)=>{
  const start=beat(n),end=j===chapters.length-1?duration/T.fps:beat(chapters[j+1].n);
  if(t<start||t>=end+.27)return null;
  const enter=j===0?1:ramp(t,start,start+.31,EASE_IN_OUT);
  const exit=ramp(t,end,end+.25,EASE_IN_OUT);
  const push=n===3||n===21?1:mix(1,1.023,ramp(t,start,end,EASE_IN_OUT));
  const frame=timing(Math.min(f,sec(end)-1));
  return <g key={n} opacity={(1-exit)*unit(enter*1.5)}
   transform={pivot(522,935,push*(.94+.06*enter-.045*exit),0,0,90*(1-enter)-96*exit)}>
   <View {...frame}/>
  </g>;
 })}</>
}
export const musicVolume=(f:number)=>{
 const t=f/T.fps;
 const fade=unit(t/.65)*unit((duration/T.fps-t)/1.45);
 const technical=ramp(t,beat(12),beat(13),EASE_IN_OUT)-ramp(t,beat(20),beat(21),EASE_IN_OUT);
 return (.79-.19*technical)*fade;
};
const pages:KeyPage[]=[];
for(const c of T.scenes){
 const words=c.voiceover.replace('مية ميغا','100 ميغا').replace('لخمسة وستين','لـ65').replace('خمسة وتسعين','95').replace('خمسة وستين','65').replace('عشرين','20').replace('عشرين','20').replace('السپيد تاست','Speedtest').replace('الـPC','PC').replace('زيرو زيرو، زيرو واحد، واحد زيرو، واللخر واحد واحد.','00 01 10 واللخر 11').split(' ');
 const weights=words.map(w=>Math.sqrt(w.length)+(/[،.؟]/.test(w)?.36:0));
 let cursor=c.startSec*1000;
 const step=(c.endSec-c.startSec)*1000/weights.reduce((a,b)=>a+b);
 const timed=words.map((w,i)=>({text:w,startMs:cursor,endMs:cursor+=weights[i]*step,key:/\d|المودام|التشويش|الحيط|الرفّ|الديبي|bits|السيرفر|الصالون/.test(w)}));
 while(timed.length){
  let count=timed.length===4?2:Math.min(3,timed.length);
  if(c.id===14)count=timed.length===9?2:timed.length===7?2:timed.length===5?3:2;
  if(timed.slice(0,count).map(x=>x.text).join(' ').length>21)count=2;
  if(timed.length===4&&timed[2].text==='Rate')count=2;
  if(timed.length===3&&timed[1].text==='Rate')count=1;
  const words=timed.splice(0,count);
  pages.push({words,startMs:words[0].startMs,endMs:words[words.length-1].endMs});
 }
}

const sounds:Record<string,string>={tick:'tick',slide:'whoosh-short',plug:'lock'};
export const Wifi100Mega:React.FC=()=>{
 const clock=timing(useCurrentFrame()),{f,id}=clock;
 const live=f<T.hook.endFrameExclusive;
 const Scene=id<11?Apartment:id<13?Wall:id<21?Symbols:id<25?Apartment:id<29?Checklist:Finish;
 const tag=id<=10?'01   /   WI-FI':id<21?'02   /   SIGNAL':id<25?'03   /   RETEST':'04   /   YOUR TURN';
 return <AbsoluteFill style={{backgroundColor:W}}>
 <Audio src={staticFile('wifi-100-mega/voice.wav')}/>
 <Audio src={staticFile('gta6-npcs/music.wav')} trimBefore={sec(2.9)} volume={musicVolume}/>
 {T.scenes.flatMap(c=>c.sfx.map(fx=>sounds[fx]?<Sequence key={c.id+fx} from={c.startFrame+sec(fx==='plug'?3.5:fx==='slide'?1:0)} durationInFrames={sec(.95)}><Audio src={staticFile('sfx/'+sounds[fx]+'.wav')} volume={.12}/></Sequence>:null))}
 <Sequence durationInFrames={T.hook.endFrameExclusive}><OffthreadVideo src={staticFile(T.hook.file.slice(7))} muted style={{width:'100%',height:'100%'}}/></Sequence>
 {!live&&<>
 <GridCanvas spacing={world.map.gridStep} drift={f*.24}/>
 <HeaderStrip tag={tag}/>
 <svg width="1080" height="1920" style={{position:'absolute'}} stroke={I} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round"><Picture {...clock}/></svg>
 </>}
 {f<(T.scenes[24].props.carryExampleUntilFrameExclusive??T.scenes[24].startFrame)&&<div dir="rtl" style={{position:'absolute',top:T.hook.labelCenter[1]-39,left:377,width:326,height:80,borderRadius:20,textAlign:'center',fontFamily:arabic,fontWeight:800,fontSize:46,lineHeight:'88px',color:W,background:I}}>{T.hook.label}</div>}
 <TopCaption pages={pages}/>
 </AbsoluteFill>
}


export const WifiCover:React.FC=()=>(
 <AbsoluteFill>
 <GridCanvas spacing={world.map.gridStep}/>
 <HeaderStrip tag="WI-FI   /   01"/>
 <svg width="1080" height="1920" style={{position:"absolute"}} stroke={I} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round">
 <g transform="translate(0 100)"><Apartment {...timing(T.scenes[3].startFrame)}/></g>
 {box(123,329,808,203,Y,34,12)}
 {text(530,428,'وين راحو الـ80 ميغا؟',80)}
 {label(804,697,150,'100',W,37,mono)}
 {label(521,1460,338,'مثال توضيحي',I,46)}
 </svg></AbsoluteFill>);


export const hookArt={I,W,B,Y,G,R,mint,sky,box,text,label,pivot,loc,indices,unit,ease,mix,modem,handset,Apartment,timing};
export const storyArt={Symbols,pages};
