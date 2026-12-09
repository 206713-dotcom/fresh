/* ================================================================================================
   3D: three.js loaded once, lazily, from ../three.min.js; one viewer per lab; renders only on demand,
   capped frame rate while animating, paused off screen or in a hidden tab, WebGL context released on dispose
   ================================================================================================ */
let THREE_P = null;
function loadThree() {
  if (window.THREE) return Promise.resolve(window.THREE);
  if (THREE_P) return THREE_P;
  /* share the Blueprint shell's loader (or a three.min.js tag already on the page) so the library loads only once */
  if (window.DT && typeof window.DT.loadThree === 'function') return (THREE_P = Promise.resolve(window.DT.loadThree()).then(() => { if (!window.THREE) throw new Error('three.js did not start'); return window.THREE; }).catch(e => { THREE_P = null; throw e; }));
  const tag = document.querySelector('script[src*="three.min.js"]');
  if (tag) return (THREE_P = new Promise((res, rej) => { const t0 = Date.now(); const chk = () => window.THREE ? res(window.THREE) : Date.now() - t0 > 15000 ? (THREE_P = null, rej(new Error('three.js did not start'))) : setTimeout(chk, 100); chk(); }));
  THREE_P = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = new URL('../three.min.js', DL_BASE).href; s.async = true;
    s.onload = () => window.THREE ? res(window.THREE) : rej(new Error('three.js did not start'));
    s.onerror = () => { s.remove(); THREE_P = null; rej(new Error('three.js could not be loaded')); };
    document.head.appendChild(s);
  });
  return THREE_P;
}
const FPS3D = 40;

