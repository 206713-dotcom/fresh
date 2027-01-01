// Fresh Showcase · the pictures behind the steps, one scene each, and the way from one to the next: what was tapped grows into the next screen, in that
// screen's own colour, and Back shrinks a screen into the answer it came from.
//   await FreshFilm(say)      say is what showcase.js gives: scenes (its list of them), list (the builds), at() -> the number of the scene the next step needs,
//                             view() puts that step on the page, step() -> the step itself, open(i) goes to a build, pic(build), ground() -> its two colours, from below up
// Only the scene on the screen is drawn, and each is a file of its own in scenes/, fetched and built when a step needs it (or is about to). A scene is
//   FreshScenes.<id> = async (kit) => ({ scene, camera, frame(p, t, dt), size?(w, h), tap?() -> number of a build to open, press?(), let?(), enter?(), leave?(), step?(), ready?() })
//   p is how far the page has been scrolled past the picture, 0 to 1. step() is called when the step changes and the scene stays; while ready() is false the
//   screen keeps its plain colour. kit (below) has the pointer, the free part of the screen, hint() -> the answer that is pointed at, and what the scenes share.
//   A scene that stands in the sky of the islands (sky.js) says sky: true, and uses st.scene and st.camera in place of its own.
window.FreshScenes = window.FreshScenes || {};
window.FreshFilm = async (say) => {
  const T = window.THREE, F = window.FreshIsle, $ = (id) => document.getElementById(id), hero = $('sky'), cv = $('isles'), L = say.list, SCENES = say.scenes;
  const st = F && F.stage(cv, { horizon: .13, sun: [.93, .4], shade: 5.5, light: [8, 13, 12], look: L[0].sky }); if (!st || !st.R.capabilities.isWebGL2) return null; const touch = st.touch;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, breathe = () => new Promise((r) => setTimeout(() => { since = performance.now(); r(); })), rest = async () => { if (performance.now() - since > (shut() ? 30 : 7)) await breathe(); };          // rest: in long work, stops now and then so that the page keeps moving
  let since = 0, hinted = null;
  // a plain ground, for a step that is only a list
  window.FreshScenes.plain = async (kit) => { const scene = new T.Scene(), g = say.scenes.find((s) => s.id === 'plain').ground; scene.add(kit.ground(...g)); return { scene, camera: new T.Camera(), frame() {} }; };

  /* what the scenes share */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  const I = { x: 0, y: 0, vx: 0, vy: 0, over: false, held: null, ray: new T.Raycaster() };          // the pointer: where it is (-1 to 1), how fast it moves (in screens a second), what it holds
  const free = { x: 0, y: 0, w: 1, h: 1, tall: false };                                          // the part of the screen no words or buttons stand on, in pixels
  const NOISE = 'float grain(){return (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;}';
  const kit = {
    T, F, st, L, say, load, touch, I, free, clamp, ease, breathe, rest, small: Math.min(innerWidth, innerHeight) < 700, pic: say.pic, poster: say.poster, open: say.open, step: say.step, NOISE,
    part: F.part, hash: (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); },
    // a camera at distance D, set so that something sx by sy fits the free part of the screen, in its middle (or to one side of it, dx, dy in its own size)
    fit(c, sx, sy, D, dx = 0, dy = 0) { const k = Math.min(free.w / sx, free.h / sy), w = st.w, h = st.h; c.aspect = w / h; c.fov = 2 * Math.atan(h / k / 2 / D) * 180 / Math.PI; c.setViewOffset(w, h, -(free.x + free.w * (.5 + dx) - w / 2), -(free.y + free.h * (.5 + dy) - h / 2), w, h); c.updateProjectionMatrix(); return k; },
    // the ground of a scene: one sheet behind everything. `body` works on `vec3 c` (and has uv v, the time t and the shape of the screen a)
    ground(low, high, body = '') { const u = { a: { value: 1 }, t: { value: 0 }, low: { value: new T.Color(low) }, high: { value: new T.Color(high) }, spot: { value: new T.Vector2(.5, .5) } }, m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;uniform float a,t;uniform vec3 low,high;uniform vec2 spot;${NOISE}void main(){vec3 c=mix(low,high,smoothstep(0.,1.,v.y));${body}gl_FragColor=vec4(c+grain(),1.);}` })); m.frustumCulled = false; m.renderOrder = -10; m.u = u; return m; },
    // the same ground once more, in front of everything above and below the free part of an upright screen, so that nothing stands behind the words there
    veil(g) { const m = new T.Mesh(g.geometry, g.material.clone()), u = m.material.uniforms = { ...g.u, band: { value: new T.Vector4() } }; m.material.transparent = true; m.material.fragmentShader = g.material.fragmentShader.replace('uniform vec2 spot;', 'uniform vec2 spot;uniform vec4 band;').replace('c+grain(),1.)', 'c+grain(),max(smoothstep(band.x,band.y,v.y),smoothstep(band.w,band.z,v.y)))'); m.frustumCulled = false; m.renderOrder = 50; m.size = () => { const h = st.h, a = 1 - free.y / h, b = 1 - (free.y + free.h) / h; m.visible = free.tall; u.band.value.set(a - .07, a, b, b + .07); }; return m; },
    // where a point of the scene is on the screen, 0 to 1 across and up
    spot(m, c, x, y, z) { P.set(x, y, z).project(c); m.u.spot.value.set((P.x + 1) / 2, (P.y + 1) / 2); m.u.a.value = st.w / st.h; },
    // the names in the sheets of pictures are set in Fresh's own letters
    font: () => Promise.all([document.fonts.load('700 40px "Bodoni Moda"'), document.fonts.load('italic 500 40px "Bodoni Moda"')]).catch(() => {}),
    /* one sheet with a picture (`src`) for each build of `list`. paint(g, build, w, h, picture or null) draws one at 0, 0. First without pictures, at once; they are
       fetched one by one after that, and the sheet goes to the card once more when they are all in */
    sheet(list, w, h, across, paint, src = say.pic) {
      const c = document.createElement('canvas'); c.width = w * across; c.height = h * Math.ceil(list.length / across); const g = c.getContext('2d'), tex = new T.CanvasTexture(c); tex.flipY = false; tex.anisotropy = 4; tex.minFilter = T.LinearMipmapLinearFilter;
      const one = (k, img) => { g.save(); g.translate(k % across * w, Math.floor(k / across) * h); g.beginPath(); g.rect(0, 0, w, h); g.clip(); paint(g, list[k], w, h, img); g.restore(); }; list.forEach((b, k) => one(k, null));
      const s = { tex, across, down: Math.ceil(list.length / across), done: false }; (async () => { await breathe(); await Promise.all(list.map(async (b, k) => { const i = new Image(); i.src = src(b); try { await i.decode(); one(k, i); } catch {} })); await kit.calm(); s.done = true; tex.needsUpdate = true; tex.onUpdate = () => { tex.onUpdate = null; c.width = c.height = 1; }; })(); return s;
    },
    // waits until sending a big picture to the card cannot be felt: between two screens, or when nobody is scrolling
    calm: () => new Promise((ok) => { const go = () => { if (shut() || st.time - moved > .5 || document.hidden) ok(); else setTimeout(go, 120); }; go(); }),
    cover(g, img, x, y, w, h, top = 0) { const iw = img.width, ih = img.height * (1 - top), k = Math.max(w / iw, h / ih); g.drawImage(img, (iw - w / k) / 2, img.height * top + (ih - h / k) / 2, w / k, h / k, x, y, w, h); },
    sky(g, b, w, h) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, b.sky[2]); f.addColorStop(.6, b.sky[1]); f.addColorStop(1, b.sky[0]); g.fillStyle = f; g.fillRect(0, 0, w, h); },
    // the name of what is under the mouse, beside it
    tag(text) { const e = $('tag'); if (touch) return; if (e.hidden !== !text) e.hidden = !text; if (text && e.textContent !== text) e.textContent = text; cv.style.cursor = text ? 'pointer' : ''; },
    hint: () => hinted,
    aim(c) { I.ray.setFromCamera({ x: I.x, y: I.y }, c); return I.ray.ray; },
  }, P = new T.Vector3();

  /* the way: one sheet with round corners, in the colours of a screen. box is its middle and half its size, in pixels */
  const WAY = { box: { value: new T.Vector4() }, res: { value: new T.Vector2(1, 1) }, rad: { value: 0 }, al: { value: 0 }, low: { value: new T.Color() }, high: { value: new T.Color() } }, over = new T.Scene(), sheet = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: WAY, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u;uniform vec4 box;uniform vec2 res;uniform float rad,al;uniform vec3 low,high;${NOISE}
void main(){vec2 q=abs(vec2(u.x,1.-u.y)*res-box.xy)-box.zw+rad;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;float a=clamp(.5-d,0.,1.)*al;if(a<=0.)discard;gl_FragColor=vec4(mix(low,high,smoothstep(0.,1.,u.y))+grain(),a);}` })); sheet.frustumCulled = false; over.add(sheet); over.visible = false; st.over = over;
  function draw(cut) {
    const w = st.w, h = st.h, v = cut.v, e = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(2 - 2 * x, 3) / 2), k = cut.back ? (v < 1 ? 1 : 1 - e(v - 1)) : v < 1 ? e(v) : 1, r = cut.rect || { x: w * .5, y: h * .5, w: 0, h: 0 }, m = (a, b) => a + (b - a) * k;
    WAY.res.value.set(w, h); WAY.rad.value = m(cut.rect ? Math.min(34, r.h / 2) : 0, 0); WAY.box.value.set(m(r.x + r.w / 2, w / 2), m(r.y + r.h / 2, h / 2), m(r.w / 2, w / 2 + 1), m(r.h / 2, h / 2 + 1));
    WAY.al.value = cut.back ? (v < 1 ? v : cut.rect ? 1 - ease(.7, 1, v - 1) : 1 - ease(0, .8, v - 1)) : v < 1 ? (cut.rect ? clamp(v * 7) : 1) : 1 - ease(0, 1, v - 1); if (cut.back && v > 1 && !cut.rect) WAY.box.value.set(w / 2, h / 2, w, h);
  }

  /* which scene it is, and the way from one to the next */
  let on = -1, cut = null, moved = 0, p = 0, was = 0, n = 0, room = ''; const made = {}, shut = () => !!cut && cut.v === 1, through = () => clamp(scrollY / Math.max(1, hero.offsetHeight));
  // builds scene k, once; `made[k]` is there when it can be drawn
  function build(k) { const s = SCENES[k]; return s.job || (s.job = (async () => { if (!window.FreshScenes[s.id]) await load(`scenes/${s.id}.js?v=${say.v}`); await kit.font(); made[k] = await window.FreshScenes[s.id](kit); s.off = false; })().catch((e) => { console.warn('Showcase scene', s.id, e); s.off = true; })); }
  function measure() {                                    // the free part of the screen: beside the column of words and answers, or between the two on an upright one
    const w = st.w, h = st.h, tall = w < 761 || h > w, r = hero.getBoundingClientRect(), words = $('say').getBoundingClientRect(), list = $('choose').hidden ? null : $('picks').getBoundingClientRect(), low = list ? list.top - r.top - 8 : h - 20;
    free.tall = tall; if (tall) { const top = words.bottom - r.top + 6; Object.assign(free, { x: 0, w, y: top, h: Math.max(110, low - top) }); } else { const left = Math.min(Math.max(words.right, list ? list.right : 0) - r.left + 14, w * .62); Object.assign(free, { x: left, w: w - left - Math.max(16, w * .025), y: 68, h: h - 68 - 22 }); }
  }
  const paint = (g) => { WAY.low.value.set(g[0]); WAY.high.value.set(g[1]); }, local = (e) => { if (!e) return null; const a = e.getBoundingClientRect(), b = hero.getBoundingClientRect(); return a.width ? { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height } : null; };
  const same = (k) => { say.view(); room = ''; made[k].step && made[k].step(); };          // the step changes and its scene is on the screen already, also while the last colour is still going
  /* to the step that say.view() puts on the page, in scene k: out of the element that was tapped, or `back` into the one that leads here. In the same scene the
     picture stays and changes by itself; from further down the page the new screen is there at once when the page jumps up */
  function open(k, o = {}) {
    hinted = null; if (cut && cut.to === k && cut.v <= 1) { if (cut.shown) { say.view(); room = ''; if (on === k) made[k].step && made[k].step(); } return; } if (on === k && (!cut || cut.v > 1)) return same(k);
    build(k); const seen = on >= 0 && hero.getBoundingClientRect().bottom > 120, back = !!o.back && seen; paint(back ? say.ground(true) : say.ground()); hero.classList.add('is-cut');
    if (!seen) { cut = { v: 1, to: k, shown: true, held: 0 }; say.view(); st.fit(); } else if (cut && cut.v <= 1) Object.assign(cut, { to: k, shown: false, wait: 0, back: false }); else cut = { v: 0, to: k, back, rect: back ? null : local(o.from) };
  }
  function swap(k) {                                      // while only the plain colour is on the screen
    kit.tag(null); cv.style.cursor = ''; I.held = null; hinted = null; const old = made[on], m = made[k]; if (old && old.leave) old.leave(); on = k; p = through(); room = ''; st.view = m.sky ? null : m; m.enter && m.enter();
  }
  function tick(t, dt) {
    n++; const y = through(); if (y !== was) { was = y; moved = t; }
    if (cut) {
      if (cut.v < 1) cut.v = Math.min(1, cut.v + dt / (cut.back ? .18 : .36));
      else if (cut.v === 1) {
        const k = cut.to; if (!cut.shown) { cut.shown = true; if (on === k) same(k); else say.view(); }
        if (!made[k] && !SCENES[k].off) { build(k); if (performance.now() - (cut.wait = cut.wait || performance.now()) > 9000) SCENES[k].off = true; }
        else if (!made[k]) return say.lost();             // it cannot be drawn: the page gets its still picture
        else if (on !== k && made[k].ready && !made[k].ready()) { /* it keeps its plain colour a moment longer */ }
        else if (on !== k) { swap(k); cut.held = 0; } else if ((cut.held = (cut.held || 0) + (dt || .01)) > .05) { cut.v = 1.0001; if (cut.back) cut.rect = local(say.door()); }
      } else { cut.v += Math.min(dt, .034) / (cut.back ? .46 : .38); if (cut.v > 1.2 && !cut.said) { cut.said = true; hero.classList.remove('is-cut'); } if (cut.v >= 2) cut = null; }
      over.visible = !!cut; if (cut) draw(cut);
    }
    const m = made[on]; if (!m) return;
    if (n % 12 === 1 || !room) { if (!m.sky && !m.own) measure(); const now = [free.x, free.y, free.w, free.h, st.w, st.h].map(Math.round).join(); if (now !== room) { room = now; m.size && m.size(st.w, st.h); } }
    p = dt ? p + (y - p) * (1 - Math.exp(-dt * 9)) : y; m.frame(p, t, dt); I.vx *= Math.exp(-dt * 9); I.vy *= Math.exp(-dt * 9);
  }

  /* the mouse and fingers. A finger that goes up or down scrolls the page as always; it still moves the dust as it passes */
  const own = () => made[on] && SCENES[on].id !== 'sky';          // Islands (scenes/sky.js) reads the pointer by itself
  const put = (e, quick) => { const r = cv.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width * 2 - 1, ny = 1 - (e.clientY - r.top) / r.height * 2, now = performance.now(), d = Math.max(8, now - (I.at || 0)) / 1000; if (I.over && d < .2 && !quick) { I.vx = I.vx * .6 + (nx - I.x) / 2 / d * .4; I.vy = I.vy * .6 + (ny - I.y) / 2 / d * .4; } I.at = now; I.x = nx; I.y = ny; I.over = true; const g = $('tag'); if (!g.hidden) g.style.transform = `translate(${Math.min(e.clientX - r.left, r.width - 230)}px,${e.clientY - r.top}px)`; };
  hero.addEventListener('pointermove', (e) => { if (own() && (e.pointerType === 'mouse' || I.held)) put(e); }, { passive: true });
  hero.addEventListener('pointerleave', () => { if (own() && !I.held) { I.over = false; kit.tag(null); } });
  hero.addEventListener('touchmove', (e) => { if (own() && !I.held && e.target === cv) put(e.touches[0]); }, { passive: true }); for (const k of ['touchend', 'touchcancel']) hero.addEventListener(k, () => { I.over = false; }, { passive: true });
  cv.addEventListener('pointerdown', (e) => { if (!own() || e.button || (cut && !cut.said)) return; put(e, true); I.held = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, far: false, at: e.timeStamp }; cv.setPointerCapture(e.pointerId); made[on].press && made[on].press(); });
  cv.addEventListener('pointermove', (e) => { const h = I.held; if (!h) return; h.dx = e.clientX - h.x; h.dy = e.clientY - h.y; if (Math.hypot(h.dx, h.dy) > 8) h.far = true; });
  const up = (e) => { const h = I.held; if (!h) return; I.held = null; const m = made[on], tap = e.type === 'pointerup' && !h.far && e.timeStamp - h.at < 450; m.let && m.let(h, tap); if (tap && m.tap) { const i = m.tap(); if (i >= 0) say.open(i); } if (e.pointerType !== 'mouse') I.over = false; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  st.size = () => { room = ''; }; st.frame = tick; const stop = () => { st.frame = st.size = null; st.pause(); };
  // the first step: the front page starts with its own entrance, the others out of their plain colour
  let k0; do { k0 = say.at(); await build(k0); if (!made[k0]) return null; while (say.at() === k0 && made[k0].ready && !made[k0].ready()) await breathe(); } while (say.at() !== k0); if (k0) { paint(say.ground()); cut = { v: 1, to: k0, shown: true, held: 0 }; } swap(k0); hero.classList.add('is-live');
  return { st, kit, made, build, open, stop, hint: (id) => { hinted = id; }, busy: () => !!cut, on: () => on, act: () => made[on],
    // for looking at one moment of one scene, for pictures and tests: await __film.still('dust', .5, 3) runs it 3 seconds to there, at the step on the page if it is in that scene
    async still(id, at = 0, secs = 2, hook) { const k = SCENES.findIndex((s) => s.id === id); st.pause(); await build(k); say.pose(id); if (on !== k) { cut = null; st.fit(); while (made[k].ready && !made[k].ready()) await new Promise((r) => setTimeout(r, 50)); swap(k); } else if (made[k].step) made[k].step(); hero.classList.remove('is-cut'); cut = null; over.visible = false; room = ''; scrollTo({ top: at * hero.offsetHeight, behavior: 'instant' }); let t = st.time; for (let i = 0; i < secs * 30; i++) { t += 1 / 30; hook && hook(i / 30, I); tick(t, 1 / 30); } st.time = t; st.draw(); } };
};
