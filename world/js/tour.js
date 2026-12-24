// The Fresh World page: the game's real islands, flown around in the browser. Nothing moves when off the screen or for reduced motion.
import { build, dusk, THREE } from './scene.js?v=3';
import { people } from './people.js?v=3';
import { PLACES } from './places.js';

// When the game is on Roblox, paste its link here (https://www.roblox.com/games/…) and every "opening soon" becomes a Play button.
const ROBLOX = '';
const SITE = { space: '../since-1958/', planets: '../celestial-atlas/', krillion: '../krillion/', lab: '../practical/', books: '../#subjects', code: '../subjects/pyquest/', primes: '../beyond/', jam: '../jam/' };

const $ = (s) => document.querySelector(s), hero = $('.fw-hero'), canvas = $('#world'), pins = $('#pins'), card = $('#card'), still = matchMedia('(prefers-reduced-motion: reduce)');
if (ROBLOX) document.querySelectorAll('.fw-soon').forEach((e) => { const a = document.createElement('a'); a.className = 'fc-btn'; a.href = ROBLOX; a.textContent = 'Play on Roblox'; e.replaceWith(a); });

/* the nine games, as cards under the picture */
$('#games').innerHTML = PLACES.map((p, i) => `<li><button type="button" data-go="${i}" style="--c:${p.colour}"><img src="img/${p.id}.webp" alt="" width="800" height="500" loading="lazy"><b>${p.game}</b><span>${p.how}</span><small>${p.name}</small></button></li>`).join('');

/* where to look from */
const rad = Math.PI / 180, HOME = { at: [0, 6, 0], far: 590, yaw: -48, pitch: 21 };
const VIEW = { space: [104, 34, 15, 22], planets: [118, 30, 16, 26], krillion: [122, 34, 18, 19], lab: [104, 32, 17, 16], books: [118, 34, 14, 24], code: [108, 34, 18, 10], chess: [108, 36, 21, 8], primes: [120, -34, 19, 8], jam: [116, 32, 20, 12] };
const view = (i) => { if (i < 0) return HOME; const p = PLACES[i], [far, turn, pitch, up] = VIEW[p.id], a = p.angle * rad; return { at: [-Math.sin(a) * 276, p.height + up, -Math.cos(a) * 276], far, yaw: p.angle + turn, pitch }; };

let r, scene, cam, crowd, world, open = -1, seen = false, ready = false, raf = 0, last = 0, clock = 0, ratio = 1, slow = 0, frames = 0;
const now = { at: new THREE.Vector3(...HOME.at), far: HOME.far * 1.25, yaw: HOME.yaw - 26, pitch: 27, ox: 0, oy: 0 }, want = { at: new THREE.Vector3(...HOME.at), far: HOME.far, yaw: HOME.yaw, pitch: HOME.pitch, ox: 0, oy: 0 };

