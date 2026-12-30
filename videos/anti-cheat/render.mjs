// node videos/anti-cheat/render.mjs stills 0.5 3.9 ...  -> contact sheet frames in out/anti-cheat-review/
// node videos/anti-cheat/render.mjs video <out.mp4> [scale] [from] [to]
import { bundle } from '@remotion/bundler';
import { openBrowser, renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path'; import fs from 'node:fs';
const root = path.resolve(import.meta.dirname, '..', '..'); const [mode, ...a] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/videos/anti-cheat/entry.tsx'), symlinkPublicDir: true });
const browser = await openBrowser('chrome');
const composition = await selectComposition({ serveUrl, id: 'AntiCheat', inputProps: {}, puppeteerInstance: browser });
if (mode === 'stills') {
  const dir = path.join(root, 'out/anti-cheat-review'); fs.mkdirSync(dir, { recursive: true });
  const q = a.map(Number);
  await Promise.all([0, 1].map(async () => { while (q.length) { const s = q.shift(); await renderStill({ composition, serveUrl, puppeteerInstance: browser, frame: Math.min(composition.durationInFrames - 1, Math.round(s * 30)), output: path.join(dir, `s${s.toFixed(2).padStart(5, '0')}.png`), scale: 0.5 }); } }));
} else {
  const [out, scale = '1', from, to] = a; let last = -1;
  await renderMedia({ composition, serveUrl, puppeteerInstance: browser, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', outputLocation: path.join(root, out), scale: Number(scale), concurrency: Number(process.env.CONC ?? 2), frameRange: from ? [Number(from), Number(to)] : null, onProgress: ({ progress }) => { const p = Math.floor(progress * 10); if (p > last) { last = p; console.log(p * 10 + '%'); } } });
}
await browser.close({ silent: true }); fs.rmSync(serveUrl, { recursive: true, force: true }); console.log('done');
