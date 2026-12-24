// Fresh Showcase · the film: the scenes the page scrolls through after the sky, and the curtain of blocks between them.
//   await FreshFilm(sky, say)      sky is FreshSky(...), say is what showcase.js gives both: list, front(i), act({ h, p, row }), open(i), busy(), pic(build)
// SCENES says which scene stands where along the track (in screens; the last one ends at LONG in sky.js). Only the scene on the screen is drawn, and
// each is a file of its own in scenes/, fetched and built when it is nearly needed. A scene is made by
//   FreshScenes.<id> = async (kit) => ({ scene, camera, frame(p, t, dt), size?(), tap?() -> number of a build to open, press?(), let?(), turn?(d), enter?() })
//   p is how far the page is through it, 0 to 1. kit (below) has the pointer, the free part of the screen, and what the scenes share.
window.FreshScenes = window.FreshScenes || {};
window.FreshFilm = async (sky, say) => {
  const T = window.THREE, F = window.FreshIsle, st = sky.st, $ = (id) => document.getElementById(id), hero = $('sky'), cv = $('isles'), L = say.list, touch = st.touch;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, breathe = () => new Promise((r) => setTimeout(() => { since = performance.now(); r(); })), rest = async () => { if (performance.now() - since > (shut() ? 30 : 7)) await breathe(); };          // rest: in long work, stops now and then so that the page keeps moving
  let since = 0;
  const study = L.filter((b) => b.kind === 'Study sites').length, row = (...a) => a.map(([href, text], i) => `<a class="fc-btn${i ? ' is-quiet' : ''}" href="${href}">${text}</a>`).join('');
  // at: where it starts. ground: its colours, which the curtain takes on before it. light: dark words on a pale ground. full: the picture goes under the bar at the top. how: the way the curtain goes
  const SCENES = [
    { id: 'sky', name: 'Islands', at: 0, ground: ['#12352f', '#0b1d1a'], how: 0 },
    { id: 'dust', name: 'Hologram', at: 1.95, ground: ['#0c2620', '#081512'], how: 1 },
    { id: 'float', name: 'Zero gravity', at: 3.5, light: true, ground: ['#f6efd8', '#e9e6d2'], how: 2,
      say: { h: 'More than <em>homework.</em>', p: 'Games, 3D labs and a trip to space. Push them about, or turn the gravity back on.', row: '<button type="button" class="sc-switch" id="gravity" role="switch" aria-checked="true"><i aria-hidden="true"></i>Zero gravity</button>' } },
    { id: 'spine', name: 'Subjects', at: 4.85, full: true, ground: ['#1d4a3c', '#0f2d26'], how: 3,
      say: { h: 'Subjects <em>in bloom.</em>', p: `${study} study sites wind round one glass spine. Spin it, and tap any of them to open it.`, row: row(['#all', 'See them all']) } },
    { id: 'wall', name: 'Endless wall', at: 7.75, full: true, ground: ['#10211d', '#070f0e'], how: 4,
      say: { h: 'It never <em>ends.</em>', p: `All ${L.length - 1} builds, over and over. Drag the wall any way you like, and tap one to open it.`, row: row(['#all', 'See the list']) } },
    { id: 'hand', name: 'Your turn', at: 9.25, light: true, ground: ['#e4eeb2', '#cfdc9a'], how: 5,
      say: { h: 'Now it’s <em>your turn.</em>', p: 'Make a game, a site or something weird with AI, and it gets a place here too.', row: row(['#send', 'Send us your build'], ['../build-with-ai/', 'Show me how']) } },
  ], LONG = 10.7, N = SCENES.length;

  /* what the scenes share */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  const I = { x: 0, y: 0, vx: 0, vy: 0, over: false, held: null, ray: new T.Raycaster() };          // the pointer: where it is (-1 to 1), how fast it moves (in screens a second), what it holds
  const free = { x: 0, y: 0, w: 1, h: 1, tall: false };                                          // the part of the screen no words or buttons stand on, in pixels
  const NOISE = 'float grain(){return (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;}';
  const kit = {
    T, F, st, L, touch, I, free, clamp, ease, breathe, rest, small: Math.min(innerWidth, innerHeight) < 700, pic: say.pic, poster: say.poster, open: say.open, front: say.front, NOISE,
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
  let on = 0, cut = null, x = 0, moved = 0, p = 0, n = 0, room = '', going = null, wide = hero.clientWidth; const top = () => hero.parentNode.getBoundingClientRect().top + scrollY, made = {}, shut = () => !!cut && cut.v === 1;
  const where = (v) => { let k = N - 1; while (k && v < SCENES[k].at) k--; return k; }, end = (k) => (k + 1 < N ? SCENES[k + 1].at : LONG), through = (k) => clamp((x - SCENES[k].at) / (end(k) - SCENES[k].at));
  // builds scene k, once; `made[k]` is there when it can be drawn
  function build(k) { const s = SCENES[k]; return s.job || (s.job = (async () => { if (!window.FreshScenes[s.id]) await load(`scenes/${s.id}.js?v=${say.v}`); await kit.font(); const m = await window.FreshScenes[s.id](kit); m.size && m.size(); made[k] = m; s.off = false; })().catch((e) => { console.warn('Showcase scene', s.id, e); s.off = true; })); }
  const ready = (k) => k === 0 || made[k] || (build(k), false);
  function measure() {                                    // the free part of the screen: beside the words, or under them on an upright one
    const w = st.w, h = st.h, tall = w < 761 || h > w, r = hero.getBoundingClientRect(), words = [...$('say').children].find((e) => !e.hidden), b = words && words.getBoundingClientRect(), foot = $('acts').getBoundingClientRect(), low = foot.height ? foot.top - r.top - 8 : h - 70;
    free.tall = tall; if (tall) { const top = b ? Math.min(b.bottom - r.top + 10, h * .6) : h * .4; Object.assign(free, { x: 0, w, y: top, h: Math.max(120, low - top) }); } else { const left = b ? Math.min(Math.max(b.right - r.left, w * .36) + 8, w * .5) : w * .4; Object.assign(free, { x: left, w: w - left - Math.max(16, w * .02), y: 66, h: low - 66 }); }
  }
  function words(k) {
    const s = SCENES[k]; hero.classList.toggle('is-act', k > 0); hero.classList.toggle('is-pale', !!s.light); document.body.classList.toggle('sc-act', k > 0); document.body.classList.toggle('sc-pale', !!s.light); document.body.classList.toggle('sc-full', !!s.full); [...$('acts').children].forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    if (k) { const b = $('acts').children[k], a = $('acts'); a.scrollTo({ left: b.offsetLeft - (a.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); }
    if (s.say) say.act(s.say); room = '';
  }
  function swap(k) {                                      // while the curtain is shut
    kit.tag(null); I.held = null; if (on === 0 && k) sky.away(); on = k; p = through(k); const m = made[k]; if (k) { st.view = m; words(k); m.enter && m.enter(cut ? cut.dir : 1); } else { st.view = null; words(0); sky.back(); }
  }
  function tick(t, dt) {
    n++; const was = x; if (Math.abs(hero.clientWidth - wide) > 40) { wide = hero.clientWidth; if (x > .02 && x < LONG - .02) scrollTo({ top: top() + x / LONG * (hero.parentNode.offsetHeight - hero.offsetHeight), behavior: 'instant' }); }          // a turned tablet stays in its scene
    x = sky.along(); if (Math.abs(x - was) > .002) moved = t; let want = where(x); while (want && SCENES[want].off) want--;
    if (!cut && want !== on) { cut = { v: 0, dir: want > on ? 1 : -1, to: want, held: 0 }; const g = SCENES[want].ground; CUT.c1.value.set(g[0]); CUT.c2.value.set(g[1]); CUT.how.value = SCENES[Math.max(want, on)].how; CUT.dir.value = cut.dir; CUT.c3.value.set(SCENES[want].light ? '#f6bb83' : '#cfe08a'); hero.classList.add('is-cut'); }
    if (cut) {
      if (cut.v < 1) { cut.v = Math.min(1, cut.v + dt / .55); }
      else if (cut.v === 1) { if (!ready(want) && performance.now() - (cut.wait = cut.wait || performance.now()) > 8000) SCENES[want].off = true; else if (ready(want) && (cut.held += dt) > .03) { cut.v = 1.0001; if (want !== on) swap(want); } }
      else { cut.v += Math.min(dt, .034) / .6; if (cut.v > 1.3 && !cut.said) { cut.said = true; hero.classList.remove('is-cut'); } if (cut.v >= 2) cut = null; }
      over.visible = !!cut; if (cut) { CUT.v.value = cut.v; CUT.a.value = st.w / st.h; CUT.n.value = Math.max(5, Math.round((st.w > st.h ? 9 : 6.5 * st.h / st.w))); }
    }
    if (on === 0) sky.place(t, dt); else {
      if (n % 12 === 1 || !room) { measure(); const now = [free.x, free.y, free.w, free.h, st.w, st.h].map(Math.round).join(); if (now !== room) { room = now; made[on].size && made[on].size(); } }
      const to = through(on); p = dt ? p + (to - p) * (1 - Math.exp(-dt * 7)) : to; made[on].frame(p, t, dt);
    }
    I.vx *= Math.exp(-dt * 9); I.vy *= Math.exp(-dt * 9);
    // the next scene is built while this one stands still
    if (dt && !cut && !going && n % 20 === 0 && t - moved > .4 && t > say.from + 2) { const k = [on + 1, on - 1].find((i) => i > 0 && i < N && !SCENES[i].job); if (k) { going = build(k).then(async () => { going = null; }); } }
  }

  /* the mouse and fingers. A finger that goes up or down scrolls the page as always; it still moves the dust as it passes */
  const put = (e, quick) => { const r = cv.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width * 2 - 1, ny = 1 - (e.clientY - r.top) / r.height * 2, now = performance.now(), d = Math.max(8, now - (I.at || 0)) / 1000; if (I.over && d < .2 && !quick) { I.vx = I.vx * .6 + (nx - I.x) / 2 / d * .4; I.vy = I.vy * .6 + (ny - I.y) / 2 / d * .4; } I.at = now; I.x = nx; I.y = ny; I.over = true; const g = $('tag'); if (!g.hidden) g.style.transform = `translate(${Math.min(e.clientX - r.left, r.width - 230)}px,${e.clientY - r.top}px)`; };
  hero.addEventListener('pointermove', (e) => { if (on && (e.pointerType === 'mouse' || I.held)) put(e); }, { passive: true });
  hero.addEventListener('pointerleave', () => { if (on && !I.held) { I.over = false; kit.tag(null); } });
  hero.addEventListener('touchmove', (e) => { if (on && !I.held && e.target === cv) put(e.touches[0]); }, { passive: true }); for (const k of ['touchend', 'touchcancel']) hero.addEventListener(k, () => { if (on) I.over = false; }, { passive: true });
  cv.addEventListener('pointerdown', (e) => { if (!on || e.button || cut) return; put(e, true); I.held = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, far: false, at: e.timeStamp }; cv.setPointerCapture(e.pointerId); made[on].press && made[on].press(); });
  cv.addEventListener('pointermove', (e) => { const h = I.held; if (!on || !h) return; h.dx = e.clientX - h.x; h.dy = e.clientY - h.y; if (Math.hypot(h.dx, h.dy) > 8) h.far = true; });
  const up = (e) => { const h = I.held; if (!on || !h) return; I.held = null; const m = made[on], tap = e.type === 'pointerup' && !h.far && e.timeStamp - h.at < 450; m.let && m.let(h, tap); if (tap && m.tap) { const i = m.tap(); if (i >= 0) say.open(i); } if (e.pointerType !== 'mouse') I.over = false; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  /* straight to a scene: the page jumps while the curtain is shut */
  const go = (k) => { const s = SCENES[k], y = (k ? s.at + (end(k) - s.at) * (s.id === 'wall' || s.id === 'hand' ? .5 : .22) : 0) / LONG * (hero.parentNode.offsetHeight - hero.offsetHeight); scrollTo({ top: top() + y, behavior: 'instant' }); };
  $('acts').innerHTML = SCENES.map((s, i) => `<button type="button" data-k="${i}">${s.name}</button>`).join(''); $('acts').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.k); });
  document.addEventListener('click', (e) => { const g = e.target.closest('#gravity'); if (g && made[on].pull) g.setAttribute('aria-checked', String(!made[on].pull())); });

  const size = st.size; st.size = (w, h) => { size(w, h); room = ''; };
  st.frame = tick; say.from = st.time; words(0); x = sky.along(); if (where(x)) { cut = { v: 1, dir: 1, to: where(x), held: 0 }; const g = SCENES[cut.to].ground; CUT.c1.value.set(g[0]); CUT.c2.value.set(g[1]); hero.classList.add('is-cut'); }
  return { ...sky, scenes: SCENES, act: () => on, scene: go, turn: (d) => { const m = made[on]; if (m && m.turn) m.turn(d); }, build, made, kit,
    step(dt) { st.pause(); const t = st.time + dt; tick(t, dt); st.time = t; st.draw(); return cut ? cut.v : null; },
    // for looking at one moment of one scene: await __sky.still('dust', .5, 3) runs it 3 seconds to there
    async still(id, at, secs = 2, hook) { const k = SCENES.findIndex((s) => s.id === id); st.pause(); if (k) await build(k); const s = SCENES[k]; const top = (s.at + (end(k) - s.at) * at) / LONG * (hero.parentNode.offsetHeight - hero.offsetHeight); scrollTo({ top, behavior: 'instant' }); x = sky.along(); if (on !== k) { cut = null; swap(k); } hero.classList.remove('is-cut'); $('say').classList.remove('is-off'); cut = null; over.visible = false; let t = st.time; for (let i = 0; i < secs * 30; i++) { t += 1 / 30; hook && hook(i / 30, I); tick(t, 1 / 30); } st.time = t; st.draw(); } };
};
