// Fresh Showcase · the sky: which island stands where, and what the page's scrolling, the mouse, a finger and the row at the bottom do to it.
//   await FreshSky({ list, now(), front(i, quiet), hello(i), whole(), open(i), busy() })   -> { go(i, step), info() } or null without WebGL
// Everything is one number, `want`: a place along the line of builds. Scrolling, dragging, the arrows and the row only move that number; the picture
// follows it. Between two whole numbers the front island is in pieces: its blocks (blocks.js) are on their way to being the next one. After the
// last stop of the scroll they build a winding wall of every build's poster. The page itself scrolls as always; it is never held or moved.
// For reduced motion and low graphics mode the page has no track to scroll and the sky is a still picture that changes when a build is picked.
window.FreshSky = async (say) => {
  const F = window.FreshIsle, T = window.THREE, $ = (id) => document.getElementById(id), hero = $('sky'), track = hero.parentNode, cv = $('isles'), L = say.list, N = L.length;
  // the scroll, in screens: where each build stands (the first two stops are the same island, before and after its own words), when the wall is up, and the end.
  // showcase.css gives the track the same length (--film)
  const STOPS = [0, .4, 1, 1.55, 2.1, 2.65, 3.2], WALL = 3.95, LONG = 5.3, LAST = STOPS.length - 2;
  const DUSK = ['#f0b27c', '#306657', '#091a17', '#ffe6a8'];                  // Fresh's own sky, behind the wall
  const WAYS = [4, 0, 3, 1, 2];                         // how the blocks travel (way() in blocks.js), in turn
  const st = F && F.stage(cv, { horizon: .13, sun: [.93, .4], shade: 5.5, light: [8, 13, 12], look: L[0].sky }); if (!st) return null;
  const film = document.documentElement.classList.contains('sc-film') && !st.still && st.R.capabilities.isWebGL2, touch = st.touch, small = Math.min(innerWidth, innerHeight) < 700;
  const X = film ? FreshBlocks(st, small ? 1450 : touch ? 2100 : 2600) : null, U = X && X.uni;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mod = (n) => ((n % N) + N) % N;

  // where each island stands, by its place in the queue (0 is in front): across the free part of the screen and up it (-1 to 1), and how far away
  const WIDE = [[0, .02, -.12, 18.5], [1, .74, .3, 31], [2, -.44, .42, 40], [3, .16, .56, 50], [4, .84, .62, 60], [5, -.3, .68, 72], [6, .46, .72, 86]];
  // (on an upright screen the front one is fitted between the words and the row, whatever their height: see room)
  const TALL = [[0, 0, -.2, 21], [1, .66, .0, 50], [2, -.68, .02, 56], [3, .2, .1, 76], [4, -.3, .12, 92], [5, .84, .13, 104]], BACK = TALL.map((k) => k[2]);
  let tall = false, side = .6, n = 0, clock = st.time, gap = null, goal = null, aim = [0, 0], lean = [0, 0];
  function room(tan, dt) {
    if (n % 10 === 1 || !gap || !dt) { const r = hero.getBoundingClientRect(), w = [...$('say').children].find((x) => !x.hidden).getBoundingClientRect(); goal = [(w.bottom - r.top + 8) / r.height, ($('dock').getBoundingClientRect().top - r.top - 6) / r.height]; if (!gap || !dt) gap = goal; }
    const k = Math.min(1, dt * 5); gap = [gap[0] + (goal[0] - gap[0]) * k, gap[1] + (goal[1] - gap[1]) * k];
    const D = clamp(7.4 / (2 * tan * Math.max(.1, gap[1] - gap[0])), 21, 38); TALL[0][3] = D; TALL[0][2] = 1 - gap[0] - gap[1] + .1 / (tan * D);
    for (let q = 1; q < TALL.length; q++) TALL[q][2] = BACK[q] + Math.min(0, .7 - 2 * gap[0]);
  }

  /* the islands: built when they come near and thrown away when they are long gone, so only about a dozen exist at once. Their blocks are kept */
  const made = new Map(), kept = new Map();
  function isle(i) { let o = made.get(i); if (!o) { const m = F.make[L[i].isle](), g = new T.Group(); g.add(m.group); g.traverse((x) => { x.userData.i = i; x.castShadow = false; }); st.scene.add(g); o = { m, g, i, cast: false, loose: false, cells: kept.get(i) }; made.set(i, o); } o.used = n; return o; }
  function cells(o) { if (!o.cells) { const g = o.m.group; o.g.remove(g); o.m.tick(clock + o.i * 3); o.cells = X.cells(g); o.g.add(g); kept.set(o.i, o.cells); } return o.cells; }
  function tidy() { if (made.size < 15) return; const old = [...made.values()].sort((a, b) => a.used - b.used)[0]; if (old.used > n - 60) return; st.scene.remove(old.g); if (X) X.free(old); else old.g.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); }); made.delete(old.i); }

  /* the line of builds. `at` is what the picture shows: standing at a (b is null), or v of the way from a to b. WALLS is the end of the line */
  const WALLS = 'wall'; let shift = 0, pull = 0, at = { a: 0, b: null, v: 0 }, x = 0, moved = 0, chosen = 0, picked = false, said = '', idle = 0, opened = film ? 0 : 1, walls = null, spin = 0, turnV = 0, drift = 0;
  const stop = (p) => (p === WALLS ? shift + LAST + 1 : p);
  let settled = null;
  function scrolled() {                                   // -> how far along the line the page has scrolled: 0 to LAST, and LAST + 1 is the wall
    if (!film) return 0; const a = track.getBoundingClientRect(), b = hero.getBoundingClientRect(), now = clamp((b.top - a.top) / Math.max(1, a.height - b.height)) * LONG;
    if (Math.abs(now - x) > .002) { x = now; moved = clock; idle = 0; }
    let k = 1; while (k < STOPS.length && STOPS[k] <= x) k++; if (k === 1) return 0;
    const from = STOPS[k - 1], to = k < STOPS.length ? STOPS[k] : WALL, r = k - 2 + clamp(((x - from) / (to - from) - .14) / .72);
    // left half way, it goes on to the nearest build by itself, and stays there until the scroll has caught up or turns back
    if (clock - moved > .45) { if (!settled || settled.x !== x) settled = { x, r: Math.round(r), on: Math.round(r) >= r }; return settled.r; }
    if (settled && (settled.on ? r < settled.r && x > settled.x - .04 : r > settled.r && x < settled.x + .04)) return settled.r;
    settled = null; return r;
  }
  let want = 0;
  const far = (z) => (z > 0 && Math.round(want) > shift + LAST ? WALLS : Math.round(want));
  function follow(dt) {
    const r = scrolled(), z = clamp(r - LAST); want = shift + r - (z ? 0 : pull); const t = clock, end = shift + LAST;
    if (x > .3) picked = false;
    if (at.b === null) { const p = stop(at.a), d = want - p; if (Math.abs(d) > .0004) {
      if (at.a === WALLS) { if (d < 0) at = Math.round(want) < end ? { a: Math.round(want), b: WALLS, v: 1, back: true } : { a: end, b: WALLS, v: 1, step: true }; }
      else if (Math.abs(d) <= 1.0004) { if (d > 0) at = { a: p, b: z > 0 && p === end ? WALLS : p + 1, v: 0, step: true }; else at = { a: p - 1, b: p, v: 1, step: true }; }
      else at = { a: p, b: far(z), v: 0 }; } }
    if (at.b !== null) {
      if (at.back) { if (at.v > .88) at.a = Math.min(end, Math.round(want)); } else if (!at.step && !at.rain && at.v < .12) at.b = far(z);      // still time to change its mind
      const goal = at.rain ? 1 : at.step ? clamp(want - at.a) : at.back || at.b === at.a ? 0 : 1, d = goal - at.v, most = dt * (at.rain ? .5 : t - chosen < 1.8 || !at.step ? .85 : 2.1);
      at.v = Math.abs(d) < .002 ? goal : at.v + clamp(d * (1 - Math.exp(-dt * 11)), -most, most);
      if (at.v === goal && goal === 1) at = { a: at.b, b: null, v: 0 }; else if (at.v === goal && goal === 0) at = { a: at.a, b: null, v: 0 };
    }
    // the words, the sky and the row follow the nearest build
    const i = mod(Math.round(Math.min(want, end + (z ? 0 : 9e9)))), now = z > .5 ? WALLS : film && x < .2 && !picked ? 'hi' + i : i;
    if (now !== said) { const was = said; said = now;
      if (now === WALLS) { say.whole(); st.look(DUSK); } else { st.look(L[i].sky); if (typeof now === 'string') say.hello(i, was === ''); else { say.front(i); if (typeof was === 'string' && was.startsWith('hi') && was.slice(2) === String(i) && at.b === null) wave(null); } } }
    const fly = typeof said === 'number' && at.b !== null && at.v > .1 && at.v < .84; if (fly !== follow.fly) { follow.fly = fly; $('say').classList.toggle('is-fly', fly); hero.classList.toggle('is-wall', false); }
    const w = z > .3; if (w !== follow.w) { follow.w = w; hero.classList.toggle('is-wall', w); }
    // until someone touches it, the first screen changes by itself now and then
    idle += dt; if (idle > 7 && typeof said === 'string' && said !== WALLS && at.b === null && !say.busy()) { idle = 0; chosen = t; shift++; }
  }

  /* knocking blocks loose: under the mouse and a little behind it, in a wave from a tap, or all of them while the island is held */
  const S = X && X.shared, hit = X && new T.Vector3(), ray = new T.Raycaster(), inv = new T.Matrix4(), ro = new T.Vector3(), rd = new T.Vector3(), last = new T.Vector3(); let over = false, near = false, waveT = -1, hold = 0, held = null, drop = 1;
  function touchAt(o) {                                   // the first block of the front island under the mouse
    if (!over) return false; ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); inv.copy(o.g.matrixWorld).invert(); ro.copy(ray.ray.origin).applyMatrix4(inv); rd.copy(ray.ray.direction).transformDirection(inv);
    const c = cells(o), mid = -ro.dot(rd); if (ro.lengthSq() - mid * mid > 22) return false;
    for (let s = mid - 5; s < mid + 5; s += c.size * .6) if (c.has.has(X.key(Math.floor((ro.x + rd.x * s) / c.size + X.GRID), Math.floor((ro.y + rd.y * s) / c.size + X.GRID), Math.floor((ro.z + rd.z * s) / c.size + X.GRID)))) { hit.set(ro.x + rd.x * s, ro.y + rd.y * s, ro.z + rd.z * s); return true; }
    return false;
  }
  function wave(p) { if (!X) return; S.wave.value.set(p ? p.x : 0, p ? p.y : 1.4, p ? p.z : 0, 0); waveT = 0; }
  function stir(o, dt) {                                  // -> whether anything is loose
    const tr = S.trail.value, on = at.b === null && at.a !== WALLS, found = on && touchAt(o); if (found !== near) { near = found; cv.style.cursor = near ? 'pointer' : ''; }
    if (found) { if (tr[0].w < .05) tr[0].set(hit.x, hit.y, hit.z, tr[0].w); else { const k = 1 - Math.exp(-dt * 16); tr[0].x += (hit.x - tr[0].x) * k; tr[0].y += (hit.y - tr[0].y) * k; tr[0].z += (hit.z - tr[0].z) * k; }
      if (last.distanceTo(hit) > .55) { last.copy(hit); drop = drop % 4 + 1; tr[drop].set(hit.x, hit.y, hit.z, Math.min(1, tr[0].w)); } }
    tr[0].w += ((found ? .95 : 0) - tr[0].w) * (1 - Math.exp(-dt * (found ? 9 : 6))); for (let k = 1; k < 5; k++) tr[k].w = Math.max(0, tr[k].w - dt * 1.15);
    if (waveT >= 0) { waveT += dt / 1.15; if (waveT > 1) waveT = -1; S.wave.value.w = waveT; }
    const squeeze = on && held && !held.gone && clock - held.t > .24; hold += ((squeeze ? 1 : 0) - hold) * (1 - Math.exp(-dt * (squeeze ? 2.6 : 9))); if (hold < .01 && !squeeze) hold = 0; S.hold.value = hold;
    return on && (tr.some((v) => v.w > .1) || waveT >= 0 || hold > 0);
  }

  /* one frame */
  const v3 = new T.Vector3(); let tan = 1;
  function stand(d) {                                     // where place d in the queue is -> how far away, how far across
    const K = tall ? TALL : WIDE; let j = 1; while (j < K.length - 1 && K[j][0] < d) j++; const A = K[j - 1], B = K[j], u = clamp((d - A[0]) / (B[0] - A[0])), e = u * u * (3 - 2 * u), mix = (k) => A[k] + (B[k] - A[k]) * (k === 3 ? u : e), D = mix(3);
    v3.set(mix(1) * side * tan * D * st.camera.aspect, mix(2) * tan * D, -D); return [D, mix(1)];
  }
  function put(i, d, open, size, t, dt) {
    const o = isle(i), [D, across] = stand(d), rise = 1 - Math.pow(1 - clamp(open * 1.5 - Math.min(d, 6) * .08), 3), g = o.g; g.visible = true;
    v3.y -= (1 - rise) * D * .42; v3.applyMatrix4(st.camera.matrixWorld);
    g.position.set(v3.x, v3.y - .6 + Math.sin(t * .7 + i * 1.9) * .1, v3.z); g.scale.setScalar((.55 + .45 * rise) * Math.max(.001, size)); g.rotation.y = .32 - across * .5 + Math.sin(t * .22 + i) * .12; g.updateMatrixWorld();
    if (d < 1.6 || !dt || (n + i) % 3 === 0) o.m.tick(t + i * 3);       // far islands move at a third of the rate: nobody can tell
    const cast = d < .7; if (cast !== o.cast) { o.cast = cast; g.traverse((m) => { if (m.isMesh && m.material.isMeshLambertMaterial) m.castShadow = cast; }); }
    return o;
  }
  function place(t, dt) {
    clock = t; n++; if (dt) { lean[0] += (aim[0] * over - lean[0]) * dt * 2; lean[1] += (aim[1] * over - lean[1]) * dt * 2; opened = Math.min(1, opened + dt / 1.6); follow(dt); }
    const c = st.camera; c.position.set(lean[0] * .7, 3.4 + lean[1] * .3, 18.5); c.lookAt(lean[0] * .15, .4, 0); c.updateMatrixWorld(); tan = Math.tan(c.fov * Math.PI / 360); if (tall) room(tan, dt);
    const { a, b, v } = at, D0 = (tall ? TALL : WIDE).length - 1, seen = new Set(), wallOn = a === WALLS || b === WALLS; let built = 0;
    // the ones in front
    const A = a !== WALLS && !at.rain && (b === null || v < .3) ? put(mod(a), 0, 1, 1, t, dt) : null, B = b !== null && b !== WALLS ? put(mod(b), 0, 1, 1, t, dt) : null; if (A) seen.add(A.i); if (B) { seen.add(B.i); if (X) U.mB.value.copy(B.g.matrixWorld); }
    if (a !== WALLS) seen.add(mod(a));
    // the queue behind them. From one build to the next it moves up by one, and the first of it fades away as its blocks reach the front;
    // for a jump along the row, or the wall, it sinks out of the way
    const jump = b !== null && !at.step && !at.rain, from = b === null || at.step || at.rain || v < .5 ? (at.rain ? b : a) : b, part = at.step && b !== WALLS ? v : 0;
    const open = b === WALLS || a === WALLS ? (a === WALLS ? 0 : 1 - ease(0, .5, v)) : jump ? (v < .5 ? 1 - ease(0, .42, v) : ease(.5, 1, v)) : opened;
    if (from !== WALLS && open > 0) for (let q = 1; q <= D0 + 1; q++) {
      const i = mod(from + q), first = q === 1 && part > 0, d = first ? 1 : q - part, size = Math.min(1, (D0 + 1 - d) * 1.6) * (first ? 1 - ease(0, .34, part) : 1); if (d >= D0 + .98 || size <= .01 || (seen.has(i) && !first)) continue;
      if (!made.has(i) && dt && d > .6) { if (built) continue; built++; }
      const o = put(i, d, open, size, t, dt); seen.add(i); o.back = first ? n : 0;
    }
    if (X) { blocks(A, B, t, dt, wallOn); if (dt && b === null && n % 14 === 0 && clock - moved > .5) chore(); }
    made.forEach((o) => { if (!seen.has(o.i) || (a !== null && b !== null && o.i === mod(a) && !A && o !== B)) o.g.visible = false; }); if (n % 30 === 0) tidy();
  }
  // while nothing happens: get the next islands and the posters ready, one small thing at a time, so that no frame has to wait for them
  function chore() {
    if (x > .25) wall().load(); if (walls && walls.fresh) { walls.fresh(); walls.fresh = null; return; } if (at.a === WALLS) return;
    for (const d of [1, 2, -1, 3, 4, 5, 6]) { const i = mod(at.a + d); if (kept.has(i) && (made.has(i) || made.size > 12)) continue; const o = isle(i); if (!o.cells) cells(o); return; }
  }
  function blocks(A, B, t, dt, wallOn) {
    const { a, b, v } = at; let on = false; U.t.value = t; U.eye.value.copy(st.camera.position);
    const loose = A ? stir(A, dt || 0) : false;
    if (b === null) { X.u.value = 0; if (A) { if (loose) { X.set(cells(A), null); X.loosen(A, 0); U.mA.value.copy(A.g.matrixWorld); on = true; } else if (A.loose) X.tighten(A); } }
    else {
      X.u.value = v; on = true; const [D] = stand(0); v3.applyMatrix4(st.camera.matrixWorld); U.mid.value.copy(v3); U.size.value = clamp(tan * D * st.camera.aspect / 5.4, .55, 1.05); const w = at.rain ? 6 : b === WALLS ? 5 : WAYS[mod(b) % WAYS.length]; U.road.value = w; U.chunk.value = [.05, .05, .22, -.05, .2, .05, 0][w];
      const oa = a === WALLS || at.rain ? null : A || isle(mod(a)), ob = B; if (oa && !A) { put(mod(a), 0, 1, 1, t, 0); oa.g.visible = false; }
      const cb = b === WALLS ? wall().cells : cells(ob), ca = at.rain ? at.rain === true ? at.rain = X.rain(cb) : at.rain : cells(oa); X.set(ca, cb);
      if (b === WALLS) U.mB.value.copy(walls.mesh.matrixWorld); U.mA.value.copy(at.rain ? U.mB.value : oa.g.matrixWorld);
      if (A) X.loosen(A, 0); const c = b === WALLS ? DUSK : L[mod(b)].sky; U.warm.value.set(c[0]); U.warm2.value.set(c[1]).offsetHSL(0, .12, .26);
      if (ob) { if (v < .34 && ob.back === n) X.tighten(ob); else if (v < .69) ob.g.visible = false; else X.loosen(ob, 1); }
      ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); const r = ray.ray.direction; U.ray.value.set(r.x, r.y, r.z, over ? 1 : 0);
    }
    X.mesh.visible = on; made.forEach((o) => { if (o.loose && o !== A && o !== B) X.tighten(o); });
    if (walls) { const m = walls.mesh, show = wallOn && (a === WALLS || v > .68); m.visible = show; walls.own.u.value = b === null ? 1 : v; if (walls.fresh && a === WALLS) { walls.fresh(); walls.fresh = null; } if (wallOn) around(t, dt); }
  }

  /* the wall of posters: scrolling winds it, a drag spins it, the mouse picks one out */
  function wall() { if (!walls) { walls = X.wall(L.slice(0, N - 1), say.poster); around(clock, 0); } return walls; }
  function around(t, dt) {
    const m = walls.mesh, far = tall ? Math.max(18.5, 4.5 / (tan * st.camera.aspect), gap ? 5.6 / (tan * (1 - gap[0])) : 0) : 18.5, y = tall && gap ? -gap[0] * .94 : -.02; v3.set((tall ? 0 : .06) * tan * far * st.camera.aspect, y * tan * far, -far).applyMatrix4(st.camera.matrixWorld);
    if (dt) { if (!held) { spin += turnV * dt; turnV *= Math.exp(-dt * 2.2); } drift += dt * .06; }
    m.position.copy(v3); m.rotation.set(.1, drift + spin + (x - WALL) * 3.4, tall ? .05 : .13); m.scale.setScalar(tall ? .92 : 1); m.updateMatrixWorld();
    const o = walls.own, k = at.a === WALLS && over && !(held && held.gone) ? (ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera), walls.hit(ray.ray)) : -1, h = o.hot.value;
    if (k !== walls.on) { walls.on = k; if (k >= 0) { h.x = k; h.y = 0; } const g = $('tag'); g.hidden = k < 0 || touch; if (k >= 0) g.textContent = L[k].name; } h.y += ((k >= 0 ? 1 : 0) - h.y) * Math.min(1, dt * 12); o.dim.value = h.y; cv.style.cursor = k >= 0 ? 'pointer' : '';
  }

  /* the mouse and fingers: move to stir, drag to turn, tap the front island for its card, tap another to bring it here, press and hold to take it apart */
  const point = (e) => { const r = cv.getBoundingClientRect(); aim = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; over = true; $('tag').style.transform = `translate(${Math.min(e.clientX - r.left, r.width - 210)}px,${e.clientY - r.top}px)`; };
  hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || held) { point(e); idle = 0; } }, { passive: true });
  hero.addEventListener('pointerleave', () => { over = false; $('tag').hidden = true; });
  cv.addEventListener('pointerdown', (e) => { if (e.button) return; point(e); idle = 0; held = { x: e.clientX, y: e.clientY, last: e.clientX, v: 0, t: clock, at: e.timeStamp, spin, gone: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!held) return; const w = cv.clientWidth, dx = e.clientX - held.x; held.v = held.v * .6 + (e.clientX - held.last) * .4; held.last = e.clientX; if (Math.hypot(dx, e.clientY - held.y) > 8) held.gone = true; if (!held.gone) return;
    if (at.a === WALLS) spin = held.spin + dx * .007; else if (hold < .3) { pull = clamp(dx / Math.min(w * .42, 460), -1, 1); if (still()) st.draw(); } });
  const letGo = (e) => {
    if (!held) return; const h = held; held = null; idle = 0; if (e.pointerType !== 'mouse') over = false;
    if (at.a === WALLS) { if (h.gone) { turnV = clamp(h.v * .3, -5, 5); return; } if (e.type !== 'pointerup') return; const k = walls.hit((ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera), ray.ray)); if (k >= 0) say.open(k); return; }
    if (h.gone) { const p = e.type === 'pointercancel' ? 0 : pull + clamp(h.v * .03, -.6, .6); pull = 0; if (Math.abs(p) > .3) move(p > 0 ? -1 : 1); else if (still()) st.draw(); return; }
    if (e.type !== 'pointerup') return; if (X && e.timeStamp - h.at > 400) { wave(null); return; }
    ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); const w = ray.intersectObjects([...made.values()].filter((o) => o.g.visible).map((o) => o.g), true)[0]; if (!w || at.b !== null) return;
    const i = w.object.userData.i; if (i !== mod(stop(at.a))) return go(i); if (X) { wave(made.get(i).g.worldToLocal(w.point.clone())); }
    if (typeof said === 'string') { picked = true; if (still()) say.front(i); } else setTimeout(() => say.open(i), X ? 420 : 0);
  };
  cv.addEventListener('pointerup', letGo); cv.addEventListener('pointercancel', letGo); cv.addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });

  /* picking: one step along, or straight to a build */
  const still = () => !film;
  function move(d) { picked = true; idle = 0; chosen = clock; shift += d; if (still()) { at = { a: shift, b: null, v: 0 }; want = shift; said = mod(shift); st.look(L[said].sky); say.front(said); st.draw(); } }
  function go(i, step) { if (said === WALLS) return; const cur = mod(Math.round(want)), d = step || mod(i - cur + Math.floor(N / 2)) - Math.floor(N / 2); if (d) return move(d); picked = true; if (still()) { said = i; say.front(i); } else wave(null); }

  st.size = (w, h) => { tall = w < 761 || h > w; const c = st.camera; c.fov = tall ? clamp(2 * Math.atan(3.15 / 21 / (w / h)) * 57.3, 28, 50) : 31; side = tall ? 1 : .6; gap = null; if (tall) c.setViewOffset(w, h, 0, 0, w, h); else c.setViewOffset(w, h, -w * .2, h * .02, w, h); };
  // the first builds are made ready before anything moves, a piece at a time, so the page stays free
  const breathe = () => new Promise((r) => setTimeout(r)); if (film) { for (let i = 0; i < 6; i++) { cells(isle(i)); await breathe(); } wall(); await breathe(); X.warm(made.get(0), walls); await breathe(); }
  const [i0, chose] = say.now(); shift = i0; picked = chose; clock = moved = st.time;
  const here = () => { const r = Math.round(scrolled()); at = { a: r > LAST ? WALLS : shift + r, b: null, v: 0 }; return r; };
  if (film) { if (here()) opened = 1; else at = { a: shift, b: shift, v: 0, rain: true }; } else { at.a = want = shift; if (shift) st.look(L[mod(shift)].sky, true); }
  st.frame = place; st.fit(); hero.classList.add('is-live');
  // coming back to the sky from further down the page: be there already
  if (film) new IntersectionObserver((e) => { if (e[e.length - 1].isIntersecting && !at.rain) here(); }).observe(hero);
  return { st, go, pose: (o) => { at = o; }, walls: wall, get wall() { return said === WALLS; }, still, info: () => ({ at: { ...at, rain: !!at.rain }, x, want, said, made: made.size, calls: st.R.info.render.calls, tris: st.R.info.render.triangles }) };
};
