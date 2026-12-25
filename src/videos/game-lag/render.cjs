// Run from the project root: node src/videos/game-lag/render.cjs
// Keep the 48 kHz narration at sample zero, without re-encoding the picture.
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.resolve('out/game-lag-review');
fs.mkdirSync(dir,{recursive:true});
const pic=path.join(dir,'picture.mp4');
const preview=process.argv.includes('--preview');
const file=preview?'out/game-lag-preview.mp4':'out/game-lag.mp4';
if(fs.existsSync(file)&&!process.argv.includes('--replace'))throw Error(file+' already exists. Use --replace to render over the current export.');
execFileSync(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','render','src/videos/game-lag/entry.tsx','game-lag',pic,
 '--codec=h264','--pixel-format=yuv420p','--concurrency=2','--scale='+(preview?'0.5':'1'),'--crf='+(preview?'23':'17'),'--jpeg-quality=94','--muted','--overwrite'],{stdio:'inherit'});
const ffmpeg=process.env.FFMPEG_BINARY||execFileSync('python',['-c','import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())'],{encoding:'utf8'}).trim();
execFileSync(ffmpeg,['-y','-i',pic,'-i','plans/game-lag-guide.flac','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',file],{stdio:'inherit'});
