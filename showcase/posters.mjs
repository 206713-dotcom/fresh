// Draws the two pictures of a build's island for the Showcase: posters/<id>.webp (640 by 800) and the small round-cornered posters/s-<id>.webp (160 by 160).
//   node showcase/posters.mjs             every build
//   node showcase/posters.mjs krillion    one or more, by id
// Run it after changing an island or a build's sky. Needs Playwright with Chromium.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url), type = { '.js': 'text/javascript', '.html': 'text/html' }, only = process.argv.slice(2);
const PAGE = '<!doctype html><body style="margin:0"><canvas id="c" style="display:block;width:640px;height:800px"></canvas><script src="/practical/vendor/three.min.js"></script><script src="/community/isle.js"></script><script src="/showcase/isles.js"></script><script src="/showcase/data.js"></script>';
const server = createServer(async (q, r) => { const p = q.url.split('?')[0]; try { const b = p === '/' ? PAGE : await readFile(new URL('.' + p, root)); r.writeHead(200, { 'content-type': type[extname(p)] || 'text/html' }).end(b); } catch { r.writeHead(404).end(); } }).listen(0);
await mkdir(new URL('posters/', import.meta.url), { recursive: true });
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 640, height: 800 }, deviceScaleFactor: 1.5 });
page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
await page.goto(`http://localhost:${server.address().port}/`);
const ids = await page.evaluate(() => { const st = window.st = FreshIsle.stage(c, { horizon: .1, sun: [.8, .33], shade: 6, light: [8, 13, 12], clouds: 90, low: .3 }); st.pause(); return [...FRESH_BUILDS.map((b) => b.id), 'yours']; });
for (const id of only.length ? only : ids) {
  const shots = await page.evaluate((id) => {
    const b = FRESH_BUILDS.find((x) => x.id === id) || { isle: 'yours' }, o = FreshIsle.make[b.isle](), t = b.pose || 3.2; st.scene.add(o.group);
    const draw = (w, h, small) => { c.style.width = w + 'px'; c.style.height = h + 'px';
      // measure the island, then stand the camera so that it fills the lower part of the poster, under the words
      o.group.position.set(0, 0, 0); o.group.rotation.y = .32; o.tick(t); o.group.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(o.group), top = Math.min(4.4, Math.max(2.4, box.max.y));
      st.size = () => { const k = st.camera; k.fov = 24; const wide = 5.5 / (w / h), tall = (top + 2.7) / (small ? .92 : .62), d = Math.max(wide, tall) / 2 / Math.tan(12 * Math.PI / 180); k.position.set(0, 3.4 + d * .06, d); k.lookAt(0, small ? top / 2 - 1.1 : top * .5 + .35 + (d * .43 - top - 2.4) * .12, 0); };
      st.frame = () => o.tick(t); st.time = t; st.scene.children.forEach((m) => { if (m.isInstancedMesh) m.visible = !small; }); st.look(b.sky, true); st.fit(); st.draw(); return c.toDataURL('image/webp', .86); };
    const r = [draw(640, 800), draw(160, 160, true)]; st.scene.remove(o.group); return r;
  }, id);
  await Promise.all(shots.map((s, i) => writeFile(new URL(`posters/${i ? 's-' : ''}${id}.webp`, import.meta.url), Buffer.from(s.split(',')[1], 'base64'))));
}
await browser.close(); server.close();