function View3D(host, opts) {
  opts = opts || {};
  const T = THREE, K = makeKit();
  const kitMats = new Set(Object.values(K.m));
  const small = Math.min(innerWidth || 800, innerHeight || 800) < 720;
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
  catch (e) { host.innerHTML = '<div class="dl-callout dl-warn"><p>3D needs WebGL, which this browser has switched off. Everything else on this page still works.</p></div>'; return null; }
  r.setPixelRatio(Math.min(small ? 1.5 : 2, window.devicePixelRatio || 1));
  r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 0.95;
  r.shadowMap.enabled = opts.shadows !== false; r.shadowMap.type = T.PCFSoftShadowMap;
  host.innerHTML = ''; host.appendChild(r.domElement);
  const el = r.domElement; el.className = 'dl-gl'; el.tabIndex = 0; el.setAttribute('role', 'img');
  el.setAttribute('aria-label', (opts.label || '3D model') + '. Drag or use the arrow keys to turn it, plus and minus to zoom.');
  const lay = document.createElement('div'); lay.className = 'dl-hsl'; host.appendChild(lay);
  const hud = document.createElement('div'); hud.className = 'dl-hud';
  hud.innerHTML = `<span class="dl-hud-name"></span><span class="dl-hud-b"><button type="button" data-h="lab" aria-pressed="true" title="Show part labels">Labels</button><button type="button" data-h="reset" title="Reset the view">Reset</button><button type="button" data-h="full" title="Full screen">Full screen</button></span>`;
  host.appendChild(hud);
  if (opts.noLabels) hud.querySelector('[data-h=lab]').hidden = true;

  const scene = new T.Scene(); const cam = new T.PerspectiveCamera(32, 1, 0.1, 3000);
  /* studio environment (same lighting recipe as RM Revise) */
  const pm = new T.PMREMGenerator(r); const es = new T.Scene(); const sg = new T.SphereGeometry(60, 48, 24); const cols = []; const pos = sg.attributes.position;
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 60; const c = new T.Color().setHSL(0.6, 0.06, 0.16 + 0.46 * Math.max(0, y) + 0.06 * Math.max(0, -y)); cols.push(c.r, c.g, c.b); }
  sg.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
  const envMats = [new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true })]; es.add(new T.Mesh(sg, envMats[0]));
  const envGeos = [sg];
  [[0, 45, 0, 40, 1.6], [40, 18, 25, 22, 1.0], [-38, 14, -20, 18, 0.7], [0, 10, -45, 30, 0.5]].forEach(([x, y, z, s, b]) => { const g = new T.PlaneGeometry(s, s), m = new T.MeshBasicMaterial({ color: new T.Color(b, b, b), side: T.DoubleSide }); envGeos.push(g); envMats.push(m); const me = new T.Mesh(g, m); me.position.set(x, y, z); me.lookAt(0, 0, 0); es.add(me); });
  const envRT = pm.fromScene(es, 0.035); scene.environment = envRT.texture;
  envGeos.forEach(g => g.dispose()); envMats.forEach(m => m.dispose());
  scene.add(new T.HemisphereLight(0xffffff, 0x6b7280, 0.24));
  const key = new T.DirectionalLight(0xfff4e6, 1.55); key.castShadow = true; const sm = small ? 1024 : 2048; key.shadow.mapSize.set(sm, sm); key.shadow.radius = 3; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; scene.add(key); scene.add(key.target);
  const rim = new T.DirectionalLight(0xe8eef8, 0.45); scene.add(rim); const fill = new T.DirectionalLight(0xffffff, 0.2); scene.add(fill);
  const own = { geos: [], mats: [], texs: [] };
  const floorTex = K.tex(512, 512, (x, w, h) => { const g = x.createRadialGradient(256, 256, 10, 256, 256, 256); g.addColorStop(0, 'rgba(214,226,242,1)'); g.addColorStop(.6, 'rgba(214,226,242,.85)'); g.addColorStop(1, 'rgba(214,226,242,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const ground = new T.Group();
  const gGeo = new T.CircleGeometry(0.5, 96), gMat = new T.MeshStandardMaterial({ map: floorTex, transparent: true, roughness: .95, metalness: 0, depthWrite: false });
  const sMat = new T.ShadowMaterial({ opacity: .3, transparent: true, depthWrite: false });
  const gBase = new T.Mesh(gGeo, gMat); gBase.rotation.x = -Math.PI / 2;
  const gShadow = new T.Mesh(gGeo, sMat); gShadow.rotation.x = -Math.PI / 2; gShadow.position.y = 0.002; gShadow.receiveShadow = true; ground.add(gBase, gShadow); scene.add(ground);
  own.geos.push(gGeo); own.mats.push(gMat, sMat); own.texs.push(floorTex);
  if (opts.ground === false) ground.visible = false;

  const st = { az: 0.75, el: 0.42, dist: 40, tgt: new T.Vector3(), t: 0, dir: 1, play: false, spin: false, def: null, set: null, root: null, raf: 0, dirty: true, alive: true, fitR: 10, labels: [], showLab: !opts.noLabels, home: [0.75, 0.42], vis: true, last: 0, lastDraw: 0, drag: false };
  const upCam = () => { const c = Math.cos(st.el); cam.position.set(st.tgt.x + st.dist * c * Math.sin(st.az), st.tgt.y + st.dist * Math.sin(st.el), st.tgt.z + st.dist * c * Math.cos(st.az)); cam.lookAt(st.tgt); dirty(); };
  const size = () => { const w = host.clientWidth || 300, h = host.clientHeight || 300; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty(); };
  const fit = keep => {
    const b = new T.Box3();
    if (st.def && st.def.bounds) b.copy(st.def.bounds);
    else { [0, 0.5, 1].forEach(t => { st.set(t); b.union(new T.Box3().setFromObject(st.root)); }); st.set(st.t); }
    const s = b.getBoundingSphere(new T.Sphere()); st.tgt.copy(s.center); st.fitR = s.radius;
    if (!keep) st.dist = s.radius / Math.sin(cam.fov * Math.PI / 360) * 1.02 * (cam.aspect < 1 ? 1.35 : 1);
    const R = s.radius; ground.position.set(s.center.x, b.min.y - 0.01, s.center.z); ground.scale.set(R * 3.6, 1, R * 3.6);
    key.position.set(s.center.x + R * 1.1, s.center.y + R * 2.4, s.center.z + R * 1.5); key.target.position.copy(s.center);
    const sc = key.shadow.camera; sc.left = -R * 1.6; sc.right = R * 1.6; sc.top = R * 1.6; sc.bottom = -R * 1.6; sc.near = 0.1; sc.far = R * 8; sc.updateProjectionMatrix();
    rim.position.set(s.center.x - R * 2, s.center.y + R, s.center.z - R * 2); fill.position.set(s.center.x - R * 2, s.center.y + R * 0.5, s.center.z + R * 2); upCam();
  };
  const buildLabels = () => {
    lay.innerHTML = '';
    st.labels = K.labels.map(L => { const e = document.createElement('div'); e.className = 'dl-hs'; e.innerHTML = `<i></i><span>${L.text}</span>`; lay.appendChild(e); return Object.assign({}, L, { el: e, v: new T.Vector3() }); });
    lay.style.display = st.showLab ? '' : 'none'; opts.onLabels && opts.onLabels(st.labels.map(l => l.text));
  };
  const placeLabels = () => {
    if (!st.showLab || !st.labels.length) return; const w = host.clientWidth, h = host.clientHeight; st.root.updateMatrixWorld(true);
    const vis = []; st.labels.forEach(L => { L.v.set(...L.off); L.obj.localToWorld(L.v); const p = L.v.clone().project(cam); const ok = p.z < 1 && p.z > -1 && L.obj.visible !== false; L.el.style.display = ok ? '' : 'none'; if (!ok) return; L.sx = (p.x + 1) / 2 * w; L.sy = (1 - p.y) / 2 * h; vis.push(L); });
    vis.sort((a, b) => a.sy - b.sy); const placed = [];
    vis.forEach(L => {
      const sp = L.el.lastChild; if (!L.tw) L.tw = sp.offsetWidth || 80; const left = L.sx > w * 0.62; const bx = left ? L.sx - 10 - L.tw : L.sx + 10; let k = 0;
      const hit = k => placed.some(q => bx < q.x + q.w + 4 && bx + L.tw + 4 > q.x && (L.sy - 30 - k * 22) < q.y + 20 && (L.sy - 30 - k * 22) + 20 > q.y);
      while (k < 6 && hit(k)) k++; if (k >= 6) k = 0;
      placed.push({ x: bx, y: L.sy - 30 - k * 22, w: L.tw }); L.el.style.transform = `translate(${L.sx.toFixed(1)}px,${L.sy.toFixed(1)}px)`; L.el.classList.toggle('dl-left', left); sp.style.top = (-30 - k * 22) + 'px'; L.el.style.setProperty('--lift', (k * 22) + 'px');
    });
  };
  const freeRoot = () => {
    if (!st.root) return; scene.remove(st.root);
    st.root.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m && !kitMats.has(m)) { if (m.map && !KIT_TEX.has(m.map)) m.map.dispose(); m.dispose(); } });
    });
    st.root = null;
  };
  const load = (def, name, keepCam) => {
    freeRoot(); K.labels = []; st.def = def; const b = def.build(K); st.root = b.root; linearize(st.root); st.set = b.set || (() => { });
    st.root.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m && 'envMapIntensity' in m) m.envMapIntensity = (m.metalness || 0) > 0.5 ? 1.1 : 0.55; }); });
    scene.add(st.root); st.t = def.t0 != null ? def.t0 : 0; st.play = false; st.set(st.t);
    if (!keepCam) { st.az = st.home[0] = def.az != null ? def.az : 0.75; st.el = st.home[1] = def.el != null ? def.el : 0.42; }
    fit(keepCam); buildLabels(); hud.querySelector('.dl-hud-name').textContent = name || ''; opts.onT && opts.onT(st.t); opts.onPlay && opts.onPlay(false); dirty();
  };
  /* render loop: only scheduled when something changed or is animating */
  function frame(now) {
    st.raf = 0; if (!st.alive || !st.vis || document.hidden) return;
    const anim = (st.play && st.def) || st.spin;
    if (anim && !st.drag && now - st.lastDraw < 1000 / FPS3D - 2) { st.raf = requestAnimationFrame(frame); return; }
    const dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 1 / FPS3D; st.last = now;
    if (st.play && st.def) {
      const sp = st.def.speed || 0.45;
      if (st.def.loop) st.t = (st.t + dt * sp) % 1;
      else { st.t += st.dir * dt * sp; if (st.t >= 1) { st.t = 1; st.dir = -1; } if (st.t <= 0) { st.t = 0; st.dir = 1; } }
      st.set(st.t); opts.onT && opts.onT(st.t); st.dirty = true;
    }
    if (st.spin) { st.az += dt * 0.45; const c = Math.cos(st.el); cam.position.set(st.tgt.x + st.dist * c * Math.sin(st.az), st.tgt.y + st.dist * Math.sin(st.el), st.tgt.z + st.dist * c * Math.cos(st.az)); cam.lookAt(st.tgt); st.dirty = true; }
    if (st.dirty) { r.render(scene, cam); placeLabels(); st.dirty = false; st.lastDraw = now; }
    if ((st.play && st.def) || st.spin) st.raf = requestAnimationFrame(frame); else st.last = 0;
  }
  function dirty() { st.dirty = true; if (!st.raf && st.alive && st.vis && !document.hidden) st.raf = requestAnimationFrame(frame); }
  /* pointer: drag to orbit, pinch or wheel to zoom; keyboard: arrows and +/- */
  const ptr = new Map(); let pinch0 = 0, d0 = 0;
  const pd = e => { try { el.setPointerCapture(e.pointerId); } catch (_) { } ptr.set(e.pointerId, [e.clientX, e.clientY]); st.drag = true; el.classList.add('dl-grab'); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); d0 = st.dist; } };
  const pmv = e => { if (!ptr.has(e.pointerId)) return; const p = ptr.get(e.pointerId); if (ptr.size === 1) { st.az -= (e.clientX - p[0]) * 0.008; st.el = clamp(st.el + (e.clientY - p[1]) * 0.008, -0.2, 1.5); upCam(); } ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); st.dist = clamp(d0 * pinch0 / d, st.fitR * 0.5, st.fitR * 8); upCam(); } };
  const pup = e => { ptr.delete(e.pointerId); if (!ptr.size) { st.drag = false; el.classList.remove('dl-grab'); } };
  const wh = e => { e.preventDefault(); st.dist = clamp(st.dist * (1 + Math.sign(e.deltaY) * 0.1), st.fitR * 0.5, st.fitR * 8); upCam(); };
  const kd = e => {
    const k = e.key; let used = true;
    if (k === 'ArrowLeft') st.az += 0.12; else if (k === 'ArrowRight') st.az -= 0.12; else if (k === 'ArrowUp') st.el = clamp(st.el + 0.1, -0.2, 1.5); else if (k === 'ArrowDown') st.el = clamp(st.el - 0.1, -0.2, 1.5);
    else if (k === '+' || k === '=') st.dist = Math.max(st.fitR * 0.5, st.dist * 0.9); else if (k === '-' || k === '_') st.dist = Math.min(st.fitR * 8, st.dist * 1.1); else used = false;
    if (used) { e.preventDefault(); upCam(); }
  };
  el.addEventListener('pointerdown', pd); el.addEventListener('pointermove', pmv); el.addEventListener('pointerup', pup); el.addEventListener('pointercancel', pup);
  el.addEventListener('wheel', wh, { passive: false }); el.addEventListener('keydown', kd);
  hud.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const h = b.dataset.h;
    if (h === 'lab') { st.showLab = !st.showLab; b.setAttribute('aria-pressed', String(st.showLab)); lay.style.display = st.showLab ? '' : 'none'; dirty(); }
    if (h === 'reset') { st.az = st.home[0]; st.el = st.home[1]; fit(); }
    if (h === 'full') {
      // iPhones have no element full screen: the stage fills the window instead (Close or Esc puts it back)
      const req = host.requestFullscreen || host.webkitRequestFullscreen;
      if (host.classList.contains('dl-max') || !req) { maxi(!host.classList.contains('dl-max')); return; }
      try { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else { const p = req.call(host); if (p && p.catch) p.catch(() => maxi(true)); } } catch (_) { maxi(true); }
    }
  });
  const fullB = hud.querySelector('[data-h=full]');
  const onMaxKey = e => { if (e.key === 'Escape') { e.preventDefault(); maxi(false); } };
  function maxi(on) { host.classList.toggle('dl-max', on); document.body.classList.toggle('dl-maxed', on); fullB.textContent = on ? 'Close' : 'Full screen'; fullB.setAttribute('aria-pressed', String(on)); if (on) document.addEventListener('keydown', onMaxKey); else document.removeEventListener('keydown', onMaxKey); setTimeout(() => { if (!st.alive) return; size(); fit(); }, 60); if (on) el.focus({ preventScroll: true }); }
  const onFs = () => setTimeout(size, 60); document.addEventListener('fullscreenchange', onFs); document.addEventListener('webkitfullscreenchange', onFs);
  const onVis = () => { if (!document.hidden) dirty(); }; document.addEventListener('visibilitychange', onVis);
  let ro = null; if ('ResizeObserver' in window) { ro = new ResizeObserver(() => size()); ro.observe(host); } else window.addEventListener('resize', size);
  let io = null; if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => { st.vis = es[es.length - 1].isIntersecting; if (st.vis) dirty(); }, { rootMargin: '80px' }); io.observe(host); }
  size();
  return {
    load, K, scene, get root() { return st.root; }, dirty,
    setT(t) { st.t = t; st.play = false; st.set && st.set(t); opts.onPlay && opts.onPlay(false); dirty(); },
    play(on) { st.play = on == null ? !st.play : !!on; st.last = 0; opts.onPlay && opts.onPlay(st.play); dirty(); return st.play; },
    spin(on) { st.spin = on == null ? !st.spin : !!on; st.last = 0; dirty(); return st.spin; },
    flash(i) { const L = st.labels[i]; if (!L) return; if (!st.showLab) { st.showLab = true; lay.style.display = ''; hud.querySelector('[data-h=lab]').setAttribute('aria-pressed', 'true'); } L.el.classList.remove('dl-pulse'); void L.el.offsetWidth; L.el.classList.add('dl-pulse'); dirty(); },
    view(v) { const V = { iso: st.home, front: [0, 0.02], side: [Math.PI / 2, 0.02], top: [0, 1.5], back: [Math.PI, 0.3] }[v]; if (!V) return; st.az = V[0]; st.el = V[1]; fit(true); },
    refit() { fit(); },
    get playing() { return st.play; },
    dispose() {
      st.alive = false; if (st.raf) cancelAnimationFrame(st.raf); st.raf = 0;
      if (ro) ro.disconnect(); else window.removeEventListener('resize', size); if (io) io.disconnect();
      document.removeEventListener('fullscreenchange', onFs); document.removeEventListener('webkitfullscreenchange', onFs); document.removeEventListener('visibilitychange', onVis);
      if (host.classList.contains('dl-max')) maxi(false);
      try { if (document.fullscreenElement === host) document.exitFullscreen(); } catch (_) { }
      freeRoot(); own.geos.forEach(g => g.dispose()); own.mats.forEach(m => m.dispose()); own.texs.forEach(t => t.dispose());
      try { envRT.dispose(); } catch (_) { } pm.dispose(); r.dispose(); try { r.forceContextLoss(); } catch (_) { }
      el.remove(); host.innerHTML = '';
    }
  };
}

