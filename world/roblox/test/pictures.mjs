// Takes the page's pictures (world/img) and the two Roblox needs (icon, thumbnail) from the real islands.
//   node test/pictures.mjs <folder>      then turn the .png files into the .webp files in world/img
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
let pw; try { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); } catch { pw = (await import('/opt/node22/lib/node_modules/playwright/index.js')).default; }
const root = path.resolve(import.meta.dirname, '../../..'), out = process.argv[2], only = process.argv[3]?.split(',');
const TYPE = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = http.createServer((q, a) => { let f = root + decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; try { const b = fs.readFileSync(f); a.setHeader('content-type', TYPE[path.extname(f)] || 'text/plain'); a.end(b); } catch { a.statusCode = 404; a.end(); } }).listen(0);
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await (await b.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: 'reduce' })).newPage();
await g.goto(`http://localhost:${srv.address().port}/world/`); await g.waitForFunction('window.freshWorld', null, { timeout: 80000 });
await g.addStyleTag({ content: 'body>:not(main,#words),.fw-pins,.fw-card,.fw-hero::before,.fw-hero::after{display:none!important}.fw-hero{height:100vh;min-height:0!important}.fw-hero>.fc-wrap{display:none!important}' });
//            size          looking at        far  yaw pitch  shift
const SHOTS = {
  still: [[1600, 900], null], end: [[1800, 1000], [[-22, 12, 0], 128, 28, 9, -.14, 0]],
  how1: [[1600, 1000], [[4, 5, -140], 78, 14, 13, 0, 0]], how2: [[1600, 1000], [[-3, 12, -232], 68, -22, 12, 0, 0]], how3: [[1600, 1000], [[0, 9, 0], 88, 22, 20, 0, 0]],
  icon: [[1024, 1024], [[0, 20, 0], 74, 24, 11, 0, 0]], thumbnail: [[1920, 1080], [[0, 34, 0], 430, -28, 17, 0, -.05]],
};
['space', 'planets', 'krillion', 'lab', 'books', 'code', 'chess', 'primes', 'jam'].forEach((id, i) => { SHOTS[id] = [[1600, 1000], i]; });
for (const [name, [[width, height], how]] of Object.entries(SHOTS)) {
  if (only && !only.includes(name)) continue;
  await g.setViewportSize({ width, height }); await g.waitForTimeout(250);
  await g.evaluate((how) => {
    const f = window.freshWorld; f.go(typeof how === 'number' ? how : -1, false); Object.assign(f.now, { far: f.want.far, yaw: f.want.yaw, pitch: f.want.pitch, ox: f.want.ox, oy: f.want.oy }); f.now.at.copy(f.want.at);
    if (typeof how === 'number') { f.now.ox = 0; } else if (how) { f.now.at.set(...how[0]); [f.now.far, f.now.yaw, f.now.pitch, f.now.ox, f.now.oy] = how.slice(1); }
    f.want.at.copy(f.now.at); for (const k of ['far', 'yaw', 'pitch', 'ox', 'oy']) f.want[k] = f.now[k];
    document.querySelector('#words')?.remove();
  }, how);
  if (name === 'thumbnail' || name === 'icon') await g.evaluate((n) => { const d = document.createElement('div'); d.id = 'words'; d.innerHTML = 'Fresh <i>World</i>'; d.style.cssText = n === 'icon' ? 'display:none' : 'position:fixed;z-index:99;inset:0;padding:56px 0 0;text-align:center;font:700 250px/1 "Bodoni Moda";letter-spacing:-.045em;color:#f6efd8;background:linear-gradient(#0b1d1af2,#0b1d1a99 26%,#0b1d1a00 46%)'; d.querySelector('i').style.cssText = 'font-weight:500;color:#e4eeb2'; document.body.append(d); }, name);
  await g.waitForTimeout(400); await g.evaluate(() => window.freshWorld.draw()); await g.screenshot({ path: `${out}/${name}.png` });
}
await b.close(); srv.close();
