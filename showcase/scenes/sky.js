// Fresh Showcase · a build's own island: its blocks (blocks.js) fall out of the sky and build it, with the next islands behind it. The mouse or a tap knocks
// blocks loose, a drag turns it round, and press and hold takes it apart. So does scrolling down, on the way to How we made it.
window.FreshScenes.sky = async (kit) => {
  if (!window.FreshBlocks) await kit.load('scenes/blocks.js?v=3');
  const { F, T, L, st, clamp, ease, touch, small } = kit, $ = (id) => document.getElementById(id), hero = $('sky'), cv = $('isles'), N = L.length;
  const WAYS = [4, 0, 3, 1, 2];                         // how the blocks travel (way() in blocks.js) when one island turns into another
  const root = new T.Group(); root.visible = false; st.scene.add(root); const X = FreshBlocks(st, small ? 1450 : touch ? 2100 : 2600), U = X.uni, mod = (n) => ((n % N) + N) % N;

  // where each island stands, by its place in the queue (0 is in front): across the free part of the screen and up it (-1 to 1), and how far away
  const WIDE = [[0, .02, -.12, 18.5], [1, .74, .3, 31], [2, -.44, .42, 40], [3, .16, .56, 50], [4, .84, .62, 60], [5, -.3, .68, 72], [6, .46, .72, 86]];
  // (on an upright screen the front one is fitted under the words, whatever their height: see room)
  const TALL = [[0, 0, -.2, 21], [1, .66, .0, 50], [2, -.68, .02, 56], [3, .2, .1, 76], [4, -.3, .12, 92], [5, .84, .13, 104]], BACK = TALL.map((k) => k[2]);
  let tall = false, side = .6, n = 0, clock = st.time, gap = null, aim = [0, 0], lean = [0, 0];
  function room(tan) {
    if (n % 10 === 1 || !gap) { const r = hero.getBoundingClientRect(); gap = [($('say').getBoundingClientRect().bottom - r.top + 8) / r.height, 1 - 26 / r.height]; }
    const D = clamp(7.4 / (2 * tan * Math.max(.1, gap[1] - gap[0])), 21, 38); TALL[0][3] = D; TALL[0][2] = 1 - gap[0] - gap[1] + .1 / (tan * D);
    for (let q = 1; q < TALL.length; q++) TALL[q][2] = BACK[q] + Math.min(0, .7 - 2 * gap[0]);
  }

  /* the islands: built when they come near and thrown away when they are long gone, so only about a dozen exist at once. Their blocks are kept */
  const made = new Map(), kept = new Map();
  function isle(i) { let o = made.get(i); if (!o) { const m = F.make[L[i].isle](), g = new T.Group(); g.add(m.group); g.traverse((x) => { x.userData.i = i; x.castShadow = false; }); root.add(g); o = { m, g, i, cast: false, loose: false, cells: kept.get(i) }; made.set(i, o); } o.used = n; return o; }
  function cells(o) { if (!o.cells) { const g = o.m.group; o.g.remove(g); o.m.tick(clock + o.i * 3); o.cells = X.cells(g); o.g.add(g); kept.set(o.i, o.cells); } return o.cells; }
  function tidy() { if (made.size < 15) return; const old = [...made.values()].sort((a, b) => a.used - b.used)[0]; if (old.used > n - 60) return; root.remove(old.g); X.free(old); made.delete(old.i); }

  /* which build is in front: `want`. `at` is what the picture shows: standing at a (b is null), or v of the way from a to b (from the sky, with rain) */
  let mine = false, at = { a: 0, b: null, v: 0 }, want = 0, opened = 0, yaw = 0, turn = 0, apart = 0;
  function follow(dt) {
    if (at.b === null) { if (at.a !== want) { at = { a: at.a, b: want, v: 0 }; yaw = turn = 0; } return; }
    const most = dt * (at.rain ? .5 : .85), d = 1 - at.v; at.v = d < .002 ? 1 : at.v + Math.min(most, d * (1 - Math.exp(-dt * 11))); if (at.v === 1) at = { a: at.b, b: null, v: 0 };
  }

  /* knocking blocks loose: under the mouse and a little behind it, in a wave from a tap, or all of them while the island is held */
  const S = X.shared, hit = new T.Vector3(), ray = new T.Raycaster(), inv = new T.Matrix4(), ro = new T.Vector3(), rd = new T.Vector3(), last = new T.Vector3(); let over = false, near = false, waveT = -1, hold = 0, held = null, drop = 1;
  function touchAt(o) {                                   // the first block of the front island under the mouse
    if (!over) return false; ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); inv.copy(o.g.matrixWorld).invert(); ro.copy(ray.ray.origin).applyMatrix4(inv); rd.copy(ray.ray.direction).transformDirection(inv);
    const c = cells(o), mid = -ro.dot(rd); if (ro.lengthSq() - mid * mid > 22) return false;
    for (let s = mid - 5; s < mid + 5; s += c.size * .6) if (c.has.has(X.key(Math.floor((ro.x + rd.x * s) / c.size + X.GRID), Math.floor((ro.y + rd.y * s) / c.size + X.GRID), Math.floor((ro.z + rd.z * s) / c.size + X.GRID)))) { hit.set(ro.x + rd.x * s, ro.y + rd.y * s, ro.z + rd.z * s); return true; }
    return false;
  }
  function wave(p) { S.wave.value.set(p ? p.x : 0, p ? p.y : 1.4, p ? p.z : 0, 0); waveT = 0; }
  function stir(o, dt) {                                  // -> whether anything is loose
    const tr = S.trail.value, on = at.b === null, found = on && touchAt(o); if (found !== near) { near = found; cv.style.cursor = near ? 'pointer' : ''; }
    if (found) { if (tr[0].w < .05) tr[0].set(hit.x, hit.y, hit.z, tr[0].w); else { const k = 1 - Math.exp(-dt * 16); tr[0].x += (hit.x - tr[0].x) * k; tr[0].y += (hit.y - tr[0].y) * k; tr[0].z += (hit.z - tr[0].z) * k; }
      if (last.distanceTo(hit) > .55) { last.copy(hit); drop = drop % 4 + 1; tr[drop].set(hit.x, hit.y, hit.z, Math.min(1, tr[0].w)); } }
    tr[0].w += ((found ? .95 : 0) - tr[0].w) * (1 - Math.exp(-dt * (found ? 9 : 6))); for (let k = 1; k < 5; k++) tr[k].w = Math.max(0, tr[k].w - dt * 1.15);
    if (waveT >= 0) { waveT += dt / 1.15; if (waveT > 1) waveT = -1; S.wave.value.w = waveT; }
    const squeeze = on && held && !held.gone && clock - held.t > .24, to = squeeze ? 1 : on ? apart : 0; hold += (to - hold) * (1 - Math.exp(-dt * (squeeze ? 2.6 : 9))); if (hold < .01 && !to) hold = 0; S.hold.value = hold;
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
    g.position.set(v3.x, v3.y - .6 + Math.sin(t * .7 + i * 1.9) * .1, v3.z); g.scale.setScalar((.55 + .45 * rise) * Math.max(.001, size)); g.rotation.y = .32 - across * .5 + Math.sin(t * .22 + i) * .12 + (d ? 0 : yaw); g.updateMatrixWorld();
    if (d < 1.6 || !dt || (n + i) % 3 === 0) o.m.tick(t + i * 3);       // far islands move at a third of the rate: nobody can tell
    const cast = d < .7; if (cast !== o.cast) { o.cast = cast; g.traverse((m) => { if (m.isMesh && m.material.isMeshLambertMaterial) m.castShadow = cast; }); }
    return o;
  }
  function place(t, dt) {
    clock = t; n++; if (dt) { lean[0] += (aim[0] * over - lean[0]) * dt * 2; lean[1] += (aim[1] * over - lean[1]) * dt * 2; opened = Math.min(1, opened + dt / 1.6); follow(dt); if (held && held.gone) turn = held.v / Math.max(dt, .008); else { yaw += turn * dt; turn *= Math.exp(-dt * 2.4); } if (held) held.v = 0; }
    const c = st.camera; c.position.set(lean[0] * .7, 3.4 + lean[1] * .3, 18.5); c.lookAt(lean[0] * .15, .4, 0); c.updateMatrixWorld(); tan = Math.tan(c.fov * Math.PI / 360); if (tall) room(tan);
    const { a, b, v } = at, D0 = (tall ? TALL : WIDE).length - 1, seen = new Set(); let built = 0;
    // the ones in front
    const A = !at.rain && (b === null || v < .3) ? put(mod(a), 0, 1, 1, t, dt) : null, B = b !== null ? put(mod(b), 0, 1, 1, t, dt) : null; if (A) seen.add(A.i); if (B) { seen.add(B.i); U.mB.value.copy(B.g.matrixWorld); }
    seen.add(mod(a));
    // the queue behind them. When the island in front changes, it sinks out of the way and comes up again
    const from = b === null || (!at.rain && v < .5) ? a : b, open = b === null || at.rain ? opened : v < .5 ? 1 - ease(0, .42, v) : ease(.5, 1, v);
    if (open > 0) for (let q = 1; q <= D0; q++) { const i = mod(from + q); if (seen.has(i)) continue; if (!made.has(i) && dt) { if (built) continue; built++; } put(i, q, open, 1, t, dt); seen.add(i); }
    blocks(A, B, t, dt);
    made.forEach((o) => { if (!seen.has(o.i) || (b !== null && o.i === mod(a) && !A && o !== B)) o.g.visible = false; }); if (n % 30 === 0) tidy();
  }
  function blocks(A, B, t, dt) {
    const { a, b, v } = at; let on = false; U.t.value = t; U.eye.value.copy(st.camera.position);
    const loose = A ? stir(A, dt || 0) : false;
    if (b === null) { X.u.value = 0; if (A) { if (loose) { X.set(cells(A), null); X.loosen(A, 0); U.mA.value.copy(A.g.matrixWorld); on = true; } else if (A.loose) X.tighten(A); } }
    else {
      X.u.value = v; on = true; const [D] = stand(0); v3.applyMatrix4(st.camera.matrixWorld); U.mid.value.copy(v3); U.size.value = clamp(tan * D * st.camera.aspect / 5.4, .55, 1.05); const w = at.rain ? 6 : WAYS[mod(b) % WAYS.length]; U.road.value = w; U.chunk.value = [.05, .05, .22, -.05, .2, 0, 0][w];
      const oa = at.rain ? null : A || isle(mod(a)), ob = B; if (oa && !A) { put(mod(a), 0, 1, 1, t, 0); oa.g.visible = false; }
      const cb = cells(ob), ca = at.rain ? at.rain === true ? at.rain = X.rain(cb) : at.rain : cells(oa); X.set(ca, cb);
      U.mA.value.copy(at.rain ? U.mB.value : oa.g.matrixWorld);
      if (A) X.loosen(A, 0); const c = L[mod(b)].sky; U.warm.value.set(c[0]); U.warm2.value.set(c[1]).offsetHSL(0, .12, .26);
      if (v < .69) ob.g.visible = false; else X.loosen(ob, 1);
      ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); const r = ray.ray.direction; U.ray.value.set(r.x, r.y, r.z, over ? 1 : 0);
    }
    X.mesh.visible = on; made.forEach((o) => { if (o.loose && o !== A && o !== B) X.tighten(o); });
  }

  /* the mouse and fingers: move to stir, tap for a wave through the blocks, drag to turn it round, press and hold to take it apart */
  const point = (e) => { const r = cv.getBoundingClientRect(); aim = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; over = true; };
  hero.addEventListener('pointermove', (e) => { if (mine && (e.pointerType === 'mouse' || held)) point(e); }, { passive: true });
  hero.addEventListener('pointerleave', () => { over = false; });
  cv.addEventListener('pointerdown', (e) => { if (e.button || !mine) return; point(e); held = { x: e.clientX, y: e.clientY, last: e.clientX, v: 0, t: clock, at: e.timeStamp, gone: false }; turn = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!held) return; const d = (e.clientX - held.last) / cv.clientWidth * 7; held.last = e.clientX; if (Math.hypot(e.clientX - held.x, e.clientY - held.y) > 8) held.gone = true; if (held.gone && hold < .3) { yaw += d; held.v += d; } });
  const letGo = (e) => {
    if (!held) return; const h = held; held = null; if (e.pointerType !== 'mouse') over = false; if (h.gone) { turn = clamp(turn, -5, 5); return; } turn = 0; if (e.type !== 'pointerup' || at.b !== null) return; if (e.timeStamp - h.at > 400) { wave(null); return; }
    ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); const o = made.get(mod(at.a)), w = ray.intersectObject(o.g, true)[0]; if (w) wave(o.g.worldToLocal(w.point.clone()));
  };
  cv.addEventListener('pointerup', letGo); cv.addEventListener('pointercancel', letGo); cv.addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });

  // the build on the page, and the ones behind it, are made ready before the curtain opens
  const now = () => { const b = kit.step().build; return b === undefined ? 0 : b; };
  want = now(); cells(isle(want)); await kit.rest(); for (let i = 1; i < 6; i++) { isle(mod(want + i)); await kit.rest(); } X.warm(made.get(want)); await kit.breathe();
  return {
    sky: true,
    size(w, h) { tall = w < 761 || h > w; const c = st.camera; c.fov = tall ? clamp(2 * Math.atan(3.15 / 21 / (w / h)) * 57.3, 28, 50) : 31; side = tall ? 1 : .6; gap = null; if (tall) c.setViewOffset(w, h, 0, 0, w, h); else c.setViewOffset(w, h, -w * .2, h * .02, w, h); c.updateProjectionMatrix(); },
    step() { want = now(); st.look(L[want].sky); },
    enter() { mine = root.visible = true; st.sky.visible = true; st.sky.material.uniforms.sun.value.set(.93, .4); clock = st.time; opened = yaw = turn = hold = 0; held = null; const s = st.sun; s.position.set(8, 13, 12); s.target.position.set(0, 0, 0); Object.assign(s.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5 }); s.shadow.camera.updateProjectionMatrix(); want = now(); at = { a: want, b: want, v: 0, rain: true }; st.look(L[want].sky, true); },
    leave() { mine = over = root.visible = X.mesh.visible = false; held = null; cv.style.cursor = ''; },
    frame(p, t, dt) { apart = ease(.06, .5, p); place(t, dt); },
  };
};
