// node videos/pizza-mission/render.mjs stills 20 70 120        -> out/pizza-mission-review/fNNN.png (half size)
// node videos/pizza-mission/render.mjs video out/x.mp4 [scale]
import { bundle } from '@remotion/bundler';
import { openBrowser, renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path'; import fs from 'node:fs';
const root = path.resolve(import.meta.dirname, '..', '..'); const [mode, ...a] = process.argv.slice(2);
const T = Date.now(), log = (m) => console.log(((Date.now() - T) / 1000).toFixed(1) + 's', m);
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/videos/pizza-mission/entry.tsx'), symlinkPublicDir: true }); log('bundled');
const chromiumOptions = { gl: 'angle' };
const browser = await openBrowser('chrome', { chromiumOptions });
const onBrowserLog = (l) => { if (l.type === 'error' || /THREE/.test(l.text)) console.log('[page]', l.text.slice(0, 1200)); };
const composition = await selectComposition({ serveUrl, id: 'PizzaTest', inputProps: {}, puppeteerInstance: browser, chromiumOptions });
if (mode === 'stills') {
  const dir = path.join(root, 'out/pizza-mission-review'); fs.mkdirSync(dir, { recursive: true });
  for (const f of a.map(Number)) { await renderStill({ composition, serveUrl, puppeteerInstance: browser, chromiumOptions, onBrowserLog, timeoutInMilliseconds: 90000, frame: f, output: path.join(dir, `f${String(f).padStart(3, '0')}.png`), scale: 0.5 }); log('frame ' + f); }
} else {
  const [out, scale = '1'] = a; let last = -1;
  await renderMedia({ composition, serveUrl, puppeteerInstance: browser, chromiumOptions, onBrowserLog, timeoutInMilliseconds: 90000, codec: 'h264', crf: 17, muted: true, pixelFormat: 'yuv420p', outputLocation: path.join(root, out), scale: Number(scale), concurrency: 1, onProgress: ({ progress }) => { const p = Math.floor(progress * 10); if (p > last) { last = p; log(p * 10 + '%'); } } });
}
await browser.close({ silent: true }); fs.rmSync(serveUrl, { recursive: true, force: true }); log('done');
