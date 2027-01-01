// Draws the two pictures of a build's island for the Showcase: posters/<id>.webp (640 by 800) and the island by itself, cut out, posters/c-<id>.webp (200 by 200).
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
    const draw = (w, h) => { c.style.width = w + 'px'; c.style.height = h + 'px';
      // measure the island, then stand the camera so that it fills the lower part of the poster, under the words
      o.group.position.set(0, 0, 0); o.group.rotation.y = .32; o.tick(t); o.group.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(o.group), top = Math.min(4.4, Math.max(2.4, box.max.y));
      st.size = () => { const k = st.camera; k.fov = 24; const wide = 5.5 / (w / h), tall = (top + 2.7) / .62, d = Math.max(wide, tall) / 2 / Math.tan(12 * Math.PI / 180); k.position.set(0, 3.4 + d * .06, d); k.lookAt(0, top * .5 + .35 + (d * .43 - top - 2.4) * .12, 0); };
      st.frame = () => o.tick(t); st.time = t; st.look(b.sky, true); st.fit(); st.draw(); return c.toDataURL('image/webp', .86); };
    const r = [draw(640, 800)]; st.scene.remove(o.group);
    // the cut-out: the same island and light with nothing behind it, as large as it goes
    const own = window.own || (window.own = (() => { const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), scene = new THREE.Scene(), sun = new THREE.DirectionalLight('#ffe2bd', .8); R.setPixelRatio(1); R.setSize(400, 400, false); R.outputEncoding = THREE.LinearEncoding; sun.position.set(-6, 11, 10); scene.add(new THREE.HemisphereLight('#f3f6ea', '#8d6e58', .92), sun); return { R, scene, cam: new THREE.PerspectiveCamera(20, 1, 1, 90) }; })());
    o.group.position.set(0, 0, 0); o.tick(t); o.group.updateMatrixWorld(true); const box = new THREE.Box3(), v = new THREE.Vector3(); own.cam.position.set(0, 7.5, 26); own.cam.lookAt(0, 0, 0); own.cam.updateMatrixWorld(); own.cam.zoom = 1; own.cam.clearViewOffset(); own.cam.updateProjectionMatrix();
    o.group.traverse((m) => { if (!m.isMesh || !m.visible) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) box.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).project(own.cam)); });
    const w = Math.max(box.max.x - box.min.x, box.max.y - box.min.y) * 1.03, full = 400 / (w / 2); own.cam.setViewOffset(full, full, ((box.min.x + box.max.x) / 2 + 1) / 2 * full - 200, (1 - (box.min.y + box.max.y) / 2) / 2 * full - 200, 400, 400); own.scene.add(o.group); own.R.render(own.scene, own.cam);
    const c2 = document.createElement('canvas'); c2.width = c2.height = 200; const g = c2.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(own.R.domElement, 0, 0, 200, 200); own.scene.remove(o.group); r.push(c2.toDataURL('image/webp', .86)); return r;
  }, id);
  await Promise.all(shots.map((s, i) => writeFile(new URL(`posters/${i ? 'c-' : ''}${id}.webp`, import.meta.url), Buffer.from(s.split(',')[1], 'base64'))));
}
await browser.close(); server.close();
