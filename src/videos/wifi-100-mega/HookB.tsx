import React from 'react';
import {AbsoluteFill,useCurrentFrame,Sequence,staticFile,interpolate} from 'remotion';
import {Audio} from '@remotion/media';
import {GridCanvas,HeaderStrip} from '../../components/Canvas';
import {TopCaption} from '../../components/world/TopCaption';
import {world} from '../../theme-world';
import {mono,display} from '../../fonts';
import {Wifi100Mega,hookArt} from './Video';
const {I,W,B,Y,G,R,mint,sky,box,text,label,pivot,loc,indices,unit,ease,mix,modem,handset,Apartment,timing}=hookArt;
const lines:[number,string,string][]=[
 [0,'على بالك بلي','بالك'],[.61,'المودام تاعك','المودام'],[1.28,'يقدر يبطّألك','يبطّألك'],[1.97,'الكونكسيون بالعاني؟','بالعاني؟'],
 [3.12,'والغريب، يديرها','والغريب،'],[4.03,'باش الداتا','الداتا'],[4.64,'توصلك صحيحة','صحيحة'],[5.77,'شوف، من مية','مية'],[6.72,'ميغا لعشرين','لعشرين']];
const pages=lines.map(([s,line,key],i)=>{
 const a=line.split(' '),e=lines[i+1]?.[0]??7.8;
 return {startMs:s*1000,endMs:e*1000,words:a.map((word,j)=>({text:word,key:key===word,startMs:1000*(s+(e-s)*j/a.length),endMs:1000*(s+(e-s)*(j+1)/a.length)}))};
});
export function WifiHookB({routerOnly=false}:{routerOnly?:boolean}){
 const f=useCurrentFrame(),t=interpolate(f/30,[0,1.28,2.58,3.12,4.03,4.7,5.77,6.72,7.31,7.8],[0,1.65,2.7,4.24,5.43,6.37,7.82,9.13,9.74,10.67]);
 if(f>=234)return <Sequence from={-86}><Wifi100Mega/></Sequence>;
 const step=(a:number,b:number)=>ease(unit((t-a)/(b-a)));
 const bounce=(a:number)=>{const u=Math.max(0,t-a);return 1-Math.exp(-10*u)*Math.cos(15*u)};
 const slow=step(1.65,3.05),wide=step(3.85,4.65),home=step(7.45,8.22),drop=step(8.69,9.74);
 const zoom=routerOnly?step(7.45,8.27):0;
 const stress=Math.sin(Math.PI*drop);
 const rx=mix(520,206,wide)+104*zoom,ry=mix(864,920,wide)+Math.sin(t*4)*10+4*zoom;
 const phoneX=845-45*zoom+stress*Math.sin(f*2)*10;
 const k=mix(4.15+.25*Math.exp(-t*5)*Math.sin(t*15),1.64,wide)+.95*zoom;
 const safe=step(5.2,5.65),impact=bounce(6.37);
 const count=Math.round(100-80*drop);
 return <AbsoluteFill style={{backgroundColor:W}}>
 <Audio src={staticFile("wifi-100-mega/hook-b.wav")}/><GridCanvas spacing={world.map.gridStep} drift={f*.24}/><HeaderStrip tag="01   /   WI-FI"/>
 <svg width="1080" height="1920" style={{position:'absolute'}} stroke={I} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round">
 <g opacity={routerOnly?1:1-home} transform={routerOnly?undefined:pivot(520,900,1-.35*home,0,0,-300*home)}>
 <g opacity={1-wide} transform={pivot(520,850,1+.08*t/4)}>
 <circle cx={520} cy={837} r={337} fill={sky} stroke="none"/>
 {indices(24).map(i=><path key={i} transform={'rotate('+(15*i+t*6)+' 520 837)'} d="M520 476v-23" strokeWidth={i%3?4:10} stroke={B} opacity={.45}/>)}
 </g>
 {modem(rx,ry,t,k)}
 <g transform={loc(rx,ry,k)}>
 <rect x={-54} y={-13} width={108} height={39} rx={8} fill={I} strokeWidth={1}/>
 {[-1,1].map(i=><g key={i} transform={loc(21*i,5,1,-i*slow*17)}>
 <ellipse rx={7} ry={10-8*Math.pow(Math.max(0,Math.cos((t-1.2)*4)),45)} fill={W} stroke="none"/>
 <circle cx={wide*3+zoom} cy={2+zoom} r={3.5} fill={I} stroke="none"/></g>)}
 <path d={'M-6 17Q0 '+(22-9*slow-4*stress)+' 6 17'} stroke={Y} strokeWidth={2.4}/>
 </g>
 <g opacity={1-wide} transform={pivot(520,1150,1-.5*wide,0,0,200*wide)}>
 {box(150,1054,740,235,W,40,12)}
 {text(520,1119,'سرعة الويفي',53)}
 <rect x={222} y={1184} width={596} height={34} fill={sky} rx={17}/>
 <rect x={222} y={1184} width={560-460*slow} height={34} fill={slow>.53?Y:G} rx={17}/>
 <circle cx={782-460*slow} cy={1201} r={39} fill={I}/><path d={'M'+(766-460*slow)+' 1201h32'} strokeWidth={8} stroke={W}/>
 </g>
 <g transform={loc(812,574,bounce(2.68)*(1-wide),-12+Math.sin(t*6)*6)}>
 <circle r={100} fill={Y} strokeWidth={6}/>{text(0,1,'؟',140)}
 </g>
 <g opacity={wide} transform={loc(0,120*(1-wide))}>
 {handset(phoneX,884,1.4,6-6*impact+stress*5*Math.sin(f*1.4),0)}
 <g opacity={1-unit(zoom*2.25)}>
 <g transform={loc(522,871)}>
 {indices(9).map(i=><g key={i}>{box(i%2?-51:-45,-192+i*45,96,45,'#f1bd9c',6)}<path d={'M'+(i%2?-18:10)+' '+(-192+i*45)+'v45'} /></g>)}
 </g>
 {indices(5).map(i=>{
 const u=((t-4.15)*1.07+i*.20+5)%1,x=310+u*472,y=881+Math.sin(u*Math.PI*2+i)*17;
 return <g key={i} transform={loc(x,y,Math.sin(Math.PI*u)**.35,10*Math.sin(9*u))} opacity={u>.48?safe:1}>
 {box(-32,-24,64,48,safe>.5?mint:Y,9,3)}
 <path d="M-28 -18L0 3 28 -18" strokeWidth={4}/></g>})}
 <g transform={loc(533,602,1-safe)}><circle r={56} fill={R}/><path d="M-18 -18l36 36m0 -36l-36 36" stroke={W} strokeWidth={12}/></g>
 <g transform={loc(835,666,impact)}><circle r={69} fill={G}/><path d="M-30 1l21 22 42 -48" strokeWidth={13}/></g>
 {label(520,1190,500,safe>.5?'الداتا توصل صحيحة':'الإشارة ضعيفة',safe>.5?mint:Y,49)}
 </g>
 {routerOnly&&<g opacity={unit((zoom-.45)/.55)}>
 <g transform={loc(520,1188+54*(1-zoom))}>
 {box(-373,-121,746,242,W,36,10)}
 {text(-92,-46,String(count),100,I,display)}
 {text(99,-34,'Mbps',48,I,mono)}
 <rect x={-301} y={40} rx={16} width={602} height={34} fill={sky}/>
 <rect x={-301} y={40} rx={16} width={6.02*count} height={34} fill={drop<.45?G:Y}/>
 <circle cx={-301+6.02*count} cy={57} r={32} fill={I}/><path d={'M'+(-314+6.02*count)+' 57h26'} stroke={W} strokeWidth={7}/>
 </g>
 {indices(2).map(i=>{
 const q=((f-165)/24+i*.5+8)%1;
 return <g key={i} transform={loc(498+211*q,904-49*Math.sin(q*Math.PI),Math.sin(Math.PI*q)**.6,-9*Math.sin(q*6.28))}>
 {box(-33,-24,66,48,drop>.7?mint:Y,8,3)}<path d="M-30 -20L0 3 30 -20" strokeWidth={4}/></g>})}
 <g transform={loc(802,646,.97+.08*Math.sin(t*7))}>
 <circle r={58} fill={drop>.88?G:Y} strokeWidth={5}/>
 {drop>.88?<path d="M-28 0l20 20 34 -41" strokeWidth={12}/>:text(0,0,'!',78,I,display)}</g>
 </g>}
 </g></g>
 {!routerOnly&&<g opacity={home} transform={pivot(520,930,1+.52*(1-home),0,0,270*(1-home))}>
 <Apartment {...timing(320)}/>
 <g opacity={1-step(10.24,10.6)}>
 <rect x={155} y={477} width={722} height={139} rx={15} stroke="none" fill={W}/>
 {text(265,537,String(count),96,I,display)}{text(421,548,'Mbps',38,I,mono)}{text(711,537,drop>.53?'فالشمبرة':'الاشتراك',46)}
 <rect x={176} y={595} width={680} height={10} rx={5} fill={sky} stroke="none"/><rect x={176} y={595} width={6.8*count} height={10} rx={5} fill={B} stroke="none"/>
 <circle cx={315} cy={810} r={101+15*Math.sin(t*8)} stroke={B} strokeWidth={7} strokeDasharray="30 14" strokeDashoffset={-130*t} opacity={drop}/>
 </g>
 </g>}<g opacity={home}>{label(540,1404,326,'مثال توضيحي',I,46)}</g>
 </svg><TopCaption pages={pages}/></AbsoluteFill>
}



