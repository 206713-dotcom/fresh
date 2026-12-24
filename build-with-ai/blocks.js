/* Fresh · Build with AI: everything made of blocks. No drawing here, only which block goes where.
   BLOCKS.make(thing, place) gives a Map "x,y,z" -> [colour, glows]. The ground's top layer is y = 0; a thing stands on y = 1.
   A new thing is one function in THINGS. The page's sentence uses `castle` to `ship`; the quests' pictures use the rest. */
(function (root) {
  'use strict';
  const rnd = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const hash = (x, y, z) => { let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

  function kit(m) {
    const k = {
      put(x, y, z, c, g) { m.set(Math.round(x) + ',' + Math.round(y) + ',' + Math.round(z), [c, g ? 1 : 0]); },
      cut(x, y, z) { m.delete(x + ',' + y + ',' + z); },
      has: (x, y, z) => m.has(x + ',' + y + ',' + z),
      box(x0, y0, z0, x1, y1, z1, c, g) { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) k.put(x, y, z, typeof c === 'function' ? c(x, y, z) : c, g); },
      disc(cx, y, cz, r, c, g) { const n = Math.ceil(r); for (let x = -n; x <= n; x++) for (let z = -n; z <= n; z++) if (x * x + z * z <= r * r + .3) k.put(cx + x, y, cz + z, typeof c === 'function' ? c(x, y, z) : c, g); },
      ring(cx, y, cz, r, c, g) { const n = Math.ceil(r); for (let x = -n; x <= n; x++) for (let z = -n; z <= n; z++) { const d = x * x + z * z; if (d <= r * r + .3 && d > (r - 1) * (r - 1) + .3) k.put(cx + x, y, cz + z, typeof c === 'function' ? c(x, y, z) : c, g); } },
      ball(cx, cy, cz, r, c, g) { const n = Math.ceil(r); for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) if (x * x + y * y + z * z <= r * r + .3) k.put(cx + x, cy + y, cz + z, typeof c === 'function' ? c(x, y, z) : c, g); },
      cone(cx, y0, cz, r, h, c) { for (let i = 0; i < h; i++) k.disc(cx, y0 + i, cz, r * (1 - i / h), c); },
    };
    return k;
  }

  /* ---- the ground: a floating island, its top flat enough to build on ---- */
  const PLACES = {
    meadow: { top: ['#7fb069', '#8dbd72', '#74a660'], soil: ['#8a6242', '#7a5538'], rock: ['#6f7568', '#5f665c', '#7d8375'] },
    snow: { top: ['#f4f8fb', '#e8f0f6', '#ffffff'], soil: ['#b9cbd8', '#a9bdcc'], rock: ['#6d7f90', '#5d6e80', '#7f91a1'] },
    desert: { top: ['#eac07c', '#e3b56d', '#f0ca8b'], soil: ['#d39a58', '#c78c4c'], rock: ['#b8683f', '#a75a36', '#c97a4c'] },
    moon: { top: ['#c9c7d1', '#bcbac6', '#d6d4dd'], soil: ['#a09eae', '#9391a3'], rock: ['#77758a', '#67657b', '#86849a'] },
    sweets: { top: ['#ff9fc0', '#ffb0cc', '#ff8fb4'], soil: ['#fff1dc', '#ffe6c4'], rock: ['#a5633f', '#8e5233', '#bb7650'] },
  };
  function ground(k, place, R = 13, seed = 7) {
    const P = PLACES[place] || PLACES.meadow, edge = (a) => R * (1 + .06 * Math.sin(a * 3 + seed) + .05 * Math.sin(a * 5 + seed * 2) + .03 * Math.sin(a * 9));
    for (let x = -R - 2; x <= R + 2; x++) for (let z = -R - 2; z <= R + 2; z++) {
      const d = Math.hypot(x, z), e = edge(Math.atan2(z, x)); if (d > e) continue;
      const deep = Math.round((1 - Math.pow(d / e, 1.5)) * R * .95 + 1.6 + 2.6 * hash(x, 0, z));
      for (let y = 0; y >= -deep; y--) { const s = y === 0 ? P.top : y >= -2 ? P.soil : P.rock; k.put(x, y, z, s[Math.floor(hash(x, y, z) * s.length)]); }
    }
  }
  function plants(k, place, R = 13, seed = 3) {
    const r = rnd(seed), free = (x, z, n) => { for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (k.has(x + i, 1, z + j) || k.has(x + i, 3, z + j)) return false; return k.has(x, 0, z); };
    let put = 0;
    for (let t = 0; t < 260 && put < 11; t++) {
      const a = r() * 6.283, d = R * (.55 + r() * .33), x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d); if (!free(x, z, 2) || x * .5 + z * .86 > R * .3) continue; put++;   // the side you look from stays clear
      const h = 2 + Math.floor(r() * 2);
      if (place === 'meadow') { k.box(x, 1, z, x, h, z, '#7a5233'); k.ball(x, h + 2, z, 1.7, (a, b, c) => hash(x + a, b, z + c) > .5 ? '#4d8a4e' : '#5d9b58'); }
      else if (place === 'snow') { k.put(x, 1, z, '#6d4a31'); for (let i = 0; i < 3; i++) { k.disc(x, 2 + i * 2, z, 2 - i * .7, '#2f6b57'); k.disc(x, 3 + i * 2, z, 1.3 - i * .6, '#eef5fa'); } }
      else if (place === 'desert') { k.box(x, 1, z, x, h + 3, z, '#4e8f5b'); k.box(x + 1, h + 1, z, x + 2, h + 1, z, '#4e8f5b'); k.put(x + 2, h + 2, z, '#5ba268'); k.put(x - 1, h, z, '#4e8f5b'); if (put % 3 === 0) k.put(x, h + 4, z, '#f07f9b'); }
      else if (place === 'moon') { if (put % 2) { k.ring(x, 1, z, 1.6, '#aeacba'); k.put(x, 0, z, '#8b899c'); } else { k.put(x, 1, z, '#8b899c'); k.put(x + 1, 1, z, '#9d9bad'); k.put(x, 2, z, '#7de3d0', 1); } }
      else { const c = ['#ff5f8f', '#ffd35c', '#6fd3c7', '#b18cff'][put % 4]; k.box(x, 1, z, x, h + 1, z, '#fff6ea'); k.ball(x, h + 3, z, 1.5, (a, b, q) => (Math.abs(a) + Math.abs(b)) % 2 ? c : '#fff6ea'); }
    }
    for (let t = 0; t < 60; t++) {   // the small things between
      const a = r() * 6.283, d = R * r() * .9, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d); if (!k.has(x, 0, z) || k.has(x, 1, z) || k.has(x, 2, z) || (Math.abs(x) < 3 && z > 3)) continue;
      if (place === 'meadow') k.put(x, 1, z, ['#ffd96b', '#ff9e8a', '#ffffff', '#6aa257', '#6aa257'][t % 5]); else if (place === 'desert' && t % 4 === 0) k.put(x, 1, z, '#c97a4c'); else if (place === 'sweets' && t % 2) k.put(x, 1, z, ['#ffd35c', '#6fd3c7', '#fff6ea'][t % 3]); else if (place === 'moon' && t % 4 === 0) k.put(x, 1, z, '#a09eae');
    }
  }

  const flag = (k, x, y, z, c, h = 4) => { k.box(x, y, z, x, y + h, z, '#e8e2d0'); k.box(x + 1, y + h - 1, z, x + 3, y + h, z, c); k.put(x + 3, y + h - 1, z, c); };
  const path = (k, c, z0 = 4, z1 = 12) => { for (let z = z0; z <= z1; z++) for (let x = -1; x <= 1; x++) if (k.has(x, 0, z)) k.put(x, 0, z, c[(Math.abs(x * 3 + z * 5)) % c.length]); };
  const stone = (a, b) => (x, y, z) => hash(x + 9, y, z) > .72 ? b : a, LIT = '#ffd98a';

  const THINGS = {
    castle(k) {
      const W = stone('#d9cdb4', '#c8baa0'), roof = '#c8553d'; path(k, ['#c4b18c', '#b7a37e'], 6);
      for (const [x0, z0, x1, z1] of [[-6, -6, 6, -6], [-6, 6, 6, 6], [-6, -6, -6, 6], [6, -6, 6, 6]]) { k.box(x0, 1, z0, x1, 5, z1, W); for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) if ((x + z) % 2 === 0) k.put(x, 6, z, W(x, 6, z)); }
      k.box(-3, 1, -4, 3, 10, 1, W); for (let x = -3; x <= 3; x++) for (let z = -4; z <= 1; z++) if ((x === -3 || x === 3 || z === -4 || z === 1) && (x + z) % 2 === 0) k.put(x, 11, z, W(x, 11, z));
      for (const x of [-2, 0, 2]) { k.put(x, 8, 1, LIT, 1); k.put(x, 9, 1, LIT, 1); } k.put(3, 8, -2, LIT, 1); k.put(3, 9, -2, LIT, 1);
      for (const [x, z, h] of [[-6, 6, 9], [6, 6, 9], [-6, -6, 11], [6, -6, 11]]) { for (let y = 1; y <= h; y++) k.disc(x, y, z, 1.5, W); k.cone(x, h + 1, z, 2.6, 5, roof); k.put(x, h - 1, z + 2 > 7 ? z + 1 : z + 1, LIT, 1); }
      for (let y = 11; y <= 14; y++) k.disc(0, y, -2, 1.7, W); k.cone(0, 15, -2, 2.8, 5, roof); flag(k, 0, 20, -2, '#f6bb83', 2);
      k.box(-1, 1, 6, 1, 3, 6, '#5b3a26'); k.put(0, 4, 6, '#5b3a26'); k.put(-2, 4, 7, LIT, 1); k.put(2, 4, 7, LIT, 1);
    },
    rocket(k) {
      k.disc(0, 1, 0, 6, '#8e959c'); k.ring(0, 1, 0, 6, '#f2c14e'); k.disc(0, 2, 0, 3, '#6d747b');
      for (let y = 5; y <= 17; y++) k.disc(0, y, 0, y > 15 ? 2.6 : 3, (x, _, z) => y === 9 || y === 10 ? '#e4572e' : hash(x, y, z) > .8 ? '#e6e9e6' : '#f7f7f2');
      k.cone(0, 18, 0, 2.6, 6, '#e4572e'); k.put(0, 24, 0, '#ffe08a', 1); k.disc(0, 4, 0, 2.4, '#4a5057'); k.disc(0, 3, 0, 1.6, '#ff9c45', 1);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 0; i < 4; i++) k.box(Math.min(dx * (4 + i), dx * 4), 3, Math.min(dz * (4 + i), dz * 4), Math.max(dx * (4 + i), dx * 4), 9 - i * 2, Math.max(dz * (4 + i), dz * 4), '#e4572e');
      for (const y of [13, 14]) { k.put(0, y, 3, '#8fe0ff', 1); k.put(1, y, 3, '#8fe0ff', 1); k.put(-1, y, 3, '#8fe0ff', 1); } k.put(0, 12, 3, '#3d5a73'); k.put(0, 15, 3, '#3d5a73');
      for (let y = 1; y <= 18; y++) for (const [x, z] of [[-9, -2], [-7, -2], [-9, 0], [-7, 0]]) k.put(x, y, z, y % 4 === 1 ? '#d9583b' : '#b9472e'); for (let y = 4; y <= 18; y += 4) k.box(-9, y, -2, -7, y, 0, '#d9583b'); k.box(-6, 16, -1, -4, 16, -1, '#8e959c'); k.put(-8, 19, -1, '#ff6b57', 1);
    },
    treehouse(k) {
      const B = stone('#7b5636', '#6a482c'), leaf = (x, y, z) => hash(x, y + 5, z) > .66 ? '#6aa257' : hash(x, y, z + 3) > .5 ? '#4d8a4e' : '#5a9854'; path(k, ['#c4b18c', '#b7a37e'], 5);
      for (let y = 1; y <= 13; y++) k.disc(0, y, -1, y < 3 ? 3 : y < 5 ? 2.3 : 1.8, B); for (const [x, z] of [[4, 0], [-4, 0], [0, -5], [2, 3]]) k.put(x, 1, z, B(x, 1, z));
      for (const [x, y, z, r] of [[0, 18, -2, 5], [-6, 15, -3, 3.6], [6, 15, -3, 3.8], [0, 15, -7, 3.8], [3, 21, -2, 3]]) k.ball(x, y, z, r, leaf);
      k.box(-5, 8, 0, 5, 8, 6, '#b98552'); for (let x = -5; x <= 5; x++) { k.put(x, 10, 6, '#94683d'); if (x % 2) k.put(x, 9, 6, '#94683d'); } for (let z = 0; z <= 6; z++) for (const x of [-5, 5]) { k.put(x, 10, z, '#94683d'); if (z % 2) k.put(x, 9, z, '#94683d'); }
      k.box(-3, 9, 0, 3, 13, 4, (x, y, z) => y % 2 ? '#e0a86a' : '#d4995a'); for (let i = 0; i < 4; i++) k.box(-4 + i, 13 + i, -1, 4 - i, 13 + i, 5, '#c8553d');
      k.box(-2, 11, 4, -1, 12, 4, LIT, 1); k.box(1, 9, 4, 2, 11, 4, '#5b3a26'); k.box(3, 11, 1, 3, 12, 2, LIT, 1); for (let y = 1; y <= 8; y++) { k.put(-1, y, 7, '#94683d'); k.put(1, y, 7, '#94683d'); if (y % 2) k.put(0, y, 7, '#b98552'); }
      for (const x of [-5, 5]) { k.put(x, 7, 6, LIT, 1); } for (const [x, z] of [[-5, 1], [5, 1]]) for (let y = 1; y < 8; y++) k.put(x, y, z, '#7b5636');
    },
    lighthouse(k) {
      k.disc(0, 1, 0, 5, stone('#8b9096', '#777d84')); k.disc(0, 2, 0, 4, stone('#8b9096', '#777d84')); path(k, ['#c4b18c', '#b7a37e'], 5);
      for (let y = 3; y <= 17; y++) k.disc(0, y, 0, 3.6 - (y - 3) * .085, Math.floor((y - 3) / 3) % 2 ? '#fdf8ee' : '#d9483b');
      k.disc(0, 18, 0, 4, '#4a5057'); k.ring(0, 19, 0, 4, (x, y, z) => (x + z) % 2 ? '#4a5057' : '#6d747b'); for (let y = 19; y <= 21; y++) k.disc(0, y, 0, 1.6, '#ffe9a8', 1); k.disc(0, 22, 0, 2.6, '#d9483b'); k.disc(0, 23, 0, 1.6, '#d9483b'); k.put(0, 24, 0, '#4a5057');
      k.box(-1, 3, 4, 1, 5, 4, '#fdf8ee'); k.box(0, 3, 4, 0, 5, 4, '#5b3a26'); k.put(0, 9, 3, LIT, 1); k.put(0, 14, 3, LIT, 1);
      k.box(5, 1, -3, 10, 4, 2, '#fdf8ee'); for (let i = 0; i < 4; i++) k.box(5, 5 + i, -4 + i, 10, 5 + i, 3 - i, '#486e57'); k.put(7, 3, 2, LIT, 1); k.put(9, 3, 2, LIT, 1); k.box(9, 7, -2, 9, 9, -2, '#8a5b45');
    },
    ship(k) {
      const H = (x, y, z) => y === 5 ? '#f2c14e' : hash(x, y, z) > .7 ? '#7a4b2c' : '#8c5834';
      for (let y = 1; y <= 6; y++) for (let x = -9; x <= 9; x++) { const w = Math.min(3.4, 1.2 + y * .5) * (1 - Math.pow(Math.max(0, (Math.abs(x) - 5 - y * .25)) / 4.4, 1.6)); for (let z = -3; z <= 3; z++) if (Math.abs(z) <= w && Math.abs(x) <= 6 + y * .55) k.put(x, y, z, H(x, y, z)); }
      k.box(-6, 6, -2, 6, 6, 2, '#c9965c'); k.box(-9, 7, -3, -6, 9, 3, H); k.box(-9, 10, -3, -6, 10, 3, '#c9965c'); for (const z of [-2, 0, 2]) k.put(-9, 8, z, LIT, 1); for (const x of [-4, -1, 2, 5]) k.put(x, 4, 3, '#2b2622');
      for (let i = 0; i < 5; i++) k.put(9 + i, 7 + Math.floor(i / 2), 0, '#7a4b2c'); k.box(0, 7, 0, 0, 22, 0, '#7a4b2c'); k.box(5, 7, 0, 5, 17, 0, '#7a4b2c'); k.disc(0, 19, 0, 1.6, '#7a4b2c');
      for (let y = 9; y <= 17; y++) { const b = y > 10 && y < 17 ? 1 : 0; for (let z = -4; z <= 4; z++) k.put(1 + b, y, z, (y % 4 < 2) ? '#f6efd8' : '#d9483b'); } for (let y = 9; y <= 14; y++) for (let z = -3; z <= 3; z++) k.put(6 + (y > 10 && y < 14 ? 1 : 0), y, z, '#f6efd8');
      for (const [y, z] of [[13, -1], [13, 0], [13, 1], [14, -1], [14, 1], [12, 0], [14, 0]]) k.put(2, y, z, '#2b2622'); k.box(-3, 22, 0, -1, 23, 0, '#2b2622'); k.put(-7, 11, 3, LIT, 1);
      for (let x = -12; x <= 14; x++) for (let z = -7; z <= 7; z++) if (k.has(x, 0, z) && x * x / 130 + z * z / 46 < 1) k.put(x, 0, z, hash(x, 1, z) > .75 ? '#7fd0cf' : '#4fb3bf'); for (const [x, z] of [[-9, 4], [-4, 5], [3, 5], [8, 3], [11, -1]]) if (!k.has(x, 1, z)) k.put(x, 0, z, '#d6f3ee');
    },
    /* ---- the quests' pictures ---- */
    sign(k) {   // 1: a page of your own
      for (const x of [-6, 6]) k.box(x, 1, 0, x, 7, 0, '#6a482c'); k.box(-8, 6, 0, 8, 18, 0, '#3d5a50'); k.box(-7, 7, 1, 7, 17, 1, '#f6efd8'); k.box(-7, 16, 1, 7, 17, 1, '#f6bb83'); for (const [x, c] of [[-6, '#d9483b'], [-4, '#ffd35c'], [-2, '#486e57']]) k.put(x, 17, 1, c);
      const heart = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...']; heart.forEach((r, i) => [...r].forEach((c, j) => c === 'X' && k.put(j - 3, 14 - i, 2, i < 2 && j < 3 && j > 0 ? '#ff9e9e' : '#e4572e'))); k.box(-7, 19, 0, -7, 19, 1, LIT, 1); k.box(0, 19, 0, 0, 19, 1, LIT, 1); k.box(7, 19, 0, 7, 19, 1, LIT, 1);
      k.box(-4, 1, 4, 4, 1, 5, '#b98552'); k.box(-4, 2, 4, 4, 2, 4, '#c9965c');
    },
    arcade(k) {   // 2: a first game
      const S = '#e4572e', D = '#a93c1f'; k.box(-5, 1, -4, 5, 9, 4, S); k.box(-5, 10, -4, 5, 20, 0, S); for (const x of [-5, 5]) { k.box(x, 1, -4, x, 20, 1, D); k.box(x, 1, 2, x, 9, 5, D); k.box(x, 17, 1, x, 20, 4, D); }
      k.box(-4, 17, 1, 4, 20, 3, '#ffd35c', 1); for (const x of [-3, -1, 1, 3]) k.box(x, 18, 4, x, 19, 4, S); k.box(-4, 10, 0, 4, 16, 1, '#14302a'); k.box(-4, 9, 1, 4, 9, 5, '#3a2a4a');
      const px = { '#7de3a0': [[0, 11], [-1, 11], [1, 11], [0, 12]], '#ffd35c': [[-3, 15], [2, 14]], '#ff7d92': [[3, 16], [-1, 14]] }; for (const c in px) for (const [x, y] of px[c]) k.put(x, y, 2, c, 1);
      k.box(-3, 10, 4, -3, 11, 4, '#e8e2d0'); k.put(-3, 12, 4, '#ff4d4d', 1); for (const [x, c] of [[0, '#7de3a0'], [2, '#8fe0ff']]) k.put(x, 10, 4, c, 1); k.box(-2, 3, 5, 2, 5, 5, '#2b2622'); k.put(-1, 4, 5, '#ffd35c', 1); k.put(1, 4, 5, '#ffd35c', 1);
    },
    dials(k) {   // 3: make it yours
      k.box(-9, 1, -3, 9, 14, -2, '#3a4f63'); k.box(-8, 2, -1, 8, 13, -1, '#4b647c');
      [['#ffd35c', 10], ['#7de3a0', 5], ['#ff7d92', 8]].forEach(([c, h], i) => { const x = -6 + i * 4; k.box(x, 3, 0, x, 12, 0, '#1f2d3a'); k.box(x, 3, 0, x, h, 0, c, 1); k.box(x - 1, h, 1, x + 1, h + 1, 2, '#f6efd8'); });
      for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) if (y * y + z * z < 6) k.put(6 + y * 0 + z, 9 + y, 0, '#f6efd8'); k.box(6, 9, 1, 7, 10, 1, '#e4572e'); for (const x of [5, 7]) k.put(x, 4, 0, x === 5 ? '#8fe0ff' : '#ff9c45', 1);
      k.disc(-7, 1, 5, 2, '#e8e2d0'); k.disc(-7, 2, 5, 2, '#e8e2d0'); k.disc(-7, 3, 5, 2, '#b18cff'); k.put(-5, 1, 7, '#b18cff'); k.box(3, 1, 6, 8, 1, 6, '#c9965c'); k.box(1, 1, 6, 2, 1, 6, '#8e959c'); k.put(0, 1, 6, '#ff7d92'); k.put(-1, 1, 6, '#ff7d92');
    },
    bug(k) {   // 4: fix what's broken
      for (let x = -7; x <= 7; x++) for (let y = 0; y <= 7; y++) for (let z = -8; z <= 6; z++) if (x * x / 50 + y * y / 52 + (z + 1) * (z + 1) / 52 <= 1) k.put(x, y + 3, z, x === 0 ? '#2b2622' : '#e4372e');
      for (const [x, y, z] of [[4, 6, 1], [-4, 6, 1], [4, 6, -5], [-4, 6, -5], [6, 3, -2], [-6, 3, -2], [3, 3, 4], [-3, 3, 4]]) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 2; b++) for (let c = -1; c <= 1; c++) if (k.has(x + a, y + b + 1, z + c)) k.put(x + a, y + b + 1, z + c, '#2b2622');
      k.ball(0, 5, 7, 3.2, '#2b2622'); for (const x of [-2, 2]) { k.box(x - (x > 0 ? 0 : 1), 5, 10, x + (x > 0 ? 1 : 0), 7, 10, '#fff'); k.put(x, 6, 11, '#2b2622'); k.put(x, 5, 11, '#2b2622'); k.box(x, 9, 7, x, 11, 7, '#2b2622'); k.put(x * 1.5, 12, 8, '#ffd35c', 1); }
      for (const z of [-5, -1, 3]) for (const s of [-1, 1]) { k.box(Math.min(s * 7, s * 8), 2, z, Math.max(s * 7, s * 8), 3, z, '#2b2622'); k.box(s * 9, 1, z, s * 9, 2, z, '#2b2622'); }
      k.box(5, 1, 9, 5, 1, 9, '#8e959c'); for (let i = 0; i < 6; i++) k.put(5 + i, 1, 9 - i, '#b7bec5'); k.put(4, 1, 11, '#b7bec5'); k.put(3, 1, 10, '#b7bec5'); k.put(4, 1, 10, '#b7bec5');
    },
    boombox(k) {   // 5: make it feel good
      k.box(-11, 1, -3, 11, 11, 2, '#f6bb83'); k.box(-11, 11, -3, 11, 11, 2, '#e4a367'); k.box(-11, 1, 2, 11, 1, 2, '#e4a367'); for (const x of [-7, 7]) { for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const d = a * a + b * b; if (d <= 17) k.put(x + a, 6 + b, 3, d > 9 ? '#2b2622' : d > 2 ? '#5c4b57' : '#ff7d92', d <= 2); } }
      k.box(-2, 6, 3, 2, 9, 3, '#14302a'); [2, 4, 1, 3, 2].forEach((h, i) => k.box(-2 + i, 6, 4, -2 + i, 5 + h, 4, ['#7de3a0', '#ffd35c', '#ff7d92', '#8fe0ff', '#7de3a0'][i], 1)); for (let i = 0; i < 5; i++) k.put(-2 + i, 3, 3, i === 2 ? '#e4572e' : '#f6efd8');
      k.box(-8, 12, 0, -8, 14, 0, '#8e959c'); k.box(8, 12, 0, 8, 14, 0, '#8e959c'); k.box(-8, 15, 0, 8, 15, 0, '#8e959c');
      for (const [x, y, z, c] of [[-5, 19, 0, '#ffd35c'], [5, 21, -1, '#ff7d92'], [0, 23, 0, '#7de3a0']]) { k.put(x, y, z, c, 1); for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, 1], [1, -1], [-1, -1]]) k.put(x + a, y + b, z, c, 1); }
    },
    climb(k) {   // 6: a bigger game
      const G = (x, y, z) => '#7fb069'; const slab = (x0, x1, y, z0 = -2, z1 = 2) => { k.box(x0, y, z0, x1, y, z1, G); k.box(x0, y - 1, z0, x1, y - 1, z1, '#8a6242'); };
      slab(-11, -6, 4); slab(-3, 1, 7); slab(4, 9, 10); slab(-5, 0, 16, -5, -1); for (const [x, y, z] of [[-9, 7, 0], [-7, 7, 0], [-2, 11, 0], [0, 11, 0], [5, 15, 0]]) { k.put(x, y, z, '#ffd35c', 1); k.put(x, y + 1, z, '#ffd35c', 1); }
      flag(k, -4, 17, -3, '#e4572e', 5); k.box(7, 13, -1, 8, 15, 1, '#3f8f62'); k.box(6, 16, -2, 9, 16, 2, '#4ea874'); k.box(-1, 9, -1, -1, 9, 1, '#8e959c'); k.put(-1, 10, 0, '#b7bec5');
      k.box(-10, 5, 0, -9, 7, 1, '#f08a3c'); k.put(-10, 8, 0, '#f08a3c'); k.put(-8, 7, 0, '#fff6ea'); k.put(-9, 8, 0, '#f08a3c'); k.box(-12, 6, 0, -11, 6, 0, '#f08a3c'); for (let y = 1; y <= 2; y++) { k.disc(4, y, 6, 2.4 - y * .6, '#5d9b58'); k.disc(-8, y, 7, 2 - y * .6, '#5d9b58'); }
    },
    shop(k) {   // 7: a site people use
      k.box(-8, 1, -5, 8, 10, 3, (x, y, z) => y === 1 ? '#8b9096' : '#f6efd8'); k.box(-9, 11, -6, 9, 11, 4, '#486e57'); k.box(-8, 12, -5, 8, 12, 3, '#5a8268'); for (let x = -8; x <= 8; x++) for (let i = 0; i < 3; i++) k.put(x, 8 - (i > 1 ? 1 : 0), 4 + i, (x + 8) % 4 < 2 ? '#e4572e' : '#fff6ea');
      k.box(-7, 2, 3, -2, 6, 3, '#ffe2a0', 1); k.box(-7, 4, 4, -2, 4, 4, '#6a482c'); k.box(2, 2, 3, 4, 6, 3, '#6a482c'); k.put(4, 4, 4, '#ffd35c', 1); k.box(6, 3, 3, 7, 6, 3, '#ffe2a0', 1); for (const x of [-6, -4, -3]) k.put(x, 5, 4, ['#ff9fc0', '#8c5834', '#ffd35c'][-x % 3]);
      k.disc(0, 13, 0, 3, '#c98a4b'); k.disc(0, 14, 0, 3, '#c98a4b'); k.disc(0, 15, 0, 4, '#ff9fc0'); k.disc(0, 16, 0, 4, '#ff9fc0'); k.disc(0, 17, 0, 3, '#ffb0cc'); k.disc(0, 18, 0, 2, '#ffc4d9'); k.ball(0, 20, 0, 1, '#e4372e'); for (const [x, z, c] of [[-3, 2, '#ffd35c'], [2, 3, '#8fe0ff'], [3, -1, '#7de3a0'], [0, 4, '#7de3a0']]) k.put(x, 16, z, c);
      k.disc(-7, 1, 8, .4, '#6a482c'); k.disc(-7, 2, 8, .4, '#6a482c'); k.disc(-7, 3, 8, 1.6, '#c9965c'); k.put(-9, 1, 9, '#e4572e'); k.put(-5, 1, 9, '#e4572e');
    },
    obby(k) {   // 9: a Roblox obstacle course
      const C = ['#ff5f5f', '#ff9c45', '#ffd35c', '#6fcf7c', '#4fb3ff', '#8f7bff', '#ff7dc4']; for (let i = 0; i < 14; i++) { const a = i * .78 - 1.2, r = 7.4, x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r), y = 2 + Math.round(i * 1.25); k.box(x - 1, y, z - 1, x + 1, y, z + 1, C[i % 7]); }
      k.box(-2, 1, -2, 2, 1, 2, '#ff6a2b', 1); for (let y = 1; y <= 19; y++) k.disc(0, y, 0, 1.5, y % 4 < 2 ? '#e9ecef' : '#c9ced3'); k.disc(0, 20, 0, 4, '#ffd35c'); k.disc(0, 21, 0, 3, '#fff6ea'); flag(k, 0, 22, 0, '#e4572e', 4);
      k.box(8, 1, 6, 9, 2, 6, '#3d6fd1'); k.box(8, 3, 6, 9, 5, 6, '#46b35a'); k.box(7, 4, 6, 7, 5, 6, '#ffd35c'); k.box(10, 4, 6, 10, 5, 6, '#ffd35c'); k.box(8, 6, 6, 9, 7, 6, '#ffd35c');
    },
    anything(k) {   // the blank bench
      const C = ['#e4572e', '#ffd35c', '#4fb3bf', '#7fb069', '#ff9fc0', '#f6efd8']; let n = 0; const b = (x, y, z, s, c) => k.box(x, y, z, x + s - 1, y + s - 1, z + s - 1, c || C[n++ % 6]);
      b(-7, 1, -3, 5); b(-1, 1, -4, 5); b(5, 1, -2, 4); b(-4, 6, -3, 5); b(2, 6, -3, 4); b(-1, 11, -3, 4); b(-8, 1, 5, 3); b(3, 1, 5, 2); k.box(0, 16, -2, 1, 17, -1, '#ffe08a', 1); k.box(0, 20, -2, 1, 20, -1, '#ffe08a', 1); k.box(-3, 17, -2, -3, 17, -1, '#ffe08a', 1); k.box(4, 17, -2, 4, 17, -1, '#ffe08a', 1);
    },
  };
  THINGS.pad = THINGS.rocket;

  /* ---- what flies past: its own small models, round (0, 0, 0), facing +x; `wing` marks the parts that flap ---- */
  const FLY = {
    dragon(k, w) {
      const G = '#4ea874', B = '#f2d28a'; for (let x = -5; x <= 4; x++) { k.box(x, 0, -1, x, 2, 1, G); k.box(x, -1, -1, x, -1, 1, B); if (x % 2 === 0) k.put(x, 3, 0, '#e4572e'); } for (let i = 0; i < 6; i++) k.put(-6 - i, 1 + Math.floor(i / 2), 0, G); k.put(-12, 4, 0, '#e4572e'); k.put(-12, 3, 0, '#e4572e');
      k.box(5, 1, 0, 6, 4, 0, G); k.box(6, 4, -1, 9, 6, 1, G); k.box(8, 4, -1, 10, 4, 1, B); k.put(8, 6, 2, '#fff'); k.put(8, 6, -2, '#fff'); k.put(6, 7, 1, '#f2d28a'); k.put(6, 7, -1, '#f2d28a'); k.put(11, 4, 0, '#ff9c45', 1); k.put(12, 4, 0, '#ffd35c', 1);
      for (let z = 0; z < 7; z++) for (let x = -3 + Math.floor(z / 3); x <= 3 - Math.floor(z / 2.4); x++) w.put(x, 0, z, x === 3 - Math.floor(z / 2.4) ? '#3c8a5e' : '#e98b5a');
    },
    whale(k, w) {
      for (let x = -8; x <= 7; x++) { const r = 4 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 1.5) / 7.5, 2))) + (x < -4 ? .9 : 0); for (let y = -4; y <= 4; y++) for (let z = -4; z <= 4; z++) if (y * y + z * z <= r * r + .2) k.put(x, y, z, y < -1 ? '#e6eef2' : hash(x, y, z) > .85 ? '#5f8fb3' : '#4a7ba0'); } for (let z = -4; z <= 4; z++) k.box(-10 - (Math.abs(z) > 2 ? 1 : 0), 1, z, -9, 1, z, '#3f6c8f'); for (const z of [-4, 4]) k.put(5, 0, z * .75, '#16212b'); k.put(2, 5, 0, '#dff4ff'); k.put(2, 6, 0, '#dff4ff'); k.put(1, 7, 0, '#dff4ff'); k.put(3, 7, 0, '#dff4ff');
      for (let z = 0; z < 4; z++) w.box(-1, -1, z, 1, -1, z, '#3f6c8f');
    },
    balloon(k) {
      const C = ['#e4572e', '#fff6ea', '#ffd35c', '#fff6ea']; for (let y = -5; y <= 5; y++) { const r = y < -2 ? 5 + (y + 2) * 1.1 : Math.sqrt(Math.max(0, 27 - y * y)); k.disc(0, y + 4, 0, r, (x, _, z) => C[Math.floor((Math.atan2(z, x) + Math.PI) / 6.284 * 11.99) % 4]); } for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(x, -4, z, x, -2, z, '#6a482c'); k.box(-1, -7, -1, 1, -5, 1, '#b98552'); k.put(0, -3, 0, '#ff9c45', 1);
    },
    ufo(k) { k.disc(0, 0, 0, 7, '#aeb6c2'); k.disc(0, 1, 0, 5, '#c9d0da'); k.disc(0, -1, 0, 4, '#8d96a5'); k.ball(0, 3, 0, 2.6, '#8ff0d8', 1); for (let i = 0; i < 8; i++) k.put(Math.cos(i * .785) * 6.6, 0, Math.sin(i * .785) * 6.6, i % 2 ? '#ffd35c' : '#ff7d92', 1); k.disc(0, -2, 0, 1.5, '#d8ffe0', 1); },
  };
  function make(thing, place, o = {}) {
    const m = new Map(), k = kit(m); ground(k, place, o.R || 13); (THINGS[thing] || THINGS.castle)(k, place); plants(k, place, o.R || 13); return m;
  }
  function islet(place, R, seed) { const m = new Map(), k = kit(m); ground(k, place, R, seed); plants(k, place, R + 1, seed); return m; }
  function fly(name) { const a = new Map(), b = new Map(); FLY[name](kit(a), kit(b)); return { body: a, wing: b }; }
  /* the blocks you can see (one side open at least), darker where they sit in a corner */
  function shell(m) {
    const out = [], at = (x, y, z) => m.has(x + ',' + y + ',' + z);
    for (const [key, [c, g]] of m) {
      const [x, y, z] = key.split(',').map(Number); if (at(x + 1, y, z) && at(x - 1, y, z) && at(x, y + 1, z) && at(x, y - 1, z) && at(x, y, z + 1) && at(x, y, z - 1)) continue;
      let n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if ((a || b) && at(x + a, y + 1, z + b)) n++; if (at(x, y + 1, z)) n += 1;
      out.push({ key: key + (g ? 'g' : ''), x, y, z, c, g, dark: g ? 1 : 1 - n * .045 + (hash(x, y, z) - .5) * .07 });
    }
    return out;
  }
  root.BLOCKS = { make, islet, fly, shell, THINGS, PLACES };
})(typeof window === 'undefined' ? globalThis : window);
