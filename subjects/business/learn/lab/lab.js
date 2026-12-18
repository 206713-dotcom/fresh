/* EcBiz Business — the 3D lab: a walkable bakery room for lesson 1.1.
 *
 * A teaching tool, not a game: no score, no timer, no XP, no collectibles, nothing to win. The room
 * (site/models/bakery.glb) is the hook; the three stations and the corner working are the point.
 * three.js is pinned to 0.187.0 through the import map in lab/index.html — the same pin, the same
 * lazy import-on-start idea and the same loaf.png poster fallback as the lesson's configurator in
 * site/views/added-value-3d.js. If the module, the .glb or WebGL fails, the canvas is swapped for the
 * poster and the page keeps its heading, note and link back to the lesson.
 *
 * Movement: eye height 1.6 m, 2.2 m/s, no jumping, no falling. Desktop is WASD/arrows plus mouse look
 * through pointer lock (click to enter, Esc to release); phone is drag-to-look plus a thumbstick,
 * and neither may scroll the page. Collision is a simple AABB test against the walls and the solid
 * furniture (counter, oven, shelf, stack, bench) plus every floor-standing prop, so nothing can be
 * walked through.
 */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const stage = $('labStage'), canvas = $('labCanvas'), poster = $('labPoster');
  const loadBox = $('labLoad'), loadTxt = $('labLoadTxt'), barI = $('labBarI');
  const enterBtn = $('labEnter'), readBox = $('labRead'), promptBox = $('labPrompt'), promptBtn = $('labPromptBtn');
  const cardBox = $('labCard'), stick = $('labStick'), knob = $('labStickKnob');

  /* The lesson's own numbers (data/lessons.json 1.1): £0.80 ingredients + £0.20 packaging bought in,
     £0.10 energy is a running cost, price £2.50. Money in whole pence so the working is exact. */
  const PRICE = 250;
  const SENTENCE = 'Added value is the selling price minus the cost of bought-in materials and components.';
  const STATIONS = [
    { id: 'ingredients', solid: 'shelf', cost: 80, boughtIn: true, title: 'Ingredients shelf', costTxt: '£0.80 per loaf', short: 'Ingredients',
      line: 'Flour, seeds and yeast are bought in: they are part of the materials and components the business buys.' },
    { id: 'packaging', solid: 'stack', cost: 20, boughtIn: true, title: 'Packaging stack', costTxt: '£0.20 per loaf', short: 'Packaging',
      line: 'The bag, box or tin is bought in too: packaging is part of the materials and components.' },
    { id: 'energy', solid: 'oven', cost: 10, boughtIn: false, title: 'The oven', costTxt: '£0.10 per loaf', short: 'Energy',
      line: 'Energy is not bought in: it is a running cost, paid out of the added value like wages and rent.' },
  ];
  const GLB = '../site/models/bakery.glb?v=lab-5', POSTER = '../site/models/loaf.png?v=lab-1';
  const ROOM = { hx: 6, hz: 4.5 }, R = 0.3, EYE = 1.6, SPEED = 2.2, REACH = 1.5;
  const isTouch = () => !!(window.matchMedia && (matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0));
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const money = p => '£' + (p / 100).toFixed(2);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));

  const seen = { ingredients: false, packaging: false, energy: false };
  let open = null;                       /* the station whose panel is open */

  /* ---------- the corner working, line by line the way a model answer writes it ---------- */
  function readout() {
    const bought = STATIONS.reduce((a, s) => a + (seen[s.id] && s.boughtIn ? s.cost : 0), 0);
    const av = PRICE - bought, pct = Math.round(av / PRICE * 100);
    readBox.innerHTML = `<span class="lab-r-row"><span>Selling price</span><b>${money(PRICE)}</b></span>
      <span class="lab-r-row"><span>Bought-in</span><b>${money(bought)}</b></span>
      <span class="lab-r-row lab-r-big"><span>Added value</span><b>${money(av)}</b></span>
      <span class="lab-r-row"><span>Added value % of price</span><b>${pct}%</b></span>
      <span class="lab-r-ticks">${STATIONS.map(s => `<span class="${seen[s.id] ? 'on' : ''}">${seen[s.id] ? '✓' : '○'} ${s.short}${s.id === 'energy' && seen[s.id] ? ' (not deducted)' : ''}</span>`).join('')}</span>`;
  }

  function openCard(s) {
    open = s; seen[s.id] = true; readout();
    cardBox.innerHTML = `<p class="lab-card-kicker">Syllabus 1.1 · Added value</p><h2>${s.title}</h2>
      <p class="lab-card-cost">${s.costTxt}</p><p>${s.line}</p>
      <p class="lab-card-sentence">${SENTENCE}</p>
      ${s.id === 'energy' ? '<p>Wages, rent, energy and advertising are never deducted when calculating added value — they are paid out of it.</p>' : ''}
      <button type="button" class="lab-close" data-close>Close</button>`;
    cardBox.hidden = false; promptBox.hidden = true; stick.hidden = true;
    if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  }
  function closeCard() {
    open = null; cardBox.hidden = true;
    if (isTouch()) stick.hidden = false; else enterBtn.hidden = false;   /* desktop: click to walk in again */
  }
  cardBox.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCard(); });

  /* ---------- three.js: imported only when the page starts ---------- */
  let THREE = null, renderer = null, scene = null, camera = null;
  let colliders = [], stationBoxes = {}, raf = 0, dead = false;
  const player = { x: 0, z: 3.3, yaw: 0, pitch: 0 };
  const keys = {}; let stickVec = { x: 0, y: 0 }, bob = 0, bobPhase = 0, near = null;
  let locked = false, frames = 0, fpsT = 0, fps = 0;

  function fallback() {
    dead = true; cancelAnimationFrame(raf);
    canvas.hidden = true; loadBox.hidden = true; enterBtn.hidden = true; stick.hidden = true;
    promptBox.hidden = true; readBox.hidden = true;
    poster.src = POSTER; poster.hidden = false;
  }

  /* A soft contact-shadow sprite drawn once at 128 px (well under the 256 px texture budget):
     grounds every floor-standing piece on phones, where real shadow maps are off. */
  function shadowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, 'rgba(18,10,4,0.55)');
    grad.addColorStop(0.55, 'rgba(18,10,4,0.28)');
    grad.addColorStop(1, 'rgba(18,10,4,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildScene(gltf) {
    scene = gltf.scene;
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
    const shadowGeo = new THREE.PlaneGeometry(1, 1); shadowGeo.rotateX(-Math.PI / 2);

    const box = new THREE.Box3();
    scene.traverse(o => {
      if (!o.isMesh) return;
      const nm = String(o.name || (o.parent && o.parent.name) || '');
      const isShell = /^(floor|floor_seams|ceiling|beams|wall_|wainscot|window_|door$|door_frame|door_glass|door_plate|price_board|price_board_frame|price_board_header|price_board_title|price_board_line|lamp_|prop_clock|prop_menu|prop_wall_|prop_door_)/.test(nm);
      o.castShadow = !isShell;
      o.receiveShadow = !/^(floor_seams|lamp_|prop_clock|prop_menu)/.test(nm);
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => {
        if (!m) return;
        const mn = String(m.name || '');
        if (m.emissive && m.emissive.getHex() !== 0) {
          m.emissiveIntensity = mn === 'oven-glow' ? 2.2 : mn === 'lamp-glow' ? 2.6 : 1.5;
        }
        if (mn === 'brass') { m.metalness = 0.55; m.roughness = 0.3; }
        if (mn === 'daylight') { m.roughness = 0.3; }
      });

      box.setFromObject(o);
      const w = box.max.x - box.min.x, d = box.max.z - box.min.z, h = box.max.y - box.min.y;
      const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
      const isSolid = /^(counter|oven|shelf|stack)$/.test(nm) || /^solid[-_]/.test(nm);
      const isFloorProp = /^prop[-_]/.test(nm) && box.min.y < 0.08 && h > 0.15;
      if (isSolid || isFloorProp) {
        const b = { name: nm, minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z };
        colliders.push(b);
        if (/^(shelf|stack|oven|counter)$/.test(nm)) stationBoxes[nm] = b;
        if (isFloorProp || /^(counter|shelf|oven|solid_front_bench)$/.test(nm)) {
          const sh = new THREE.Mesh(shadowGeo, shadowMat);
          sh.position.set(cx, 0.018, cz);
          sh.scale.set(Math.max(w * 1.22, 0.35), Math.max(d * 1.22, 0.35), 1);
          sh.renderOrder = 1;
          scene.add(sh);
        }
      }
    });
    for (const s of STATIONS) {
      if (!stationBoxes[s.solid]) throw new Error('bakery.glb is missing ' + s.solid);
    }
    if (!colliders.length) throw new Error('bakery.glb has no colliders');

    /* One warm key light inside the room (ceiling and walls do not cast, so the room stays lit),
       one soft hemisphere fill, plus low warm point lights under the three pendant lamps. The oven
       mouth, pendant bulbs and window panes carry their own emissive glow in the model. */
    scene.add(new THREE.HemisphereLight(0xfff3e2, 0x6b4f35, 0.95));
    const key = new THREE.DirectionalLight(0xffd9ad, 2.2);
    key.position.set(-4.2, 3.0, 3.6);
    key.target.position.set(0.4, 0.6, -1.6); scene.add(key.target);
    if (!isTouch()) {
      key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
      key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
      const c = key.shadow.camera; c.left = -8; c.right = 8; c.top = 7; c.bottom = -7; c.near = 0.5; c.far = 18;
    }
    scene.add(key);
    [[-1.5, 1.15], [0, 1.15], [1.5, 1.15]].forEach(([x, z]) => {
      const p = new THREE.PointLight(0xffc98a, 2.6, 4.0, 2);
      p.position.set(x, 2.28, z); scene.add(p);
    });

    camera = new THREE.PerspectiveCamera(70, stage.clientWidth / stage.clientHeight, 0.05, 60);
    camera.position.set(player.x, EYE, player.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(player.pitch, player.yaw, 0);
  }

  async function start() {
    let t, lo;
    try {
      const mods = await Promise.all([import('three'), import('three/addons/loaders/GLTFLoader.js')]);
      t = mods[0]; lo = mods[1];
    } catch (e) { console.error('3D lab: three.js did not load', e); return fallback(); }
    THREE = t;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
    catch (e) { console.error('3D lab: WebGL is unavailable', e); return fallback(); }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));   /* capped: quality drops before frame rate */
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    if (!isTouch()) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; }

    let gltf;
    try {
      gltf = await new lo.GLTFLoader().loadAsync(GLB, xhr => {
        if (xhr && xhr.lengthComputable) { const p = Math.round(xhr.loaded / xhr.total * 100); barI.style.width = p + '%'; loadTxt.textContent = 'Opening the bakery… ' + p + '%'; }
      });
    } catch (e) { console.error('3D lab: the bakery model did not load', e); return fallback(); }
    if (dead) return;
    try { buildScene(gltf); } catch (e) { console.error('3D lab: the bakery model is incomplete', e); return fallback(); }

    /* A small procedural environment so the brass and oak pick up soft reflections (one-off cost). */
    try {
      const envMod = await import('three/addons/environments/RoomEnvironment.js');
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new envMod.RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.32;
      pmrem.dispose();
    } catch (e) { /* reflections are a bonus, never a reason to fail */ }

    /* Desktop: pointer lock gives mouse look, Esc releases it. Touch: drag and thumbstick. */
    if (!isTouch()) {
      document.addEventListener('pointerlockchange', () => {
        locked = document.pointerLockElement === canvas;
        if (locked) enterBtn.hidden = true;
        else if (!open) enterBtn.hidden = false;
      });
      document.addEventListener('mousemove', e => {
        if (!locked) return;
        player.yaw -= (e.movementX || 0) * 0.0022;
        player.pitch = cl(player.pitch - (e.movementY || 0) * 0.0022, -1.15, 1.15);
      });
    }

    loadBox.hidden = true; readBox.hidden = false;
    if (isTouch()) stick.hidden = false; else enterBtn.hidden = false;
    readout();
    loop();
  }

  function requestLock() {
    if (isTouch() || !canvas.requestPointerLock) return;
    try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
  }

  /* ---------- walking: keys and thumbstick in, AABB collision out ---------- */
  function hits(x, z) {
    for (const b of colliders) if (x > b.minX - R && x < b.maxX + R && z > b.minZ - R && z < b.maxZ + R) return true;
    return false;
  }
  function boxDist(b, x, z) {
    const dx = Math.max(b.minX - x, 0, x - b.maxX), dz = Math.max(b.minZ - z, 0, z - b.maxZ);
    return Math.hypot(dx, dz);
  }
  function step(dt) {
    let fw = 0, sd = 0;
    if (!open) {
      if (keys.w || keys.arrowup) fw += 1;
      if (keys.s || keys.arrowdown) fw -= 1;
      if (keys.a || keys.arrowleft) sd -= 1;
      if (keys.d || keys.arrowright) sd += 1;
      fw += -stickVec.y; sd += stickVec.x;
    }
    const raw = Math.hypot(fw, sd), mag = Math.min(1, raw);
    if (mag > 0.01) {
      const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
      const nx = (-sy * fw + cy * sd) / raw;
      const nz = (-cy * fw - sy * sd) / raw;
      let x = player.x + nx * SPEED * mag * dt, z = player.z + nz * SPEED * mag * dt;
      x = cl(x, -ROOM.hx + R, ROOM.hx - R); z = cl(z, -ROOM.hz + R, ROOM.hz - R);
      if (hits(x, player.z)) x = player.x;
      if (hits(x, z)) z = player.z;
      player.x = x; player.z = z;
      if (reduce()) bob = 0;
      else { bobPhase += dt * 9; bob += (Math.sin(bobPhase) * 0.028 - bob) * Math.min(1, dt * 10); }
    } else bob += (0 - bob) * Math.min(1, dt * 8);

    camera.position.set(player.x, EYE + bob, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);

    /* the nearest station whose solid is within 1.5 m of the player */
    near = null; let best = REACH;
    for (const s of STATIONS) {
      const b = stationBoxes[s.solid]; if (!b) continue;
      const d = boxDist(b, player.x, player.z);
      if (d <= best) { best = d; near = s; }
    }
    if (near && !open) {
      promptBox.hidden = false;
      promptBtn.textContent = (isTouch() ? '' : 'E · ') + near.title + ' · ' + near.costTxt + (isTouch() ? ' — tap' : '');
    } else promptBox.hidden = true;
  }

  function loop() {
    let last = performance.now();
    const tick = now => {
      if (dead) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      if (!document.hidden) {
        step(dt);
        renderer.render(scene, camera);
        frames++;
        if (now - fpsT >= 1000) { fps = Math.round(frames * 1000 / (now - fpsT)); frames = 0; fpsT = now; }
      }
      raf = requestAnimationFrame(tick);
    };
    fpsT = performance.now();
    raf = requestAnimationFrame(tick);
  }

  /* ---------- input: keyboard, pointer lock, touch drag and thumbstick ---------- */
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === 'e') { if (open) closeCard(); else if (near) openCard(near); return; }
    if (k === 'escape') { if (open) closeCard(); else if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock(); return; }
    keys[k] = true;
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  enterBtn.addEventListener('click', requestLock);
  canvas.addEventListener('click', () => { if (!isTouch() && !open) requestLock(); });
  promptBtn.addEventListener('click', e => { e.preventDefault(); if (near) openCard(near); });

  let look = null;
  canvas.addEventListener('pointerdown', e => {
    if (isTouch() && !look && !open) { look = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { canvas.setPointerCapture(e.pointerId); } catch (err) { } }
  });
  canvas.addEventListener('pointermove', e => {
    if (!look || e.pointerId !== look.id) return;
    player.yaw -= (e.clientX - look.x) * 0.0045;
    player.pitch = cl(player.pitch - (e.clientY - look.y) * 0.0045, -1.15, 1.15);
    look.x = e.clientX; look.y = e.clientY;
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const endLook = e => { if (look && e.pointerId === look.id) look = null; };
  canvas.addEventListener('pointerup', endLook); canvas.addEventListener('pointercancel', endLook);

  let move = null;
  stick.addEventListener('pointerdown', e => { move = { id: e.pointerId }; try { stick.setPointerCapture(e.pointerId); } catch (err) { } e.preventDefault(); });
  stick.addEventListener('pointermove', e => {
    if (!move || e.pointerId !== move.id) return;
    const r = stick.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const m = Math.hypot(dx, dy), lim = r.width / 2 - 10;
    if (m > lim) { dx = dx / m * lim; dy = dy / m * lim; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    stickVec = { x: dx / lim, y: dy / lim };
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const endMove = e => { if (move && e.pointerId === move.id) { move = null; stickVec = { x: 0, y: 0 }; knob.style.transform = ''; } };
  stick.addEventListener('pointerup', endMove); stick.addEventListener('pointercancel', endMove);

  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      if (!renderer || !camera) return;
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }).observe(stage);
  }
  addEventListener('pagehide', () => {
    dead = true; cancelAnimationFrame(raf);
    if (renderer) { try { renderer.dispose(); } catch (e) { } try { renderer.forceContextLoss(); } catch (e) { } }
  });

  /* A tiny read-only handle for the site's own browser checks (never shown to students). */
  window.__lab = {
    get pos() { return { x: +player.x.toFixed(3), z: +player.z.toFixed(3), yaw: +player.yaw.toFixed(3), pitch: +player.pitch.toFixed(3) }; },
    get fps() { return fps; },
    get near() { return near ? near.id : null; },
    get open() { return open ? open.id : null; },
    get colliders() { return colliders.length; },
    get touch() { return isTouch(); },
    get shadows() { return renderer ? renderer.shadowMap.enabled : null; },
    get pixelRatio() { return renderer ? renderer.getPixelRatio() : null; },
  };

  start();
})();
