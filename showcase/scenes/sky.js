// Fresh Showcase · a build's own island, alone in its own sky: its blocks (blocks.js) fall and build it. The mouse or a tap knocks blocks loose, a drag turns
// it round, and press and hold takes it apart. So does scrolling down, on the way to How we made it.
window.FreshScenes.sky = async (kit) => {
  if (!window.FreshBlocks) await kit.load('scenes/blocks.js?v=3');
  const { F, T, L, st, clamp, ease, touch, small } = kit, $ = (id) => document.getElementById(id), hero = $('sky'), cv = $('isles');
  const WAYS = [4, 0, 3, 1, 2];                         // how the blocks travel (way() in blocks.js) when one island turns into another
  const root = new T.Group(); root.visible = false; st.scene.add(root); const X = FreshBlocks(st, small ? 1450 : touch ? 2100 : 2600), U = X.uni;

  // where it stands: across the free part of the screen and up it (-1 to 1), and how far away. On an upright screen it is fitted under the words
  let tall = false, stand = [0, 0, 16.5], n = 0, clock = st.time, gap = null, aim = [0, 0], lean = [0, 0];
  function room(tan) {
    if (n % 10 === 1 || !gap) { const r = hero.getBoundingClientRect(); gap = [($('say').getBoundingClientRect().bottom - r.top + 8) / r.height, 1 - 26 / r.height]; }
    const D = clamp(7.2 / (2 * tan * Math.max(.1, gap[1] - gap[0])), 17, 38); stand = [0, 1 - gap[0] - gap[1] + .1 / (tan * D), D];
  }

  /* the islands that have been looked at. The oldest are thrown away; their blocks are kept */
  const made = new Map(), kept = new Map();
  function isle(i) { let o = made.get(i); if (!o) { const m = F.make[L[i].isle](), g = new T.Group(); g.add(m.group); g.traverse((x) => { x.userData.i = i; x.castShadow = false; }); root.add(g); o = { m, g, i, cast: false, loose: false, cells: kept.get(i) }; made.set(i, o); } o.used = n; return o; }
  function cells(o) { if (!o.cells) { const g = o.m.group; o.g.remove(g); o.m.tick(clock + o.i * 3); o.cells = X.cells(g); o.g.add(g); kept.set(o.i, o.cells); } return o.cells; }
  function tidy() { if (made.size < 6) return; const old = [...made.values()].sort((a, b) => a.used - b.used)[0]; if (old.used > n - 60) return; root.remove(old.g); X.free(old); made.delete(old.i); }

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
  function place3() { const [x, y, D] = stand; v3.set(x * tan * D * st.camera.aspect, y * tan * D, -D); return D; }
  function put(i, t) {
    const o = isle(i), D = place3(), rise = 1 - Math.pow(1 - opened, 3), g = o.g; g.visible = true; v3.y -= (1 - rise) * D * .1; v3.applyMatrix4(st.camera.matrixWorld);
    g.position.set(v3.x, v3.y - .6 + Math.sin(t * .7 + i * 1.9) * .1, v3.z); g.rotation.y = .32 + Math.sin(t * .22 + i) * .12 + yaw; g.updateMatrixWorld(); o.m.tick(t + i * 3);
    if (!o.cast) { o.cast = true; g.traverse((m) => { if (m.isMesh && m.material.isMeshLambertMaterial) m.castShadow = true; }); }
    return o;
  }
  function place(t, dt) {
    clock = t; n++; if (dt) { lean[0] += (aim[0] * over - lean[0]) * dt * 2; lean[1] += (aim[1] * over - lean[1]) * dt * 2; opened = Math.min(1, opened + dt / 1.6); follow(dt); if (held && held.gone) turn = held.v / Math.max(dt, .008); else { yaw += turn * dt; turn *= Math.exp(-dt * 2.4); } if (held) held.v = 0; }
    const c = st.camera; c.position.set(lean[0] * .7, 3.4 + lean[1] * .3, 18.5); c.lookAt(lean[0] * .15, .4, 0); c.updateMatrixWorld(); tan = Math.tan(c.fov * Math.PI / 360); if (tall) room(tan);
    const { a, b, v } = at, A = !at.rain && (b === null || v < .3) ? put(a, t) : null, B = b !== null ? put(b, t) : null; if (B) U.mB.value.copy(B.g.matrixWorld);
    blocks(A, B, t, dt);
    made.forEach((o) => { if (o !== A && o !== B) o.g.visible = false; }); if (n % 30 === 0) tidy();
  }
  function blocks(A, B, t, dt) {
    const { a, b, v } = at; let on = false; U.t.value = t; U.eye.value.copy(st.camera.position);
    const loose = A ? stir(A, dt || 0) : false;
    if (b === null) { X.u.value = 0; if (A) { if (loose) { X.set(cells(A), null); X.loosen(A, 0); U.mA.value.copy(A.g.matrixWorld); on = true; } else if (A.loose) X.tighten(A); } }
    else {
      X.u.value = v; on = true; const D = place3(); v3.applyMatrix4(st.camera.matrixWorld); U.mid.value.copy(v3); U.size.value = clamp(tan * D * st.camera.aspect / 5.4, .55, 1.05); const w = at.rain ? 6 : WAYS[b % WAYS.length]; U.road.value = w; U.chunk.value = [.05, .05, .22, -.05, .2, 0, 0][w];
      const oa = at.rain ? null : A || isle(a), ob = B; if (oa && !A) { put(a, t); oa.g.visible = false; }
      const cb = cells(ob), ca = at.rain ? at.rain === true ? at.rain = X.rain(cb) : at.rain : cells(oa); X.set(ca, cb);
      U.mA.value.copy(at.rain ? U.mB.value : oa.g.matrixWorld);
      if (A) X.loosen(A, 0); const c = L[b].sky; U.warm.value.set(c[0]); U.warm2.value.set(c[1]).offsetHSL(0, .12, .26);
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
    ray.setFromCamera({ x: aim[0], y: aim[1] }, st.camera); const o = made.get(at.a), w = ray.intersectObject(o.g, true)[0]; if (w) wave(o.g.worldToLocal(w.point.clone()));
  };
  cv.addEventListener('pointerup', letGo); cv.addEventListener('pointercancel', letGo); cv.addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });

  const puffs = (on) => st.scene.children.forEach((m) => { if (m.isInstancedMesh && m !== X.mesh) m.visible = on; });          // a clear sky: no clouds here
  // the build on the page is made ready first
  const sky = () => [...L[want].sky, .93];             // its own colours, with only a few stars
  const now = () => { const b = kit.step().build; return b === undefined ? 0 : b; };
  want = now(); cells(isle(want)); await kit.rest(); X.warm(made.get(want)); await kit.breathe();
  return {
    sky: true,
    size(w, h) { tall = w < 761 || h > w; st.sky.material.uniforms.sun.value.set(...(tall ? [.84, .52] : [.585, .8])); const c = st.camera; c.fov = tall ? clamp(2 * Math.atan(3.15 / 21 / (w / h)) * 57.3, 28, 50) : 31; if (!tall) stand = [0, -.03, clamp(3.1 / (Math.tan(15.5 * Math.PI / 180) * w / h * .5), 15.5, 24)]; gap = null; if (tall) c.setViewOffset(w, h, 0, 0, w, h); else c.setViewOffset(w, h, -w * .23, 0, w, h); c.updateProjectionMatrix(); },
    step() { want = now(); st.look(sky()); },
    enter() { mine = root.visible = true; st.sky.visible = true; puffs(false); clock = st.time; opened = yaw = turn = hold = 0; held = null; const s = st.sun; s.position.set(8, 13, 12); s.target.position.set(0, 0, 0); Object.assign(s.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5 }); s.shadow.camera.updateProjectionMatrix(); want = now(); at = { a: want, b: want, v: 0, rain: true }; st.look(sky(), true); },
    leave() { puffs(true); mine = over = root.visible = X.mesh.visible = false; held = null; cv.style.cursor = ''; },
    frame(p, t, dt) { apart = ease(.06, .5, p); place(t, dt); },
  };
};