function aim() {                                 // make room for the words: they sit left on wide screens, above or below on tall ones
  const w = canvas.clientWidth, h = canvas.clientHeight, tall = w / h < 1.05, v = view(open);
  want.at.set(...v.at); want.pitch = v.pitch; want.far = v.far * (tall ? Math.min(1.75, Math.max(1.12, .82 * h / w)) : Math.max(1, 1.5 * h / w));
  want.yaw = v.yaw + 360 * Math.round((now.yaw - v.yaw) / 360);
  if (open < 0) { want.ox = tall ? 0 : -.22; want.oy = tall ? -.2 : -.02; } else { want.ox = tall ? 0 : -.13; want.oy = tall ? .15 : 0; }
}
function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!r || !w || !h) return;
  r.setPixelRatio(ratio); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1.05 ? 50 : 42; room = null; aim();
}
function signs() {                               // a sign too far away to read is not drawn
  for (const s of world.signs) s.visible = s.userData.wide / s.userData.at.distanceTo(cam.position) > (open < 0 ? .035 : .012);
}
function draw() {
  const w = canvas.clientWidth, h = canvas.clientHeight, y = now.yaw * rad, p = now.pitch * rad;
  cam.position.set(now.at.x + Math.sin(y) * Math.cos(p) * now.far, now.at.y + Math.sin(p) * now.far, now.at.z + Math.cos(y) * Math.cos(p) * now.far);
  cam.lookAt(now.at); cam.setViewOffset(w, h, now.ox * w, now.oy * h, w, h); const far = Math.max(1, now.far / 640); scene.fog.near = 380 * far; scene.fog.far = 1900 * far; signs(); r.render(scene, cam);
  if (open < 0) label(w, h);
}
const spot = new THREE.Vector3(), rowed = []; let room = null;   // where the words are and how wide each name is: measured once, not every frame
function measure(w) { const words = $('.fc-say').getBoundingClientRect(), box = hero.getBoundingClientRect(); room = { w, left: words.left - box.left, right: words.right - box.left, top: words.top - box.top, bottom: words.bottom - box.top, half: [...pins.children].map((e) => e.offsetWidth / 2 + 4) }; }
function label(w, h) {                           // the names over the islands, nearest first, never on top of each other or of the words
  if (!room) measure(w); rowed.length = 0;
  [...pins.children].map((e, i) => { const p = PLACES[i], a = p.angle * rad; spot.set(-Math.sin(a) * 270, p.height + (p.id === 'planets' || p.id === 'space' ? 64 : 44), -Math.cos(a) * 270); const d = spot.distanceTo(cam.position); spot.project(cam); return { e, d, half: room.half[i], x: (spot.x + 1) / 2 * w, y: (1 - spot.y) / 2 * h, z: spot.z }; }).sort((a, b) => a.d - b.d).forEach((q) => {
    const half = q.half;
    const ok = q.z < 1 && q.x > half && q.x < w - half && q.y > 76 && q.y < h - 30 && !(q.x - half < room.right && q.x + half > room.left && q.y > room.top - 40 && q.y < room.bottom + 24) && !rowed.some((o) => Math.abs(o.x - q.x) < o.half + half && Math.abs(o.y - q.y) < 46);
    q.e.classList.toggle('is-on', ok); q.e.tabIndex = ok ? 0 : -1; if (ok) { rowed.push(q); q.e.style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px) translate(-50%, -50%)`; }
  });
}
function frame(t) {
  raf = 0; const gap = last ? t - last : 16; if (gap < 10 && !still.matches) return wake();   // 60 pictures a second is plenty on a faster screen
  const dt = Math.min(.05, gap / 1000); last = t;
  if (still.matches) { now.at.copy(want.at); for (const k of ['far', 'yaw', 'pitch', 'ox', 'oy']) now[k] = want[k]; draw(); return; }
  clock += dt; if (!held && open < 0 && !pins.matches(':hover, :focus-within')) want.yaw += dt * 1.1;
  const k = 1 - Math.exp(-dt * (held ? 14 : 2.5)); now.at.lerp(want.at, k); for (const n of ['far', 'yaw', 'pitch', 'ox', 'oy']) now[n] += (want[n] - now[n]) * k;
  for (const s of world.spinners) s.rotation.y = clock * s.userData.pace;
  crowd.step(clock); draw();
  if (++frames > 20 && gap < 400) { slow += gap > 36 ? 1 : -.5; slow = Math.max(0, slow); if (slow > 12 && ratio > .7) { ratio = Math.max(.7, ratio * .8); slow = 0; size(); } }     // fewer pixels on a slow device
  wake();
}
const wake = () => { if (!raf && ready && seen && !document.hidden) raf = requestAnimationFrame(frame); };
const rest = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };

/* visiting an island */
function go(i, focus = true) {
  open = i; hero.classList.toggle('is-open', i >= 0); card.hidden = i < 0;
  if (i >= 0) {
    const p = PLACES[i], site = SITE[p.id]; card.style.setProperty('--c', p.colour);
    $('#c-name').textContent = p.name; $('#c-game').textContent = p.game; $('#c-how').textContent = p.how; $('#c-n').textContent = `${i + 1} of ${PLACES.length}`;
    $('#c-link').hidden = !site; if (site) { $('#c-link').href = site; $('#c-link').textContent = p.id === 'books' ? 'See the subject sites' : `Open ${p.name}`; }
    if (!ready) $('#c-pic').src = `img/${p.id}.webp`; $('#c-pic').hidden = ready;
    if (hero.getBoundingClientRect().top < -40 || hero.getBoundingClientRect().top > 40) hero.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
    if (focus) $('#c-game').focus({ preventScroll: true });
  } else if (focus) $('#look').focus({ preventScroll: true });
  if (ready) { aim(); rest(); wake(); }
}
const next = (d) => go((open + d + PLACES.length) % PLACES.length);
$('#look').onclick = () => go(0); $('#again').onclick = () => go(0); $('#c-next').onclick = () => next(1); $('#c-prev').onclick = () => next(-1); $('#c-x').onclick = () => go(-1);
$('#games').onclick = (e) => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); };
addEventListener('keydown', (e) => { if (open < 0 || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,textarea,dialog')) return; if (e.key === 'Escape') go(-1); else if (e.key === 'ArrowRight') next(1); else if (e.key === 'ArrowLeft') next(-1); else return; e.preventDefault(); });

/* turning it by hand: a tap on an island opens it */
let held = null; const fingers = new Map();
const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
canvas.onpointerdown = (e) => { canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); held = { x: e.clientX, y: e.clientY, moved: 0, far: want.far, wide: fingers.size > 1 ? spread() : 0 }; hero.classList.add('is-held'); };
canvas.onpointermove = (e) => {
  if (!held || !fingers.has(e.pointerId)) return; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (fingers.size > 1) { held.moved = 99; if (held.wide) want.far = Math.min(900, Math.max(60, held.far * held.wide / spread())); }
  else { const dx = e.clientX - held.x, dy = e.clientY - held.y; held.moved += Math.abs(dx) + Math.abs(dy); want.yaw -= dx * .28; if (open >= 0 || e.pointerType === 'mouse') want.pitch = Math.min(62, Math.max(4, want.pitch + dy * .2)); held.x = e.clientX; held.y = e.clientY; }
  wake();
};
canvas.onpointerup = canvas.onpointercancel = (e) => {
  fingers.delete(e.pointerId); if (held && held.moved < 8 && e.type === 'pointerup' && ready) tap(e); if (!fingers.size) { held = null; hero.classList.remove('is-held'); }
};
const ray = new THREE.Raycaster(), ball = new THREE.Sphere();
function tap(e) {
  const b = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
  let best = -1, near = Infinity;
  PLACES.forEach((p, i) => { const a = p.angle * rad; ball.set(new THREE.Vector3(-Math.sin(a) * 270, p.height + 6, -Math.cos(a) * 270), 56); if (i !== open && ray.ray.intersectsSphere(ball)) { const d = ball.center.distanceTo(cam.position); if (d < near) { near = d; best = i; } } });
  if (best >= 0) go(best);
}

/* build it once the page has settled */
async function start() {
  const small = Math.min(innerWidth, innerHeight) < 700;
  r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  ratio = Math.min(devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1.5 : 1.75);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const parts = await (await fetch(new URL('../world.json?v=2', import.meta.url))).json();
  scene = new THREE.Scene(); const { sun } = dusk(scene); if (small || matchMedia('(pointer: coarse)').matches) sun.shadow.mapSize.set(2048, 2048);
  world = await build(parts); crowd = people(PLACES); scene.add(world.root, crowd.mesh);
  cam = new THREE.PerspectiveCamera(42, 1, 4, 5200);
  pins.innerHTML = PLACES.map((p, i) => `<button type="button" data-go="${i}" tabindex="-1" style="--c:${p.colour}">${p.name}</button>`).join(''); pins.onclick = (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.go); };
  size(); r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true; if (r.compileAsync) await r.compileAsync(scene, cam);
  draw(); ready = true; hero.classList.add('is-live'); $('#c-pic').hidden = true; window.freshWorld = { now, want, info: r.info, aim, go, draw };
  new ResizeObserver(() => { size(); if (still.matches) rest(); wake(); }).observe(canvas);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; hero.classList.remove('is-live'); });
  wake(); for (const s of world.signs) { await new Promise((ok) => setTimeout(ok, 40)); if (ready && !document.hidden) r.initTexture(s.material.map); }     // the far signs, ready before anyone flies to them
}
new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? wake() : rest(); }).observe(hero);
document.addEventListener('visibilitychange', () => { rest(); wake(); });
start().catch(() => { r = null; });              // no WebGL: the still picture and the cards say it all
