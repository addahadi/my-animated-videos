import React from 'react';
import {Img,staticFile,interpolate,spring} from 'remotion';
import {theme as T,EASE_OUT,SPRING} from '../../../theme';
import {mono,display} from '../../../fonts';
import {ImageCard} from '../../../components/Banking';
import {sec} from '../../../lib/time';
import tl from '../timeline.json';
import data from '../signal.json';

const {light:L,dark:D,accent:A,motion:M}=T;
const {fps}=tl;
const {ink,surface}=L;
const border=T.stroke.card+'px solid '+ink;
const card={background:surface,border,borderRadius:T.radius.card,boxShadow:T.shadow.card};
const code={fontFamily:mono,fontSize:T.type.monoPill,fontWeight:800};
const big={fontFamily:display,fontSize:T.type.numberSize,fontWeight:900};
export const at=(id:number,i=0)=>tl.scenes[id-1].props.events[i];
const clamp=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const progress=(f:number,a:number,d:number=M.enter)=>EASE_OUT(clamp(f,a,a+sec(d,fps)));
const pop=(f:number,a:number)=>spring({frame:f-a,fps,config:SPRING.pop});
const pulse=(f:number,a:number)=>Math.sin(Math.PI*clamp(f,a,a+sec(M.enter,fps)));
type Scene=React.FC<{f:number;id:number}>;
type Style=React.CSSProperties;
const box=(x:number,y:number,w:number,h:number):Style=>({position:'absolute',left:x-w/2,top:y-h/2,width:w,height:h,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',whiteSpace:'nowrap',fontSize:48});
const label=(y:number,text:React.ReactNode,style:Style={},x=540)=><div dir="rtl" style={{...box(x,y,730,90),...style}}>{text}</div>;
const tag=(text:React.ReactNode,bg:string=ink,color:string=surface)=><span style={{background:bg,color,padding:'6px 26px 0',borderRadius:T.radius.pill,lineHeight:1.4,boxShadow:T.shadow.card}}>{text}</span>;
const Wave=({full=false,pos=1,color=ink}:{full?:boolean;pos?:number;color?:string})=><svg viewBox="0 0 672 150" width="100%" height="100%" preserveAspectRatio="none">
 {(full?data.track:data.sample).map((v,i)=>{
 const h=5+Math.sqrt(v)*63;
 return <path key={i} d={`M${i*7+3} ${75-h}v${2*h}`} stroke={i/96<=pos?color:L.faded} strokeWidth={4.6} strokeLinecap="round"/>;
 })}
 {pos<1&&<path d={`M${pos*672} 0v150`} stroke={A.red} strokeWidth={5}/>}
</svg>;
const Challenge:Scene=({f,id})=>{
 const replay=id===19,play=id===2||(replay&&f<at(19,3));
 const t=(f-at(id))/fps;
 const answer=id===3?progress(f,at(3,1),M.exit):0;
 const beat=play?Math.max(...data.onsets.map(s=>pulse(f,at(id)+sec(s,fps)))):0;
 const count=3-Math.floor(t);
 const closing=id===18||replay&&f<at(19,3);
 return <>
 {label(484,closing?'من أيّ نوتة عرفتها؟':'نتا ولا شازام؟',{fontSize:closing?78:98,fontWeight:900})}
 <div style={{...box(540,742,716,320)}}>
 {[0,1].map(i=><div key={i} style={{...box(i?570:146,160,278,312),...card,rotate:(i?2:-2)+'deg',scale:1+.055*(pulse(f,at(1,i?1:2))+beat)}}>
 {i?<svg style={box(139,118,162,162)} viewBox="0 0 160 160" fill="none" stroke={ink} strokeLinecap="round" strokeWidth={12}>
 <path d="M20 92V74a60 60 0 0 1 120 0v18"/><rect x="14" y="80" width="33" height="60" rx="14" fill={A.yellow}/><rect x="113" y="80" width="33" height="60" rx="14" fill={A.yellow}/>
 {[0,1,2].map(k=><path key={k} d={`M${62+k*18} 95 v${-18-18*Math.sin(k+f*.23)}`} strokeWidth={8}/>)}</svg>:
 <ImageCard src="shazam/images/shazam.svg" width={158} height={158} natural={{w:84,h:84}} style={{left:57,top:32}}/>}
 {label(249,i?'نتا':'شازام',{fontSize:56},136)}
 </div>)}
 <div style={{...box(358,160,116,116),...card,background:ink,color:surface,borderRadius:'50%',fontFamily:display,fontWeight:900,fontSize:play?76:40,scale:play?1+.13*pulse(f,at(id,Math.floor(t))):1}}> {play?count:'VS'} </div>
 </div>
 {label(955,'محاكاة',{fontSize:32,color:L.inkSoft},329)}
 <div style={{...box(540,1080,708,160),...card,padding:18,transform:'perspective(900px) rotateX('+180*answer+'deg)'}}>
 {answer<.5?<Wave pos={play?t/3:1}/>:<div style={{transform:'rotateX(180deg)',...big,fontSize:62}}>Happy Birthday<div style={{...code,fontSize:24}}>RUNTIME.TECH · INSTRUMENTAL</div></div>}
 </div>
 {label(1234,tag(id===3?'كيفاش دارها؟':play?'ركّز مع اللحن':'عندك ٣ ثواني',A.yellow,ink),{fontSize:43,rotate:'-2deg',scale:1+.07*pulse(f,at(3,2))})}
 </>;
};
const TrackWindow:Scene=({f,id})=>{
 const done=id===17;
 const z=done?1-progress(f,at(17),.76):progress(f,at(5),.94);
 const x=done?366:366+155*Math.sin(Math.PI*clamp(f,at(4,1),at(5)));
 const anchor=x+(540-x)*z;
 const show=done?progress(f,at(17,1)):0;
 return <>
 {label(530,'Happy Birthday',{...big,fontSize:78})}
 {label(610,'RUNTIME.TECH  /  00:12',{...code,color:L.mono})}
 <div style={{...box(540,857,738,248),...card,padding:18}}>
 <Wave full color={L.faded}/>
 </div>
 <div style={{...box(anchor,857,174+510*z,214+70*z),border:'5px solid '+(done?A.green:ink),background:surface,borderRadius:T.radius.pill,padding:8}}>
 <Wave/>
 {done&&[.5,.85,1.5,2.05,2.65].map((sec,i)=><div key={i} style={{position:'absolute',left:(sec/3*100)+'%',bottom:8,width:14,height:14,background:i===0?A.blue:i===2?A.yellow:ink,rotate:i===2?'45deg':'0deg',borderRadius:3,opacity:show}}/>)}
 </div>
 {label(1055,<bdi dir="ltr">{show?'00:03':z>.5?'3 SEC':'?:??'}</bdi>,{...code,fontSize:55,scale:1+.2*pulse(f,at(17,1))},anchor)}
 {label(1190,tag(done?'هنا بدا المقطع':id===5?'نفس الثلاث ثواني':'من وين بدا؟',done?A.green:ink,done?ink:surface),{opacity:done?show:1})}
 </>;
};
const pts=data.peaks.map(p=>({x:p.time*220,y:440*(1-p.height)}));
const [p,q]=pts;
const Spectrum:Scene=({f,id})=>{
 const read=clamp(f,at(6),at(7));
 const pair=progress(f,at(9));
 const fold=progress(f,at(10),1);
 const strip=progress(f,at(10,2));
 const delta=progress(f,at(8,2)-sec(M.dim,fps));
 const axis=progress(f,at(7,1));
 return <>
 {label(478,id<7?'شوف الصوت':id<9?'Spectrogram':id===9?'زوج نقاط':'بصمة الصوت',{fontSize:70,fontWeight:900})}
 <div style={{...box(540,796,660,440),outline:'3px solid '+D.glow,background:D.bg}}>
 <Img src={staticFile('shazam/spectrum.png')} style={{width:'100%',height:'100%',clipPath:'inset(0 '+100*(1-read)+'% 0 0)',opacity:1-.53*pair}}/>
 <svg width={660} height={440} style={{position:'absolute',overflow:'visible'}}>
 {[0,1,2,3].map(i=><g key={i} opacity={axis}>
 <path d={`M${220*i} 0v452`} stroke={D.text} strokeDasharray="5 9" opacity={.38} strokeWidth={2}/>
 <text x={220*i} y={484} fill={D.text} textAnchor="middle" style={code}>{i}s</text></g>)}
 {id===6&&<path d={`M${660*read} 0v440`} stroke={D.marker} strokeWidth={6}/>}
 <path d="M0 440H660" stroke={D.marker} pathLength={1} strokeDasharray={1} strokeDashoffset={1-progress(f,at(7,1),1.4)} strokeWidth={5}/>
 {[0,1].map(i=><rect key={i} x={0} y={i?0:280} width={660} height={160} fill={D.marker} opacity={.29*pulse(f,at(7,i+2))}/>)}
 {pts.map(({x,y},i)=><g key={i} opacity={progress(f,at(8,i))}>
 <circle cx={x} cy={y} r={21+13*pulse(f,at(8,i))} fill="none" stroke={D.delta} strokeWidth={5}/>
 <circle cx={x} cy={y} r={6} fill={D.delta}/>
 <path d={`M${x} ${y}V436`} stroke={D.delta} strokeWidth={3} strokeDasharray="6 5" opacity={delta}/>
 <g opacity={progress(f,at(9,2+i))}>
 <path d={`M${x} ${y-25}V${160-i*90}`} stroke={D.marker} strokeWidth={3}/>
 <text x={x} y={137-i*90} style={code} textAnchor="middle" fill={D.marker}>{data.peaks[i].hz} Hz</text>
 </g></g>)}
 <path d={`M${p.x} ${p.y} L${q.x} ${q.y}`} stroke={D.delta} pathLength={1} strokeDasharray={1} strokeDashoffset={1-pair} strokeWidth={5}/>
 <path d={`M${p.x} 405v16H${q.x}v-16`} stroke={D.delta} strokeWidth={5} fill="none" opacity={delta}/>
 </svg>
 </div>
 {id===6?<div style={box(540,1174,660,120)}><Wave pos={read} color={D.marker}/></div>:
 id===7?label(1180,f<at(7,2)?<bdi dir="ltr">الوقت →</bdi>:f<at(7,3)?'↓  غليظ':'↑  حادّ',{color:D.marker}):
 id===8?label(1180,tag(delta?'شحال فات بيناتهم؟':'تردّد بارز',D.panel,D.text)):
 <>
 {[...data.peaks.map(v=>v.hz+' Hz'),'≈ 1 s'].map((v,i)=><div key={v} style={{...box(540+(i-1)*231*(1-fold),1180,205,94),...code,background:D.panel,borderRadius:T.radius.pill,opacity:progress(f,at(9,2+i))*(1-fold),scale:1+.13*pulse(f,at(9,2+i))}}>{v}</div>)}
 {id===10&&<div style={box(540,1180,660,140)}>
 {Array.from({length:7},(_,i)=><div key={i} style={{...box(330+(i-3)*93*strip,70,61,61),border:'3px solid '+D.text,borderRadius:i===5?6:13,rotate:i===5?'45deg':'0deg',background:i===3?A.blue:i===5?A.yellow:D.glow,scale:i===3?pop(f,at(10,1)):pop(f,at(10,2)+Math.abs(i-3)*sec(.13,fps))}}/>)}
 </div>}
 </>}
 </>;
};
const IndexCard:Scene=({f})=>{
 const open=progress(f,at(11,1));
 const insert=progress(f,at(11,2));
 return <>
 {label(475,'فهرس البصمات',{fontSize:75})}
 {[2,1,0].map(i=><div key={i} style={{...box(540,780-35*i*open,664,234),...card,rotate:(i-1)*open*3+'deg',opacity:i?open:1}}>
 <div style={{...box(132,0,195,58),...code,...card}}>INDEX 0{i+1}</div>
 {i===0&&<><div style={{...box(105,134-198*(1-insert),66,66),background:A.blue,border,borderRadius:12,opacity:insert}}/>
 <div style={{...box(388,130,395,90),...code,fontSize:44}}>{insert>.6?'# 7F2A':'# – – – –'}</div></>}
 </div>)}
 {['اللولة','الثانية'].map((name,i)=>{
 const t=progress(f,at(11,3)+i*sec(M.stagger,fps));
 return <div key={name} style={{...box(540,1030+151*i+40*(1-t),676,122),...card,opacity:t}}>
 <div style={box(512,60,260,80)}>{name}</div>
 <div style={{...box(172,60,260,80),...code,fontSize:42,opacity:progress(f,at(11,4))}}>{i?'00:03.50':'00:12.50'}</div>
 </div>})}
 </>;
};
const MatchBoard:Scene=({f,id})=>{
 const ready=progress(f,at(13,3)-sec(M.dim,fps));
 const testA=progress(f,at(14,2));
 const testB=progress(f,at(15,1));
 const win=progress(f,at(16,2));
 const ghost=progress(f,at(14),.65)+progress(f,at(15),.65);
 const extras=[410,650,770];
 return <>
 {['المقطع','اللولة','الثانية'].map((v,i)=>{
 const show=i===0?1:progress(f,at(12)+i*sec(M.stagger,fps));
 const active=i===0||id===12||i===1&&id===14||i===2&&id>=15;
 const y=590+250*i;
 const offset=i? (i===1?165:350)*(1-progress(f,at(12,1),.72)):0;
 const yellow=i===0?ready:i===1?testA:testB;
 return <div key={i} style={{opacity:show*(active?1:.45)*(i===1?1-win:1)}}>
 <div style={{...box(540,y,716,169),...card,borderColor:i===2&&win?A.green:ink}}/>
 {label(y-84,tag(v),{fontSize:39},763)}
 <div style={{...box(540,y,600,5),background:L.faded}}/>
 {extras.map((x,k)=>{
 const hit=i===0?progress(f,at(16)):i===1?0:progress(f,at(16,1)+k*sec(.15,fps));
 return <div key={k} style={{...box(x+(i===1?45:0),y,18,34+27*hit),background:hit?ink:L.faded,borderRadius:8}}/>
 })}
 <div style={{...box(340+offset,y,54,54),background:A.blue,border,borderRadius:10,scale:1+.28*pulse(f,at(13,1))}}/>
 <div style={{...box(i===1?450:540,y,45,45),background:A.yellow,border,rotate:'45deg',scale:yellow}}/>
 {i===1&&testA>0&&label(y,'×',{color:A.red,fontSize:78,opacity:testA},540)}
 {i===2&&label(y-82,tag('✓',A.green,ink),{scale:win},300)}
 </div>})}
 <div style={{...box(440,532,200,24),border:'4px solid '+ink,borderBottom:0,opacity:progress(f,at(13,2))}}/>
 {label(474,<bdi dir="ltr">1 s</bdi>,{...code,fontSize:40,opacity:progress(f,at(13,2))},440)}
 <div style={{...box(540,590+ghost*125,3,250*ghost),borderLeft:'4px dashed '+L.inkSoft,opacity:.45*(1-win)}}/>
 <div style={{...box(540,590+ghost*250,60,60),rotate:'45deg',border:'4px dashed '+ink,opacity:ghost>0?1-testB:0}}/>
 {label(1244,tag(id===12?'نفس الكود… شكون فيهم؟':id===13?'بيناتهم ثانية وحدة':id===14?'جا بكري':id===15?'جا في وقتو':'نفس التوقيت',id===14?A.red:id===16?A.green:ink,id===14||id===16?ink:surface),{fontSize:46,opacity:id===14?testA:id===15?testB:id===13?ready:1})}
 </>;
};
export const scenes:Record<string,Scene>={Challenge,TrackWindow,Spectrum,PeakPair:Spectrum,IndexCard,MatchBoard};
