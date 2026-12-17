import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {GridCanvas} from '../../components/Canvas';
import {CoastalMap,CoastalMode,Walker} from '../../components/world/Coastal';
import {look} from './scenes/common';
import {TopCaption, type KeyPage} from '../../components/world/TopCaption';
import {arabic} from '../../fonts';
import {SfxTrack} from '../../lib/sfx';
import {Gta6Npcs, type Gta6NpcsProps} from './Video';

const ink='#0B0F15', blue='#556BD1', gold='#EECE61';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
const ease=(f:number,a:number,b:number)=>{
  const t=interpolate(f,[a,b],[0,1],clamp);
  return t*t*(3-2*t);
};
const asset=(name:string)=>staticFile('gta6-npcs-v2/'+name);
const pages:KeyPage[]=[
  ['شوف هاد الزوج',[3,8,12,19],2],
  ['اللي راهم يجرو',[19,23,28,34],2],
  ['في GTA_6',[34,37,53],1],
  ['والناس اللي موراهم…',[62,70,73,83],2],
  ['تحسبهم كامل يخمّمو',[83,93,99,111],2],
  ['كيف كيف؟',[111,115,119],1],
  ['كيفاش الألعاب',[138,145,156],1],
  ['تخلّيك تحسّ بلي',[156,167,175,182],1],
  ['مدينة كاملة عايشة',[182,194,202,212],0],
  ['بلا ما تقطّع؟',[212,216,220,234],2],
].map(row=>{
  const [text,frames,key]=row as [string,number[],number];
  const ms=frames.map(n=>Math.round(n*1000/30));
  return {startMs:ms[0],endMs:ms[ms.length-1],words:text.split(' ').map((w,i)=>({
    text:w.replace('_',' '),key:i===key,startMs:ms[i],endMs:ms[i+1],
  }))};
});

// Coordinates in a 768 × 432 proxy of the full source, before the portrait crop.
const targets=[[320,199],[394,214],[365,192],[467,196],[509,220],[240,213],[570,220],[143,204],[625,220]];
const destinations=[[438,878],[622,878],[520,667],[795,741],[795,1025],[245,747],[710,1154],[245,1090],[520,1206]];
const starts=[6,13,54,64,141,138,142,146,150];

