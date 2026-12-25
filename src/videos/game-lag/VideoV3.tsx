import React from 'react';
import {AbsoluteFill,Img,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {arabic,mono,display} from '../../fonts';
import {GridCanvas} from '../../components/Canvas';
import {TopCaption} from './CaptionTrack';
import {LevelMeter} from '../../components/world/Hud';

import plan from './timeline-v3.json';
import pages from './pages-v3.json';

const ink='#0B0F15',paper='#EEEEEA',y='#EECE61',b='#556BD1',r='#E65856',green='#32AF7A',mint='#C4E6D3',sky='#CDD4F2',sand='#F3E2A8';
const cl=(t:number)=>Math.min(1,Math.max(0,t));
const phase=(f:number,a:number,z:number)=>cl((f-a)/(z-a));
const ease=(f:number,a:number,z:number)=>{const q=phase(f,a,z);return q*q*(3-2*q)};
const at=(x:number,h:number,k=1)=>'translate('+x+' '+h+') scale('+k+')';
const rect=(x:number,h:number,w:number,d:number,c=paper,radius=15,sw=4)=><rect x={x} y={h} width={w} height={d} fill={c} rx={radius} stroke={ink} strokeWidth={sw}/>;
const card=(x:number,h:number,w:number,d:number,c=paper,rad=20)=><g><rect x={x+7} y={h+10} width={w} height={d} rx={rad} fill={ink} opacity=".18"/>{rect(x,h,w,d,c,rad,4)}</g>;
const line=(x:number,h:number,u:number,v:number,c=ink,w=4,dash?:string)=><line x1={x} y1={h} x2={u} y2={v} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round"/>;
const dot=(x:number,h:number,d:number,c=paper,sw=4)=><circle cx={x} cy={h} r={d} fill={c} stroke={ink} strokeWidth={sw}/>;
const txt=(s:string,x:number,h:number,size=48,c=ink,font=arabic)=><text x={x} y={h} fill={c} fontFamily={font} fontSize={size} fontWeight="800" textAnchor="middle" direction={/[ء-ي]/.test(s)?'rtl':'ltr'}>{s}</text>;
const badge=(s:string,x:number,h:number,w:number,c=paper,size=45)=><g>{card(x-w/2,h-38,w,76,c,18)}{txt(s,x,h+16,size,c===ink?'white':ink,/[ء-ي]/.test(s)?arabic:display)}</g>;
function Player({x,h,enemy=false,scale=1}:{x:number;h:number;enemy?:boolean;scale?:number}){
 const c=enemy?b:y;
 return <g transform={at(x,h,scale)}><g transform={enemy?'rotate(180)':''}>
 <ellipse cy={9} rx={60} ry={78} fill={ink} opacity=".17"/>
 {rect(-43,-66,80,132,c,29)}{rect(-57,-39,28,78,c,11)}
 {rect(10,-14,94,28,ink,5)}{rect(85,-8,35,16,'#535965',3)}
 {rect(26,-44,40,34,c,15)}{rect(28,8,46,34,c,14)}
 {dot(0,0,47,c)}{rect(8,-35,38,70,ink,16)}{line(23,-21,23,3,'white',7)}
 <path d="M-30 10 Q-34 -13 -17 -22" stroke="white" strokeWidth="7" opacity=".7" fill="none" strokeLinecap="round"/>
 {rect(-18,-49,27,12,'#686C77',6)}{rect(-18,37,27,12,'#686C77',6)}</g></g>
}
function Crate({x,h,w,d}:{x:number;h:number;w:number;d:number}){
 return <g transform={at(x,h)}>{card(0,0,w,d,r,8)}
 {rect(11,11,w-22,d-22,'#D64C46',4,3)}
 {Array.from({length:6},(_,i)=><g key={i}>{line(24+i*(w-48)/5,20,24+i*(w-48)/5,d-20,'#A43635',9)}{line(21+i*(w-48)/5,20,21+i*(w-48)/5,d-22,'#F77B69',4)}</g>)}
 {[0,w-16].map(a=>[0,d-16].map(z=><g key={a+':'+z}>{rect(a,z,16,16,'#F89B82',1,3)}</g>))}
 {rect(w/2-33,d/2-20,66,40,'#FFEBD1',4,2)}{txt('B',w/2,d/2+12,34,ink,mono)}</g>
}
type RackState='idle'|'checking'|'confirmed';
function RackServer({x,h,f,k=1,state='idle'}:{x:number;h:number;f:number;k?:number;state?:RackState}){
 const checking=state==='checking';
 const color=checking?'#FFBC47':state==='confirmed'?'#5AF0AA':'#7FB8FF';
 const active=checking?2-Math.floor(f/9)%3:Math.floor(f/16)%3;
 return <g transform={at(x,h,k)} strokeLinejoin="round">
  <path d="M-141 118h263l36-24v16l-34 27h-265Z" fill={ink} opacity=".17"/>
  <path d="M-144 -92l33 -26h256l-32 26Z" fill="#EBEFF7" stroke={ink} strokeWidth={5}/>
  <path d="M113 -92l32 -26V91l-32 27Z" fill="#7C8BA4" stroke={ink} strokeWidth={5}/>
  {[-65,5,75].map(z=><g key={z}>{line(121,z,138,z-14,ink,3)}</g>)}
  {rect(-144,-93,258,211,'#263346',7,5)}
  {[-138,96].map(u=><g key={u}>{rect(u,-87,12,199,'#ACB9CB',3,1)}
   {[-72,-18,49,94].map(z=><circle key={z} cx={u+6} cy={z} r={3.6} fill={ink}/>)}</g>)}
  {[0,1,2].map(i=><g key={i} transform={at(-122,-84+i*66)}>
    {rect(0,0,214,60,'#BFCBDA',5,3)}
    {rect(7,7,200,46,'#1D293B',4,2)}
    {[0,1,2,3].map(n=><g key={n} transform={at(12+n*26,12)}>
      {rect(0,0,21,36,'#53637C',3,2)}
      {line(5,7,16,7,'#D7E1EA',3)}
      {line(5,27,16,27,(Math.floor(f/6)+n+2*i)%7===0?color:'#273445',4)}
    </g>)}
    {[0,1,2,3,4,5].map(n=><g key={n}>{line(124+n*6,16,124+n*6,44,'#748399',3)}</g>)}
    {rect(165,14,34,12,i===active||state==='confirmed'?color:'#536076',3,1)}
    {rect(165,34,19,9,'#52DE9B',2,1)}
    <circle cx={194} cy={38} r={4} fill={(f+9*i)%31<8?'#F5CB58':'#687A8B'}/>
  </g>)}
 </g>
}
function Floor({h,d}:{h:number;d:number}){
 return <g>{card(88,h,904,d,'#F5F4ED',32)}
 <rect x={94} y={h+6} width={892} height={d-12} rx={28} fill="url(#floor)"/>
 {[[111,h+20,sky],[811,h+20,mint],...(h===560?[]:[[111,h+d-76,sand],[811,h+d-76,'#F5D5BE']])].map(([x,z,c],i)=><g key={i}>{rect(+x,+z,154,55,String(c),8,3)}{rect(+x+8,+z+8,138,39,'none',4,1)}{line(+x+73,+z+10,+x+73,+z+46,ink,2,'5 5')}{rect(+x+16,+z+15,25,21,paper,3,2)}</g>)}</g>
}
function Ring({x,h,k=1}:{x:number;h:number;k?:number}){
 return <g transform={at(x,h,k)}>{[ink,y].map((c,i)=><circle key={c} r={64} fill="none" stroke={c} strokeWidth={i?9:15}/>)}{[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+')'}>{line(0,-78,0,-51,ink,7)}</g>)}</g>
}
function TwinViews({f}:{f:number}){
 const shot=f>=1512,t=f-(shot?1512:171);
 return <>{[0,1].map(i=>{
 const top=548+i*440,h=top+249,py=h-(i?52:128)*(shot?ease(t,1,47):i?ease(t,115,150):ease(t,76,116));
 return <g key={i} opacity={shot?1:i ? .55+.45*ease(t,125,143):1-.31*ease(t,135,155)}><Floor h={top} d={378}/>
 {badge(i?'عندو':'عندك',540,top+31,220,i?sky:y)}
 {line(167,h,903,h,'#999A99',3,'14 16')}
 {i===1&&<path d={'M755 '+h+'l-438 -24v48Z'} fill={b} opacity=".14"/>}
 <Player x={333} h={py} scale={.96}/><Crate x={482} h={top+90} w={142} d={136}/>
 <Player x={804} h={h} enemy scale={.87}/>
 {i||t<(shot?20:96)?line(706,h,365,h,i?r:green,6,'15 11'):<>{line(706,h,625,h-40,green,6,'12 9')}{dot(625,h-40,11,mint)}</>}
 {i===1&&t>(shot?42:151)&&<Ring x={340} h={h} k={.75+.05*Math.sin(t/4)}/>}
 {i===1&&shot&&f>=1625&&f<1648&&<>{line(700,h,344,h,r,9)}{dot(347,h,14+phase(f,1625,1648)*22,y)}</>}
 </g>})}</>
}
const packet=(x:number,h:number,s='A',c=y,k=1)=><g transform={at(x,h,k)}>{card(-59,-43,118,86,c,12)}
 <path d="M-51 -33 L0 4 L51 -33" fill="none" stroke={ink} strokeWidth={4}/>
 {dot(0,7,26,paper,3)}{txt(s,0,20,36,ink,mono)}</g>;
