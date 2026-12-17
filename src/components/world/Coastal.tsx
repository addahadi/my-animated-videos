import React from 'react';
import {Img,staticFile,useCurrentFrame} from 'remotion';

export const CoastalMode=React.createContext(false);
export const CoastalMap:React.FC<{wash?:number}>=({wash=.26})=><>
  <Img src={staticFile('gta6-npcs-v3/atlas.png')} style={{position:'absolute',width:3600,height:5400,left:-600,top:-900}}/>
  <div style={{position:'absolute',width:3600,height:5400,left:-600,top:-900,background:'#f7f4ee',opacity:wash}}/>
</>;

const ink='#162131';
type Look={face:string;hair:string;shirt:string;hero?:boolean;run?:boolean;phase?:number};
export const Walker:React.FC<Look>=({face,hair,shirt,hero,run,phase=0})=>{
  const f=useCurrentFrame();
  const variant=(parseInt(shirt.slice(1,5),16)+parseInt(face.slice(1,3),16))%4;
  const cycle=(run&&f>=221&&f<225?220:f)*(run?.48:.31)+phase+variant;
  const step=Math.sin(cycle)*(run?10:4);
  const bob=Math.abs(Math.cos(cycle))*(run?4:2);
  return <g stroke={ink} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={38} cx={3} rx={26} ry={7} fill={ink} stroke="none" opacity={.27}/>
    {hero&&<g><ellipse cy={30} rx={41} ry={16} fill="#ffdf52" strokeWidth={4}/>
      <path d="M-14 -64H14L0 -49Z" fill="#ffdf52"/></g>}
    <g transform={`translate(0 ${-bob}) rotate(${step*.34})`}>
      {[-1,1].map(side=><g key={side}>
        <path d={`M${side*8} 16l${side*3} ${15+side*step*.5}`} strokeWidth={12}/>
        <rect x={side*11-8} y={28+side*step*.5} width={16} height={9} rx={4} fill="#fffaf0"/>
        <path d={`M${side*14} 0l${side*8} ${13-side*step*.7}`} strokeWidth={12}/>
        <path d={`M${side*14} 0l${side*8} ${13-side*step*.7}`} stroke={face} strokeWidth={6}/>
      </g>)}
      <path d="M-18 1Q-19 -9 0 -10Q19 -9 18 1L15 21H-15Z" fill={shirt}/>
      <path d={variant%2?'M-13 10H13':'M-7 1L0 8L7 1'} stroke="#fff" opacity=".85" fill="none" strokeWidth={4}/>
      <rect x={-21} y={-36} width={42} height={35} rx={15} fill={face}/>
      <path d={['M-21 -17Q-29 -43 -6 -39Q27 -47 20 -19L10 -30Q-7 -22 -15 -28Z',
        'M-22 -17Q-32 -30 -22 -35Q-23 -45 -10 -42Q0 -51 10 -42Q28 -45 24 -30L20 -17L14 -27Q-2 -22 -14 -28Z',
        'M-21 -20Q-25 -42 0 -42Q23 -43 21 -19L14 -28H-12Z',
        'M-22 -15Q-30 -41 -3 -41Q26 -44 22 -15L10 -29L-17 -23Z'][variant]} fill={hair}/>
      {variant===2&&<path d="M-22 -28Q-21 -45 0 -45Q19 -45 21 -28L28 -24H-19Z" fill={shirt}/>}
      <path d="M-9 -17v3M9 -17v3" strokeWidth={4}/>
      <path d="M-3 -8Q0 -6 3 -8" fill="none" strokeWidth={2}/>
    </g>
  </g>;
};

export const StreetPerson:React.FC<Look & {size:number;opacity:number}>=({size,opacity,...look})=>
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{position:'absolute',left:-size/2,top:-size/2,overflow:'visible',opacity,filter:'drop-shadow(1px 2px 0 #fff)'}}>
    <Walker {...look}/>
  </svg>;

