const {bundle}=require('@remotion/bundler'),{openBrowser,selectComposition,renderStill}=require('@remotion/renderer'),p=require('path');
(async()=>{let serveUrl=await bundle({entryPoint:p.resolve("src/videos/game-lag/entry.tsx"),publicDir:p.resolve("public")});
const puppeteerInstance=await openBrowser("chrome");
try{const o={serveUrl,puppeteerInstance,timeoutInMilliseconds:60000};
let composition=await selectComposition({...o,id:"game-lag"});
let frames=[0,6,...require('./timeline.json').scenes.map(x=>Math.floor((x.startFrame+x.endFrame)/2)),2757,396,615,790,830,868,1479,1631,2196,2284,2369];
for(let i=0;i<frames.length;i+=2){await Promise.all(frames.slice(i,i+2).map(async frame=>{await renderStill({...o,composition,frame,scale:.5,output:'out/game-lag-hardware-review/'+frame+'.png'});console.log(frame)}))}}finally{await puppeteerInstance.close({silent:true})}
})().catch(e=>{console.error(e);process.exit(1)})

