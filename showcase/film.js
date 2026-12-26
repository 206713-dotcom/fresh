// Fresh Showcase · the pictures behind the steps, one scene each, and the curtain of blocks that shuts and opens between them.
//   await FreshFilm(say)      say is what showcase.js gives: scenes (its list of them), list (the builds), at() -> the number of the scene the next step needs,
//                             view() puts that step on the page, step() -> the step itself, open(i) goes to a build, pic(build), poster(build)
// Only the scene on the screen is drawn, and each is a file of its own in scenes/, fetched and built when a step needs it (or is about to). A scene is
//   FreshScenes.<id> = async (kit) => ({ scene, camera, frame(p, t, dt), size?(w, h), tap?() -> number of a build to open, press?(), let?(), enter?(), leave?(), step?(), ready?() })
//   p is how far the page has been scrolled past the picture, 0 to 1. step() is called when the step changes and the scene stays; while ready() is false the
//   curtain stays shut. kit (below) has the pointer, the free part of the screen, and what the scenes share.
//   A scene that stands in the sky of the islands (the front page and Islands) says sky: true, and uses st.scene and st.camera in place of its own.
window.FreshScenes = window.FreshScenes || {};
window.FreshFilm = async (say) => {
  const T = window.THREE, F = window.FreshIsle, $ = (id) => document.getElementById(id), hero = $('sky'), cv = $('isles'), L = say.list, SCENES = say.scenes;
  const st = F && F.stage(cv, { horizon: .13, sun: [.93, .4], shade: 5.5, light: [8, 13, 12], look: L[0].sky }); if (!st || !st.R.capabilities.isWebGL2) return null; const touch = st.touch;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, breathe = () => new Promise((r) => setTimeout(() => { since = performance.now(); r(); })), rest = async () => { if (performance.now() - since > (shut() ? 30 : 7)) await breathe(); };          // rest: in long work, stops now and then so that the page keeps moving
  let since = 0;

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
    // on an upright screen the words stand above the picture: a sheet of the scene's own colour behind them, for a scene that fills the screen
    veil(c) { const u = { c: { value: new T.Color(c) }, e: { value: new T.Vector2(2, 2) } }, m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying float y;void main(){y=uv.y;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying float y;uniform vec3 c;uniform vec2 e;void main(){gl_FragColor=vec4(c,smoothstep(e.x,e.y,y));}' })); m.frustumCulled = false; m.renderOrder = 50; m.fit = () => { m.visible = free.tall; u.e.value.set(1 - (free.y + free.h * .1) / st.h, 1 - (free.y - 14) / st.h); }; return m; },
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
    // waits until sending a big picture to the card cannot be felt: while the curtain is shut, or when nobody is scrolling
    calm: () => new Promise((ok) => { const go = () => { if (shut() || st.time - moved > .5 || document.hidden) ok(); else setTimeout(go, 120); }; go(); }),
    cover(g, img, x, y, w, h, top = 0) { const iw = img.width, ih = img.height * (1 - top), k = Math.max(w / iw, h / ih); g.drawImage(img, (iw - w / k) / 2, img.height * top + (ih - h / k) / 2, w / k, h / k, x, y, w, h); },
    sky(g, b, w, h) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, b.sky[2]); f.addColorStop(.6, b.sky[1]); f.addColorStop(1, b.sky[0]); g.fillStyle = f; g.fillRect(0, 0, w, h); },
    // the name of what is under the mouse, beside it
    tag(text) { const e = $('tag'); if (touch) return; if (e.hidden !== !text) e.hidden = !text; if (text && e.textContent !== text) e.textContent = text; cv.style.cursor = text ? 'pointer' : ''; },
    aim(c) { I.ray.setFromCamera({ x: I.x, y: I.y }, c); return I.ray.ray; },
  }, P = new T.Vector3();

  /* the curtain: blocks that grow until they meet, turn into the next scene's colours, and shrink away again in the same order */
  const CUT = { v: { value: 0 }, a: { value: 1 }, how: { value: 0 }, dir: { value: 1 }, n: { value: 9 }, c1: { value: new T.Color() }, c2: { value: new T.Color() }, c3: { value: new T.Color('#cfe08a') } }, over = new T.Scene(), sheet = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: CUT, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
