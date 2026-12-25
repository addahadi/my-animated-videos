import React from 'react';
import {Img,staticFile,interpolate} from 'remotion';
import {theme as T,EASE_IN_OUT} from '../../../theme';
import {mono,display} from '../../../fonts';
import {sec} from '../../../lib/time';
import {at,progress} from './index';
import {points,codes} from '../pairs.json';
import audio from '../signal.json';
import timeline from '../timeline.json';

type Props={f:number;id:number};
type Style=React.CSSProperties;
const {light:L,dark:D,accent:A}=T;
const {fps}=timeline;
const {ink,surface}=L;
const blue=1, yellow=3;
const ident=(i:number)=>String.fromCharCode(64+codes[i].id);
const color=(i:number)=>i===blue?A.blue:i===yellow?A.yellow:ink;
const card={borderRadius:T.radius.card,border:'3px solid '+ink,background:surface,boxShadow:T.shadow.card};
const technical={fontFamily:mono,fontWeight:800};
const pos=(left:number,top:number,width:number,height:number):Style=>({
 position:'absolute',left,top,width,height,boxSizing:'border-box',
 display:'flex',alignItems:'center',justifyContent:'center',whiteSpace:'nowrap',
});
const txt=(x:number,y:number,text:React.ReactNode,size=48,style:Style={})=>
 <div dir="rtl" style={{...pos(x-1,y-1,2,2),fontSize:size,...style}}><span>{text}</span></div>;
const latin=(text:string)=><bdi dir="ltr" style={technical}>{text}</bdi>;
const ramp=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const ease=(f:number,a:number,d=.5)=>EASE_IN_OUT(ramp(f,a,a+sec(d,fps)));
const lead=sec(.2,fps);
const mix=(x:number,y:number,k:number)=>x+(y-x)*k;
const show=(f:number,id:number,i=0)=>progress(f,at(id,i)-lead);
const line=(x:number,y:number,w:number,h:number,background:string,opacity=1)=>
 <div style={{...pos(x,y,w,h),background,opacity}}/>;
const badge=(x:number,y:number,text:React.ReactNode,bg:string=ink,fg:string=surface,opacity=1)=>
 txt(x,y,<span style={{background:bg,color:fg,borderRadius:14,padding:'6px 20px 0'}}>{text}</span>,40,{opacity});

const Key:React.FC<{i:number;x:number;y:number;k?:number;opacity?:number;outline?:boolean}>=
 ({i,x,y,k=1,opacity=1,outline=false})=>
 <div style={{...pos(x-38,y-32,76,64),...technical,scale:k,opacity,fontSize:42,
 borderRadius:13,border:outline?'3px dashed '+ink:'2px solid '+ink,
 background:outline?'transparent':color(i),color:outline?L.mono:i===yellow?ink:surface,
 boxShadow:outline?'none':'0 4px 0 rgba(11,15,21,.20)'}}>{ident(i)}</div>;

const Trace:React.FC<{full?:boolean;x:number;y:number;w:number;h:number;fill:string;play?:number}>=
 ({full=false,x,y,w,h,fill,play=1})=>
 <svg style={pos(x,y,w,h)} viewBox="0 0 960 200" preserveAspectRatio="none">
 {(full?audio.track:audio.sample).map((v,i)=><rect key={i} x={i*10} width={7}
 y={100-90*v} height={180*v} rx={3} fill={i/96<=play?fill:L.faded}/>)}
 </svg>;

