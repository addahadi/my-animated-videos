import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {CITY} from '../../components/world/CityMap';

// Draw the static layer once. World coordinates remain identical to the simulation.
// node node_modules/@remotion/cli/remotion-cli.js still src/videos/gta6-npcs/atlas-entry.tsx CoastalAtlas public/gta6-npcs-v3/atlas.png
const ink='#435461';
const xs=[-600,-270,...CITY.xs,2500,2820,3140];
const ys=[-1200,-900,-580,-260,...CITY.ys,3840,4160,4480,4800];
const roofs=['#f2c7ab','#ffdfa9','#c1d4df','#f5e9cc','#efb9b4','#d2c8e4'];
const Palm=({x,y,s=1}:{x:number;y:number;s?:number})=>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={7} cy={9} rx={20} ry={15} fill="#294d52" opacity=".24"/>
    {Array.from({length:7},(_,i)=><path key={i} transform={`rotate(${i*51})`} d="M0 2 Q-13 -14 3 -26 L3 -16 L7 -19 Q9 -9 0 2Z" fill={i%2?'#56b498':'#33897a'} stroke="#276f64" strokeWidth="1.4"/>)}
    <circle r="4" fill="#d2de8c"/>
  </g>;

function Roof({x,y,w,h,k}:{x:number;y:number;w:number;h:number;k:number}){
  const color=roofs[k%6];
  return <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={8} y={12} width={w} height={h} rx={7} fill="#34485a" opacity=".19"/>
    <rect y={7} width={w} height={h} rx={7} fill="#97a4af" stroke={ink} strokeWidth={2}/>
    <rect width={w} height={h} rx={7} fill={color} stroke={ink} strokeWidth={2.5}/>
    <path d={`M5 ${h-7} V5 H${w-5}`} stroke="#fff" strokeOpacity=".7" strokeWidth="4" fill="none"/>
    <rect x="10" y="10" width={w-20} height={h-20} rx="3" fill="none" stroke={ink} strokeOpacity=".23" strokeWidth="2"/>
    {k%3===0?<g transform="translate(16 16)">
      <rect width={w-32} height={Math.min(h-34,35)} rx={3} fill="#637d91"/>
      {[1,2,3].map(i=><path key={i} d={`M${(w-32)*i/4} 0v${Math.min(h-34,35)}`} stroke="#cddfe8" strokeWidth="2"/>)}
    </g>:<g transform="translate(28 28)">
      <rect x="-12" y="-12" width="25" height="25" rx="3" fill="#f3efe5" stroke="#829099" strokeWidth="1.5"/>
      <circle r="8" fill="none" stroke="#9fa9aa" strokeWidth="4"/>
      <path d="M-6 0h12M0 -6v12" stroke="#829099" strokeWidth="2"/>
    </g>}
    {k%2===1&&Array.from({length:8},(_,i)=><rect key={i} x={w*.2+i*w*.075} y={h-3} width={w*.075+.2} height={13} rx={2} fill={i%2?'#fff9de':'#df7969'}/>)}
  </g>;
}
const Lot=({i,j}:{i:number;j:number})=>{
  const k=(i*53+j*71+i*j*13)%101;
  const w=xs[i+1]-xs[i]-114,h=ys[j+1]-ys[j]-114;
  const park=(i+2*j)%5===0;
  const pool=!park && (i*3+j)%5===1;
  return <g transform={`translate(${xs[i]+57} ${ys[j]+57})`}>
    <rect x="-13" y="-13" width={w+26} height={h+26} rx="21" fill="#eee8da" stroke="#75848a" strokeWidth="2"/>
    <rect width={w} height={h} rx="12" fill={park?'#a2d4ab':'#d8d9c8'}/>
    {park?<g>
      <path d={`M0 ${h*.75} Q${w*.5} ${h*.72} ${w*.53} 0 M${w*.5} ${h*.44}L${w} ${h*.6}`} fill="none" stroke="#f5edd2" strokeWidth="14"/>
      {k%2===0?<g transform={`translate(${w/2} ${h/2})`}>
        <circle r={52} fill="#f9efdc" stroke="#7fa89f" strokeWidth={3}/>
        <circle r={40} fill="#6acbd3" stroke="#438fa2" strokeWidth={2}/>
        <circle r={24} fill="none" stroke="white" strokeWidth={3} opacity=".7"/>
        <circle r={10} fill="#f5efe2"/>
      </g>:<g transform={`translate(${w/2-45} ${h/2-74})`}>
        <rect width="90" height="148" fill="#499f91" stroke="#fdfbef" strokeWidth="4"/>
        <path d="M12 0v148 M78 0v148 M12 35H78 M12 113H78 M45 35v78 M0 74h90" stroke="white" strokeWidth={2}/>
      </g>}
      <Palm x={w-24} y={30}/><Palm x={22} y={h*.55} s={.78}/>
    </g>:pool?<g>
      <Roof x={5} y={5} w={w-10} h={h*.34} k={k}/>
      <rect x={w*.24} y={h*.5} width={w*.53} height={h*.39} rx={20} fill="#5ac6d1" stroke="white" strokeWidth="7"/>
      <path d={`M${w*.33} ${h*.6}l12 -5 12 5 12 -5 M${w*.44} ${h*.8}l12 -5 12 5`} stroke="#b2f0ed" strokeWidth="3" fill="none"/>
      {[0,1,2].map(n=><rect key={n} x={w*.83} y={h*.49+n*26} width={w*.14} height={13} rx={4} fill="#fff8ed" stroke="#ac9b88"/>)}
    </g>:k%3?<g>
      <Roof x={6} y={5} w={w-12} h={h*.44} k={k}/>
      <Roof x={8} y={h*.57} w={w*.61} h={h*.35} k={k+2}/>
      <Palm x={w*.83} y={h*.67} s={.87}/>
    </g>:<Roof x={12} y={12} w={w-24} h={h-32} k={k}/>}
    <Palm x={7} y={park?15:h-9} s={.86}/><Palm x={w-9} y={h-8} s={.78}/>
  </g>;
};
const Atlas=()=> <svg width="3600" height="5400" viewBox="-600 -900 3600 5400">
  <rect x="-600" y="-900" width="3600" height="5400" fill="#a4b1b5"/>
  {xs.map(x=><path key={x} d={`M${x} -900v5400`} stroke="#f7f3dc" strokeWidth="3" strokeDasharray="18 15"/>)}
  {ys.map(y=><path key={y} d={`M-600 ${y}h3600`} stroke="#f7f3dc" strokeWidth="3" strokeDasharray="18 15"/>)}
  {xs.slice(0,-1).map((x,i)=>ys.slice(0,-1).map((y,j)=><g key={i+'-'+j}>
    <Lot i={i} j={j}/>
    <rect x={x-43} y={y-43} width="86" height="86" fill="#a4b1b5"/>
    {(i+j)%2===0&&[0,90,180,270].map(a=><path key={a} transform={`translate(${x} ${y}) rotate(${a})`} d="M-33 56h66" stroke="#f8f6ee" strokeWidth="17" strokeDasharray="6 6"/>)}
  </g>))}
</svg>;
const Root=()=> <Composition id="CoastalAtlas" component={Atlas} width={3600} height={5400} fps={30} durationInFrames={1}/>;
registerRoot(Root);
