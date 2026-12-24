/* Fresh Practical: the close-up. A small live picture of the vessel you just used, straight on, against a white tile
   (or black card for white solids and bubbles, as a teacher would), so the colour, the precipitate and the bubbles are easy to see. It is a second look at the same scene, drawn into a corner
   of the same canvas, and only the vessel is in it (layer 1), so it costs almost nothing. */
(function () {
  'use strict';
  const T = window.THREE, W = window.WORLD, L = window.LAB; if (!W || W.noGL || !L) return;
  const el = document.getElementById('lens'), view = el.querySelector('.lens-v'), cap = el.querySelector('figcaption'), stage = document.getElementById('stage');
  const cam = new T.PerspectiveCamera(20, 1, 0.5, 60); cam.layers.set(1); W.scene.traverse(o => { if (o.isLight || o.isPoints) o.layers.enable(1); });
  const white = W.lin(0xf3f4ef), black = W.lin(0x2c3a34), tile = white.clone(), c = new T.Vector3(), q = new T.Quaternion(), up = new T.Vector3(); let it = null, box = null, name = '', fr = 0, dark = false, k = 0;
  const has = i => i.v && (i.v.vol > 0.02 || Object.keys(i.v.m).some(k => i.v.m[k] > 1e-4)), here = i => i && (i.placed || i.out) && L.items.includes(i) && has(i) && Math.hypot(i.g.getWorldPosition(c).x - W.me.x, c.z - W.me.z) < 21;
  const measure = () => { const s = stage.getBoundingClientRect(), r = view.getBoundingClientRect(); box = r.width ? { x: r.left - s.left, y: s.bottom - r.bottom, w: r.width, h: r.height } : null; };
  const ro = new ResizeObserver(() => { box = null; W.kick(); }); ro.observe(stage); ro.observe(view);
  L.closeUp = i => { if (it && it !== i) it.g.traverse(o => o.layers.disable(1)); it = i; W.kick(); };
  W.after.push(() => {
    const on = here(it); if (el.hidden === on) { el.hidden = !on; box = null; } if (!on) return; if (!box) measure(); if (!box) return;
    if (name !== it.n) { name = it.n; fr = 0; dark = false; cap.textContent = name; }
    it.g.traverse(o => o.layers.enable(1));
    // straight on from where you stand, a little above (looking down into a basin), close enough to fill the picture with what is in it
    const F = Math.min(it.h, Math.max(it.top * 1.25 + 0.3, it.h * 0.5, it.r * 2)); fr += (F - fr) * (fr ? 0.12 : 1); if (Math.abs(F - fr) > 0.01) W.kick(60);
    it.g.getWorldQuaternion(q); up.set(0, 1, 0).applyQuaternion(q); it.g.getWorldPosition(c).addScaledVector(up, fr / 2);
    const asp = box.w / box.h, t = Math.tan(cam.fov * Math.PI / 360), far = Math.max(fr * 0.56, it.r * 1.14 / asp) / t + it.r, a = Math.atan2(W.me.x - c.x, W.me.z - c.z);
    cam.aspect = asp; cam.updateProjectionMatrix(); const s = it.id === 'basin' ? 0.8 : 0.13, f = it.id === 'basin' ? 0.62 : 1; cam.position.set(c.x + Math.sin(a) * far * f, c.y + far * s, c.z + Math.cos(a) * far * f); cam.lookAt(c);
    const l = window.CHEM.look(it.v), p = l.pcol; dark = l.a < 0.12 && (dark || it.rate > 0.002 || l.ppt > 0 && Math.min(p >> 16, p >> 8 & 255) > 205); const to = dark ? 1 : 0; if (k !== to) { k = Math.abs(to - k) < 0.02 ? to : k + (to - k) * 0.2; W.kick(60); } tile.copy(white).lerp(black, k);
    const r = W.renderer, bg = W.scene.background, sh = r.shadowMap.enabled; W.scene.background = tile; r.setScissorTest(true); r.setScissor(box.x, box.y, box.w, box.h); r.setViewport(box.x, box.y, box.w, box.h);
    r.render(W.scene, cam);
    W.scene.background = bg; r.shadowMap.enabled = sh; r.setScissorTest(false); r.setViewport(0, 0, stage.clientWidth, stage.clientHeight);
  });
})();