const BeachFocus:React.FC=()=>{
  const coastal=React.useContext(CoastalMode);
  const f=useCurrentFrame();
  const pull=ease(f,130,154);
  const scale=lerp(1080/243.2,1.25,pull);
  const left=lerp(-284*1080/243.2,60,pull);
  const top=960-216*scale;
  const shift=ease(f,158,186);
  const pulse=ease(f,45,47)*(1-ease(f,47,53));
  return <>
    {f<45?<OffthreadVideo muted src={asset('beach.mp4')} />:
      <div style={{position:'absolute',inset:0,overflow:'hidden',opacity:1-ease(f,158,179)}}>
        <Img src={asset('hold.jpg')} style={{position:'absolute',left,top,width:768*scale,height:432*scale,
          borderRadius:pull*30,boxShadow:'0 10px 0 '+ink,outline:'5px solid '+ink}}/>
      </div>}
    <AbsoluteFill style={{background:'white',opacity:pulse*0.34}}/>
    <svg width={1080} height={1920} style={{position:'absolute'}}>
      {targets.map(([x,y],i)=>{
        const p=ease(f,starts[i],starts[i]+7);
        if(!p)return null;
        const at=(values:number[])=>interpolate(f,[0,15,30,45],values,clamp);
        const tx=i<2?at(i===0?[215,206,186,160]:[452,457,460,489]):left+x*scale;
        const ty=i<2?at(i===0?[907,900,891,884]:[955,956,950,951]):top+y*scale;
        const walk=Math.max(0,(f>=221&&f<225?220:f)-186);
        const [dx,dy]=coastal?[[428,907],[559,907],[487,665],[808,717],[874,1025],[209,724],[754,1192],[271,1090],[488,1192]][i]:destinations[i];
        const cx=lerp(i<2?lerp(tx,left+x*scale,pull):tx,dx,shift)+(i<2?walk*(coastal?2.2:1.35):0);
        const cy=lerp(i<2?lerp(ty,top+y*scale,pull):ty,dy,shift)+walk*.45+(coastal&&i>1?walk*(i%2?-.6:.6):0);
        const r=lerp((i<2?19:10)*scale+7,i<2?44:31,shift);
        return <g key={i} transform={`translate(${cx} ${cy})`} opacity={p}>
          <g opacity={1-shift} transform={`rotate(${-90+f*.7})`}>
            <circle r={r} fill="none" stroke={ink} strokeOpacity=".6" strokeWidth="16" pathLength={1} strokeDasharray={p+' 1'}/>
            <circle r={r} fill="none" stroke="white" strokeWidth="11" pathLength={1} strokeDasharray={p+' 1'}/>
            <circle r={r} fill="none" stroke={blue} strokeWidth="6" pathLength={1} strokeDasharray={p+' 1'}/>
            <circle cx={r} r="9" fill="white" stroke={blue} strokeWidth="5"/>
          </g>
          {coastal?<g opacity={shift} transform={`scale(${i<2?1.13:.78})`}>
            {i<2&&<ellipse cy="29" rx="44" ry="17" stroke={blue} strokeWidth="5" fill="#e4f1ff"/>}
            <Walker {...look(i+3)} shirt={i===0?'#34bfc9':i===1?'#d1eb6b':look(i+3).shirt} phase={i*1.6} run={i<2}/>
          </g>:<g opacity={shift}>
            <circle cy={5} r={r} fill={ink} opacity=".25"/>
            <circle r={r} fill="#fffdf5" stroke={ink} strokeWidth="4"/>
            <path d={`M${-.62*r} ${.55*r} q${r*.62} ${-r*.85} ${1.24*r} 0`} fill={blue} stroke={ink} strokeWidth="3"/>
            <circle cy={-r*.22} r={r*.32} fill="#edc5a0" stroke={ink} strokeWidth="3"/>
          </g>}
        </g>;
      })}
    </svg>
    <div dir="rtl" style={{position:'absolute',top:1320,left:0,width:'100%',textAlign:'center',opacity:1-ease(f,23,34),
      fontFamily:arabic,fontWeight:900,fontSize:78,transform:'rotate(-3deg)'}}>
      <span style={{background:gold,color:ink,borderRadius:32,padding:'12px 35px 0',border:'5px solid',boxShadow:'0 9px 0 '+ink}}>
        <bdi dir="ltr">GTA 6</bdi> · كامل كيف كيف؟
      </span>
    </div>
    <div style={{position:'absolute',top:595,left:456,width:132,height:132,borderRadius:'50%',background:gold,
      border:'5px solid',color:ink,fontFamily:arabic,fontWeight:900,fontSize:110,textAlign:'center',lineHeight:'158px',
      transform:`rotate(-9deg) scale(${ease(f,104,112)*(1-ease(f,129,137))})`}}>؟</div>
  </>;
};

