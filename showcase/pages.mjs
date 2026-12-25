// Draws the pictures of the Showcase's pages from their own animations: img/d-<id>.webp, the picture on a page's door, and img/p-<id>.webp and p-<id>-tall.webp,
// which stand in for the animation without WebGL and with reduced motion or low graphics mode.
//   node showcase/pages.mjs             every page
//   node showcase/pages.mjs spine       one or more, by scene (front, float, spine, sky, dust, wall, hand)
// Run it after changing a scene, or when a new build should be in the pictures. Needs Playwright with Chromium.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url), type = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' }, only = process.argv.slice(2);
const SHOW = { front: [0, 4], float: [.4, 4], spine: [.22, 4], sky: [0, 5], dust: [0, 4], wall: [.4, 4], hand: [.9, 4] };          // how far down the page, and how many seconds in
const server = createServer(async (q, r) => { const p = decodeURI(q.url.split('?')[0]); try { const b = await readFile(new URL('.' + p + (p.endsWith('/') ? 'index.html' : ''), root)); r.writeHead(200, { 'content-type': type[extname(p) || '.html'] || 'application/octet-stream' }).end(b); } catch { r.writeHead(404).end(); } }).listen(0);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
for (const [w, h, tall] of [[1440, 900, false], [780, 1240, true]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } }); page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
  await page.goto(`http://localhost:${server.address().port}/showcase/index.html`); await page.waitForFunction(() => window.__film);
  for (const id of only.length ? only : Object.keys(SHOW)) {
    // once to fetch the pictures in it, and once more with them
    const [at, secs] = SHOW[id], shot = () => page.evaluate(async ([id, at, secs]) => { await __film.still(id, at, secs); }, [id, at, secs]); await shot(); await page.waitForTimeout(2500); await shot();
    const [big, door] = await page.evaluate(async ([id, w, tall]) => {
      const { st } = __film, c = document.getElementById('isles'), m = __film.act(); if (m.words) m.words.visible = false; st.R.setPixelRatio(tall ? 1 : 1.25); st.R.setSize(st.w, st.h, false); st.look && st.view === null && st.look(FRESH_BUILDS[0].sky, true); st.frame = null; st.draw();
      const big = c.toDataURL('image/webp', .78), k = document.createElement('canvas'), W = c.width, H = c.height; k.width = 720; k.height = 560; const x = id === 'front' ? .18 : .37, s = Math.min(W * (1 - x), H * .84 * 720 / 560); const g = k.getContext('2d'); g.drawImage(c, W - s, H * .5 - s * 560 / 720 / 2, s, s * 560 / 720, 0, 0, 720, 560);
      if (m.words) m.words.visible = true; return [big, k.toDataURL('image/webp', .8)];
    }, [id, w, tall]);
    const save = (n, s) => writeFile(new URL(`img/${n}.webp`, import.meta.url), Buffer.from(s.split(',')[1], 'base64')); await save(`p-${id}${tall ? '-tall' : ''}`, big); if (!tall && id !== 'front') await save(`d-${id}`, door); await page.evaluate(() => { location.reload(); }); await page.waitForTimeout(400); await page.waitForFunction(() => window.__film);
  }
  await page.close();
}
await browser.close(); server.close();
