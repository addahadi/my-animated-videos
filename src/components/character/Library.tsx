import React from 'react';
import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {Presenter,expressions,type Pose} from './Presenter';
const pairs:Pose[]=['point','rest','wave','present','shrug','rest','point','celebrate','think'];
pairs[1]='thumbsUp';
export const CharacterLibrary=()=>{
 const f=useCurrentFrame(), sheet=f===0;
 const i=Math.min(8,Math.floor(f/45));
 return <AbsoluteFill style={{background:'#f6f2eb',color:'#252326',fontFamily:'Arial',display:'grid',gridTemplateColumns:sheet?'repeat(3,1fr)':'1fr'}}>
 {(sheet?expressions:[expressions[i]]).map((expression,n)=>{
 const j=sheet?n:i,pose=pairs[j];
 return <div key={j} style={{display:'flex',flexDirection:'column',justifyContent:'end',alignItems:'center',border:'1px solid #d7d1c9',overflow:'hidden'}}>
 <div style={{fontSize:sheet?20:48,fontWeight:800,marginBottom:sheet?12:35}}><span style={{color:'#c45230'}}>0{j+1} / </span>{expression} + {pose}</div>
 <Presenter pose={pose} expression={expression} talking={!sheet&&f%45>23&&j<7} look={j===8?.8:0} tilt={j===8?8:0} width="100%"/>
 </div>})}</AbsoluteFill>
}