const Window:React.FC<Props>=({f,id})=>{
 const reveal=id===17;
 const travel=ease(f,at(4,1),1.3);
 const expand=ease(f,at(5),1.1);
 const fit=reveal?ease(f,at(17),.85):0;
 const exit=reveal?0:ease(f,at(5,2),.6);
 const sampleX=mix(220,(reveal?375:220+310*travel),reveal?fit:1-expand);
 const sampleY=reveal?mix(710,890,fit):mix(mix(930,750,expand),1168,exit);
 const width=mix(640,165,reveal?fit:1-expand);
 const y=reveal?890:930;
 return <>
 {txt(540,478,exit>.5?'نفس المقطع':latin('Happy Birthday'),65,{color:exit>.5?D.text:ink})}
 {txt(540,582,reveal?'نفس البصمة':'الغنية كاملة',48,{opacity:reveal?fit:1-expand})}
 <div style={{opacity:reveal?fit:1-expand}}>
 <div style={{...pos(181,y-143,718,286),...card}}/>
 <Trace full x={210} y={y-80} w={660} h={160} fill={L.faded}/>
 {[0,3,6,9,12].map(t=><React.Fragment key={t}>
 {line(209+t*55,y+83,3,19,L.mono)}
 {txt(210+t*55,y+123,latin(t+'s'),29)}
 </React.Fragment>)}
 </div>
 <div style={{...pos(sampleX,sampleY-100,width,200),border:'4px solid '+(reveal?A.green:ink),background:surface,borderRadius:15,opacity:1-exit}}/>
 <Trace x={sampleX+4} y={sampleY-80} w={width-8} h={160} fill={exit>.5?L.faded:ink}/>
 {line(sampleX,sampleY-164,4,64,reveal?A.green:ink,reveal?fit:1-expand)}
 {badge(sampleX+34,sampleY-193,reveal?latin('3 s'):'؟',reveal?A.green:ink,reveal?ink:surface,reveal?fit:1-expand)}
 {!reveal&&txt(540,1100,'المقطع تاعنا',58,{opacity:expand*(1-exit)})}
 {reveal&&codes.map((c,i)=><Key key={i} i={i} x={sampleX+width*c.t/3+20} y={sampleY+64} k={.84-.54*fit}/>)}
 {txt(540,1195,reveal?'بدا المقطع فالثانية ٣':id===4?'من وين بدا؟':'ثلاث ثواني',62,{opacity:reveal?show(f,17,1):1-exit})}
 </>
};