function PC({x,h,c=y}:{x:number;h:number;c?:string}){return <g transform={at(x,h)}>{rect(-16,41,32,37,paper,4)}{line(-52,76,52,76,ink,9)}{card(-99,-76,198,128,paper,15)}{rect(-86,-62,172,100,c,7,3)}<Player x={0} h={-12} scale={.55} enemy={c===sky}/></g>}
function Router({f}:{f:number}){
 const transmitting=f>=815&&f<848;
 return <g transform={at(540,948)} strokeLinejoin="round">
  {[-1,1].map(side=><g key={side}>
   {line(side*76,-38,side*99,-158,ink,18)}
   {line(side*76,-38,side*99,-158,'#455366',9)}
   {rect(side*77-12,-68,24,42,'#405068',5,4)}
  </g>)}
  {card(-113,-15,226,63,'#263547',14)}
  <path d="M-111 -13L-84 -59Q-81 -65 -74 -65H74Q81 -65 84 -59L111 -13Q115 -1 102 0H-102Q-115 -1 -111 -13Z" stroke={ink} strokeWidth={5} fill="#EDF0F2"/>
  {[0,1,2].map(i=><g key={i}>
   {line(-82+i*10,-16,-70+i*10,-47,'#8190A4',4)}
   {line(82-i*10,-16,70-i*10,-47,'#8190A4',4)}
  </g>)}
  <path d="M-32 -37Q0 -61 32 -37M-20 -27Q0 -43 20 -27" fill="none" stroke={b} strokeWidth={7} strokeLinecap="round"/>
  <circle cy={-16} r={5} fill={b}/>
  {[0,1,2,3,4,5].map(i=><g key={i}>{rect(-95+i*25,18,16,10,i===0||transmitting&&(i+Math.floor(f/5))%3!==0?'#60F0AA':'#607487',3,1)}</g>)}
  {rect(64,10,34,26,'#8E9CB0',4,2)}
  <path d="M81 14v9m-6 -5a9 9 0 1 0 12 0" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round"/>
 </g>
}
function KeyMove({f}:{f:number}){
 const local=f>=481, p=local?ease(f,503,525):ease(f,443,472), pressed=local?f>501&&f<528:f>333&&f<364;
 const trip=local?phase(f,503,577):phase(f,347,443);
 return <><Floor h={578} d={754}/>
 {badge(local?(f>573?'Client-Side Prediction':'عندك'):'لوكان تستنّى؟',540,625,local&&f>573?653:345,local?y:paper,49)}
 {line(245,899,855,899,'#828680',4,'13 13')}
 <Crate x={473} h={719} w={177} d={154}/>
 <Player x={336} h={909-132*p}/><Player x={797} h={909} enemy/>
 {local&&trip>.88&&<circle cx={336} cy={766} r={82} fill="none" stroke={green} strokeWidth={7} strokeDasharray="14 8"/>}
 {line(185,1018,895,1018,'#9B9A97',3)}
 {line(322,1155,756,1155,ink,4,'14 11')}
 {rect(202,1093,136,133,ink,18)}{rect(202,1078+(pressed?13:0),136,130,pressed?y:paper,18)}{txt('A',270,1170+(pressed?13:0),80,ink,mono)}
 <RackServer x={803} h={1144} k={.54} f={f} state={trip===1?'confirmed':'idle'}/>
 {trip>0&&trip<1&&packet(366+312*(1-Math.abs(2*trip-1)),1155,trip<.5?'A':'✓',trip<.5?y:mint,.78)}
 {trip===1&&badge(local?'تأكيد':'الردّ',531,1155,181,mint)}
 </>
}
function Route({f}:{f:number}){
 const open=f<757, snapshots=f>=888,click=f>1600,ping=f>=1042&&!click, second=f>=1211&&ping;
 if(open)return <><Floor h={568} d={770}/>{badge(f>=687?'Packet':'أمر الحركة',540,633,333,y,54)}
 <g transform={at(540,941,1+ease(f,655,700)*1.1)}>
 {[-1,1].map(i=><g key={i}>{line(-104,i*18,-85,i*18,ink,4)}{line(-128,i*4,-87,i*4,ink,3)}</g>)}
 {f<666?<>{rect(-54,-54,108,108,y,16)}{txt('A',0,18,58,ink,mono)}</>:packet(0,0)}</g>
 {f>=690&&<g>{[0,1,2,3,4,5,6,7].map(i=><g key={i} opacity={ease(f,689+i*3,697+i*3)}>{rect(265+i*70,1155,60,72,i%3?paper:sky,9,3)}{txt(i%3?'0':'1',295+i*70,1206,42,ink,mono)}</g>)}</g>}</>;
 const a=click?phase(f,1654,1701):phase(f,763,886);
 const progress=ping?phase(f,1137,1195):0;
 return <><Floor h={544} d={832}/>
 {badge(click?'أمر الطلقة':ping?(second?'وخصمك؟':'Ping'):snapshots?(f>=992?'Snapshots':'حالة الماتش'):'أمر الحركة',540,600,419,click?'#F5D5BE':sky,51)}
 {!snapshots&&line(285,947,805,947,'#989B98',5,'14 14')}
 {snapshots&&<>
 <RackServer x={540} h={814} f={f} k={.77} state={click&&f>=1701?'checking':'idle'}/>
 <PC x={270} h={1136}/><PC x={810} h={1136} c={sky}/>
 {line(270,1042,445,872,second?'#ABAEAB':y,12)}
 {line(810,1042,637,872,second||!ping?b:'#ABAEAB',12)}
 {txt('نتا',270,1283,48)}{txt('خصمك',810,1283,48)}
 {ping&&<>{badge('40 ms',302,806,216,y,47)}
 {second?badge('?',792,806,126,sky,55):null}
 {progress>0&&progress<1&&dot(270+175*(1-Math.abs(2*progress-1)),1042-170*(1-Math.abs(2*progress-1)),21,y)}
 {second&&dot(637+173*phase(f,1220,1275),872+170*phase(f,1220,1275),20,b)}
 {txt(second?'خطّ آخر':'روحة ورجعة',540,1189,42)}</>}
 {!ping&&!click&&[0,1,2].map(i=>{const t=phase(f,935+i*19,988+i*19);return t===0||t===1?null:<g key={i} transform={at(637+173*t,872+170*t)}>{card(-43,-36,86,72,paper,6)}{rect(2,-26,26,36,r,3,2)}{dot(-19,16-i*14,12,y,2)}</g>})}
 {click&&packet(810-173*a,1042-170*a,'!',r,.75)}
 {click&&a===1&&<><Crate x={528} h={1058} w={106} d={126}/><Player x={452} h={1114} scale={.55}/></>}
 </>}
 {!snapshots&&<><PC x={246} h={944}/><Router f={f}/><RackServer x={833} h={926} k={.77} f={f}/>
 {txt('البيسي',246,1130)}{txt('الروتر',540,1130)}{txt('السيرفر',833,1130)}
 {packet(246+587*a,805-76*Math.abs(Math.sin(a*Math.PI*2)),'A',y,.78)}
 {f>821&&badge('Internet',540,1241,290,mint,47)}</>}
 </>
}
function SnapshotBlend({f}:{f:number}){
 const t=phase(f,1312,1450), delayed=phase(f,1380,1488);
 return <><Floor h={550} d={825}/>
 {badge(f>=1470?'Interpolation':'عند خصمك',540,615,446,sky,53)}
 {[0,1].map(i=><g key={i} transform={at(315+i*450,860)}>
 {card(-151,-142,302,280,i?mint:sand,20)}
 <Crate x={24} h={-112} w={98} d={141}/><Player x={-72} h={77-i*139} scale={.72}/>
 {badge('0'+(i+1),0,140,110,paper,39)}</g>)}
 {line(482,861,600,861,ink,5,'10 10')}{txt('›',586,881,71)}
 {line(252,1172,829,1172,ink,8)}
 {dot(250,1172,19,y)}{dot(830,1172,19,y)}
 {line(250,1110,250+t*580,1110,b,8)}{dot(250+t*580,1110,14,sky)}
 {line(250,1172,250+delayed*580,1172,green,9)}
 <Player x={250+delayed*580} h={1172} scale={.62}/>
 {txt(f<1377?'زوج تحديثات':'الحركة بيناتهم',540,1299,50)}</>
}
function ServerReview({f}:{f:number}){
 const done=f>2300;
 return <><g transform={at(540,925,1.74)}>
 <RackServer x={0} h={0} f={f} state={done?'confirmed':f>=1762?'checking':'idle'}/></g>
 {badge(done?'Lag Compensation':f<1762?'السيرفر':f<1790?'حبس حبس!':'وين كان كتفك؟',540,615,done?618:396,done?mint:y,54)}
 {done?badge('تعويض التأخّر',540,1323,409,paper,52):<>{line(240,1310,842,1310,ink,7)}{[0,1,2,3,4].map(i=><g key={i}>{dot(240+i*150,1310,18,paper)}</g>)}{dot(840-ease(f,1791,1846)*450,1310,28,y)}</>}</>
}
function Rewind({f}:{f:number}){
 const q=ease(f,1929,2060),h=834+182*q,test=f>=2173,ok=f>=2256;
 return <><Floor h={560} d={815}/>
 {badge(f<1930?'آخر البلايص':ok?'صابت الكتف':test?'جات في كتفك؟':'Hitbox',540,624,438,ok?mint:y,54)}
 <Crate x={474} h={740} w={159} d={289}/>
 <Player x={322} h={834}/><Player x={801} h={1060} enemy/>
 {line(322,866,322,1011,ink,4,'8 14')}
 {[0,1,2,3].map(i=><g key={i} opacity={.11+i*.05}><Player x={322} h={834+60*i}/></g>)}
 <g transform={at(322,h)} opacity={1-ease(f,2277,2302)}>
 {rect(-49,-68,95,137,ok?mint:'rgba(238,206,97,.42)',29,4)}
 <rect x="-55" y="-77" width="108" height="154" stroke={ink} strokeWidth={5} strokeDasharray="12 7" rx="29" fill="none"/>
 {dot(0,0,42,'#fff6bf',4)}{rect(-36,43,75,29,ok?green:r,11,3)}</g>
 {f>=2048&&f<2287&&<Ring x={325} h={1070} k={.85}/>}
 {test&&f<2291&&line(694,1068,694-339*phase(f,2173,2200),1068,ok?green:r,10)}
 {ok&&f<2291&&dot(355,1068,16,mint)}
 {line(220,1246,855,1246,ink,6)}
 {[0,1,2,3,4].map(i=><g key={i}>{dot(220+i*159,1246,17,paper)}</g>)}
 {dot(856-q*636+ease(f,2275,2301)*636,1246,26,y)}
 {txt('قبل',221,1322,45)}{txt('دروك',850,1322,45)}
 {f>=2291&&packet(800-ease(f,2291,2328)*470,1146,'✓',mint,.78)}</>
}

