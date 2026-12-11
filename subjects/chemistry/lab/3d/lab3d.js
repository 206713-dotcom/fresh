/* Chem Lab Bench in 3D: a first-person lab drawn on top of the same bench engine as the 2D view.
   The engine (items, mounts, reactions, inspector, shelf) is untouched; this file only shows it in 3D and lets you
   walk up to the apparatus, pick it up, and use it. Globals such as items, REG and dims come from the lab's own scripts. */
import * as THREE from '../../../../since-1958/vendor/three/three.module.js';
import { buildBody, buildContents, disposeObj, Q } from './models.js?v=1';
import { makeHands } from './hands.js?v=1';
import { USAGE } from './usage.js?v=1';

const S = 0.002;          // metres per bench unit: apparatus is drawn at twice life size so it reads from standing height
const BY = 0.9, EYE = 1.62, REACH = 2.1;
const q = s => document.querySelector(s), stageEl = q('section.stage'), appEl = q('.app');
const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const env = { REG, dims, analyse: it => analyse(it), fullOf, CHEM };
const coarse = matchMedia('(pointer:coarse)').matches;

/* ---------- page furniture ---------- */
const wrap = document.createElement('div'); wrap.id = 'l3d'; wrap.hidden = true;
wrap.innerHTML = `<canvas id="l3dCanvas" tabindex="0" aria-label="3D lab. Drag to look around, W A S D to walk."></canvas>
  <div class="l3-cross" aria-hidden="true"></div>
  <div class="l3-tag" hidden></div>
  <div class="l3-how" hidden></div>
  <div class="l3-bar" hidden></div>
  <div class="l3-hint"></div>
  <div class="l3-stick"${coarse ? '' : ' hidden'}><i></i></div>`;
q('#stage').after(wrap);
const canvas = q('#l3dCanvas'), elBar = wrap.querySelector('.l3-bar'), elHow = wrap.querySelector('.l3-how'), elTag = wrap.querySelector('.l3-tag'),
  elHint = wrap.querySelector('.l3-hint'), elStick = wrap.querySelector('.l3-stick');
elHint.textContent = coarse ? 'Left stick walks · drag to look · tap a thing to see how it is used' : 'Drag to look around · W A S D to walk · click a thing to see how it is used · F to use';
const bView = document.createElement('button'); bView.className = 'tb'; bView.id = 'bView3d'; bView.type = 'button';
bView.title = 'Switch between the 3D lab and the flat 2D bench'; q('.tools').prepend(bView);

/* ---------- state ---------- */
let on = false, ready = false, renderer, scene, camera, hands, sun, flameLight, itemsRoot, ring, snapMark, raf = 0, last = 0;
let X0 = 0;                                 // bench unit that sits at the middle of the room
const P = { x: 0, z: 0.85, yaw: 0, pitch: -0.36, speed: 0 };
const nodes = new Map(), keys = new Set();
let heldSide = 0, inHand = false, shadowDirty = true, target = null, held = null, heldFrom = null, snap = null, pourT = null, pourAmt3 = 10, acts = [], barKey = '', pourAnim = 0;
/* the notes start open where there is room for them, closed on a small view; H or a tap changes it and that choice is kept */
let howPref = null; try { howPref = localStorage.getItem('chemlab.3d.how'); } catch (e) {}
const howOpen = () => howPref ? howPref === '1' : wrap.clientWidth >= 620;
const toggleHow = () => { howPref = howOpen() ? '0' : '1'; try { localStorage.setItem('chemlab.3d.how', howPref); } catch (e) {} barKey = ''; };
const wx = x => (x - X0) * S, wy = y => BY + (FLOOR - y) * S;

