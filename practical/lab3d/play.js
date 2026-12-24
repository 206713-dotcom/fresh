/* Fresh Practical: what you can do in a lab.
   You carry a tray of up to 8 things and use the one you have chosen on whatever you point at.
   options(held, target) is the whole rule book: everything that can be done with anything is listed there.
   The chemistry itself is worked out in chem.js; here it is only shown and written down. */
(function () {
  'use strict';
  const W = window.WORLD, K = window.KIT, C = window.CHEM, T = window.THREE, D = document, $ = s => D.querySelector(s);
  if (!W || W.noGL) return;
  let X = {};      // what a lab adds of its own (window.LAB_EXTRA)
  const L = window.LAB = {}, { V, me, scene, camera, clamp } = W, esc = K.esc, fm = K.fm;
  const canvas = $('#scene'), stage = $('#stage');
  const REACH = 15.5, SLOTS = 8;
  const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------------- time ---------------- */
  const tweens = new Set(), ease = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  W.ticks.push(dt => { for (const t of [...tweens]) { t.t += dt * 1000; const k = Math.min(1, t.t / t.ms); t.f(t.e(k), k); if (k >= 1) { tweens.delete(t); t.r(); } } return tweens.size > 0; });
  const tween = L.tween = (ms, f, e) => new Promise(r => { tweens.add({ t: 0, ms, f, e: e || ease, r }); W.kick(); });
  const wait = ms => tween(ms, () => {});

  /* ---------------- sound ---------------- */
  let ac = null; L.sound = true;
  try { L.sound = localStorage.getItem('fresh:lab3d:sound') !== '0'; } catch (e) { /* private window */ }
  function snd(kind) {
    if (!L.sound || W.TEST) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime, out = ac.createGain(); out.connect(ac.destination);
      const noise = (d, f, q, g, type) => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), fl = ac.createBiquadFilter(); s.buffer = b; fl.type = type || 'bandpass'; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(out); out.gain.setValueAtTime(g, t); out.gain.exponentialRampToValueAtTime(0.0001, t + d); s.start(); };
      const tone = (f, d, g, type, f2) => { const o = ac.createOscillator(), e = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); e.gain.setValueAtTime(g, t); e.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(e); e.connect(out); o.start(); o.stop(t + d); };
      if (kind === 'clink') { tone(2300, 0.16, 0.05); tone(3400, 0.1, 0.03); }
      else if (kind === 'take') tone(520, 0.09, 0.05, 'sine', 760);
      else if (kind === 'pour') noise(0.9, 900, 1.2, 0.09);
      else if (kind === 'light') noise(0.5, 420, 0.8, 0.2);
      else if (kind === 'pop') { noise(0.16, 1500, 0.7, 0.55); tone(1900, 0.22, 0.16, 'triangle', 700); }
      else if (kind === 'done') { tone(660, 0.16, 0.05); setTimeout(() => snd('take'), 90); }
      else if (kind === 'fizz') noise(1.2, 5200, 0.6, 0.03, 'highpass');
    } catch (e) { /* no sound */ }
  }
  L.snd = snd;

  /* ---------------- things ---------------- */
  const items = L.items = [];                     // everything taken from a shelf
  const tray = L.tray = new Array(SLOTS).fill(null); let sel = 0, busy = false, uid = 0;
  const count = {};
  const held = L.held = () => tray[sel];
  const q0 = new T.Quaternion(), qa = new T.Quaternion(), qb = new T.Quaternion(), Y = V(0, 1, 0);
  function create(d) {
    const it = { uid: ++uid, d, id: d.id, kind: d.kind, g: K.make(d), r: d.r, h: d.h, dz: d.d || (d.type === 'chem' ? d.r : Math.min(d.r, 1.45)), n: d.type === 'chem' ? d.n : d.n.replace(/ \(.*/, ''), parent: null, placed: false };
    if (d.kind === 'ves') {
      count[d.id] = (count[d.id] || 0) + 1; it.n = `${it.n} ${count[d.id]}`; it.ves = K.VES[d.id]; it.v = C.empty(); it.disp = 0; it.sus = 0; it.dep = {}; it.recent = {}; it.gas0 = {}; it.top = 0; it.awake = 0;
    }
    if (d.kind === 'rack') it.slots = new Array(6).fill(null);
    if (d.kind === 'loop') { it.ions = []; it.trace = ['Na^+']; it.acid = false; it.used = false; }
    if (d.kind === 'burette') { it.v = C.empty(); it.reading = null; it.liq = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 1, 14), new T.MeshStandardMaterial({ transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false })); it.liq.renderOrder = 4; it.g.add(it.liq); it.liq.visible = false; }
    if (d.kind === 'pipette') { it.v = C.empty(); }
    if (d.kind === 'funnel') { it.v = C.empty(); it.res = new T.Mesh(new T.SphereGeometry(0.5, 18, 8, 0, 7, 0, 1.5), new T.MeshStandardMaterial({ roughness: 0.9 })); it.res.scale.set(1, 0.28, 1); it.res.position.y = 1.5; it.res.visible = false; it.g.add(it.res); }
    if (d.kind === 'balance') { it.cv = D.createElement('canvas'); it.cv.width = 256; it.cv.height = 88; it.tx = new T.CanvasTexture(it.cv); const m = new T.Mesh(new T.PlaneGeometry(1.6, 0.54), W.basic({ map: it.tx })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.71, 1.25); it.g.add(m); showMass(it); }
    if (d.kind === 'bunsen') { it.mode = 'off'; it.flame = makeFlame(); it.g.add(it.flame.g); }
    if (d.kind === 'splint') { it.state = 'new'; it.fl = makeFlame(true); it.fl.g.position.set(1.32, 0.05, 0); it.g.add(it.fl.g); it.tipM = new T.Mesh(new T.BoxGeometry(0.22, 0.06, 0.13), new T.MeshStandardMaterial({ color: W.lin(0x231b15), roughness: 1 })); it.tipM.position.set(1.26, 0.05, 0); it.tipM.visible = false; it.g.add(it.tipM); }
    if (d.kind === 'bath') it.slots = new Array(6).fill(null);
    if (X.create) X.create(it);
    it.g.traverse(o => { o.userData.it = it; });
    items.push(it); return it;
  }
  const chemD = id => K.by[id];
  const takenChem = id => items.find(i => i.id === id && i.d.type === 'chem');
  function drop(it) {        // take it out of the room for good (glassware goes back to the shelf clean, a bottle to its place)
    kids(it).forEach(drop); const i = items.indexOf(it); if (i >= 0) items.splice(i, 1); const t = tray.indexOf(it); if (t >= 0) tray[t] = null;
    unlink(it); if (it.flame) setFlame(it.flame, 'off'); if (it.fl) setFlame(it.fl, 'off'); W.renderer.shadowMap.needsUpdate = true; if (it.g.parent) it.g.parent.remove(it.g); if (it.hose) { scene.remove(it.hose); it.hose = null; } if (it.shadow) scene.remove(it.shadow);
    if (it.d.type === 'chem') K.stock(it.id, true); if (X.drop) X.drop(it);
  }
  const kids = it => items.filter(o => o.parent === it);
  const wpos = (it, y) => it.g.getWorldPosition(new T.Vector3()).add(V(0, y || 0, 0));
  const yb = it => (it.ves && it.ves.y0 || 0);
  const mouth = it => wpos(it, it.funnel ? it.h + 1.7 : it.kind === 'ves' ? it.ves.H + yb(it) : it.kind === 'burette' ? 8.8 : it.h);
  const swapped = it => Math.abs(Math.sin(it.g.rotation.y)) > 0.7;
  // a tripod with a burner under it is only its gauze to the pointer, so the burner can still be reached
  function box(it) { const p = wpos(it), low = it.kind === 'tripod' && under(it) ? 3.9 : -0.05, s = swapped(it.parent && it.parent.kind === 'rack' ? it.parent : it), a = s ? it.dz : it.r, b = s ? it.r : it.dz; return [p.x - a, p.y + low, p.z - b, p.x + a, p.y + it.h + (it.funnel ? 1.6 : 0), p.z + b]; }

  /* ---------------- flames ---------------- */
  const flamePts = [[0.02, 0], [0.15, 0.02], [0.22, 0.25], [0.24, 0.6], [0.2, 1.05], [0.12, 1.6], [0.04, 2.1], [0.001, 2.35]];
  const flameG = new T.LatheGeometry(flamePts.map(p => new T.Vector2(p[0], p[1])), 20);
  const flameM = () => new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide,
    uniforms: { t: { value: 0 }, a: { value: W.lin(0x4a7dff) }, b: { value: W.lin(0x9a8cff) }, op: { value: 0.6 }, w: { value: 0.05 } },
    vertexShader: 'uniform float t,w; varying float h; varying vec3 n; varying vec3 e; void main(){ h=position.y/2.35; vec3 p=position; p.x+=sin(t*11.0+p.y*3.4)*w*h; p.z+=cos(t*9.0+p.y*2.7)*w*h; p.y*=1.0+0.05*sin(t*14.0)*h; vec4 m=modelViewMatrix*vec4(p,1.0); e=-m.xyz; n=normalMatrix*normal; gl_Position=projectionMatrix*m; }',
    fragmentShader: 'uniform vec3 a,b; uniform float op; varying float h; varying vec3 n; varying vec3 e; void main(){ float f=abs(dot(normalize(n),normalize(e))); float k=op*smoothstep(0.0,0.75,f)*(1.0-smoothstep(0.55,1.0,h)); gl_FragColor=linearToOutputTexel(vec4(mix(a,b,h),k)); }',
  });
  const flames = new Set();
  const glowT = W.tex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(0.35, 'rgba(255,255,255,.28)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  function makeFlame(small) {
    const g = new T.Group(), o = new T.Mesh(flameG, flameM()), i = new T.Mesh(flameG, flameM()), s = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    o.renderOrder = 9; i.renderOrder = 10; s.renderOrder = 8; g.add(o, i, s); g.visible = false; if (small) g.scale.setScalar(0.36); else g.position.y = 3.08;
    return { g, o, i, s, tint: 0, col: W.lin(0xffffff) };
  }
  function setFlame(f, mode) {
    f.mode = mode; f.g.visible = mode !== 'off'; if (mode === 'off') { flames.delete(f); if (!flames.size) W.fire.intensity = 0; return; }
    flames.add(f); const u = f.o.material.uniforms, v = f.i.material.uniforms, y = mode === 'yellow';
    u.a.value = W.lin(y ? 0xffa21a : 0x3d6dff); u.b.value = W.lin(y ? 0xff7a10 : 0x8f7dff); u.op.value = y ? 0.94 : 0.62; u.w.value = v.w.value = y ? 0.16 : 0.03;
    v.a.value = W.lin(y ? 0xffe27a : 0x8fd8ff); v.b.value = W.lin(y ? 0xffc22e : 0xd8f3ff); v.op.value = 0.92;
    f.o.scale.set(y ? 1.35 : 1.15, y ? 1.25 : 1, y ? 1.35 : 1.15); f.i.scale.set(y ? 0.8 : 0.62, y ? 0.8 : 0.42, y ? 0.8 : 0.62);
    f.s.material.color.copy(W.lin(y ? 0xffa030 : 0x5a86ff)); f.s.material.opacity = y ? 0.75 : 0.4; f.s.scale.set(4.2, 5, 1); f.s.position.y = 1.1; f.base = [u.a.value.clone(), u.b.value.clone(), u.op.value, f.s.material.color.clone(), f.s.material.opacity];
  }
  W.ticks.push((dt, now) => {
    flames.forEach(f => {
      const t = now / 1000; f.o.material.uniforms.t.value = t; f.i.material.uniforms.t.value = t + 3;
      const u = f.o.material.uniforms, k = Math.min(1, f.tint * 1.2); u.a.value.copy(f.base[0]).lerp(f.col, k); u.b.value.copy(f.base[1]).lerp(f.col, k); u.op.value = f.base[2] + (0.96 - f.base[2]) * k; f.s.material.color.copy(f.base[3]).lerp(f.col, k); f.s.material.opacity = f.base[4] + 0.45 * k;
      f.o.scale.y = (f.mode === 'yellow' ? 1.25 : 1) + 0.35 * k;
    });
    // the biggest flame lights up what is around it
    let b = null; flames.forEach(f => { if (f.g.parent && (!b || f.g.scale.x > b.g.scale.x || f.tint > b.tint)) b = f; }); if (b) { b.g.getWorldPosition(W.fire.position); W.fire.position.y += 1.6; W.fire.color.copy(b.f0 || (b.f0 = b.s.material.color)); W.fire.intensity = (b.g.scale.x < 0.5 ? 0.35 : b.mode === 'yellow' ? 1.5 : 0.5 + b.tint * 2.6) * (W.isDark() ? 3.2 : 1) * (0.94 + 0.06 * Math.sin(now / 47)); } else W.fire.intensity = 0;
    return flames.size > 0;
  });

  /* ---------------- bubbles, steam, drops ---------------- */
  function pool(n, size, op, order) {
    const g = new T.BufferGeometry(), a = new Float32Array(n * 3).fill(-99); g.setAttribute('position', new T.BufferAttribute(a, 3));
    const m = new T.Points(g, new T.PointsMaterial({ size, map: glowT, transparent: true, opacity: op, depthWrite: false, color: 0xffffff })); m.frustumCulled = false; m.renderOrder = order; scene.add(m); const live = [];
    W.ticks.push(dt => { for (let i = live.length - 1; i >= 0; i--) { const p = live[i]; p.y += p.vy * dt; p.x += (p.vx || 0) * dt; p.life -= dt; if (p.y > p.top || p.life < 0) live.splice(i, 1); } for (let i = 0; i < n; i++) { const p = live[i]; a[i * 3] = p ? p.x : 0; a[i * 3 + 1] = p ? p.y : -99; a[i * 3 + 2] = p ? p.z : 0; } if (live.length || g.dirty) { g.attributes.position.needsUpdate = true; g.dirty = live.length > 0; } return live.length > 0; });
    return p => { if (live.length < n) live.push(p); };
  }
  const bubble = pool(260, 0.13, 0.95, 7), puff = pool(60, 1.5, 0.26, 11);
  function fizz(it, n) { const p = wpos(it, yb(it)), R = it.ves.at(Math.min(it.ves.H, 0.35)) * 0.8; for (let i = 0; i < n; i++) { const a = Math.random() * 7, r = R * Math.sqrt(Math.random()); bubble({ x: p.x + Math.cos(a) * r, y: p.y + 0.08, z: p.z + Math.sin(a) * r, vy: 0.9 + Math.random() * 1.1, top: p.y + it.top - yb(it) + 0.05, life: 5 }); } }

  /* ---------------- your hand ---------------- */
  const hand = new T.Group(); camera.add(hand);
  function pose(it) {
    const g = it.g, tn = Math.tan(camera.fov * me.zoom * Math.PI / 360) * 3.6, x = Math.min(1.75, tn * camera.aspect * 0.6), lie = it.d.lie, s = lie ? 0.62 : Math.min(0.55, 1.4 / Math.max(it.h, it.r * 1.7));
    g.scale.setScalar(s); g.quaternion.identity();
    if (lie) { g.rotation.set(0, 1.95, 0.32); g.position.set(x * 0.92, -1.12, -3.3); } else { g.rotation.set(0.12, it.kind === 'rack' ? 0.5 : -0.12, 0); g.position.set(x, -0.62 - it.h * s * 0.55, -3.6); }
  }
  function showHand() {
    hand.children.slice().forEach(o => hand.remove(o)); const h = held(); if (h && !h.out) { hand.add(h.g); h.g.visible = true; pose(h); }
    drawTray(); hint(); W.kick();
  }
  function toWorld(g) { const p = new T.Vector3(), q = new T.Quaternion(), s = new T.Vector3(); g.updateWorldMatrix(true, false); g.matrixWorld.decompose(p, q, s); scene.add(g); g.position.copy(p); g.quaternion.copy(q); g.scale.copy(s); }
  async function fly(g, p, q, ms, s) { const p0 = g.position.clone(), qs = g.quaternion.clone(), s0 = g.scale.x; await tween(ms, k => { g.position.lerpVectors(p0, p, k); g.quaternion.copy(qs).slerp(q, k); g.scale.setScalar(s0 + ((s || 1) - s0) * k); }); }
  const fwd = () => V(-Math.sin(me.yaw), 0, -Math.cos(me.yaw)), rgt = () => V(Math.cos(me.yaw), 0, -Math.sin(me.yaw));

  // tip a bottle or vessel over a mouth. go() runs when the flow starts
  const streamM = new T.MeshStandardMaterial({ transparent: true, roughness: 0.1, depthWrite: false }), stream = new T.Mesh(new T.CylinderGeometry(0.055, 0.04, 1, 8), streamM); stream.visible = false; stream.renderOrder = 5; scene.add(stream);
  const dropG = new T.SphereGeometry(0.075, 8, 6);
  async function pour(h, to, endY, col, how, go) {
    const g = h.g, hh = h.h; toWorld(g); const ang = how === 'drops' ? 1.75 : 1.95, f = fwd(), r = rgt();
    const lip = to.clone().add(V(0, 0.42, 0)), q = new T.Quaternion().setFromAxisAngle(f, -ang * -1).multiply(new T.Quaternion().setFromAxisAngle(Y, me.yaw));
    const up = V(0, hh, 0).applyQuaternion(new T.Quaternion().setFromAxisAngle(f, ang)); const base = lip.clone().sub(up);
    const upright = new T.Quaternion().setFromAxisAngle(Y, me.yaw); await fly(g, lip.clone().add(r.clone().multiplyScalar(1.6)).add(V(0, -hh * 0.3, 0)), upright, 330); open(h); await fly(g, base, q, 330);
    streamM.color.copy(W.lin(col.col)); streamM.opacity = col.a; const c = lip.clone(); c.y -= 0.06; go(); snd('pour');
    if (how === 'stream') { stream.visible = true; const y0 = lip.y, y1 = Math.min(endY(), y0 - 0.3); await tween(850, (e, k) => { const a = y0 - Math.max(0, k - 0.8) * 5 * (y0 - y1), b = y0 - Math.min(1, k * 5) * (y0 - y1); stream.scale.y = Math.max(0.02, a - b); stream.position.set(c.x, (a + b) / 2, c.z); }, k => k); stream.visible = false; }
    else {
      const m = new T.MeshStandardMaterial({ color: W.lin(col.col), transparent: how === 'drops', opacity: how === 'drops' ? 0.85 : 1, roughness: how === 'drops' ? 0.1 : 0.9 }), n = how === 'drops' ? 4 : 16, ds = []; for (let i = 0; i < n; i++) { const d = new T.Mesh(dropG, m); if (how !== 'drops') d.scale.setScalar(0.45 + Math.random() * 0.5); d.visible = false; scene.add(d); ds.push(d); }
      const y0 = lip.y, y1 = endY(); await tween(how === 'drops' ? 1100 : 700, (e, k) => ds.forEach((d, i) => { const u = k * (n * 0.3 + 1) / (n * 0.3) * 1.25 - i / n; d.visible = u > 0 && u < 0.35; const z = u / 0.35; d.position.set(c.x + (how === 'drops' ? 0 : Math.sin(i * 9) * 0.09), y0 - z * z * (y0 - y1), c.z + (how === 'drops' ? 0 : Math.cos(i * 7) * 0.09)); }), k => k);
      ds.forEach(d => scene.remove(d)); m.dispose();
    }
    await fly(g, lip.clone().add(r.clone().multiplyScalar(1.8)).add(V(0, -hh * 0.2, 0)), upright, 260);
  }
  // bring the tip of a tool (or a strip of paper) to a point
  async function toolTo(h, p, ms, dir) {
    if (h.g.parent !== scene) toWorld(h.g); const d = dir || rgt().multiplyScalar(-0.8).add(V(0, -0.55, 0)).add(fwd().multiplyScalar(0.15)).normalize();
    const q = new T.Quaternion().setFromUnitVectors(V(1, 0, 0), d), t = h.d.tip || [0, 0, 0]; await fly(h.g, p.clone().sub(V(t[0], t[1], t[2]).applyQuaternion(q)), q, ms || 420);
  }
  const strip = new T.Mesh(new T.BoxGeometry(0.34, 1.1, 0.02), new T.MeshStandardMaterial({ roughness: 0.95 })); strip.visible = false; scene.add(strip);
  const PAPER = { redlit: [0xe8868a, 'red'], bluelit: [0x7a9ede, 'blue'], uipaper: [0xe8d37a, 'yellow'], copaper: [0x4f7ae0, 'blue'] };
  async function paperTo(id, p, end) {
    strip.material.color.copy(W.lin(PAPER[id][0])); strip.visible = true; strip.quaternion.setFromAxisAngle(Y, me.yaw); const a = p.clone().add(rgt().multiplyScalar(2)).add(V(0, 1.2, 0)); strip.position.copy(a);
    await tween(420, k => strip.position.lerpVectors(a, p, k)); await wait(250); if (end != null) { const c0 = strip.material.color.clone(), c1 = W.lin(end); await tween(800, k => strip.material.color.copy(c0).lerp(c1, k)); } await wait(900); strip.visible = false;
  }

  // the lid comes off a bottle or jar while you pour from it or dip into it, and goes back on afterwards
  const lids = []; const open = it => { const c = it && it.g.userData.cap; if (c && c.visible) { c.visible = false; lids.push(c); } };
  let target = null;
  // every action: one at a time, and what you hold comes back to your hand afterwards
  async function act(fn) {
    if (busy) return; busy = true; W.stop(); const h = held(); closeMenu(); if (h && target && target !== h) open(target);
    try { await fn(); } catch (e) { console.error(e); }
    busy = false; if (h && !(inFlame && inFlame.it === h)) h.out = false; stream.visible = false; lids.splice(0).forEach(c => { c.visible = true; }); showHand(); L.changed(); if (tidyNext) tidy();
  }

  /* ---------------- putting things down ---------------- */
  const shadowG = new T.PlaneGeometry(1, 1);
  function settle(it, parent, x, y, z, ry) {
    const i = tray.indexOf(it); if (i >= 0) tray[i] = null;
    it.parent = parent || null; it.placed = true; (parent ? parent.g : scene).add(it.g); it.g.position.set(x, y, z); it.g.rotation.set(0, ry || 0, 0); it.g.scale.setScalar(1); it.g.visible = true;
    if (!parent) { if (!it.shadow) { it.shadow = new T.Mesh(shadowG, W.aoMat); it.shadow.rotation.x = -Math.PI / 2; it.shadow.renderOrder = 1; } const s = swapped(it); it.shadow.scale.set((s ? it.dz : it.r) * 2.9, (it.d.lie ? 0.2 : s ? it.r : it.dz) * 2.9, 1); it.shadow.position.set(x, y + 0.015, z); scene.add(it.shadow); }
    if (it.d.kind !== 'sol') it.g.traverse(o => { if (o.isMesh && !o.material.transparent) o.castShadow = true; });      // light goes through a bottle: it has only its soft shadow
    W.renderer.shadowMap.needsUpdate = true;
    hoses(); L.changed();
  }
  function lift(it) {
    it.g.traverse(o => { o.castShadow = false; }); W.renderer.shadowMap.needsUpdate = true;
    const p = it.parent; if (p) { if (p.slots) p.slots[p.slots.indexOf(it)] = null; if (p.on === it) p.on = null; if (p.funnel === it) p.funnel = null; if (p.kind === 'balance') showMass(p); }
    it.parent = null; it.placed = false; if (it.shadow) scene.remove(it.shadow); if (it.g.parent) it.g.parent.remove(it.g); if (it.kind === 'bunsen') { it.mode = 'off'; setFlame(it.flame, 'off'); } unlink(it); kids(it).forEach(unlink); hoses();
  }
  function put(it, p, s) {
    // a rack or water bath lies along the bench, so that you see all its tubes from the side
    const along = s.bench != null && (it.kind === 'rack' || it.kind === 'bath'), ry = along ? (me.x > p.x ? 1 : -1) * Math.PI / 2 : Math.round(me.yaw / (Math.PI / 2)) * Math.PI / 2, sw = Math.abs(Math.sin(ry)) > 0.7, a = sw ? it.dz : it.r, b = sw ? it.r : it.dz, taken = items.filter(o => o.placed && !o.parent && o !== it && Math.abs(wpos(o).y - s.y) < 0.6).map(box);
    W.BENCH.forEach(q => { [-9, 3, 13].forEach(z => taken.push([q.x - 1, 0, z - 0.7, q.x + 1, 0, z + 0.7])); }); W.sinks.forEach(k => taken.push([k.x - k.w / 2, 0, k.z - k.d / 2, k.x + k.w / 2, 0, k.z + k.d / 2]));
    const ok = (x, z) => x - a >= s.x0 - 0.05 && x + a <= s.x1 + 0.05 && z - b >= s.z0 - 0.05 && z + b <= s.z1 + 0.05 && !taken.some(t => x + a > t[0] && x - a < t[3] && z + b > t[2] && z - b < t[5]);
    const px = clamp(p.x, s.x0 + a, Math.max(s.x0 + a, s.x1 - a)), pz = clamp(p.z, s.z0 + b, Math.max(s.z0 + b, s.z1 - b));
    for (let r = 0; r < 9; r += 0.4) for (let i = 0; i < (r ? 16 : 1); i++) { const x = px + Math.cos(i * Math.PI / 8) * r, z = pz + Math.sin(i * Math.PI / 8) * r; if (ok(x, z)) { settle(it, null, x, s.y, z, ry); snd('clink'); return true; } }
    toast('There is no room there. Try another spot.'); return false;
  }
  function place(it, p, s) {
    if (it.id === 'tube' || it.id === 'btube') {
      const r = items.filter(o => o.kind === 'rack' && o.placed && o.slots.includes(null)).sort((a, b) => wpos(a).distanceTo(p) - wpos(b).distanceTo(p))[0];
      if (r && wpos(r).distanceTo(p) < 9) return inRack(it, r); toast('A test tube rolls away. Put a test tube rack on the bench first, then stand the tube in it.'); return;
    }
    if (it.kind === 'splint' && it.state === 'lit') { it.state = 'burnt'; splintLook(it); }
    if (put(it, p, s)) {
      if (it.d.fume && !s.fume) say(`${it.d.fume}. Open it only for a moment, or use it in the fume cupboard.`, 'warn');
      if (it.kind === 'bunsen') say(it.hose ? 'The burner is joined to the gas tap. Tap it to light it.' : 'There is no gas tap near here. Put the burner on one of the three student benches.', it.hose ? '' : 'warn');
      showHand();
    }
  }
  function inRack(it, r, k) { const i = k != null ? k : r.slots.indexOf(null); if (i < 0) return toast('This rack is full.'); settle(it, r, -2.5 + i, 0.27, 0, 0); r.slots[i] = it; snd('clink'); showHand(); L.changed(); }

  // rubber tubing from each burner to the nearest gas tap
  const hoseM = new T.MeshStandardMaterial({ color: W.lin(0xc8642a), roughness: 0.6 });
  function hoses() {
    items.filter(i => i.kind === 'bunsen').forEach(b => {
      if (b.hose) { scene.remove(b.hose); b.hose.geometry.dispose(); b.hose = null; } if (!b.placed) return;
      const a = V(-0.95, 0.62, 0).applyMatrix4((b.g.updateWorldMatrix(true, false), b.g.matrixWorld)), t = W.gasTaps.slice().sort((p, q) => p.distanceTo(a) - q.distanceTo(a))[0]; if (!t || t.distanceTo(a) > 15) return;
      const e = t.clone(); e.x += a.x > t.x ? 0.95 : -0.95; const out = a.clone().sub(wpos(b, 0.62)).multiplyScalar(0.9), y = wpos(b).y + 0.12, m = a.clone().lerp(e, 0.5); m.y = y;
      b.hose = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([a, a.clone().add(out).setY(y + 0.2), m, e.clone().add(V(a.x > t.x ? 0.8 : -0.8, -0.8, 0)), e]), 34, 0.1, 7), hoseM); scene.add(b.hose);
    });
  }

  /* ---------------- delivery tubes ---------------- */
  // a delivery tube sits in one vessel (from) and dips into another (to)
  function unlink(it) { items.filter(o => o.kind === 'delivery' && o.link && (o === it || o.link.from === it || o.link.to === it)).forEach(o => { o.link = null; if (o.pipe) { scene.remove(o.pipe); o.pipe.traverse(m => m.geometry && m.geometry.dispose()); o.pipe = null; } if (linking === o) linking = null; o.g.visible = true; if (o !== it && !tray.includes(o)) { const i = tray.indexOf(null); o.placed = false; if (i >= 0) tray[i] = o; else drop(o); } }); }
  let linking = null;
  function link(o, from, to) {
    if (o.pipe) scene.remove(o.pipe); o.link = { from, to }; const i = tray.indexOf(o); if (i >= 0) tray[i] = null; o.placed = true; o.g.visible = false; if (o.g.parent) o.g.parent.remove(o.g);
    const a = mouth(from), g = new T.Group(), P = W.Parts(), e = to ? wpos(to, Math.max(0.35, to.top * 0.35)) : a.clone().add(rgt().multiplyScalar(1.7)).add(V(0, -1, 0)), top = Math.max(a.y, to ? mouth(to).y : 0) + 0.75, E = to ? V(e.x, mouth(to).y + 0.2, e.z) : e;
    P.cyl(from.ves.mouth + 0.08, from.ves.mouth - 0.04, 0.5, a.x, a.y - 0.02, a.z, 0x5a3626, 'satin');
    const pts = [V(a.x, a.y - 0.4, a.z), V(a.x, top - 0.25, a.z), V(a.x, top, a.z).lerp(V(E.x, top, E.z), 0.12), V(a.x, top, a.z).lerp(V(E.x, top, E.z), 0.88), V(E.x, top - 0.25, E.z)]; if (to) pts.push(E); pts.push(e);
    P.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts, false, 'catmullrom', 0.12), 60, 0.07, 8), W.mat4(), 0xf4fbfa, 'glass'); P.mesh(g, false); scene.add(g); o.pipe = g; W.kick();
  }

  /* ---------------- what happens in a vessel ---------------- */
  // start (or go on with) watching a vessel after something was done to it
  function change(it, actn, o, fn) {
    if (it.ep) report(it, true); let a = C.snap(it.v); it.sus = 1; const recs = fn() || []; if (o && o.solid) { const w = a.w; a = C.snap(it.v); if (w) a.w = w; } it.awake = 3.2; if (L.closeUp) L.closeUp(it); it.ep = { a, recs: recs.slice(), t: 0, next: 1.1, act: actn, said: new Set(), whys: new Set(), o: o || {} }; L.changed(); W.kick(3000);
  }
  function report(it, end) {
    const e = it.ep; if (!e) return; if (heatOf(it)) e.hot = true;
    // a rise in temperature is only worth a line if the reaction caused it: not a burner, a water bath, or hot liquid poured into an empty vessel
    const heated = /^(Heat|Warm)/.test(e.act), other = e.hot && !heated || bathOf(it) != null && !/water bath/.test(e.act) || e.a.vol < 0.05 && !Object.keys(e.a.s || {}).some(k => e.a.s[k] > 0);
    const d = C.describe(e.a, C.snap(it.v), e.recs, other ? Object.assign({}, e.o, { temp: false }) : e.o), ph = d.see.split('; ').map(p => (heated ? p.replace('the mixture gets hot', 'the liquid gets hot') : p)).filter(p => !e.said.has(p) && p !== 'no visible change' && !(heated && p === 'the mixture gets warm'));
    if (e.extra) { e.extra.forEach(x => { if (!e.said.has(x)) ph.push(x); }); }
    const grew = d.see; C.solidsIn(it.v).forEach(k => { if (C.SO[k].metal && / forms on /.test(grew) && !(e.a.s[k] > 0)) it.dep[k] = true; });
    if (ph.length) { ph.forEach(p => e.said.add(p)); const why = it.x ? [] : d.why.filter(w => !e.whys.has(w.eq)); why.forEach(w => e.whys.add(w.eq)); e.noted = note(e.act, ph.join('; '), why, e.noted); if (/efferv/.test(ph.join())) snd('fizz'); }
    else if (end && !e.noted) note(e.act, (typeof e.o.quiet === 'function' ? e.o.quiet() : e.o.quiet) || (heated && it.v.vol > 0.05 ? 'the liquid gets warm' : 'no visible change'), it.x ? [] : d.why);
    if (end) { it.ep = null; L.changed(); }
  }
  let acc = 0, was = 0;
  W.ticks.push((dt, now) => {
    // reactions keep real time, even when the pictures come slowly on an old computer
    let on = false; const gap = (now - was) / 1000; was = now; acc += gap > 1.5 ? dt : Math.max(dt, gap); const go = acc >= 0.1, st = Math.min(acc, 1); if (go) acc = 0;
    for (const it of items) {
      if (!it.ves) continue; const v = it.v, hot = heatOf(it);
      let bt = bathOf(it); if (bt != null && C.boils) bt = Math.min(bt, C.boils(v)); const calm = bt != null ? Math.abs(v.T - bt) < 0.4 : v.T === C.ROOM_T;
      if (go && (it.awake > 0 || hot || !calm)) {
        const recs = [], ev = [];
        if (hot) { const h = C.heat(v, st * (it.id === 'basin' && v.vol > 3 ? 2.4 : 1.6), hot > 1); recs.push(...h.recs); ev.push(...h.ev); it.awake = 2; } else if (bt != null) { v.T += (bt - v.T) * (1 - Math.exp(-st / 3.2)); if (v.vol > 0.05 && Math.abs(v.T - bt) > 1.5) it.awake = Math.max(it.awake, 1.5); } else ev.push(...C.cool(v, st * 1.5));
        recs.push(...C.step(v, st)); if (recs.some(r => r.ext > 2e-5 && r.key !== 'rust')) it.awake = Math.max(it.awake, 1.6); else if (!hot) it.awake -= st;
        if (it.ep) { it.ep.t += st; if (it.ep.recs.length < 400) it.ep.recs.push(...recs); }
        if (ev.length) events(it, ev);
        // gas coming off
        let rate = 0; for (const g in v.gas) { const n = v.gas[g] - (it.gas0[g] || 0); if (n > 0) { it.recent[g] = (it.recent[g] || 0) + n; if (g !== 'H2O') rate += n / st; } it.gas0[g] = v.gas[g]; } for (const g in it.recent) { it.recent[g] *= Math.exp(-st / 16); if (it.recent[g] < 2e-4) delete it.recent[g]; }
        it.rate = (it.rate || 0) * 0.6 + rate * 0.4; if (v.vol > 0.05 && it.rate > 0.0015) { fizz(it, Math.min(9, Math.ceil(it.rate * 14))); }
        if (v.vol > 0.05 && v.T >= 99) { fizz(it, 5); if (Math.random() < 0.3) { const p = mouth(it); puff({ x: p.x, y: p.y, z: p.z, vy: 1.6, vx: 0.2, top: p.y + 4, life: 2.2 }); } }
        gasAlong(it, st); if (X.step) X.step(it, st);
        if (it.ep) { if (it.ep.t >= it.ep.next) { report(it, false); it.ep.next = it.ep.t + 4.5; } if (it.awake <= 0 && !hot) report(it, true); }
      }
      const live = it.awake > 0 || hot || !calm, dv = v.vol - it.disp;
      if (Math.abs(dv) > 0.002) { it.disp += dv * (1 - Math.exp(-dt * 5)); if (Math.abs(dv) < 0.02) it.disp = v.vol; on = true; }
      const ppt = it.sus > 0.31 && C.solidsIn(v).some(k => !C.SO[k].piece); if (ppt && it.awake <= 0.5) { it.sus = Math.max(0.3, it.sus - dt / 40); on = true; }
      if (live || on || it.dirty) { it.dirty = false; const h = held(); if (it.placed || it === h || it.out) K.view(it); }
      if (live) on = true;
    }
    return on;
  });
  function events(it, ev) {
    const x = [], one = (k, s) => { if (ev.includes(k) && !(it.evs = it.evs || {})[k]) { it.evs[k] = true; x.push(s); } };
    one('boil', 'the liquid boils'); one('crystals', it.v.T < 95 ? 'crystals form as the solution cools' : 'crystals start to form'); one('dry', 'all the water evaporates, leaving a dry solid');
    ev.filter(e => e.startsWith('dec:')).forEach(e => { const k = e.slice(4); x.push(C.DEC_WORDS[k] || 'the solid breaks down'); });
    ev.filter(e => e.startsWith('burn:')).forEach(() => x.push('it burns with a brilliant white flame, leaving a white powder'));
    if (!x.length) return; if (it.ep) { it.ep.extra = (it.ep.extra || []).concat(x); it.ep.next = Math.min(it.ep.next, it.ep.t + 0.2); } else note(heatOf(it) ? `Heated ${it.n}` : `${it.n} left to cool`, x.join('; '), []);
  }
  // gas from a reaction goes along the delivery tube
  function gasAlong(it, dt) {
    const o = items.find(q => q.link && q.link.from === it && q.link.to); if (!o) return; const to = o.link.to, g = Object.keys(it.recent).filter(k => k !== 'H2O' && it.recent[k] > 0.004); if (!g.length || it.rate < 0.0008) return;
    if (to.v.vol > 0.05) { const e = wpos(to, Math.max(0.35, to.top * 0.35)); if (Math.random() < 0.7) bubble({ x: e.x + (Math.random() - 0.5) * 0.1, y: e.y, z: e.z, vy: 1.3, top: wpos(to).y + to.top, life: 4 }); }
    g.forEach(k => { const n = Math.min(0.02 * dt, it.rate * dt); if (!to.ep) { const a = C.snap(to.v); to.sus = 1; to.ep = { a, recs: [], t: 0, next: 1.6, act: `Bubbled the gas from ${it.n} into ${to.n}`, said: new Set(), whys: new Set(), o: { quiet: C.solutes(to.v).includes('calcium hydroxide') ? 'no change: the limewater stays clear' : 'bubbles of gas pass through, but there is no other change' } }; } if (to.v.vol > 0.05) { const lime = C.solutes(to.v).includes('calcium hydroxide'); const recs = C.bubbleIn(to.v, k, Math.min(n, lime ? 0.004 : n)); to.sus = 1; to.awake = 2; to.ep.recs.push(...recs); if (lime && recs.length) (to.ep.extra = to.ep.extra || []).includes('the limewater turns milky') || to.ep.extra.push('the limewater turns milky'); } });
  }

  /* ---------------- heating ---------------- */
  const lit = b => b && (b.mode === 'blue' || b.mode === 'yellow'); let inFlame = null;    // { it, b }
  function under(t) { const p = wpos(t); return items.find(b => b.kind === 'bunsen' && b.placed && Math.hypot(wpos(b).x - p.x, wpos(b).z - p.z) < 0.6); }
  const bathOf = it => (it.parent && it.parent.kind === 'bath' ? it.parent.set : null);
  function heatOf(it) { if (inFlame && inFlame.it === it) return inFlame.strong ? 2 : 1; const p = it.parent; if (p && p.kind === 'tripod') { const b = under(p); if (lit(b)) return b.mode === 'blue' ? 2 : 1; } return 0; }
  function heatEp(it, a) { if (it.ep) report(it, true); it.evs = {}; it.ep = { a: C.snap(it.v), recs: [], t: 0, next: 2.5, act: a, said: new Set(), whys: new Set(), o: {} }; it.awake = 2; }
  async function holdInFlame(it, b, strong) {
    toWorld(it.g); it.out = true; const f = wpos(b, 4.4), dir = new T.Quaternion().setFromAxisAngle(fwd(), -0.62), base = f.clone(); await fly(it.g, base, dir, 480);
    inFlame = { it, b, strong }; heatEp(it, `${strong ? 'Heated' : 'Warmed'} ${it.n}`); hint(); W.kick();
  }
  function stopHeat() { if (!inFlame) return false; const it = inFlame.it; inFlame = null; it.out = false; report(it, true); showHand(); L.changed(); return true; }
  L.stopHeat = stopHeat;

  /* ---------------- the rule book ---------------- */
  const op = (t, fn, d) => ({ t, fn: () => act(fn), d });
  const the = it => it.n, room = it => it.ves.cap - it.v.vol;
  const lookCol = v => { const l = C.look(v); return { col: l.a > 0.06 ? l.col : l.ppt > 0.2 ? l.pcol : 0xd5e6ec, a: l.a > 0.06 ? 0.85 : 0.5, w: l.w }; };
  const amounts = cap => (cap <= 50 ? [['A few drops', 0.25], ['About 1 cm depth', cap <= 20 ? 2 : 4], ['Fill about a third', Math.round(cap / 3)]] : [['A few drops', 0.25], ['10 cm³', 10], ['25 cm³', 25], ['50 cm³', 50], ['100 cm³', 100]]);
  const flowEnd = it => () => wpos(it, it.funnel ? it.h + 1.2 : it.top || 0.1).y;
  const stockOf = d => ({ conc: d.conc, dye: d.dye });
  const wasPpt = v => C.solidsIn(v).some(k => C.SO[k].ppt);

  // liquid (and solid) goes through the filter paper if there is a funnel
  function runIn(to, tmp, a, o) {
    if (tmp.x) to.x = true; if (tmp.from) to.added = [...new Set((to.added || []).concat(tmp.from))];
    if (!to.funnel) return change(to, a, o, () => C.transfer(tmp, to.v, 1));
    const f = to.funnel, sol = C.solidsIn(tmp), names = sol.map(k => C.SO[k].n), had = C.solidsIn(f.v).length > 0; sol.forEach(k => { f.v.m[k] = (f.v.m[k] || 0) + tmp.m[k]; delete tmp.m[k]; }); const fl = lookCol(tmp), rl = C.look(f.v); f.res.visible = rl.ppt > 0; f.res.material.color.copy(W.lin(rl.pcol));
    if (to.ep) report(to, true); C.transfer(tmp, to.v, 1); to.awake = 2; to.sus = 1; f.filtered = true;
    note(!sol.length && had ? a.replace(/^Added (.*) to .*$/, 'Washed the residue with $1').replace(/^Poured (.*) into .*$/, 'Poured $1 through the residue') : a.replace(/^Added (.*) to /, 'Filtered $1 into ').replace(/^Poured/, 'Filtered'), sol.length ? `the ${rl.pw || 'solid'} solid stays in the filter paper (the residue: ${names.join(', ')}); a ${fl.w} liquid runs through (the filtrate)` : `the ${fl.w} liquid runs through the filter paper; ${had ? `the ${rl.pw || ''} solid stays in it`.replace('  ', ' ') : 'no solid is left behind'}`, []);
  }
  function addSol(h, to, vol) {
    const d = h.d; if (room(to) < vol - 0.01) vol = room(to); if (vol < 0.2) return toast(`${to.n} is full.`);
    const v0 = wasPpt(to.v), few = vol < 1, was = to.v.vol, nm = d.n.toLowerCase().replace(/\(ii\)/g, '(II)').replace(/\(iii\)/g, '(III)').replace(/\(vii\)/g, '(VII)').replace('0.100 mol/dm³', '');
    return pour(h, mouth(to), flowEnd(to), { col: d.col, a: 0.85 }, few ? 'drops' : 'stream', () => { const t = C.empty(); C.addStock(t, stockOf(d), vol); t.x = !!d.mystery; t.from = [d.n]; runIn(to, t, `Added ${few ? 'a few drops of ' : /cm³/.test(d.n) ? '' : ''}${nm.trim()} to ${to.n}`, { addedW: d.w, stays: v0 && /naoh|koh|nh3/.test(d.id), excess: v0, quiet: was < 0.05 ? `${d.w === 'colourless' ? 'a colourless' : (/^[aeiou]/.test(d.w) ? 'an ' : 'a ') + d.w} liquid` : null }); });
  }
  // "3 zinc granules", "8 cubes of chopped liver", "1 piece of magnesium ribbon"
  function pieces(d, n) {
    const nm = d.n.toLowerCase(), u = d.unit, s = n > 1 ? 's' : '';
    if (u === 'granule') return `${n} ${nm.replace(/ granules$/, '')} granule${s}`;
    if (u === 'cube') return `${n} cube${s} of ${nm}`;
    const m = u.match(/^(piece|spatula) of (.*)$/); return m ? `${n} ${m[1]}${s} of ${m[2] === 'copper' ? 'copper' : nm}` : `${n} ${u}${s}`;
  }
  function addJar(h, to, mmol, words) {
    const d = h.d; return pour(h, mouth(to), flowEnd(to), { col: d.col, a: 1 }, 'grains', () => change(to, `Added ${words} to ${to.n}`, { solid: true, quiet: to.v.vol > 0.05 ? () => (C.SO[d.k].w && !C.SO[d.k].suspend && !C.SO[d.k].food && to.v.m[d.k] > 0.01 ? `the ${C.SO[d.k].w} solid does not dissolve` : '') : `${C.SO[d.k].w ? 'a ' + C.SO[d.k].w + ' solid' : 'the ' + C.SO[d.k].n}` }, () => { C.put(to.v, { [d.k]: mmol }); to.added = [...new Set((to.added || []).concat(d.n))]; return []; }));
  }
  function pourVes(h, to, frac) {
    if (h.v.vol * frac > room(to)) frac = room(to) / h.v.vol; const l = lookCol(h.v), v0 = wasPpt(to.v), few = h.v.vol * frac < 1 && h.v.vol > 0.05;
    return pour(h, mouth(to), flowEnd(to), l, h.v.vol < 0.05 ? 'grains' : few ? 'drops' : 'stream', () => { const t = C.empty(); C.transfer(h.v, t, frac); t.x = h.x; t.from = h.added; if (h.ep) h.ep = null; h.gas0 = Object.assign({}, h.v.gas); runIn(to, t, `Poured ${frac < 0.99 ? 'some of ' : ''}${h.n} into ${to.n}`, { addedW: l.w, stays: v0, excess: v0, mixed: true }); h.dirty = true; });
  }

  // the gas at the mouth of a vessel
  const gases = it => C.gasesAt(it.v, it.recent);
  const noGas = it => (gases(it).length ? '' : ' (no gas is coming off)');
  async function splintTest(h, to, glow) {
    const p = mouth(to).add(V(0, glow ? -0.35 : 0.12, 0)); if (glow) { h.state = 'glow'; splintLook(h); } await toolTo(h, p.clone().add(V(0, 1, 0)), 380); await toolTo(h, p, 260); const g = gases(to), a = `Put a ${glow ? 'glowing' : 'lighted'} splint ${glow ? 'into' : 'at the mouth of'} ${to.n}`;
    if (g.includes('H2') && !glow) { snd('pop'); flash(p, 0xffd28a); note(a, 'the gas burns with a squeaky pop', [{ eq: '2H2 + O2 → 2H2O', w: 'this is the test for hydrogen' }]); delete to.recent.H2; h.state = 'burnt'; }
    else if (g.includes('O2')) { h.state = 'lit'; splintLook(h); flash(p, 0xffc04a); note(a, glow ? 'the glowing splint relights' : 'the splint burns much more brightly', [{ eq: '', w: glow ? 'this is the test for oxygen' : 'oxygen supports burning; the test for oxygen is a glowing splint, which relights' }]); }
    else if (g.includes('CO2') && !glow) { h.state = 'burnt'; note(a, 'the flame goes out', [{ eq: '', w: 'carbon dioxide does not support burning, but the test for it is limewater, which turns milky' }]); }
    else note(a, (glow ? 'the splint keeps glowing: no change' : 'the splint keeps burning: no pop') + noGas(to), []);
    splintLook(h); await wait(900);
  }
  function splintLook(h) { setFlame(h.fl, h.state === 'lit' ? 'yellow' : 'off'); h.tipM.visible = h.state !== 'new'; h.tipM.material.emissive = W.lin(h.state === 'glow' ? 0xff4a10 : 0x000000); }
  const flashS = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending })); flashS.visible = false; flashS.renderOrder = 20; scene.add(flashS);
  function flash(p, c, big) { flashS.position.copy(p); flashS.material.color.copy(W.lin(c)); flashS.visible = true; tween(big || 420, (e, k) => { flashS.scale.setScalar((big ? 7 : 2.5) + k * 4); flashS.material.opacity = 1 - k; }).then(() => { flashS.visible = false; }); }

  async function paper(h, to, how) {
    const id = h.id, src = to.kind === 'sol' ? (() => { const v = C.empty(); C.addStock(v, stockOf(to.d), 5); return v; })() : to.v, nm = h.n.toLowerCase(), gas = how === 'gas';
    const p = gas ? mouth(to).add(V(0, 0.62, 0)) : wpos(to, to.kind === 'sol' ? to.h + 0.4 : Math.max(0.55, to.top + 0.3)); let end = null, see, why = '';
    if (gas) {
      const g = gases(to); if (id === 'copaper') { see = 'stays blue'; if (to.v.T > 60 && to.v.vol > 0.05 || to.recent.H2O) { end = 0xe79ab0; see = 'turns from blue to pink'; why = 'water vapour is present'; } }
      else if (g.includes('Cl2')) { end = 0xf6f4ee; see = id === 'bluelit' ? 'turns red, then is bleached white' : 'is bleached white'; why = 'chlorine bleaches damp litmus paper: this is the test for chlorine'; }
      else if (g.includes('NH3')) { end = id === 'uipaper' ? 0x2b57b0 : 0x5a7fd6; see = id === 'bluelit' ? 'stays blue' : id === 'redlit' ? 'turns from red to blue' : 'turns blue'; why = 'ammonia is an alkaline gas: turning damp red litmus blue is the test for ammonia'; if (id === 'bluelit') end = null; }
      else if (g.includes('SO2') || g.includes('CO2')) { end = id === 'redlit' ? null : id === 'uipaper' ? 0xf0a02a : g.includes('SO2') ? 0xe06a6e : 0xc88aa0; see = id === 'redlit' ? 'stays red' : id === 'uipaper' ? 'turns orange' : g.includes('SO2') ? 'turns red' : 'turns slightly red'; why = 'the gas is acidic'; }
      else see = 'does not change' + noGas(to);
      note(`Held ${id === 'copaper' ? 'dry' : 'damp'} ${nm} at the mouth of ${to.n}`, `the paper ${see}`, why ? [{ eq: '', w: why }] : []); await paperTo(id, p, end); return;
    }
    if (src.vol < 0.02) return toast('There is no liquid in it to test.'); const pH = C.pH(src), bl = C.conc(src, 'Cl2') > 1e-3 || C.conc(src, 'ClO^-') > 0.01, u = C.dyeColour('ui', pH);
    if (id === 'copaper') { end = 0xe79ab0; see = 'the paper turns from blue to pink'; why = 'water is present'; } else if (bl) { end = 0xf6f4ee; see = 'the paper is bleached white'; why = 'chlorine is a bleach'; }
    else if (id === 'uipaper') { end = u.col; see = `the paper turns ${u.w}: pH about ${Math.max(0, Math.min(14, Math.round(pH)))}`; why = pH < 6.5 ? 'the liquid is acidic' : pH > 7.6 ? 'the liquid is alkaline' : 'the liquid is neutral'; }
    else { const ac = pH < 5, al = pH > 8; if (id === 'bluelit') { end = ac ? 0xdd6468 : null; see = ac ? 'the paper turns from blue to red' : 'the paper stays blue'; why = ac ? 'the liquid is acidic' : 'the liquid is not acidic'; } else { end = al ? 0x5a7fd6 : null; see = al ? 'the paper turns from red to blue' : 'the paper stays red'; why = al ? 'the liquid is alkaline' : 'the liquid is not alkaline'; } }
    note(`Dipped ${nm} in ${to.kind === 'sol' ? to.n.toLowerCase() : to.n}`, see, [{ eq: '', w: why }]); await paperTo(id, p, end);
  }

  async function dipLoop(h, to) {
    const d = to.d, jar = d.kind === 'jar', v = to.v || C.empty(); if (d.kind === 'sol') C.addStock(v, stockOf(d), 5);
    const acid = (v.m['H^+'] || 0) > 0.5 && (v.m['Cl^-'] || 0) > 0.5, p = wpos(to, jar ? 1.25 : to.ves ? Math.max(0.2, (to.top || 0.2) - 0.08) : 1.6); if (to.ves && v.vol < 0.02 && !C.solidsIn(v).length) return toast('There is nothing in it to dip the loop in.');
    const m = mouth(to); await toolTo(h, m.clone().add(V(0, 0.8, 0)), 380, V(0, -1, 0)); await toolTo(h, p, 260, V(0, -1, 0)); await wait(180); await toolTo(h, m.clone().add(V(0, 0.8, 0)), 240, V(0, -1, 0));
    const ions = jar ? C.flameIons({ m: { [d.k]: 1 } }) : C.flameIons(v).filter(k => C.conc(v, k) > 0.004 || C.solidsIn(v).length);
    // h.ions: the salt on the loop now. h.trace: what is left on the wire from before (a new wire has traces of sodium)
    if (acid && !ions.length) { h.trace = [...new Set(h.trace.concat(h.ions))]; h.ions = []; h.acid = true; h.sample = null; h.cleanAsk = false; h.clean = false; note(`Dipped the wire loop in ${to.n.toLowerCase()}`, 'the loop is wet with acid', [{ eq: '', w: 'the acid turns any dirt on the wire into chlorides, which burn off easily in the flame' }]); }
    else {
      const dirty = h.trace.length > 0 || h.ions.length > 0; h.trace = [...new Set(h.trace.concat(h.ions))]; h.ions = ions; h.sample = to.n; h.cleanAsk = false; h.clean = false;
      note(`Dipped the ${h.acid ? 'damp ' : ''}wire loop in ${to.n.toLowerCase()}`, jar ? 'a little of the solid sticks to the loop' : 'a drop of the liquid stays on the loop', dirty ? [{ eq: '', w: 'the loop was not cleaned first: use acid, then the flame, before every new salt' }] : []);
    }
  }
  async function flameTest(h, b) {
    if (!lit(b)) return toast('Light the Bunsen burner first.'); const p = wpos(b, 4.05); await toolTo(h, p.clone().add(rgt().multiplyScalar(1.2)).add(V(0, 0.5, 0)), 420); await toolTo(h, p, 300);
    const F = b.flame, old = C.flame(h.trace), fresh = !!h.sample && !h.cleanAsk, f = fresh ? C.flame(h.ions) : null; L.flameSeen = null;
    const glow = async (c, hold, out) => { F.col.copy(W.lin(c.col)); await tween(300, k => { F.tint = k * c.op; }); await wait(hold); await tween(out, k => { F.tint = (1 - k) * c.op; }); };
    if (b.mode === 'yellow') { note('Held the loop in the yellow flame', 'the flame stays yellow, so no colour can be seen', [{ eq: '', w: 'open the air hole to get the blue flame first: the yellow flame hides the colours' }]); await wait(1200); return; }
    if (!fresh) {      // nothing new on the loop: this is cleaning it
      if (!old) { note('Held the clean loop in the blue flame', 'no colour is added to the flame', [{ eq: '', w: 'the loop is clean and ready for a sample' }]); await wait(900); h.acid = false; h.clean = true; h.sample = null; h.cleanAsk = false; return; }
      if (h.acid) { await glow(old, 500, 700); h.trace = []; h.acid = false; h.clean = true; h.sample = null; h.cleanAsk = false; note('Held the loop in the blue flame to clean it', `a flash of ${old.w}, then no colour: the loop is clean`, [{ eq: '', w: h.used ? 'the last sample has burned off' : 'the yellow came from traces of sodium on the wire' }]); h.used = true; return; }
      await glow(Object.assign({}, old, { op: old.op * 0.6 }), 900, 700); note('Held the loop in the blue flame', `a little ${old.w} that does not go away`, [{ eq: '', w: 'the wire is dirty: dip it in concentrated hydrochloric acid, then heat it again' }]); return;
    }
    // the sample gives its own colour. Anything left from before is only a quick flash first
    const mixed = !!old && (!f || old.ion !== f.ion), tip = mixed ? [{ eq: '', w: `the first flash of ${old.w} was not from this sample: clean the loop with acid before each test` }] : [];
    if (mixed) await glow(Object.assign({}, old, { op: old.op * 0.5 }), 60, 260);
    const what = h.sample.toLowerCase(); h.used = true; h.acid = false; h.trace = [...new Set(h.trace.concat(h.ions))].filter(i => C.flame([i])); if (f && !f.masked) h.trace = [f.ion];
    if (!f) { note(`Held the loop with ${what} in the blue flame`, 'no colour is added to the flame', [{ eq: '', w: 'this substance has no metal ion that colours a flame' }].concat(tip)); await wait(900); }
    else {
      L.flameSeen = f; F.col.copy(W.lin(f.col)); await tween(300, k => { F.tint = k * f.op; });
      note(`Held the loop with ${what} in the blue flame`, `${/^[aeiou]/.test(f.w) ? 'an' : 'a'} ${f.w} flame`, [{ eq: '', w: f.masked ? 'this sample has Na⁺ in it: its bright yellow hides the other colours' : `${f.w} shows ${f.ion.replace('^2+', '²⁺').replace('^+', '⁺')}` }].concat(tip));
      await wait(2600); await tween(900, k => { F.tint = (1 - k) * f.op; });
    }
    h.ions = []; h.clean = false; h.sample = 'the old sample'; h.cleanAsk = true;
  }

  function setBunsen(b, m) {
    if (m !== 'off' && !b.hose) return toast('The burner needs a gas tap. Put it on one of the three student benches.'); const was = b.mode; b.mode = m; setFlame(b.flame, m); if (was === 'off' && m !== 'off') snd('light');
    note(m === 'off' ? 'Turned the gas off' : was === 'off' ? 'Lit the Bunsen burner' : m === 'blue' ? 'Opened the air hole' : 'Closed the air hole', m === 'off' ? 'the flame goes out' : m === 'blue' ? 'a hot blue flame (the roaring flame)' : 'a yellow flame, easy to see and cooler (the safety flame)', []);
    if (m !== 'off') { const t = items.find(x => x.kind === 'tripod' && x.placed && under(x) === b); if (t && t.on && !heatOff(t.on)) heatEp(t.on, `Heated ${t.on.n}`); } else { const t = items.find(x => x.kind === 'tripod' && under(x) === b); if (t && t.on) report(t.on, true); if (inFlame && inFlame.b === b) stopHeat(); }
    L.changed();
  }
  const heatOff = it => !!it.ep && /^Heat/.test(it.ep.act);
  async function burn(h, b) {
    const k = h.d.k, p = wpos(b, 4.3), W1 = { Mg: ['burns with a brilliant white flame, leaving a white powder', '2Mg + O2 → 2MgO', 0xffffff], Fe: ['the filings burn with orange sparks', '3Fe + 2O2 → Fe3O4', 0xffb050], Cu: ['the copper does not burn; its surface turns black', '2Cu + O2 → 2CuO', 0], Zn: ['the zinc melts and slowly turns to a solid that is yellow when hot and white when cold', '2Zn + O2 → 2ZnO', 0], Al: ['the foil does not burn; its oxide layer protects it', '', 0], Ca: ['it burns with an orange-red flame, leaving a white solid', '2Ca + O2 → 2CaO', 0xff6a30] }[k];
    const m = new T.Mesh(new T.BoxGeometry(0.5, 0.04, 0.09), new T.MeshStandardMaterial({ color: W.lin(h.d.col), metalness: 0.6, roughness: 0.35 })), a = p.clone().add(rgt().multiplyScalar(2)); m.position.copy(a); scene.add(m); await tween(450, e => m.position.lerpVectors(a, p, e)); await wait(500);
    if (W1[2]) { for (let i = 0; i < 5; i++) { flash(p, W1[2], 420); await wait(260); } if (k === 'Fe') for (let i = 0; i < 40; i++) puff({ x: p.x, y: p.y, z: p.z, vy: 1 + Math.random() * 2, vx: Math.random() * 3 - 1.5, top: p.y + 3, life: 0.8 }); }
    m.material.color.copy(W.lin(k === 'Cu' ? 0x1d1b1a : W1[2] ? 0xf5f5f0 : h.d.col)); note(`Held ${h.n.toLowerCase()} in the flame with tongs`, W1[0], W1[1] ? [{ eq: W1[1], w: k === 'Cu' || k === 'Zn' ? 'the metal is oxidised' : 'metal + oxygen → metal oxide' }] : []); await wait(700); await tween(300, e => m.position.lerpVectors(p, a, e)); scene.remove(m);
  }

  function weigh(it) {
    if (X.weigh && X.weigh(it) != null) return X.weigh(it);
    const base = { tube: 9.2, btube: 14.6, b100: 48.3, b250: 102.4, flask: 88.7, basin: 41.5, cyl: 63.1 }[it.id]; if (base == null) return null; let m = base + it.v.vol * 1.0; for (const k in it.v.m) { const s = C.SO[k]; if (s) m += it.v.m[k] * (s.M || 100) / 1000; else m += it.v.m[k] * 0.045; } return m;
  }
  function showMass(b) {
    const g = b.cv.getContext('2d'); g.fillStyle = '#c4d6bd'; g.fillRect(0, 0, 256, 88); g.fillStyle = '#15211b'; g.font = '700 54px ui-monospace, Consolas, monospace'; g.textAlign = 'right'; const m = b.on ? weigh(b.on) : 0; g.fillText((m || 0).toFixed(2) + ' g', 244, 64); b.tx.needsUpdate = true; return m;
  }

  // what can be done with the held thing on a placed thing. The first is what most people want
  function options(h, t) {
    const o = [], hk = h.kind, tk = t.kind, tv = tk === 'ves';
    if (hk === 'sol' && tv) { if (t.id === 'cyl') [10, 25, 50].forEach(n => { if (n <= t.ves.cap - t.v.vol + 0.01) o.push(op(`Measure ${n} cm³`, () => addSol(h, t, n))); }); else amounts(t.ves.cap).forEach(([s, n]) => { if (n <= room(t) + 0.01) o.push(op(s, () => addSol(h, t, n), n < 1 ? '' : /cm³/.test(s) ? '' : `${n} cm³`)); }); if (!o.length) o.push({ t: `${t.n} is full`, fn: closeMenu }); }
    if (hk === 'jar' && tv && t.funnel) o.push({ t: 'Take the funnel off first', fn: closeMenu });
    else if (hk === 'jar' && tv) {
      const d = h.d, s = C.SO[d.k];
      if (d.piece) [1, 3, 8].forEach(n => o.push(op(`${n} ${d.unit}${n > 1 ? (/^spatula/.test(d.unit) ? '' : 's') : ''}`.replace('spatula of', n > 1 ? 'spatulas of' : 'spatula of').replace('piece of ribbons', 'pieces of ribbon').replace('piece of foils', 'pieces of foil').replace('piece of coppers', 'pieces of copper'), () => addJar(h, t, d.piece * n, pieces(d, n)))));
      else [['A little on a spatula', 0.12], ['One spatula-full', 0.5], ['Three heaped spatulas', 3]].forEach(([w, g]) => o.push(op(w, () => addJar(h, t, g * 1000 / s.M, `${w.toLowerCase().replace(' on a spatula', '')} of ${s.n.replace(' (calcium carbonate)', '')}`.replace('a little of', 'a little')), `about ${g} g`)));
    }
    if (hk === 'jar' && tk === 'bunsen' && C.SO[h.d.k].metal && lit(t)) o.push(op('Hold a piece in the flame', () => burn(h, t)));
    if (hk === 'jar' && tk === 'bunsen' && !C.SO[h.d.k].metal) o.push({ t: 'Put the solid in a boiling tube to heat it', fn: closeMenu });
    if (hk === 'ves' && tv && h.v.vol > 0.05 && room(t) < 0.02) o.push({ t: `${t.n} is full`, fn: closeMenu });
    else if (hk === 'ves' && tv && (h.v.vol > 0.01 || C.solidsIn(h.v).length)) { o.push(op(t.funnel ? 'Filter it all' : 'Pour it all in', () => pourVes(h, t, 1))); if (h.v.vol > 0.5) { o.push(op('Pour in half', () => pourVes(h, t, 0.5))); o.push(op('Add a few drops', () => pourVes(h, t, Math.min(1, 0.25 / h.v.vol)))); } }
    // pointing at a rack that is nearly full, you hit one of its tubes: the tube in your hand goes in the rack all the same
    if ((h.id === 'tube' || h.id === 'btube') && t.parent && t.parent.kind === 'rack' && t.parent.slots.includes(null)) o.push(op('Stand it in the rack', async () => inRack(h, t.parent)));
    if (hk === 'ves' && tk === 'rack') o.push(h.id === 'tube' || h.id === 'btube' ? op('Stand it in the rack', async () => inRack(h, t)) : { t: 'Only test tubes fit in the rack', fn: closeMenu });
    if (hk === 'ves' && tk === 'tripod') o.push(t.on ? { t: 'Something is already on the gauze', fn: closeMenu } : h.id === 'tube' || h.id === 'btube' || h.id === 'cyl' ? { t: h.id === 'cyl' ? 'Never heat a measuring cylinder' : 'Hold a tube in the flame instead', fn: closeMenu } : op('Stand it on the gauze', async () => { settle(h, t, 0, 4.37, 0, 0); t.on = h; snd('clink'); if (lit(under(t))) heatEp(h, `Heated ${h.n}`); }));
    const over = tk === 'bunsen' && items.find(q => q.kind === 'tripod' && q.placed && under(q) === t);
    if (hk === 'ves' && over && h.id !== 'tube' && h.id !== 'btube') return options(h, over);
    if (hk === 'ves' && tk === 'bunsen') { if (h.id === 'tube' || h.id === 'btube') { if (lit(t)) { o.push(op('Warm it gently', () => holdInFlame(h, t, false))); o.push(op('Heat it strongly', () => holdInFlame(h, t, true))); } else o.push({ t: 'Light the burner first', fn: closeMenu }); } else o.push({ t: 'Put a tripod and gauze over the burner first', fn: closeMenu }); }
    if (hk === 'ves' && tk === 'burette') { if (!t.on && h.id !== 'cyl' && h.id !== 'tube' && h.id !== 'btube') o.push(op('Stand it under the burette', async () => { settle(h, t, 0, 0.27, 0, 0); t.on = h; snd('clink'); openBurette(t); })); }
    if (hk === 'ves' && tk === 'bath') o.push(h.id === 'tube' || h.id === 'btube' ? op('Stand it in the water bath', async () => { const i = t.slots.indexOf(null); if (i < 0) return toast('The water bath is full.'); settle(h, t, -2.5 + i, 0.55, 0, 0); t.slots[i] = h; snd('clink'); if (h.v.vol > 0.05) heatEp(h, `Put ${h.n} in the water bath at ${t.set} °C`); h.dirty = true; W.kick(); }) : { t: 'Only test tubes and boiling tubes fit in the water bath', fn: closeMenu });
    if (hk === 'ves' && tk === 'balance') { if (!t.on) o.push(op('Weigh it', async () => { settle(h, t, 0, 0.86, -0.4, 0); t.on = h; const m = showMass(t); note(`Put ${h.n} on the balance`, `mass = ${m.toFixed(2)} g`, []); })); }
    if (hk === 'sol' && tk === 'burette') o.push(op(t.reading == null ? 'Fill the burette' : 'Empty it and refill', () => fillBurette(h, t)));
    if (hk === 'funnel' && tv) { if (!t.funnel && ['flask', 'b100', 'b250'].includes(t.id)) o.push(op('Put the funnel on top', async () => { settle(h, t, 0, t.ves.H - 0.75, 0, 0); t.funnel = h; snd('clink'); })); if (Object.keys(h.v.m).length) o.unshift(op('Scrape the residue into it', async () => { const l = C.look(h.v); await pour(h, mouth(t), flowEnd(t), { col: l.pcol, a: 1 }, 'grains', () => change(t, `Moved the residue into ${t.n}`, { solid: true, quiet: `a ${l.pw} solid` }, () => { const m = h.v.m; h.v = C.empty(); h.res.visible = false; C.put(t.v, m); return []; })); })); }
    if (hk === 'loop' && (tv || tk === 'sol' || tk === 'jar')) o.push(op(`Dip the loop in it`, () => dipLoop(h, t)));
    if (hk === 'loop' && tk === 'bunsen') o.push(op('Hold the loop in the flame', () => flameTest(h, t)));
    if (hk === 'splint' && tk === 'bunsen') o.push(lit(t) ? op('Light the splint', async () => { await toolTo(h, wpos(t, 4.3), 420); h.state = 'lit'; splintLook(h); snd('light'); await wait(300); }) : { t: 'Light the burner first', fn: closeMenu });
    if (hk === 'splint' && tv) { if (h.state === 'lit') { o.push(op('Hold the lighted splint at the mouth', () => splintTest(h, t, false))); o.push(op('Blow it out and put the glowing end in', () => splintTest(h, t, true))); } else o.push({ t: 'Light the splint at a Bunsen burner first', fn: closeMenu }); }
    if (hk === 'paper' && (tv || tk === 'sol')) { if (tv) o.push(op(h.id === 'copaper' ? 'Hold it dry at the mouth (tests for water vapour)' : 'Hold it damp at the mouth (tests the gas)', () => paper(h, t, 'gas'))); o[tv && t.v.vol > 0.02 && !Object.keys(t.recent).length ? 'unshift' : 'push'](op('Dip it in the liquid', () => paper(h, t, 'dip'))); }
    if ((hk === 'thermo' || hk === 'phm') && (tv || tk === 'sol')) o.push(op(hk === 'thermo' ? 'Read the temperature' : 'Read the pH', async () => { const v = t.v || (() => { const q = C.empty(); C.addStock(q, stockOf(t.d), 5); return q; })(); if (v.vol < 0.05) return toast('There is no liquid in it.'); await toolTo(h, mouth(t).add(V(0, 0.8, 0)), 380, V(0, -1, 0)); await toolTo(h, wpos(t, tk === 'sol' ? 1.4 : 0.4), 300, V(0, -1, 0)); await wait(700); note(`${hk === 'thermo' ? 'Measured the temperature' : 'Measured the pH'} of ${t.n}`, hk === 'thermo' ? `${(Math.round(v.T * 2) / 2).toFixed(1)} °C` : `pH ${clamp(C.pH(v), 0, 14).toFixed(1)}`, []); }));
    if (hk === 'rod' && tv) o.push(op('Stir it', async () => { const p = wpos(t, 0.15); await toolTo(h, mouth(t).add(V(0, 0.8, 0)), 350, V(0, -1, 0)); await toolTo(h, p, 250, V(0, -1, 0)); if (!t.ep) t.sus = 1; t.awake = Math.max(t.awake, 1.5); const b = h.g.position.clone(), r = t.ves.at(0.3) * 0.5; await tween(1300, (e, k) => h.g.position.set(b.x + Math.cos(k * 25) * r, b.y, b.z + Math.sin(k * 25) * r)); }));
    if (hk === 'delivery' && tv) o.push(['tube', 'btube', 'flask'].includes(t.id) ? { t: 'Fit the bung in this one', fn: () => { closeMenu(); link(h, t, null); linking = h; showHand(); say('Now tap the vessel the gas should bubble into.'); L.changed(); } } : { t: 'The bung only fits a tube or a conical flask', fn: closeMenu });
    if (hk === 'pipette' && (tk === 'sol' || tv)) { if (h.v.vol < 1) o.push(op('Draw up 25.0 cm³', async () => { if (tv && t.v.vol < 25) return toast('There is less than 25 cm³ in it.'); await toolTo(h, wpos(t, tv ? 0.4 : 0.9), 480, V(0, -1, 0)); await wait(800); if (tv) C.transfer(t.v, h.v, 25 / t.v.vol); else { C.addStock(h.v, stockOf(t.d), 25); } h.from = t.n.toLowerCase(); note(`Filled the pipette from ${h.from}`, 'the bottom of the meniscus is on the 25.0 cm³ line', []); })); else if (tv) o.push(op('Run in the 25.0 cm³', async () => { if (room(t) < 25) return toast(`${t.n} is too small.`); await toolTo(h, mouth(t), 480, V(0, -1, 0)); change(t, `Ran 25.0 cm³ of ${h.from} into ${t.n}`, { quiet: 'the liquid drains from the pipette' }, () => C.transfer(h.v, t.v, 1)); await wait(1100); })); }
    if (hk === 'tripod' && tk === 'bunsen') o.push(op('Stand it over the burner', async () => { const p = wpos(t); settle(h, null, p.x, p.y, p.z, 0); h.shadow.visible = false; snd('clink'); }));
    if (hk === 'bunsen' && tk === 'tripod') o.push(op('Put it under the tripod', async () => { const p = wpos(t); settle(h, null, p.x, p.y, p.z, 0); snd('clink'); }));
    if (X.options) X.options(h, t, o);
    return o;
  }
  // with an empty hand (or when nothing else fits)
  function bare(t) {
    const o = [], take = (x, s) => o.push({ t: s || `Take ${x.n.toLowerCase().replace(/^(\w+ ?\w*) (\d+)$/, '$1 $2')}`, fn: () => { closeMenu(); pick(x); } });
    if (X.bare && X.bare(t, o, take)) return o;
    if (t.kind === 'bunsen') { if (!lit(t)) o.push({ t: 'Light it (air hole closed)', fn: () => { closeMenu(); setBunsen(t, 'yellow'); } }); else o.push({ t: t.mode === 'blue' ? 'Close the air hole (yellow flame)' : 'Open the air hole (blue flame)', fn: () => { closeMenu(); setBunsen(t, t.mode === 'blue' ? 'yellow' : 'blue'); } }, { t: 'Turn the gas off', fn: () => { closeMenu(); setBunsen(t, 'off'); } }); if (!lit(t)) take(t, 'Take the burner'); return o; }
    if (t.kind === 'burette') { o.push({ t: 'Use the burette', fn: () => { closeMenu(); openBurette(t); } }); if (!t.on) take(t, 'Take the burette'); return o; }
    if (t.funnel) { take(t.funnel, 'Take the funnel off'); return o; }
    if (t.kind === 'tripod' && t.on) { take(t.on); return o; } if (t.kind === 'balance' && t.on) { take(t.on); return o; }
    const dl = items.find(x => x.link && (x.link.from === t || x.link.to === t)); if (dl) o.push({ t: 'Take the delivery tube off', fn: () => { closeMenu(); if (!tray.includes(null)) return toast('Your tray is full. Put something down first.'); unlink(dl); const i = tray.indexOf(null); if (!tray.includes(dl) && i >= 0) { tray[i] = dl; dl.placed = false; } showHand(); } });
    if (t.ves) kids(t).filter(k => k.kind === 'spud' || k.kind === 'leaf').forEach(k => take(k, `Take the ${k.kind === 'spud' ? 'potato' : 'leaf'} out${k.kind === 'spud' ? ' and blot it dry' : ''}`));
    take(t, t.kind === 'rack' ? (t.slots.some(Boolean) ? 'Take the rack and its tubes' : 'Take the rack') : t.d.type === 'chem' ? 'Take it' : null);
    if (t.ves && (t.v.vol > 0 || C.solidsIn(t.v).length)) o.push(op('Shake it gently', async () => { if (t.ep) report(t, true); const g = t.g, x = g.position.x; t.sus = 1; t.awake = Math.max(t.awake, 1.5); await tween(700, (e, k) => { g.position.x = x + Math.sin(k * 30) * 0.09 * (1 - k); }); g.position.x = x; note(`Shook ${t.n} gently`, 'the contents mix', []); }));
    return o;
  }

  /* ---------------- taking and carrying ---------------- */
  function hold(it) {
    let i = tray[sel] ? tray.indexOf(null) : sel; if (i < 0) return false; tray[i] = it; sel = i; snd('take'); showHand(); L.changed(); return true;
  }
  function pick(it) {
    if (tray.includes(it) || !items.includes(it)) return;      // already in your hands, or gone
    // a delivery tube fitted to it comes back to the tray too
    const all = [it].concat(kids(it)), tubes = items.filter(o => o.kind === 'delivery' && o !== it && o.link && !tray.includes(o) && (all.includes(o.link.from) || all.includes(o.link.to))).length;
    if (tray.filter(t => !t).length < 1 + tubes) return toast(tubes ? 'There is no room in your tray for it and its delivery tube. Put something down first.' : 'Your tray is full. Put something down first.');
    if (inFlame && inFlame.it === it) stopHeat(); lift(it); hold(it); if (it.ves) { it.dirty = true; W.kick(); } }
  function fromShelf(d) {
    if (d.kind === 'goggles') { L.goggles = !L.goggles; say(L.goggles ? 'Goggles on. Your eyes are protected.' : 'Goggles off.'); $('#gog').hidden = !L.goggles; snd('take'); L.changed(); return; }
    if (!tray.includes(null)) return toast('Your tray is full. Put something down on a bench first.');
    if (d.type === 'chem') K.stock(d.id, false); hold(create(d));
  }
  L.select = i => { if (busy || inFlame) return; if (i === sel && tray[i]) { /* tap again to look at it */ } sel = i; closeMenu(); showHand(); L.changed(); };
  function putBack() {
    const h = held(); if (!h || busy) return; if (inFlame) stopHeat(); drop(h); say(`${h.n} is back on its shelf${h.ves && h.v.vol > 0 ? ', emptied and washed' : ''}.`); snd('take'); showHand(); L.changed();
  }
  let tidyNext = false;
  function tidy() { tidyNext = busy; if (busy) return; stopHeat(); closeMenu(); closeBurette(); items.slice().forEach(i => { if (items.includes(i)) drop(i); }); for (const k in count) delete count[k]; linking = null; L.titres.length = 0; L.samples = []; L.counts = []; showHand(); say('Everything is washed and back in its place.'); L.changed(); }
  L.lights = () => { W.dim(!W.isDark()); snd('take'); stage.classList.toggle('dark', W.isDark()); L.changed(); };
  L.tidy = tidy; L.putBack = putBack;
  function wash(h, sink) { return act(async () => { const s = sink || aim && aim.sink || W.sinks[0]; if (h.v.vol > 0.01 || C.solidsIn(h.v).length) await pour(h, V(s.x, s.y + 0.3, s.z), () => s.y + 0.05, lookCol(h.v), h.v.vol > 0.05 ? 'stream' : 'grains', () => {}); clean(h); note(`Emptied and rinsed ${h.n}`, 'clean and ready to use again', []); }); }
  function clean(h) { h.x = false; h.added = null; h.age = 0; h.v = C.empty(); h.ep = null; h.recent = {}; h.gas0 = {}; h.dep = {}; h.evs = {}; h.awake = 0; h.rate = 0; h.dirty = true; if (h.res) h.res.visible = false; }

  /* ---------------- the burette ---------------- */
  const bp = $('#burette'); let bu = null; L.titres = [];
  const read = b => (Math.round(b.reading * 20) / 20).toFixed(2);
  function buLook(b) { const on = b.reading != null && b.reading < 49.9; b.liq.visible = on; if (on) { const y0 = 3.95, y1 = 8.35 - b.reading * 0.08; b.liq.scale.y = Math.max(0.05, y1 - y0); b.liq.position.y = (y0 + y1) / 2; const l = lookCol(b.v); b.liq.material.color.copy(W.lin(l.col)); b.liq.material.opacity = l.a; } }
  async function fillBurette(h, b) { b.v = C.empty(); b.start = null; await pour(h, wpos(b, 8.8), () => wpos(b, 8.4).y, { col: h.d.col, a: 0.85 }, 'stream', () => { C.addStock(b.v, stockOf(h.d), 50); b.from = h.d.n.toLowerCase(); tween(900, k => { b.reading = 50 - 50 * k; buLook(b); }); }); b.reading = 0; b.start = 0; buLook(b); note(`Filled the burette with ${b.from}`, 'initial reading 0.00 cm³', []); if (b.on) openBurette(b); }
  function openBurette(b) { bu = b; bp.hidden = false; unlock(); drawBu(); L.changed(); }
  function closeBurette() { bu = null; bp.hidden = true; }
  function drawBu() {
    if (!bu) return; const r = bu.reading; $('#buRead').textContent = r == null ? 'empty' : read(bu) + ' cm³';
    $('#buHint').textContent = r == null ? 'Hold a bottle and tap the burette to fill it.' : !bu.on ? 'Stand a conical flask under it.' : bu.start != null ? `Added since the start: ${(Math.round((r - bu.start) * 20) / 20).toFixed(2)} cm³` : '';
    bp.querySelectorAll('[data-run]').forEach(x => { x.disabled = r == null || !bu.on; }); const t = L.titres; $('#buT').innerHTML = t.length ? 'Titres: ' + t.map(x => x.toFixed(2)).join(', ') + ' cm³' : '';
  }
  function runBu(dv) {
    if (!bu || !bu.on || bu.reading == null) return; dv = Math.min(dv, 50 - bu.reading); if (dv <= 0) return toast('The burette is empty. Refill it.'); const f = bu.on; if (room(f) < dv) return toast(`${f.n} is full.`);
    const a = C.snap(f.v), left = 50 - bu.reading, recs = C.transfer(bu.v, f.v, dv / left), b = C.snap(f.v); bu.reading += dv; f.awake = 1; f.sus = 1; buLook(bu);
    for (const d in b.dyes) if (a.dyes[d] !== b.dyes[d]) note(`Ran ${b.from || bu.from} into ${f.n}: burette reading ${read(bu)} cm³`, `the ${C.DYE[d]} turns from ${a.dyes[d]} to ${b.dyes[d]}`, recs.slice(0, 1).map(r => ({ eq: r.eq, w: r.why })));
    const p = wpos(bu, 3.1); bubble({ x: p.x, y: p.y, z: p.z, vy: -5, top: p.y + 1, life: 0.35 }); drawBu(); W.kick(600); L.changed();
  }
  bp.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.run) runBu(+b.dataset.run); if (b.id === 'buX') closeBurette(); if (b.id === 'buRec' && bu && bu.start != null) { const t = Math.round((bu.reading - bu.start) * 20) / 20; if (t > 0) { L.titres.push(t); note(`Recorded titre ${L.titres.length}`, `final reading ${read(bu)} − initial reading ${bu.start.toFixed(2)} = ${t.toFixed(2)} cm³`, []); bu.start = Math.round(bu.reading * 20) / 20; drawBu(); L.changed(); } } });

  /* ---------------- pointing at things ---------------- */
  let aim = null, mx = 0, my = 0, locked = false, mouseIn = false; const ro = new T.Vector3(), rd = new T.Vector3();
  function hitBox(b, pad) { let t0 = 0, t1 = 400; for (let i = 0; i < 3; i++) { const o = ro.getComponent(i), d = rd.getComponent(i), a = b[i] - (i === 1 ? 0 : pad), c = b[i + 3] + pad; if (Math.abs(d) < 1e-6) { if (o < a || o > c) return -1; continue; } let p = (a - o) / d, q = (c - o) / d; if (p > q) [p, q] = [q, p]; t0 = Math.max(t0, p); t1 = Math.min(t1, q); if (t0 > t1) return -1; } return t0; }
  let near1 = null;
  function aimAt(x, y) {
    ro.copy(camera.position); rd.set(x, y, 0.5).unproject(camera).sub(ro).normalize(); let best = null, bt = 1e9; const pad = W.coarse ? 0.22 : 0.1;
    let surf = null, st = 1e9; if (rd.y < 0) for (const s of W.surfaces) { const t = (s.y - ro.y) / rd.y, px = ro.x + rd.x * t, pz = ro.z + rd.z * t; if (t > 0 && t < st && px >= s.x0 && px <= s.x1 && pz >= s.z0 && pz <= s.z1) { st = t; surf = { s, p: V(px, s.y, pz) }; } }
    const h = held(); for (const it of items) { if (!it.placed || it === h || it.kind === 'delivery') continue; let t = hitBox(box(it), pad); if (t < 0 || t > st + 0.6) continue; if (it.parent || it.r < 1) t -= 0.8; if (it.kind === 'tripod' && !it.on) t += 0.4; if (t < bt) { bt = t; best = { type: 'live', it }; } }
    // pointing at the funnel or the potato in a beaker, with something that belongs in the beaker
    if (h && best && !linking) { const q = best.it.parent; if (q && q.kind === 'ves' && !options(h, best.it).length && options(h, q).length) best.it = q; }
    // pointing at the wood of the rack with a bottle in your hand means the tube you are nearest to
    if (h && best && !linking && (best.it.kind === 'rack' || best.it.kind === 'bath') && !options(h, best.it).length) { let q = 9; const v = V(0, 0, 0); items.forEach(i => { if (i.placed && i.parent === best.it && options(h, i).length) { const d = rd.distanceTo(v.copy(wpos(i)).sub(ro).add(V(0, i.h * 0.9, 0)).normalize()); if (d < q) { q = d; near1 = i; } } }); if (q < 9) best.it = near1; }
    if (linking && best && best.it.parent && best.it.parent.kind === 'ves') best.it = best.it.parent;
    for (const d of K.CHEM) { if (takenChem(d.id)) continue; const p = K.HOME[d.id][0].p, t = hitBox([p.x - d.r, p.y, p.z - d.r, p.x + d.r, p.y + d.h, p.z + d.r], pad); if (t >= 0 && t < bt && t < st + 0.6) { bt = t; best = { type: 'shelf', d, p }; } }
    for (const d of K.APP) for (const q of K.HOME[d.id]) { const z = d.d || Math.min(d.r, 1.45), t = hitBox([q.p.x - d.r, q.p.y, q.p.z - z, q.p.x + d.r, q.p.y + d.h, q.p.z + z], pad); if (t >= 0 && t < bt && t < st + 0.6) { bt = t; best = { type: 'shelf', d, p: q.p }; } }
    if (!best) for (const s of W.sinks) { const t = hitBox([s.x - s.w / 2, s.y, s.z - s.d / 2, s.x + s.w / 2, s.y + 0.4, s.z + s.d / 2], 0.1), t2 = hitBox([s.tap.x - 0.7, s.y, s.tap.z - 0.7, s.tap.x + 0.7, s.y + 3, s.tap.z + 1.6], 0); const u = t >= 0 ? t : t2; if (u >= 0 && u < bt) { bt = u; best = { type: 'sink', sink: s, p: V(s.x, s.y, s.z) }; } }
    if (!best) for (const d of W.doors || []) { const w = Math.abs(d.n.x) > 0.5 ? [0.6, 5] : [5, 0.6], t = hitBox([d.x - w[0], 0, d.z - w[1], d.x + w[0], 23, d.z + w[1]], 0); if (t >= 0 && t < bt) { bt = t; best = { type: 'door', door: d, p: d.p.clone() }; } }
    if (!best && surf) best = { type: 'surf', s: surf.s, p: surf.p }; if (!best && rd.y < 0) { const t = -ro.y / rd.y, p = ro.clone().addScaledVector(rd, t); if (W.free(p.x, p.z)) best = { type: 'floor', p }; }
    if (best) { if (best.type === 'live') best.p = wpos(best.it); best.dist = Math.hypot(best.p.x - me.x, best.p.z - me.z); } return best;
  }
  const contents = it => {
    const v = it.v; if (!v) return ''; if (X.contents) return X.contents(it); const b = []; if (v.vol > 0.02) { b.push(`${v.vol < 1 ? v.vol.toFixed(1) : Math.round(v.vol * 2) / 2} cm³`); const s = it.x ? ['contains solution X'] : C.solutes(v); b.push(s.length ? s.slice(0, 3).join(', ') : 'water'); } const q = C.solidsIn(v); if (q.length && it.x) b.push(`a ${C.look(v).pw || ''} solid`); else if (q.length) b.push((v.vol > 0.02 ? 'solid: ' : '') + q.slice(0, 3).map(k => C.SO[k].n).join(', ')); if (Math.abs(v.T - 20) > 1.5) b.push(`${Math.round(v.T)} °C`); return b.join(' · ') || 'empty';
  };
  function describeAim(a) {
    const h = held(); if (!a) return null; if (a.type === 'floor') return null; const far = a.dist > REACH - 1.5;
    if (a.type === 'shelf') { const d = a.d, back = h && h.d === d; return { t: d.n, f: d.type === 'chem' ? d.f : '', s: d.type === 'chem' ? (d.fume || d.haz || '') : d.use, a: far ? 'Walk to it' : d.kind === 'goggles' ? (L.goggles ? 'Take them off' : 'Put them on') : back && d.type === 'chem' ? 'Put it back' : 'Take it' }; }
    if (a.type === 'live') { const t = a.it, o = h && !linking ? options(h, t) : []; return { t: t.n, f: t.d.type === 'chem' ? t.d.f : '', s: X.status && X.status(t) != null ? X.status(t) : t.ves ? contents(t) : t.kind === 'bunsen' ? (t.mode === 'off' ? 'off' : t.mode === 'blue' ? 'blue flame' : 'yellow flame') : t.kind === 'burette' && t.reading != null ? `reading ${read(t)} cm³` : t.kind === 'balance' ? (t.on ? `${weigh(t.on).toFixed(2)} g` : '0.00 g') : '', a: far ? 'Walk to it' : linking ? 'Bubble the gas into this' : o.length === 1 ? o[0].t : o.length ? `Use ${h.n.toLowerCase()} on it` : bare(t)[0].t }; }
    if (a.type === 'door') return { t: cap1(a.door.name), s: '', a: far ? 'Walk to it' : `Go to ${a.door.name}` };
    if (a.type === 'sink') return { t: 'Sink', s: h && h.ves ? '' : 'Bring glassware here to empty and rinse it', a: h && h.ves ? 'Empty and rinse' : '' };
    if (a.type === 'surf') return h ? { t: cap1(a.s.name), s: '', a: far ? 'Walk to it' : `Put ${h.n.toLowerCase()} here` } : null;
  }
  const tag = $('#tag'), ring = new T.Mesh(new T.RingGeometry(0.93, 1.06, 48), W.basic({ color: 0xc9e265, transparent: true, opacity: 0.95, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 7; ring.visible = false; scene.add(ring);
  function hover() {
    if (busy || menuOpen || inFlame) { tag.hidden = true; ring.visible = false; aim = null; return; }
    if (!locked && (!mouseIn || dragging || W.coarse)) { tag.hidden = true; ring.visible = false; return; } aim = locked ? aimAt(0, 0) : aimAt(mx, my); showAim();
  }
  function showAim() {
    const i = describeAim(aim); ring.visible = !!(aim && (aim.type === 'live' || aim.type === 'shelf' || (aim.type === 'surf' && held())));
    if (ring.visible) { const d = aim.type === 'live' ? aim.it : aim.d || held(), r = Math.max(0.5, d.r) * 1.18; ring.scale.set(r, r, 1); ring.position.copy(aim.p).add(V(0, 0.05, 0)); }
    if (!i) { tag.hidden = true; return; } const html = `<b>${esc(i.t)}</b>${i.f ? ` <i>${fm(i.f)}</i>` : ''}${i.s ? `<span>${esc(i.s)}</span>` : ''}${i.a ? `<em>${W.coarse ? '' : '<kbd>Click</kbd> '}${esc(proper(i.a))}</em>` : ''}`; if (tag._h !== html) { tag.innerHTML = html; tag._h = html; } tag.hidden = false;
    const w = stage.clientWidth, hh = stage.clientHeight, x = locked ? w / 2 : (mx + 1) / 2 * w, y = locked ? hh / 2 : (1 - my) / 2 * hh; tag.style.transform = `translate(${Math.round(Math.min(w - tag.offsetWidth - 8, x + 20))}px, ${Math.round(Math.min(hh - tag.offsetHeight - 130, y + 16))}px)`;
  }

  /* ---------------- using what you point at ---------------- */
  let pending = null;
  // is something else on the bench in the way, seen from (a, c)?
  function hidden(a, c, p) {
    ro.set(a, camera.position.y, c); rd.set(p.x, p.y + 0.8, p.z).sub(ro); const d = rd.length(); rd.normalize();
    return items.some(i => { if (!i.placed || i.parent || i.kind === 'delivery') return false; const q = wpos(i); if (Math.hypot(q.x - p.x, q.z - p.z) < 0.1) return false; const b = box(i); if (p.x > b[0] && p.x < b[3] && p.z > b[2] && p.z < b[5]) return false; const t = hitBox(b, 0); return t > 0 && t < d - 0.5; });
  }
  // stand square in front of a thing, on the side nearest to you with a clear view
  function goto(p, h) {
    // things on a wall shelf are reached from the front, never from the end of the shelf
    const R = W.ROOM, sides = p.z > R.z1 - 7 ? [[0, -1]] : p.z < R.z0 + 7 ? [[0, 1]] : p.x < R.x0 + 7 ? [[1, 0]] : p.x > R.x1 - 7 ? [[-1, 0]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
    // tubes stand in a row: come to the front or the back of the row, never to its end, where one tube hides the others
    const row = items.find(i => i.placed && i.parent && (i.parent.kind === 'rack' || i.parent.kind === 'bath') && wpos(i).distanceTo(p) < 0.1), a0 = row && row.parent.g.rotation.y;
    let b = null, d = 1e9; (row ? [[Math.sin(a0), Math.cos(a0)], [-Math.sin(a0), -Math.cos(a0)]].concat(sides.map(q => q.concat(30))) : sides).forEach(([x, z, far]) => { for (let r = 9.2; r < 13; r += 0.6) { const a = p.x + x * r, c = p.z + z * r; if (!W.free(a, c)) continue; const q = Math.hypot(a - me.x, c - me.z) + r + (far || 0) + (hidden(a, c, p) ? 20 : 0); if (q < d) { d = q; b = [a, c]; } break; } });
    const eye = h ? p.clone().add(V(0, row ? h * 0.88 : Math.min(h, 4) * 0.5, 0)) : p; if (b) W.walkTo(b[0], b[1], 0.6, eye); else W.walkTo(p.x, p.z, 9, eye);
  }
  const near = a => a.dist <= REACH - 1.5;
  function use(a) {
    if (busy) return; if (inFlame) return stopHeat(); if (menuOpen) return closeMenu(); if (!a) return; const h = held();
    if (a.type === 'floor') return W.walkTo(a.p.x, a.p.z); if (a.type !== 'surf' || h) { if (!near(a)) { pending = a; goto(a.p); return; } }
    if (a.type === 'shelf') { if (h && h.d === a.d && a.d.type === 'chem') return putBack(); return fromShelf(a.d); }
    if (a.type === 'door') return W.leave(a.door.to);
    if (a.type === 'sink') { if (h && h.ves) return wash(h, a.sink); if (h && h.kind === 'funnel') { clean(h); return say('The funnel is clean, with new filter paper.'); } return toast('Hold a beaker, flask or tube to empty and rinse it here.'); }
    if (a.type === 'surf') { if (!h) return; return place(h, a.p, a.s); }
    const t = target = a.it; if (!items.includes(t)) return;
    if (linking) { const o = linking; if (t.ves && t !== o.link.from) { link(o, o.link.from, t); linking = null; say(`Gas from ${o.link.from.n} will now bubble into ${t.n}.`); snd('clink'); L.changed(); } else if (t === o.link.from) { unlink(o); const i = tray.indexOf(null); if (i >= 0) { tray[i] = o; o.placed = false; } else drop(o); linking = null; showHand(); say('The delivery tube is off again.'); } else toast(`Choose the vessel the gas should go into, or ${o.link.from.n} again to take the tube off.`); return; }
    let o = h ? options(h, t) : []; if (o.length) { if (!o.some(x => x.t.startsWith('Take')) && o.length > 1) o = o.concat(bare(t).slice(0, 1).filter(x => /^Take/.test(x.t))); } else o = bare(t);
    if (o.length === 1 && !(o[0].fn === closeMenu)) return o[0].fn(); if (o.length === 1) return toast(o[0].t + '.'); menu(h && options(h, t).length ? `${h.n} → ${t.n}` : t.n, o, L.choice && L.choice(h, t, o));
  }
  L.use = use; L.aimAt = aimAt;
  W.ticks.push(() => { if (pending && !W.isWalking()) { const a = pending; pending = null; a.dist = Math.hypot(a.p.x - me.x, a.p.z - me.z); if (near(a)) use(a); } return false; });

  /* ---------------- menu of choices ---------------- */
  const mEl = $('#choice'); let menuOpen = null, relock = false;
  function menu(title, list, rec) {
    menuOpen = list; relock = locked; if (locked) unlock(); tag.hidden = true;
    mEl.innerHTML = `<p>${esc(title)}</p>` + list.map((o, i) => `<button type="button" data-i="${i}"${o.t === rec ? ' class="rec"' : ''}><kbd>${i + 1}</kbd><span>${esc(o.t)}</span>${o.t === rec ? '<small>Guide</small>' : o.d ? `<small>${esc(o.d)}</small>` : ''}</button>`).join('') + '<button type="button" class="no" data-i="-1">Cancel</button>'; mEl.hidden = false; const f = mEl.querySelector('.rec') || mEl.querySelector('button'); if (f && !W.coarse) f.focus({ preventScroll: true });
  }
  function closeMenu() { if (!menuOpen) return; menuOpen = null; mEl.hidden = true; if (relock) lock(); relock = false; canvas.focus({ preventScroll: true }); }
  function choose(i) { const o = menuOpen && menuOpen[i]; if (!o) return closeMenu(); const r = relock; o.fn(); if (r && !menuOpen && bp.hidden) lock(); }
  mEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) choose(+b.dataset.i); });

  /* ---------------- notebook, messages ---------------- */
  const notes = L.notes = []; const seen = $('#seen'), toastEl = $('#toast'); let seenT = 0, toastT = 0;
  // add to a note that is still going on: keep only the last temperature, and run colour changes together
  function joined(old, now) {
    let a = old.split(/; (?:then )?/), b = now.split('; '); if (b.some(s => /^the (mixture|liquid) (warms|cools) to/.test(s))) a = a.filter(s => !/^the (mixture|liquid) (warms|cools) to/.test(s));
    b = b.filter(s => { const m = /^(the .+? turns from .+? to )(.+)$/.exec(s), i = m ? a.findIndex(q => q.startsWith(m[1])) : -1; if (i >= 0) { if (!a[i].endsWith(m[2])) a[i] = a[i].replace(', then ', ', ') + ', then ' + m[2]; return false; } return !a.includes(s); });
    return a.concat(b).join('; ');
  }
  // names in the middle of a sentence keep their capitals: copper(II), DCPIP, solution X
  function proper(a) { return a.replace(/\b(solution|food) x\b/i, '$1 X').replace(/\((ii|iii|iv|vii)\)/g, m => m.toUpperCase()).replace(/\bbenedict's/g, "Benedict's").replace(/\bdcpip\b/g, 'DCPIP').replace(/\bph (\d)/g, 'pH $1'); }
  function note(a, see, why, prev) {
    a = proper(a);
    if (L.quiet && L.quiet()) why = (why || []).filter(w => w.eq);      // a guide is about to ask about it
    let n = prev; if (n) { n.see = joined(n.see, see); n.why = n.why.concat(why || []); } else { n = { a, see, why: why || [] }; notes.unshift(n); if (notes.length > 80) notes.pop(); }
    show(a, see, why); drawNotes(); L.changed(); return n;
  }
  const whyH = why => (why || []).filter(w => w.eq || w.w).map(w => `<li>${w.eq ? `<b>${fm(w.eq)}</b>` : ''}${w.w ? `<span>${esc(/^pH/.test(w.w) ? w.w : cap1(w.w))}</span>` : ''}</li>`).join('');
  function show(a, see, why) { const l = whyH((why || []).slice(0, 2)); seen.innerHTML = `<small>${esc(a)}</small><strong>${esc(cap1(see))}</strong>${l ? `<ul>${l}</ul>` : ''}`; seen.hidden = false; clearTimeout(seenT); seenT = setTimeout(() => { seen.hidden = true; }, 9000); }
  function drawNotes() { $('#noteN').textContent = notes.length || ''; $('#notes ol').innerHTML = notes.map(n => `<li><small>${esc(n.a)}</small><strong>${esc(cap1(n.see))}</strong>${whyH(n.why) ? `<ul>${whyH(n.why)}</ul>` : ''}</li>`).join('') || '<li class="none">What you do and what you see is written here, in the words a mark scheme uses.</li>'; }
  function toast(s, k) { s = proper(s); toastEl.textContent = s; toastEl.className = 'toast ' + (k || ''); toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, Math.max(3200, s.length * 60)); }
  const say = (s, k) => toast(s, k || 'ok'); L.toast = toast; L.note = note;
  function hint() { const h = $('#hint'); h.hidden = !inFlame && !linking; h.textContent = inFlame ? `${W.coarse ? 'Tap' : 'Click'} to take ${inFlame.it.n} out of the flame` : linking ? 'Now choose the vessel the gas should bubble into' : ''; }

  /* ---------------- the tray ---------------- */
  const tEl = $('#tray');
  function drawTray() {
    const h = held(); tEl.innerHTML = tray.map((it, i) => `<button type="button" class="slot${i === sel ? ' on' : ''}${it && it.id === L.want && i !== sel ? ' want' : ''}" data-i="${i}" aria-pressed="${i === sel}" aria-label="Slot ${i + 1}: ${it ? esc(it.n) : 'empty'}" title="${it ? esc(it.n) : 'Empty'}">${it ? `<img src="${K.icon(it.d)}" alt="" width="52" height="52"><small>${it.d.type === 'chem' && it.d.f ? fm(it.d.f) : esc(it.n)}</small>` : ''}<kbd>${i + 1}</kbd></button>`).join('');
    $('#heldN').innerHTML = h ? `<b>${esc(h.n)}</b>${X.status && X.status(h) ? ` <span>${esc(X.status(h))}</span>` : h.ves ? ` <span>${esc(contents(h))}</span>` : h.kind === 'loop' ? ` <span>${h.sample && !h.cleanAsk ? 'with ' + esc(proper(h.sample.toLowerCase())) : h.clean ? (h.acid ? 'clean and wet with acid' : 'clean') : h.acid ? 'wet with acid' : 'needs cleaning'}</span>` : ''}` : 'Your hands are free'; $('#bBack').hidden = !h;
  }
  tEl.addEventListener('click', e => { const b = e.target.closest('.slot'); if (b) L.select(+b.dataset.i); });
  $('#bBack').addEventListener('click', putBack);

  /* ---------------- name labels on what you have put out ---------------- */
  const lEl = $('#labels'), labs = []; const pv = new T.Vector3(); L.labels = true;
  W.after.push(() => {
    let n = 0; const w = stage.clientWidth, h = stage.clientHeight;
    if (L.labels && !busy) for (const it of items) {
      if (!it.placed || it.d.type === 'chem' || it.kind === 'delivery' || lit(it) || it.slots && it.slots.some(Boolean)) continue; pv.copy(wpos(it, it.funnel ? it.h + 1.6 : it.h + 0.25)); const d = Math.hypot(pv.x - me.x, pv.z - me.z); if (d > 15 || n > 11) continue; pv.project(camera); if (pv.z > 1 || Math.abs(pv.x) > 1 || Math.abs(pv.y) > 1) continue;
      let e = labs[n]; if (!e) { e = D.createElement('span'); lEl.appendChild(e); labs.push(e); } const t = it.parent && it.parent.kind === 'rack' ? it.n.replace(/^\D+/, '') : it.n; if (e.textContent !== t) e.textContent = t; e.style.transform = `translate(-50%,-100%) translate(${((pv.x + 1) / 2 * w).toFixed(1)}px,${((1 - pv.y) / 2 * h).toFixed(1)}px)`; e.hidden = false; n++;
    }
    for (let i = n; i < labs.length; i++) labs[i].hidden = true; hover();
  });

  /* ---------------- leading you to things ---------------- */
  // marker: an arrow over the thing, a trail on the floor and an arrow at the edge of the screen when it is out of sight
  const cone = new T.Group(); (() => { const P = W.Parts(); P.lathe([[0, 0], [0.07, 0.03], [0.43, 0.66], [0.44, 0.74], [0.38, 0.8], [0, 0.82]], 0, 0, 0, 0xb9dc3a, 'satin', 28); P.mesh(cone, false); })(); cone.visible = false; scene.add(cone);
  const DOT = 46, trail = new T.InstancedMesh(new T.CircleGeometry(0.34, 18), W.basic({ color: 0xa8d22f, transparent: true, opacity: 0.85, depthWrite: false }), DOT); trail.frustumCulled = false; trail.renderOrder = 2; trail.visible = false; scene.add(trail);
  let find = null, tx = 1e9, tz = 1e9, live = 0; const edge = $('#edge');
  L.find = function (f, name) { find = f ? { f, name } : null; tx = 1e9; live = performance.now() + 7000; W.kick(); if (!f) { cone.visible = trail.visible = false; edge.hidden = true; } };
  // where is it now? { p, tray }
  function whereIs(f) {
    if (typeof f === 'function') return f(); if (f && f.x != null) return { p: f }; const i = tray.findIndex(t => t && t.id === f); if (i >= 0) return { tray: i }; const pl = items.filter(t => t.placed && t.id === f).sort((a, b) => wpos(a).distanceTo(camera.position) - wpos(b).distanceTo(camera.position))[0]; if (pl) return { p: wpos(pl), h: pl.h + (lit(pl) ? 3.4 : 0), placed: true };
    const H = K.HOME[f]; if (!H) return null; const q = H.slice().sort((a, b) => a.p.distanceTo(camera.position) - b.p.distanceTo(camera.position))[0]; return { p: q.p, h: K.by[f].h };
  }
  L.whereIs = whereIs; L.goTo = () => { const w = find && whereIs(find.f); if (w && w.p) goto(w.p, w.h); };
  W.ticks.push((dt, now) => {
    const w = find && whereIs(find.f), on = !!(w && w.p); cone.visible = on; if (!on) { trail.visible = false; return false; }
    const d = Math.hypot(w.p.x - me.x, w.p.z - me.z), b = Math.min(1.35, Math.max(0.7, d / 26)); cone.scale.setScalar(b); cone.position.set(w.p.x, w.p.y + (w.h || 1) + 0.4 + Math.abs(Math.sin(now / 330)) * 0.55, w.p.z); cone.rotation.y = now / 700;
    if (Math.hypot(me.x - tx, me.z - tz) > 2.2) { tx = me.x; tz = me.z; live = Math.max(live, now + 7000); const r = d > 13 ? W.route(w.p.x, w.p.z, 9) : []; let n = 0, ax = me.x, az = me.z, left = 2.4; for (const p of r) { const l = Math.hypot(p.x - ax, p.z - az); let s = left; while (s < l && n < DOT) { trail.setMatrixAt(n++, W.mat4(ax + (p.x - ax) * s / l, 0.06, az + (p.z - az) * s / l, -Math.PI / 2)); s += 2.1; } left = s - l; ax = p.x; az = p.z; } trail.count = n; trail.instanceMatrix.needsUpdate = true; trail.visible = n > 0; }
    return now < live;
  });
  W.after.push(() => {
    const w = find && whereIs(find.f); if (!w || !w.p) { edge.hidden = true; return; } pv.set(w.p.x, w.p.y + 1.5, w.p.z).project(camera); const beh = pv.z > 1, W1 = stage.clientWidth, H1 = stage.clientHeight; if (!beh && Math.abs(pv.x) < 0.94 && Math.abs(pv.y) < 0.94) { edge.hidden = true; return; }
    const a = W.angD(me.yaw, Math.atan2(-(w.p.x - me.x), -(w.p.z - me.z))), left = a > 0; edge.hidden = false; edge.className = 'edge ' + (left ? 'l' : 'r'); edge.innerHTML = `${left ? '<i>←</i> ' : ''}${esc(find.name || 'this way')}${left ? '' : ' <i>→</i>'}`; edge.style.top = Math.round(H1 * 0.42) + 'px'; void W1;
  });

  /* ---------------- looking and walking: mouse, keys, touch ---------------- */
  let dragging = false, down = null; const SENS = 0.0023;
  const lock = L.lock = () => { if (W.coarse || !canvas.requestPointerLock) return; try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* drag to look instead */ } };
  const unlock = () => { if (D.pointerLockElement) D.exitPointerLock(); };
  D.addEventListener('pointerlockchange', () => { locked = D.pointerLockElement === canvas; if (locked && (menuOpen || !bp.hidden || D.querySelector('dialog[open]'))) return D.exitPointerLock(); stage.classList.toggle('locked', locked); if (!locked) { for (const k in W.keys) W.keys[k] = 0; } W.kick(); });
  D.addEventListener('mousemove', e => { if (!locked) return; const k = SENS / me.zoom; W.lookBy(clamp(e.movementX, -160, 160) * k, clamp(e.movementY, -160, 160) * k * 0.9); });
  const setM = e => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = 1 - (e.clientY - r.top) / r.height * 2; };
  const touches = new Map(); let pinch = 0, z0 = 1;
  canvas.addEventListener('pointerdown', e => { canvas.focus({ preventScroll: true }); if (locked) { if (e.button === 0) use(aimAt(0, 0)); return; } setM(e); touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); down = { x: e.clientX, y: e.clientY, m: 0, t: performance.now() }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } if (touches.size === 2) { const [a, b] = [...touches.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); z0 = W.zoomTo; } });
  canvas.addEventListener('pointermove', e => {
    if (locked) return; mouseIn = e.pointerType === 'mouse'; setM(e); const p = touches.get(e.pointerId); if (!p) { W.kick(60); return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (touches.size === 2) { const [a, b] = [...touches.values()]; W.zoomTo = clamp(z0 * Math.hypot(a.x - b.x, a.y - b.y) / Math.max(20, pinch), 1, 3); down = null; W.kick(); return; } if (!down) return; down.m += Math.abs(dx) + Math.abs(dy);
    if (down.m > 7) { dragging = true; pending = null; const k = (e.pointerType === 'mouse' ? 0.0034 : 0.0046) / me.zoom; W.lookBy(dx * k, dy * k * 0.9); }
  });
  const upP = e => { touches.delete(e.pointerId); const d = down; if (!locked && d && d.m <= 7 && e.type === 'pointerup' && e.button === 0) { setM(e); use(aimAt(mx, my)); } if (!touches.size) { down = null; dragging = false; } W.kick(); };
  canvas.addEventListener('pointerup', upP); canvas.addEventListener('pointercancel', upP); canvas.addEventListener('pointerleave', () => { mouseIn = false; tag.hidden = true; ring.visible = false; W.kick(); });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  let wheelT = 0; canvas.addEventListener('wheel', e => { e.preventDefault(); const n = performance.now(); if (e.ctrlKey || e.shiftKey || !tray.some(Boolean)) { W.zoomTo = clamp(W.zoomTo * (e.deltaY < 0 ? 1.15 : 0.87), 1, 3); W.kick(); return; } if (n - wheelT < 90 || Math.abs(e.deltaY) < 4) return; wheelT = n; L.select((sel + (e.deltaY > 0 ? 1 : SLOTS - 1)) % SLOTS); }, { passive: false });
  const KEY = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr', ShiftLeft: 'run', ShiftRight: 'run' };
  D.addEventListener('keydown', e => {
    if (D.querySelector('dialog[open]') || e.target.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return; const n = /^Digit([1-9])$/.exec(e.code); if (menuOpen) { if (n) { e.preventDefault(); choose(+n[1] - 1); } if (e.code === 'Escape') closeMenu(); return; }
    if (n && +n[1] <= SLOTS) return L.select(+n[1] - 1); if (KEY[e.code]) { if (e.target.closest('button, a, summary') && /^Arrow/.test(e.code) === false && e.target !== canvas) { /* walking still works */ } W.keys[KEY[e.code]] = 1; pending = null; e.preventDefault(); W.kick(); return; }
    if (e.repeat && /^(Key[EQL]|Space)$/.test(e.code)) return e.preventDefault();
    if (e.code === 'KeyE' || (e.code === 'Space' && e.target === canvas)) { e.preventDefault(); if (inFlame) stopHeat(); else use(locked || !mouseIn ? aimAt(0, 0) : aimAt(mx, my)); } if (e.code === 'KeyQ') putBack(); if (e.code === 'KeyZ' && !e.repeat) { W.zoomTo = W.zoomTo > 1.1 ? 1 : 2; W.kick(); } if (e.code === 'KeyL') L.lights(); if (!e.repeat && L.keys && L.keys[e.code]) { e.preventDefault(); L.keys[e.code](); }
  });
  D.addEventListener('keyup', e => { if (KEY[e.code]) { W.keys[KEY[e.code]] = 0; W.kick(); } }); window.addEventListener('blur', () => { for (const k in W.keys) W.keys[k] = 0; });
  // thumb stick
  const stick = $('#stick'), knob = $('#stick i'); let sid = null; const mv = e => { const r = stick.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } W.joy.x = Math.abs(x) < 0.14 ? 0 : x; W.joy.y = Math.abs(y) < 0.14 ? 0 : -y; knob.style.transform = `translate(${x * R * 0.55}px, ${y * R * 0.55}px)`; pending = null; W.kick(); };
  stick.addEventListener('pointerdown', e => { sid = e.pointerId; stick.setPointerCapture(sid); mv(e); e.preventDefault(); }); stick.addEventListener('pointermove', e => { if (e.pointerId === sid) mv(e); }); ['pointerup', 'pointercancel'].forEach(n => stick.addEventListener(n, () => { sid = null; W.joy.x = W.joy.y = 0; knob.style.transform = ''; W.kick(); }));

  /* ---------------- for the guides ---------------- */
  const subs = []; L.on = f => subs.push(f); let chT = 0; L.changed = () => { if (chT) return; chT = setTimeout(() => { chT = 0; if (!busy) drawTray(); subs.forEach(f => f()); }, 30); };
  L.has = id => items.some(i => i.id === id); L.out = id => items.some(i => i.id === id && i.placed); L.all = id => items.filter(i => i.id === id); L.lit = lit; L.wpos = wpos; L.isBusy = () => busy; L.heating = () => inFlame; L.finding = () => find && whereIs(find.f); L.locked = () => locked; L.unlock = unlock; L.gases = gases; L.under = under;
  L.act = { create, settle, put, place, inRack, options, bare, pick, fromShelf, setBunsen, openBurette, runBu, change, wash };
  if (window.LAB_EXTRA) X = window.LAB_EXTRA({ L, W, K, C, T, items, tray, op, act, note, toast, say, settle, lift, pour, toolTo, wait, tween, wpos, mouth, fizz, flash, room, clean, closeMenu, showMass, under, lit, heatOf, heatEp, report, bubble, held, snd, esc, unlock, change, showHand, bathOf, flowEnd, rgt, fwd });
  // the balance follows what you add to a beaker standing on it
  L.on(() => items.forEach(b => { if (b.kind === 'balance' && b.on) showMass(b); }));
  let rs = 0; window.addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const h = held(); if (h && !h.out && !busy) pose(h); W.kick(); }, 150); });
  drawTray(); drawNotes();
})();
