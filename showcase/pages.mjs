// Draws the still pictures of the steps from their own animations: img/p-<scene>.webp and p-<scene>-tall.webp (upright screens), and what stands in the front
// page's three doors, cut out: img/h-<door>.webp. They stand in for the animation until it has loaded, without WebGL, and with reduced motion or low graphics
// mode. The steps that show a build use its poster instead (posters.mjs).
//   node showcase/pages.mjs             every one
//   node showcase/pages.mjs spine       one or more, by scene (front, float, spine, hand)
// Run it after changing a scene, or when a new build should be in the pictures. Needs Playwright with Chromium.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url), type = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' }, only = process.argv.slice(2);
const server = createServer(async (q, r) => { const p = decodeURI(q.url.split('?')[0]); try { const b = await readFile(new URL('.' + p + (p.endsWith('/') ? 'index.html' : ''), root)); r.writeHead(200, { 'content-type': type[extname(p) || '.html'] || 'application/octet-stream' }).end(b); } catch { r.writeHead(404).end(); } }).listen(0);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
const save = (name, data) => writeFile(new URL(`img/${name}.webp`, import.meta.url), Buffer.from(data.split(',')[1], 'base64')), want = only.length ? only : ['front', 'float', 'spine', 'hand'];
if (want.includes('front')) {
  const page = await browser.newPage({ viewport: { width: 1180, height: 746 } }); page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
  await page.goto(`http://localhost:${server.address().port}/showcase/index.html`); await page.waitForFunction(() => window.__film);
  const all = await page.evaluate(async () => {
    await __film.still('front', 0, 4.4); const T = THREE, R = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }), of = __film.st.R; R.outputEncoding = of.outputEncoding; R.toneMapping = of.toneMapping; R.setSize(600, 900, false);
    const scene = new T.Scene(); for (const l of __film.act().scene.children.filter((m) => m.isLight)) scene.add(l.clone());
    return __film.act().doors.map((d) => { const top = d.tall * 1.01, c = new T.OrthographicCamera(-top / 3, top / 3, top, 0, 1, 60); c.position.z = 30; scene.add(d.hold); d.hold.position.set(0, d.up, 0); d.hold.scale.setScalar(1); R.render(scene, c); const url = R.domElement.toDataURL('image/webp', .84); scene.remove(d.hold); return [`h-${d.id}`, url]; });
  });
  for (const [name, data] of all) await save(name, data); await page.close();
}
for (const [w, h, tall] of [[1180, 746, false], [780, 1240, true]]) for (const id of want.filter((s) => s !== 'front')) {
  const page = await browser.newPage({ viewport: { width: w, height: h } }); page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
  await page.goto(`http://localhost:${server.address().port}/showcase/index.html`); await page.waitForFunction(() => window.__film);
  // once to fetch the pictures in it, and once more with them
  const shot = (secs) => page.evaluate(([id, secs]) => __film.still(id, 0, secs), [id, secs]); await shot(.1); await page.waitForTimeout(3000); await shot(4);
  const data = await page.evaluate(([tall]) => {
    const { panels } = __film.act(); if (panels) panels.visible = false;          // one still of the spine serves all its steps, so it shows no site
    const { st } = __film; st.R.setPixelRatio(tall ? 1 : 1.5); st.R.setSize(st.w, st.h, false); st.frame = null; st.draw(); return document.getElementById('isles').toDataURL('image/webp', .78);
  }, [tall]);
  await save(`p-${id}${tall ? '-tall' : ''}`, data); await page.close();
}
await browser.close(); server.close();
