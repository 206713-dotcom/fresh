// Fresh homepage film: the Fresh cube at the top of the page is built from about 2,700 small blocks.
// Scrolling takes it apart and builds other things out of the same blocks: a strand of DNA, waves, the Earth, Saturn,
// and at the end every subject's symbol, each of which opens its site. The mouse or a finger pushes the blocks about,
// a drag spins what is there, and a click or tap knocks it apart for a moment. The mascot rides along on a few of them.
//
// Why it does not lag:
//   - where every block goes, in every scene, is worked out once and kept on the graphics card (one small texture);
//     a frame sends a few dozen numbers and makes about a dozen draw calls, however many blocks there are
//   - the page is never made to wait: scrolling is the browser's own, and this only reads where it has got to
//   - frames are drawn only while the film is on the screen, and the picture gets lighter by itself when they come
//     slowly (tier() below), down to small and with no shadows; the level is remembered for the visit
//
// It needs WebGL 2 and motion. index.html adds .is-film to <html> before the first paint when both are there; without
// it (reduced motion, low graphics mode, an old browser) the page shows the still cube as before (home-opening.js).
// The words on the page are HTML; the pictures typed in by hand are in home-film-art.js; the look of the page parts is
// home-film.css. To add a subject nothing is needed here: the last scene reads the subject cards.
(() => {
  const root = document.documentElement;
  try { film(); } catch (error) { root.classList.remove('is-film'); console.warn('Fresh film:', error); }

  function film() {
  const track = document.querySelector('[data-film]');
  const stage = track && track.querySelector('.film-stage');
  const art = window.FreshFilmArt;
  const off = () => { root.classList.remove('is-film'); };
  if (!root.classList.contains('is-film')) return;
  if (!track || !stage || !art) return off();

  const canvas = document.createElement('canvas');
  canvas.className = 'film-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 1) return off();
  stage.prepend(canvas);

  const touch = matchMedia('(pointer: coarse)').matches;
  const small = matchMedia('(max-width: 760px)').matches;   // phones: fewer blocks (and no mascot, the owner's choice)
  const SIDE = small ? 12 : 14;                             // blocks along one edge of the cube
  const M = SIDE ** 3;
  const TAU = Math.PI * 2;
  const D = 14;               // the camera's distance; the screen is 10 units high at the middle of the scene
  const SCATTER = 0, CUBE = 1, HELIX = 2, WAVE = 3, EARTH = 4, SATURN = 5, SYMBOLS = 6;
  const SEAT = 6;             // the mascot's seat is SEAT by SEAT blocks

  // ---------- small maths ----------
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((n) => n / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const qAxis = (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; };
  const qMul = (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const qTurn = (q, v) => {
    const t = cross(q, v).map((n) => 2 * n), u = cross(q, t);
    return [v[0] + q[3] * t[0] + u[0], v[1] + q[3] * t[1] + u[1], v[2] + q[3] * t[2] + u[2]];
  };
  // the turn that takes x, y, z to these three directions
  const qBasis = (X, Y, Z) => {
    const [a, b, c] = [X[0], Y[1], Z[2]], t = a + b + c;
    if (t > 0) { const s = Math.sqrt(t + 1) * 2; return [(Y[2] - Z[1]) / s, (Z[0] - X[2]) / s, (X[1] - Y[0]) / s, s / 4]; }
    if (a > b && a > c) { const s = Math.sqrt(1 + a - b - c) * 2; return [s / 4, (Y[0] + X[1]) / s, (Z[0] + X[2]) / s, (Y[2] - Z[1]) / s]; }
    if (b > c) { const s = Math.sqrt(1 + b - a - c) * 2; return [(Y[0] + X[1]) / s, s / 4, (Z[1] + Y[2]) / s, (Z[0] - X[2]) / s]; }
    const s = Math.sqrt(1 + c - a - b) * 2; return [(Z[0] + X[2]) / s, (Z[1] + Y[2]) / s, s / 4, (X[1] - Y[0]) / s];
  };
  const mul4 = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  };
  const lookAt = (eye, at, up) => {
    const z = norm([eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]]), x = norm(cross(up, z)), y = cross(z, x);
    const d = (v) => -(v[0] * eye[0] + v[1] * eye[1] + v[2] * eye[2]);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]);
  };
  // the same "random" numbers every visit, so the film always looks as it was drawn
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  // colours are mixed in linear light and turned back at the end of the fragment shader
  const lin = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
  const C = {
    night: '#0b1a14', deep: '#12291f', forest: '#1f4f3c', brand: '#2f6a50', moss: '#5f8f72', mint: '#a8d5b5',
    lime: '#e4eeb2', cream: '#f6efd8', peach: '#f6bb83', clay: '#ee8a4e', white: '#fffdf4', sea: '#2f7f74', sea2: '#3b9184',
    pink: '#f2b3c4', lilac: '#c9c2f2', sky: '#aed4ec',
  };
  for (const k of Object.keys(C)) C[k] = lin(C[k]);

  // ---------- the scenes ----------
  // One entry for each thing the blocks build. `run` is how far the page scrolls (in screens) while the blocks travel
  // to it, `rest` how long it then stays. bg is the colour of its world; the light is a key light and a soft sky.
  const SCENES = [
    { shape: CUBE, run: 0, rest: .06, bg: C.deep, ink: C.cream, key: 1.1, sky: .85, wall: 0 },
    { shape: HELIX, run: .82, rest: .32, bg: C.lime, ink: C.deep, word: 'Biology', key: .95, sky: .62, wall: .3 },
    { shape: WAVE, run: .58, rest: .32, bg: C.peach, ink: C.deep, word: 'Maths', key: 1, sky: .55, wall: .3 },
    { shape: EARTH, run: .58, rest: .32, bg: C.cream, ink: C.deep, word: 'Geography', key: 1, sky: .55, wall: .26 },
    { shape: SATURN, run: .5, rest: .32, bg: C.night, ink: C.cream, word: 'Space', key: 1.45, sky: .2, wall: 0 },
    { shape: SYMBOLS, run: .64, rest: .34, bg: C.deep, ink: C.cream, key: 1.1, sky: .6, wall: 0 },
  ];
  // How the blocks travel to each shape: thrown outwards, swirled round, towards the viewer, tumbling, and how much
  // later the last block leaves than the first
  const ROADS = {
    [CUBE]: [.4, 1.5, 3, 1, .55],
    [HELIX]: [4.6, 1.9, 5.5, 1.6, .45],
    [WAVE]: [1.4, .5, 2, .6, .7],
    [EARTH]: [1.1, .5, 1.2, .4, .6],
    [SATURN]: [.9, .9, .8, .5, .6],
    [SYMBOLS]: [2.6, 1.5, 4, 1.3, .5],
  };
  let LONG = 0;   // the length of the film, in screens
  for (const s of SCENES) { s.from = LONG; s.at = LONG += s.run; s.to = LONG += s.rest; }
  root.style.setProperty('--film', LONG.toFixed(3));

  // ---------- the subjects, read from their cards ----------
  const TINT = { science: C.lime, technology: C.lilac, languages: C.sky, humanities: C.peach, business: C.pink, 'test-prep': C.mint };
  const readSubjects = () => [...document.querySelectorAll('.fresh-home .grid .card')].map((card) => ({
    name: card.querySelector('h3').textContent.trim(),
    symbol: card.querySelector('.symbol').textContent.trim(),
    link: card.querySelector('a'),
    tint: TINT[card.dataset.group] || C.lime,
  }));
  let subjects = readSubjects();
  // a symbol as 11 rows of 11: typed in by hand, or read off the letter itself
  function glyph(symbol) {
    const known = art.GLYPHS[symbol];
    if (known) return known.split('/');
    const n = 11, k = 8, pad = document.createElement('canvas');
    pad.width = pad.height = n * k;
    const g = pad.getContext('2d', { willReadFrequently: true });
    g.font = `700 ${symbol.length > 1 ? n * k * .6 : n * k}px Georgia, serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(symbol, n * k / 2, n * k * .54, n * k);
    const px = g.getImageData(0, 0, n * k, n * k).data;
    return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) => {
      let sum = 0;
      for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) sum += px[((y * k + j) * n * k + x * k + i) * 4 + 3];
      return sum / (k * k * 255) > .42 ? '#' : '.';
    }).join(''));
  }

  // ---------- the shapes ----------
  // Every block in every shape: p place, q turn, s size, h height (times s), c colour, g group (0 the thing itself,
  // 1 a part that turns on its own, 2 adrift round it, 3 the mascot's seat), id its symbol, w when it arrives (0 to 1).
  // k puts a shape's blocks in order, so that blocks which are neighbours in one shape stay neighbours in the next.
  const UP = [0, 0, 0, 1];
  const drift = (colours, size = [.05, .17], depth = [-6, 1.5]) => ({
    p: [rnd() * 2 - 1, rnd() * 2 - 1, mix(depth[0], depth[1], rnd())], q: norm([rnd() - .5, rnd() - .5, rnd() - .5, rnd()]),
    s: mix(size[0], size[1], rnd() ** 2), h: 1, c: colours[Math.floor(rnd() * colours.length)], g: 2, w: rnd(), k: 9e9 + rnd(),
  });

  function helix() {
    const out = [], [steps, wide, thick, rungs, across] = small ? [112, 3, 2, 24, 9] : [132, 4, 2, 28, 11];
    const tall = 14.5, turns = 2.7, r = 1.75, apart = 2.5, om = TAU * turns, long = Math.hypot(tall, r * om);
    const side = long / steps;
    const at = (u, a, rr) => [rr * Math.cos(a), (u - .5) * tall, rr * Math.sin(a)];
    for (const strand of [0, 1]) for (let i = 0; i < steps; i++) {
      const u = (i + .5) / steps, a = om * u + strand * apart;
      const T = norm([-r * om * Math.sin(a), tall, r * om * Math.cos(a)]), R = [Math.cos(a), 0, Math.sin(a)], B = cross(T, R);
      const q = qBasis(T, R, B);
      for (let j = 0; j < wide; j++) for (let l = 0; l < thick; l++) {
        const o = (j - (wide - 1) / 2) * side, p = at(u, a, r - l * side);
        const edge = j === 0 || j === wide - 1;
        out.push({ p: p.map((n, x) => n + B[x] * o), q, s: side * .97, h: 1, g: 0, w: u,
          c: strand ? (edge ? C.clay : C.peach) : (edge ? C.forest : C.brand), k: u });
      }
    }
    for (let i = 0; i < rungs; i++) {
      const u = (i + .5) / rungs, a = om * u, A = at(u, a, r - side * 1.6), Z = at(u, a + apart, r - side * 1.6);
      const X = norm([Z[0] - A[0], 0, Z[2] - A[2]]), q = qBasis(X, [0, 1, 0], cross(X, [0, 1, 0]));
      const pair = i % 2 ? [C.cream, C.moss] : [C.white, C.clay], len = Math.hypot(Z[0] - A[0], Z[2] - A[2]) / across;
      for (let j = 0; j < across; j++) {
        const v = (j + .5) / across;
        out.push({ p: [mix(A[0], Z[0], v), A[1], mix(A[2], Z[2], v)], q, s: len * .96, h: .9, g: 0, w: u, c: pair[j < across / 2 ? 0 : 1], k: u });
      }
    }
    return [out, () => drift([C.forest, C.clay, C.cream, C.moss])];
  }

  function wave() {
    const out = [], n = Math.floor(Math.sqrt(M - SEAT * SEAT));
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 2 / n, z = (j - (n - 1) / 2) * 2 / n;
      // the colour is worked out from the height as it moves (the vertex shader)
      out.push({ p: [x, 0, z], q: UP, s: 2 / n * .97, h: 1, c: C.brand, g: 0, w: Math.hypot(x + 1, z + 1) / 2.83, k: x + z });
    }
    return [out, () => drift([C.cream, C.brand, C.lime])];
  }

  // a ball of blocks in rows of latitude, each block standing on the surface
  function ball(rows, paint) {
    const out = [], side = Math.PI / rows;
    for (let i = 0; i < rows; i++) {
      const lat = ((i + .5) / rows - .5) * Math.PI, n = Math.max(3, Math.round(Math.cos(lat) * 2 * rows));
      for (let j = 0; j < n; j++) {
        const lon = (j + .5) / n * TAU - Math.PI;
        const N = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)], E = [Math.cos(lon), 0, -Math.sin(lon)];
        const { c, h = 1 } = paint(lat, lon), s = side * .98;
        out.push({ p: N.map((v) => v * (1 + (h - 1) * s / 2)), q: qBasis(E, N, cross(E, N)), s, h, c, g: 0, w: (i + .5) / rows, k: i + j / n });
      }
    }
    return out;
  }

  function earth() {
    const land = { '.': [C.sea, C.sea2, .8], o: [C.moss, C.brand, 1.9], d: [C.peach, C.clay, 1.8], '#': [C.white, C.cream, 2] };
    const out = ball(small ? 31 : 40, (lat, lon) => {
      const y = Math.floor((.5 - lat / Math.PI) * 36), x = Math.floor((lon / TAU + .5) * 72);
      const [a, b, h] = land[art.EARTH[clamp(y, 0, 35)][clamp(x, 0, 71)]];
      return { c: mix3(a, b, rnd() ** 2 * .8), h };
    });
    // clouds, in small flat sheets, and the Moon: both go round on their own
    const part = (list, w) => list.map((b) => ({ ...b, g: 1, w, k: 1e3 + rnd() }));
    const room = M - SEAT * SEAT - out.length, moonRows = small ? 9 : 12;
    const moon = ball(moonRows, () => ({ c: mix3(C.cream, C.moss, rnd() * .35) }))
      .map((b) => ({ ...b, p: [b.p[0] * .23 + 1.62, b.p[1] * .23 + .5, b.p[2] * .23], s: b.s * .23 }));
    const clouds = [], sheets = small ? 9 : 15, s = small ? .085 : .07;
    for (let i = 0; i < sheets; i++) {
      const lat = (rnd() - .5) * 2.1, lon = i / sheets * TAU + rnd() * .5, w = 3 + Math.floor(rnd() * 5), d = 2 + Math.floor(rnd() * 2);
      const N = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)], E = [Math.cos(lon), 0, -Math.sin(lon)], F = cross(E, N);
      for (let a = 0; a < w; a++) for (let b = 0; b < d; b++) {
        if ((a === 0 || a === w - 1) && rnd() < .4) continue;
        const q = qBasis(E, N, F);
        clouds.push({ p: norm(N.map((v, x) => v + E[x] * (a - w / 2) * s + F[x] * (b - d / 2) * s)).map((v) => v * 1.17), q, s: s * .96, h: .7, c: C.white });
      }
    }
    out.push(...part(moon, .9).slice(0, room), ...part(clouds, 1).slice(0, Math.max(0, room - moon.length)));
    return [out, () => drift([C.brand, C.peach, C.moss], [.04, .1])];
  }

  function saturn() {
    const bands = [C.clay, C.peach, C.cream, C.peach, C.clay, C.peach, C.cream, C.lime, C.peach, C.clay, C.peach, C.cream];
    const out = ball(small ? 26 : 33, (lat) => {
      const v = (lat / Math.PI + .5) * bands.length + Math.sin(lat * 9) * .3, i = clamp(Math.floor(v), 0, bands.length - 1);
      return { c: mix3(bands[i], bands[Math.min(i + 1, bands.length - 1)], rnd() * .4) };
    });
    const room = M - SEAT * SEAT - out.length - (small ? 90 : 170);
    const [r0, r1, gap] = [1.38, 2.32, 1.92], side = Math.sqrt(Math.PI * (r1 * r1 - r0 * r0) / room) * .985;
    const ring = [];
    for (let r = r0; r < r1; r += side) {
      if (Math.abs(r - gap) < side * .55) continue;
      const n = Math.round(TAU * r / side), c = r < 1.62 ? C.moss : r < gap ? C.lime : C.cream;
      for (let j = 0; j < n; j++) {
        const a = (j + rnd() * .5) / n * TAU;
        ring.push({ p: [Math.cos(a) * r, (rnd() - .5) * .03, Math.sin(a) * r], q: qAxis(0, 1, 0, -a), s: side * mix(.55, .95, rnd()), h: .5, c: mix3(c, C.peach, rnd() * .45), g: 1, w: rnd() * .6 + .4, k: 1e3 + a });
      }
    }
    out.push(...ring.slice(0, room + 60));
    return [out, () => drift([C.cream, C.lime, C.white], [.02, .06], [-9, -2])];
  }

  function symbols() {
    const out = [], u = .078, cells = subjects.map((s) => glyph(s.symbol));
    const count = cells.reduce((n, rows) => n + rows.join('').replace(/\./g, '').length, 0);
    const layers = Math.max(1, Math.min(2, Math.floor((M - SEAT * SEAT) / Math.max(1, count))));
    cells.forEach((rows, id) => rows.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '.') return;
      for (let l = 0; l < layers; l++) {
        out.push({ p: [(x - 5) * u, (5 - y) * u, (.5 * (layers - 1) - l) * u], q: UP, s: u * .97, h: 1, g: 0, id, w: rnd() * .5 + .5 * id / subjects.length,
          c: ch === 'o' ? C.cream : subjects[id].tint, k: id + rnd() * .5 });
      }
    })));
    return [out, () => ({ ...drift([C.moss, C.brand, C.lime]), s: 0 })];
  }

  // The cube: colourful inside. Its outer faces are painted with the logo in the fragment shader.
  const inside = [C.lime, C.peach, C.cream, C.mint, C.clay, C.moss, C.lime, C.peach];
  const cube = Array.from({ length: M }, (_, i) => {
    const at = [i % SIDE, Math.floor(i / SIDE) % SIDE, Math.floor(i / SIDE / SIDE)];
    return { p: at.map((n) => (n + .5) / SIDE - .5), q: UP, s: 1 / SIDE, h: 1, g: 0, w: at[1] / SIDE * .6 + rnd() * .4, c: inside[Math.floor(rnd() * inside.length)], k: rnd() };
  });
  // The mascot's seat is the middle of the cube's top layer: it takes that piece with it
  const lo = (SIDE - SEAT) / 2, seatOf = (i) => {
    const x = i % SIDE - lo, y = Math.floor(i / SIDE) % SIDE, z = Math.floor(i / SIDE / SIDE) - lo;
    return !small && y === SIDE - 1 && x >= 0 && x < SEAT && z >= 0 && z < SEAT ? [x, z] : null;
  };

  // Each block's place in each shape. A shape's blocks are handed out in the order of k, to blocks in the order they
  // had in the shape before.
  const shapes = [Array.from({ length: M }, () => ({ ...drift([C.lime, C.peach, C.cream, C.moss], [.06, .16], [-8, 6]), w: 0 })), cube];
  function deal(shape, [items, extra]) {
    const before = shapes[shape - 1], free = [], out = new Array(M);
    for (let i = 0; i < M; i++) {
      const seat = seatOf(i);
      if (seat) out[i] = { p: [(seat[0] - (SEAT - 1) / 2) / SIDE, 0, (seat[1] - (SEAT - 1) / 2) / SIDE], q: UP, s: 1 / SIDE, h: 1, g: 3, w: 0, c: (seat[0] + seat[1]) % 2 ? C.moss : C.brand, k: before[i].k };
      else free.push(i);
    }
    while (items.length < free.length) items.push(extra());
    items.length = free.length;
    items.sort((a, b) => a.k - b.k);
    free.sort((a, b) => before[a].k - before[b].k);
    free.forEach((i, n) => { out[i] = items[n]; });
    return out;
  }

  const PER = 512, ROWS = Math.ceil(M / PER);   // four texels a block, 512 blocks to a row of the texture
  const luck = Array.from({ length: M }, rnd);
  function pack(list) {
    const data = new Float32Array(PER * 4 * 4 * ROWS);
    list.forEach((b, i) => data.set([...b.p, b.s, ...b.q, ...b.c, b.h, b.g, b.w, luck[i], b.id || 0], i * 16));
    return data;
  }

  // ---------- shaders ----------
  // The vertex shader finds each block's place in the two shapes it is travelling between, and everything that moves
  // it on the way. The same code draws the picture and the shadows.
  const PLACE = `#version 300 es
  precision highp float; precision highp int; precision highp sampler2D;
  layout(location=0) in vec3 aCorner;
  layout(location=1) in vec3 aFace;
  uniform sampler2D uData;
  uniform int uA, uB;
  uniform vec3 uPosA, uPosB, uCam, uHalf;
  uniform vec4 uTurnA, uTurnB, uSpin, uRoad, uSeat, uGrid, uHot;
  uniform vec4 uPush[4];
  uniform vec4 uPop[3];
  uniform vec4 uRipple[6];
  uniform float uScaleA, uScaleB, uT, uLag, uTime, uSolid;
  uniform mat4 uView;
  const float PI = 3.14159265;

  vec4 texel(int shape, int k) { return texelFetch(uData, ivec2((gl_InstanceID % ${PER}) * 4 + k, shape * ${ROWS} + gl_InstanceID / ${PER}), 0); }
  vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
  vec3 turn(vec4 q, vec3 v) { vec3 t = 2.0 * cross(q.xyz, v); return v + q.w * t + cross(q.xyz, t); }
  vec4 axis(vec3 n, float a) { return vec4(n * sin(a * .5), cos(a * .5)); }

  float sea(vec2 p) {
    float h = .13 * sin(3.3 * p.x + uTime * 1.1) * cos(2.7 * p.y - uTime * .8) + .07 * sin(5.0 * length(p - vec2(.3, -.2)) - uTime * 1.9);
    for (int i = 0; i < 6; i++) {
      vec4 r = uRipple[i];
      if (r.w <= 0.0) continue;
      float d = length(p - r.xy) - r.z * .95;
      h += r.w * exp(-d * d * 26.0) * exp(-r.z * 1.3) * cos(d * 11.0);
    }
    return h;
  }
  vec3 seaColour(float h) {
    vec3 a = vec3(${C.deep}), b = vec3(${C.brand}), c = vec3(${C.lime}), d = vec3(${C.white});
    float v = clamp(h * 2.1 + .5, 0.0, 1.0);
    return v < .4 ? mix(a, b, v / .4) : v < .75 ? mix(b, c, (v - .4) / .35) : mix(c, d, (v - .75) / .25);
  }

  struct Block { vec3 p; vec4 q; vec3 s; vec3 c; float held; };
  // there: 1 when the block has arrived, less on the way
  Block put(int shape, vec3 pos, vec4 rot, float scale, vec2 spin, float there, vec4 a, vec4 q, vec4 c, vec4 d) {
    Block b;
    b.p = a.xyz; b.q = q; b.s = vec3(a.w, a.w * c.w, a.w); b.c = c.rgb; b.held = 1.0;
    if (d.x < 1.5) {
      if (shape == ${WAVE}) {
        // the sea is columns; on the way there and back they are small blocks
        float h = sea(a.xz);
        b.s.y = mix(a.w, h + .42, there); b.p.y = h - b.s.y * .5; b.c = seaColour(h);
      }
      if (shape == ${SYMBOLS}) {
        float n = uGrid.z, col = mod(d.w, uGrid.x), row = floor(d.w / uGrid.x), last = floor((n - 1.0) / uGrid.x);
        float hot = d.w == uHot.x ? uHot.y : d.w == uHot.z ? uHot.w : 0.0;
        vec4 look = axis(vec3(0, 1, 0), hot * 2.0 * PI + sin(uTime * .9 + d.w * 1.7) * .16 * (1.0 - hot));
        b.p = turn(look, b.p) * (1.0 + hot * .16);
        b.s *= 1.0 + hot * .16;
        b.q = look;
        b.p += vec3(col - (uGrid.x - 1.0) * .5 + (row == last ? uGrid.w : 0.0), last * .5 - row + sin(uTime * 1.1 + d.w * 2.3) * .035, hot * .5);
        b.p.z -= b.p.x * b.p.x * .035;
      }
      vec4 r = axis(vec3(0, 1, 0), d.x < .5 ? spin.x : spin.y);
      b.p = turn(rot, turn(r, b.p)) * scale + pos;
      b.q = qmul(rot, qmul(r, b.q));
      b.s *= scale;
    } else if (d.x < 2.5) {
      b.p.xy = b.p.xy * uHalf.xy + vec2(sin(uTime * .21 + d.z * 40.0), cos(uTime * .17 + d.z * 57.0)) * .35;
      b.q = qmul(axis(vec3(.6, .8, 0), uTime * (.2 + d.z * .4)), b.q);
      b.held = .3;
      // they keep clear of the corner where each scene's words are
      vec2 near = b.p.xy / uHalf.xy;
      b.s *= max(smoothstep(-.42, -.25, near.x), smoothstep(-.12, .05, near.y));
    } else {
      b.p = uSeat.xyz + b.p * uSeat.w; b.s *= uSeat.w; b.held = 0.0;
    }
    return b;
  }

  vec3 gWorld, gNormal, gColour, gPaint;   // gPaint: where on the cube's painted face, and how much of it shows
  float gSide;
  void place(float round_) {
    vec4 d = texel(uB, 3), a0 = texel(uA, 0);
    float t = clamp(uT * (1.0 + uLag) - d.y * uLag, 0.0, 1.0);
    Block a = put(uA, uPosA, uTurnA, uScaleA, uSpin.xy, 1.0 - smoothstep(.0, .22, t), a0, texel(uA, 1), texel(uA, 2), texel(uA, 3));
    vec3 p = a.p, s = a.s, colour = a.c;
    vec4 q = a.q;
    float e = 0.0, held = a.held, luck = d.z;
    if (uT > 0.0) {
      Block b = put(uB, uPosB, uTurnB, uScaleB, uSpin.zw, smoothstep(.78, 1.0, t), texel(uB, 0), texel(uB, 1), texel(uB, 2), d);
      e = t * t * t * (t * (6.0 * t - 15.0) + 10.0);
      float air = sin(PI * t);
      p = mix(a.p, b.p, e);
      vec3 middle = mix(uPosA, uPosB, e), away = p - middle;
      vec3 wild = fract(vec3(luck * 91.7, luck * 57.3, luck * 137.1)) - .5;
      float swirl = uRoad.y * air * (.6 + luck * .8), co = cos(swirl), si = sin(swirl);
      away.xz = mat2(co, si, -si, co) * away.xz;
      if (d.x < 2.5) p = middle + away + normalize(away + wild * 1.6) * uRoad.x * air * (.35 + luck) + vec3(0, 0, uRoad.z * air * luck);
      else p = mix(p, b.p, 1.0);
      q = normalize(mix(a.q, dot(a.q, b.q) < 0.0 ? -b.q : b.q, e));
      if (d.x < 2.5) q = qmul(axis(normalize(wild + .01), air * uRoad.w * (1.0 + luck * 2.0)), q);
      s = mix(a.s, b.s, e);
      colour = mix(a.c, b.c, smoothstep(.15, .8, t));
      held = mix(a.held, b.held, e);
    }
    // the pointer pushes blocks away from the line it looks along
    float shove = 0.0;
    vec3 to = vec3(0);
    for (int i = 0; i < 4; i++) {
      vec4 u = uPush[i];
      if (u.z <= .001) continue;
      vec2 at = uCam.xy + (u.xy - uCam.xy) * ((uCam.z - p.z) / uCam.z);
      vec2 v = p.xy - at;
      float f = exp(-dot(v, v) / (u.w * u.w)) * u.z;
      to += vec3(v / (length(v) + .12), .55 + luck * .5) * f * u.w * .8;
      shove += f;
    }
    // the sea makes waves instead, and the symbols stay readable
    float soft = (uA == ${WAVE} ? 1.0 : uA == ${SYMBOLS} ? .93 : 0.0) * (1.0 - e) + (uB == ${WAVE} ? 1.0 : uB == ${SYMBOLS} ? .93 : 0.0) * e;
    p += to * held * (1.0 - soft);
    shove *= held * (1.0 - soft);
    // a click or tap throws them out, and they come back
    for (int i = 0; i < 3; i++) {
      vec4 u = uPop[i];
      if (u.w <= 0.0) continue;
      vec3 v = p - vec3(u.xy, -.4);
      float far = length(v), late = u.z - far * .07;
      if (late <= 0.0) continue;
      float f = u.w * (1.0 - exp(-late * 11.0)) * exp(-late * 2.6) * exp(-far * .16) * held * (1.0 - soft * .8);
      p += normalize(v + (vec3(luck, fract(luck * 7.3), fract(luck * 13.7)) - .5) * .9) * f * (.5 + luck);
      q = qmul(axis(normalize(vec3(luck - .5, .4, fract(luck * 5.1) - .5)), f * 1.4), q);
      shove += f;
    }
    // never a wall of block in the viewer's face
    s *= smoothstep(1.2, 5.0, uCam.z - p.z);
    // the resting cube is one solid piece: no gaps, no edges, and nothing showing through from inside
    float loose = uA == ${CUBE} ? clamp((1.0 - uSolid) + shove * 5.0 + e * 9.0, 0.0, 1.0) : 1.0;
    if (loose < 1.0) s *= max(abs(a0.x), max(abs(a0.y), abs(a0.z))) > .5 - .75 / ${SIDE}.0 ? 1.0 + .03 * (1.0 - loose) : smoothstep(0.0, .25, loose);
    // a block's corners are cut back by r, which gives it bright soft edges
    float r = round_ * loose * min(s.x, min(s.y, s.z));
    vec3 at = .5 * aFace * s + (aCorner * .5 - aFace * .5) * (s - 2.0 * r);
    gWorld = p + turn(q, at);
    gNormal = turn(q, aFace);
    gColour = colour;
    gSide = s.x;
    gPaint = vec3(0);
    float paint = (uA == ${CUBE} ? 1.0 - smoothstep(.1, .55, e) : 0.0) + (uB == ${CUBE} ? smoothstep(.75, 1.0, e) : 0.0);
    if (paint > 0.0) {
      const float rim = .5 - .75 / ${SIDE}.0;
      vec3 home = uA == ${CUBE} ? a0.xyz : texel(uB, 0).xyz, out_ = aFace;
      if (dot(home, aFace) < rim) {
        // a side that faces another block: while the cube is one piece it copies the painted side beside it, so the
        // joins cannot be seen
        out_ = abs(home.z) > rim ? vec3(0, 0, sign(home.z)) : abs(home.x) > rim ? vec3(sign(home.x), 0, 0) : abs(home.y) > rim ? vec3(0, sign(home.y), 0) : vec3(0);
        paint *= 1.0 - loose;
        gNormal = normalize(mix(gNormal, turn(q, out_ + aFace * .001), 1.0 - loose));
      }
      if (dot(out_, out_) > .5) {
        vec3 on = home + aCorner * .5 / ${SIDE}.0;
        vec2 uv = out_.x > .5 ? vec2(-on.z, on.y) : out_.x < -.5 ? vec2(on.z, on.y) : out_.y > .5 ? vec2(on.x, -on.z) : out_.y < -.5 ? vec2(on.x, on.z) : out_.z > 0.0 ? on.xy : vec2(-on.x, on.y);
        gPaint = vec3(uv + .5, paint);
      }
    }
  }`;

  const LIGHT = `
  uniform highp sampler2DShadow uShade;
  uniform float uShadeOn, uShadeSize;
  float lit(vec4 at, float wide, float bias) {
    if (uShadeOn < .5) return 1.0;
    vec3 v = at.xyz * .5 + .5;
    if (any(lessThan(v, vec3(0.0))) || any(greaterThan(v, vec3(1.0)))) return 1.0;
    float s = 0.0, r = wide / uShadeSize;
    v.z -= bias;
    s += texture(uShade, v + vec3(-.94, -.40, 0) * r) + texture(uShade, v + vec3(.95, -.77, 0) * r);
    s += texture(uShade, v + vec3(-.09, .93, 0) * r) + texture(uShade, v + vec3(.34, .29, 0) * r);
    return s * .25;
  }`;

  const BLOCK_V = `${PLACE}
  uniform mat4 uSun;
  out vec3 vWorld, vNormal, vPaint;
  flat out vec3 vColour;
  out vec4 vSun;
  void main() {
    place(.13);
    vWorld = gWorld; vNormal = gNormal; vPaint = gPaint; vColour = gColour;
    vSun = uSun * vec4(gWorld + gNormal * .035, 1);
    gl_Position = uView * vec4(gWorld, 1);
  }`;
  const BLOCK_F = `#version 300 es
  precision highp float;
  in vec3 vWorld, vNormal, vPaint;
  flat in vec3 vColour;
  in vec4 vSun;
  uniform vec3 uCam, uLightDir, uFog, uSky;
  uniform float uKey;
  uniform sampler2D uLogo;
  out vec4 outColour;
  ${LIGHT}
  void main() {
    vec3 n = normalize(vNormal), v = normalize(uCam - vWorld), base = vColour;
    float ink = 0.0;
    if (vPaint.z > 0.0) {
      vec4 logo = texture(uLogo, vPaint.xy);
      vec3 skin = mix(vec3(${lin('#2f5b48')}), vec3(${lin('#234638')}), vPaint.x * .4 + (1.0 - vPaint.y) * .6);
      skin = mix(skin, logo.rgb * logo.rgb, logo.a);
      base = mix(base, skin, vPaint.z);
      ink = logo.a * vPaint.z;   // the logo keeps its own colours on every face, as on the still cube
    }
    float face = dot(n, uLightDir), sun = max(0.0, face * .86 + .14);
    if (face > 0.0) sun *= mix(.12, 1.0, lit(vSun, 1.7, .0012));
    vec3 sky = mix(uFog * .55, uSky, n.y * .5 + .5);
    vec3 h = normalize(uLightDir + v);
    float shine = pow(max(dot(n, h), 0.0), 46.0) * .22 * sun, rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
    vec3 colour = base * mix(sun * uKey + sky, vec3(.96), ink * .8) + shine * (1.0 - ink) + rim * uSky * .16;
    colour = mix(colour, uFog, smoothstep(15.0, 27.0, uCam.z - vWorld.z) * .85);
    outColour = vec4(pow(colour, vec3(1.0 / 2.2)), 1);
  }`;
  const SHADE_V = `${PLACE}
  uniform mat4 uSun;
  void main() { place(0.0); gl_Position = uSun * vec4(gWorld, 1); }`;
  const SHADE_F = `#version 300 es
  precision mediump float;
  void main() {}`;

  // The world behind: one flat colour that the next one covers in growing squares, and the shadow on the wall
  const BACK_V = `#version 300 es
  out vec2 vAt;
  void main() { vAt = vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1); gl_Position = vec4(vAt, 1, 1); }`;
  const BACK_F = `#version 300 es
  precision highp float;
  in vec2 vAt;
  uniform vec3 uFrom, uTo, uCam, uHalf, uFloor;
  uniform vec4 uWipe;      // how far, and from where on the screen; the squares' side
  uniform float uWall;
  uniform mat4 uSun;
  out vec4 outColour;
  ${LIGHT}
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  void main() {
    vec2 at = vAt * uHalf.xy;
    vec3 colour = uFrom;
    if (uWipe.x > 0.0) {
      vec2 cell = floor(at / uWipe.w), in_ = abs(fract(at / uWipe.w) - .5);
      float when = length((cell + .5) * uWipe.w - uWipe.yz) / length(uHalf.xy * 2.0) * .8 + hash(cell) * .12;
      float open = clamp((uWipe.x * 1.12 - when) / .1, 0.0, 1.0);
      if (open > .72 || max(in_.x, in_.y) < open * .5) colour = uTo;   // it grows, then snaps shut
    }
    if (uWall > 0.0) {
      vec3 p = uCam + (vec3(at, 0) - uCam) * ((uCam.z + 4.2) / uCam.z);
      colour *= 1.0 - uWall * (1.0 - lit(uSun * vec4(p, 1), 9.0, .001));
    }
    if (uFloor.z > 0.0) {   // the soft shadow under the resting cube
      vec2 d = (at - uFloor.xy) / vec2(uFloor.z, uFloor.z * .14);
      colour *= 1.0 - .62 * exp(-dot(d, d) * 1.6);
    }
    outColour = vec4(pow(colour, vec3(1.0 / 2.2)), 1);
  }`;

  // The big words: one flat letter at a time, standing in the scene, so blocks pass in front of them and behind
  const WORD_V = `#version 300 es
  uniform vec4 uBox, uCell, uLean;  // its box in the word, its cell in the texture; lean x, lean y, rise, fade
  uniform vec3 uWord;
  uniform mat4 uView, uSun;
  out vec2 vUv;
  out vec4 vSun;
  void main() {
    vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    vec3 p = vec3((k - .5) * uBox.zw, 0);
    float a = uLean.x, b = uLean.y;
    p = vec3(p.x, p.y * cos(a), p.y * sin(a));
    p = vec3(p.x * cos(b), p.y, p.z + p.x * sin(b));
    p += vec3(uBox.xy, 0) + uWord + vec3(0, uLean.z, 0);
    vUv = uCell.xy + vec2(k.x, 1.0 - k.y) * uCell.zw;
    vSun = uSun * vec4(p, 1);
    gl_Position = uView * vec4(p, 1);
  }`;
  const WORD_F = `#version 300 es
  precision highp float;
  in vec2 vUv;
  in vec4 vSun;
  uniform sampler2D uType;
  uniform vec4 uInk;
  uniform vec4 uLean;
  out vec4 outColour;
  ${LIGHT}
  void main() {
    float a = texture(uType, vUv).r * uLean.w;
    if (a < .004) discard;
    vec3 c = uInk.rgb * mix(uInk.a, 1.0, lit(vSun, 3.0, .002));
    outColour = vec4(pow(c, vec3(1.0 / 2.2)), a);
  }`;

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return p;
  }
  // the names are looked up once the graphics card has finished with the shader, never while a frame waits
  function names(p) {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const why = gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n') + gl.getProgramInfoLog(p);
      if (!gl.isContextLost()) console.warn('Fresh film:', why);
      return null;
    }
    const at = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const name = gl.getActiveUniform(p, i).name;
      at[name.replace('[0]', '')] = gl.getUniformLocation(p, name);
    }
    return { p, at };
  }

  // ---------- what is kept on the graphics card ----------
  let P = {}, boxes, empty, faces = 0, edges = 0, dataTex, logoTex, typeTex, shadeTex, shadeFrame, shadeSize = 0;
  const linking = {};

  function buildCard() {
    Object.assign(linking, { block: program(BLOCK_V, BLOCK_F), shade: program(SHADE_V, SHADE_F), back: program(BACK_V, BACK_F), word: program(WORD_V, WORD_F) });

    // One block: six faces, then the cut-back edges and corners between them. Each corner of each face is a vertex
    // that knows its corner and its face; the vertex shader pulls it in.
    const verts = [], index = [], find = {};
    const D3 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    D3.forEach((n, f) => {
      const u = [n[1], n[2], n[0]], v = cross(n, u);
      const ids = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
        const c = n.map((x, i) => x + u[i] * a + v[i] * b);
        find[c.join() + '|' + f] = verts.length / 6;
        verts.push(...c, ...n);
        return verts.length / 6 - 1;
      });
      index.push(ids[0], ids[1], ids[2], ids[0], ids[2], ids[3]);
    });
    faces = index.length;
    const outwards = (a, b, c) => {   // keep every triangle facing out
      const P3 = (i) => [0, 1, 2].map((k) => verts[i * 6 + k] + verts[i * 6 + 3 + k] * .5);
      const A = P3(a), B = P3(b), C3 = P3(c), n = cross(B.map((x, i) => x - A[i]), C3.map((x, i) => x - A[i]));
      index.push(...(n[0] * A[0] + n[1] * A[1] + n[2] * A[2] > 0 ? [a, b, c] : [a, c, b]));
    };
    for (let f = 0; f < 6; f++) for (let g = f + 1; g < 6; g++) {
      if (Math.floor(f / 2) === Math.floor(g / 2)) continue;
      const w = [0, 1, 2].find((i) => !D3[f][i] && !D3[g][i]);
      const [a, b] = [-1, 1].map((e) => D3[f].map((x, i) => x + D3[g][i] + (i === w ? e : 0)).join());
      outwards(find[a + '|' + f], find[b + '|' + f], find[b + '|' + g]);
      outwards(find[a + '|' + f], find[b + '|' + g], find[a + '|' + g]);
    }
    for (const x of [0, 1]) for (const y of [2, 3]) for (const z of [4, 5]) {
      const c = D3[x].map((n, i) => n + D3[y][i] + D3[z][i]).join();
      outwards(find[c + '|' + x], find[c + '|' + y], find[c + '|' + z]);
    }
    edges = index.length;
    boxes = gl.createVertexArray();
    empty = gl.createVertexArray();
    gl.bindVertexArray(boxes);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
    gl.bindVertexArray(null);

    dataTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, dataTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, PER * 4, ROWS * 7);
    for (const p of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${p}_FILTER`], gl.NEAREST);
    shapes.forEach(upload);

    // the logo, as on the still cube (index.html)
    const face = document.createElement('canvas');
    face.width = face.height = 512;
    const g = face.getContext('2d');
    g.scale(8, 8);
    document.querySelectorAll('#roll-logo path').forEach((p) => { g.fillStyle = p.getAttribute('fill'); g.fill(new Path2D(p.getAttribute('d'))); });
    logoTex = picture(1, face, gl.RGBA8, gl.RGBA, true);
    typeTex = null;
    if (type.sheet) typeTex = picture(2, type.sheet, gl.R8, gl.RED, false);
    shadeSize = 0;
  }
  function upload(list, shape) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, dataTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, shape * ROWS, PER * 4, ROWS, gl.RGBA, gl.FLOAT, pack(list));
  }
  function picture(unit, source, inner, format, flip) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip);
    gl.texImage2D(gl.TEXTURE_2D, 0, inner, format, gl.UNSIGNED_BYTE, source);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function shadeMap(size) {
    if (size === shadeSize) return;
    if (shadeTex) { gl.deleteTexture(shadeTex); gl.deleteFramebuffer(shadeFrame); }
    shadeSize = size;
    shadeTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, shadeTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, size, size);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    shadeFrame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadeFrame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadeTex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  // ---------- the big words' letters, drawn once onto one sheet ----------
  const type = { sheet: null, words: {} };
  function setType() {
    const em = 400, W = 2048, H = 2048, pad = 40, line = Math.round(em * 1.24), base = Math.round(em * .9);
    const sheet = document.createElement('canvas'), g = sheet.getContext('2d');
    sheet.width = W; sheet.height = H;
    const font = `700 ${em}px "Bodoni Moda", Georgia, serif`;
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff'; g.font = font; g.textBaseline = 'alphabetic';
    const cells = {};
    let x = 0, y = 0;
    for (const s of SCENES) for (const ch of s.word || '') {
      if (cells[ch]) continue;
      const w = Math.ceil(g.measureText(ch).width) + pad * 2;
      if (x + w > W) { x = 0; y += line; }
      g.fillText(ch, x + pad, y + base);
      cells[ch] = [x / W, y / H, w / W, line / H, w / em, line / em];
      x += w;
    }
    for (const s of SCENES) if (s.word) {
      const tight = -.035, whole = g.measureText(s.word).width / em + tight * (s.word.length - 1);
      type.words[s.word] = { wide: whole, letters: [...s.word].map((ch, i) => {
        const c = cells[ch], left = g.measureText(s.word.slice(0, i + 1)).width / em - g.measureText(ch).width / em + i * tight;
        // the middle of its box, in ems from the middle of the word, and from the baseline
        return { x: left - whole / 2 + c[4] / 2 - pad / em, y: (base - line / 2) / em, w: c[4], h: c[5], cell: c.slice(0, 4) };
      }) };
    }
    type.sheet = sheet;
  }

  // ---------- sizes and places on the page ----------
  const heading = stage.querySelector('h1');
  const slot = stage.querySelector('.roll-stage');
  const notes = [...stage.querySelectorAll('[data-scene]')].map((el) => ({ el, k: +el.dataset.scene, on: null }));
  const tag = stage.querySelector('.film-tag');
  const browse = stage.querySelector('.browse-link');
  let vw = 1, vh = 1, screen = 1, top = 0, half = [1, 5], fit = 1, tallish = false, cubeAt = [0, 0], cubeSide = 1.6, letters = null;
  let head = 60;

  function measure() {
    vw = stage.clientWidth;
    vh = stage.clientHeight;
    screen = track.offsetHeight / (1 + LONG);
    top = track.getBoundingClientRect().top + scrollY;
    half = [5 * vw / vh, 5];
    tallish = vw < vh;
    fit = tallish ? clamp(half[0] / 2.9, .55, 1.5) : clamp(half[0] / 7, .7, 1.12);
    head = parseFloat(getComputedStyle(stage).paddingTop) || 60;
    const s = stage.getBoundingClientRect(), r = slot.getBoundingClientRect(), px = slot.querySelector('.roll-cube').offsetWidth;
    cubeSide = px / vh * 10;
    // the cube, with the mascot on it, stands in the middle of the room under the headline (phones have no mascot)
    const low = r.top + Math.max(r.height / 2, small ? 0 : px * 1.4) + (small ? 0 : px * .62);
    stage.style.setProperty('--cube-y', (low - s.top).toFixed() + 'px');
    cubeAt = [(r.left - s.left + r.width / 2 - vw / 2) / vh * 10, 5 - (low - s.top) / vh * 10];
    ride.size = px;
    window.FreshRoll && (window.FreshRoll.size = px);
    split();
  }

  // The headline, letter by letter, so the burst can throw it. Each letter is put back exactly where the font had it.
  function split() {
    if (!heading) return;
    if (!letters) {
      const said = heading.textContent.replace(/\s+/g, ' ').trim(), nodes = [], walk = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) if (walk.currentNode.textContent.trim()) nodes.push(walk.currentNode);
      const range = document.createRange(), size = parseFloat(getComputedStyle(heading).fontSize);
      const was = [];
      for (const n of nodes) for (let i = 0; i < n.length; i++) if (n.data[i].trim()) { range.setStart(n, i); range.setEnd(n, i + 1); was.push(range.getBoundingClientRect().left); }
      letters = [];
      for (const n of nodes) {
        const bits = document.createDocumentFragment();
        for (const ch of n.data) {
          if (!ch.trim()) { bits.append(ch); continue; }
          const i = document.createElement('i');
          i.className = 'fl';
          i.textContent = ch;
          letters.push({ el: i });
          bits.append(i);
        }
        n.replaceWith(bits);
      }
      const now = letters.map((l) => l.el.getBoundingClientRect().left);
      letters.forEach((l, i) => {
        const move = (was[i] - now[i]) - (i ? was[i - 1] - now[i - 1] : 0);
        // a new line starts again from its own edge
        const first = i && Math.abs(was[i] - was[i - 1]) > size * 2.5;
        if (Math.abs(move) > .2 && !first) l.el.style.marginLeft = (move / size).toFixed(4) + 'em';
      });
      const words = [...heading.children];
      heading.setAttribute('aria-label', said);
      words.forEach((w) => w.setAttribute('aria-hidden', 'true'));
    }
    const s = stage.getBoundingClientRect(), cx = vw / 2 + cubeAt[0] / 10 * vh, cy = vh / 2 - cubeAt[1] / 10 * vh;
    letters.forEach((l, i) => {
      const was = l.el.style.transform;
      l.el.style.transform = 'none';
      const r = l.el.getBoundingClientRect();
      l.el.style.transform = was;
      const v = [r.left + r.width / 2 - s.left - cx, r.top + r.height / 2 - s.top - cy], d = Math.hypot(...v) || 1;
      const k = (i * 37 % 17) / 17;
      l.v = [v[0] / d * (.75 + k * .5) * vw * .62, v[1] / d * (.8 + k * .5) * vh * .75];
      l.r = [(k - .5) * 300, ((i * 53 % 19) / 19 - .5) * 260];
      l.k = k;
    });
  }

  // ---------- the pointer ----------
  const pointer = { x: 0, y: 0, on: 0, want: 0, look: [0, 0], trail: Array.from({ length: 4 }, () => [0, 0, 0]), down: null, turn: 0, spin: 0, tip: 0, tipSpin: 0 };
  const pops = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], ripples = Array.from({ length: 6 }, () => [0, 0, 0, 0]);
  let popNext = 0, rippleNext = 0, rippleAt = [9, 9], hover = -1, hot = [-1, 0, -1, 0];
  const where = (e) => { const r = stage.getBoundingClientRect(); return [((e.clientX - r.left) / vw * 2 - 1) * half[0], (1 - (e.clientY - r.top) / vh * 2) * half[1]]; };

  stage.addEventListener('pointermove', (e) => {
    idle = 0;
    const [x, y] = where(e);
    if (!pointer.want) { pointer.x = x; pointer.y = y; pointer.trail.forEach((t) => { t[0] = x; t[1] = y; }); }
    pointer.want = 1;
    if (pointer.down) {
      const d = pointer.down;
      pointer.spin = (x - d.x) * 1.5 * .5 + pointer.spin * .5;
      pointer.turn += (x - d.x) * .42;
      if (e.pointerType === 'mouse') { pointer.tip = clamp(pointer.tip - (y - d.y) * .22, -.7, .7); }
      d.far += Math.hypot(x - d.x, y - d.y);
      d.x = x; d.y = y;
      if (d.far > .25) stage.classList.add('is-held');
    }
    pointer.x = x; pointer.y = y;
  }, { passive: true });
  const gone = () => { pointer.want = 0; pointer.down = null; stage.classList.remove('is-held'); };
  stage.addEventListener('pointerleave', gone);
  stage.addEventListener('pointercancel', gone);
  stage.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('a, button')) return;
    const [x, y] = where(e);
    pointer.down = { x, y, far: 0, at: performance.now() };
    pointer.x = x; pointer.y = y; pointer.want = 1;
    if (e.pointerType === 'mouse') e.preventDefault();   // a drag spins the blocks; it does not select the words
  });
  stage.addEventListener('pointerup', (e) => {
    const d = pointer.down;
    pointer.down = null;
    stage.classList.remove('is-held');
    if (e.pointerType !== 'mouse') pointer.want = 0;
    if (!d || d.far > .25 || performance.now() - d.at > 600) return;
    const [x, y] = where(e), scene = now.scene;
    if (scene === 5) {
      const s = subjects[nearest(x, y)];
      if (s) { s.link.click(); return; }
    }
    if (scene === 2) { const f = onSea(x, y); if (f) ripple(f, .3); return; }
    pops[popNext] = [x, y, 0, scene === 0 && now.t < .1 ? 1.5 : 1.25];
    popNext = (popNext + 1) % 3;
    if (Math.hypot(x - ride.at[0], y - ride.at[1] - .6) < 2.4) ride.hop = 1;
  });
  function ripple(at, size) { ripples[rippleNext] = [at[0], at[1], 0, size]; rippleNext = (rippleNext + 1) % 6; }

  // Browse subjects goes straight there instead of playing the whole film on the way
  browse && browse.addEventListener('click', (e) => {
    const to = document.querySelector('#subjects');
    if (!to || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const end = top + track.offsetHeight - vh * .35;
    if (scrollY < end) scrollTo({ top: end, behavior: 'instant' });
    to.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', '#subjects');
    to.setAttribute('tabindex', '-1');
    to.focus({ preventScroll: true });
  });

  // ---------- where each thing stands ----------
  const now = { scene: 0, t: 0, run: 0, time: 0 };
  // place, size, turn, spin of its two parts, and how wide its shadow map must reach
  function pose(k, run, time) {
    const s = SCENES[k], on = run - s.at;   // on: screens scrolled since the thing was finished
    const drag = pointer.turn, tip = pointer.tip, sway = [pointer.look[0] * .16, pointer.look[1] * .1];
    const tilt = (x, y, z) => qMul(qAxis(1, 0, 0, x + tip - sway[1]), qMul(qAxis(0, 1, 0, y + sway[0]), qAxis(0, 0, 1, z)));
    const low = tallish ? .1 : -.75, right = tallish ? 0 : half[0] * .16;
    switch (s.shape) {
      case CUBE: {
        const up = smooth(0, .38, run);
        const bob = Math.sin(time * 1.14) * .055 * (1 - up);
        const look = 1 - up;
        return { pos: [mix(cubeAt[0], 0, up), mix(cubeAt[1] + bob, tallish ? .3 : -.2, up), 0], size: cubeSide * (1 + up * (small ? .1 : .55)),
          turn: qMul(qAxis(1, 0, 0, .279 - pointer.look[1] * .24 * look + tip), qAxis(0, 1, 0, -.489 + pointer.look[0] * .34 * look + drag + up * 2.2)), spin: [0, 0], reach: 5, push: cubeSide * mix(.42, .7, up) };
      }
      case HELIX: return { pos: [tallish ? .2 : right * 1.5, -.2, 0], size: tallish ? fit * .82 : 1, turn: tilt(.12, 0, -.42), spin: [time * .32 + on * 2.6 + drag, 0], reach: 8.6, push: tallish ? .7 : 1 };
      case WAVE: return { pos: [tallish ? 0 : half[0] * .37, tallish ? -.15 : -1.5, 0], size: (tallish ? 2.45 : 3.9) * fit, turn: tilt(.52, .62 + on * .7 + drag * .7 + Math.sin(time * .1) * .1, 0), spin: [0, 0], reach: 7.6, push: 1 };
      case EARTH: return { pos: [right * 1.35, low - .2, 0], size: (tallish ? 1.85 : 3.05) * fit, turn: tilt(.3, 0, -.3), spin: [time * .16 + on * 2.2 + drag - 1.1, time * .24 + on * 1.4 + drag * .6 + .6], reach: 7, push: tallish ? .6 : .85 };
      case SATURN: return { pos: [right * .9, low - .1, 0], size: (tallish ? 1.2 : 2.05) * fit, turn: tilt(.34 + on * .16, 0, -.36), spin: [time * .2 + on * 2 + drag, -time * .12 - on * 1.5 + drag], reach: 6.6, push: tallish ? .6 : .8 };
      default: {
        return { pos: [0, grid[1], 0], size: gridSize, turn: qMul(qAxis(1, 0, 0, -pointer.look[1] * .16 + tip * .4), qAxis(0, 1, 0, pointer.look[0] * .2 + Math.sin(drag) * .5)), spin: [0, 0], reach: 8, push: 1 };
      }
    }
  }
  // The wall of symbols: columns, its middle's height, how many symbols, and how far a short last row moves over.
  // As large as the space between the heading and the Browse button allows.
  let grid = [8, 0, 1, 0], gridSize = 1;
  function setGrid() {
    const n = subjects.length + (small ? 0 : 1), high = 5 - (head + (tallish ? 84 : clamp(vw * .052, 30, 66) + clamp(vh * .034, 14, 34) + 26)) / vh * 10, low = -5 + 92 / vh * 10, wide = half[0] * 2 * (tallish ? .94 : .88);
    let cols = 1;
    gridSize = 0;
    for (let c = 3; c <= 12; c++) {
      const size = Math.min(wide / c, (high - low) / Math.ceil(n / c), 2.1), empty = Math.ceil(n / c) * c - n;
      if (size - empty * .012 > gridSize) { gridSize = size; cols = c; }
    }
    const last = n % cols || cols;
    // on a computer or tablet the last place is the mascot's
    grid = [cols, (high + low) / 2, n, (cols - last) / 2];
  }
  // a symbol's middle, and the mascot's empty place, before the wall is turned
  const cellAt = (id) => {
    const [cols, , n, shift] = grid, row = Math.floor(id / cols), last = Math.floor((n - 1) / cols), x = id % cols - (cols - 1) / 2 + (row === last ? shift : 0);
    return [x, last / 2 - row, -x * x * .035];
  };

  // ---------- the camera ----------
  let cam = [0, 0, D], view = null;
  function aim() {
    cam = [pointer.look[0] * .7, pointer.look[1] * .45, D];
    const f = D / 5, near = .5, far = 40, a = half[0] / 5;
    view = mul4(new Float32Array([f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]), lookAt(cam, [0, 0, 0], [0, 1, 0]));
  }
  // a point of the scene, on the screen: pixels from the stage's top left, and how large things there look
  const onScreen = (p) => {
    const x = view[0] * p[0] + view[4] * p[1] + view[8] * p[2] + view[12], y = view[1] * p[0] + view[5] * p[1] + view[9] * p[2] + view[13], w = view[3] * p[0] + view[7] * p[1] + view[11] * p[2] + view[15];
    return [(x / w + 1) / 2 * vw, (1 - y / w) / 2 * vh, D / w];
  };
  const place = (pose, p) => qTurn(pose.turn, p).map((n, i) => n * pose.size + pose.pos[i]);
  // where the pointer's line meets the sea, in the sea's own measure
  function onSea(x, y) {
    const s = pose(2, now.run, now.time), back = [-s.turn[0], -s.turn[1], -s.turn[2], s.turn[3]];
    const o = qTurn(back, cam.map((n, i) => (n - s.pos[i]) / s.size)), d = qTurn(back, [x - cam[0], y - cam[1], -cam[2]]), t = (.05 - o[1]) / d[1];
    const at = [o[0] + d[0] * t, o[2] + d[2] * t];
    return Math.max(Math.abs(at[0]), Math.abs(at[1])) < 1.15 ? at : null;
  }
  const seaAt = (x, z, time) => {
    let h = .13 * Math.sin(3.3 * x + time * 1.1) * Math.cos(2.7 * z - time * .8) + .07 * Math.sin(5 * Math.hypot(x - .3, z + .2) - time * 1.9);
    for (const r of ripples) if (r[3] > 0) { const d = Math.hypot(x - r[0], z - r[1]) - r[2] * .95; h += r[3] * Math.exp(-d * d * 26) * Math.exp(-r[2] * 1.3) * Math.cos(d * 11); }
    return h;
  };
  function nearest(x, y) {
    const s = pose(5, now.run, now.time), px = [(x / half[0] + 1) / 2 * vw, (1 - y / half[1]) / 2 * vh];
    let best = -1, far = s.size / 10 * vh * .56;
    for (let i = 0; i < subjects.length; i++) {
      const c = onScreen(place(s, cellAt(i))), d = Math.hypot(c[0] - px[0], c[1] - px[1]);
      if (d < far) { far = d; best = i; }
    }
    return best;
  }

  // ---------- the mascot ----------
  // It sits on the cube, then rides a small square of blocks through the film (home-mascot.js draws it where this says)
  const ride = { at: [0, 0, 0], speed: 0, hop: 0, size: 100, last: null, side: 1 };
  function seatAt(k, run, time) {
    const s = pose(k, run, time), wx = half[0], bob = Math.sin(time * 1.3) * .12;
    switch (SCENES[k].shape) {
      case CUBE: { const top = place(s, [0, .5 - .5 / SIDE, 0]); return [...top, mix(s.size, cubeSide * 1.2, smooth(.05, .4, run))]; }
      case HELIX: return [wx * .74, -2.6 + bob, 1.2, cubeSide * 1.15];
      case WAVE: { const x = .34, z = .46, p = place(s, [x, seaAt(x, z, time) + .03, z]); return [p[0], p[1] + cubeSide * .06, p[2], cubeSide * 1.05]; }
      case EARTH: { const a = -1.05 + (run - SCENES[k].at) * .8; return [s.pos[0] + Math.sin(a) * s.size * 1.3, s.pos[1] - s.size * .1 + bob, 2.2, cubeSide * .95]; }
      case SATURN: return [wx * .8, -.4 + bob, .6, cubeSide * .95];
      default: { const c = place(s, cellAt(grid[2] - 1)); return [c[0], c[1] - s.size * .44 + bob * .2, c[2] + .2, Math.min(cubeSide, s.size * .56)]; }
    }
  }

  // ---------- one frame ----------
  const LIGHT_DIR = norm([-.5, .82, .72]);
  let quality = null, shown = false, awake = true, frame = 0, last = 0, scroll = 0, start = 0, typeReady = false, lastFade = -1, warm = 0;

  function find(run) {
    let k = 0;
    while (k < SCENES.length - 1 && run >= SCENES[k].to) k++;
    // k is the scene the blocks are in, or on their way to
    const s = SCENES[k], t = s.run ? clamp((run - s.from) / s.run) : 1;
    return t < 1 && k ? [k - 1, k, t] : [k, k, 0];
  }

  function draw(time, dt) {
    const run = now.run, [a, b, t] = find(run), A = SCENES[a], B = SCENES[b];
    now.t = t;
    now.scene = t > .5 ? b : a;
    now.time = time;
    aim();
    const pa = pose(a, run, time), pb = a === b ? pa : pose(b, run, time);
    const open = start < 1 ? start : 1;                     // the entrance: the blocks fly in and make the cube
    const e = smooth(.15, .85, t);
    const bg = mix3(A.bg, B.bg, e), key = mix(A.key, B.key, e), sky = mix(A.sky, B.sky, e);

    // the seat, and the mascot on it
    const sa = seatAt(a, run, time), sb = a === b ? sa : seatAt(b, run, time), go = smooth(.05, .95, t), arc = Math.sin(Math.PI * t);
    const seat = sa.map((n, i) => mix(n, sb[i], go));
    seat[1] += arc * 1.5; seat[2] += arc * 1.2;
    // its hat stays under the header
    seat[1] = Math.min(seat[1], (5 - head / vh * 10 - .3) * (D - seat[2]) / D - seat[3] * 1.9);
    if (!small) mascot(seat, a, b, t, dt, open);

    // ---- shadows
    const reach = mix(pa.reach, pb.reach, t), c = mix3(pa.pos, pb.pos, t);
    const eye = LIGHT_DIR.map((n, i) => c[i] + n * 20);
    const flat = new Float32Array([1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -2 / 40, 0, 0, 0, -1, 1]);
    const sun = mul4(flat, lookAt(eye, c, [0, 1, 0]));

    const wide = mix(pa.push, pb.push, t);   // how wide the pointer's push is
    const road = open < 1 ? ROADS[CUBE] : ROADS[B.shape];
    const blocks = (p) => {
      gl.useProgram(p.p);
      const u = p.at;
      gl.uniform1i(u.uData, 0);
      gl.uniform1i(u.uA, open < 1 ? SCATTER : A.shape);
      gl.uniform1i(u.uB, open < 1 ? CUBE : B.shape);
      gl.uniform1f(u.uT, open < 1 ? open : t);
      gl.uniform1f(u.uLag, road[4]);
      gl.uniform4f(u.uRoad, road[0], road[1], road[2], road[3]);
      gl.uniform3fv(u.uPosA, pa.pos); gl.uniform3fv(u.uPosB, pb.pos);
      gl.uniform4fv(u.uTurnA, pa.turn); gl.uniform4fv(u.uTurnB, pb.turn);
      gl.uniform1f(u.uScaleA, pa.size); gl.uniform1f(u.uScaleB, pb.size);
      gl.uniform4f(u.uSpin, pa.spin[0], pa.spin[1], pb.spin[0], pb.spin[1]);
      gl.uniform4fv(u.uSeat, seat);
      gl.uniform4fv(u.uGrid, grid);
      gl.uniform4fv(u.uHot, hot);
      gl.uniform3f(u.uHalf, half[0] * 1.25, half[1] * 1.2, 0);
      gl.uniform3fv(u.uCam, cam);
      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uSolid, open < 1 ? smooth(.96, 1, open) : 1);
      gl.uniform4fv(u.uPush, pointer.trail.flatMap((p4, i) => [p4[0], p4[1], p4[2], wide * (1 - i * .11)]));
      gl.uniform4fv(u.uPop, pops.flat());
      gl.uniform4fv(u.uRipple, ripples.flat());
      gl.uniformMatrix4fv(u.uSun, false, sun);
      gl.uniformMatrix4fv(u.uView, false, view);
      gl.bindVertexArray(boxes);
    };
    gl.enable(gl.CULL_FACE);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    if (quality.shade) {
      shadeMap(quality.shade);
      gl.bindFramebuffer(gl.FRAMEBUFFER, shadeFrame);
      gl.viewport(0, 0, shadeSize, shadeSize);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, null);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(1.6, 3);
      blocks(P.shade);
      gl.drawElementsInstanced(gl.TRIANGLES, faces, gl.UNSIGNED_SHORT, 0, M);
      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    const light = (u) => {
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, quality.shade ? shadeTex : null);
      gl.uniform1i(u.uShade, 3);
      gl.uniform1f(u.uShadeOn, quality.shade ? 1 : 0);
      gl.uniform1f(u.uShadeSize, shadeSize || 1);
    };

    // ---- the world behind
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(P.back.p);
    const k = P.back.at, wipe = smooth(.12, .78, t);
    light(k);
    gl.uniform3fv(k.uFrom, A.bg); gl.uniform3fv(k.uTo, B.bg);
    gl.uniform3fv(k.uCam, [0, 0, D]);
    gl.uniform3f(k.uHalf, half[0], half[1], 0);
    gl.uniform4f(k.uWipe, a === b ? 0 : wipe, pb.pos[0], pb.pos[1], 10 / (tallish ? 15 : 11));
    gl.uniform1f(k.uWall, quality.shade ? mix(A.wall, B.wall, e) : 0);
    const low = 1 - smooth(0, .3, run);
    gl.uniform3f(k.uFloor, cubeAt[0], cubeAt[1] - cubeSide * .78, low > 0 ? cubeSide * .95 * low * smooth(.5, 1, open) : 0);
    gl.uniformMatrix4fv(k.uSun, false, sun);
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // ---- the blocks
    gl.enable(gl.DEPTH_TEST);
    blocks(P.block);
    const u = P.block.at;
    light(u);
    gl.uniform1i(u.uLogo, 1);
    gl.uniform3fv(u.uLightDir, LIGHT_DIR);
    gl.uniform3fv(u.uFog, bg);
    gl.uniform1f(u.uKey, key);
    const tint = mix3([1, 1, 1], bg.map((n) => Math.min(1, n * 1.3 + .12)), .45);
    gl.uniform3f(u.uSky, tint[0] * sky, tint[1] * sky, tint[2] * sky);
    gl.drawElementsInstanced(gl.TRIANGLES, edges, gl.UNSIGNED_SHORT, 0, M);

    // ---- the words
    if (typeReady) {
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
      gl.depthMask(false);
      gl.useProgram(P.word.p);
      gl.bindVertexArray(empty);
      const w = P.word.at;
      light(w);
      gl.uniform1i(w.uType, 2);
      gl.uniformMatrix4fv(w.uView, false, view);
      gl.uniformMatrix4fv(w.uSun, false, sun);
      if (a !== b) word(w, A, 1 - smooth(0, .42, t), -1, run);
      word(w, B, a === b ? 1 : smooth(.5, 1, t), 1, run);
      gl.depthMask(true);
    }
    gl.bindVertexArray(null);
    page(run, a, b, t);
  }

  function word(w, s, shown, way, run) {
    const set = s.word && type.words[s.word];
    if (!set || shown <= 0) return;
    const em = Math.min(half[0] * 2 * (tallish ? .9 : .88) / set.wide, tallish ? 2.1 : 3.5);
    const y = 5 - head / vh * 10 - (tallish ? .35 : .2) - em * .76;
    const slide = (run - (s.at + s.to) / 2) * (tallish ? -.25 : -.9);
    gl.uniform3f(w.uWord, slide, y, s.shape === WAVE ? -1.6 : -.4);
    gl.uniform4f(w.uInk, ...s.ink, s.bg === C.night ? .25 : .55);
    const n = set.letters.length;
    set.letters.forEach((l, i) => {
      const f = clamp(shown * (1 + n * .09) - (way > 0 ? i : n - 1 - i) * .09), ease = 1 - (1 - f) ** 3;
      const x = l.x * em + slide, dx = x - pointer.trail[0][0], dy = y + em * .3 - pointer.trail[0][1];
      const near = Math.exp(-(dx * dx + dy * dy) / 2.6) * pointer.on;   // letters lean away from the pointer
      gl.uniform4f(w.uBox, l.x * em, l.y * em, l.w * em, l.h * em);
      gl.uniform4f(w.uCell, ...l.cell);
      gl.uniform4f(w.uLean, (1 - ease) * 1.5 * way - near * .35 * Math.sign(dy || 1), near * .7 * Math.sign(dx || 1), (1 - ease) * -1.6 * em * .4 * way + near * .12, Math.min(1, f * 1.6));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }

  // The parts of the picture that are ordinary page: the headline, each scene's words and link, the symbol's name
  function page(run, a, b, t) {
    const out = clamp(run / .54);
    if (letters && out !== lastFade) {
      lastFade = out;
      const f = out * out * (1.6 - .6 * out);
      heading.classList.toggle('is-flying', out > 0);
      heading.style.setProperty('--gone', clamp(out * 2.2).toFixed(3));
      heading.style.visibility = out >= 1 ? 'hidden' : '';
      for (const l of letters) {
        const g = clamp((f - l.k * .12) / .88);
        l.el.style.transform = g ? `translate3d(${(l.v[0] * g).toFixed(1)}px, ${(l.v[1] * g).toFixed(1)}px, 0) rotate(${(l.r[0] * g).toFixed(1)}deg) rotateY(${(l.r[1] * g).toFixed(1)}deg)` : '';
        l.el.style.opacity = g > .55 ? clamp((1 - g) / .4).toFixed(2) : '';
      }
    }
    for (const n of notes) {
      const on = a === b ? n.k === a : n.k === b ? t > .72 : n.k === a ? t < .2 : false;
      if (on !== n.on) { n.on = on; n.el.classList.toggle('is-on', on); }
    }
    const name = hover >= 0 && now.scene === 5 && t === 0 ? subjects[hover] : null;
    if (tag && (name || !tag.hidden)) {
      tag.hidden = !name;
      if (name) {
        const s = pose(5, run, now.time), c = onScreen(place(s, cellAt(hover)));
        if (tag.textContent !== name.name) tag.textContent = name.name;
        tag.style.transform = `translate(${clamp(c[0], 90, vw - 90).toFixed(1)}px, ${(c[1] + s.size / 10 * vh * .5 - 6).toFixed(1)}px) translateX(-50%)`;
      }
    }
    stage.classList.toggle('is-link', !!name);
  }

  function mascot(seat, a, b, t, dt, open) {
    const R = window.FreshRoll;
    if (!R || !R.paint) return;
    const was = ride.last || seat, v = Math.hypot(seat[0] - was[0], seat[1] - was[1]) / Math.max(dt, .008);
    ride.speed = mix(ride.speed, v, 1 - Math.exp(-dt * 8));
    const lean = clamp((seat[0] - was[0]) / Math.max(dt, .008) * 2.2, -16, 16);
    ride.lean = mix(ride.lean || 0, lean, 1 - Math.exp(-dt * 6));
    ride.last = seat.slice();
    ride.at = seat;
    if (ride.hop > 0) ride.hop = Math.max(0, ride.hop - dt * 1.7);
    const hop = ride.hop > 0 ? Math.sin(Math.PI * ride.hop) * .9 : 0, burst = b === 1 ? Math.sin(Math.PI * clamp(t / .7)) : 0;
    const p = onScreen([seat[0], seat[1] + seat[3] * .5 / SIDE + hop + burst * .5, seat[2]]);
    const flying = burst > .08 || hop > .1 || ride.speed > 3.4;
    R.film = { x: p[0], y: p[1], scale: seat[3] / cubeSide * p[2], turn: ride.lean, air: flying, still: a === b && a === 0 };
    R.paint(0, null, ride.size, true);
  }

  // ---------- keeping it light ----------
  // Each level is a size of picture and a shadow. It starts from the device and steps down when frames come slowly for
  // half a second. If a step makes no difference it was not the picture (low power mode, say, allows 30 frames a
  // second at most), so the better one comes back and stays.
  const LEVELS = [
    { px: 3.2e6, max: 2, shade: 2048 }, { px: 1.9e6, max: 1.6, shade: 1536 }, { px: 1.25e6, max: 1.3, shade: 1024 },
    { px: .85e6, max: 1, shade: 768 }, { px: .55e6, max: 1, shade: 0 }, { px: .3e6, max: .75, shade: 0 },
  ];
  let level = touch || (navigator.hardwareConcurrency || 8) <= 4 ? 1 : 0, slow = 0, pace = 16, trial = null, settled = false, idle = 0, odd = false;
  try { level = Math.max(level, +sessionStorage.getItem('fresh:film-level') || 0); } catch { /* storage is blocked */ }
  function tier(next) {
    level = clamp(next, 0, LEVELS.length - 1);
    quality = LEVELS[level];
    try { sessionStorage.setItem('fresh:film-level', level); } catch { /* storage is blocked */ }
    resize();
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, quality.max, Math.sqrt(quality.px / (vw * vh)));
    const w = Math.max(1, Math.round(vw * dpr)), h = Math.max(1, Math.round(vh * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  function watch(gap) {
    pace += (gap - pace) * .06;
    if (trial && ++trial.frames > 45) {
      if (pace > trial.pace * .88) { settled = true; tier(trial.from); }
      trial = null;
      slow = 0;
    }
    if (trial || settled) return;
    slow = clamp(slow + (gap > 24 ? gap / 24 : -1.5), 0, 40);
    if (slow < 26 || level === LEVELS.length - 1) return;
    trial = { from: level, pace, frames: 0 };
    slow = warm = 0;
    tier(level + 1);
  }

  function tick(at) {
    frame = 0;
    if (!shown || !awake) { last = 0; return; }
    const gap = last ? at - last : 16;
    last = at;
    const dt = Math.min(.05, gap / 1000);
    // nobody has touched it for a while: half the frames are enough for things that only drift, and save battery
    idle += dt;
    if (idle > 10) {
      odd = !odd;
      if (odd) { last = at - gap; frame = requestAnimationFrame(tick); return; }
    } else if (warm < 12) warm++;   // the first frames are always slow: the shaders are being made ready
    else if (gap < 400) watch(gap);
    step(dt);
    frame = requestAnimationFrame(tick);
  }

  function step(dt) {
    const ease = (rate) => 1 - Math.exp(-dt * rate);
    clock += dt;
    const want = clamp((scrollY - top) / screen, 0, LONG);
    // a wheel moves in jumps and the film glides between them; a finger is followed closely
    scroll = Math.abs(want - scroll) < .0004 ? want : scroll + (want - scroll) * ease(touch ? 16 : 9);
    if (want !== now.run) idle = 0;
    now.run = scroll;
    if (start < 1) start = Math.min(1, start + dt / 1.5);
    if (scroll > .05) start = 1;

    pointer.on += (pointer.want - pointer.on) * ease(pointer.want ? 12 : 4);
    if (pointer.on < .002) pointer.on = 0;
    const lead = pointer.trail;
    lead.forEach((p, i) => {
      const to = i ? lead[i - 1] : [pointer.x, pointer.y];
      p[0] += (to[0] - p[0]) * ease(22 - i * 4);
      p[1] += (to[1] - p[1]) * ease(22 - i * 4);
      p[2] = pointer.on * (i ? .34 : .72);
    });
    const eye = pointer.want && !touch ? [clamp(pointer.x / half[0], -1, 1), clamp(pointer.y / half[1], -1, 1)] : [0, 0];
    pointer.look[0] += (eye[0] - pointer.look[0]) * ease(4);
    pointer.look[1] += (eye[1] - pointer.look[1]) * ease(4);
    if (!pointer.down) {
      pointer.turn += pointer.spin * dt * 6;
      pointer.spin *= Math.exp(-dt * 2.2);
      pointer.tip *= Math.exp(-dt * 1.6);
      // the resting cube settles with a logo to the front
      if (now.run < .3) { const quarter = Math.PI / 2, to = Math.round(pointer.turn / quarter) * quarter; pointer.turn += (to - pointer.turn) * ease(3.2); }
    }
    for (const p of pops) if (p[3] > 0 && (p[2] += dt) > 3) p[3] = 0;
    for (const r of ripples) if (r[3] > 0 && (r[2] += dt) > 3.2) r[3] = 0;
    if (now.scene === 2 && pointer.on > .3) {
      const f = onSea(pointer.x, pointer.y);
      if (f && Math.hypot(f[0] - rippleAt[0], f[1] - rippleAt[1]) > .16) { rippleAt = f; ripple(f, .11); }
    }
    hover = now.scene === 5 && now.t === 0 && pointer.want ? nearest(pointer.x, pointer.y) : -1;
    if (hover >= 0 && hover !== hot[0]) hot = hover === hot[2] ? [hot[2], hot[3], hot[0], hot[1]] : [hover, 0, hot[0], hot[1]];
    hot[1] += ((hover === hot[0] && hover >= 0 ? 1 : 0) - hot[1]) * ease(7);
    hot[3] += (0 - hot[3]) * ease(7);
    draw(clock, dt);
  }
  let clock = 0;
  const wake = () => { if (!frame && shown && awake && P.block) { last = 0; frame = requestAnimationFrame(tick); } };

  // ---------- starting ----------
  shapes.push(deal(HELIX, helix()));
  shapes.push(deal(WAVE, wave()));
  shapes.push(deal(EARTH, earth()));
  shapes.push(deal(SATURN, saturn()));
  shapes.push(deal(SYMBOLS, symbols()));
  buildCard();
  window.FreshRoll = Object.assign(window.FreshRoll || {}, { stage, size: 100, film: { x: -999, y: -999, scale: 1, turn: 0, air: false, still: true }, remeasure: () => {} });
  measure();
  setGrid();
  quality = LEVELS[level];
  resize();
  scroll = clamp((scrollY - top) / screen, 0, LONG);
  if (scroll > .05) start = 1;

  // the shaders are made ready beside the page where the browser can do that, so nothing waits for them
  const ready = gl.getExtension('KHR_parallel_shader_compile');
  function begin() {
    if (ready && !Object.values(linking).every((p) => gl.getProgramParameter(p, ready.COMPLETION_STATUS_KHR))) return setTimeout(begin, 30);
    P = Object.fromEntries(Object.entries(linking).map(([k, p]) => [k, names(p)]));
    if (!Object.values(P).every(Boolean)) { P = {}; return giveUp(); }
    canvas.classList.add('is-on');
    warm = 0;
    wake();
  }
  // the graphics card would not have it: back to the still cube
  function giveUp() {
    shown = false;
    canvas.remove();
    off();
    if (letters) for (const l of letters) { l.el.style.transform = ''; l.el.style.opacity = ''; }
    if (heading) { heading.style.visibility = ''; heading.classList.remove('is-flying'); }
    delete window.FreshRoll.film;
    dispatchEvent(new Event('fresh-film-off'));
  }

  Promise.race([document.fonts ? document.fonts.load('700 100px "Bodoni Moda"', 'Biology') : 0, new Promise((r) => setTimeout(r, 4000))]).catch(() => {}).then(() => {
    setType();
    if (gl.isContextLost()) return;
    typeTex = picture(2, type.sheet, gl.R8, gl.RED, false);
    typeReady = true;
  });

  new IntersectionObserver(([e]) => { shown = e.isIntersecting; stage.classList.toggle('is-away', !shown); wake(); }).observe(track);
  document.addEventListener('visibilitychange', () => { awake = !document.hidden; wake(); });
  let sizing = 0;
  const again = () => { cancelAnimationFrame(sizing); sizing = requestAnimationFrame(() => { measure(); setGrid(); resize(); }); };
  new ResizeObserver(again).observe(stage);
  addEventListener('pageshow', again);
  document.fonts && document.fonts.ready.then(again);
  // the student has picked their subjects (home-me.js): theirs come first in the last scene too
  let dealing = 0;
  document.addEventListener('fresh-me', () => {
    clearTimeout(dealing);
    dealing = setTimeout(() => {
      const list = readSubjects();
      if (list.map((s) => s.name).join() === subjects.map((s) => s.name).join()) return;
      subjects = list;
      setGrid();
      shapes[SYMBOLS] = deal(SYMBOLS, symbols());
      if (!gl.isContextLost()) upload(shapes[SYMBOLS], SYMBOLS);
    }, 60);
  });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); P = {}; shadeTex = null; cancelAnimationFrame(frame); frame = 0; });
  canvas.addEventListener('webglcontextrestored', () => { buildCard(); typeReady = !!typeTex; begin(); });
  begin();

  // for tests and pictures: one frame of the film at a given place and time, at full quality
  window.FreshFilm = {
    length: LONG, scenes: SCENES.map((s) => [s.from, s.at, s.to]), blocks: M,
    still(run, time = 3, more = {}) {
      shown = false;
      cancelAnimationFrame(frame);
      frame = 0;
      quality = LEVELS[more.level ?? 0];
      resize();
      start = more.start ?? 1;
      now.run = scroll = run;
      clock = time;
      if (more.pointer) { pointer.want = pointer.on = 1; [pointer.x, pointer.y] = more.pointer; pointer.trail.forEach((p, i) => { p[0] = more.pointer[0]; p[1] = more.pointer[1]; p[2] = i ? .34 : .72; }); pointer.look = [clamp(pointer.x / half[0], -1, 1), clamp(pointer.y / half[1], -1, 1)]; }
      if (more.pop) pops[0] = more.pop;
      if (more.ripple) ripples[0] = more.ripple;
      if (more.hot != null) { hot = [more.hot, 1, -1, 0]; hover = more.hot; }
      draw(time, .016);
      draw(time, .016);
      gl.finish();
    },
    get level() { return level; },
  };
  }
})();
