// Draws the still picture of each kind of step from its own animation: img/p-<scene>.webp and p-<scene>-tall.webp (upright screens). They stand in for the
// animation without WebGL and with reduced motion or low graphics mode. The steps that show a build use its poster instead (posters.mjs).
//   node showcase/pages.mjs             every one
//   node showcase/pages.mjs spine       one or more, by scene (front, float, spine, hand, wall)
// Run it after changing a scene, or when a new build should be in the pictures. Needs Playwright with Chromium.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url), type = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' }, only = process.argv.slice(2);
const server = createServer(async (q, r) => { const p = decodeURI(q.url.split('?')[0]); try { const b = await readFile(new URL('.' + p + (p.endsWith('/') ? 'index.html' : ''), root)); r.writeHead(200, { 'content-type': type[extname(p) || '.html'] || 'application/octet-stream' }).end(b); } catch { r.writeHead(404).end(); } }).listen(0);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
for (const [w, h, tall] of [[1440, 900, false], [780, 1240, true]]) for (const id of only.length ? only : ['front', 'float', 'spine', 'hand', 'wall']) {
  const page = await browser.newPage({ viewport: { width: w, height: h } }); page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
  await page.goto(`http://localhost:${server.address().port}/showcase/index.html`); await page.waitForFunction(() => window.__film);
  // once to fetch the pictures in it, and once more with them
  const shot = (secs) => page.evaluate(([id, secs]) => __film.still(id, 0, secs), [id, secs]); await shot(.1); await page.waitForTimeout(3000); await shot(4);
  const data = await page.evaluate(([tall]) => {
    const { st } = __film, m = __film.act(); if (m.words) m.words.visible = false; st.R.setPixelRatio(tall ? 1 : 1.25); st.R.setSize(st.w, st.h, false); st.frame = null; st.draw(); return document.getElementById('isles').toDataURL('image/webp', .78);
  }, [tall]);
  await writeFile(new URL(`img/p-${id}${tall ? '-tall' : ''}.webp`, import.meta.url), Buffer.from(data.split(',')[1], 'base64')); await page.close();
}
await browser.close(); server.close();