const City:React.FC=()=>{
  const coastal=React.useContext(CoastalMode);
  const frame=useCurrentFrame();
  const f=frame>=221&&frame<225?220:frame;
  const reveal=ease(f,158,188);
  if(coastal)return <AbsoluteFill style={{opacity:reveal}}>
    <div style={{position:'absolute',left:-720,top:-880+(f-186)*.45}}><CoastalMap wash={.13}/></div>
    <svg width={1080} height={1920} style={{position:'absolute'}}>
      {[520,880,1220,1580].map((y,i)=>{
        const dir=i%2?1:-1;
        const x=540+dir*((f-188)*7.3+(i%2===0?260:-290));
        return <g key={i} transform={`translate(${x} ${y+(f-186)*.45+(i===1?-20:18)}) scale(${dir} 1)`}>
          <rect x="-37" y="-12" width="81" height="39" rx="13" fill="#19293f" opacity=".27"/>
          <rect x="-40" y="-19" width="80" height="38" rx="12" fill={['#fbf7ec','#fd936e','#586fca','#ffcd7b'][i]} stroke={ink} strokeWidth="3"/>
          <path d="M-25 -14H17L22 0L17 14H-25L-29 0Z" fill="#324965"/>
          <rect x="-17" y="-13" width="25" height="26" rx="4" fill="#e6eff2"/>
          <path d="M34 -13v7M34 6v7" stroke="white" strokeWidth="5"/>
        </g>;
      })}
      <circle cx={540} cy={909} r={358*ease(f,180,207)} fill={blue} fillOpacity=".07" stroke={blue} strokeDasharray="24 16" strokeWidth="6"/>
    </svg>
  </AbsoluteFill>;
  const colors=['#c4d1ee','#f2dfaa','#b9e2cf','#f2cab7'];
  return <svg width={1080} height={1920} style={{position:'absolute',opacity:reveal}}>
    <g transform={`translate(0 ${(f-184)*.45})`}>
      {Array.from({length:36},(_,i)=>{
        const x=(i%6)*275-265,y=Math.floor(i/6)*276+94;
        const p=ease(f,156+(i*7)%24,176+(i*7)%24);
        return <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
          <rect width={194} height={189} y={7} rx={22} fill={ink} opacity=".24"/>
          <rect width={194} height={189} rx={22} fill={colors[(i*7+Math.floor(i/6))%4]} stroke={ink} strokeWidth="4"/>
          <rect x={20} y={20} width={115} height={78} rx={10} fill="none" stroke={ink} opacity=".25" strokeWidth="3"/>
          <path d="M-40 0v276 M0 232h275" stroke={ink} strokeDasharray="18 22" opacity=".32" strokeWidth={4}/>
        </g>;
      })}
      {Array.from({length:45},(_,i)=>{
        const x=(i%5)*275-30,y=(i*143+f*(i%2?1.8:-1.5)+2024)%1600+50;
        return <circle key={i} cx={x+(i%2?15:-15)} cy={y} r={13*ease(f,181+i%19,191+i%19)} fill="#fffdf5" stroke={ink} strokeWidth="3"/>;
      })}
      {[0,1,2,3].map(i=><g key={i} transform={`translate(${(f-190)*9*(i%2?1:-1)+(i%2?-10:1050)} ${605+i*276})`}>
        <rect x="-37" y="-18" width="74" height="36" rx="12" stroke={ink} strokeWidth="4" fill={i%2?blue:gold}/>
        <rect x="-17" y="-15" width="34" height="30" rx="6" fill={ink}/>
      </g>)}
    </g>
    <circle cx={540} cy={993} r={360*ease(f,180,207)} fill={blue} fillOpacity=".09" stroke={blue} strokeDasharray="24 16" strokeWidth="6"/>
  </svg>;
};

const Opening:React.FC<Gta6NpcsProps>=({captions})=>{
  const f=useCurrentFrame();
  // Land inside cell 3 of the body’s FilmStrip, then ride it as it starts scrolling.
  const shrink=ease(f,229,265);
  const scale=lerp(1,190/1080,shrink);
  const crop=shrink*(1920-150*1080/190)/2;
  const travel=Math.max(0,(f+87)/30-11.75)*4*206;
  return <AbsoluteFill>
    <GridCanvas drift={(f+87)*12/30} spacing={240} opacity={1-ease(f,243,251)}/>
    <AbsoluteFill style={{overflow:'hidden',background:'#dadcd7',
      opacity:1-ease(f,269,279),
      transform:`translate(${25*shrink+travel}px,${-160*shrink}px) scale(${scale})`,
      clipPath:`inset(${crop}px 0 round ${10*shrink/scale}px)`}}>
      <City/><BeachFocus/>
    </AbsoluteFill>
    {f<243&&<TopCaption pages={pages} hidden={!captions}/>}
  </AbsoluteFill>;
};

export const Gta6NpcsV2:React.FC<Gta6NpcsProps>=({captions})=><AbsoluteFill>
  {/* Keep every original scene clock, caption, music and SFX cue in source time. */}
  <Sequence from={243}>
    <Sequence from={-330}><Gta6Npcs captions={captions}/></Sequence>
  </Sequence>
  <Sequence durationInFrames={280}><Opening captions={captions}/></Sequence>
  <Sequence durationInFrames={243}>
    <Audio src={asset('hook.wav')}/>
    <Audio src={staticFile('gta6-npcs/music.wav')} trimBefore={87} volume={f=>Math.min(1,f/10)}/>
    <SfxTrack cues={[
      {at:0.2,name:'tick',volume:.28},{at:13/30,name:'tick',volume:.28},
      {at:1.5,name:'shutter',volume:.32},{at:112/30,name:'tick',volume:.4},
      {at:130/30,name:'whoosh-short',volume:.33},{at:166/30,name:'morph',volume:.24},
      {at:221/30,name:'tick',volume:.4},{at:235/30,name:'pop-soft',volume:.32},
    ]}/>
  </Sequence>
</AbsoluteFill>;

export const Gta6NpcsV3:React.FC<Gta6NpcsProps>=props=>
  <CoastalMode.Provider value={true}><Gta6NpcsV2 {...props}/></CoastalMode.Provider>;