function CrateReplay({f}:{f:number}){
 const start=f<171,rev=f>=85&&f<171,fin=f>=2615;
 const frame=start?(rev?396-Math.round(14*Math.sin(Math.PI*phase(f,85,129))):Math.min(418,331+f)):fin?Math.min(418,365+Math.floor((f-2615)*.46)):Math.min(396,340+f-2437);
 const hp=rev&&f>=128||f>=2494&&f<2684;
 const mark=f<66||rev||f>=2470&&f<2685;
 const cx=frame<367?411:411+ease(frame,367,396)*245;
 return <AbsoluteFill>
 <div style={{position:'absolute',left:16,top:466,width:1048,height:1046,borderRadius:44,border:'6px solid '+ink,background:ink,boxShadow:'0 14px #0B0F1533',overflow:'hidden'}}>
 <Img src={staticFile('game-lag/frames/'+frame+'.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',transform:'scale('+(1.05+.09*ease(f,85,149))+')'}}/>
 </div>
 <svg width={1080} height={1920} style={{position:'absolute'}}>
 {mark&&<Ring x={cx} h={960} k={1.58+.09*Math.sin(f/5)}/>}
 {badge(start?(rev?'يغشّ؟':'تخبّى… ومات؟'):fin&&f>=2687?'الخبر وصل روطار':f>=2553&&f<2615?'اللقطة وحدها ما تكفيش':'CS2',540,1453,fin&&f>=2687?543:f>=2553&&f<2615?724:f<85?492:235,y,52)}
 {fin&&f>=2688&&packet(252+ease(f,2688,2739)*259,1250,'!',mint,1.1)}
 {hp&&card(166,1144,312,148,y,22)}
 </svg>
 {hp&&<Img src={staticFile('game-lag/hp.png')} style={{position:'absolute',left:178,top:1156,width:288,height:124,borderRadius:14}}/>}
 </AbsoluteFill>
}
type Scene=typeof plan.scenes[number];
const registry:Record<string,React.FC<{f:number}>>={TwinViews,Route,KeyMove,SnapshotBlend,Referee:ServerReview,Rewind,PingLoop:Route};
function SceneView({s}:{s:Scene}){
 const f=useCurrentFrame()+s.sourceFrame;
 if(s.component==='CrateReplay')return <CrateReplay f={f}/>;
 const Body=registry[s.component];
 return <AbsoluteFill>
 <svg width={1080} height={1920} style={{position:'absolute'}}>
 <defs><pattern id="floor" width={64} height={64} patternUnits="userSpaceOnUse"><path d="M64 0H0V64" stroke="#0B0F151E" strokeWidth={2} fill="none"/></pattern></defs>
 {txt('Runtime.tech',540,283,38,ink,mono)}
 <Body f={f}/>
 {txt('مثال توضيحي',540,1456,41,'#414744')}
 </svg>
 <LevelMeter y={482} count={5} value={f<634?1:f<1042?2:f<1512?3:f<1847?4:5}/>
 </AbsoluteFill>
}
export const GameLagV3:React.FC<{captions?:boolean}>=({captions=true})=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'#DFE1DC'}}>
 <GridCanvas drift={(f>=375?f-59:f>=171?171+(f-171)*145/204:f)*.08}/>
 {plan.scenes.map(s=><Sequence key={s.id} name={s.component+' · '+s.role} from={s.startFrame} durationInFrames={s.endFrame-s.startFrame}><SceneView s={s}/></Sequence>)}
 <TopCaption pages={pages} hidden={!captions}/>
 <Audio src={staticFile(plan.audioFile)} volume={1}/>
 </AbsoluteFill>
}

