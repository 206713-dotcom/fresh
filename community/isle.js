// Fresh · the floating islands of the community pages, drawn with three.js r128 (practical/vendor/three.min.js, load it first).
//   const G = FreshIsle.kit()                      a builder: every part goes into one mesh, coloured by vertex, so an island is one draw call
//   FreshIsle.make.<id>(THREE)                     -> { group, tick(t) }   an island about 5 wide, its ground at y = 0
//   FreshIsle.stage(canvas, { horizon, sun, light, shade, clouds, low, look })               -> renderer, scene, camera, lights, sky and clouds, with sizing and a draw loop that sleeps off screen
// Colours are Fresh's: forest, moss, lime, cream, peach. A new island: add it to `make`.
(() => {
  const T = window.THREE; if (!T) return;
  const C = { grass: '#7fa065', grass2: '#93b272', moss: '#486e57', forest: '#2b5443', leaf: '#4f8160', leaf2: '#6b9a68', rock: '#8a7763', rock2: '#6d5c50', dark: '#33403b', cream: '#f6efd8', lime: '#e4eeb2', peach: '#f6bb83', coral: '#e8795a', gold: '#f2c14e', wood: '#a9764c', white: '#fbf8ec', sky: '#7cc3cf', sea: '#2f98a0', blue: '#3f74c9', night: '#1d2f3f', grey: '#b9bdb6', stone: '#d8cfb8', violet: '#7668b8', red: '#cf4b3f' };
  const seed = (s) => { const f = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; f(); f(); f(); return f; };
  const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), S = new T.Vector3(), K = new T.Color();

  // parts are gathered as triangles with their own colours; done() gives one mesh for lit parts and one for glowing ones
  function kit() {
    const lit = { p: [], c: [] }, glow = { p: [], c: [] };
    function add(geo, col, x = 0, y = 0, z = 0, o = {}) {
      const g = geo.index ? geo.toNonIndexed() : geo, a = g.attributes.position, to = o.glow ? glow : lit;
      E.set(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'XYZ'); Q.setFromEuler(E);
      const s = o.s === undefined ? 1 : o.s; S.set(s * (o.sx || 1), s * (o.sy || 1), s * (o.sz || 1)); M.compose(P.set(x, y, z), Q, S);
      const v = new T.Vector3(), base = new T.Color(col), rnd = o.vary ? seed(Math.floor(Math.abs(x * 71 + y * 37 + z * 13) * 100) + 7) : null;
      for (let i = 0; i < a.count; i++) {
        if (i % 3 === 0) { K.copy(base); if (rnd) K.offsetHSL(0, 0, (rnd() - .5) * o.vary); if (o.paint) o.paint(K, a.getX(i), a.getY(i), a.getZ(i)); }
        v.fromBufferAttribute(a, i).applyMatrix4(M); to.p.push(v.x, v.y, v.z); to.c.push(K.r, K.g, K.b);
      }
      return api;
    }
    const box = (w, h, d, col, x, y, z, o) => add(new T.BoxGeometry(w, h, d), col, x, y + h / 2, z, o);          // stands on y
    const cyl = (r1, r2, h, col, x, y, z, o = {}) => add(new T.CylinderGeometry(r1, r2, h, o.n || 10), col, x, y + h / 2, z, o);
    const cone = (r, h, col, x, y, z, o = {}) => cyl(0, r, h, col, x, y, z, { n: 7, ...o });
    const ball = (r, col, x, y, z, o = {}) => add(new T.IcosahedronGeometry(r, o.d === undefined ? 1 : o.d), col, x, y, z, o);
    const ring = (r, t, col, x, y, z, o = {}) => add(new T.TorusGeometry(r, t, o.m || 6, o.n || 28, o.arc || Math.PI * 2), col, x, y, z, o);
    const lathe = (pts, col, x, y, z, o = {}) => add(new T.LatheGeometry(pts.map(([r, h]) => new T.Vector2(r, h)), o.n || 16), col, x, y, z, o);
    const tree = (x, z, s = 1, y = 0) => { cyl(.05 * s, .08 * s, .4 * s, C.wood, x, y, z, { n: 5 }); cone(.42 * s, .7 * s, C.leaf, x, y + .28 * s, z, { vary: .06 }); cone(.32 * s, .6 * s, C.leaf2, x, y + .66 * s, z, { vary: .06 }); };
    const bush = (x, z, s = 1, y = 0) => { ball(.24 * s, C.leaf2, x, y + .12 * s, z, { d: 0 }); ball(.17 * s, C.leaf, x + .2 * s, y + .08 * s, z + .06, { d: 0 }); };
    const lamp = (x, z, y = 0) => { cyl(.025, .035, .75, C.dark, x, y, z, { n: 5 }); ball(.085, '#ffe2a0', x, y + .8, z, { d: 0, glow: 1 }); };
    // the ground: a faceted disc with rock hanging under it
    function land(r, top = C.grass, o = {}) {
      const rnd = seed(o.seed || 5), n = 22, rows = [[1, 0], [1.03, -.16], [.95, -.4], [.8, -.95], [.56, -1.55], [.3, -2.05], [0, -2.4]], w = [];
      for (let j = 0; j < rows.length; j++) { w.push([]); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, wob = 1 + (rnd() - .5) * (j < 2 ? .07 : .3) + Math.sin(a * 3 + (o.seed || 5)) * .05; if (j === 1) w[1].push([w[0][i][0] * 1.02, rows[1][1], w[0][i][2] * 1.02]); else w[j].push([Math.cos(a) * r * rows[j][0] * wob, rows[j][1] * r * .42 * (j < 2 ? 1 : 1 + (rnd() - .5) * .35), Math.sin(a) * r * rows[j][0] * wob]); } }
      const tri = (a, b, c, col, v) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c], 3)); K.set(col); add(g, col, 0, 0, 0, { paint: (k) => k.offsetHSL(0, 0, (rnd() - .5) * v) }); };
      for (let i = 0; i < n; i++) { const k = (i + 1) % n; const m = (p, q) => [p[0] * q, 0, p[2] * q];
        tri([0, 0, 0], m(w[0][k], .55), m(w[0][i], .55), top, .03); tri(m(w[0][i], .55), m(w[0][k], .55), w[0][k], top, .035); tri(m(w[0][i], .55), w[0][k], w[0][i], top, .035);
        for (let j = 0; j < rows.length - 1; j++) { const col = j === 0 ? (o.edge || C.moss) : j === 1 ? (o.rock || C.rock) : (o.rock2 || C.rock2); tri(w[j][i], w[j][k], w[j + 1][k], col, .09); tri(w[j][i], w[j + 1][k], w[j + 1][i], col, .09); } }
      return api;
    }
    function mesh(b, mat) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); g.computeVertexNormals(); g.computeBoundingSphere(); return new T.Mesh(g, mat); }
    function done() {
      const g = new T.Group();
      if (lit.p.length) { const m = mesh(lit, new T.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; g.add(m); }
      if (glow.p.length) g.add(mesh(glow, new T.MeshBasicMaterial({ vertexColors: true })));
      return g;
    }
    const api = { C, add, box, cyl, cone, ball, ring, lathe, tree, bush, lamp, land, done };
    return api;
  }
  const part = (f) => { const k = kit(); f(k); return k.done(); };          // a moving piece
  const put = (g, x, y, z) => { g.position.set(x, y, z); return g; };

  const make = {
    // Since 1958: a rocket on its pad, on a piece of the Moon
    space() {
      const k = kit(), G = '#c9c8bf'; k.land(2.6, G, { seed: 11, edge: '#a5a59d', rock: '#83857f', rock2: '#5c625f' });
      for (const [x, z, r] of [[-1.5, 1, .42], [1.75, .75, .3], [-.5, 1.9, .24], [1.2, -1.6, .4], [-1.9, -.4, .22]]) { k.ring(r, r * .2, '#b5b4ab', x, .02, z, { rx: Math.PI / 2, m: 4, n: 11 }); k.cyl(r * .9, r * .9, .02, '#94958e', x, 0, z, { n: 11 }); }
      k.cyl(1.02, 1.15, .16, '#7e8480', .1, 0, -.35, { n: 8 }); k.cyl(.75, .75, .05, C.dark, .1, .15, -.35, { n: 8 });
      const x = .1, z = -.35; k.cyl(.36, .4, .5, C.white, x, .42, z, { n: 14 }); k.cyl(.36, .36, .9, C.white, x, .92, z, { n: 14 }); k.cyl(.365, .365, .16, C.coral, x, 1.3, z, { n: 14 }); k.cyl(.26, .36, .22, C.dark, x, 1.82, z, { n: 14 }); k.cyl(.26, .26, .72, C.white, x, 2.04, z, { n: 14 }); k.cyl(.265, .265, .12, C.coral, x, 2.5, z, { n: 14 }); k.cyl(.13, .26, .32, C.cream, x, 2.76, z, { n: 14 }); k.cone(.13, .4, C.coral, x, 3.08, z, { n: 14 }); k.cyl(.012, .012, .36, C.dark, x, 3.42, z);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; k.box(.05, .5, .34, C.coral, x + Math.cos(a) * .5, .34, z + Math.sin(a) * .5, { ry: -a + Math.PI / 2 }); k.cyl(.07, .13, .2, C.dark, x + Math.cos(a) * .18, .24, z + Math.sin(a) * .18, { n: 8 }); }
      for (const dx of [-.16, .16]) for (const dz of [-.16, .16]) k.box(.05, 3.1, .05, C.red, x - .95 + dx, .1, z + dz); for (let i = 0; i < 8; i++) { k.box(.4, .04, .4, '#a83c33', x - .95, .4 + i * .38, z); } k.box(.5, .05, .1, C.red, x - .6, 1.5, z); k.box(.55, .05, .1, C.red, x - .58, 2.55, z);
      k.ball(.07, '#ff7a5c', x - .95, 3.28, z, { glow: 1, d: 0 });
      // the lander
      const l = 1.45, m = 1.25; k.cyl(.3, .34, .2, C.gold, l, .28, m, { n: 8 }); k.cyl(.2, .28, .26, C.stone, l, .48, m, { n: 7 }); k.box(.12, .09, .02, C.night, l, .56, m + .26); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .78; k.cyl(.02, .02, .5, C.gold, l + Math.cos(a) * .38, .0, m + Math.sin(a) * .38, { n: 4, rx: Math.sin(a) * .5, rz: -Math.cos(a) * -.5 }); k.cyl(.07, .07, .03, C.gold, l + Math.cos(a) * .5, 0, m + Math.sin(a) * .5, { n: 7 }); }
      k.box(.02, .6, .02, C.grey, -1.35, 0, .2); k.box(.36, .22, .02, C.lime, -1.16, .38, .2);
      const g = k.done(), dish = put(part((d) => { d.cyl(.03, .05, .4, C.grey, 0, -.4, 0, { n: 5 }); d.lathe([[0, 0], [.2, .04], [.36, .16], [.42, .28]], C.white, 0, .0, 0, { rx: .9, n: 12 }); d.lathe([[.42, .28], [.34, .15], [.18, .03], [0, -.02]], C.grey, 0, .0, 0, { rx: .9, n: 12 }); d.ball(.05, C.coral, 0, .16, .24, { d: 0 }); }), -1.75, .4, -.95); g.add(dish);
      const sat = part((d) => { d.box(.16, .16, .16, C.gold, 0, -.08, 0); d.box(.5, .02, .18, C.blue, .36, 0, 0); d.box(.5, .02, .18, C.blue, -.36, 0, 0); }); g.add(sat);
      return { group: g, tick(t) { dish.rotation.y = t * .5; const a = t * .4; sat.position.set(Math.cos(a) * 2.3, 2.6 + Math.sin(a * 2) * .2, Math.sin(a) * 2.3); sat.rotation.set(.3, -a, .2); } };
    },
    // Celestial Atlas: a ringed planet hanging over a telescope
    atlas() {
      const k = kit(); k.land(2.5, '#565b8e', { seed: 23, edge: '#464a78', rock: '#4a4768', rock2: '#35344f' });
      k.cyl(.62, .7, .5, C.cream, -1.35, 0, .85, { n: 12 }); k.add(new T.SphereGeometry(.62, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), C.peach, -1.35, .5, .85); k.box(.2, .5, .5, C.night, -1.22, .58, 1.12, { ry: .5 }); k.cyl(.09, .11, .75, C.dark, -1.05, .72, 1.18, { rx: .75, rz: -.45, n: 8 }); k.box(.2, .3, .04, C.wood, -1.6, 0, 1.52, { ry: -.35 });
      k.cyl(.03, .03, .5, C.wood, 1.35, 0, 1.2, { rx: .2, n: 4 }); k.cyl(.03, .03, .5, C.wood, 1.5, 0, 1.05, { rz: .2, n: 4 }); k.cyl(.07, .09, .6, C.gold, 1.42, .35, 1.15, { rz: -.9, ry: .4, n: 8 });
      for (const [x, z, s] of [[-.1, 1.7, .28], [1.8, -.5, .45], [-1.9, -.7, .5], [-.7, -1.7, .4], [.9, 1.75, .2]]) k.cone(s * .32, s * 1.5, '#a99be0', x, 0, z, { n: 5, rz: (x * .1), vary: .08 });
      const g = k.done();
      const planet = put(part((p) => { p.ball(.98, '#f0b070', 0, 0, 0, { d: 3, paint: (c, x, y) => { const b = Math.sin(y * 9) * .5 + Math.sin(y * 21) * .25; c.lerp(new T.Color(b > .1 ? '#f8d9a4' : '#d9825c'), Math.abs(b) * .75); } }); }), .25, 2.35, -.25);
      const rings = put(new T.Group(), .25, 2.35, -.25); for (const [a, b, c, o] of [[1.25, 1.5, '#f6e2b8', .95], [1.55, 1.85, '#e2a97c', .85], [1.9, 2.02, '#f6efd8', .6]]) { const m = new T.Mesh(new T.RingGeometry(a, b, 72), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide, transparent: true, opacity: o })); m.rotation.x = Math.PI / 2; rings.add(m); } rings.rotation.set(.32, 0, -.3); g.add(planet, rings);
      const moons = [['#dfe6e0', .16, 2.35, .6], [C.sky, .22, 2.75, .36]].map(([c, r, d, v]) => { const m = part((p) => p.ball(r, c, 0, 0, 0, { d: 1, vary: .05 })); g.add(m); return { m, d, v }; });
      return { group: g, tick(t) { planet.rotation.y = t * .25; moons.forEach(({ m, d, v }, i) => { const a = t * v + i * 2.4; m.position.set(.25 + Math.cos(a) * d, 2.35 + Math.sin(a) * d * .3, -.25 + Math.sin(a) * d * .9); }); } };
    },
    // Krillion: a sea on an island, running over the edge, with a krill that leaps
    krill() {
      const k = kit(); k.land(2.6, '#e8d3a0', { seed: 31, edge: '#d0b47f', rock: C.rock, rock2: C.rock2 });
      k.cyl(2.12, 2.12, .1, '#bfe6df', 0, .0, 0, { n: 26 }); k.cyl(2.02, 2.02, .06, '#35a3a4', 0, .07, 0, { n: 26 }); k.cyl(1.4, 1.4, .04, '#1f7f8c', .1, .11, -.1, { n: 20 }); k.cyl(.8, .8, .03, '#145f72', .15, .14, -.15, { n: 16 });
      for (const [x, z, h, c] of [[-1.75, .95, .55, C.coral], [-1.55, 1.2, .38, '#f39c7f'], [1.75, .85, .5, '#e59ab8'], [1.55, 1.15, .32, C.peach]]) for (let i = 0; i < 4; i++) k.cyl(.03, .06, h * (1 - i * .15), c, x + Math.cos(i * 1.9) * .11, .08, z + Math.sin(i * 1.9) * .11, { rx: Math.sin(i * 1.9) * .35, rz: -Math.cos(i * 1.9) * .35, n: 5 });
      // palm, sand, a little lighthouse
      k.ball(.7, '#eed9a8', -1.5, -.18, -1.15, { sy: .5, d: 1 }); k.cyl(.22, .3, 1.35, C.white, -1.55, .1, -1.2, { n: 10 }); k.cyl(.255, .275, .26, C.coral, -1.55, .45, -1.2, { n: 10 }); k.cyl(.232, .245, .24, C.coral, -1.55, .95, -1.2, { n: 10 }); k.cyl(.3, .3, .05, C.dark, -1.55, 1.45, -1.2, { n: 10 }); k.cyl(.16, .16, .24, '#ffe9a6', -1.55, 1.5, -1.2, { n: 8, glow: 1 }); k.cone(.26, .24, C.coral, -1.55, 1.74, -1.2, { n: 10 });
      const g = k.done();
      const fall = new T.Mesh(new T.PlaneGeometry(1.15, 3.2, 8, 16), new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;vec3 p=position;float d=1.-uv.y;p.z+=sqrt(d)*.45;p.x*=1.+d*.18;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'varying vec2 u;uniform float t;float h(float n){return fract(sin(n)*4375.5);}void main(){float c=floor(u.x*16.);float s=fract(u.y*1.6+t*(.5+h(c)*.4)+h(c*3.));float f=smoothstep(.55,1.,s);vec3 k=mix(vec3(.24,.66,.67),vec3(.93,.98,.94),f*.8+smoothstep(.93,1.,u.y)*.6);gl_FragColor=vec4(k,(.35+.6*u.y)*smoothstep(0.,.45,u.y)*smoothstep(0.,.06,u.x)*smoothstep(1.,.94,u.x));}' })); fall.position.set(.35, -1.5, 2.2); g.add(fall);
      const krill = part((p) => { const n = 9; for (let i = 0; i < n; i++) { const a = -.9 + i / (n - 1) * 2.1, r = .62, s = .24 - Math.abs(i - 2.5) * .022; p.ball(s, i % 2 ? '#f58a5e' : '#ffab7c', Math.cos(a) * r, Math.sin(a) * r, 0, { d: 1, sz: .85 }); if (i > 1 && i < 8) for (const z of [-.09, .09]) p.cyl(.012, .022, .3, '#ffc6a0', Math.cos(a) * (r - .22), Math.sin(a) * (r - .22) - .15, z, { rz: a + 1.4, n: 4 }); } p.ball(.085, '#fff', .5, -.42, .16, { d: 1 }); p.ball(.05, '#13262b', .52, -.42, .225, { d: 1 }); p.ball(.085, '#fff', .5, -.42, -.16, { d: 1 }); p.ball(.05, '#13262b', .52, -.42, -.225, { d: 1 }); for (const z of [-.1, .1]) p.cyl(.008, .014, .9, '#ffc6a0', .75, -.95, z, { rz: .5, n: 4 }); for (const s of [-.5, 0, .5]) p.box(.3, .03, .14, '#f58a5e', .14, .62, s * .3, { rz: 2.6 + s * .2, ry: s }); }); krill.scale.setScalar(.95);
      const splash = [0, 1].map(() => { const m = new T.Mesh(new T.RingGeometry(.8, 1, 30), new T.MeshBasicMaterial({ color: '#eafaf2', transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .2; g.add(m); return m; });
      const hold = new T.Group(); hold.add(krill); g.add(hold);
      return { group: g, tick(t) { fall.material.uniforms.t.value = t; const p = (t * .26) % 1, a = p * 1.6, up = p < .62; hold.visible = up; const q = p / .62, y = -1 + Math.sin(q * Math.PI) * 3.15; hold.position.set(-1 + q * 2, y, .15); hold.rotation.z = 1.05 - q * 2.5; [[.13, -.72], [.5, .72]].forEach(([w, x], i) => { const s = Math.max(0, Math.min(1, (p - w) / .3)), m = splash[i]; m.visible = s > 0 && s < 1; m.scale.setScalar(.15 + s * .7); m.position.x = x; m.material.opacity = (1 - s) * .8; }); } };
    },
    // Fresh Practical: a flask as big as a house
    lab() {
      const k = kit(); k.land(2.5, '#cfe0d3', { seed: 41, edge: '#8fae9d', rock: '#7c8b82', rock2: '#56645e' });
      for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) if (Math.hypot(x, z) < 3.6) k.box(.58, .05, .58, (x + z) % 2 ? '#f1f3e4' : '#a9cbb9', x * .6, 0, z * .6);
      k.box(1.5, .5, .62, C.wood, -.95, .05, 1.2); k.box(1.62, .08, .74, '#f6efd8', -.95, .55, 1.2);
      ['#e8795a', '#f2c14e', '#6fb7c4', '#8f7fd0'].forEach((c, i) => { k.cyl(.07, .07, .34, c, -1.42 + i * .3, .72, 1.2, { n: 8 }); k.cyl(.075, .075, .12, '#eaf3ec', -1.42 + i * .3, 1.06, 1.2, { n: 8 }); }); k.box(1.2, .05, .18, '#c79a6b', -.98, .84, 1.2);
      k.cyl(.2, .26, .1, C.dark, 1.5, .05, 1.05, { n: 10 }); k.cyl(.07, .07, .6, C.grey, 1.5, .15, 1.05, { n: 8 });
      const g = k.done();
      const liquid = part((p) => { p.lathe([[0, .08], [1.13, .08], [1.16, .2], [.72, 1.12], [0, 1.12]], '#e8795a', 0, 0, 0, { n: 24 }); }); const glass = new T.Mesh(new T.LatheGeometry([[0, 0], [1.2, 0], [1.28, .12], [1.22, .3], [.42, 1.95], [.36, 2.15], [.36, 2.75], [.5, 2.85]].map(([r, h]) => new T.Vector2(r, h)), 30), new T.MeshPhongMaterial({ color: '#dff3ec', transparent: true, opacity: .3, shininess: 120, specular: '#ffffff', side: T.DoubleSide, depthWrite: false })); const rim = part((p) => { p.ring(.5, .05, '#f4fbf4', 0, 2.85, 0, { rx: Math.PI / 2 }); for (let i = 0; i < 4; i++) p.box(.24 - (i % 2) * .08, .025, .01, '#ffffff', 0, .5 + i * .28, 1.1 - i * .155, { glow: 1 }); });
      const flask = put(new T.Group(), .35, .06, -.45); flask.add(liquid, rim, glass); g.add(flask);
      const bub = Array.from({ length: 11 }, (_, i) => { const m = new T.Mesh(new T.IcosahedronGeometry(.06 + (i % 4) * .03, 1), new T.MeshBasicMaterial({ color: i % 2 ? '#ffd3b8' : '#fff1dc', transparent: true, opacity: .85 })); flask.add(m); return m; });
      const flame = put(part((p) => { p.cone(.13, .5, '#5fb4e8', 0, 0, 0, { n: 8, glow: 1 }); p.cone(.07, .28, '#d8f3ff', 0, 0, 0, { n: 8, glow: 1 }); }), 1.5, .76, 1.05); g.add(flame);
      return { group: g, tick(t) { bub.forEach((m, i) => { const p = (t * (.12 + (i % 3) * .04) + i / 11) % 1, w = p < .4 ? .55 : .22; m.position.set(Math.sin(i * 2.4 + t * .8) * w * (1 - p * .3), .25 + p * 3.4, Math.cos(i * 3.1 + t * .6) * w * (1 - p * .3)); m.scale.setScalar(p > .9 ? (1 - p) * 10 : 1); }); flame.scale.set(1 + Math.sin(t * 9) * .07, 1 + Math.sin(t * 13) * .12, 1); } };
    },
    // the subject sites: a town made of books
    town() {
      const k = kit(); k.land(2.7, C.grass, { seed: 3 });
      const book = (x, y, z, w, h, d, c, ry = 0) => { k.box(w, h, d, c, x, y, z, { ry }); k.box(w * .94, h * .72, d * .98, C.cream, x + Math.sin(ry) * d * .05, y + h * .14, z + Math.cos(ry) * d * .05, { ry }); };
      const tower = (x, z, cs, w = .95, ry = 0) => { let y = 0; cs.forEach((c, i) => { const h = .3 + (i * 37 % 3) * .06; book(x, y, z, w - i * .04, h, .72, c, ry + (i % 2 ? .1 : -.08) + i * .02); y += h; }); return y; };
      let y = tower(-.95, -.6, [C.forest, C.coral, C.gold, '#3f74c9', C.cream, C.moss, C.peach], 1.1, .15); k.add(new T.ConeGeometry(.78, .5, 4), C.coral, -.95, y + .25, -.6, { ry: .9 });
      y = tower(.75, -1, [C.violet, C.peach, C.forest, C.coral, C.gold], 1, -.25); k.box(.9, .06, .62, C.night, .75, y, -1, { ry: -.25 }); k.box(.36, .22, .36, C.night, .75, y + .04, -1, { ry: -.25 });
      y = tower(1.6, .35, [C.gold, C.forest, C.sky], .85, .5); k.add(new T.ConeGeometry(.6, .4, 4), C.forest, 1.6, y + .2, .35, { ry: .3 });
      // clock tower: pencils
      for (const [x, z, h, c] of [[-1.95, .35, 1.5, C.gold], [-1.72, .62, 1.05, C.coral]]) { k.cyl(.13, .13, h, c, x, 0, z, { n: 6 }); k.cone(.13, .24, '#f0d8b0', x, h, z, { n: 6 }); k.cone(.045, .085, C.dark, x, h + .165, z, { n: 6 }); }
      const win = (x, yy, z, ry) => k.box(.13, .15, .03, '#ffe09a', x, yy, z, { ry, glow: 1 });
      [[-1.2, .42], [-.95, .42], [-.7, .42], [-1.08, 1.02], [-.8, 1.02], [-1.15, 1.65], [-.86, 1.65]].forEach(([x, yy]) => win(x, yy, -.17 - (x + .95) * .12, .12)); [[.55, .4], [.85, .4], [.62, 1.02]].forEach(([x, yy]) => win(x, yy, -.6 + (x - .75) * .2, -.25)); k.box(.24, .34, .04, '#ffe09a', -.95, 0, -.19, { ry: .12, glow: 1 }); k.box(.22, .3, .04, '#ffe09a', 1.42, 0, .7, { ry: .5, glow: 1 });
      // an open book as the square
      k.box(.8, .07, 1.02, C.cream, -.42, .05, 1.15, { rz: .1, ry: .1 }); k.box(.8, .07, 1.02, C.cream, .38, .05, 1.1, { rz: -.1, ry: .1 }); for (let i = 0; i < 5; i++) { k.box(.55, .02, .04, C.sage, -.42, .13, .82 + i * .16, { rz: .1, ry: .1 }); k.box(.55, .02, .04, C.sage, .38, .13, .77 + i * .16, { rz: -.1, ry: .1 }); }
      k.tree(-2.1, -.7, .95); k.tree(-1.9, -1.35, .75); k.tree(1.75, -.75, 1.05); k.tree(2.1, -.2, .7); k.tree(0, -2, .95); k.bush(1.15, 1.75); k.bush(-1.4, 1.5); k.lamp(-1.1, 1.05); k.lamp(1.05, .55); k.tree(2.05, 1.05, .6);
      const g = k.done(), bird = [0, 1, 2].map(() => { const b = part((p) => { p.box(.2, .015, .07, C.cream, -.09, 0, 0, { rz: .35 }); p.box(.2, .015, .07, C.cream, .09, 0, 0, { rz: -.35 }); }); g.add(b); return b; });
      return { group: g, tick(t) { bird.forEach((b, i) => { const a = t * .45 + i * .35; b.position.set(Math.cos(a) * 1.9, 3 + i * .16 + Math.sin(t + i) * .1, Math.sin(a) * 1.9); b.rotation.y = -a; b.scale.y = 1 + Math.sin(t * 9 + i) * .8; }); } };
    },
    // PyQuest: a laptop with a snake round it
    code() {
      const k = kit(); k.land(2.5, C.grass2, { seed: 53 });
      k.box(2.5, .14, 1.6, '#cdd3cc', .1, .02, .25); k.box(2.3, .03, .8, C.dark, .1, .15, .1); for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) k.box(.155, .03, .13, '#59675f', -.93 + c * .206, .17, -.18 + r * .18); k.box(.7, .02, .36, '#b3bbb3', .1, .155, .78);
      k.box(2.5, 1.7, .1, '#cdd3cc', .1, .14, -.62, { rx: -.16 }); k.box(2.3, 1.5, .02, '#0f1f2c', .1, .24, -.565, { rx: -.16 });
      const line = [[0, .5, C.peach], [.55, .75, C.lime], [.2, .45, C.sky], [.72, .6, C.cream], [.2, .8, '#e59ab8'], [1.08, .3, C.gold], [.2, .55, C.lime], [0, .7, C.sky], [.2, .42, C.peach]]; line.forEach(([x, w, c], i) => { const yy = 1.6 - i * .145; k.box(w, .06, .02, c, -.88 + x + w / 2, yy, -.54 - (yy - .99) * .16, { rx: -.16, glow: 1 }); if (i % 3 === 1) k.box(.34, .06, .02, C.cream, -.88 + x + w + .26, yy, -.54 - (yy - .99) * .16, { rx: -.16, glow: 1 }); });
      k.tree(-1.95, -.6, .95); k.tree(1.95, -.8, 1.1); k.tree(-1.5, -1.4, .75); k.tree(.6, -1.85, .85); k.bush(1.95, .9); k.bush(-1.85, .9); k.lamp(-1.6, .2);
      const g = k.done(), seg = 20, body = Array.from({ length: seg }, (_, i) => { const m = part((p) => { if (!i) { p.box(.4, .3, .44, '#3f74c9', 0, -.15, 0); p.box(.08, .1, .06, '#fff', .12, .07, .13); p.box(.08, .1, .06, '#fff', .12, .07, -.13); p.box(.04, .06, .062, '#13262b', .15, .08, .135); p.box(.04, .06, .062, '#13262b', .15, .08, -.135); p.box(.2, .02, .06, C.coral, .28, -.08, 0); } else { const s = i > 15 ? .3 - (i - 15) * .045 : .3; p.box(s, s, s, i < 10 ? (i % 2 ? '#4a83dc' : '#3f74c9') : (i % 2 ? '#f7d257' : '#f2c14e'), 0, -s / 2, 0); } }); g.add(m); return m; });
      return { group: g, tick(t) { body.forEach((m, i) => { const a = t * .4 - i * .165, r = 1.92 + Math.sin(a * 5) * .1; m.position.set(Math.cos(a) * r * .98, .18 + Math.max(0, Math.sin(a * 3 + .6)) * .1, .15 + Math.sin(a) * r * .84); m.rotation.y = -a - Math.PI / 2 + Math.PI; }); } };
    },
    // Fresh Beyond: a temple of maths under a turning curve
    beyond() {
      const k = kit(); k.land(2.5, '#6d9476', { seed: 61 }); k.cyl(1.7, 1.8, .14, C.stone, 0, 0, -.1, { n: 24 }); k.cyl(1.5, 1.6, .14, C.cream, 0, .14, -.1, { n: 24 });
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .39; k.cyl(.11, .13, 1.25, C.white, Math.cos(a) * 1.22, .28, -.1 + Math.sin(a) * 1.22, { n: 9 }); k.box(.34, .08, .34, C.stone, Math.cos(a) * 1.22, 1.5, -.1 + Math.sin(a) * 1.22, { ry: -a }); }
      k.ring(1.22, .13, C.cream, 0, 1.66, -.1, { rx: Math.PI / 2, m: 4 });
      k.cyl(.3, .4, .5, C.stone, 0, .28, -.1, { n: 8 }); k.tree(-2, .4, .9); k.tree(1.95, .5, .8); k.tree(1.7, -1.3, 1.05); k.tree(-1.6, -1.35, 1.1); k.bush(-1.2, 1.75); k.bush(1.25, 1.75); k.lamp(-.55, 1.75); k.lamp(.55, 1.75); for (let i = 0; i < 3; i++) k.box(1 - i * .12, .1, .24, C.stone, 0, i * .08, 1.85 - i * .2);
      const g = k.done(); const knot = put(new T.Mesh(new T.TorusKnotGeometry(.52, .075, 150, 8, 2, 3), new T.MeshLambertMaterial({ color: C.lime, emissive: '#6d7a35' })), 0, 2.6, -.1); knot.castShadow = true; g.add(knot);
      const orb = [0, 1, 2].map((i) => { const m = new T.Mesh(new T.TorusGeometry(1.0 + i * .17, .012, 4, 60), new T.MeshBasicMaterial({ color: [C.peach, C.cream, C.lime][i], transparent: true, opacity: .8 })); m.position.copy(knot.position); g.add(m); return m; });
      return { group: g, tick(t) { knot.rotation.set(t * .3, t * .45, 0); orb.forEach((m, i) => m.rotation.set(t * .2 + i, t * (.25 - i * .08), i * .8)); } };
    },
    // Capture: a knight on its board
    chess() {
      const k = kit(); k.land(2.5, C.moss, { seed: 71 }); k.box(3.3, .14, 3.3, C.wood, 0, 0, 0); for (let x = 0; x < 6; x++) for (let z = 0; z < 6; z++) k.box(.5, .05, .5, (x + z) % 2 ? '#3a6350' : C.cream, -1.25 + x * .5, .14, -1.25 + z * .5);
      const pawn = (x, z, c, s = 1) => { k.lathe([[0, 0], [.2, 0], [.2, .06], [.12, .12], [.08, .34], [.13, .36], [.13, .4], [0, .42]].map((p) => [p[0] * s, p[1] * s]), c, x, .19, z, { n: 12 }); k.ball(.13 * s, c, x, .19 + .5 * s, z); };
      const W = '#fbf3dc', B = '#24443a'; pawn(-1.25, .75, W); pawn(1.25, .25, W); pawn(.75, 1.25, W); pawn(-.75, -1.25, B); pawn(1.25, -.75, B); pawn(-1.25, -.75, B);
      const rook = (x, z, c) => { k.lathe([[0, 0], [.22, 0], [.22, .08], [.15, .14], [.13, .5], [.19, .54], [.19, .72], [0, .72]], c, x, .19, z, { n: 12 }); for (let i = 0; i < 4; i++) k.box(.1, .1, .08, c, x + Math.cos(i * 1.57) * .14, .9, z + Math.sin(i * 1.57) * .14, { ry: -i * 1.57 }); }; rook(-1.25, -1.25, B); rook(1.25, 1.25, W); k.tree(-2.1, 0, .7); k.tree(2.1, -.4, .75); k.bush(0, 2.1); k.lathe([[0, 0], [.24, 0], [.24, .08], [.15, .16], [.09, .85], [.17, .9], [.13, .95], [.2, 1.15], [0, 1.12]], B, .75, .19, -1.25, { n: 12 }); k.ball(.07, C.gold, .75, 1.38, -1.25, { d: 0 });
      const g = k.done(), kn = part((p) => { p.lathe([[0, 0], [.42, 0], [.44, .1], [.34, .2], [.3, .3], [.36, .36], [.3, .44], [0, .46]], W, 0, 0, 0, { n: 18 }); const s = new T.Shape(); [[-.3, .4], [-.34, .75], [-.28, 1.1], [-.12, 1.42], [.0, 1.55], [.04, 1.74], [.12, 1.57], [.3, 1.44], [.56, 1.16], [.56, 1.02], [.44, .95], [.28, 1.06], [.12, 1.02], [.2, .8], [.3, .6], [.3, .4]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); p.add(new T.ExtrudeGeometry(s, { depth: .26, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 1 }), W, 0, 0, -.13); for (const z of [-.2, .2]) p.ball(.045, C.dark, .2, 1.33, z, { d: 0 }); for (let i = 0; i < 6; i++) p.box(.09, .13, .14, C.coral, -.36 + i * .055, .72 + i * .15, -.07, { rz: -.25 }); }); kn.scale.setScalar(1.25); g.add(kn);
      return { group: g, tick(t) { const c = (t * .28) % 2, f = c < 1 ? 0 : 1, p = Math.max(0, Math.min(1, ((c % 1) - .55) / .45)), e = p * p * (3 - 2 * p), A = [-.25, .75], D = [.25, -.25], a = f ? D : A, b = f ? A : D; kn.position.set(a[0] + (b[0] - a[0]) * e, .19 + Math.sin(p * Math.PI) * 1, a[1] + (b[1] - a[1]) * e); kn.rotation.y = -.35 + Math.sin(t * .5) * .15; } };
    },
    // Fresh World: a block-built obstacle course
    blocks() {
      const k = kit(); k.land(2.6, '#86b562', { seed: 83 }); const st = (w, h, d, c, x, y, z) => { k.box(w, h, d, c, x, y, z); for (let i = 0; i < Math.round(w / .3); i++) for (let j = 0; j < Math.round(d / .3); j++) k.cyl(.075, .075, .05, c, x - w / 2 + .15 + i * .3, y + h, z - d / 2 + .15 + j * .3, { n: 8 }); };
      st(.9, .3, .9, C.coral, -1.4, 0, 1); st(.6, .3, .6, C.gold, -.5, .5, 1.25); st(.6, .3, .6, C.sky, .4, .95, 1.05); st(.6, .3, .6, C.violet, 1.15, 1.4, .5); st(.6, .3, .6, C.coral, 1.3, 1.85, -.35); st(1.2, .3, 1.2, C.lime, .3, 2.25, -.9); for (const [x, z, h] of [[-.1, -1.3, 2.25], [.7, -1.3, 2.25], [-.1, -.5, 2.25], [.7, -.5, 2.25]]) k.box(.12, h, .12, C.cream, x, 0, z);
      k.box(.05, .9, .05, C.dark, .3, 2.55, -.9); k.box(.5, .3, .04, C.coral, .57, 3.12, -.9); st(1.2, .6, .9, C.forest, -1.4, 0, -.9); st(.9, .6, .6, C.moss, -1.4, .6, -.9); k.box(.3, .45, .04, '#ffe09a', -1.4, 0, -.43, { glow: 1 }); k.tree(1.9, -1, .8); k.tree(-2.1, .1, .7); k.bush(1.8, 1.2);
      const g = k.done(), man = part((p) => { p.box(.3, .34, .18, C.coral, 0, .3, 0); p.box(.24, .24, .24, '#f5cf9b', 0, .66, 0); p.box(.13, .3, .16, C.night, -.075, 0, 0); p.box(.13, .3, .16, C.night, .075, 0, 0); p.box(.11, .32, .15, '#f5cf9b', -.21, .38, 0, { rx: -2.4 }); p.box(.11, .32, .15, '#f5cf9b', .21, .38, 0, { rx: -2.4 }); p.box(.26, .08, .26, C.wood, 0, .88, 0); }); g.add(man);
      const way = [[-1.4, .35, 1], [-.5, .85, 1.25], [.4, 1.3, 1.05], [1.15, 1.75, .5], [1.3, 2.2, -.35], [.3, 2.6, -.7]], coin = way.slice(1).map(([x, y, z]) => { const c = put(part((p) => p.cyl(.13, .13, .04, C.gold, 0, -.02, 0, { n: 14, rx: Math.PI / 2 })), x, y + .55, z); g.add(c); return c; });
      return { group: g, tick(t) { const n = way.length, c = (t * .75) % (n + 1.5), i = Math.min(n - 1, Math.floor(c)), j = Math.min(n - 1, i + 1), p = i === j ? 0 : Math.max(0, (c - i - .3) / .7), a = way[i], b = way[j]; man.position.set(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p + Math.sin(p * Math.PI) * .55 + (i === j ? Math.abs(Math.sin(t * 6)) * .16 : 0), a[2] + (b[2] - a[2]) * p); man.rotation.y = i === j ? t * 3 : Math.atan2(b[0] - a[0], b[2] - a[2]); coin.forEach((m, q) => { m.rotation.y = t * 2.4 + q; m.visible = c < q + .95; }); } };
    },
    // the next build: an empty island with its plan drawn in light
    yours() {
      const k = kit(); k.land(2.4, C.grass2, { seed: 97 }); for (const [x, z] of [[-1.05, -1.05], [1.05, -1.05], [-1.05, 1.05], [1.05, 1.05]]) { k.cyl(.04, .04, .4, C.wood, x, 0, z, { n: 5 }); k.ball(.06, C.coral, x, .42, z, { d: 0 }); }
      k.box(.7, .3, .4, C.wood, -1.6, 0, .35, { ry: .4 }); k.box(.3, .3, .3, C.peach, -1.65, .3, .35, { ry: .7 }); k.box(.34, .34, .34, C.coral, 1.65, 0, -.1, { ry: .3 }); k.box(.34, .34, .34, C.lime, 1.55, 0, .35, { ry: -.2 }); k.box(.34, .34, .34, C.sky, 1.6, .34, .1, { ry: .1 }); k.tree(-1.7, -.8, .8); k.tree(.2, -1.95, .9); k.bush(.7, 1.75); k.lamp(-.7, 1.6);
      const g = k.done(), e = [], hw = .85, ln = (a, b) => e.push(...a, ...b), A = [[-hw, 0, -hw], [hw, 0, -hw], [hw, 0, hw], [-hw, 0, hw]], up = (p, y) => [p[0], y, p[2]]; for (let i = 0; i < 4; i++) { const a = A[i], b = A[(i + 1) % 4]; ln(a, b); ln(up(a, 1.3), up(b, 1.3)); ln(a, up(a, 1.3)); ln(up(a, 1.3), [0, 2.1, 0]); }
      const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(e, 3)); const plan = new T.LineSegments(lg, new T.LineBasicMaterial({ color: C.lime, transparent: true, opacity: .9 })); plan.position.y = .06; g.add(plan); const fill = new T.Mesh(new T.BoxGeometry(hw * 2, 1.3, hw * 2), new T.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: .1, depthWrite: false })); fill.position.y = .71; g.add(fill);
      const plus = put(part((p) => { p.box(.52, .15, .15, '#f7ffcf', 0, -.075, 0, { glow: 1 }); p.box(.15, .52, .15, '#f7ffcf', 0, -.26, 0, { glow: 1 }); }), 0, .85, 0); g.add(plus);
      return { group: g, tick(t) { plus.rotation.y = t * .9; plus.position.y = .85 + Math.sin(t * 1.6) * .09; plan.material.opacity = .65 + Math.sin(t * 1.6) * .25; } };
    },
  };

  // the dusk: night above, a horizon below, stars, a low sun, and slow bands of cloud. The colours and the cloud bands are the costly part and
  // change slowly, so they are painted small (a quarter of the size, a few times a second); the sun and the stars go on top at full size.
  const VERT = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,.9999,1.);}';
  const WASH = `varying vec2 u;uniform float t,a,h;uniform vec2 sun;uniform vec3 p[7];
float r(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*8.7)*.08;}
void main(){float y=u.y-h;vec3 c=mix(p[0],p[1],smoothstep(-.02,.17,y));c=mix(c,p[2],smoothstep(.1,.38,y));c=mix(c,p[3],smoothstep(.3,.62,y));c=mix(c,p[4],smoothstep(.52,.98,y));
vec2 d=(u-sun)*vec2(a,1.);c+=p[6]*exp(-length(d)*3.6)*.42;
float q=b(vec2(u.x*a*1.5+t*.006,y*9.+t*.002));float k=smoothstep(.5,.78,q)*smoothstep(.62,.12,y)*smoothstep(-.12,.05,y);c=mix(c,mix(min(p[0]*1.12+.05,1.),mix(p[1],p[2],.25),smoothstep(.0,.4,y)),k*.6);
gl_FragColor=vec4(c,1.);}`;
  const TOP = `varying vec2 u;uniform float t,a,h,stars;uniform vec2 sun;uniform vec3 disc;uniform sampler2D wash;
float r(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){float y=u.y-h;vec3 c=texture2D(wash,u).rgb;float l=length((u-sun)*vec2(a,1.));c=mix(c,disc,smoothstep(.0745,.0725,l)*.9);
if(y>.3){vec2 g=u*vec2(a,1.)*46.;vec2 i=floor(g);float s=r(i);if(s>stars){vec2 o=vec2(r(i+3.),r(i+9.))*.7+.15;float m=smoothstep(.075*(.5+s),0.,length(fract(g)-o));c+=vec3(1.,.96,.82)*m*smoothstep(.3,.7,y)*(.6+.4*sin(t*1.4+s*90.));}}
c+=(r(gl_FragCoord.xy*.13+t)-.5)*.012;gl_FragColor=vec4(c,1.);}`;

  // a sky in other colours: [horizon, middle, top, sun], from light to dark. Words stand on the middle, so keep it dark enough for cream.
  // Fresh's own dusk is written out in full: horizon, low, middle, high, top, sun, the light round it; then the clouds and how many stars.
  const DUSK = { sky: ['#f0b27c', '#9e9e78', '#306657', '#12342e', '#091a17', '#ffe6a8', '#ffa85c'], puff: '#d9a27c', under: '#7d5a4c', stars: .8 };
  const look = (n) => { const c = (v) => new T.Color(v), vec = (k) => new T.Vector3(k.r, k.g, k.b); let s = DUSK;
    if (Array.isArray(n)) { const [h, m, t, d] = n.slice(0, 4).map(c); s = { sky: [h, h.clone().lerp(m, .52), m, m.clone().lerp(t, .62), t, d || c('#ffe9b8'), h.clone().lerp(m, .2)], puff: h.clone().lerp(m, .1), under: m.clone().lerp(h, .35), stars: n[4] || .8 }; }
    return { p: s.sky.map((v) => vec(c(v))), puff: c(s.puff), under: c(s.under), stars: s.stars }; };
  function stage(canvas, o = {}) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
    let R; try { R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { return null; }
    R.outputEncoding = T.LinearEncoding; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    let dpr = Math.min(devicePixelRatio || 1, touch ? 1.5 : 1.75);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(34, 1, .5, 140);
    scene.fog = new T.Fog(o.fog || '#5d7c66', 26, 130);
    const first = look(o.look), sunAt = { value: new T.Vector2(...(o.sun || [.8, .3])) }, hor = { value: o.horizon === undefined ? .16 : o.horizon }, asp = { value: 1 }, flat = { vertexShader: VERT, depthWrite: false, depthTest: false, fog: false };
    const wash = new T.WebGLRenderTarget(8, 8, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false }), small = new T.Scene(), eye = new T.Camera(), washM = new T.ShaderMaterial({ ...flat, fragmentShader: WASH, uniforms: { p: { value: first.p.map((v) => v.clone()) }, t: { value: 0 }, a: asp, h: hor, sun: sunAt } }), sheet = new T.Mesh(new T.PlaneGeometry(2, 2), washM); sheet.frustumCulled = false; small.add(sheet);
    const sky = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ ...flat, fragmentShader: TOP, uniforms: { wash: { value: wash.texture }, disc: { value: washM.uniforms.p.value[5] }, stars: { value: first.stars }, t: { value: 0 }, a: asp, h: hor, sun: sunAt } })); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
    scene.add(new T.HemisphereLight('#c4ddd0', '#7d5a48', .78));
    const sun = new T.DirectionalLight('#ffd3a0', .92); sun.position.set(...(o.light || [9, 10, 9])); sun.castShadow = true; const sh = sun.shadow, w = o.shade || 9; sh.mapSize.set(touch ? 1024 : 2048, touch ? 1024 : 2048); Object.assign(sh.camera, { left: -w, right: w, top: w, bottom: -w, near: 1, far: 60 }); sh.bias = -.0006; sh.normalBias = .03; sh.radius = 3; scene.add(sun, sun.target);
    // clouds: soft low-poly puffs, all one mesh
    let puffs = null;
    if (o.clouds !== 0) { const k = seed(77), n = o.clouds || (touch ? 130 : 200), puff = new T.IcosahedronGeometry(1, 1), m = new T.InstancedMesh(puff, new T.MeshLambertMaterial({ color: '#7d5a4c', emissive: '#d9a27c', emissiveIntensity: .74, fog: false }), n), at = []; for (let i = 0; i < n; i++) { const c = Math.floor(i / 6), kk = seed(c * 97 + 13); const z = -22 - kk() * 40 + (k() - .5) * 4; at.push({ x: (kk() - .5) * 140 + (k() - .5) * 8, z, y: 3.4 - (18.5 - z) * (o.low || .43) + (k() - .5) * 1.6, s: 1.6 + k() * 2.2, v: .1 + kk() * .16 }); } puff.computeVertexNormals(); puffs = { m, at }; m.frustumCulled = false; scene.add(m); }
    const api = { R, scene, camera, sun, sky, still, touch, frame: null, size: null, w: 1, h: 1 };
    function clouds(t) { if (!puffs) return; puffs.at.forEach((p, i) => { const x = ((p.x + t * p.v + 75) % 150 + 150) % 150 - 75; M.compose(P.set(x, p.y, p.z), Q.set(0, 0, 0, 1), S.set(p.s * 1.35, p.s * .85, p.s)); puffs.m.setMatrixAt(i, M); }); puffs.m.instanceMatrix.needsUpdate = true; }
    function paint(t) { washM.uniforms.t.value = t; R.setRenderTarget(wash); R.render(small, eye); R.setRenderTarget(null); }
    // api.look([horizon, middle, top, sun, how few stars]) turns the sky to other colours, a little at a time (at once with `now`)
    let want = first, away = 1;
    function tint(dt) { if (away < .002) return false; const e = dt ? 1 - Math.exp(-dt * 3) : 1, u = washM.uniforms.p.value, m = puffs && puffs.m.material; away *= 1 - e; want.p.forEach((v, i) => u[i].lerp(v, e)); sky.material.uniforms.stars.value += (want.stars - sky.material.uniforms.stars.value) * e; if (m) { m.emissive.lerp(want.puff, e); m.color.lerp(want.under, e); } if (want !== first || o.look) scene.fog.color.setRGB(u[2].x, u[2].y, u[2].z).lerp(K.setRGB(u[1].x, u[1].y, u[1].z), .55); return true; }
    api.look = (n, now) => { want = look(n); away = 1; if (now || still) { tint(0); api.draw && api.draw(); } }; tint(0);
    function fit() { const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return; api.w = r.width; api.h = r.height; R.setPixelRatio(dpr); R.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; asp.value = camera.aspect; wash.setSize(Math.ceil(r.width / 4), Math.ceil(r.height / 4)); api.size && api.size(r.width, r.height); camera.updateProjectionMatrix(); draw(); }
    let on = false, raf = 0, last = 0, time = o.start || 6, slow = 0, n = 0;
    // shadows: api.shadows = n redraws them every n-th frame (2 unless a page asks for something else; 0 only when api.shade() is called)
    api.shadows = 2; api.shade = () => { R.shadowMap.needsUpdate = true; }; R.shadowMap.autoUpdate = false;
    // another picture in place of the islands: api.view = { scene, camera } (null for the islands), and api.over is a sheet drawn on top of either
    api.view = api.over = null; const shot = () => { const v = api.view; R.render(v ? v.scene : scene, v ? v.camera : camera); if (api.over && api.over.visible) { R.autoClear = false; R.render(api.over, eye); R.autoClear = true; } };
    function draw() { sky.material.uniforms.t.value = time; api.frame && api.frame(time, 0); if (!api.view) { clouds(time); api.shade(); paint(time); } shot(); }
    function loop(now) { raf = requestAnimationFrame(loop); const gap = now - last; if (gap < 14) return; last = now; const dt = Math.min(.05, gap / 1000); time += dt; n++; sky.material.uniforms.t.value = time;
      api.frame && api.frame(time, dt); if (!api.view) { if (n % 2) clouds(time); if (tint(dt) || n % 8 === 0) paint(time); if (api.shadows && n % api.shadows === 0) R.shadowMap.needsUpdate = true; } shot();
      if (n > 20) { slow = slow * .95 + Math.min(gap, 100) * .05; if (n % 45 === 0 && slow > 21) { if (dpr > .8) { dpr = Math.max(.8, dpr * .82); R.setPixelRatio(dpr); R.setSize(api.w, api.h, false); shot(); } else if (api.shadows === 2) api.shadows = 4; slow = 17; } } }
    const go = (v) => { if (v === on) return; on = v; cancelAnimationFrame(raf); if (on) { last = performance.now(); n = 0; slow = 17; raf = requestAnimationFrame(loop); } };
    let seen = true; const ask = () => go(seen && !document.hidden && !still);
    new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; ask(); }).observe(canvas); document.addEventListener('visibilitychange', ask); new ResizeObserver(fit).observe(canvas);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); go(false); canvas.dispatchEvent(new Event('isle-lost', { bubbles: true })); });
    Object.assign(api, { fit, draw, pause: () => go(false) }); Object.defineProperty(api, 'time', { get: () => time, set: (v) => { time = v; } });
    return api;
  }
  window.FreshIsle = { C, kit, make, stage, part, put, seed };
})();
