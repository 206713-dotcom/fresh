/* Fresh · Build with AI: draws the block world (three.js, practical/vendor). World.open(canvas, holder) gives
   { set({thing, place, time, friend}), still(), stop() }. Blocks that change fly off or drop in; the rest stay.
   It draws only while on the screen, stands still for reduced motion, and lowers its pixels on a slow device. */
(function () {
  'use strict';
  const T = () => window.THREE, B = window.BLOCKS, still = matchMedia('(prefers-reduced-motion: reduce)');
  const SKY = {   // sun colour and strength, sky and ground light, fog, where the sun stands
    sunset: { sun: '#ffc48a', s: 1.9, up: '#b8c9d6', down: '#7a5a4a', h: .75, fog: '#86a08a', at: [-26, 24, 22], stars: .25 },
    night: { sun: '#a9c4ff', s: .75, up: '#6d86c4', down: '#2a2740', h: .62, fog: '#1c3a4a', at: [-18, 34, 16], stars: 1 },
    morning: { sun: '#fff0d2', s: 1.45, up: '#cfe8ee', down: '#8f9a70', h: .72, fog: '#b9d8cf', at: [22, 34, 24], stars: 0 },
  };
  let geo = null, box = null; const cube = () => box = box || new (T().BoxGeometry)(1, 1, 1);   // plain cubes for the islands far behind
  function brick() {   // a cube with its edges taken off, so that each block catches the light
    if (geo) return geo; const THREE = T(), b = .07, h = .5, p = [], q = h - b, tri = (a, c, d) => p.push(...a, ...c, ...d), quad = (a, c, d, e) => { tri(a, c, d); tri(a, d, e); };
    const ax = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], v = (i, a, b2, c) => { const o = [0, 0, 0]; o[i[0]] = a; o[i[1]] = b2; o[i[2]] = c; return o; };
    for (const i of ax) for (const s of [1, -1]) { const f = [v(i, s * h, -q, -q), v(i, s * h, q, -q), v(i, s * h, q, q), v(i, s * h, -q, q)]; s > 0 ? quad(...f) : quad(f[3], f[2], f[1], f[0]); }
    for (const i of ax) for (const s of [1, -1]) for (const t of [1, -1]) { const f = [v(i, s * h, t * q, -q), v(i, s * q, t * h, -q), v(i, s * q, t * h, q), v(i, s * h, t * q, q)]; s * t > 0 ? quad(...f) : quad(f[3], f[2], f[1], f[0]); }
    for (const a of [1, -1]) for (const c of [1, -1]) for (const d of [1, -1]) { const f = [[a * h, c * q, d * q], [a * q, c * h, d * q], [a * q, c * q, d * h]]; a * c * d > 0 ? tri(...f) : tri(f[2], f[1], f[0]); }
    geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.computeVertexNormals(); return geo;
  }
  function mats() { const THREE = T(); return { solid: new THREE.MeshLambertMaterial(), glow: new THREE.MeshBasicMaterial({ fog: false, toneMapped: false }) }; }
  function fixed(map, mat, far) {   // blocks that never change: one mesh each for plain and lit
    const THREE = T(), g = new THREE.Group(), all = B.shell(map), M = new THREE.Matrix4(), C = new THREE.Color();
    for (const lit of [0, 1]) { const list = all.filter((b) => b.g === lit); if (!list.length) continue; const mesh = new THREE.InstancedMesh(far ? cube() : brick(), lit ? mat.glow : mat.solid, list.length); mesh.frustumCulled = false; list.forEach((b, i) => { mesh.setMatrixAt(i, M.makeTranslation(b.x, b.y, b.z)); mesh.setColorAt(i, C.set(b.c).convertSRGBToLinear().multiplyScalar(b.dark)); }); mesh.castShadow = mesh.receiveShadow = !lit; g.add(mesh); }
    return g;
  }
  const halo = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,214,140,.85)'); g.addColorStop(.35, 'rgba(255,190,110,.26)'); g.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new (T().CanvasTexture)(c); };
  const bounce = (t) => { if (t >= 1) return 1; const s = 1.35; t -= 1; return 1 + t * t * ((s + 1) * t + s); };

  function open(canvas, holder, opt = {}) {
    const THREE = T(), touch = !opt.still && matchMedia('(pointer: coarse)').matches, tint = new Map(), dye = (c) => tint.get(c) || tint.set(c, new (T().Color)(c).convertSRGBToLinear()).get(c); if (!THREE) return null; let R, tick = 0;   // each colour is worked out once
    try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.still }); } catch { return null; }
    R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
    const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 400), mat = mats(), sun = new THREE.DirectionalLight('#fff', 1), sky = new THREE.HemisphereLight('#fff', '#888', 1), lamp = new THREE.PointLight('#ffb866', 0, 26, 1.6);
    S.fog = opt.still ? null : new THREE.Fog('#86a08a', 95, 330); sun.castShadow = true; sun.shadow.mapSize.setScalar(touch ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 30, bottom: -20, near: 1, far: 110 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; lamp.position.set(0, 7, 8); S.add(sun, sun.target, sky, lamp);
    const world = new THREE.Group(); S.add(world);
    const MAX = 9000, solid = new THREE.InstancedMesh(brick(), mat.solid, MAX), glow = new THREE.InstancedMesh(brick(), mat.glow, 900); for (const m of [solid, glow]) { m.setColorAt(0, new THREE.Color()); m.count = 0; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); world.add(m); } solid.castShadow = solid.receiveShadow = true;
    const M = new THREE.Matrix4(), C = new THREE.Color(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Z = new THREE.Vector3();
    let now = [], going = null, state = {}, light = { ...SKY.sunset }, lights = [], friend = null, clouds = [], isles = [], stars = null, t0 = 0;
    const tex = halo(), haloMat = new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false });

    if (!opt.still) {
      [['meadow', 5, 3, -28, 3, -78], ['snow', 6, 5, 52, 24, -96], ['desert', 4, 9, 34, -16, -46], ['sweets', 4, 2, -30, -20, -40], ['moon', 5, 6, 8, 34, -120], ['meadow', 7, 8, -96, -4, -120]].forEach(([p, r, seed, x, y, z], i) => { const g = fixed(B.islet(p, r, seed), mat, true); g.traverse((o) => { o.castShadow = o.receiveShadow = false; }); g.position.set(x, y, z); g.userData = { y, a: i * 1.7 }; S.add(g); isles.push(g); });
      const puff = new THREE.MeshLambertMaterial({ color: '#fff3e2' }); for (let i = 0; i < 6; i++) { const g = new THREE.Group(); [[0, 0, 0, 7, 2, 3], [1, 1.6, 0, 4, 2, 2.4], [-2.6, .8, .5, 3, 1.6, 2], [3.4, .4, -.4, 3, 1.2, 2]].forEach(([x, y, z, a, b, c]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), puff); m.position.set(x, y, z); g.add(m); }); g.userData = { x: -60 + i * 24, y: [-24, 30, -21, 36, -27, 42][i], z: [6, -34, 14, -50, 2, -70][i], v: .5 + (i % 3) * .25 }; S.add(g); clouds.push(g); }
      const p = []; for (let i = 0; i < 420; i++) { const a = i * 2.399, y = -130 + (i * 37 % 100) * 2; p.push(Math.cos(a) * 180, y, -Math.abs(Math.sin(a)) * 150 - 60); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); stars = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff4d6', size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); S.add(stars);
    }

    function write(list, place) {   // place(b, i): sets P, Q and Z for a block, or returns false to leave it out
      let a = 0, g = 0;
      for (const b of list) { if (place(b) === false) continue; M.compose(P, Q, Z); const m = b.g ? glow : solid, i = b.g ? g++ : a++; if (i >= (b.g ? 900 : MAX)) continue; m.setMatrixAt(i, M); m.setColorAt(i, C.copy(dye(b.c)).multiplyScalar(b.dark)); }
      solid.count = Math.min(a, MAX); glow.count = Math.min(g, 900); for (const m of [solid, glow]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } if (!going || !(tick++ % 3)) R.shadowMap.needsUpdate = true;   // while blocks fly, every third picture is enough
    }
    const rest = () => write(now, (b) => { P.set(b.x, b.y, b.z); Q.identity(); Z.setScalar(1); });
    function change(next, first) {
      const old = new Map(now.map((b) => [b.key + b.c, b])), keep = [], add = []; for (const b of next) (old.delete(b.key + b.c) ? keep : add).push(b); const drop = [...old.values()];
      now = next; for (const b of add) { b.t = (first ? .012 : .008) * ((b.y + 12) * 1.6) + Math.random() * .22 + (first ? 0 : .18) + Math.hypot(b.x, b.z) * .012; b.r = (Math.random() - .5) * 5; } for (const b of drop) { b.t = Math.random() * .2 + (24 - b.y) * .004; b.vx = b.x * .35 + (Math.random() - .5) * 9; b.vz = b.z * .35 + (Math.random() - .5) * 9; b.r = (Math.random() - .5) * 9; }
      going = { all: [...keep, ...add, ...drop], add: new Set(add), drop: new Set(drop), at: 0 }; t0 = 0;
      for (const s of lights) world.remove(s); lights = now.filter((b) => b.g && b.y > 1).filter((b, i, l) => i % Math.max(1, Math.ceil(l.length / 14)) === 0).map((b) => { const s = new THREE.Sprite(haloMat); s.position.set(b.x, b.y, b.z + .6); s.scale.setScalar(6); world.add(s); return s; });
    }
    function step(dt) {
      if (!going) return; going.at += dt; const t = going.at; let busy = false;
      write(going.all, (b) => {
        if (going.add.has(b)) { const u = Math.min(1, (t - b.t) / .62); if (u < 1) busy = true; if (u <= 0) return false; const e = bounce(u); P.set(b.x, b.y + (1 - e) * 13, b.z); Q.setFromEuler(E.set(b.r * (1 - u) * .5, b.r * (1 - u), 0)); Z.setScalar(Math.min(1, u * 2.4)); }
        else if (going.drop.has(b)) { const u = (t - b.t) / .75; if (u < 1) busy = true; if (u >= 1) return false; const v = Math.max(0, u); P.set(b.x + b.vx * v, b.y + 9 * v - 26 * v * v, b.z + b.vz * v); Q.setFromEuler(E.set(b.r * v, b.r * v, 0)); Z.setScalar(1 - v * v); }
        else { P.set(b.x, b.y, b.z); Q.identity(); Z.setScalar(1); }
      });
      if (!busy) { going = null; rest(); }
    }
    function setFriend(name) { if (friend) { friend.out = 1; const f = friend; S.remove(f.g); } friend = null; if (!name || name === 'none') return; const f = B.fly(name), g = new THREE.Group(), body = fixed(f.body, mat); g.add(body); const wings = []; if (f.wing.size) for (const s of [1, -1]) { const w = fixed(f.wing, mat), piv = new THREE.Group(); w.scale.z = 1; piv.add(w); piv.position.set(0, name === 'dragon' ? 2 : -1, s * (name === 'dragon' ? 1 : 3)); if (s < 0) { w.rotation.x = Math.PI; w.scale.x = 1; } g.add(piv); wings.push([piv, s]); } g.traverse((o) => { o.castShadow = false; }); g.scale.setScalar(.001); S.add(g); friend = { g, wings, name, a: 2.1, s: 0 }; }

    /* the camera: drag turns the island, and it turns slowly by itself */
    let yaw = opt.yaw ?? .62, pull = 0, wide = true, W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, touch ? 1.5 : 1.75), time = 0, spin = 0;
    function size() {
      const r = holder.getBoundingClientRect(); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height)); R.setPixelRatio(opt.still ? 2 : dpr); R.setSize(W, H, false); wide = W / H > 1.05 && W > 760; cam.aspect = W / H; const f = opt.frame || (wide ? [-.225, .02, Math.max(92, 122 - W * .012)] : [0, W > 700 ? -.265 : -.3, W > 700 ? 138 : Math.min(230, 98 * Math.max(1, H / W * .82))]);
      cam.setViewOffset(W, H, Math.round(W * f[0]), Math.round(H * f[1]), W, H); cam.userData.d = f[2]; if (S.fog) { S.fog.near = f[2]; S.fog.far = f[2] + 235; }   /* the island itself stays clear of the mist */ cam.updateProjectionMatrix(); for (const g of isles) g.visible = wide;   // behind the words on a phone
    }
    function look() { const d = cam.userData.d, y = yaw + pull + (still.matches || opt.still ? 0 : Math.sin(time * .11) * .3); cam.position.set(Math.sin(y) * d * .94, 30 * d / 100 + 5, Math.cos(y) * d * .94); cam.lookAt(0, opt.aim ?? 4.5, 0); }
    function mood(k) { const a = SKY[state.time] || SKY.sunset, mix = (o, n, p) => { o[p].lerp(C.set(n).convertSRGBToLinear(), k); }; mix(sun, a.sun, 'color'); mix(sky, a.up, 'color'); mix(sky, a.down, 'groundColor'); if (S.fog) S.fog.color.lerp(C.set(a.fog).convertSRGBToLinear(), k); for (const [p, v] of [['s', a.s], ['h', a.h], ['stars', a.stars]]) light[p] += (v - light[p]) * k; sun.intensity = light.s; sky.intensity = light.h; sun.position.lerp(P.set(...a.at), k); const n = state.time === 'night' ? 1 : state.time === 'sunset' ? .45 : .05; lamp.intensity += (n * 1.7 - lamp.intensity) * k; haloMat.opacity += (n * .85 - haloMat.opacity) * k; if (stars) stars.material.opacity = light.stars; if (k === 1 || Math.abs(light.s - a.s) > .02) R.shadowMap.needsUpdate = true; }
    function move(dt) {
      time += dt; for (const g of isles) g.position.y = g.userData.y + Math.sin(time * .4 + g.userData.a) * .8; for (const c of clouds) { const u = c.userData; u.x += u.v * dt; if (u.x > 85) u.x = -85; c.position.set(u.x, u.y, u.z); P.copy(c.position).project(cam); const q = wide ? (P.x + .02) * 5 : (-P.y - .3) * 5; c.scale.setScalar(Math.max(.001, Math.min(1, q))); }   // never behind the words
      if (!opt.still) world.position.y = Math.sin(time * .6) * .35; if (spin) { pull += spin * dt; spin *= Math.pow(.05, dt); if (Math.abs(spin) < .01) spin = 0; }
      if (friend) { const f = friend; f.a += dt * (f.name === 'balloon' ? .1 : .24); f.s += (1 - f.s) * Math.min(1, dt * 3); f.g.scale.setScalar(.55 * f.s + .001); const r = wide && W > 1300 ? 18 : 14.5, y = wide ? { dragon: 20, whale: 17, balloon: 19, ufo: 24 }[f.name] : 11; /* clear of the words */ f.g.position.set(Math.cos(f.a) * r, y + Math.sin(time * 1.1) * .9, Math.sin(f.a) * r); f.g.rotation.set(0, f.name === 'ufo' ? time : f.name === 'balloon' ? time * .1 : -f.a - Math.PI / 2, 0); for (const [w, s] of f.wings) w.rotation.x = -s * (f.name === 'dragon' ? .15 + Math.sin(time * 5) * .55 : Math.sin(time * 1.6) * .3); }
    }
    /* the loop */
    let raf = 0, last = 0, seen = true, slow = 0, dead = false;
    function draw(ts) { raf = 0; if (dead) return; if (last && ts - last < 10) { raf = requestAnimationFrame(draw); return; } const dt = Math.min(.05, last ? (ts - last) / 1000 : .016), real = last ? ts - last : 16; last = ts; step(dt); mood(Math.min(1, dt * 3)); move(dt); look(); R.render(S, cam); if (real > 34 && real < 400) { if (++slow > 12 && dpr > .8) { dpr = Math.max(.8, dpr * .78); slow = 0; size(); } } else slow = Math.max(0, slow - .5); if (seen && !document.hidden && !still.matches) raf = requestAnimationFrame(draw); }
    const wake = () => { last = 0; if (!raf && seen && !dead) raf = requestAnimationFrame(draw); };
    const once = () => { if (going) { going = null; rest(); } mood(1); move(0); if (friend) friend.s = 1; move(0); look(); R.render(S, cam); };
    size(); const ro = new ResizeObserver(() => { size(); still.matches || opt.still ? once() : wake(); }); ro.observe(holder); const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake(); }); if (!opt.still) io.observe(holder); const vis = () => { if (!document.hidden) wake(); }; document.addEventListener('visibilitychange', vis);
    let drag = null; if (!opt.still) { holder.addEventListener('pointerdown', (e) => { if (e.target.closest('a, button, .bw-sentence')) return; drag = { x: e.clientX, t: performance.now() }; }); addEventListener('pointermove', (e) => { if (!drag) return; const d = e.clientX - drag.x, t = performance.now(); pull -= d * .006; spin = -d * .006 / Math.max(.008, (t - drag.t) / 1000); spin = Math.max(-3, Math.min(3, spin)); drag = { x: e.clientX, t }; if (still.matches) once(); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { drag = null; }); }
    function set(s) { const n = { ...state, ...s }, first = !now.length; if (first || n.thing !== state.thing || n.place !== state.place) change(B.shell(B.make(n.thing, n.place, opt)), first); if (n.friend !== state.friend) setFriend(n.friend); state = n; if (first) mood(1); still.matches || opt.still ? once() : wake(); }
    return { set, once, step, canvas, tick(dt) { step(dt); mood(Math.min(1, dt * 3)); move(dt); look(); R.render(S, cam); }, stop() { dead = true; ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); R.dispose(); } };
  }
  window.World = { open };
})();
