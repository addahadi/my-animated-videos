const {bundle}=require('@remotion/bundler'),{openBrowser,selectComposition,renderStill}=require('@remotion/renderer'),p=require('path');
(async()=>{let serveUrl=await bundle({entryPoint:p.resolve("src/videos/game-lag/entry-v3.tsx"),publicDir:p.resolve("public")});
const puppeteerInstance=await openBrowser("chrome");
try{const o={serveUrl,puppeteerInstance,timeoutInMilliseconds:60000};
let composition=await selectComposition({...o,id:"game-lag-v3"});
let frames=[169,175,222,270,295,317,349,361,374,375,406,479];
for(let i=0;i<frames.length;i+=2){await Promise.all(frames.slice(i,i+2).map(async frame=>{await renderStill({...o,composition,frame,scale:.5,output:'out/game-lag-v3-review/'+frame+'.png'});console.log(frame)}))}}finally{await puppeteerInstance.close({silent:true})}
})().catch(e=>{console.error(e);process.exit(1)})
