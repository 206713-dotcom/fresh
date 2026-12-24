/* DT Graphics' first picture: a carton on a cutting mat, in window light, drawn live with three.js (the copy Blueprint uses). It arrives as a
   flat net, plain side up with its fold lines marked, folds panel by panel, stands up and shuts, and the print comes round to the front.
   One number, `f`, runs from 0, flat, to 1, folded: drag across the picture and it opens or folds under your finger; let go and it goes
   the rest of the way; a tap does the same. The net is the one in the parts list below it (glue tab, front, side, back, side; lid and
   base on the back), so every flap lands where it would in card. Sizes are centimetres.
   Light on the device: 30 frames a second at most, nothing while it is off the screen or the tab is hidden, fewer pixels if it is slow,
   and one still picture for people who ask for less motion. DTNetHero.mount(host) → stop(). host is .wow-scene, holding canvas.net-gl. */
(function () {
  'use strict';
  const BW = 9, BD = 5.5, BH = 13, TK = 1.9, DF = 3.6, GT = 1.3, LD = BD - .16;   // the carton: width, depth, height; tuck, dust flap, glue tab; the lid, a hair short so its tuck goes inside the front
  const X0 = -BD - BW - GT - .3, X1 = BW + BD + .3, Z0 = -BH - BD - TK - .3, Z1 = BD + TK + .3;   // the net's own ground: x across, z towards the eye
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), S = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k, R90 = Math.PI / 2;
  function mount(host) {
    const T = window.THREE, canvas = host.querySelector('canvas.net-gl'), wow = host.parentElement, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let R; try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' }); } catch (e) { host.classList.add('no-gl'); return () => { }; }
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5), slow = 0; R.setPixelRatio(dpr); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 10, 500), C = h => new T.Color(h).convertSRGBToLinear(), M = (color, o) => new T.MeshStandardMaterial(Object.assign({ color: C(color), roughness: .7, metalness: 0 }, o));
    const tex = (c, rep) => { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep); } return t; };
    const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); return o; };

    /* the mat, without end */
    const GREEN = new T.Color(0x0e4f41); scene.background = GREEN; scene.fog = new T.Fog(GREEN, 80, 200);
    const mat = mesh(new T.PlaneGeometry(480, 480), M(0xffffff, { map: tex(matPrint(), 8), roughness: .82 })); mat.rotation.x = -R90; mat.castShadow = false; scene.add(mat);

    /* the light: sun through a window behind your left shoulder, with a plant on the sill; the window is only ever seen as shadow */
    scene.add(new T.HemisphereLight(C(0xd9ecff), C(0x4f8a76), .85)); const sun = new T.DirectionalLight(C(0xfff0cf), 2.25), dir = new T.Vector3(-.62, .8, .5).normalize(); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 3.2; Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 40, bottom: -40, near: 20, far: 190 }); scene.add(sun, sun.target);
    const unseen = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: T.DoubleSide }), win = new T.Group(); scene.add(win);
    const bar = (w, h, x, y, r = 0) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), unseen); o.castShadow = true; o.position.set(x, y, 0); o.rotation.z = r; win.add(o); return o; };
    bar(200, 60, 0, 60); bar(200, 60, 0, -62); bar(60, 200, -68, 0); bar(60, 200, 62, 0); bar(1.8, 90, -14, 0); bar(1.8, 90, 16, 0); bar(130, 1.8, 0, 16.5);
    const leafG = new T.Shape(); leafG.moveTo(0, 0); leafG.quadraticCurveTo(2.5, 4.6, 0, 11); leafG.quadraticCurveTo(-2.5, 4.6, 0, 0); const leaves = [], lg = new T.ShapeGeometry(leafG, 8);
    for (const [x, y, r, n, len] of [[-34, -20, .15, 11, 34], [-29, -22, -.38, 9, 28], [-37, -18, .6, 8, 24]]) { const stem = new T.Group(); stem.position.set(x, y, 2); stem.rotation.z = r; stem.userData.r = r; const s = new T.Mesh(new T.PlaneGeometry(.35, len), unseen); s.position.y = len / 2; s.castShadow = true; stem.add(s); for (let i = 0; i < n; i++) { const l = new T.Mesh(lg, unseen); l.castShadow = true; l.position.y = len * (.16 + .84 * i / n); l.rotation.z = (i % 2 ? 1 : -1) * (1.15 - .5 * i / n); l.scale.setScalar(.72 + .4 * Math.sin(i * 2.3 + x)); stem.add(l); } win.add(stem); leaves.push(stem); }

    /* the carton: each panel is a sheet of card, plain inside, printed outside, hung on the panel beside it */
    const outside = M(0xffffff, { map: tex(print(0)), roughness: .42 }), inside = M(0xffffff, { map: tex(lines()), roughness: .85 }), edge = M(0xfbf7ee, { roughness: .85 });
    function panel(points, hx, hz) {   // points: the panel on the net; hx, hz: where its fold is
      const g = new T.Group(), sh = new T.Shape(points.map(([x, z]) => new T.Vector2(x, -z))), th = .055;
      const face = (y, down, m) => { const q = new T.ShapeGeometry(sh, 10), p = q.attributes.position, uv = q.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = -p.getY(i), u = (x - X0) / (X1 - X0); uv.setXY(i, down ? 1 - u : u, 1 - (z - Z0) / (Z1 - Z0)); p.setXYZ(i, x - hx, y, z - hz); } if (down) { const ix = q.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } } q.computeVertexNormals(); g.add(mesh(q, m)); };
      const body = new T.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false, curveSegments: 10 }); body.rotateX(-R90); body.translate(-hx, -th, -hz); const b = mesh(body, edge); g.add(b); face(.012, false, inside); face(-th - .012, true, outside); return g;
    }
    const hang = (parent, points, hx, hz, px, pz) => { const g = panel(points, hx, hz); g.position.set(hx - px, 0, hz - pz); parent.add(g); return g; };
    const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], TOP = -BH;
    const dust = (x0, x1, up) => { const z = up ? TOP : 0, s = up ? -1 : 1; return [[x0 + .06, z], [x0 + .35, z + s * 1.1], [x0 + .95, z + s * DF], [x1 - .95, z + s * DF], [x1 - .35, z + s * 1.1], [x1 - .06, z]]; };
    const tuck = (z, s) => { const o = [[.12, z], [.12, z + s * (TK - .9)]]; for (let i = 1; i <= 6; i++) { const a = i / 6 * R90; o.push([1.02 - .9 * Math.cos(a), z + s * (TK - .9 + .9 * Math.sin(a))]); } for (let i = 0; i <= 6; i++) { const a = R90 - i / 6 * R90; o.push([BW - 1.02 + .9 * Math.cos(a), z + s * (TK - .9 + .9 * Math.sin(a))]); } o.push([BW - .12, z]); return o; };
    const turn = new T.Group(), stand = new T.Group(), root = panel(rect(0, TOP, BW, 0), 0, 0); turn.add(stand); stand.add(root); scene.add(turn);
    const side = hang(root, rect(-BD, TOP, 0, 0), 0, 0, 0, 0), front = hang(side, rect(-BD - BW, TOP, -BD, 0), -BD, 0, 0, 0), glue = hang(front, [[-BD - BW, TOP + .1], [-BD - BW - GT, TOP + 1.1], [-BD - BW - GT, -1.1], [-BD - BW, -.1]], -BD - BW + .14, 0, -BD, 0), side2 = hang(root, rect(BW, TOP, BW + BD, 0), BW, 0, 0, 0);
    const lid = hang(root, rect(0, TOP - LD, BW, TOP), 0, TOP, 0, 0), lidT = hang(lid, tuck(TOP - LD, -1), 0, TOP - LD, 0, TOP), base = hang(root, rect(0, 0, BW, LD), 0, 0, 0, 0), baseT = hang(base, tuck(LD, 1), 0, LD, 0, 0);
    const d1 = hang(side, dust(-BD, 0, true), 0, TOP, 0, 0), d2 = hang(side2, dust(BW, BW + BD, true), BW, TOP, BW, 0), b1 = hang(side, dust(-BD, 0, false), 0, 0, 0, 0), b2 = hang(side2, dust(BW, BW + BD, false), BW, 0, BW, 0);
    [d1, d2].forEach(o => { o.position.z += .09; }); [b1, b2].forEach(o => { o.position.z -= .09; });
    /* two more from the same range, already made */
    const mate = (k, x, z, r, s) => { const g = new T.BoxGeometry(BW, BH, BD), at = tex(print(k)), uv = g.attributes.uv, w = X1 - X0, h = Z1 - Z0, put = (f, xa, xb, za, zb) => { for (let i = 0; i < 4; i++) { const u = uv.getX(f * 4 + i), v = uv.getY(f * 4 + i); uv.setXY(f * 4 + i, (mix(xa, xb, u) + X1) / w, 1 - (mix(zb, za, v) - Z0) / h); } }; put(0, -BW - BD, -BW, TOP, 0); put(1, 0, BD, TOP, 0); put(2, -BW, 0, TOP - BD, TOP); put(3, -BW, 0, 0, BD); put(4, BD, BD + BW, TOP, 0); put(5, -BW, 0, TOP, 0); const o = mesh(g, M(0xffffff, { map: at, roughness: .42 }), x, BH / 2 * s, z); o.scale.setScalar(s); o.rotation.y = r; o.userData.x = x; scene.add(o); return o; };
    const mates = [mate(1, 13, -21, -.12, 1), mate(2, -2.5, -23, -.5, 1)];

    /* the tools: a craft knife, a steel rule, a fan of colour swatches */
    const knife = new T.Group(), along = g => { g.rotateZ(R90); return g; }; scene.add(knife);
    knife.add(mesh(along(new T.CylinderGeometry(.46, .46, 7.6, 28)), M(0xe2672c, { roughness: .42 }), -.4), mesh(along(new T.CylinderGeometry(.36, .46, .8, 28)), M(0xc9d2da, { metalness: .45, roughness: .3 }), -4.6), mesh(along(new T.CylinderGeometry(.42, .42, 3, 28)), M(0xd3dae1, { metalness: .45, roughness: .3 }), 4.9), mesh(along(new T.CylinderGeometry(.24, .42, 1.3, 28)), M(0xaab5c0, { metalness: .45, roughness: .3 }), 7));
    for (let i = 0; i < 9; i++) knife.add(mesh(along(new T.TorusGeometry(.425, .035, 6, 26)).rotateZ(-R90).rotateY(R90), M(0x8f9aa6, { metalness: .4, roughness: .4 }), 3.8 + i * .27));
    const bl = new T.Shape(); bl.moveTo(0, -.3); bl.lineTo(1.6, -.3); bl.lineTo(3.5, .3); bl.lineTo(0, .3); const blade = mesh(new T.ExtrudeGeometry(bl, { depth: .05, bevelEnabled: false }).rotateX(-R90), M(0xe9eef2, { metalness: .5, roughness: .22 }), 7.5, -.02, 0); knife.add(blade);
    const rule = mesh(new T.BoxGeometry(21, .12, 2.7), [0, 1, 2, 3, 4, 5].map(i => M(i === 2 ? 0xffffff : 0xb9c3cc, { metalness: .3, roughness: .36, map: i === 2 ? tex(ruleFace()) : null }))); scene.add(rule);
    const fan = new T.Group(); scene.add(fan); ['#ef5a3c', '#f58a2e', '#f9b233', '#f6dc5b', '#9cc84b', '#3fae7a', '#2596a8', '#2b6fd0', '#5a4fc0', '#b0479f'].forEach((c, i) => { const g = new T.BoxGeometry(3.1, .05, 11); g.translate(0, 0, -4.9); const s = mesh(g, [0, 1, 2, 3, 4, 5].map(k => M(k === 2 ? 0xffffff : 0xf4f1ea, { map: k === 2 ? tex(swatch(c)) : null, roughness: .5 })), 0, .04 + i * .055, 0); s.rotation.y = .86 - i * .19; fan.add(s); }); fan.add(mesh(new T.CylinderGeometry(.34, .34, .75, 22), M(0xd3dae1, { metalness: .4, roughness: .3 }), 0, .35, 0));

    let W = 0, H = 0, tall = false, flat = 60, up = 60, words = 0, sx0 = 0, sx1 = 0, sy0 = 0, sy1 = 0;
    function size() {
      W = host.clientWidth; H = host.clientHeight; if (!W || !H) return; R.setSize(W, H, false); cam.aspect = W / H; tall = getComputedStyle(wow).gridTemplateRows.split(' ').length > 1;
      words = tall ? Math.max(...[...wow.querySelector('.wow-copy').children].map(x => x.offsetTop + x.offsetHeight)) : 0; const room = H - words, D = u => H / (2 * Math.tan(cam.fov * Math.PI / 360) * u);
      flat = D(tall ? Math.min(W * .83 / 32, room * .84 / 26) : Math.min(W * .505 / 32, H * .78 / 26)); up = D(tall ? Math.min(W * .6 / 13, room * .64 / 16.5) : Math.min(W * .37 / 13, H * .7 / 16.5));
      sx0 = tall ? W * .535 : W * .725; sx1 = tall ? W * .46 : W * (W > 1400 ? .67 : .69); sy0 = tall ? words + room * .49 : H * .5; sy1 = tall ? words + room * .58 : H * .56;
      rule.position.set(tall ? -9 : -16, .06, tall ? 13 : 12); rule.rotation.y = tall ? .2 : .13; knife.position.set(tall ? 8 : 12.5, .48, tall ? 12 : 11); knife.rotation.y = 3.64; fan.position.set(tall ? 12.6 : 20.5, 0, tall ? -6.8 : 4); fan.rotation.y = .5; wake();
    }
    let f = still ? 1 : 0, to = f, vel = 0, held = null, next = 0, fresh = true, visible = true, raf = 0, last = 0, lastDraw = 0, dead = false, moved = true, sway = 0, sun3 = 0;
    const eye = new T.Vector3(), look = new T.Vector3();
    function pose() {
      side.rotation.z = -R90 * S(.05, .27, f); side2.rotation.z = R90 * S(.09, .3, f); front.rotation.z = -R90 * S(.13, .37, f); glue.rotation.z = -R90 * S(.1, .26, f);
      b1.rotation.x = b2.rotation.x = -R90 * S(.35, .44, f); baseT.rotation.x = -R90 * .96 * S(.36, .46, f); base.rotation.x = -R90 * S(.4, .53, f);
      const st = S(.5, .74, f); stand.rotation.x = R90 * st; d1.rotation.x = d2.rotation.x = R90 * S(.7, .8, f); lidT.rotation.x = R90 * .96 * S(.72, .86, f); lid.rotation.x = R90 * S(.8, .95, f);
      stand.position.set(-BW / 2, 0, -BD / 2 * st); turn.position.set(BW / 2 * st, .07 + Math.sin(Math.PI * S(.46, .78, f)) * 1.7, BD / 2 * st + mix(6.5, 0, st)); turn.rotation.y = -.52 * S(.5, .85, f) + (still ? 0 : Math.sin(sway * .3) * .035 * st);
      // the settling: a small squash as the lid goes home
      const q = Math.sin(clamp((f - .93) / .07, 0, 1) * Math.PI) * .012; turn.scale.set(1 + q, 1 - q, 1 + q);
      // upright screens: the other two boxes slide in from the sides, so nothing lies under the words
      mates.forEach((m, i) => { m.position.x = m.userData.x + (tall ? (1 - S(.22, .66, f)) * (i ? -46 : 46) : 0); });
    }
    function view() {
      const k = S(.36, .9, f), pitch = mix(1.06, tall ? .36 : .33, k), d = mix(flat, up, k), y = mix(0, .06, k) + (still ? 0 : Math.sin(sway * .21) * .03); look.set(mix(-.6, 4.7, k), mix(0, 6.1, k), mix(-.2, 2.4, k));
      eye.set(Math.sin(y) * Math.cos(pitch), Math.sin(pitch), Math.cos(y) * Math.cos(pitch)).multiplyScalar(d).add(look); cam.position.copy(eye); cam.lookAt(look); scene.fog.near = d * 1.05; scene.fog.far = d * 2.7; cam.setViewOffset(W, H, W / 2 - mix(sx0, sx1, k), H / 2 - mix(sy0, sy1, k), W, H); cam.updateProjectionMatrix();
    }
    function daylight() { sun.target.position.set(2, 0, 0); sun.position.copy(sun.target.position).addScaledVector(dir, 110); win.position.copy(sun.target.position).addScaledVector(dir, 62); win.lookAt(sun.position); leaves.forEach((s, i) => { s.rotation.z = s.userData.r + (still ? 0 : Math.sin(sway * (.7 + i * .13) + i) * .045); }); R.shadowMap.needsUpdate = true; }
    function wake() { moved = true; if (!raf && !dead && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function frame(now) {
      raf = 0; if (dead || !visible || document.hidden || !W) return; const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
      if (!still) {
        sway += dt; if (!next) next = now + 1500;
        if (!held && now > next) { to = to > .5 ? 0 : 1; next = now + (to ? 27000 : 6400); }
        // it folds at an even pace, slow at both ends, not like a spring: card is folded, it does not fly
        if (!held && f !== to) { const g = to > f ? 1 : -1, want = g * .235 * Math.min(1, .16 + Math.abs(to - f) * 9); vel += (want - vel) * Math.min(1, dt * 5); f += vel * dt; if ((to - f) * g <= .0004) { f = to; vel = 0; } }
      }
      raf = still ? 0 : requestAnimationFrame(frame); if (now - lastDraw < 31) return; const gap = now - lastDraw; lastDraw = now;
      if (gap < 400) slow = gap > 58 ? slow + 1 : Math.max(0, slow - 1); if (slow > 12 && dpr > .6) { slow = 0; dpr = Math.max(.6, dpr * .75); R.setPixelRatio(dpr); size(); }
      pose(); view(); if (f !== to || held || moved || !(sun3++ % 2)) daylight(); moved = false; R.render(scene, cam);
    }
    const down = ev => { if (ev.button) return; held = { x: ev.clientX, f, id: ev.pointerId, far: 0 }; };
    const move = ev => { if (!held || ev.pointerId !== held.id) return; const dx = ev.clientX - held.x; held.far = Math.max(held.far, Math.abs(dx)); if (held.far < 6) return; if (!held.took) { held.took = true; try { canvas.setPointerCapture(held.id); } catch (x) { } host.classList.add('is-held'); } const pull = Math.abs(dx) / Math.min(W * .5, 520); f = clamp(held.f > .5 ? held.f - pull : held.f + pull, 0, 1); vel = 0; wake(); };
    const release = ev => { if (!held || ev.pointerId !== held.id) return; const h = held; held = null; host.classList.remove('is-held'); if (h.far < 6) { if (ev.type !== 'pointerup' || ev.target !== canvas) return; to = to > .5 ? 0 : 1; } else to = h.f > .5 ? (f < .8 ? 0 : 1) : (f > .2 ? 1 : 0); if (still) f = to; next = performance.now() + (to ? 27000 : 11000); wake(); };
    canvas.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', release); addEventListener('pointercancel', release);
    const ro = new ResizeObserver(size), io = new IntersectionObserver(es => { visible = es[0].isIntersecting; wake(); }), vis = () => wake(); ro.observe(host); io.observe(canvas); document.addEventListener('visibilitychange', vis); canvas.addEventListener('webglcontextlost', ev => { ev.preventDefault(); host.classList.add('no-gl'); });
    size(); host.classList.add('is-ready');
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); removeEventListener('pointermove', move); removeEventListener('pointerup', release); removeEventListener('pointercancel', release); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); R.dispose(); try { R.forceContextLoss(); } catch (x) { } };
  }

  /* what is printed. Everything is drawn in centimetres. */
  const sheet = (w, h, k) => { const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); x.scale(k, k); return [c, x]; };
  function matPrint() {
    const [c, x] = sheet(60, 60, 34); x.fillStyle = '#0d5a48'; x.fillRect(0, 0, 60, 60);
    x.lineWidth = .05; x.strokeStyle = 'rgba(214,240,190,.2)'; x.beginPath(); for (let i = 0; i <= 60; i++) { x.moveTo(i, 0); x.lineTo(i, 60); x.moveTo(0, i); x.lineTo(60, i); } x.stroke();
    x.lineWidth = .1; x.strokeStyle = 'rgba(226,246,200,.42)'; x.beginPath(); for (let i = 0; i <= 60; i += 5) { x.moveTo(i, 0); x.lineTo(i, 60); x.moveTo(0, i); x.lineTo(60, i); } x.stroke();
    x.lineWidth = .08; x.strokeStyle = 'rgba(226,246,200,.26)'; x.beginPath(); x.moveTo(0, 60); x.lineTo(60, 0); x.moveTo(0, 0); x.lineTo(60, 60); x.stroke();
    // the fine marks old cuts leave
    x.lineWidth = .035; for (let i = 0; i < 46; i++) { const r = k => { const v = Math.sin(i * 12.99 + k * 78.2) * 43758.5; return v - Math.floor(v); }, a = r(3) * 6.3, l = 2 + r(4) * 9; x.strokeStyle = `rgba(5,50,40,${.18 + r(5) * .25})`; x.beginPath(); x.moveTo(r(1) * 60, r(2) * 60); x.lineTo(r(1) * 60 + Math.cos(a) * l, r(2) * 60 + Math.sin(a) * l); x.stroke(); }
    return c;
  }
  // the plain side: white card, blue dashes where it folds
  function lines() {
    const [c, x] = sheet(X1 - X0, Z1 - Z0, 46); x.fillStyle = '#fdfbf5'; x.fillRect(0, 0, X1 - X0, Z1 - Z0); x.translate(-X0, -Z0); x.strokeStyle = '#2459d6'; x.lineWidth = .13; x.setLineDash([.62, .42]); x.beginPath();
    for (const X of [-BD - BW, -BD, 0, BW]) { x.moveTo(X, -BH); x.lineTo(X, 0); } for (const Z of [-BH, 0]) { x.moveTo(-BD, Z); x.lineTo(BW + BD, Z); } for (const Z of [-BH - LD, LD]) { x.moveTo(0, Z); x.lineTo(BW, Z); } x.stroke(); return c;
  }
  // the printed side, seen from outside: side, back, side, front, tab from left to right. k picks the flavour
  function print(k) {
    const [bg, deep, pale, flesh, pith, leaf] = [['#f4603a', '#d8432a', '#fff3dc', '#ff9a2e', '#ffe3a3', '#1f6f63'], ['#f7b92d', '#e79a12', '#fffbe6', '#ffe04a', '#fff6bd', '#2b7a4b'], ['#e8487c', '#c42d63', '#fff0ee', '#ff7f8e', '#ffd9d2', '#23645e']][k], word = ['zest', 'sol', 'ruby'][k];
    const w = X1 - X0, h = Z1 - Z0, [c, x] = sheet(w, h, k ? 28 : 52); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.translate(X1, -Z0);
    const slice = (cx, cy, r, a0 = 0) => { const disc = (q, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, cy, q, 0, 7); x.fill(); }; disc(r, flesh === '#ffe04a' ? '#f2b705' : flesh); disc(r * .93, pith); for (let i = 0; i < 10; i++) { const a = a0 + i * Math.PI / 5, b = Math.PI / 5 * .43; x.save(); x.translate(cx, cy); x.rotate(a); x.beginPath(); x.moveTo(r * .11, 0); x.lineTo(r * .8 * Math.cos(b), -r * .8 * Math.sin(b)); x.quadraticCurveTo(r * .93, 0, r * .8 * Math.cos(b), r * .8 * Math.sin(b)); x.closePath(); x.fillStyle = flesh; x.fill(); x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.ellipse(r * .56, -r * .06, r * .16, r * .028, 0, 0, 7); x.fill(); x.restore(); } };
    const leafAt = (px, py, a, s, col = leaf) => { x.save(); x.translate(px, py); x.rotate(a); x.scale(s, s); x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(1.1, -1.1, 1.1, -2.9, 0, -4.2); x.bezierCurveTo(-1.1, -2.9, -1.1, -1.1, 0, 0); x.fill(); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = .07; x.beginPath(); x.moveTo(0, -.3); x.lineTo(0, -3.6); x.stroke(); x.restore(); };
    // one band of fruit runs right round the carton, over the folds
    x.save(); x.beginPath(); x.rect(-BW - BD, -BH, BW * 2 + BD * 2 + GT + .3, BH); x.clip(); x.fillStyle = pale; x.fillRect(BD, -BH, BW, BH);
    x.fillStyle = deep; x.beginPath(); x.moveTo(-20, 1); x.lineTo(-20, -5.2); for (let i = -20; i < 20; i += .25) x.lineTo(i, -5.4 - Math.sin(i * .43 + .6) * .9); x.lineTo(20, 1); x.fill();
    leafAt(6.2, -6.2, -.75, .86); leafAt(-10.1, -6.2, .12, .8); leafAt(-3.2, -6.4, .4, .8); leafAt(1.4, -6, -.5, .8);
    slice(8, -2.9, 3.15, .2); slice(12.9, -3.7, 2.75, .5); slice(4.1, -1, 2.3, .1); slice(15.6, .1, 2.2, .3); slice(10.6, .6, 2.1, .7); slice(-12.4, -2.5, 2.9, .3); slice(-8.6, -.6, 2.3, .6); slice(-4.6, -2.7, 3, .15); slice(-.6, -.4, 2.3, .4); slice(1.5, -3.9, 1.5, .4); x.restore();
    // the name, small print, a barcode, the recycling mark
    x.textAlign = 'left'; x.fillStyle = deep; x.font = '700 4.05px Geist, system-ui, sans-serif'; x.fillText(word, BD + .62, -BH + 4.1, BW - 1.2); x.fillStyle = leaf; x.font = '600 .74px Geist, system-ui, sans-serif'; x.fillText(['blood orange tea', 'lemon tea', 'grapefruit tea'][k], BD + .82, -BH + 5.25);
    x.fillStyle = pale; x.font = '700 2.6px Geist, system-ui, sans-serif'; x.fillText(word, .55, -BH + 2.9, BD - 1.1); x.font = '500 .5px Geist, system-ui, sans-serif'; ['20 bags', '40 g e'].forEach((t, i) => x.fillText(t, .62, -BH + 4 + i * .72));
    x.fillStyle = pale; x.beginPath(); x.roundRect ? x.roundRect(-BW - BD + .7, -BH + .8, 4.1, 2.7, .22) : x.rect(-BW - BD + .7, -BH + .8, 4.1, 2.7); x.fill(); x.fillStyle = '#26211c'; let bx = -BW - BD + 1.05; for (let i = 0; bx < -BW - BD + 4.4; i++) { const q = [.05, .1, .05, .15, .05, .1][(i * 7) % 6]; x.fillRect(bx, -BH + 1.1, q, 2.1); bx += q + [.06, .1, .05][i % 3]; }
    x.save(); x.translate(-BW - BD + 1.55, -BH + 5.1); x.strokeStyle = pale; x.lineWidth = .2; x.lineJoin = 'round'; for (let i = 0; i < 3; i++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); x.moveTo(-.36, -.55); x.lineTo(.02, -.55); x.lineTo(.42, .12); x.stroke(); x.fillStyle = pale; x.beginPath(); x.moveTo(.2, .24); x.lineTo(.68, .02); x.lineTo(.56, .5); x.fill(); } x.restore();
    x.fillStyle = pale; x.font = '700 2.2px Geist, system-ui, sans-serif'; x.fillText(word, -BW + .8, -BH + 2.6); x.globalAlpha = .75; for (let i = 0; i < 6; i++) x.fillRect(-BW + .85, -BH + 3.7 + i * .52, i === 5 ? 3.4 : 6.6 - (i % 3) * .5, .14); x.globalAlpha = 1;
    // the lid
    x.save(); x.beginPath(); x.rect(-BW, -BH - BD, BW, BD); x.clip(); x.fillStyle = deep; x.fillRect(-BW, -BH - BD, BW, BD); slice(-BW + 2.2, -BH - 1.4, 2.5, .2); slice(-1.6, -BH - 4.2, 2.3, .5); x.restore(); return c;
  }
  function ruleFace() { const [c, x] = sheet(21, 3, 60); x.fillStyle = '#cfd7de'; x.fillRect(0, 0, 21, 3); x.fillStyle = '#1f2a36'; for (let i = 0; i <= 200; i++) x.fillRect(.5 + i * .1, 0, .035, i % 10 ? (i % 5 ? .5 : .72) : 1); x.font = '600 .74px Geist, sans-serif'; x.textAlign = 'center'; for (let i = 1; i < 20; i++) x.fillText(i, .5 + i, 1.78); return c; }
  function swatch(col) { const [c, x] = sheet(3.1, 11, 24); x.fillStyle = '#fffdf8'; x.fillRect(0, 0, 3.1, 11); x.fillStyle = col; x.fillRect(.16, .16, 2.78, 6.9); x.globalAlpha = .62; x.fillRect(.16, 7.2, 2.78, 1.3); x.globalAlpha = .34; x.fillRect(.16, 8.6, 2.78, 1.1); return c; }
  window.DTNetHero = { mount };
})();
