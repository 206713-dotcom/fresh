// Draws the pictures of the subject tiles on the homepage from the same objects that fly out of the Fresh cube.
//   node scripts/home-things.mjs          (needs Playwright, and Python with Pillow to save the WebP)
// Writes assets/home/things.webp: 6 across, in the order of FreshThings.ORDER (home-things.js); and the two pictures in
// "More on Fresh" that are made of these objects (assets/home/more/notes.webp and science.webp).
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url)), { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), page = await browser.newPage();
page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
await page.setContent('<canvas></canvas>');
for (const f of ['practical/vendor/three.min.js', 'community/isle.js', 'home-things.js']) await page.addScriptTag({ path: join(root, f) });
const png = await page.evaluate(() => {
  const T = THREE, S = 240, N = FreshThings.ORDER.length, W = 6, H = Math.ceil(N / W), R = new T.WebGLRenderer({ canvas: document.querySelector('canvas'), antialias: true, alpha: true, preserveDrawingBuffer: true });
  const out = document.createElement('canvas'); out.width = S * W; out.height = S * H; const x = out.getContext('2d'); x.imageSmoothingQuality = 'high'; R.setSize(S * 2, S * 2, false); R.setClearColor(0, 0);
  const cam = new T.PerspectiveCamera(22, 1, .1, 60); cam.position.set(1.1, 1.5, 6.9); cam.lookAt(0, 0, 0);
  FreshThings.ORDER.forEach((id, i) => { const s = new T.Scene(); s.add(new T.HemisphereLight('#ffffff', '#8a9a84', .78)); const l = new T.DirectionalLight('#fff3dc', .62); l.position.set(3, 6, 6); s.add(l); const g = FreshThings.make(id); g.rotation.y = -.32; s.add(g); R.render(s, cam); x.drawImage(R.domElement, i % W * S, Math.floor(i / W) * S, S, S); });
  const pics = { things: out.toDataURL('image/png').split(',')[1] };
  // [object, x, y, z, size, turn] on a coloured ground
  const SETS = { notes: ['#f0b98a', '#d98b5c', [['literature-in-english', -.1, -.25, 0, 1.5, -.3], ['first-language-english', -2.15, .55, -.8, .95, .25], ['geography', 2.15, .5, -.8, .95, -.4], ['sat', 1.0, 1.15, -1.6, .75, -.3], ['music', -.95, 1.25, -1.6, .7, .2]]], science: ['#8ecbb0', '#3f8f78', [['chemistry', 0, .12, .3, 1.35, -.3], ['biology', -1.95, .3, -.3, 1.2, .1], ['physics', 1.95, .25, -.3, 1.05, -.45], ['coordinated-science', .95, 1.35, -1.8, .7, 0]]] };
  R.setSize(1120, 700, false); cam.aspect = 1.6; cam.fov = 30; cam.position.set(0, 1.1, 8.2); cam.lookAt(0, .1, 0); cam.updateProjectionMatrix(); out.width = 560; out.height = 350; x.imageSmoothingQuality = 'high';
  for (const [id, [a, b, set]] of Object.entries(SETS)) { const s = new T.Scene(); s.add(new T.HemisphereLight('#ffffff', '#8a9a84', .78)); const l = new T.DirectionalLight('#fff3dc', .62); l.position.set(3, 6, 6); s.add(l); for (const [n, px, py, pz, k, ry] of set) { const g = FreshThings.make(n); g.position.set(px, py, pz); g.scale.setScalar(k); g.rotation.y = ry; s.add(g); } R.render(s, cam); const g = x.createRadialGradient(280, 130, 20, 280, 170, 340); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 560, 350); x.drawImage(R.domElement, 0, 0, 560, 350); pics['more/' + id] = out.toDataURL('image/png').split(',')[1]; }
  return pics;
});
await browser.close();
const dir = mkdtempSync(join(tmpdir(), 'things-'));
for (const [name, data] of Object.entries(png)) { const tmp = join(dir, name.replace('/', '-') + '.png'); writeFileSync(tmp, Buffer.from(data, 'base64')); execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=86,method=6)', tmp, join(root, 'assets/home', name + '.webp')]); }