varying vec2 u;uniform float v,a,how,dir,n;uniform vec3 c1,c2,c3;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float when(vec2 p){vec2 q=(p-.5)*vec2(a,1.);float l=length(q)/length(vec2(a,1.)*.5);
if(how<.5)return 1.-p.y;if(how<1.5)return 1.-l;if(how<2.5)return (p.x+p.y)*.5;if(how<3.5)return fract(atan(q.y,q.x)/6.2832+l*.5+.75);if(how<4.5)return l;return p.y;}
void main(){vec2 g=vec2(u.x*a,u.y)*n,id=floor(g),f=fract(g)-.5;float h=hs(id),d=clamp(when((id+.5)/vec2(a*n,n)),0.,1.);if(dir<0.)d=1.-d;d=(d*.82+h*.18)*.62;
float q=v<1.?smoothstep(d,d+.38,v):1.-smoothstep(d,d+.38,v-1.);if(q<=0.)discard;float an=(1.-q)*(h>.5?1.5:-1.5),c=cos(an),s=sin(an);f=vec2(f.x*c+f.y*s,f.y*c-f.x*s);
float e=max(abs(f.x),abs(f.y)),z=q*.505,w=fwidth(e)+.0001,al=clamp((z-e)/w+.5,0.,1.);if(al<=0.)discard;
vec3 k=mix(c1,c2,clamp(1.-u.y+(h-.5)*.5,0.,1.));k*=1.+.09*(hs(id+7.)-.5);if(hs(id+3.)>.955)k=c3;k+=(step(e-.0001,f.y)-step(e-.0001,-f.y))*.055*smoothstep(z-.05,z-.03,e);gl_FragColor=vec4(k,al);}` })); sheet.frustumCulled = false; over.add(sheet); over.visible = false; st.over = over;

  /* which scene it is, and the way from one to the next */
  let on = -1, cut = null, moved = 0, p = 0, was = 0, n = 0, room = ''; const made = {}, shut = () => !!cut && cut.v === 1, through = () => clamp(scrollY / Math.max(1, hero.offsetHeight));
  // builds scene k, once; `made[k]` is there when it can be drawn
  function build(k) { const s = SCENES[k]; return s.job || (s.job = (async () => { if (!window.FreshScenes[s.id]) await load(`scenes/${s.id}.js?v=${say.v}`); await kit.font(); made[k] = await window.FreshScenes[s.id](kit); s.off = false; })().catch((e) => { console.warn('Showcase scene', s.id, e); s.off = true; })); }
  function measure() {                                    // the free part of the screen: beside the words, or under them on an upright one, and above the answers
    const w = st.w, h = st.h, tall = w < 761 || h > w, r = hero.getBoundingClientRect(), words = $('say').hidden ? null : $('say').getBoundingClientRect(), foot = $('choose').hidden ? null : $('choose').getBoundingClientRect(), low = foot ? foot.top - r.top - 10 : h - 24;
    free.tall = tall; if (tall) { const top = words ? words.bottom - r.top + 8 : 66; Object.assign(free, { x: 0, w, y: top, h: Math.max(120, low - top) }); } else { const left = words ? Math.min(Math.max(words.right - r.left, w * .34) + 8, w * .62) : 0; Object.assign(free, { x: left, w: w - left - Math.max(16, w * .02), y: 64, h: low - 64 }); }
  }
  const paint = (k) => { const g = SCENES[k].ground; CUT.c1.value.set(g[0]); CUT.c2.value.set(g[1]); CUT.how.value = k % 6; CUT.c3.value.set(SCENES[k].light ? '#f6bb83' : '#cfe08a'); };
  /* to the step that say.view() puts on the page, in scene k. In the same scene there is no curtain; from further down the page it is already shut when the page jumps up */
  function open(k) {
    if (cut && cut.to === k) { if (cut.shown) { say.view(); room = ''; if (on === k) made[k].step && made[k].step(); } return; } if (!cut && on === k) { say.view(); room = ''; made[k].step && made[k].step(); return; }
    build(k); const seen = on >= 0 && hero.getBoundingClientRect().bottom > 120; paint(k); hero.classList.add('is-cut');
    if (!seen) { cut = { v: 1, to: k, dir: 1, shown: true, held: 0 }; say.view(); st.fit(); } else if (cut && cut.v <= 1) Object.assign(cut, { to: k, shown: false, wait: 0 }); else cut = { v: cut ? 2 - cut.v : 0, to: k, dir: k > on ? 1 : -1 };
  }
  function swap(k) {                                      // while the curtain is shut
    kit.tag(null); cv.style.cursor = ''; I.held = null; I.over = false; const old = made[on], m = made[k]; if (old && old.leave) old.leave(); on = k; p = through(); room = ''; st.view = m.sky ? null : m; m.enter && m.enter();
  }
  function tick(t, dt) {
    n++; const y = through(); if (y !== was) { was = y; moved = t; }
    if (cut) {
      if (cut.v < 1) cut.v = Math.min(1, cut.v + dt / .5);
      else if (cut.v === 1) {
        const k = cut.to; if (!cut.shown) { cut.shown = true; say.view(); }
        if (!made[k] && !SCENES[k].off) { build(k); if (performance.now() - (cut.wait = cut.wait || performance.now()) > 9000) SCENES[k].off = true; }
        else if (!made[k]) return say.lost();             // it cannot be drawn: the page gets its still picture
        else if (on !== k && made[k].ready && !made[k].ready()) { /* it stays shut a moment longer */ }
        else if (on !== k) { swap(k); cut.held = 0; } else if ((cut.held += dt || .01) > .07) cut.v = 1.0001;
      } else { cut.v += Math.min(dt, .034) / .6; if (cut.v > 1.3 && !cut.said) { cut.said = true; hero.classList.remove('is-cut'); } if (cut.v >= 2) cut = null; }
      over.visible = !!cut; if (cut) { CUT.v.value = cut.v; CUT.dir.value = cut.dir; CUT.a.value = st.w / st.h; CUT.n.value = Math.max(5, Math.round((st.w > st.h ? 9 : 6.5 * st.h / st.w))); }
    }
    const m = made[on]; if (!m) return;
    if (n % 12 === 1 || !room) { if (!m.sky) measure(); const now = [free.x, free.y, free.w, free.h, st.w, st.h].map(Math.round).join(); if (now !== room) { room = now; m.size && m.size(st.w, st.h); } }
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
  // the first step: the front page starts with its own entrance, the others from behind the curtain
  let k0; do { k0 = say.at(); await build(k0); if (!made[k0]) return null; while (say.at() === k0 && made[k0].ready && !made[k0].ready()) await breathe(); } while (say.at() !== k0); if (k0) { paint(k0); cut = { v: 1, to: k0, dir: 1, shown: true, held: 0 }; } swap(k0); hero.classList.add('is-live');
  return { st, kit, made, build, open, stop, busy: () => !!cut, on: () => on, act: () => made[on],
    // for looking at one moment of one scene, for pictures and tests: await __film.still('dust', .5, 3) runs it 3 seconds to there, at the step on the page if it is in that scene
    async still(id, at = 0, secs = 2, hook) { const k = SCENES.findIndex((s) => s.id === id); st.pause(); await build(k); say.pose(id); if (on !== k) { cut = null; st.fit(); while (made[k].ready && !made[k].ready()) await new Promise((r) => setTimeout(r, 50)); swap(k); } else if (made[k].step) made[k].step(); hero.classList.remove('is-cut'); cut = null; over.visible = false; room = ''; scrollTo({ top: at * hero.offsetHeight, behavior: 'instant' }); let t = st.time; for (let i = 0; i < secs * 30; i++) { t += 1 / 30; hook && hook(i / 30, I); tick(t, 1 / 30); } st.time = t; st.draw(); } };
};
