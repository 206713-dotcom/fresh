/* Draws the quests' pictures (img/*.webp) from blocks.js. Run from the repo root after changing a thing:
   node build-with-ai/pictures.mjs [id …]    (needs Playwright with Chromium) */
import { createRequire } from 'node:module'; import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { extname } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const PICS = { castle: ['snow', 'sunset'], sign: ['meadow', 'sunset'], arcade: ['sweets', 'morning'], dials: ['desert', 'morning'], bug: ['meadow', 'morning'], boombox: ['moon', 'night'], climb: ['snow', 'morning'], shop: ['meadow', 'morning'], rocket: ['moon', 'sunset'], obby: ['desert', 'sunset'], anything: ['sweets', 'morning'] };
const TALL = { castle: 6.6, boombox: 6.6, climb: 5.6, rocket: 6.6, obby: 7 };   // where the camera looks, for the tall ones
const only = process.argv.slice(2), root = process.cwd(), type = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css' };
const web = createServer(async (q, r) => { try { const p = decodeURI(q.url.split('?')[0]); if (p === '/blank') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html><body style="margin:0"><div id=h style="width:560px;height:520px"><canvas id=c></canvas></div>'); } r.setHeader('content-type', type[extname(p)] || 'application/octet-stream'); r.end(await readFile(root + p)); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const at = `http://localhost:${web.address().port}`, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }), page = await b.newPage({ viewport: { width: 600, height: 560 } });
page.on('pageerror', (e) => console.log('error', e.message));
for (const id of only.length ? only : Object.keys(PICS)) {
  await page.goto(at + '/blank'); for (const f of ['practical/vendor/three.min.js', 'build-with-ai/blocks.js', 'build-with-ai/world.js']) await page.addScriptTag({ url: `${at}/${f}` });
  const [place, time] = PICS[id] || ['meadow', 'sunset'];
  const url = await page.evaluate(([thing, place, time, aim, far]) => { const w = World.open(document.getElementById('c'), document.getElementById('h'), { still: true, R: 13, yaw: .5, aim, frame: [0, 0, far] }); w.set({ thing, place, time, friend: 'none' }); return w.canvas.toDataURL('image/webp', .86); }, [id, place, time, TALL[id] || 4.2, TALL[id] ? 102 : 86]);
  await writeFile(`build-with-ai/img/${id}.webp`, Buffer.from(url.split(',')[1], 'base64')); console.log(id);
}
await b.close(); web.close();