/* ---------- small canvas textures ---------- */
function tex(size, paint, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size; paint(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const speckle = (g, s, base, n, a) => { g.fillStyle = base; g.fillRect(0, 0, s, s); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '60,70,80'},${Math.random() * a})`; g.fillRect(Math.random() * s, Math.random() * s, 1.5, 1.5); } };

function buildRoom() {
  const XW = 7.2, ZB = -0.55, ZF = 4.6, H = 3.05, len = XW * 2, room = new THREE.Group();
  const M = o => new THREE.MeshStandardMaterial(o), box = (w, h, d, m, x, y, z, sh = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = sh; b.receiveShadow = true; room.add(b); return b; };
  const plane = (w, h, m, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; room.add(p); return p; };
  /* floor: speckled vinyl in big squares */
  plane(len, ZF - ZB, M({ map: tex(256, (g, s) => { speckle(g, s, '#c9d0d6', 2600, 0.16); g.strokeStyle = 'rgba(90,100,110,.35)'; g.lineWidth = 2; g.strokeRect(0, 0, s, s); }, len / 0.6, (ZF - ZB) / 0.6), roughness: 0.55 }), 0, 0, (ZF + ZB) / 2, -Math.PI / 2);
  /* walls and ceiling */
  const wall = M({ color: 0xd9dfe4, roughness: 0.95 });
  plane(len, H, wall, 0, H / 2, ZB, 0, 0); plane(len, H, wall, 0, H / 2, ZF, 0, Math.PI);
  plane(ZF - ZB, H, wall, -XW, H / 2, (ZF + ZB) / 2, 0, Math.PI / 2); plane(ZF - ZB, H, wall, XW, H / 2, (ZF + ZB) / 2, 0, -Math.PI / 2);
  plane(len, ZF - ZB, M({ color: 0xfafbfc, roughness: 1 }), 0, H, (ZF + ZB) / 2, Math.PI / 2);
  /* white tiles behind the bench */
  plane(len, 0.62, M({ map: tex(128, (g, s) => { g.fillStyle = '#e4e9ed'; g.fillRect(0, 0, s, s); g.strokeStyle = '#bcc5cc'; g.lineWidth = 3; g.strokeRect(0, 0, s, s); }, len / 0.155, 4), roughness: 0.25 }), 0, BY + 0.31, ZB + 0.004);
  /* windows above the tiles */
  const sky = new THREE.MeshBasicMaterial({ map: tex(128, (g, s) => { const k = g.createLinearGradient(0, 0, 0, s); k.addColorStop(0, '#bfe0ff'); k.addColorStop(0.7, '#eef7ff'); k.addColorStop(1, '#f6fbff'); g.fillStyle = k; g.fillRect(0, 0, s, s); }) });
  const frame = M({ color: 0xffffff, roughness: 0.6 });
  for (let x = -5.2; x <= 5.3; x += 2.6) {
    plane(1.9, 1.05, sky, x, 2.18, ZB + 0.006);
    box(2.0, 0.05, 0.06, frame, x, 2.73, ZB + 0.03, false); box(2.0, 0.07, 0.1, frame, x, 1.63, ZB + 0.05, false);
    box(0.05, 1.1, 0.06, frame, x - 0.975, 2.18, ZB + 0.03, false); box(0.05, 1.1, 0.06, frame, x + 0.975, 2.18, ZB + 0.03, false); box(0.035, 1.1, 0.05, frame, x, 2.18, ZB + 0.03, false);
  }
  /* the bench: dark resin top on white cupboards */
  const top = new THREE.MeshPhysicalMaterial({ color: 0x2a2f35, roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  box(len - 0.3, 0.045, 0.87, top, 0, BY - 0.0225, -0.115);
  const cab = M({ map: tex(256, (g, s) => { g.fillStyle = '#e6eaed'; g.fillRect(0, 0, s, s); g.strokeStyle = '#c2c9d0'; g.lineWidth = 3; g.strokeRect(6, 6, s - 12, s - 12); g.strokeRect(20, 60, s - 40, s - 84); g.fillStyle = '#8f99a3'; g.fillRect(s / 2 - 34, 26, 68, 9); }, (len - 0.4) / 0.6, 1), roughness: 0.6 });
  box(len - 0.4, BY - 0.155, 0.76, cab, 0, 0.11 + (BY - 0.155) / 2, -0.16);
  box(len - 0.4, 0.11, 0.7, M({ color: 0x3a4149, roughness: 0.8 }), 0, 0.055, -0.2);
  /* gas taps along the back of the bench */
  const brass = M({ color: 0xc9a24a, metalness: 1, roughness: 0.35 }), n = 11;
  const post = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.014, 0.018, 0.11, 14), brass, n), noz = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.007, 0.01, 0.06, 10), brass, n),
    knob = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.016, 0.02), M({ color: 0xd9b23a, roughness: 0.5 }), n), m4 = new THREE.Matrix4(), rq = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2.4, 0, 0));
  for (let i = 0; i < n; i++) { const x = -6 + i * 1.2; m4.makeTranslation(x, BY + 0.055, -0.44); post.setMatrixAt(i, m4); m4.compose(new THREE.Vector3(x, BY + 0.095, -0.405), rq, new THREE.Vector3(1, 1, 1)); noz.setMatrixAt(i, m4); m4.makeTranslation(x, BY + 0.118, -0.44); knob.setMatrixAt(i, m4); }
  [post, noz, knob].forEach(o => { o.castShadow = true; room.add(o); });
  /* ceiling light panels */
  const lamp = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (let x = -5.4; x <= 5.5; x += 2.7) for (const z of [0.9, 3.1]) box(1.3, 0.02, 0.32, lamp, x, H - 0.012, z, false);
  /* the far side of the room: cupboards, a whiteboard, stools */
  box(len - 0.4, 0.86, 0.5, cab, 0, 0.53, ZF - 0.27); box(len - 0.3, 0.04, 0.56, top, 0, 0.98, ZF - 0.29); box(len - 0.4, 0.1, 0.46, M({ color: 0x3a4149, roughness: 0.8 }), 0, 0.05, ZF - 0.28);
  box(3.4, 1.25, 0.03, M({ color: 0xfdfdfd, roughness: 0.25 }), 0, 1.95, ZF - 0.02, false); box(3.5, 1.35, 0.02, M({ color: 0x9aa3ac, metalness: 0.6, roughness: 0.5 }), 0, 1.95, ZF - 0.008, false);
  const seatM = M({ color: 0x4b5560, roughness: 0.7 }), legM = M({ color: 0xb8c0c7, metalness: 1, roughness: 0.4 });
  for (const x of [-4.2, -2.4, 2.1, 3.9]) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.045, 28), seatM); s.position.set(x, 0.64, 3.55); s.castShadow = true; room.add(s);
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, l = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.64, 8), legM); l.position.set(x + Math.cos(a) * 0.15, 0.31, 3.55 + Math.sin(a) * 0.15); l.rotation.set(Math.sin(a) * 0.13, 0, -Math.cos(a) * 0.13); l.castShadow = true; room.add(l); }
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.008, 8, 28), legM); r.rotation.x = Math.PI / 2; r.position.set(x, 0.22, 3.55); room.add(r);
  }
  return { room, XW, ZF };
}
/* what the glass and metal reflect: a pale room with bright windows and ceiling lights */
function envMap() {
  const s = new THREE.Scene(), B = c => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
  s.add(new THREE.Mesh(new THREE.BoxGeometry(14, 3, 6), new THREE.MeshBasicMaterial({ color: 0x8f98a2, side: THREE.BackSide })));
  const add = (w, h, c, x, y, z, rx, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), B(c)); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); s.add(p); };
  for (let x = -5.2; x <= 5.3; x += 2.6) add(1.9, 1.05, new THREE.Color(7, 8.5, 10), x, 0.7, -2.95, 0, 0);
  for (let x = -5.4; x <= 5.5; x += 2.7) for (const z of [-1, 1.4]) add(1.3, 0.32, new THREE.Color(11, 11, 10.5), x, 1.48, z, Math.PI / 2, 0);
  add(14, 6, 0x59616a, 0, -1.49, 0, -Math.PI / 2, 0); add(14, 0.5, 0x23282e, 0, -0.75, -2.5, -Math.PI / 2, 0);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.03).texture; pm.dispose(); return t;
}

let bounds;
function init() {
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { return false; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.82;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  if (coarse) Q.transmission = false;
  scene = new THREE.Scene(); scene.background = new THREE.Color(0xe9eef2); scene.environment = envMap(); scene.environmentIntensity = 0.7;
  camera = new THREE.PerspectiveCamera(62, 1, 0.06, 40); camera.rotation.order = 'YXZ'; scene.add(camera);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8f99a3, 0.6));
  sun = new THREE.DirectionalLight(0xfff3df, 2.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -2.8, right: 2.8, top: 2.4, bottom: -1.6, near: 0.5, far: 9 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012;
  scene.add(sun, sun.target);
  flameLight = new THREE.PointLight(0xffa64a, 0, 2.2, 2); scene.add(flameLight);
  const r = buildRoom(); bounds = r; scene.add(r.room);
  itemsRoot = new THREE.Group(); scene.add(itemsRoot);
  ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 48), new THREE.MeshBasicMaterial({ color: 0x4f7cff, transparent: true, opacity: 0.9, depthWrite: false })); ring.rotation.x = Math.PI / 2; ring.visible = false; scene.add(ring);
  snapMark = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 12), new THREE.MeshBasicMaterial({ color: 0x4f7cff, transparent: true, opacity: 0.85, depthTest: false })); snapMark.visible = false; snapMark.renderOrder = 9; scene.add(snapMark);
  hands = makeHands(camera);
  new ResizeObserver(resize).observe(wrap); resize();
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); });
  canvas.addEventListener('webglcontextrestored', () => { if (on) raf = requestAnimationFrame(frame); });
  return ready = true;
}
function resize() { if (!renderer) return; const w = wrap.clientWidth || 2, h = wrap.clientHeight || 2; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); hands.setAspect(w / h); }

/* ---------- engine items -> 3D ---------- */
function makeNode(it) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner); g.scale.setScalar(S); itemsRoot.add(g);
  const n = { g, inner, sig: null, body: null, cont: null, drawStr: null, fresh: true }; nodes.set(it.id, n); return n;
}
function rebuild(n, it) {
  const d = REG[it.type], { w, h } = dims(it); let s = '';
  try { s = d.draw(w, h, it, ctx); } catch (e) { console.error(e); }
  if (s !== n.drawStr || w !== n.w || h !== n.h) {
    if (n.body) disposeObj(n.body);
    try { n.body = buildBody(it.type, s, w, h); } catch (e) { console.error('3D model failed for', it.type, e); n.body = new THREE.Group(); }
    n.inner.add(n.body); n.drawStr = s; n.w = w; n.h = h;
  }
  if (n.cont) { disposeObj(n.cont); n.cont = null; }
  try { n.cont = buildContents(it, env); } catch (e) { console.error(e); }
  if (n.cont) n.inner.add(n.cont);
  n.inner.scale.x = it.state.mirror && !it.state.flip ? -1 : 1; n.inner.rotation.z = it.state.flip ? Math.PI : 0; n.inner.position.y = it.state.flip ? h : 0;
  shadowDirty = true;
}
function sync(dt) {
  const live = new Set(), k = 1 - Math.exp(-dt * 20);
  for (const it of items) {
    live.add(it.id); const n = nodes.get(it.id) || makeNode(it), sig = artCache.get(it.id);   // the 2D art string changes exactly when the look does
    if (sig !== n.sig || it.variant !== n.variant) { n.sig = sig; n.variant = it.variant; rebuild(n, it); }
    const px = wx(it.x), py = wy(it.y), p = n.g.position;
    if (it === held && inHand) { holdInView(n, it); continue; }
    if (n.g.rotation.y) { n.g.rotation.y = 0; shadowDirty = true; }
    if (n.fresh || it === held) { if (p.x !== px || p.y !== py) { p.set(px, py, 0); shadowDirty = true; } n.fresh = false; }
    else if (Math.abs(p.x - px) + Math.abs(p.y - py) > 1e-5) { p.x += (px - p.x) * k; p.y += (py - p.y) * k; if (Math.abs(p.x - px) + Math.abs(p.y - py) < 2e-4) p.set(px, py, 0); shadowDirty = true; }
  }
  for (const [id, n] of nodes) if (!live.has(id)) { disposeObj(n.g); nodes.delete(id); shadowDirty = true; }
}

/* looking away from the bench: the thing stays in your hand, in front of you */
const holdV = new THREE.Vector3();
function holdInView(n, it) {
  const hS = dims(it).h * S; holdV.set(0.22, -0.12 - hS * 0.5, -0.6 - Math.max(0, hS - 0.3)); camera.localToWorld(holdV);
  n.g.position.copy(holdV); n.g.rotation.set(0, P.yaw, 0); n.fresh = true;
}

/* ---------- bubbles, flames ---------- */
const bubTex = tex(32, (g, s) => { g.clearRect(0, 0, s, s); g.fillStyle = '#fff'; g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 2, 0, 7); g.fill(); g.fillStyle = '#cfe2f3'; g.beginPath(); g.arc(s / 2 + 3, s / 2 + 3, s / 2 - 7, 0, 7); g.fill(); });
const bubMat = new THREE.PointsMaterial({ map: bubTex, size: 0.011, alphaTest: 0.5, sizeAttenuation: true });
function effects(t) {
  const now = Date.now(); let lit = null;
  for (const it of items) {
    const n = nodes.get(it.id); if (!n) continue;
    const li = n.cont?.userData.liquid, fz = li && li.V > 0 && (it.state.fizz > now || it.state.boil > now);
    if (fz) {
      if (!n.bub) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(20 * 3), 3)); n.bub = new THREE.Points(g, bubMat); n.bub.frustumCulled = false; n.inner.add(n.bub); }
      n.bub.visible = true; n.bub.position.x = n.cont.position.x; const a = n.bub.geometry.attributes.position, hot = it.state.boil > now ? 1.8 : 1;
      for (let i = 0; i < 20; i++) { const ph = (t * 0.0006 * hot * (0.7 + (i % 5) * 0.14) + i * 0.137) % 1, ang = i * 2.399, rr = li.r * (0.25 + 0.7 * ((i * 7) % 10) / 10); a.setXYZ(i, Math.cos(ang) * rr, li.y0 + (li.y1 - li.y0) * ph, Math.sin(ang) * rr); }
      a.needsUpdate = true;
    } else if (n.bub) n.bub.visible = false;
    const fl = n.body?.userData.flames;
    if (fl && fl.length) {
      const calm = it.state.air === 'closed' ? 0.5 : 1, s = 1 + Math.sin(t * 0.03 * calm + it.x) * 0.05 + Math.sin(t * 0.071 * calm) * 0.035, sx = 1 + Math.sin(t * 0.047 * calm + 1) * 0.05;
      fl.forEach(m => { m.scale.set(sx, s, sx); m.position.y = m.userData.flameBase * (1 - s); });
      if (!lit) lit = { it, n, y: fl[0].userData.flameBase };
    }
  }
  if (lit) { flameLight.position.set(wx(lit.it.x), wy(lit.it.y) + (lit.y + 22) * S, 0.02); flameLight.intensity = 0.5 + Math.sin(t * 0.04) * 0.06; }
  else flameLight.intensity = 0;
}

/* ---------- looking, walking ---------- */
function look(dx, dy) { P.yaw -= dx * 0.0023; P.pitch = Math.max(-1.35, Math.min(1.2, P.pitch - dy * 0.0023)); }
let stick = null, lookTouch = null;
canvas.addEventListener('pointerdown', e => {
  canvas.focus({ preventScroll: true });
  if (e.pointerType === 'mouse') {
    if (e.button !== 0) return;
    lookTouch = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY };
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {} return;
  }
  const b = elStick.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  if (!stick && Math.hypot(e.clientX - cx, e.clientY - cy) < b.width * 0.85) stick = { id: e.pointerId, x0: cx, y0: cy, dx: 0, dy: 0 };
  else if (!lookTouch) lookTouch = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY };
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
});
canvas.addEventListener('pointermove', e => {
  if (stick && e.pointerId === stick.id) {
    let dx = e.clientX - stick.x0, dy = e.clientY - stick.y0; const l = Math.hypot(dx, dy), m = 30; if (l > m) { dx *= m / l; dy *= m / l; }
    stick.dx = dx / m; stick.dy = dy / m; elStick.firstElementChild.style.transform = `translate(${dx}px,${dy}px)`;
  } else if (lookTouch && e.pointerId === lookTouch.id && (e.pointerType !== 'mouse' || e.buttons)) {
    const f = e.pointerType === 'mouse' ? -1 : -1.6;   // the room follows the finger / mouse
    look((e.clientX - lookTouch.x) * f, (e.clientY - lookTouch.y) * f); lookTouch.x = e.clientX; lookTouch.y = e.clientY;
  }
});
const endPtr = e => {
  if (stick && e.pointerId === stick.id) { stick = null; elStick.firstElementChild.style.transform = ''; }
  if (lookTouch && e.pointerId === lookTouch.id) { if (e.type === 'pointerup' && Math.hypot(e.clientX - lookTouch.x0, e.clientY - lookTouch.y0) < (e.pointerType === 'mouse' ? 5 : 10)) tapAt(e); lookTouch = null; }
};
/* a tap or click on a thing picks it and opens how it is used; on empty space it lets go */
let chosen = null;
const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
function tapAt(e) {
  if (held) return;
  const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
  raycaster.setFromCamera(ndc, camera); ray.copy(raycaster.ray);
  chosen = pickRay(4, 4, 0.08);
  if (chosen) { howPref = '1'; setTarget(chosen); barKey = ''; }
}
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
const MOVE = { w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1], a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0] };
window.addEventListener('keydown', e => {
  if (!on || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if (t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
  const k = e.key.toLowerCase(); let used = true;
  if (MOVE[k] || k === 'shift') keys.add(k);
  else if (k === 'f' || k === 'e') primary();
  else if (/^[1-9]$/.test(k)) run(acts.filter(a => !a.k)[+k - 1]);
  else if (k === 'h') toggleHow();
  else if (k === 'x' || k === 'c' || k === 'g') run(acts.find(a => a.k === k.toUpperCase()));
  else if (k === '0' || k === 'l' || k === '+' || k === '-' || k === '=' || k === '_') { /* 2D-only shortcuts do nothing in 3D */ }
  else used = false;
  if (used) { e.stopPropagation(); if (k !== 'shift') e.preventDefault(); }
}, true);
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()), true);
window.addEventListener('blur', () => keys.clear());
function move(dt) {
  let mx = 0, mz = 0; for (const k of keys) if (MOVE[k]) { mx += MOVE[k][0]; mz += MOVE[k][1]; }
  if (stick) { mx += stick.dx; mz += stick.dy; }
  const l = Math.hypot(mx, mz); P.speed = Math.min(1, l);
  if (l > 0.01) {
    const v = (keys.has('shift') ? 3.3 : 1.9) * Math.min(1, l) * dt / l, s = Math.sin(P.yaw), c = Math.cos(P.yaw);
    P.x += (mx * c + mz * s) * v; P.z += (mz * c - mx * s) * v;
    P.x = Math.max(-bounds.XW + 0.4, Math.min(bounds.XW - 0.4, P.x)); P.z = Math.max(0.58, Math.min(bounds.ZF - 0.95, P.z));
  }
  /* near the bench you lean in a little when you look down at it */
  const lean = Math.max(0, -P.pitch - 0.2) * Math.max(0, 1 - (P.z - 0.58) / 0.5) * 0.16;
  camera.position.set(P.x, EYE - lean * 0.5, P.z - lean); camera.rotation.set(P.pitch, P.yaw, 0);
  camera.updateMatrixWorld();
  const sx = Math.round(P.x * 2) / 2; if (sun.target.position.x !== sx) { sun.target.position.set(sx, BY, 0); sun.position.set(sx - 2.2, 3.5, 2.7); sun.target.updateMatrixWorld(); shadowDirty = true; }
}

/* ---------- what you are looking at ---------- */
const ray = new THREE.Ray(), bx = new THREE.Box3(), v3 = new THREE.Vector3();
function pick() { camera.getWorldPosition(ray.origin); camera.getWorldDirection(ray.direction); return pickRay(REACH, 1.6, 0.2); }
function pickRay(reach, near, cone) {
  let best = null, bs = Infinity;
  for (const it of items) {
    if (it === held) continue; const { w, h } = dims(it), dz = Math.max(10, Math.min(w, h, 70)) / 2;
    bx.min.set(wx(it.x - w / 2 - 3), wy(it.y + 2), -dz * S); bx.max.set(wx(it.x + w / 2 + 3), wy(it.y - h - 3), dz * S);
    if (!ray.intersectBox(bx, v3) || v3.distanceTo(ray.origin) > reach) continue;
    if (w * h < bs) { bs = w * h; best = it; }
  }
  if (best) return best;
  let ba = cone;
  for (const it of items) {
    if (it === held) continue; const { h } = dims(it); v3.set(wx(it.x), wy(it.y - h / 2), 0).sub(ray.origin);
    if (v3.length() > near) continue; const a = v3.angleTo(ray.direction); if (a < ba) { ba = a; best = it; }
  }
  return best;
}
/* where the line of sight meets the upright plane through the middle of the bench, in bench units */
function aimPoint() {
  if (ray.direction.z > -0.08) return null; const t = -ray.origin.z / ray.direction.z; if (t < 0 || t > 3.4) return null;
  return { x: (ray.origin.x + ray.direction.x * t) / S + X0, y: FLOOR - (ray.origin.y + ray.direction.y * t - BY) / S };
}
function setTarget(it) {
  if (it === target) return; target = it; barKey = '';
  if (it && selId !== it.id) { selId = it.id; renderAll(); }
}

/* ---------- carrying ---------- */
const canPour = it => it.type === 'reagent' || (isContainer(it) && analyse(it).V > 0);
function pickUp(it) { chosen = null; held = it; heldFrom = { x: it.x, y: it.y, mount: it.mount }; it.mount = null; target = null; barKey = ''; }
function carry() {
  if (!held) { snap = null; pourT = null; inHand = false; return; }
  if (!items.includes(held)) { held = null; barKey = ''; return; }
  const p = aimPoint(), { w, h } = dims(held);
  if (!p !== inHand) { inHand = !p; barKey = ''; shadowDirty = true; }
  if (inHand) { snap = null; pourT = null; return; }
  const n = nodes.get(held.id), th = n ? Math.abs(n.g.rotation.z) : 0;
  if (p) {
    pourT = canPour(held) ? containerAt(p, held) : null;
    if (pourT) {                              // tip it so its mouth is just above the middle of the container
      const d = dims(pourT), side = heldSide || (heldSide = p.x >= pourT.x ? 1 : -1);
      held.x = pourT.x + side * (4 + h * Math.sin(th)); held.y = pourT.y - d.h - 12 + h * Math.cos(th);
    } else { heldSide = 0; held.x = p.x; held.y = Math.min(FLOOR, p.y + h * 0.35); }
  }
  layout();
  snap = held.type === 'reagent' || pourT ? null : findSnap(held);
  if (n) { const tilt = pourT ? heldSide * (pourAnim > 0 ? 1.5 : 0.75) : 0; n.g.rotation.z += (tilt - n.g.rotation.z) * 0.2; }
}
function release(it) { const n = nodes.get(it.id); if (n) n.g.rotation.z = 0; heldSide = 0; inHand = false; held = null; heldFrom = null; snap = null; pourT = null; barKey = ''; shadowDirty = true; }
function putDown(floating) {
  const it = held; if (!it) return;
  if (it.type === 'reagent') { it.mount = null; if (!floating) it.y = FLOOR; }
  else {
    settle(it);
    if (!it.mount && !floating) {             // nothing to hold it up: it rests in a container if you put a thin thing in one, otherwise on the bench
      const c = !isContainer(it) && containerAt({ x: it.x, y: it.y - 4 }, it);
      it.y = c && dims(it).w < dims(c).w * 0.6 ? c.y - 4 : FLOOR; layout();
    }
  }
  release(it); selId = it.id; commit(); renderAll();
}
function cancelCarry() { const it = held; if (!it) return; Object.assign(it, heldFrom); layout(); release(it); renderAll(); }
function doPour() {
  const it = held, t = pourT; if (!it || !t) return;
  if (it.type === 'reagent') { if (pourChem(t, it.state.chem, it.state.pour)) commit(); }
  else { const v = transfer(it, t, pourAmt3 === 'all' ? 1e9 : pourAmt3, false); toast(v > 0 ? `Poured ${v.toFixed(1)} cm³ into ${nameOf(t)}` : `${nameOf(t)} is full.`); commit(); }
  pourAnim = 0.9; renderAll(); barKey = '';
}

/* ---------- the options that appear when you are close ---------- */
function change(it, f) { f(); layout(); commit(); renderAll(); barKey = ''; pokeAt(it); }
function pokeAt(it) { const { h } = dims(it); v3.set(wx(it.x), wy(it.y - h * 0.55), 0.04); hands.poke(camera.worldToLocal(v3.clone())); }
function buildActs() {
  const a = [];
  if (held) {
    const it = held, C = CHEM[it.state.chem];
    if (inHand) a.push({ k: 'F', label: 'Look at the bench to put it down', run: () => toast('Turn to the bench to put it down.') });
    else if (pourT) {
      if (it.type === 'reagent') {
        const opts = POUR[bottleKind(C)], i = opts.findIndex(o => o[0] === it.state.pour);
        a.push({ k: 'F', label: `Add ${fmtAmt(C, it.state.pour)} to the ${nameOf(pourT).toLowerCase()}`, run: doPour });
        a.push({ label: `Amount: ${(opts[i] || opts[0])[1]} (change)`, run: () => { it.state.pour = opts[(i + 1) % opts.length][0]; barKey = ''; renderInspector(); } });
      } else {
        const list = [1, 5, 10, 25, 'all'], i = list.indexOf(pourAmt3);
        a.push({ k: 'F', label: `Pour ${pourAmt3 === 'all' ? 'it all' : pourAmt3 + ' cm³'} into the ${nameOf(pourT).toLowerCase()}`, run: doPour });
        a.push({ label: `Amount: ${pourAmt3 === 'all' ? 'all' : pourAmt3 + ' cm³'} (change)`, run: () => { pourAmt3 = list[(i + 1) % list.length]; barKey = ''; } });
      }
      a.push({ k: 'G', label: 'Put it down here', run: () => putDown(false) });
    } else {
      const m = snap?.m, p = snap && byId(snap.pose.mount.pid);
      a.push({ k: 'F', label: m ? `${m.type === 'clamp' ? 'Clamp it in' : m.type === 'slot' ? 'Stand it in' : m.type === 'neck' ? 'Fit it into' : 'Put it on'} the ${nameOf(p).toLowerCase()}` : 'Put it down', run: () => putDown(false) });
      if (!m && it.y < FLOOR - 2) a.push({ k: 'G', label: 'Hold it right here', run: () => putDown(true) });
    }
    a.push({ k: 'C', label: 'Put it back', run: cancelCarry });
    a.push({ k: 'X', label: 'Bin it', run: () => { const h0 = held; release(h0); removeGroup(h0); renderAll(); } });
    return a;
  }
  const it = target; if (!it || !items.includes(it)) return a;
  const d = REG[it.type];
  a.push({ k: 'F', label: 'Pick it up', run: () => pickUp(it) });
  (d.controls || []).forEach(c => {
    const val = it.state[c.key];
    if (c.type === 'toggle') a.push({ label: `${c.label}: ${val ? c.on : c.off} → ${val ? c.off : c.on}`, run: () => change(it, () => { it.state[c.key] = !val; }) });
    else if (c.type === 'seg') { const i = c.options.findIndex(o => o[0] === val), nx = c.options[(i + 1) % c.options.length]; a.push({ label: `${c.label}: ${(c.options[i] || ['', '?'])[1]} → ${nx[1]}`, run: () => change(it, () => { it.state[c.key] = nx[0]; }) }); }
    else if (c.type === 'range') { const st = (c.max - c.min) / 10, f = x => c.fmt ? c.fmt(x) : x + (c.unit ? ' ' + c.unit : ''), set = x => change(it, () => { it.state[c.key] = +Math.max(c.min, Math.min(c.max, x)).toFixed(4); });
      a.push({ label: `${c.label} up (${f(val)})`, run: () => set(val + st) }); a.push({ label: `${c.label} down`, run: () => set(val - st) }); }
    else if (c.type === 'action' && d.onAction) a.push({ label: c.labelFn ? c.labelFn(it) : c.label, run: () => change(it, () => d.onAction(it, c.key, ctx)) });
  });
  if (isContainer(it) || it.type === 'spirit') {
    const A = analyse(it), below = (it.type === 'burette' || it.type === 'sepfunnel') && containerBelow(it);
    if (it.type === 'burette' && below && A.V > 0) [[0.05, 'one drop'], [1, '1.00 cm³']].forEach(([amt, l]) => a.push({ label: `Run ${l} into the ${nameOf(below).toLowerCase()}`, run: () => change(it, () => { const v = transfer(it, below, amt, true); if (v > 0) toast(`Added ${v < 0.1 ? '1 drop' : v.toFixed(2) + ' cm³'} to ${nameOf(below)}`); }) }));
    if (it.type === 'sepfunnel' && below && it.state.tap && A.V > 0) a.push({ label: `Run off 5 cm³ into the ${nameOf(below).toLowerCase()}`, run: () => change(it, () => { transfer(it, below, 5, true); }) });
    if (it.contents?.length && it.type !== 'spirit') a.push({ label: 'Empty it', run: () => change(it, () => { it.contents = []; toast(`Emptied ${nameOf(it)}`); }) });
  }
  if (it.mount) { const p = byId(it.mount.pid); if (p) a.push({ label: `Take it off the ${nameOf(p).toLowerCase()}`, run: () => { detach(it); barKey = ''; } }); }
  a.push({ k: 'X', label: 'Bin it', run: () => { target = null; removeItem(it); barKey = ''; } });
  return a;
}
function run(a) { if (a) a.run(); }
function primary() { run(acts.find(a => a.k === 'F')); }
elBar.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) run(acts[+b.dataset.i]); });
elHow.addEventListener('click', e => { if (e.target.closest('button')) toggleHow(); });
function usageHTML(type) {
  const u = USAGE[type]; if (!u) return '';
  return `<ol>${u.steps.map(s => `<li>${escH(s)}</li>`).join('')}</ol><p class="l3-care"><b>Take care.</b> ${escH(u.care)}</p>`;
}
let actT = 0;
function drawBar(t) {
  if (t - actT > 220 || !barKey) { actT = t; acts = buildActs(); }
  const it = held || target, on_ = !!it && items.includes(it);
  let n = 0;
  const html = on_ ? `<div class="l3-name"><b>${escH(nameOf(it))}</b>${held ? '<span>in your hand</span>' : ''}</div><div class="l3-acts">${acts.map((a, i) => `<button type="button" data-i="${i}"><kbd>${a.k || ++n}</kbd>${escH(a.label)}</button>`).join('')}</div>` : '';
  const showHow = howOpen(), key = html + showHow;
  if (key === barKey) return; barKey = key;
  elBar.hidden = !on_; elBar.innerHTML = html;
  const u = on_ && usageHTML(it.type);
  elHow.hidden = !u; if (u) elHow.innerHTML = `<button type="button" aria-expanded="${showHow}"><b>How it is used</b><kbd>H</kbd></button>${showHow ? u : ''}`;
}
/* the same notes in the side panel, under "What it's for" */
const r0 = window.renderInspector;
window.renderInspector = function () {
  r0.apply(this, arguments); if (!on) return;
  const it = sel(), u = it && usageHTML(it.type); if (!u) return;
  const sec = [...document.querySelectorAll('#insp .i-sec')].find(s => s.querySelector('.i-lab')?.textContent === "What it's for");
  const html = `<div class="i-sec l3-insp"><div class="i-lab">How it is used</div>${u}</div>`;
  sec ? sec.insertAdjacentHTML('afterend', html) : q('#insp').insertAdjacentHTML('beforeend', html);
};

/* ---------- shelf: a tap puts the thing on the bench in front of you ---------- */
function spot(w, h) {
  const p = aimPoint(), px = P.x / S + X0; let x = p ? Math.max(px - 650, Math.min(px + 650, p.x)) : px;
  const free = c => items.every(o => o.mount || o.y < FLOOR - 250 || Math.abs(o.x - c) > (dims(o).w + w) / 2 + 12);
  for (let dx = 0; dx < 1600; dx += 20) { if (free(x + dx)) { x += dx; break; } if (free(x - dx)) { x -= dx; break; } }
  return { x, y: FLOOR - h / 2 };
}
q('#shelf').addEventListener('pointerdown', e => { if (on && e.target.closest('.card')) e.stopPropagation(); }, true);
q('#shelf').addEventListener('click', e => {
  if (!on) return; const c = e.target.closest('.card'); if (!c) return; e.stopPropagation();
  if (c.dataset.chem) {
    const C = CHEM[c.dataset.chem], s0 = sel();
    if (s0 && isContainer(s0)) { if (pourChem(s0, c.dataset.chem, defPour(C))) commit(); renderAll(); }
    else { const b = BOTTLE[bottleKind(C)]; placeChem(c.dataset.chem, spot(b.w, b.h)); }
  } else if (c.dataset.type) { const at = { x: 0, y: 0 }; addItem(c.dataset.type, at, it => { const { w, h } = dims(it); Object.assign(at, spot(w, h)); }); }
  barKey = '';
}, true);

/* keep the room centred on the apparatus; when a whole new set-up appears, stand in front of it */
let known = new Set();
function recentre(force) {
  const fresh = force || (items.length > 0 && !items.some(i => known.has(i.id)));
  known = new Set(items.map(i => i.id));
  if (!items.length) return;
  const xs = items.map(i => i.x), lo = Math.min(...xs), hi = Math.max(...xs), mid = (lo + hi) / 2;
  if (force || items.every(i => Math.abs(i.x - X0) > 3000)) { X0 = mid; nodes.forEach(n => { n.fresh = true; }); }
  if (fresh || items.every(i => Math.abs(wx(i.x) - P.x) > 2.6)) { P.x = Math.max(-6, Math.min(6, wx(mid))); P.z = Math.max(0.85, Math.min(2.4, 0.55 + (hi - lo) * S * 0.55)); P.yaw = 0; P.pitch = -0.36; }
}
Lab.on('change', () => { if (on && !held) recentre(false); barKey = ''; });

/* ---------- frame ---------- */
let avg = 0.016, slow = 0, tier = 0;
function perf(dt) {
  avg = avg * 0.95 + dt * 0.05;
  if (avg > 0.036) { slow += dt; if (slow > 3 && tier < 3) { slow = 0; avg = 0.016; tier++;
    if (tier === 1) renderer.setPixelRatio(1);
    else if (tier === 2) { Q.transmission = false; nodes.forEach(n => { n.sig = null; n.drawStr = null; }); }
    else { renderer.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } } }
  else slow = Math.max(0, slow - dt);
}
const tagV = new THREE.Vector3();
function overlay() {
  const it = held || target;
  if (!it || !items.includes(it) || (held && inHand)) { ring.visible = false; elTag.hidden = true; snapMark.visible = false; return; }
  const { w, h } = dims(it);
  ring.visible = !held; if (!held) { const r = Math.max(0.03, Math.min(w, 110) * S * 0.62); ring.scale.set(r, r, r); ring.position.set(wx(it.x), Math.max(BY, wy(it.y)) + 0.004, 0); }
  snapMark.visible = !!(held && snap); if (snapMark.visible) { const m = snap.m; snapMark.position.set(wx(m.type === 'surface' ? held.x : m.wx), wy(m.wy), 0); }
  tagV.set(wx(it.x), wy(it.y - h) + 0.05, 0).project(camera);
  const vis = tagV.z < 1 && Math.abs(tagV.x) < 1 && Math.abs(tagV.y) < 1; elTag.hidden = !vis;
  if (vis) { elTag.textContent = nameOf(it); elTag.style.transform = `translate(-50%,-100%) translate(${((tagV.x + 1) / 2 * wrap.clientWidth).toFixed(1)}px,${((1 - tagV.y) / 2 * wrap.clientHeight).toFixed(1)}px)`; }
}
const handV = new THREE.Vector3();
function frame(t) {
  if (!on) return; raf = requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
  move(dt); camera.getWorldPosition(ray.origin); camera.getWorldDirection(ray.direction);
  carry(); sync(dt);
  if (chosen && (!items.includes(chosen) || camera.position.distanceTo(v3.set(wx(chosen.x), wy(chosen.y), 0)) > 4)) chosen = null;
  if (!held) setTarget(chosen || pick());
  if (pourAnim > 0) pourAnim -= dt;
  effects(t); drawBar(t); overlay();
  let mode = 'idle', hv = null;
  if (held && inHand) { const { w, h } = dims(held), r = Math.min(w, 70) * 0.5 * S; hv = handV.set(0.22 + r * 0.6, -0.12 - h * S * 0.05, -0.6 - Math.max(0, h * S - 0.3) + r * 0.8 + 0.01); mode = 'hold'; }
  else if (held) { const { w, h } = dims(held), a = nodes.get(held.id)?.g.rotation.z || 0, r = Math.min(w, 70) * 0.5; handV.set(wx(held.x) + (r * 0.6 * Math.cos(a) - h * 0.45 * Math.sin(a)) * S, wy(held.y) + (r * 0.6 * Math.sin(a) + h * 0.45 * Math.cos(a)) * S, r * S * 0.8 + 0.01); hv = camera.worldToLocal(handV); mode = 'hold'; }
  else if (target) mode = 'ready';
  hands.update(dt, mode, hv, P.speed > 0.05);
  if (shadowDirty) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; }
  renderer.render(scene, camera); perf(dt);
}

/* ---------- 3D on / off ---------- */
function setOn(v) {
  if (v && !ready && !init()) { toast('This device cannot show 3D, so the flat bench stays on.'); v = false; }
  on = v; wrap.hidden = !v; appEl.classList.toggle('l3', v);
  bView.textContent = v ? '2D bench' : '3D lab'; bView.setAttribute('aria-pressed', v);
  cancelAnimationFrame(raf);
  if (v) { recentre(true); resize(); last = performance.now(); raf = requestAnimationFrame(frame); }
  else { if (held) cancelCarry(); }
  renderAll();
}
bView.addEventListener('click', () => setOn(!on));
setOn(true);   // this file is loaded only when the 3D lab was chosen (?view=3d)
/* for checking the 3D view from the console */
window.Lab3D = { get on() { return on; }, setOn, P, nodes, get target() { return target; }, get held() { return held; }, get acts() { return acts; }, run: i => run(acts[i]), primary, get renderer() { return renderer; }, get scene() { return scene; }, get camera() { return camera; } };