const gx=221,gy=568,gw=642,gh=438;
const X=(t:number)=>gx+gw*t/3;
const Y=(hz:number)=>gy+gh*(1-hz/1200);
const coords=points.map(point=>[X(point.t),Y(point.hz)]);
const [[x1,y1],[x2,y2]]=coords.slice(1,3);
const Spectrum:React.FC<Props>=({f,id})=>{
 const sweep=ramp(f,at(6),at(7));
 const axis=show(f,7,1);
 const low=show(f,7,2), high=show(f,7,3);
 const focus=show(f,8), pair=show(f,8,1);
 const ask=show(f,8,2);
 const connect=ease(f,at(9)-lead,.6);
 const first=show(f,9,2),second=show(f,9,3),gap=show(f,9,4);
 const collapse=ease(f,at(10),1.02);
 const spread=ease(f,at(10,2)-lead,1.1);
 const title=id===6?'نفس المقطع':id===7?'Spectrogram':id===8?'وين راه الضو قوي؟':id===9?'زوج نقاط':spread>.5?'بصمة المقطع':'كود واحد';
 return <>
 {txt(540,466,title,65)}
 <div style={{...pos(gx,gy,gw,gh),background:D.bg,borderRadius:12,outline:'3px solid '+D.glow,overflow:'hidden'}}>
 <Img src={staticFile('shazam/landmarks.png')} style={{width:'100%',height:'100%',opacity:1-.72*pair,clipPath:'inset(0 '+100*(1-sweep)+'% 0 0)'}}/>
 </div>
 <svg width={1080} height={1300} style={pos(0,0,1080,1300)}>
 {[0,1,2,3].map(i=><g key={i} opacity={axis}>
 <path d={`M${X(i)} ${gy}v${gh+12}`} stroke={D.mono} strokeDasharray="5 10" opacity={.32} strokeWidth={2}/>
 <text x={X(i)} y={gy+54+gh} fill={D.text} textAnchor="middle" style={technical} fontSize={33}>{i}s</text>
 </g>)}
 {id===6&&<path d={`M${X(3*sweep)} ${gy}v${gh}`} stroke={D.marker} strokeWidth={5}/>}
 <g opacity={axis*(1-focus)}>
 <path d={`M${gx} ${gy+gh}h${gw*ease(f,at(7,1),1.36)}`} stroke={D.marker} strokeWidth={7}/>
 <path d={`M${gx-24} ${gy+gh}v-${gh}l-10 17m10 -17l10 17`} stroke={D.marker} strokeWidth={4} fill="none" opacity={low}/>
 </g>
 {[0,1].map(i=><rect key={i} x={gx} y={i?gy:gy+gh-172} width={gw} height={172}
 fill={D.marker} opacity={.25*(i?high:low-high)*(1-focus)}/>)}
 {coords.slice(0,-1).map(([x,y],i)=>{
 const t=i===blue?connect:progress(f,at(10,2)+sec(.13*i,fps));
 const [u,v]=coords[i+1];
 return <line key={i} x1={x} y1={y} x2={mix(x,u,t)} y2={mix(y,v,t)}
 stroke={i===blue&&collapse>.5?A.blue:i===blue?D.marker:i===yellow?A.yellow:D.text} strokeWidth={i===blue||i===yellow?9:5}/>;
 })}
 {coords.map(([x,y],i)=>{
 const k=i===blue?focus:i===2?pair:progress(f,at(10,2)+sec(.13*(i-1),fps));
 return <g key={i} opacity={k}>
 <circle cx={x} cy={y} r={17+22*(1-k)} fill={D.bg} stroke={D.marker} strokeWidth={4}/>
 <circle cx={x} cy={y} r={7} fill={D.text}/>
 </g>})}
 {[[x1,y1,first],[x2,y2,second]].map(([x,y,k],i)=><g key={i} opacity={1-spread}>
 <path d={`M${x} ${y+18}V${gy+gh-15}`} stroke={D.text} strokeWidth={3} strokeDasharray="6 7" opacity={ask}/>
 <path d={`M${x+21} ${y}h115`} stroke={D.marker} strokeWidth={3} strokeDasharray="6 6" opacity={k}/>
 <text x={x+145} y={y+10} style={technical} fill={D.text} fontSize={35} opacity={k}>{points[i+1].hz} Hz</text>
 </g>)}
 <path d={`M${x1} 966v16H${x2}v-16`} stroke={D.delta} fill="none" strokeWidth={5} opacity={ask*(1-spread)}/>
 </svg>
 {id===6&&<Trace x={gx} y={1100} w={gw} h={135} fill={D.marker} play={sweep}/>}
 {id===7&&<>
 {txt(540,1179,high?'الحادّ لفوق':low?'الغليظ لتحت':'الوقت يمشي لليمين',52,{color:D.marker,opacity:axis})}
 {badge(732,high?640:934,high?'حادّ':'غليظ',D.panel,D.text,low)}
 </>}
 {id===8&&txt(540,1188,ask?'شحال بيناتهم؟':pair?'نختارو زوج نقاط':'هنا تردّد بارز',54,{color:D.marker})}
 {id>=9&&<>
 {id===9&&txt(540,1190,'نربطوهم ببعض',52,{opacity:1-first})}
 {[first,second,gap].map((v,i)=>
 <div key={i} style={{...pos(mix(188+i*241,428,collapse),1120,222,142),borderRadius:18,background:D.panel,opacity:v*(1-collapse),scale:1-.48*collapse}}>
 {txt(111,40,['التردّد ١','التردّد ٢','المدّة'][i],34,{color:D.mono})}
 {txt(111,96,latin(i===2?'≈ 0.5 s':points[i+1].hz+' Hz'),40)}
 </div>)}
 {id===10&&<>
 {txt(540,1115,spread>.55?'كل زوج عندو كود':latin('440 Hz   ·   790 Hz   ·   0.5 s'),36,{opacity:collapse})}
 {codes.map((c,i)=>{
 const k=i===blue?collapse:progress(f,at(10,2)+sec(.13*i,fps));
 const origin=(coords[i][0]+coords[i+1][0])/2;
 const x=mix(origin,300+120*i,spread);
 return <React.Fragment key={i}>
 <svg style={pos(0,0,1080,1300)}>
 <line x1={origin} y1={(coords[i][1]+coords[i+1][1])/2}
 x2={i===blue?mix(540,420,spread):x} y2={1170} stroke={D.mono}
 strokeWidth={2} opacity={.52*k*spread} strokeDasharray="6 8"/>
 </svg>
 <Key i={i} x={i===blue?mix(540,420,spread):x} y={i===blue?1210:mix(coords[i][1],1210,k)} k={k} opacity={k}/>
 </React.Fragment>
 })}
 </>}
 </>}
 </>;
};
// Match the same lookup label to song positions, then hold all tracks to one scale.
const start=[0,12,3];
const names=['المقطع تاعنا','الغنية اللولة','الغنية الثانية'];
const rows=[580,842,1104];
const axisX=(t:number)=>254+t*212;
const Board:React.FC<Props>=({f,id})=>{
 const open=show(f,11,1),query=ease(f,at(11,2)-lead,.58);
 const lookup=show(f,11,3),times=show(f,11,4);
 const flatten=ease(f,at(12),.75);
 const align=ease(f,at(12,1),.83);
 const measure=ease(f,at(13,2),1.13);
 const target=show(f,13,3);
 const test1=ease(f,at(14),.72);
 const early=show(f,14,2);
 const test2=ease(f,at(15)-lead,.68);
 const exact=show(f,15,1);
 const win=show(f,16,2);
 const landing=rows[0]+262*(test1+test2);
 const indexY=760;
 const bx=axisX(.5),yx=axisX(1.5);
 const keyX=mix(mix(420,318,query),bx,flatten);
 const keyY=mix(mix(601,indexY,query),rows[0],flatten);
 const inIndex=1-flatten;
 return <>
 <div style={{opacity:inIndex}}>
 {txt(540,453,open?'فهرس الغنايات':'بصمة المقطع',60)}
 {codes.map((c,i)=>i!==blue&&<Key key={i} x={300+120*i} y={601} i={i} opacity={1-.78*query}/>)}
 {line(181,687,718,3,L.faded,open)}
 {txt(615,indexY,query?'نقلبو على نفس الكود':'كل كود وين جا؟',43,{opacity:open})}
 <div style={{...pos(271,indexY-41,94,82),border:'3px dashed '+L.mono,borderRadius:13,opacity:open*(1-query)}}/>
 {txt(540,1252,'وقت الكود في كل غنية',43,{opacity:times})}
 </div>
 {rows.map((y,row)=>{
 const chosen=row===0||id<=12||row===1&&id===14||row===2&&id>=15;
 const intro=row===0?flatten:progress(f,at(11,3)+(row-1)*sec(.28,fps));
 const xShift=(row===1?133:row===2?267:0)*(1-align);
 const yy=row===0?y:mix(929+(row-1)*187,y,flatten);
 const match=row===2?win:0;
 const a=row===1?1-win:1;
 const revealed=row===0?target:row===1?early:exact;
 const ty=row===1?axisX(1.02):yx;
 return <div key={row} style={{opacity:intro*(chosen?1:.43)*a}}>
 <div style={{...pos(180,yy-87,720,174),...card,borderColor:match?A.green:ink,borderWidth:match?6:3}}/>
 {badge(mix(578,727,flatten),yy-83*flatten,names[row],ink,surface)}
 {row!==0&&txt(782,yy,latin((start[row]+.5).toFixed(1)+'s'),40,{opacity:times*inIndex})}
 {line(224,yy-2,630,4,L.faded,flatten)}
 {[0,.5,1,1.5,2,2.5].map(t=><React.Fragment key={t}>
 {line(axisX(t),yy+33,2,9,ink,flatten)}
 {txt(axisX(t),yy+63,latin((start[row]+t).toFixed(1)),29,{opacity:row===0?flatten:align,color:L.inkSoft})}
 </React.Fragment>)}
 {row>0&&<Key i={blue} x={mix(318,bx+xShift,flatten)} y={yy}/>}
 <Key i={yellow} x={ty} y={yy} k={revealed} opacity={revealed}/>
 {row===1&&<>
 {line(ty+43,yy,Math.max(0,yx-ty-86),4,A.red,early)}
 {txt(yx,yy,'×',62,{opacity:early,color:A.red})}
 </>}
 {row!==1&&[0,2,4].map((i,n)=>{
 const k=progress(f,at(16)+sec(.36*n+.38*row,fps));
 return <Key key={i} i={i} x={axisX(codes[i].t)} y={yy-36*(1-k)} k={k}/>;
 })}
 {match>0&&badge(311,yy-86,'تطابق',A.green,ink,match)}
 </div>
 })}
 <Key i={blue} x={keyX} y={keyY} k={1+.17*Math.sin(Math.PI*progress(f,at(13,1)))}/>
 {id>=13&&<>
 {line(bx,rows[0]-77,(yx-bx)*measure,4,ink)}
 {line(bx,rows[0]-77,4,22,ink,measure)}
 {line(yx,rows[0]-77,4,22,ink,target)}
 {txt((bx+yx)/2,454,'ثانية وحدة',44,{opacity:measure})}
 {[bx,yx].map(x=><div key={x} style={{...pos(x,rows[0]+34,0,Math.max(0,landing-rows[0]-72)),borderLeft:'3px dashed '+L.inkSoft,opacity:.5*(1-win)}}/>)}
 <Key x={yx} y={landing} i={yellow} opacity={test1*(1-early+test2)*(1-exact)} outline/>
 </>}
 {id===12&&txt(540,1253,'كود واحد ما يكفيش',47,{opacity:show(f,12,2)})}
 {id===13&&txt(540,1253,'الوقت بالثواني',41,{color:L.inkSoft})}
 {id===14&&badge(540,1253,'جا بكري',A.red,ink,early)}
 {id===15&&badge(540,1253,'جا في وقتو',ink,surface,exact)}
 {id===16&&txt(540,1253,'نفس الكودات بنفس التوقيت',47)}
 </>;
};
export const Lesson:React.FC<Props>=props=>{
 if(props.id<=5||props.id===17)return <Window {...props}/>;
 if(props.id<=10)return <Spectrum {...props}/>;
 return <Board {...props}/>;
};
