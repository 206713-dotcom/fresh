// The Fresh homepage: one small object for every subject, drawn in code with community/isle.js's builder (load that first).
//   FreshThings.make(id)     -> a THREE.Group about 2 wide with its middle at 0,0,0, or null if the subject has none yet
// The id is the subject's name on its card, in small letters with dashes (the same as in home-me.js).
// The same objects fly out of the Fresh cube (home-world.js) and are the pictures on the subject tiles
// (assets/home/things.webp, made by `node scripts/home-things.mjs`). A new subject needs one here, then its place at the
// end of `ORDER`, then the pictures made again.
(() => {
  const T = window.THREE, I = window.FreshIsle; if (!T || !I) return;
  const PI = Math.PI, C = I.C, INK = '#24332d', PAPER = '#fbf8ec', RED = '#d8533f', BLUE = '#4a83dc', GOLD = '#f2c14e', PINK = '#eb9db4', TEAL = '#3aa79f';
  const shape = (draw) => { const s = new T.Shape(); draw(s); return s; };
  const slab = (s, d, bevel = .05) => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 14 }).translate(0, 0, -d / 2);
  const disc = (r) => shape((s) => s.absarc(0, 0, r, 0, PI * 2));
  const round = (w, h, r) => shape((s) => { const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); });
  const tube = (pts, r, n = 40, m = 8) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), n, r, m);
  // a pencil lying along `rz`, its middle at x, y
  const pencil = (k, x, y, z, rz, col = GOLD, s = 1) => { const at = (d) => [x - Math.sin(rz) * d * s, y + Math.cos(rz) * d * s, z], put = (geo, c, d) => k.add(geo, c, ...at(d), { rz, s });
    put(new T.CylinderGeometry(.13, .13, 1.2, 6), col, .1); put(new T.CylinderGeometry(.13, .02, .3, 6), '#f0d8b0', -.65); put(new T.CylinderGeometry(.05, .01, .1, 6), INK, -.76); put(new T.CylinderGeometry(.135, .135, .12, 8), '#c9cec6', .74); put(new T.CylinderGeometry(.125, .125, .16, 8), PINK, .86); };

  const make = {
    mathematics(k) {
      k.add(slab(shape((s) => { s.moveTo(-.95, .5); s.quadraticCurveTo(-.75, .95, -.3, .9); s.lineTo(.95, .9); s.lineTo(.95, .58); s.lineTo(.5, .58); s.lineTo(.46, -.45); s.quadraticCurveTo(.5, -.66, .8, -.5); s.lineTo(.8, -.8); s.quadraticCurveTo(.12, -1.05, .14, -.4); s.lineTo(.18, .58); s.lineTo(-.18, .58); s.quadraticCurveTo(-.2, -.4, -.5, -.9); s.lineTo(-.84, -.78); s.quadraticCurveTo(-.5, -.2, -.5, .58); s.quadraticCurveTo(-.7, .6, -.78, .44); }), .34), BLUE);
      k.box(.42, .12, .12, GOLD, -.98, -.1, .25); k.box(.12, .42, .12, GOLD, -.98, -.25, .25);
      k.add(new T.BoxGeometry(.42, .11, .11), C.coral, 1.02, .1, .25, { rz: PI / 4 }); k.add(new T.BoxGeometry(.42, .11, .11), C.coral, 1.02, .1, .25, { rz: -PI / 4 });
    },
    'first-language-english'(k) {
      k.add(slab(round(1.45, 1.8, .1), .08, .02), PAPER, -.15, 0, 0, { rz: .1 });
      k.add(slab(shape((s) => { s.moveTo(-.3, -.36); s.lineTo(-.08, .36); s.lineTo(.08, .36); s.lineTo(.3, -.36); s.lineTo(.16, -.36); s.lineTo(.1, -.14); s.lineTo(-.1, -.14); s.lineTo(-.16, -.36); }), .05, .015), C.coral, -.42, .4, .1, { rz: .1 });
      [.12, -.12, -.36, -.6].forEach((y, i) => k.add(new T.BoxGeometry(i === 3 ? .6 : i ? 1.05 : .5, .07, .03), i ? '#9fb3a5' : '#9fb3a5', (i === 3 ? -.3 : i ? -.12 : .22) - y * .1, y + (i ? 0 : .3), .08, { rz: .1 }));
      pencil(k, .62, .05, .32, -.5, GOLD, 1.15);
    },
    'english-as-a-second-language'(k) {
      const bubble = (dir) => shape((s) => { s.absarc(0, 0, .74, PI * 1.5 + dir * .25, PI * 1.5 + dir * .25 + PI * 2, false); });
      k.add(slab(bubble(1), .26), TEAL, -.32, .28, 0, { sx: 1.05, sy: .82 }); k.add(new T.ConeGeometry(.2, .5, 4), TEAL, -.72, -.4, 0, { rz: 2.65 });
      k.add(slab(disc(.56), .24), C.peach, .52, -.32, .34, { sx: 1.05, sy: .82 }); k.add(new T.ConeGeometry(.15, .4, 4), C.peach, .84, -.82, .34, { rz: -2.65 });
      [-.62, -.32, -.02].forEach((x) => k.ball(.1, PAPER, x, .28, .2, { d: 2 }));
      k.add(tube([[.28, -.34, .56], [.45, -.48, .56], [.6, -.48, .56], [.78, -.32, .56]], .045, 16, 6), INK); 
    },
    'literature-in-english'(k) {
      for (const s of [-1, 1]) { k.add(new T.BoxGeometry(1.02, .1, 1.4), '#2f7a58', s * .52, -.35, 0, { rz: s * .22 }); for (let i = 0; i < 3; i++) k.add(new T.BoxGeometry(.94 - i * .03, .07, 1.28), i % 2 ? '#e9e1c8' : PAPER, s * .5, -.27 + i * .075, 0, { rz: s * (.24 + i * .05) }); for (let i = 0; i < 4; i++) k.add(new T.BoxGeometry(.62, .015, .045), '#9fb3a5', s * .5, .0, -.36 + i * .24, { rz: s * .36 }); }
      k.add(new T.BoxGeometry(.14, .02, 1.5), RED, .0, -.04, .16);
      // a quill
      k.add(slab(shape((s) => { s.moveTo(0, -.75); s.quadraticCurveTo(.42, -.1, .18, .85); s.quadraticCurveTo(-.36, .3, 0, -.75); }), .03, .015), C.lime, .5, .62, .1, { rz: -.35, ry: .3 }); k.add(new T.CylinderGeometry(.02, .02, 1.8, 5), PAPER, .42, .45, .13, { rz: -.35 });
    },
    chinese(k) {
      const prof = []; for (let i = 0; i <= 12; i++) { const a = -1.12 + i / 12 * 2.24; prof.push([Math.cos(a) * .86, Math.sin(a) * .66]); }
      k.lathe(prof, RED, 0, .12, 0, { n: 14 }); for (let i = 0; i < 7; i++) k.add(new T.TorusGeometry(.72, .018, 4, 20, PI * .74), GOLD, 0, .12, 0, { ry: i * PI / 7 * 2, rz: -PI * .37, sx: 1.2, sy: .93 });
      for (const y of [.72, -.62]) k.cyl(.42, .42, .16, GOLD, 0, y, 0, { n: 14 }); k.cyl(.03, .03, .3, INK, 0, .86, 0, { n: 5 }); k.ball(.1, GOLD, 0, -.7, 0); k.cyl(.07, .14, .42, RED, 0, -1.18, 0, { n: 8 });
    },
    french(k) {
      const leg = (a, b, w, col) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.add(tube([[sx * a[0], a[1], sz * a[0]], [sx * (a[0] * .62 + b[0] * .38), (a[1] + b[1]) / 2, sz * (a[0] * .62 + b[0] * .38)], [sx * b[0], b[1], sz * b[0]]], w, 6, 4), col); };
      const M = '#c98b4e', D = '#a86f3a'; leg([.68, -1.05], [.3, -.32], .1, M); k.box(.86, .1, .86, D, 0, -.36, 0); leg([.29, -.28], [.15, .3], .075, M); k.box(.46, .08, .46, D, 0, .28, 0); leg([.12, .34], [.03, 1], .05, M); k.box(.18, .08, .18, D, 0, .92, 0); k.cyl(.015, .03, .3, INK, 0, 1, 0, { n: 5 });
      for (const r of [0, PI / 2]) k.add(new T.TorusGeometry(.42, .045, 5, 14, PI), D, 0, -.86, 0, { ry: r, sy: .95 }); k.box(.3, .2, .02, BLUE, .02, 1.12, 0); k.box(.2, .2, .021, PAPER, .22, 1.12, 0); k.box(.1, .2, .022, RED, .32, 1.12, 0);
    },
    spanish(k) {
      const n = 11; for (let i = 0; i < n; i++) { const a = -1.28 + i / (n - 1) * 2.56, c = i % 2 ? RED : '#e8795a'; k.add(slab(shape((s) => { s.moveTo(-.03, .1); s.lineTo(-.23, 1.42); s.quadraticCurveTo(0, 1.6, .23, 1.42); s.lineTo(.03, .1); }), .03, .01), c, 0, -.72, i % 2 ? .02 : -.03, { rz: -a }); k.add(new T.BoxGeometry(.4, .09, .06), GOLD, Math.sin(a) * 1.28, -.72 + Math.cos(a) * 1.28, 0, { rz: -a }); k.add(new T.BoxGeometry(.05, .95, .05), '#7c4a2c', Math.sin(a) * .42, -.72 + Math.cos(a) * .42, .03, { rz: -a }); }
      k.ball(.11, GOLD, 0, -.72, .05, { d: 1 });
    },
    malay(k) {
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + .3; k.add(slab(shape((s) => { s.moveTo(0, 0); s.quadraticCurveTo(.62, .4, .42, .92); s.quadraticCurveTo(.2, 1.12, 0, .98); s.quadraticCurveTo(-.22, 1.1, -.42, .9); s.quadraticCurveTo(-.58, .4, 0, 0); }), .05, .03), i % 2 ? '#e0443e' : '#ee5a4c', 0, 0, i * .02, { rz: a, rx: Math.cos(a) * .16, ry: Math.sin(a) * .16 }); k.add(new T.BoxGeometry(.045, .5, .03), '#a82c35', -Math.sin(a) * .4, Math.cos(a) * .4, .14, { rz: a }); }
      k.ball(.18, '#8f1f33', 0, 0, .12, { d: 1 }); k.add(tube([[0, 0, .1], [.1, .12, .5], [.26, .34, .84]], .045, 10, 6), '#f7d9a8'); for (let i = 0; i < 9; i++) k.ball(.06, GOLD, .16 + (i % 5) * .035 + Math.sin(i * 2.4) * .09, .2 + (i % 5) * .05 + Math.cos(i * 2.4) * .09, .6 + (i % 5) * .07, { d: 0 });
      for (const s of [-1, 1]) k.add(slab(shape((q) => { q.moveTo(0, 0); q.quadraticCurveTo(.3, .4, 0, .85); q.quadraticCurveTo(-.3, .4, 0, 0); }), .04, .02), C.leaf2, s * .3, -.55, -.12, { rz: s * -2.2 });
    },
    ielts(k) {
      k.add(new T.TorusGeometry(.82, .1, 8, 26, PI), INK, 0, .08, 0); k.add(new T.TorusGeometry(.82, .055, 6, 26, PI * .6), TEAL, 0, .16, 0, { rz: PI * .2 });
      for (const s of [-1, 1]) { k.add(new T.CylinderGeometry(.4, .4, .26, 16), TEAL, s * .84, -.22, 0, { rz: PI / 2 }); k.add(new T.CylinderGeometry(.42, .36, .2, 16), '#dfeee6', s * .66, -.22, 0, { rz: s * -PI / 2 }); k.add(new T.CylinderGeometry(.2, .2, .04, 14), GOLD, s * .99, -.22, 0, { rz: PI / 2 }); }
      k.add(tube([[-.86, -.5, .1], [-.72, -.86, .4], [-.3, -.92, .58]], .04, 14, 6), INK); k.ball(.12, C.coral, -.24, -.9, .6, { d: 1 });
    },
    biology(k) {
      const n = 17, P = (i, s) => { const a = i * .46 + (s ? PI : 0); return [Math.cos(a) * .55, -1.05 + i / (n - 1) * 2.1, Math.sin(a) * .55]; }, col = ['#e8795a', GOLD, BLUE, '#8f7fd0'];
      for (const s of [0, 1]) k.add(tube(Array.from({ length: n }, (_, i) => P(i, s)), .1, 64, 7), s ? '#4f9d61' : '#8bc26a');
      for (let i = 1; i < n - 1; i += 1) { const a = -(i * .46); k.add(new T.BoxGeometry(.5, .07, .07), col[i % 4], Math.cos(-a) * .25, P(i)[1], Math.sin(-a) * .25, { ry: a }); k.add(new T.BoxGeometry(.5, .07, .07), col[(i + 2) % 4], -Math.cos(-a) * .25, P(i)[1], -Math.sin(-a) * .25, { ry: a }); }
    },
    chemistry(k) {
      k.lathe([[0, -.95], [.86, -.95], [.92, -.82], [.52, -.02], [0, -.02]], C.coral, 0, 0, 0, { n: 20 }); k.lathe([[.52, -.02], [.24, .5], [.22, .92], [.32, .98]], '#d7ece4', 0, 0, 0, { n: 20 }); k.lathe([[.29, .98], [.2, .92], [.21, .5], [.48, -.02]], '#a9cfc4', 0, 0, 0, { n: 20 }); k.add(new T.TorusGeometry(.29, .05, 6, 20), PAPER, 0, .97, 0, { rx: PI / 2 });
      k.cyl(.5, .5, .03, '#ffb08f', 0, -.03, 0, { n: 20 }); [[.12, .2, .12], [-.1, .52, .09], [.06, .82, .11], [-.06, 1.2, .1], [.16, 1.42, .07]].forEach(([x, y, r]) => k.ball(r, '#ffd3b8', x, y - .12, 0, { d: 1 })); for (const [x, y, r] of [[-.35, -.5, .1], [.3, -.65, .13], [.05, -.35, .08]]) k.ball(r, '#ffd3b8', x, y, .5 + (-.3 - y) * .42, { d: 1 });
    },
    physics(k) {
      k.add(slab(shape((s) => { s.absarc(0, 0, .86, 0, PI, false); s.lineTo(-.86, -.5); s.lineTo(-.4, -.5); s.lineTo(-.4, 0); s.absarc(0, 0, .4, PI, 0, true); s.lineTo(.4, -.5); s.lineTo(.86, -.5); }), .4), RED, 0, .15, 0); for (const s of [-1, 1]) k.box(.56, .34, .5, '#dfe4de', s * .63, -.72, 0);
      const bolt = shape((s) => { s.moveTo(.08, .42); s.lineTo(-.2, -.04); s.lineTo(-.02, -.04); s.lineTo(-.1, -.42); s.lineTo(.2, .1); s.lineTo(.03, .1); }); k.add(slab(bolt, .08, .02), GOLD, 0, -.62, 0, { s: 1.15 }); k.add(slab(bolt, .06, .02), GOLD, -.98, -.86, .1, { s: .5, rz: -.5 }); k.add(slab(bolt, .06, .02), GOLD, .98, -.86, .1, { s: .5, rz: .5 });
    },
    'coordinated-science'(k) {
      [[0, 0, 0], [.2, .1, .1], [-.18, .12, .08], [.04, -.2, .1], [.02, .05, -.2]].forEach(([x, y, z], i) => k.ball(.22, i % 2 ? C.coral : GOLD, x, y, z, { d: 2 }));
      ['#4f9d61', BLUE, '#8f7fd0'].forEach((c, i) => { const rz = i * PI / 3; k.add(new T.TorusGeometry(1, .035, 6, 44), c, 0, 0, 0, { rz, rx: 0, sy: .36, order: 'ZXY' }); const a = 1 + i * 1.9, x = Math.cos(a), y = Math.sin(a) * .36; k.ball(.12, c, x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz), 0, { d: 1 }); });
    },
    'gcse-pe'(k) {
      k.ball(.92, '#e8843c', 0, 0, 0, { d: 4 }); for (const o of [{}, { ry: PI / 2 }, { rx: PI / 2 }]) k.add(new T.TorusGeometry(.925, .03, 5, 40), INK, 0, 0, 0, o); for (const s of [-1, 1]) k.add(new T.TorusGeometry(.76, .03, 5, 36), INK, s * .53, 0, 0, { ry: PI / 2 });
    },
    'computer-science'(k) {
      k.add(slab(round(1.75, 1.35, .14), .75, .05), '#e9e1c8', 0, .22, -.1); k.add(slab(round(1.4, .95, .1), .04, .02), '#12302b', 0, .3, .35); k.box(.9, .12, .6, '#d8cfb8', 0, -.62, -.1); k.box(1.7, .12, .55, '#e9e1c8', 0, -.86, .45, { rx: .12 }); for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) k.box(.13, .05, .1, r === 1 && c === 8 ? C.coral : '#8fa297', -.66 + c * .165, -.75 - r * .02, .3 + r * .15, { rx: .12 });
      [[-.5, .62, .34, C.lime], [-.15, .62, .24, C.peach], [-.38, .44, .4, '#7cc3cf'], [.1, .44, .36, C.lime], [-.38, .26, .3, C.peach], [0, .26, .3, PAPER], [-.5, .08, .22, C.lime]].forEach(([x, y, w, c]) => k.add(new T.BoxGeometry(w, .075, .02), c, x + w * .1, y, .42, { glow: 1 })); k.ball(.04, C.coral, .7, -.32, .36, { glow: 1 });
    },
    python(k) {
      const pts = (n, o) => Array.from({ length: n }, (_, i) => { const a = i / (n - 1) * 4.6 * PI + o, r = .8 - i / (n - 1) * .26; return [Math.cos(a) * r, -.8 + i / (n - 1) * 1.05, Math.sin(a) * r]; });
      const all = pts(46, 0); k.add(tube(all.slice(0, 25), .185, 80, 8), GOLD); k.add(tube(all.slice(24), .185, 70, 8), BLUE); k.ball(.18, GOLD, ...all[0], { d: 1 });
      const e = all[45]; k.add(tube([e, [e[0] * .9 - .1, .5, e[2] + .22], [0, .72, .5]], .18, 16, 8), BLUE); k.ball(.3, '#5b93ea', .0, .78, .62, { d: 2, sz: 1.25, sy: .85 }); for (const s of [-1, 1]) { k.ball(.09, '#fff', s * .16, .93, .74, { d: 2 }); k.ball(.05, INK, s * .17, .94, .81, { d: 1 }); } k.box(.05, .02, .3, RED, 0, .66, 1.05);
    },
    'design-and-technology'(k) {
      const teeth = shape((s) => { const n = 9; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, w = PI / n; [[.68, -.62], [.92, -.34], [.92, .34], [.68, .62]].forEach(([r, d], j) => { const x = Math.cos(a + d * w) * r, y = Math.sin(a + d * w) * r; i || j ? s.lineTo(x, y) : s.moveTo(x, y); }); } const h = new T.Path(); h.absarc(0, 0, .26, 0, PI * 2); s.holes.push(h); });
      k.add(slab(teeth, .28), '#6d8fb8', -.12, .08, -.12); k.add(slab(teeth, .2, .04), GOLD, .72, -.66, .02, { s: .5, rz: .3 });
      k.add(new T.BoxGeometry(.13, 1.75, .13), C.wood, .12, -.02, .3, { rz: -.62 }); k.add(new T.BoxGeometry(.72, .3, .3), '#4c5b55', .62, .68, .3, { rz: -.62 }); k.add(new T.BoxGeometry(.1, .36, .36), '#b9c0ba', .93, .46, .3, { rz: -.62 });
    },
    'design-and-technology-graphics-product'(k) {
      const sq = shape((s) => { s.moveTo(-.95, -.8); s.lineTo(.95, -.8); s.lineTo(-.95, 1); const h = new T.Path(); h.moveTo(-.62, -.5); h.lineTo(-.62, .25); h.lineTo(.2, -.5); s.holes.push(h); }); k.add(slab(sq, .1, .03), '#58b7a5', 0, 0, 0);
      for (let i = 0; i < 11; i++) k.add(new T.BoxGeometry(.02, i % 5 ? .08 : .15, .02), PAPER, -.8 + i * .14, -.72 + (i % 5 ? 0 : .03), .1); k.add(new T.BoxGeometry(1.9, .3, .05), PINK, .28, -.98, .16, { rz: .07 }); pencil(k, .4, .32, .3, .62, C.coral, 1.1);
    },
    geography(k) {
      const g = '#6fae5c'; k.ball(.82, '#3f9bc4', 0, .12, 0, { d: 4 });
      const land = (la, lo, r, s = 1) => { const a = la * PI / 180, b = lo * PI / 180, y = Math.sin(a), h = Math.cos(a); k.ball(r, g, h * Math.sin(b) * .74, .12 + y * .74, h * Math.cos(b) * .74, { d: 1, sx: s, vary: .06 }); };
      [[45, -50, .3], [30, -35, .26], [5, -20, .24], [-18, -22, .26], [-35, -28, .16], [48, 25, .28], [30, 40, .3], [8, 42, .3], [-14, 45, .24], [55, 62, .3], [40, 85, .32], [-25, 100, .24], [70, 0, .26], [20, 150, .28], [-30, 180, .26], [40, 200, .3], [-75, 0, .34]].forEach((l) => land(...l));
      k.add(new T.TorusGeometry(1.0, .05, 6, 34, PI * 1.12), GOLD, 0, .12, 0, { rz: -PI * .62 }); k.cyl(.05, .05, .2, GOLD, 0, -1.02, 0); k.cyl(.36, .46, .12, C.wood, 0, -1.12, 0, { n: 16 });
    },
    history(k) {
      const S = '#d8c9a4', D = '#bda97e'; k.cyl(.56, .66, 1.25, S, 0, -1, 0, { n: 14 }); k.cyl(.72, .6, .16, D, 0, .22, 0, { n: 14 }); k.cyl(.72, .72, .16, S, 0, .36, 0, { n: 14 }); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + .2; k.box(.24, .26, .2, S, Math.cos(a) * .62, .5, Math.sin(a) * .62, { ry: -a + PI / 2 }); }
      for (const [a, y] of [[.3, -.1], [-.5, -.3], [1.2, -.4], [-1.3, 0]]) k.box(.2, .1, .06, D, Math.sin(a) * .6, y, Math.cos(a) * .6, { ry: a }); k.box(.3, .46, .1, '#5a4030', 0, -1, .6); k.add(new T.CylinderGeometry(.15, .15, .1, 12), '#5a4030', 0, -.54, .6, { rx: PI / 2 }); k.box(.1, .26, .06, INK, 0, -.14, .6);
      k.cyl(.025, .025, .85, C.wood, 0, .5, 0, { n: 5 }); k.add(slab(shape((s) => { s.moveTo(0, 0); s.lineTo(.62, -.17); s.lineTo(0, -.36); }), .03, .01), RED, .03, 1.32, 0);
    },
    sociology(k) {
      const one = (x, z, s, c, skin) => { k.lathe([[0, 0], [.4, 0], [.42, .1], [.26, .62], [.12, .78], [0, .8]], c, x, -.95, z, { n: 14, s }); k.ball(.27, skin, x, -.95 + 1 * s, z, { d: 2, s }); }; one(-.62, -.1, 1.2, TEAL, '#e9b98f'); one(.62, -.12, 1.3, '#d66a86', '#a9714b'); one(0, .42, 1.05, GOLD, '#f3cfa6');
      k.add(slab(shape((s) => { s.moveTo(0, -.2); s.bezierCurveTo(-.5, .12, -.2, .4, 0, .16); s.bezierCurveTo(.2, .4, .5, .12, 0, -.2); }), .1, .03), RED, 0, .92, .1);
    },
    psychology(k) {
      const c = ['#ee9fb2', '#e88aa3', '#f5b5c2']; for (const s of [-1, 1]) [[.3, .42, .42, .34], [.42, .1, .5, .36], [.32, .5, -.02, .38], [.5, .12, .02, .36], [.34, .4, -.42, .34], [.44, .02, -.45, .33], [.28, -.14, .3, .3]].forEach(([x, y, z, r], i) => k.ball(r, c[(i + (s > 0)) % 3], s * x, y + .08, z, { d: 1, vary: .03 }));
      k.ball(.26, '#d97a95', 0, -.3, -.42, { d: 1, sx: 1.7 }); k.add(tube([[0, -.1, 0], [0, -.55, -.08], [0, -.95, -.02]], .13, 10, 8), '#f0b9a0'); k.add(tube([[0, .5, .72], [0, .82, .3], [0, .86, -.2], [0, .5, -.7]], .03, 14, 5), '#c4607f');
    },
    music(k) {
      const V = '#7c5cc9'; for (const [x, y] of [[-.55, -.72], [.55, -.52]]) { k.ball(.34, V, x, y, 0, { d: 2, sx: 1.15, sy: .78, sz: .8, rz: .35 }); k.box(.12, 1.42, .12, V, x + .3, y + .05, 0); } k.add(slab(shape((s) => { s.moveTo(-.31, .6); s.lineTo(.91, .8); s.lineTo(.91, 1.12); s.lineTo(-.31, .92); }), .1, .02), V, 0, -.08, 0);
      k.add(new T.TorusGeometry(.13, .035, 5, 14), GOLD, .98, -.82, .2); k.ball(.09, C.coral, -.95, .3, .2, { d: 1 }); k.ball(.06, GOLD, -.72, .62, -.1, { d: 1 });
    },
    drama(k) {
      const face = (sad) => shape((s) => { s.moveTo(-.62, .55); s.quadraticCurveTo(0, .82, .62, .55); s.quadraticCurveTo(.72, -.5, 0, -.86); s.quadraticCurveTo(-.72, -.5, -.62, .55); for (const d of [-1, 1]) { const e = new T.Path(); e.absellipse(d * .27, .17, .14, .075, 0, PI * 2, false, d * (sad ? .35 : -.2)); s.holes.push(e); } const m = new T.Path(); if (sad) { m.moveTo(-.32, -.5); m.quadraticCurveTo(0, -.08, .32, -.5); m.quadraticCurveTo(0, -.28, -.32, -.5); } else { m.moveTo(-.36, -.16); m.quadraticCurveTo(0, -.3, .36, -.16); m.quadraticCurveTo(0, -.78, -.36, -.16); } s.holes.push(m); });
      k.add(slab(face(true), .12, .04), '#7f9fd6', .42, .16, -.26, { rz: -.28, ry: .1 }); k.add(slab(face(false), .12, .04), GOLD, -.32, -.08, .16, { rz: .18, s: 1.05 }); for (const [d, c, z] of [[-1, RED, .1], [1, RED, .1]]) k.add(tube([[-.32 + d * .7 - .1, .42, z], [-.32 + d * 1 - .1, .2, z], [-.32 + d * .85 - .1, -.25, z], [-.32 + d * 1.05 - .1, -.6, z]], .035, 14, 5), c);
    },
    'art-and-design'(k) {
      k.add(slab(shape((s) => { s.moveTo(-.1, -.72); s.bezierCurveTo(-1.1, -.75, -1.25, .5, -.35, .74); s.bezierCurveTo(.5, .95, 1.2, .55, 1.1, .02); s.bezierCurveTo(1, -.36, .55, -.1, .38, -.28); s.bezierCurveTo(.18, -.5, .32, -.7, -.1, -.72); const h = new T.Path(); h.absarc(-.18, -.42, .13, 0, PI * 2); s.holes.push(h); }), .1, .035), '#d9a56b', 0, 0, 0);
      [[-.66, -.12, RED], [-.6, .28, GOLD], [-.22, .5, '#6fae5c'], [.24, .52, BLUE], [.66, .3, '#8f7fd0']].forEach(([x, y, c], i) => k.ball(.15 + (i % 2) * .02, c, x, y, .1, { d: 2, sz: .55 }));
      const rz = -.72; k.add(new T.CylinderGeometry(.05, .035, 1.35, 8), RED, .62, .1, .36, { rz }); k.add(new T.CylinderGeometry(.065, .055, .22, 8), '#c9cec6', .11, -.35, .36, { rz }); k.add(new T.ConeGeometry(.085, .32, 8), TEAL, -.08, -.52, .36, { rz: rz + PI });
    },
    photography(k) {
      k.add(slab(round(1.8, 1.12, .16), .5, .05), '#3a4a45', 0, -.08, -.1); k.box(1.86, .4, .6, '#c98f5c', 0, -.4, -.1); k.box(.66, .24, .45, '#2a3833', 0, .46, -.1); k.cyl(.13, .13, .12, C.coral, .62, .5, -.1, { n: 12 }); k.box(.3, .16, .1, '#fff3c4', -.6, .22, .2);
      k.add(new T.CylinderGeometry(.5, .5, .3, 24), '#dfe4de', 0, -.06, .35, { rx: PI / 2 }); k.add(new T.CylinderGeometry(.42, .46, .3, 24), '#1d2925', 0, -.06, .52, { rx: PI / 2 }); k.add(new T.CylinderGeometry(.32, .32, .03, 24), '#3c7fae', 0, -.06, .68, { rx: PI / 2 }); k.add(new T.CylinderGeometry(.18, .18, .03, 18), '#1d3f66', 0, -.06, .7, { rx: PI / 2 }); k.ball(.06, '#fff', .13, .07, .72, { d: 1, glow: 1 });
    },
    economics(k) {
      [[-.72, .5, '#7cc3a0'], [-.24, .82, TEAL], [.24, 1.12, '#2f8c80'], [.72, 1.5, '#20695f']].forEach(([x, h, c]) => k.box(.38, h, .38, c, x, -.95, 0)); k.box(2, .08, .62, PAPER, 0, -1.03, 0);
      k.add(tube([[-.95, -.12, .1], [-.4, .12, .1], [.1, .38, .1], [.62, .88, .1]], .055, 20, 6), GOLD); k.add(new T.ConeGeometry(.17, .34, 4), GOLD, .74, 1.0, .1, { rz: -.76 }); k.add(new T.CylinderGeometry(.3, .3, .09, 20), GOLD, -.66, .62, .1, { rx: PI / 2 }); k.add(new T.CylinderGeometry(.21, .21, .11, 20), '#e0a93a', -.66, .62, .1, { rx: PI / 2 });
    },
    business(k) {
      k.add(slab(round(1.85, 1.2, .16), .5, .06), '#b0713f', 0, -.18, 0); k.box(1.99, .12, .64, '#8a5228', 0, -.12, 0); k.add(new T.TorusGeometry(.32, .06, 6, 16, PI), '#6b3f20', 0, .46, 0); k.box(.26, .24, .1, GOLD, 0, -.2, .32); k.box(.08, .1, .03, INK, 0, -.14, .38); for (const s of [-1, 1]) { k.box(.13, 1.34, .63, '#8a5228', s * .62, -.85, 0); k.box(.15, .1, .02, GOLD, s * .62, .12, .33); } k.box(.36, .5, .05, PAPER, .3, .4, -.12, { rz: -.12 }); k.box(.36, .5, .05, C.lime, -.2, .38, -.16, { rz: .1 });
    },
    sat(k) {
      k.add(slab(round(1.5, 1.95, .12), .12, .03), '#2f55b0', 0, -.04, -.04); k.add(slab(round(1.26, 1.62, .05), .03, .01), PAPER, 0, -.12, .08); k.box(.6, .2, .14, GOLD, 0, .8, .06);
      const on = [1, 3, 0, 2, 1]; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) k.add(on[r] === c ? new T.CylinderGeometry(.095, .095, .04, 14) : new T.TorusGeometry(.08, .016, 4, 14), on[r] === c ? '#2f55b0' : '#8fa0c4', -.4 + c * .26, .46 - r * .28, .12, on[r] === c ? { rx: PI / 2 } : {}); pencil(k, .72, -.3, .34, -.42, GOLD, 1.05);
    },
    'sel-and-wellbeing'(k) {
      k.add(slab(shape((s) => { s.moveTo(0, -.86); s.bezierCurveTo(-1.7, .2, -.85, 1.25, 0, .5); s.bezierCurveTo(.85, 1.25, 1.7, .2, 0, -.86); }), .34, .14), '#ea7f93', 0, 0, 0); for (const s of [-1, 1]) { k.ball(.075, INK, s * .28, .18, .3, { d: 2 }); k.ball(.1, '#f7b0ba', s * .52, -.02, .28, { d: 1, sz: .4 }); } k.add(tube([[-.17, -.02, .32], [0, -.14, .33], [.17, -.02, .32]], .035, 12, 6), INK);
      k.add(tube([[0, .5, 0], [.04, .78, 0], [.16, .98, 0]], .04, 8, 5), '#4f8160'); k.add(slab(shape((q) => { q.moveTo(0, 0); q.quadraticCurveTo(.3, .1, .44, .4); q.quadraticCurveTo(.05, .36, 0, 0); }), .04, .02), C.leaf2, .12, .92, 0, { rz: -.5 });
    },
  };
  // the pictures' order in assets/home/things.webp: add at the end only
  const ORDER = Object.keys(make);
  window.FreshThings = { ORDER, make(id) { if (!make[id]) return null; const k = I.kit(); make[id](k); const g = k.done(), box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), d = box.getSize(new T.Vector3()); const s = 2 / Math.max(d.x, d.y); const out = new T.Group(); g.position.copy(c.multiplyScalar(-s)); g.scale.setScalar(s); g.traverse((m) => { m.castShadow = m.receiveShadow = false; }); out.add(g); return out; } };
})();
