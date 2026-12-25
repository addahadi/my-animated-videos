import React from 'react';
import {AbsoluteFill,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {GridCanvas,HeaderStrip,ChapterPill} from '../../components/Canvas';
import {CaptionPill,CaptionPage} from '../../components/CaptionPill';
import {mixed} from '../../fonts';
import {theme} from '../../theme';
import timeline from './timeline.json';
import {scenes,at,progress} from './scenes';
import {Lesson} from './scenes/Lesson';

export const duration=timeline.durationInFrames;
// Phrase boundaries follow breaths and listening cues. Weight words within each phrase.
const groups:number[][]=[
 [2,2,3],[],[3,3],[2,2,2,3],[2,2,3,3],[],[2,1,3,3,3,2],
 [3,2,2,3,2,3],[2,2,3,2,2,3,3,2],[2,3,3,2,2],
 [2,2,2,3,3,2,4,2,2],[3,3,3,2,2,2],[3,2,3,2,2,3],[2,2,2,2,2],
 [2,3],[2,3,3],[2,2,3,2],[2,2,2],[]
];
// Word indexes at audible phrase starts, mapped to storyboard event indexes.
const anchors:Record<number,number[]>={
 1:[0,4,6],3:[0,1,3],4:[0,4],5:[0,4],7:[0,3,9,12],
 8:[0,7,12],9:[0,7,11,13,14],10:[0,3,5,9],11:[0,4,9,12,18],
 12:[0,6,9],13:[0,5,8,12],14:[0,2,6],15:[0,2],16:[0,2,5],17:[0,4],18:[0,1],
};
const pages:CaptionPage[]=[];
timeline.scenes.forEach(({voiceover,startSec,endSec,id})=>{
 if(voiceover==='—')return;
 const words=voiceover.split(' ');
 const weights=words.map(w=>Math.sqrt(w.length)+(/[.،؟!]/.test(w)?.55:0));
 const starts=anchors[id];
 const events=timeline.scenes[id-1].props.events;
 const timed=starts.flatMap((i,k)=>{
   const stop=starts[k+1]??words.length;
   let ms=1000*(k===0?startSec:events[k]/timeline.fps);
   const end=1000*(stop===words.length?endSec:events[k+1]/timeline.fps);
   const scale=(end-ms)/weights.slice(i,stop).reduce((a,b)=>a+b,0);
   return words.slice(i,stop).map((text,j)=>({text,startMs:ms,endMs:ms+=weights[i+j]*scale}));
 });
 const parts=groups[id-1].map(n=>timed.splice(0,n)).filter(p=>p.length);
 if(timed.length)parts.push(timed);
 for(let i=0;i<parts.length;i++){
   const p=parts[i];
   if(p.length===1 && i && parts[i-1].length<4){pages[pages.length-1].words.push(...p);pages[pages.length-1].endMs=p[0].endMs;}
   else pages.push({words:p,startMs:p[0].startMs,endMs:p[p.length-1].endMs});
 }
});
const Picture:React.FC<{captions:boolean; revised?:boolean}>=({captions,revised})=>{
 const f=useCurrentFrame();
 const scene=timeline.scenes.find(s=>s.endFrame>f)!;
 const Scene=revised && scene.component!=='Challenge'?Lesson:scenes[scene.component];
 const dark=f>=at(6)&&f<at(11);
 const mode=dark?'dark':'light';
 const chapter=scene.id<=5?'وين بدا المقطع؟':scene.id<=8?'كيفاش نشوفو الصوت؟':scene.id<=10?'بصمة الصوت':scene.id===11?'مثال · الفهرس':scene.id<=16?'مثال · زوج غنايات':'النتيجة';
 return <AbsoluteFill style={{fontFamily:mixed,fontWeight:800,color:dark?theme.dark.text:theme.light.ink}}>
   <GridCanvas drift={f*.23}/>
   {f>=at(5,2)&&f<at(11)&&<GridCanvas mode="dark" drift={f*.23} opacity={progress(f,at(5,2))}/>}
   {scene.component!=='Challenge'&&<><HeaderStrip mode={mode} tag="SOUND · SHAZAM"/><ChapterPill mode={mode} text={chapter}/></>}
   <Scene f={f} id={scene.id}/>
   <CaptionPill pages={pages} hidden={!captions||scene.voiceover==='—'}/>
 </AbsoluteFill>;
};
export const Shazam:React.FC<{captions:boolean}>=({captions})=><AbsoluteFill>
 <Audio src={staticFile('shazam/guide.wav')}/>
 <Audio src={staticFile('shazam/cues.wav')} volume={0.63}/>
 <Picture captions={captions}/>
</AbsoluteFill>;

export const ShazamV2:React.FC<{captions:boolean}>=({captions})=><AbsoluteFill>
 <Audio src={staticFile('shazam/guide.wav')}/>
 <Audio src={staticFile('shazam/cues.wav')} volume={0.63}/>
 <Picture captions={captions} revised/>
</AbsoluteFill>;