/* the textures made by RM Revise's kit are shared between viewers; mark them so a viewer never frees them */
const _makeKit = makeKit;
const KIT_TEX = new WeakSet();
makeKit = function () { const K = _makeKit(); if (!K.__marked) { K.__marked = 1; Object.values(K.m).forEach(m => ['map', 'bumpMap', 'roughnessMap'].forEach(p => { if (m[p]) KIT_TEX.add(m[p]); })); } return K; };

/* ---------- RM Revise's joint models, now as real 3D meshes ---------- */
function facesGeo(faces, s) {
  const P = [], N = [], U = [];
  // the old drawings were painted back to front, so a face's corners run either way round and its stored normal is not always outward.
  // Each face takes its normal from its own corners and the joint materials are two-sided (jointDef), so no face is ever culled into a hole.
  faces.forEach(f => { const p = f.p.map(q => q.map(v => v * s)); let gx = 0, gy = 0, gz = 0;
    for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1]); }
    const gl = Math.hypot(gx, gy, gz) || 1, n = [gx / gl, gy / gl, gz / gl];
    for (let i = 1; i < p.length - 1; i++) [p[0], p[i], p[i + 1]].forEach(v => { P.push(v[0], v[1], v[2]); N.push(n[0], n[1], n[2]); U.push(0, 0); }); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  return g;
}
function jointDef(id) {
  return {
    act: 'Pull the joint apart', t0: 0.6, az: 0.62, el: 0.5,
    build(K) {
      const T = THREE, M = jointModel(id), sc = 0.1;
      const line = new T.LineBasicMaterial({ color: '#0b2545', transparent: true, opacity: .5 });
      const two = new Map(), both = mat => { if (!two.has(mat)) { const c = mat.clone(); c.side = T.DoubleSide; c.shadowSide = T.DoubleSide; two.set(mat, c); } return two.get(mat); };
      const mk = (faces, mat, edge) => { const g = facesGeo(faces, sc); const m = K.P(g, both(mat)); if (edge !== false) m.add(new T.LineSegments(new T.EdgesGeometry(g, 25), line)); return m; };
      const dowelMat = new T.MeshStandardMaterial({ color: '#efd9a8', roughness: .7 }), dark = new T.MeshStandardMaterial({ color: '#4a3423', roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 });
      const A = mk(M.A, K.m.lwood), B = mk(M.B, K.m.wood), parts = [[A, M.dA], [B, M.dB]];
      if (M.C.length) { const C = mk(M.C, dowelMat); parts.push([C, M.dC, true]); }
      M.extra.forEach(e => { const x = mk(e.faces, dark, false); x.castShadow = false; parts.push([x, e.grp === 'A' ? M.dA : e.grp === 'B' ? M.dB : M.dC, true]); });
      const root = K.g(...parts.map(p => p[0]));
      K.lab(A, 'Part A', [2, 2, 0]); K.lab(B, 'Part B', [8, 2, 0]);
      return { root, set: t => parts.forEach(([m, d, hideAt0]) => { m.position.set(d[0] * t * sc, d[1] * t * sc, d[2] * t * sc); if (hideAt0) m.visible = t > 0.03; }) };
    }
  };
}

/* ---------- the 3D workshop panel shared by Tools and Components ---------- */
function workshopHTML(p, title, sub) {
  return H.lab(title, sub, `
  <div class="dl-ws">
   <div class="dl-ws-main">
    <div class="dl-ws-pick"><label class="dl-vh" for="${p}Sel">Choose an item</label><select id="${p}Sel" class="dl-select"></select><button type="button" class="dl-btn dl-ghost dl-sm" data-ws="prev" aria-label="Previous item">Prev</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ws="next" aria-label="Next item">Next</button></div>
    <div class="dl-stage dl-stage3d" id="${p}Host"><div class="dl-stage-msg">The 3D workshop loads when you scroll here.</div></div>
    <div class="dl-playbar"><button type="button" class="dl-btn dl-sm" data-ws="play">Use it</button><input type="range" min="0" max="1000" value="0" data-ws="t" aria-label="Animation position"><span class="dl-mono" data-ws="pct">0%</span></div>
    <div class="dl-row dl-between">${H.seg('View', [['iso', '3D'], ['front', 'Front'], ['side', 'Side'], ['top', 'Top'], ['back', 'Back']], 'iso', 'data-ws="view"')}<button type="button" class="dl-btn dl-ghost dl-sm" data-ws="spin" aria-pressed="false">Spin</button></div>
    <p class="dl-small dl-muted">Drag to turn · pinch or scroll to zoom · arrow keys work too · tap a part name to find it</p>
   </div>
   <div class="dl-ws-info"><p class="dl-kicker" data-ws="cat"></p><h3 data-ws="name"></h3><p class="dl-act" data-ws="act"></p>
    ${H.seg('Information', [['ov', 'Overview'], ['how', 'How to use'], ['safe', 'Safety'], ['tip', 'Exam tip'], ['parts', 'Parts']], 'ov', 'data-ws="tabs"')}
    <div class="dl-ws-body" data-ws="info" aria-live="polite"></div></div>
  </div>`, 'dl-wscard');
}
function mountWorkshop(ctx, p, defs, list, current, infoFn, onShow) {
  const wrap = ctx.root.querySelector('#' + p + 'Host').closest('.dl-ws');
  const Q = s => wrap.querySelector(`[data-ws="${s}"]`);
  const host = wrap.querySelector('#' + p + 'Host'), sel = wrap.querySelector('#' + p + 'Sel'), tIn = Q('t'), pb = Q('play'), pct = Q('pct');
  let V = null, tab = 'ov', parts = [], curId = current;
  const flat = [];
  sel.innerHTML = list.map(o => o.grp ? `<optgroup label="${esc(o.grp)}">` + o.items.map(i => { flat.push(i.id); return `<option value="${i.id}">${esc(i.name)}</option>`; }).join('') + '</optgroup>' : (flat.push(o.id), `<option value="${o.id}">${esc(o.name)}</option>`)).join('');
  const body = () => {
    const I = infoFn(curId), box = Q('info');
    if (tab === 'ov') box.innerHTML = I.html;
    if (tab === 'how') box.innerHTML = I.how && I.how.length ? H.ol(I.how) : '<p class="dl-muted">No steps for this item.</p>';
    if (tab === 'safe') box.innerHTML = I.safety ? H.warn(I.safety, 'Safety') : '<p class="dl-muted">General workshop rules apply.</p>';
    if (tab === 'tip') box.innerHTML = I.tip ? H.tip(I.tip, 'Exam tip') : '<p class="dl-muted">No tip for this item.</p>';
    if (tab === 'parts') box.innerHTML = parts.length ? `<p class="dl-muted dl-small">Tap a part to find it on the model.</p><div class="dl-parts">${parts.map((x, i) => `<button type="button" data-p="${i}"><b>${i + 1}</b>${x}</button>`).join('')}</div>` : '<p class="dl-muted">Parts are labelled on the model once it loads.</p>';
  };
  const show = id => {
    const d = defs[id]; if (!d) return; curId = id; sel.value = id; const I = infoFn(id);
    Q('name').textContent = I.name; Q('cat').textContent = I.cat || ''; Q('act').innerHTML = `<span class="dl-play-ico" aria-hidden="true"></span> ${esc(d.act || '')}`;
    if (V) { V.load(d, I.name); pb.textContent = 'Use it'; }
    body(); onShow && onShow(id);
  };
  const start = () => {
    loadThree().then(() => {
      if (!ctx.alive) return;
      V = View3D(host, { label: 'Workshop 3D model', onT: t => { tIn.value = Math.round(t * 1000); pct.textContent = Math.round(t * 100) + '%'; }, onLabels: l => { parts = l; if (tab === 'parts') body(); }, onPlay: on => { pb.textContent = on ? 'Pause' : 'Use it'; } });
      if (!V) return; ctx.on(() => V.dispose()); show(curId);
    }).catch(() => { host.innerHTML = '<div class="dl-callout dl-warn"><p>The 3D workshop could not load. Reload the page to try again. The notes on the right still work.</p></div>'; });
  };
  ctx.whenNear(host, start, '250px');
  sel.onchange = () => show(sel.value);
  wrap.querySelector('[data-ws="prev"]').onclick = () => { const i = flat.indexOf(curId); show(flat[(i - 1 + flat.length) % flat.length]); };
  wrap.querySelector('[data-ws="next"]').onclick = () => { const i = flat.indexOf(curId); show(flat[(i + 1) % flat.length]); };
  tIn.oninput = () => { pct.textContent = Math.round(tIn.value / 10) + '%'; if (V) V.setT(tIn.value / 1000); };
  pb.onclick = () => { if (V) V.play(); };
  wireChoice(Q('view'), v => { if (V) V.view(v); });
  Q('spin').onclick = e => { if (!V) return; const on = V.spin(); e.currentTarget.setAttribute('aria-pressed', String(on)); e.currentTarget.textContent = on ? 'Stop' : 'Spin'; };
  wireChoice(Q('tabs'), v => { tab = v; body(); });
  Q('info').onclick = e => { const b = e.target.closest('[data-p]'); if (b && V) V.flash(+b.dataset.p); };
  show(curId);
  return { show, get id() { return curId; } };
}
