/* Fresh Geography figures, topic 10: Resource provision (food and energy). Format: js/fig.js. */
(function (G) {
  'use strict';

  /* ---------- small helpers shared by this file ---------- */
  // a point that moves along a polyline: at(s) for s in 0..1 gives [x, y, segment]
  function track(P) {
    const L = [0];
    for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const T = L[L.length - 1];
    const at = s => {
      const d = (((s % 1) + 1) % 1) * T; let i = 1;
      while (i < L.length - 1 && L[i] < d) i++;
      const k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
      return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k, i - 1];
    };
    at.L = L; at.T = T; return at;
  }
  // an on/off button that stays pressed (uses the kit's pressed style for tool buttons)
  function toggle(f, text, v, cb) {
    const b = f.btn(text, () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); cb(on); });
    b.classList.add('gfig-tool'); b.setAttribute('aria-pressed', String(!!v)); return b;
  }
  // a label (f.label) that can be put inside a group, so it hides with it
  function lab(f, x, y, s, o, p) { const e = f.label(x, y, s, o); if (p) p.appendChild(e); return e; }
  const ell = (f, x, y, rx, ry, a, p) => f.path(`M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`, a, p);
  const col = c => ({ style: 'fill:' + c });
  // a small plant standing at (x, y); o.h height, o.roots root length, o.col leaf colour
  function plant(f, x, y, g, o) {
    o = o || {}; const C = f.C, h = o.h || 34, lc = o.col || C.leaf;
    if (o.roots) { const r = o.roots; f.path(`M${x} ${y}q-6 ${r * 0.5} -10 ${r}M${x} ${y}q2 ${r * 0.6} 0 ${r * 1.05}M${x} ${y}q7 ${r * 0.5} 11 ${r * 0.9}`, { stroke: C.soil2, 'stroke-width': 1.1 }, g); }
    f.line(x, y, x, y - h, { stroke: C.veg2, 'stroke-width': 1.6 }, g);
    const leaf = (y0, d, s) => f.path(`M${x} ${y0}q${8 * d * s} ${-10 * s} ${16 * d * s} ${-4 * s}q${-8 * d * s} ${8 * s} ${-16 * d * s} ${4 * s}Z`, { fill: lc, stroke: C.veg2, 'stroke-width': 0.8 }, g);
    leaf(y - h * 0.4, -1, 1); leaf(y - h * 0.65, 1, 1); leaf(y - h, -1, 0.7); leaf(y - h, 1, 0.7);
  }

  /* =====================  s10-1  ===================== */

  G.def('t10-farm-types', {
    t: 'Classify the farm', k: 'sim', h: 300,
    c: 'Read about each farm, choose its purpose and its type, then press Check. A mixed farm grows crops and keeps animals.',
    draw(f) {
      const C = f.C, HZ = 150;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      const S0 = f.g(); let S = S0;
      const tag = f.text(16, 28, '', { cls: 'sm b halo' });
      const res = f.text(624, 28, '', { cls: 'b halo', al: 'end' });
      /* drawing pieces */
      const ground = c => f.rect(0, HZ, f.W, f.H - HZ, { fill: c || C.land, stroke: 'none' }, S);
      const field = (x, y, w, h, fill, crop, tall) => {
        f.rect(x, y, w, h, { fill, stroke: C.land2, 'stroke-width': 1 }, S);
        let d = ''; const dx = tall ? 14 : 10, hh = tall ? 9 : 5;
        for (let yy = y + 10; yy < y + h; yy += 10) for (let xx = x + 6; xx < x + w - 2; xx += dx) d += `M${xx} ${yy}v-${hh}`;
        f.path(d, { stroke: crop, 'stroke-width': tall ? 1.6 : 1.2 }, S);
      };
      const paddy = (x, y, w, h) => {
        f.rect(x, y, w, h, { fill: '#a9d0d6', stroke: C.land2, 'stroke-width': 1.4 }, S);
        let d = ''; for (let yy = y + 12; yy < y + h; yy += 12) for (let xx = x + 8; xx < x + w - 4; xx += 14) d += `M${xx} ${yy}l-3 -7M${xx} ${yy}v-8M${xx} ${yy}l3 -7`;
        f.path(d, { stroke: C.veg2, 'stroke-width': 1 }, S);
      };
      const hut = (x, y) => { f.rect(x - 18, y - 22, 36, 22, { fill: '#eadfc4', stroke: C.ink2, 'stroke-width': 1 }, S); f.poly([[x - 25, y - 21], [x, y - 40], [x + 25, y - 21]], { fill: C.mud, stroke: C.ink2, 'stroke-width': 1 }, S); f.rect(x - 4, y - 12, 8, 12, { fill: C.soil2, stroke: 'none' }, S); };
      const barn = (x, y) => { f.rect(x - 34, y - 40, 68, 40, { fill: C.clay, stroke: C.ink2, 'stroke-width': 1 }, S); f.poly([[x - 40, y - 39], [x, y - 62], [x + 40, y - 39]], { fill: C.rock2, stroke: C.ink2, 'stroke-width': 1 }, S); f.rect(x - 10, y - 22, 20, 22, { fill: '#7a3b1c', stroke: 'none' }, S); };
      const house = (x, y) => { f.rect(x - 24, y - 26, 48, 26, { fill: '#f1ebdc', stroke: C.ink2, 'stroke-width': 1 }, S); f.poly([[x - 29, y - 25], [x, y - 44], [x + 29, y - 25]], { fill: C.clay, stroke: C.ink2, 'stroke-width': 1 }, S); };
      const silo = (x, y) => { f.rect(x - 10, y - 60, 20, 60, { fill: '#dcd8cf', stroke: C.ink2, 'stroke-width': 1 }, S); f.path(`M${x - 10} ${y - 60}q10 -14 20 0`, { fill: '#c9c4b8', stroke: C.ink2, 'stroke-width': 1 }, S); };
      const tent = (x, y) => { f.poly([[x - 32, y], [x, y - 34], [x + 32, y]], { fill: C.sand, stroke: C.rock2, 'stroke-width': 1.2 }, S); f.line(x, y, x, y - 34, { stroke: C.rock2, 'stroke-width': 1 }, S); };
      const animal = (x, y, k) => {
        const o = { cow: [14, 8, '#f7f4ee'], buffalo: [15, 9, '#6d6a66'], goat: [9, 6, '#a07850'], sheep: [11, 8, '#f6f3ea'] }[k];
        const [w, h, fill] = o, lg = `M${x - w * 0.6} ${y + h * 0.6}v${h + 2}M${x - w * 0.2} ${y + h * 0.7}v${h + 1}M${x + w * 0.3} ${y + h * 0.7}v${h + 1}M${x + w * 0.65} ${y + h * 0.6}v${h + 2}`;
        f.path(lg, { stroke: C.ink2, 'stroke-width': 1.2 }, S);
        ell(f, x, y, w, h, { fill, stroke: C.ink2, 'stroke-width': 1 }, S);
        f.circle(x + w + 2, y - h * 0.5, h * 0.62, { fill: k === 'sheep' ? C.ink2 : fill, stroke: C.ink2, 'stroke-width': 1 }, S);
        if (k === 'cow') ell(f, x - 3, y - 1, 4, 3, { fill: C.ink2, stroke: 'none' }, S);
      };
      const hen = (x, y) => { f.circle(x, y, 5, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1 }, S); f.circle(x + 5, y - 4, 2.6, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1 }, S); f.path(`M${x + 7} ${y - 4}l3 1-3 1`, { fill: C.sun, stroke: 'none' }, S); };
      const person = (x, y, hoe) => {
        f.circle(x, y - 36, 5, { fill: C.ink2, stroke: 'none' }, S);
        f.path(`M${x} ${y - 31}v17M${x} ${y - 14}l-5 14M${x} ${y - 14}l5 14M${x} ${y - 26}l9 7`, { stroke: C.ink2, 'stroke-width': 2 }, S);
        if (hoe) f.path(`M${x + 9} ${y - 19}l12 19m0 0h-7`, { stroke: C.soil2, 'stroke-width': 1.8 }, S);
      };
      const tractor = (x, y) => {
        f.rect(x - 24, y - 26, 34, 14, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1 }, S);
        f.rect(x + 2, y - 42, 18, 30, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.4 }, S);
        f.circle(x + 12, y - 9, 10, { fill: C.ink2, stroke: C.ink, 'stroke-width': 1 }, S); f.circle(x - 18, y - 6, 6, { fill: C.ink2, stroke: C.ink, 'stroke-width': 1 }, S);
      };
      const palm = (x, y, s) => {
        f.path(`M${x} ${y}q${3 * s} ${-20 * s} ${1 * s} ${-40 * s}`, { stroke: C.soil2, 'stroke-width': 3 * s }, S);
        const tx = x + s, ty = y - 40 * s;
        [-1, -0.45, 0.1, 0.6, 1].forEach(a => f.path(`M${tx} ${ty}q${a * 14 * s} ${-12 * s} ${a * 26 * s} ${(Math.abs(a) * 10 - 2) * s}`, { stroke: C.veg2, 'stroke-width': 2.4 * s }, S));
      };
      const lorry = (x, y) => { f.rect(x - 44, y - 30, 52, 24, { fill: '#e2ded5', stroke: C.ink2, 'stroke-width': 1 }, S); f.rect(x + 8, y - 24, 20, 18, { fill: C.cool, stroke: C.ink2, 'stroke-width': 1 }, S); [x - 32, x - 4, x + 18].forEach(w => f.circle(w, y - 5, 6, { fill: C.ink2, stroke: 'none' }, S)); };
      const fence = (x1, x2, y) => { let d = `M${x1} ${y - 8}H${x2}M${x1} ${y - 3}H${x2}`; for (let x = x1; x <= x2; x += 22) d += `M${x} ${y}v-13`; f.path(d, { stroke: C.soil2, 'stroke-width': 1.2 }, S); };
      const sc = (fn, k) => (x, y, ...r) => { const prev = S; S = f.g({ transform: `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})` }, prev); fn(x, y, ...r); S = prev; };
      const HUT = sc(hut, 1.5), BARN = sc(barn, 1.4), HOUSE = sc(house, 1.5), SILO = sc(silo, 1.4), TENT = sc(tent, 1.5), ANIMAL = sc(animal, 1.4), HEN = sc(hen, 1.4), PERSON = sc(person, 1.5), TRACTOR = sc(tractor, 1.5), LORRY = sc(lorry, 1.4);
      const FARMS = [
        { p: 0, t: 0, d: 'A family grows maize and beans on a small plot with hand tools. They eat almost everything they grow.', why: 'the food feeds the family, so it is <b>subsistence</b>; it only grows crops, so it is <b>arable</b>.',
          draw() { ground(); field(170, 176, 300, 90, '#d6c493', C.veg2, true); HUT(90, 184); PERSON(330, 224, true); } },
        { p: 1, t: 1, d: 'A large ranch raises beef cattle on wide grassland and sells them at market.', why: 'the cattle are sold for profit, so it is <b>commercial</b>; it only keeps animals, so it is <b>pastoral</b>.',
          draw() { ground('#c9d79e'); BARN(550, 172); fence(20, 470, 190); [[70, 220], [150, 236], [230, 214], [300, 250], [380, 226], [110, 270], [450, 262], [520, 232], [260, 280]].forEach(q => ANIMAL(q[0], q[1], 'cow')); } },
        { p: 0, t: 2, d: 'A small family farm grows rice and keeps a buffalo and a few chickens to feed the family.', why: 'it is for the family, so it is <b>subsistence</b>; crops and animals together make it <b>mixed</b>.',
          draw() { ground(); paddy(230, 176, 300, 92); HUT(80, 186); ANIMAL(150, 236, 'buffalo'); HEN(60, 228); HEN(84, 246); HEN(44, 258); } },
        { p: 1, t: 0, d: 'Huge fields of wheat are harvested by machines, and the grain is sold to food companies.', why: 'grain grown for sale at a profit is <b>commercial</b>; only crops, so <b>arable</b>.',
          draw() { ground(); field(0, 160, 640, 140, '#ead595', '#b58a2c'); SILO(556, 160); SILO(592, 160); TRACTOR(330, 250); } },
        { p: 0, t: 1, d: 'Nomadic herders move their goats from place to place to find grazing, and live on their milk and meat.', why: 'the animals feed the family, so it is <b>subsistence</b>; only animals, so it is <b>pastoral</b> (<b>nomadic</b> herding).',
          draw() { ground(C.sand); [[120, 260], [80, 220], [190, 230], [250, 270], [300, 214], [160, 284], [350, 250]].forEach(q => ANIMAL(q[0], q[1], 'goat')); TENT(500, 200); PERSON(440, 230, false); } },
        { p: 1, t: 2, d: 'Dairy cows give milk to sell, and the farm grows maize to feed them. Their manure fertilises the fields.', why: 'the milk is sold, so it is <b>commercial</b>; crops and animals on one farm make it <b>mixed</b>, and the manure is <b>feedback</b>.',
          draw() { ground('#c9d79e'); field(330, 170, 300, 112, '#d6c493', C.veg2, true); BARN(90, 176); fence(20, 300, 200); [[60, 236], [140, 262], [210, 232], [260, 272]].forEach(q => ANIMAL(q[0], q[1], 'cow')); TRACTOR(480, 262); } },
        { p: 1, t: 0, d: 'A plantation grows rows of oil palms. Lorries take the fruit to a company that processes it for sale.', why: 'a large plantation selling its crop is <b>commercial</b> and <b>arable</b>.',
          draw() { ground('#d4cf9f'); [[190, 0.7], [232, 0.85], [286, 1]].forEach(([y, s]) => { for (let x = 40 + (s === 0.85 ? 40 : 0); x < 470; x += 80) palm(x, y, s); }); LORRY(570, 284); } },
        { p: 1, t: 1, d: 'Sheep graze steep, cold hillsides where crops will not grow. Their wool and meat are sold.', why: 'they are sold for profit, so it is <b>commercial</b>; only animals, on land too steep and cold for crops, so it is <b>pastoral</b>.',
          draw() { f.path('M0 300 L0 120 Q120 56 240 108 Q340 150 420 96 Q520 44 640 112 L640 300Z', { fill: '#b5c98a', stroke: C.veg2, 'stroke-width': 1.2 }, S); HOUSE(560, 250); [[80, 150], [150, 132], [210, 170], [330, 168], [430, 120], [500, 104], [270, 230], [120, 228]].forEach(q => ANIMAL(q[0], q[1], 'sheep')); } }
      ];
      const PU = ['subsistence', 'commercial'], TY = ['arable', 'pastoral', 'mixed'];
      let i = 0, score = 0, tried = 0, checked = false;
      const pur = f.choice({ l: 'Purpose', o: ['Subsistence', 'Commercial'], v: -1 });
      const typ = f.choice({ l: 'Type', o: ['Arable', 'Pastoral', 'Mixed'], v: -1 });
      f.btn('Check', () => {
        const a = pur.get(), b = typ.get(), F = FARMS[i];
        if (a < 0 || b < 0) { f.out(`${F.d} <b>Choose its purpose and its type first.</b>`); return; }
        const ok = a === F.p && b === F.t;
        if (!checked) { tried++; if (ok) score++; checked = true; }
        f.say(res, ok ? '✓ Right' : '✗ Not quite'); res.setAttribute('style', 'fill:' + (ok ? C.good : C.bad));
        f.out(`${ok ? '<b>Right.</b>' : `<b>Not quite:</b> it is ${PU[F.p]} ${TY[F.t]} farming.`} ${F.why.charAt(0).toUpperCase() + F.why.slice(1)} Score: ${score} of ${tried}.`);
      });
      f.btn('Next farm', () => { i = (i + 1) % FARMS.length; show(); });
      function show() {
        f.clear(S0); FARMS[i].draw(); checked = false;
        f.say(tag, `Farm ${i + 1} of ${FARMS.length}`); f.say(res, '');
        pur.set(-1); typ.set(-1);
        f.out(`${FARMS[i].d} Choose its purpose and type, then press <b>Check</b>.`);
      }
      show();
    }
  });

  G.def('t10-soilless', {
    t: 'Farming without soil', k: 'sim', h: 330,
    c: 'Switch between the three ways of growing plants without soil and follow the water and nutrients.',
    draw(f) {
      const C = f.C;
      f.rect(0, 300, f.W, 30, { fill: '#e8e2d2', stroke: 'none' });
      const gH = f.g(), gA = f.g(), gQ = f.g();
      /* hydroponics */
      f.rect(120, 190, 320, 100, { fill: '#a9d0d6', stroke: C.water2, 'stroke-width': 1.4, rx: 4 }, gH);
      f.rect(112, 178, 336, 12, { fill: '#efe9da', stroke: C.rock2, 'stroke-width': 1 }, gH);
      [160, 220, 280, 340, 400].forEach(x => plant(f, x, 182, gH, { roots: 64, h: 40 }));
      const hTr = track([[140, 272], [420, 272], [420, 210], [140, 210], [140, 272]]), hDots = [];
      for (let k = 0; k < 20; k++) hDots.push(f.circle(0, 0, 2.4, { fill: C.good, stroke: 'none' }, gH));
      lab(f, 400, 140, 'Plants', { at: [462, 128], al: 'start', d: 'they grow quickly, all year, with no soil at all.' }, gH);
      lab(f, 412, 236, 'Roots', { at: [462, 214], al: 'start', d: 'the roots hang straight in the water and take up the nutrients dissolved in it.' }, gH);
      lab(f, 430, 272, 'Nutrient water', { at: [462, 280], al: 'start', d: 'water with plant nutrients dissolved in it, kept moving and topped up.' }, gH);
      /* aeroponics */
      f.rect(120, 190, 320, 100, { fill: '#eef3f3', stroke: C.ink3, 'stroke-width': 1.4, rx: 4 }, gA);
      f.rect(112, 178, 336, 12, { fill: '#efe9da', stroke: C.rock2, 'stroke-width': 1 }, gA);
      [160, 220, 280, 340, 400].forEach(x => plant(f, x, 182, gA, { roots: 70, h: 40 }));
      const NZ = [170, 280, 390], mist = [], R = f.rand(5);
      NZ.forEach(x => f.rect(x - 7, 280, 14, 9, { fill: C.ink3, stroke: 'none' }, gA));
      for (let k = 0; k < 42; k++) mist.push({ n: k % 3, age: R() * 0.9, vx: (R() - 0.5) * 90, vy: 90 + R() * 50, el: f.circle(0, 0, 1.8, { fill: C.water2, stroke: 'none' }, gA) });
      lab(f, 400, 140, 'Plants', { at: [462, 128], al: 'start', d: 'they grow without soil, held up by the board.' }, gA);
      lab(f, 412, 240, 'Roots in air', { at: [462, 214], al: 'start', d: 'the roots hang in the air inside a closed box.' }, gA);
      lab(f, 390, 280, 'Mist sprayers', { at: [462, 280], al: 'start', d: 'they spray the roots with a fine mist of water and nutrients, which uses even less water than hydroponics.' }, gA);
      /* aquaponics */
      const pipe = (d, c) => { f.path(d, { stroke: C.ink3, 'stroke-width': 8 }, gQ); f.path(d, { stroke: c, 'stroke-width': 4.5 }, gQ); };
      pipe('M225 205 V100 H590 V152', '#e9e3d0'); pipe('M340 184 V222 H250', '#e9e3d0');
      f.rect(30, 200, 220, 100, { fill: '#a9d0d6', stroke: C.water2, 'stroke-width': 1.4, rx: 4 }, gQ);
      f.line(330, 185, 330, 300, { stroke: C.rock2, 'stroke-width': 3 }, gQ); f.line(590, 185, 590, 300, { stroke: C.rock2, 'stroke-width': 3 }, gQ);
      f.rect(320, 150, 280, 35, { fill: '#cdbf9f', stroke: C.rock2, 'stroke-width': 1.2, rx: 3 }, gQ);
      [365, 420, 475, 530, 580].forEach(x => plant(f, x, 154, gQ, { roots: 24, h: 40 }));
      f.rect(206, 140, 38, 26, { fill: C.slate, stroke: C.ink2, 'stroke-width': 1, rx: 4 }, gQ);
      const fish = [];
      for (let k = 0; k < 4; k++) { const g = f.g({}, gQ); f.path('M-11 0 Q0 -7 10 0 Q0 7 -11 0Z M-11 0 L-18 -6 L-18 6Z', { fill: C.hot, stroke: C.clay, 'stroke-width': 1 }, g); fish.push({ g, x: 60 + k * 45, y: 228 + (k % 2) * 30 + k * 4, v: 18 + k * 6, d: k % 2 ? -1 : 1 }); }
      const qTr = track([[225, 205], [225, 100], [590, 100], [590, 168], [340, 168], [340, 222], [250, 222]]), qDots = [];
      const bedEnd = qTr.L[4] / qTr.T;
      for (let k = 0; k < 26; k++) qDots.push(f.circle(0, 0, 2.6, { stroke: 'none' }, gQ));
      lab(f, 140, 304, 'Fish tank', { dot: false, d: 'fish are farmed in the tank; their waste makes the water rich in nutrients.' }, gQ);
      lab(f, 460, 304, 'Grow bed', { dot: false, d: 'plants grow without soil; their roots take the nutrients out of the water.' }, gQ);
      lab(f, 410, 100, 'Fish waste', { at: [410, 74], d: 'water rich in nutrients from fish waste is pumped up to the plants.' }, gQ);
      lab(f, 295, 222, 'Clean water', { at: [295, 262], d: 'the plants have cleaned the water, which flows back to the fish.' }, gQ);
      lab(f, 206, 153, 'Pump', { at: [150, 153], al: 'end', d: 'moves the water round the loop.' }, gQ);
      const TXT = [
        '<b>Hydroponics</b>: the roots hang in water with dissolved nutrients, so no soil is needed. High yields all year with little water, but it needs investment, energy and skills.',
        '<b>Aeroponics</b>: the roots hang in the air and are sprayed with a mist of water and nutrients. It uses even less water than hydroponics.',
        '<b>Aquaponics</b>: fish farming plus hydroponics. Waste from the fish feeds the plants, and the plants clean the water, which goes back to the fish.'
      ];
      let mode = 0;
      const G3 = [gH, gA, gQ];
      const show = m => { mode = m; G3.forEach((g, k) => f.set(g, { display: k === m ? null : 'none' })); f.out(TXT[m]); };
      f.choice({ l: 'System', o: ['Hydroponics', 'Aeroponics', 'Aquaponics'], v: 0, on: show });
      show(0);
      f.loop((t, dt) => {
        if (mode === 0) hDots.forEach((d, k) => { const p = hTr(k / hDots.length + t * 0.04); f.set(d, { cx: p[0].toFixed(1), cy: (p[1] + Math.sin(t * 2 + k) * 3).toFixed(1) }); });
        else if (mode === 1) mist.forEach(m => { m.age += dt; if (m.age > 0.9) { m.age = 0; m.vx = (R() - 0.5) * 90; } f.set(m.el, { cx: (NZ[m.n] + m.vx * m.age).toFixed(1), cy: (280 - m.vy * m.age + 40 * m.age * m.age).toFixed(1), opacity: (1 - m.age / 0.9).toFixed(2) }); });
        else {
          qDots.forEach((d, k) => { const s = (k / qDots.length + t * 0.05) % 1, p = qTr(s); f.set(d, { cx: p[0].toFixed(1), cy: p[1].toFixed(1), fill: s < bedEnd - 0.12 ? '#8a6a2f' : C.water2 }); });
          fish.forEach(F => { F.x += F.v * F.d * dt; if (F.x > 228) F.d = -1; if (F.x < 52) F.d = 1; F.g.setAttribute('transform', `translate(${F.x.toFixed(1)} ${(F.y + Math.sin(t * 1.5 + F.v) * 4).toFixed(1)}) scale(${F.d} 1)`); });
        }
      });
    }
  });

  G.def('t10-farm-system', {
    t: 'The farm as a system', k: 'dia', h: 392,
    c: 'Inputs go into the farm, processes turn them into outputs, and some outputs are fed back in. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, box = (x, y, w, h, fill) => f.rect(x, y, w, h, { fill, stroke: C.line, 'stroke-width': 1, rx: 10 });
      box(10, 44, 205, 122, '#e6eed6'); box(10, 176, 205, 160, '#f3e7d5');
      box(250, 44, 150, 292, '#e3eeee');
      box(435, 44, 195, 122, '#e6eed6'); box(435, 176, 195, 160, '#f5e0da');
      f.arrow(219, 190, 246, 190, { stroke: C.ink2, 'stroke-width': 2.2 });
      f.arrow(404, 190, 431, 190, { stroke: C.ink2, 'stroke-width': 2.2 });
      f.arrowPath('M532 338 V364 H112 V342', { stroke: C.good, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      const items = (x, y, list, x2, dy) => list.forEach((s, i) => f.text(x2 && i % 2 ? x2 : x, y + (x2 ? Math.floor(i / 2) : i) * (dy || 28), s, { cls: 'sm' }));
      items(22, 102, ['Climate', 'Soil', 'Relief', 'Water'], 126);
      items(22, 232, ['Labour', 'Capital', 'Machinery', 'Seeds', 'Fertiliser', 'Feed', 'Energy', 'Subsidies'], 126);
      items(268, 84, ['Ploughing', 'Sowing', 'Irrigating', 'Weeding', 'Spraying', 'Harvesting', 'Milking', 'Rearing'], 0, 30);
      items(447, 102, ['Crops', 'Meat', 'Milk', 'Eggs', 'Wool', 'Profit'], 540, 26);
      items(447, 236, ['Waste', 'Run-off', 'Soil erosion']);
      lab(f, 112, 16, 'Inputs', { dot: false, cls: 'lg b', d: 'everything that goes into the farm: physical inputs from nature and human inputs from people.' });
      lab(f, 325, 16, 'Processes', { dot: false, cls: 'lg b', d: 'the work done on the farm to turn inputs into outputs, such as ploughing, sowing, harvesting and milking.' });
      lab(f, 532, 16, 'Outputs', { dot: false, cls: 'lg b', d: 'what the farm produces, wanted and unwanted.' });
      lab(f, 22, 68, 'Physical', { dot: false, al: 'start', cls: 'b', d: 'natural inputs: climate (sunshine, rainfall, temperature), soil, relief (slope and height) and water.' });
      lab(f, 22, 200, 'Human', { dot: false, al: 'start', cls: 'b', d: 'inputs from people: labour, money (capital), machinery, seeds, fertilisers, pesticides, feed, energy, buildings, and government policies and subsidies.' });
      lab(f, 447, 68, 'Products', { dot: false, al: 'start', cls: 'b', d: 'crops, meat, milk, eggs and wool, and the profit from selling them.' });
      lab(f, 447, 202, 'Unwanted', { dot: false, al: 'start', cls: 'b', d: 'outputs nobody wants: waste, fertiliser run-off into rivers, and soil erosion.' });
      lab(f, 322, 362, 'Feedback', { dot: false, d: 'outputs used again as inputs: manure as fertiliser, seeds saved for next year, and profit reinvested.' });
    }
  });

  /* =====================  s10-2  ===================== */

  G.def('t10-food-balance', {
    t: 'Food supply and demand', k: 'sim', h: 360,
    c: 'Set how fast the population grows and switch the factors on and off. Where demand runs ahead of supply, food runs short and prices rise. The numbers come from a simple model, not real data.',
    draw(f) {
      const C = f.C, x0 = 62, x1 = 530, y0 = 296, y1 = 50, T = 30, LO = 50, HI = 300;
      const X = t => x0 + (x1 - x0) * t / T, Y = v => y0 - (y0 - y1) * (v - LO) / (HI - LO);
      for (let v = LO; v <= HI; v += 50) { f.line(x0, Y(v), x1, Y(v), { stroke: C.faint, 'stroke-width': 1 }); f.text(x0 - 8, Y(v) + 4, String(v), { cls: 'sm mute', al: 'end' }); }
      for (let t = 0; t <= T; t += 10) f.text(X(t), y0 + 20, String(t), { cls: 'sm mute', al: 'middle' });
      f.line(x0, y1 - 6, x0, y0, {}); f.line(x0, y0, x1, y0, {});
      f.text(x0, y1 - 22, 'Food index (100 = just enough now)', { cls: 'sm b' });
      f.text((x0 + x1) / 2, y0 + 44, 'Years from now', { cls: 'sm', al: 'middle' });
      const gap = f.path('', { stroke: 'none' });
      const dem = f.path('', { stroke: C.warm, 'stroke-width': 3 }), sup = f.path('', { stroke: C.good, 'stroke-width': 3 });
      const dl = f.text(x1 + 8, 0, 'Demand', Object.assign({ cls: 'sm b halo' }, col(C.warm))), sl = f.text(x1 + 8, 0, 'Supply', Object.assign({ cls: 'sm b halo' }, col(C.good)));
      const gapT = f.text(X(22), 0, '', { cls: 'sm b halo', al: 'middle' });
      const st = { p: 1.5, diet: true, tech: true, ero: false, cli: false, bio: false };
      f.slider({ l: 'Population growth', min: 0, max: 3, step: 0.5, v: 1.5, u: '% a year', on: v => { st.p = v; upd(); } });
      toggle(f, 'Richer diets', true, v => { st.diet = v; upd(); });
      toggle(f, 'New farm technology', true, v => { st.tech = v; upd(); });
      toggle(f, 'Soil erosion', false, v => { st.ero = v; upd(); });
      toggle(f, 'Climate change', false, v => { st.cli = v; upd(); });
      toggle(f, 'Biofuel crops', false, v => { st.bio = v; upd(); });
      function upd() {
        const g = 0.010 + (st.tech ? 0.012 : 0) - (st.ero ? 0.004 : 0) - (st.cli ? 0.005 : 0) - (st.bio ? 0.003 : 0);
        const D = t => 100 * Math.pow(1 + st.p / 100, t) * (st.diet ? 1 + 0.004 * t : 1), S = t => 100 * Math.pow(1 + g, t);
        const ts = []; for (let t = 0; t <= T; t += 1) ts.push(t);
        const pd = ts.map(t => [X(t), Y(D(t))]), ps = ts.map(t => [X(t), Y(S(t))]);
        const d = P => 'M' + P.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
        dem.setAttribute('d', d(pd)); sup.setAttribute('d', d(ps));
        const dE = D(T), sE = S(T), short = dE > sE;
        gap.setAttribute('d', d(ps) + 'L' + pd.slice().reverse().map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z');
        gap.setAttribute('fill', short ? 'rgba(207,67,56,.16)' : 'rgba(22,147,90,.14)');
        let yd = Y(dE) + 4, ys = Y(sE) + 4;
        if (Math.abs(yd - ys) < 28) { const m = (yd + ys) / 2, s = yd <= ys ? -1 : 1; yd = m + s * 14; ys = m - s * 14; }
        f.set(dl, { y: yd.toFixed(1) }); f.set(sl, { y: ys.toFixed(1) });
        const gy = (Y(D(22)) + Y(S(22))) / 2 + 5, room = Math.abs(Y(D(22)) - Y(S(22)));
        f.say(gapT, room > 26 ? (short ? 'Shortage' : 'Surplus') : ''); f.set(gapT, { y: gy.toFixed(1), style: 'fill:' + (short ? C.bad : C.good) });
        const why = [];
        if (st.diet) why.push('richer diets with more meat need much more land, water and grain');
        if (!st.tech) why.push('without new technology (high-yielding seeds, irrigation, machinery) yields grow slowly');
        const lim = [st.ero && 'soil erosion', st.cli && 'climate change', st.bio && 'land used for biofuels'].filter(Boolean);
        if (lim.length) why.push(lim.join(', ').replace(/, ([^,]*)$/, ' and $1') + ' hold' + (lim.length === 1 ? 's' : '') + ' production back');
        const r = sE / dE;
        f.out(`After 30 years demand is <b>${f.fx(dE)}</b> and supply <b>${f.fx(sE)}</b>. ` +
          (r >= 1.03 ? 'Supply keeps ahead, so food stays affordable.' : r >= 0.97 ? 'Supply only just keeps up: a drought or price rise would cause shortages.' : '<b>Demand outruns supply</b>: food runs short, prices rise and the poorest face <b>food insecurity</b>.') +
          (why.length ? ' ' + why.join('; ').replace(/^./, c => c.toUpperCase()) + '.' : ''));
      }
      upd();
    }
  });

  G.def('t10-increase-supply', {
    t: 'Ways to grow more food', k: 'dia', h: 370,
    c: 'Each label is one way to increase the food supply, and each has a cost. Tap a label, or press Hide labels and name them.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, 176, { fill: C.sky, stroke: 'none' });
      f.rect(0, 172, f.W, 198, { fill: C.land, stroke: 'none' });
      /* hill with terraces */
      f.path('M0 176 L0 92 Q60 66 120 92 H139 V108 H158 V124 H177 V140 H196 V156 H215 V176Z', { fill: '#c9bd95', stroke: 'none' });
      f.path('M120 92 H139 V108 H158 V124 H177 V140 H196 V156 H215 V172', { stroke: C.rock2, 'stroke-width': 1.6 });
      let tr = ''; [[120, 92], [139, 108], [158, 124], [177, 140], [196, 156]].forEach(([x, y]) => { for (let k = 3; k < 19; k += 5) tr += `M${x + k} ${y}v-5`; });
      f.path(tr, { stroke: C.veg2, 'stroke-width': 1.3 });
      /* forest, partly cleared */
      [[520, 140], [548, 128], [576, 138], [604, 126], [630, 140], [560, 156], [600, 158], [636, 162]].forEach(([x, y]) => { f.line(x, y + 10, x, y + 22, { stroke: C.soil2, 'stroke-width': 2 }); f.circle(x, y, 14, { fill: C.leaf, stroke: C.veg2, 'stroke-width': 1 }); });
      f.path('M440 176 Q470 168 520 178 L516 196 Q470 200 436 192Z', { fill: '#d7c49a', stroke: 'none' });
      [[458, 184], [480, 188], [500, 182]].forEach(([x, y]) => f.rect(x - 3, y - 7, 6, 7, { fill: C.soil2, stroke: 'none' }));
      /* river and canal */
      f.path(f.smooth([[300, 172], [272, 226], [214, 290], [176, 370]]), { stroke: C.water2, 'stroke-width': 6 });
      f.path('M276 218 H330 V196 H500', { stroke: C.water, 'stroke-width': 3.5 });
      /* field of high-yielding crops */
      f.rect(330, 198, 170, 58, { fill: '#d8c79a', stroke: C.land2, 'stroke-width': 1 });
      let cr = ''; for (let y = 210; y < 256; y += 10) for (let x = 336; x < 498; x += 9) cr += `M${x} ${y}v-7`;
      f.path(cr, { stroke: C.veg2, 'stroke-width': 1.4 });
      /* fish pond */
      ell(f, 86, 286, 62, 24, { fill: C.water, stroke: C.water2, 'stroke-width': 1.2 });
      [[66, 282], [96, 292], [110, 278]].forEach(([x, y]) => f.path(`M${x - 6} ${y}q6 -4 12 0q-6 4 -12 0Zm0 0l-4 -3v6z`, { fill: C.hot, stroke: 'none' }));
      /* tractor */
      f.rect(266, 296, 34, 14, { fill: C.warm, stroke: C.ink2, 'stroke-width': 1 }); f.rect(292, 280, 18, 30, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.4 });
      f.circle(302, 313, 10, { fill: C.ink2, stroke: 'none' }); f.circle(272, 316, 6, { fill: C.ink2, stroke: 'none' });
      /* grain store */
      f.rect(420, 268, 22, 52, { fill: '#dcd8cf', stroke: C.ink2, 'stroke-width': 1 }); f.path('M420 268 q11 -14 22 0', { fill: '#c9c4b8', stroke: C.ink2, 'stroke-width': 1 });
      f.rect(444, 288, 30, 32, { fill: '#e8e3d8', stroke: C.ink2, 'stroke-width': 1 });
      /* greenhouse */
      f.path('M520 312 V276 L560 254 L600 276 V312Z', { fill: '#e4f1f1', stroke: C.ink3, 'stroke-width': 1.4 });
      f.path('M540 312 V265 M560 312 V254 M580 312 V265 M520 294 H600', { stroke: C.ink3, 'stroke-width': 0.9 });
      [532, 552, 572, 592].forEach(x => f.path(`M${x} 310 v-10 m0 4 l-4 -4 m4 2 l4 -4`, { stroke: C.leaf, 'stroke-width': 1.4 }));
      lab(f, 160, 124, 'Terraces', { at: [16, 40], al: 'start', d: 'steps cut into a slope bring new land into farming and hold soil and water; they take a lot of work to build.' });
      lab(f, 415, 228, 'HYV seeds', { at: [396, 70], d: 'high-yielding varieties of rice and wheat, used with fertilisers and pesticides (the Green Revolution). GM crops can also resist pests or drought.' });
      lab(f, 480, 186, 'Cleared forest', { at: [630, 40], al: 'end', d: 'bringing new land into farming raises output, but destroys habitats and can cause soil erosion.' });
      lab(f, 300, 218, 'Irrigation', { at: [262, 128], d: 'water from rivers, reservoirs or wells lets crops grow in dry seasons, with more than one harvest a year; it can lower water tables and cause salinisation.' });
      lab(f, 70, 290, 'Fish farm', { at: [16, 346], al: 'start', d: 'aquaculture: farming fish and other water animals produces food in a small space.' });
      lab(f, 286, 300, 'Machinery', { at: [250, 340], d: 'mechanisation lets one farmer work more land and raises yields, but is costly and can cause rural unemployment.' });
      lab(f, 446, 290, 'Grain store', { at: [402, 340], d: 'better storage, transport and refrigeration cut the food lost or wasted between farm and plate.' });
      lab(f, 560, 280, 'Greenhouse', { at: [630, 346], al: 'end', d: 'hydroponics, aeroponics and vertical farms grow food all year in small spaces with little water.' });
    }
  });

  /* =====================  s10-3  ===================== */

  G.def('t10-famine-factors', {
    t: 'From shortage to famine', k: 'sim', h: 320,
    c: 'Switch natural and human factors on and off and watch the food supply. One factor causes a shortage; natural and human factors together do the most harm. A simple model, not real data.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, 160, { fill: C.sky, stroke: 'none' });
      f.rect(0, 156, f.W, 94, { fill: C.land, stroke: 'none' });
      const sun = f.circle(60, 46, 16, { fill: C.sun, stroke: 'none' });
      const cloud = f.path('M110 78 q4 -20 26 -14 q12 -18 32 -4 q22 -2 20 18 z', { fill: '#fff', stroke: C.line, 'stroke-width': 1 });
      /* field */
      const fieldR = f.rect(20, 168, 200, 62, { fill: '#cdb88a', stroke: C.land2, 'stroke-width': 1 });
      const cracks = f.path('M34 180 l14 10 l-6 12 M80 176 l-8 14 l12 10 M126 196 l16 -8 l6 14 M170 182 l-10 12 l14 12 M196 210 l-12 10', { stroke: C.soil2, 'stroke-width': 1 });
      const crops = f.g();
      /* locusts */
      const loc = [], R = f.rand(11);
      for (let k = 0; k < 24; k++) loc.push({ a: R() * 6.3, r: 20 + R() * 60, s: 0.8 + R() * 1.2, el: ell(f, 0, 0, 3, 1.6, { fill: '#6b5a2a', stroke: 'none' }) });
      /* road */
      f.line(220, 204, 440, 204, { stroke: C.road, 'stroke-width': 9, 'stroke-linecap': 'butt' });
      f.line(222, 204, 438, 204, { stroke: '#fff', 'stroke-width': 1, 'stroke-dasharray': '8 8' });
      const holes = f.g(); [[262, 206], [306, 202], [394, 205]].forEach(([x, y]) => ell(f, x, y, 7, 3, { fill: C.soil2, stroke: 'none' }, holes));
      const block = f.g(); f.rect(316, 186, 20, 30, { fill: '#fff', stroke: C.bad, 'stroke-width': 2 }, block); f.path('M318 188 L334 214 M334 188 L318 214', { stroke: C.bad, 'stroke-width': 2.4 }, block);
      /* home and food store */
      f.rect(470, 172, 60, 40, { fill: '#f1ebdc', stroke: C.ink2, 'stroke-width': 1 }); f.poly([[464, 173], [500, 148], [536, 173]], { fill: C.clay, stroke: C.ink2, 'stroke-width': 1 });
      f.rect(492, 192, 14, 20, { fill: C.soil2, stroke: 'none' });
      f.rect(560, 116, 24, 96, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      const store = f.rect(561, 116, 22, 96, { fill: C.sand, stroke: 'none' });
      f.text(120, 248, 'Field', { cls: 'sm mute', al: 'middle' }); f.text(330, 236, 'Road to market', { cls: 'sm mute', al: 'middle' }); f.text(572, 236, 'Food store', { cls: 'sm mute', al: 'middle' });
      /* meter */
      const SEG = [['Secure', C.good], ['Stressed', '#e2b33c'], ['Crisis', C.hot], ['Famine', C.bad]];
      SEG.forEach(([n, c], k) => { f.rect(40 + k * 140, 270, 140, 12, { fill: c, stroke: '#fff', 'stroke-width': 1 }); f.text(110 + k * 140, 304, n, { cls: 'sm b', al: 'middle' }); });
      const ptr = f.path('M0 266 l-8 -12 h16z', { fill: C.ink, stroke: 'none' });
      const st = { dr: false, pe: false, pov: false, con: false, road: false };
      toggle(f, 'Drought', false, v => { st.dr = v; upd(); });
      toggle(f, 'Locusts', false, v => { st.pe = v; upd(); });
      toggle(f, 'Poverty', false, v => { st.pov = v; upd(); });
      toggle(f, 'Conflict', false, v => { st.con = v; upd(); });
      toggle(f, 'Poor roads and storage', false, v => { st.road = v; upd(); });
      const B = [0, 1, 2.6, 4.6, 7.2];
      function upd() {
        const nat = st.dr || st.pe, hum = st.pov || st.con || st.road;
        const s = (st.dr ? 1.6 : 0) + (st.pe ? 1 : 0) + (st.pov ? 1.2 : 0) + (st.con ? 1.6 : 0) + (st.road ? 0.8 : 0) + (nat && hum ? 1 : 0);
        let lv = 0; while (lv < 3 && s >= B[lv + 1]) lv++;
        const px = s === 0 ? 70 : 40 + lv * 140 + 140 * f.clamp((s - B[lv]) / (B[lv + 1] - B[lv]), 0.15, 0.85);
        ptr.setAttribute('transform', `translate(${Math.min(596, px).toFixed(1)} 0)`);
        const food = 1 - s / 7.2; f.set(store, { y: (116 + 96 * (1 - food)).toFixed(1), height: (96 * food).toFixed(1) });
        f.set(sun, { r: st.dr ? 26 : 16 }); f.set(cloud, { display: st.dr ? 'none' : null }); f.set(cracks, { display: st.dr ? null : 'none' });
        f.set(fieldR, { fill: st.dr ? '#dcc7a0' : '#cdb88a' });
        f.set(holes, { display: st.road ? null : 'none' }); f.set(block, { display: st.con ? null : 'none' });
        const health = 1 - (st.dr ? 0.55 : 0) - (st.pe ? 0.3 : 0) - (st.con ? 0.15 : 0);
        f.clear(crops);
        for (let k = 0; k < 11; k++) { const x = 36 + k * 17.5, h = 10 + 22 * health, c = health > 0.7 ? C.leaf : health > 0.35 ? '#a5a14f' : '#b59a5a'; f.line(x, 222, x, 222 - h, { stroke: c, 'stroke-width': 1.6 }, crops); f.path(`M${x} ${222 - h * 0.6}q-6 -6 -10 -2M${x} ${222 - h * 0.8}q6 -6 10 -2`, { stroke: c, 'stroke-width': 1.4 }, crops); }
        const why = [];
        if (st.dr) why.push('drought makes the harvest fail');
        if (st.pe) why.push('locusts eat the crops');
        if (st.pov) why.push('poor families cannot buy seed, fertiliser or food when prices rise');
        if (st.con) why.push('conflict destroys crops and blocks trade and help');
        if (st.road) why.push('poor roads and storage mean food is lost or cannot reach people');
        const name = SEG[lv][0];
        f.out(!why.length ? '<b>Secure.</b> Good harvests, money to buy food and open roads give <b>food security</b>.' :
          `<b>${name}.</b> ${why.join('; ').replace(/^./, c => c.toUpperCase())}.` + (nat && hum ? ' Natural and human factors together turn a shortage into ' + (lv === 3 ? '<b>famine</b>.' : 'a far worse one.') : nat ? ' Families with money and open roads can still buy food from elsewhere.' : ''));
      }
      upd();
      f.loop(t => {
        loc.forEach(L => { const a = L.a + t * L.s; f.set(L.el, { transform: `translate(${(120 + Math.cos(a) * L.r).toFixed(1)} ${(150 + Math.sin(a * 1.3) * L.r * 0.35).toFixed(1)})`, opacity: st.pe ? 1 : 0 }); });
      });
    }
  });

  G.def('t10-stone-lines', {
    t: 'Stone lines and zai pits on a slope', k: 'sim', h: 300,
    c: 'Compare a bare slope with stone lines and with zai pits in heavy rain. Watch where the run-off and soil go. The bars come from a simple model.',
    draw(f) {
      const C = f.C, P = x => 110 + x * 0.22;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.path(`M0 ${P(0)} L640 ${P(640)} L640 300 L0 300Z`, { fill: C.land2, stroke: 'none' });
      f.path(`M0 ${P(0)} L640 ${P(640)} L640 ${P(640) + 12} L0 ${P(0) + 12}Z`, { fill: C.soil, stroke: 'none' });
      f.line(0, P(0), 640, P(640), { stroke: C.soil2, 'stroke-width': 1.4 });
      const BAR = [[160, 320, 480], [100, 180, 260, 340, 420, 500, 580]];
      const g0 = f.g(), g1 = f.g(), g2 = f.g();
      /* bare */
      [70, 230, 380, 540].forEach(x => plant(f, x, P(x) + 2, g0, { h: 14, col: '#b9b46a' }));
      lab(f, 420, P(420) - 4, 'Run-off', { at: [400, 120], d: 'rain that flows over the surface instead of soaking in.' }, g0);
      lab(f, 560, P(560) + 6, 'Topsoil', { at: [560, 160], d: 'the fertile top layer of soil, washed away by run-off: soil erosion.' }, g0);
      /* stone lines */
      BAR[0].forEach(x => {
        f.poly([[x - 64, P(x - 64)], [x - 2, P(x) - 11], [x - 2, P(x)]], { fill: C.soil, stroke: C.soil2, 'stroke-width': 1 }, g1);
        [[x + 3, P(x) - 5, 6.5], [x + 14, P(x + 14) - 5, 6], [x + 8, P(x) - 15, 5.5]].forEach(([a, b, r]) => f.circle(a, b, r, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1 }, g1));
        plant(f, x - 26, P(x) - 5, g1, { h: 26 }); plant(f, x - 50, P(x - 40), g1, { h: 22 });
      });
      lab(f, 328, P(328) - 15, 'Stone line', { at: [328, 132], d: 'a line of stones along the contour that slows run-off so the water soaks in.' }, g1);
      lab(f, 450, P(450) - 2, 'Trapped soil', { at: [470, 166], d: 'soil carried by run-off is caught behind the stones and builds up there.' }, g1);
      /* zai pits */
      BAR[1].forEach(x => {
        f.path(`M${x - 17} ${P(x - 17)} Q${x} ${P(x) + 26} ${x + 17} ${P(x + 17)}Z`, { fill: C.soil2, stroke: C.ink2, 'stroke-width': 0.8 }, g2);
        plant(f, x, P(x) + 8, g2, { h: 26 });
      });
      lab(f, 420, P(420) + 6, 'Zai pit', { at: [420, 146], d: 'a small pit dug around each plant that catches rain and holds nutrients.' }, g2);
      lab(f, 505, P(505) + 8, 'Manure', { at: [566, 176], d: 'manure or compost in the pit feeds the plant and improves the soil.' }, g2);
      /* meters */
      f.text(16, 30, 'Rain soaking in', { cls: 'sm halo' }); f.text(16, 56, 'Soil washed away', { cls: 'sm halo' });
      f.rect(184, 19, 150, 13, { fill: '#fff', stroke: C.line, 'stroke-width': 1 }); f.rect(184, 45, 150, 13, { fill: '#fff', stroke: C.line, 'stroke-width': 1 });
      const mIn = f.rect(184, 19, 0, 13, { fill: C.water2, stroke: 'none' }), mOut = f.rect(184, 45, 0, 13, { fill: C.soil2, stroke: 'none' });
      /* rain, run-off, soil */
      const R = f.rand(3), rain = [], run = [], sed = [];
      for (let k = 0; k < 34; k++) rain.push({ x: R() * 640, y: R() * 260, el: f.line(0, 0, 0, 0, { stroke: C.water2, 'stroke-width': 1.2 }) });
      for (let k = 0; k < 26; k++) run.push({ x: R() * 600, t: 0, stop: 0, el: f.circle(0, 0, 2.3, { fill: C.water2, stroke: 'none' }) });
      for (let k = 0; k < 14; k++) sed.push({ x: R() * 600, t: 0, stop: 0, el: f.circle(0, 0, 2.1, { fill: C.soil2, stroke: 'none' }) });
      let mode = 0, aIn = 0.3, aOut = 0.85;
      const nextStop = x => mode === 0 ? 700 : (BAR[mode - 1].find(b => b > x + 4) || 700) - (mode === 1 ? 4 : 0);
      [...run, ...sed].forEach(p => { p.stop = nextStop(p.x); });
      const TGT = [[0.3, 0.85], [0.65, 0.2], [0.75, 0.22]];
      const TXT = [
        'On a <b>bare slope</b> heavy rain runs straight off, carrying <b>topsoil</b> with it: <b>soil erosion</b>. Little water soaks in for crops.',
        '<b>Stone lines</b> along the contours slow the <b>run-off</b>, so water soaks in and soil is trapped behind them. Cheap, local stones and labour make them <b>sustainable</b>, but building them is hard work.',
        '<b>Zai pits</b> filled with manure catch water and nutrients around each plant, so crops grow on degraded land. They use local materials, but digging them takes a lot of labour.'
      ];
      const show = m => { mode = m; [g0, g1, g2].forEach((g, k) => f.set(g, { display: k === m ? null : 'none' })); [...run, ...sed].forEach(p => { p.t = 0; p.stop = nextStop(p.x); }); f.out(TXT[m]); };
      f.choice({ l: 'Slope', o: ['Bare slope', 'Stone lines', 'Zai pits'], v: 0, on: show });
      show(0);
      const respawn = p => { p.x = R() * 520; p.t = 0; p.stop = nextStop(p.x); };
      f.loop((t, dt) => {
        rain.forEach(d => { d.y += 300 * dt; if (d.y > P(d.x) - 2) { d.y = -10 - R() * 60; d.x = 10 + R() * 620; } f.set(d.el, { x1: d.x.toFixed(1), y1: d.y.toFixed(1), x2: (d.x - 2).toFixed(1), y2: (d.y + 8).toFixed(1) }); });
        const move = (p, v, sink) => {
          if (p.x < p.stop) { p.x += v * dt; if (p.x > 645) respawn(p); f.set(p.el, { cx: p.x.toFixed(1), cy: (P(p.x) - 3).toFixed(1), opacity: 1 }); }
          else { p.t += dt; const k = Math.min(1, p.t / 0.9); f.set(p.el, { cx: p.x.toFixed(1), cy: (P(p.x) - 3 + (sink ? 22 * k : 0)).toFixed(1), opacity: (1 - k * (sink ? 1 : 0.4)).toFixed(2) }); if (p.t > (sink ? 0.9 : 1.6)) respawn(p); }
        };
        run.forEach(p => move(p, 70, true));
        sed.forEach(p => move(p, 52, false));
        aIn += (TGT[mode][0] - aIn) * Math.min(1, dt * 3); aOut += (TGT[mode][1] - aOut) * Math.min(1, dt * 3);
        f.set(mIn, { width: (150 * aIn).toFixed(1) }); f.set(mOut, { width: (150 * aOut).toFixed(1) });
      });
      f.set(mIn, { width: 150 * aIn }); f.set(mOut, { width: 150 * aOut });
    }
  });

  /* =====================  s10-4  ===================== */

  G.def('t10-hep', {
    t: 'Hydroelectric power: a dam in cross-section', k: 'dia', h: 340,
    c: 'Water from the reservoir falls through the penstock and spins a turbine. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, f.H, { fill: C.sky, stroke: 'none' });
      f.poly([[0, 92], [252, 92], [252, 302], [0, 180]], { fill: C.water, stroke: 'none' });
      f.path('M0 92 Q30 88 60 92 T120 92 T180 92 T252 92', { stroke: C.water2, 'stroke-width': 1.2 });
      f.poly([[0, 180], [252, 302], [252, 340], [0, 340]], { fill: C.land2, stroke: 'none' });
      f.line(0, 180, 252, 302, { stroke: C.rock2, 'stroke-width': 1.2 });
      f.poly([[390, 302], [470, 302], [470, 308], [640, 308], [640, 340], [380, 340]], { fill: C.land2, stroke: 'none' });
      f.rect(470, 294, 170, 14, { fill: C.water, stroke: 'none' });
      f.poly([[248, 62], [282, 62], [390, 304], [248, 304]], { fill: '#cfcabe', stroke: C.rock2, 'stroke-width': 1.4 });
      f.path('M252 206 L402 282', { stroke: C.ink3, 'stroke-width': 11 });
      f.path('M252 206 L402 282', { stroke: C.water, 'stroke-width': 6.5 });
      f.rect(244, 194, 9, 24, { fill: C.ink2, stroke: 'none' });
      f.rect(392, 236, 80, 68, { fill: '#e8e3d8', stroke: C.ink2, 'stroke-width': 1.2 });
      f.rect(408, 246, 26, 20, { fill: '#d6dde8', stroke: C.ink2, 'stroke-width': 1 });
      f.line(421, 266, 421, 274, { stroke: C.ink2, 'stroke-width': 3 });
      f.circle(421, 286, 12, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      f.path('M421 274 V298 M409 286 H433 M412 277 L430 295 M430 277 L412 295', { stroke: C.ink2, 'stroke-width': 1 });
      f.arrow(436, 296, 492, 300, { stroke: C.water2, 'stroke-width': 2 });
      f.arrow(140, 160, 226, 196, { stroke: C.water2, 'stroke-width': 1.6 });
      f.path('M548 308 L560 100 L572 308 M552 230 H568 M554 170 H566 M540 116 H580', { stroke: C.ink2, 'stroke-width': 1.4 });
      f.path('M460 236 L540 116 M580 116 L640 108', { stroke: C.ink3, 'stroke-width': 1.2 });
      lab(f, 100, 130, 'Reservoir', { dot: false, d: 'a lake of stored water behind the dam; it can also supply water and help control floods.' });
      lab(f, 265, 62, 'Dam', { at: [265, 30], d: 'a wall across the valley that holds back the water. Dams are very expensive, flood large areas and displace people.' });
      lab(f, 250, 206, 'Intake', { at: [196, 244], al: 'end', d: 'a gate that lets water from the reservoir into the penstock.' });
      lab(f, 330, 245, 'Penstock', { at: [380, 162], al: 'start', d: 'a large pipe that carries the water down to the turbine, so it gains speed.' });
      lab(f, 421, 256, 'Generator', { at: [490, 204], al: 'start', d: 'turned by the turbine, it makes electricity, with no emissions while it runs.' });
      lab(f, 421, 286, 'Turbine', { at: [490, 252], al: 'start', d: 'the fast-flowing water spins the turbine blades.' });
      lab(f, 510, 161, 'Power lines', { at: [628, 60], al: 'end', d: 'carry the electricity to the national grid.' });
      lab(f, 560, 301, 'River', { at: [598, 278], al: 'middle', d: 'the water flows on downstream, but the dam traps sediment and blocks fish migration.' });
    }
  });

  G.def('t10-power-station', {
    t: 'How a thermal power station works', k: 'sim', h: 340,
    c: 'Step through the stages and change the heat source. Coal, gas, nuclear and geothermal stations all make steam to spin a turbine.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, 290, { fill: C.sky, stroke: 'none' });
      f.rect(0, 290, f.W, 50, { fill: C.land, stroke: 'none' });
      const pipe = (d, c, p) => { f.path(d, { stroke: C.ink3, 'stroke-width': 8 }, p); f.path(d, { stroke: c, 'stroke-width': 4.5 }, p); };
      /* heat sources */
      const HS = [f.g(), f.g(), f.g(), f.g()], flames = [];
      const flame = (x, y, c, p) => { const e = f.path(`M${x - 7} ${y} Q${x - 8} ${y - 12} ${x} ${y - 22} Q${x + 8} ${y - 12} ${x + 7} ${y}Z`, { fill: c, stroke: 'none' }, p); flames.push({ e, x, y }); };
      // coal
      f.rect(66, 206, 98, 78, { fill: '#5b5550', stroke: C.ink2, 'stroke-width': 1, rx: 4 }, HS[0]);
      f.path('M76 280 Q96 258 116 266 Q136 256 156 280Z', { fill: '#2f2c2a', stroke: 'none' }, HS[0]);
      [90, 115, 140].forEach(x => flame(x, 266, C.hot, HS[0]));
      lab(f, 115, 286, 'Furnace', { at: [115, 304], d: 'coal is burnt here, releasing heat, carbon dioxide and other pollution.' }, HS[0]);
      // gas
      f.rect(66, 206, 98, 78, { fill: '#5b5550', stroke: C.ink2, 'stroke-width': 1, rx: 4 }, HS[1]);
      pipe('M0 270 H80', '#d9d4c4', HS[1]); f.line(80, 270, 152, 270, { stroke: C.ink3, 'stroke-width': 3 }, HS[1]);
      [92, 112, 132, 150].forEach(x => flame(x, 268, '#6fa8d6', HS[1]));
      lab(f, 115, 286, 'Gas burner', { at: [115, 304], d: 'natural gas is burnt here; it gives less carbon dioxide than coal.' }, HS[1]);
      // nuclear
      f.rect(70, 206, 90, 78, { fill: '#dcd6ea', stroke: C.ink2, 'stroke-width': 1.2, rx: 14 }, HS[2]);
      f.path('M92 218 V270 M106 218 V270 M120 218 V270 M134 218 V270 M148 218 V270', { stroke: C.slate, 'stroke-width': 3 }, HS[2]);
      lab(f, 115, 286, 'Reactor', { at: [115, 304], d: 'uranium atoms split (fission), releasing heat with almost no carbon dioxide.' }, HS[2]);
      // geothermal
      f.rect(0, 312, 220, 28, { fill: '#e9a27a', stroke: 'none' }, HS[3]);
      pipe('M96 210 V318', C.water, HS[3]); pipe('M134 210 V318', '#f4d9c6', HS[3]);
      f.rect(80, 204, 70, 10, { fill: C.ink3, stroke: 'none' }, HS[3]);
      lab(f, 176, 326, 'Hot rocks', { dot: false, al: 'start', d: 'water pumped down deep wells is heated by hot rocks and comes back up hot.' }, HS[3]);
      /* boiler, steam and water pipes */
      pipe('M140 110 V80 H246', '#f7f7f7'); pipe('M290 140 V166', '#f7f7f7'); pipe('M256 192 H160', C.water);
      pipe('M326 182 H399', C.water); pipe('M326 198 H402', C.water);
      f.rect(70, 110, 90, 92, { fill: '#eceae4', stroke: C.ink2, 'stroke-width': 1.2, rx: 8 });
      f.rect(72, 160, 86, 40, { fill: C.water, stroke: 'none', rx: 6 });
      /* turbine */
      f.path('M246 72 L334 60 V140 L246 128Z', { fill: '#e3e6e8', stroke: C.ink2, 'stroke-width': 1.2 });
      const rotor = f.g();
      f.circle(0, 0, 27, { fill: '#fff', stroke: C.ink3, 'stroke-width': 1 }, rotor);
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; f.line(0, 0, Math.cos(a) * 25, Math.sin(a) * 25, { stroke: C.ink2, 'stroke-width': 2.4 }, rotor); }
      f.line(334, 100, 360, 100, { stroke: C.ink2, 'stroke-width': 4 });
      /* generator, transformer, pylon */
      f.rect(360, 76, 70, 48, { fill: '#d6dde8', stroke: C.ink2, 'stroke-width': 1.2, rx: 6 });
      f.path('M372 100 q6 -12 12 0 t12 0 t12 0 t12 0', { stroke: C.slate, 'stroke-width': 1.6 });
      f.line(430, 100, 474, 100, { stroke: C.ink2, 'stroke-width': 1.4 });
      f.circle(482, 100, 9, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.4 }); f.circle(496, 100, 9, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.4 });
      f.path('M566 290 L578 62 L590 290 M570 210 H586 M572 140 H584 M558 80 H598', { stroke: C.ink2, 'stroke-width': 1.4 });
      f.path('M505 100 L558 80 M598 80 L640 76', { stroke: C.ink3, 'stroke-width': 1.2 });
      /* condenser and cooling tower */
      f.rect(256, 166, 70, 40, { fill: '#dfe9ec', stroke: C.ink2, 'stroke-width': 1.2, rx: 6 });
      f.path('M385 290 Q410 232 396 176 L466 176 Q452 232 476 290Z', { fill: '#e8e6e0', stroke: C.ink2, 'stroke-width': 1.2 });
      const vap = [0, 1, 2].map(k => ell(f, 431, 160, 26, 10, { fill: '#fff', stroke: C.line, 'stroke-width': 1 }));
      /* moving things */
      const steam = track([[140, 110], [140, 80], [246, 80]]), back = track([[256, 192], [160, 192]]), wire = track([[430, 100], [505, 100], [558, 80], [598, 80], [640, 76]]);
      const sD = [], bD = [], eD = [];
      for (let k = 0; k < 9; k++) sD.push(f.circle(0, 0, 2.6, { fill: '#fff', stroke: C.ink3, 'stroke-width': 0.8 }));
      for (let k = 0; k < 6; k++) bD.push(f.circle(0, 0, 2.3, { fill: C.water2, stroke: 'none' }));
      for (let k = 0; k < 7; k++) eD.push(f.circle(0, 0, 3, { fill: C.sun, stroke: 'none' }));
      const hi = f.rect(0, 0, 0, 0, { fill: 'none', stroke: C.sun, 'stroke-width': 3, rx: 10, 'stroke-dasharray': '7 4' });
      lab(f, 88, 120, 'Boiler', { at: [26, 62], al: 'start', d: 'water is heated here until it boils into high-pressure steam.' });
      lab(f, 290, 62, 'Turbine', { at: [290, 32], d: 'the steam rushes past its blades and spins it.' });
      lab(f, 400, 76, 'Generator', { at: [384, 44], al: 'start', d: 'turned by the turbine, it makes electricity.' });
      lab(f, 489, 108, 'Transformer', { at: [500, 156], al: 'start', d: 'raises the voltage so electricity can travel far along power lines.' });
      lab(f, 578, 64, 'Pylons', { at: [632, 32], al: 'end', d: 'carry the electricity along the national grid to homes and industry.' });
      lab(f, 290, 206, 'Condenser', { at: [290, 252], d: 'cools the used steam back into water, which goes back to the boiler.' });
      lab(f, 430, 290, 'Cooling tower', { at: [430, 314], d: 'cools the water used in the condenser; the cloud above it is water vapour, not smoke.' });
      const BOX = [[56, 200, 118, 92], [62, 102, 106, 108], [238, 50, 104, 98], [352, 68, 86, 64], [248, 156, 236, 140], [462, 50, 176, 246]];
      const NAMES = ['coal', 'gas', 'nuclear', 'geothermal'];
      const HEAT = [
        'Coal is burnt in a furnace, releasing heat. It also releases the most carbon dioxide of any fuel.',
        'Natural gas is burnt, releasing heat. It gives less carbon dioxide than coal, and gas stations can start quickly.',
        'In the reactor, uranium atoms split (<b>fission</b>), releasing heat with almost no carbon dioxide.',
        'Water pumped down deep wells is heated by hot rocks inside the Earth: <b>geothermal</b> energy.'
      ];
      const TXT = [null, 'The heat boils water in the boiler into high-pressure <b>steam</b>.', 'The steam rushes through the <b>turbine</b> and spins its blades.', 'The spinning turbine turns the <b>generator</b>, which makes electricity.',
        'The used steam is cooled back into water in the <b>condenser</b> and goes back to the boiler. The <b>cooling tower</b> cools the condenser water.', 'A <b>transformer</b> raises the voltage, and the power lines of the <b>national grid</b> carry the electricity to homes and industry.'];
      const TTL = ['Heat', 'Steam', 'Turbine', 'Generator', 'Cooling', 'To the grid'];
      let src = 0, stage = 0;
      const render = () => {
        HS.forEach((g, k) => f.set(g, { display: k === src ? null : 'none' }));
        const b = BOX[stage]; f.set(hi, { x: b[0], y: b[1], width: b[2], height: b[3] });
        f.out(`<b>${TTL[stage]}.</b> ${stage === 0 ? HEAT[src] : TXT[stage]}${stage > 0 ? ` The same happens in a ${NAMES[src]} station.` : ''}`);
      };
      f.choice({ l: 'Heat source', o: ['Coal', 'Gas', 'Nuclear', 'Geothermal'], v: 0, on: i => { src = i; render(); } });
      f.steps(TTL, i => { stage = i; render(); });
      render();
      f.loop((t, dt) => {
        rotor.setAttribute('transform', `translate(290 100) rotate(${(t * 220 % 360).toFixed(1)})`);
        sD.forEach((d, k) => { const p = steam(k / sD.length + t * 0.6); f.set(d, { cx: p[0].toFixed(1), cy: p[1].toFixed(1) }); });
        bD.forEach((d, k) => { const p = back(k / bD.length + t * 0.35); f.set(d, { cx: p[0].toFixed(1), cy: p[1].toFixed(1) }); });
        eD.forEach((d, k) => { const p = wire(k / eD.length + t * 0.5); f.set(d, { cx: p[0].toFixed(1), cy: p[1].toFixed(1) }); });
        vap.forEach((v, k) => { const s = (t * 0.25 + k / 3) % 1; f.set(v, { transform: `translate(${(431 + s * 20).toFixed(1)} ${(160 - s * 60).toFixed(1)}) scale(${(1 + s * 0.6).toFixed(2)}) translate(-431 -160)`, opacity: (1 - s).toFixed(2) }); });
        flames.forEach((F, k) => f.set(F.e, { transform: `translate(${F.x} ${F.y}) scale(1 ${(0.8 + 0.25 * Math.sin(t * 9 + k * 2)).toFixed(2)}) translate(${-F.x} ${-F.y})` }));
      });
    }
  });

  G.def('t10-energy-sort', {
    t: 'Renewable or non-renewable?', k: 'sim', h: 352,
    c: 'Sort each energy source with the buttons. Careful: one of them can be either, depending on how it is used.',
    draw(f) {
      const C = f.C;
      const SRC = [
        ['Coal', 1, 'Formed from ancient plants', 'a <b>fossil fuel</b> that took millions of years to form, so it is finite.'],
        ['Wind', 0, 'Moving air turns turbines', 'the wind is naturally replaced and will not run out.'],
        ['Uranium', 1, 'The fuel for nuclear power', 'a finite mineral, so nuclear power is non-renewable, even though it releases almost no carbon dioxide.'],
        ['Solar', 0, 'Sunlight on panels', 'sunshine arrives again every day.'],
        ['Fuelwood', 2, 'Wood and charcoal for cooking', '<b>renewable</b> if trees are replanted and cut no faster than they regrow, but <b>non-renewable</b> if they are cut faster, causing deforestation.'],
        ['Natural gas', 1, 'Burnt in homes and power stations', 'a <b>fossil fuel</b>, formed over millions of years, so it will run out.'],
        ['HEP', 0, 'Water flowing through a dam', 'the water cycle keeps refilling the reservoir.'],
        ['Oil', 1, 'Fuel for cars and aircraft', 'a <b>fossil fuel</b>, so it is finite.'],
        ['Geothermal', 0, 'Heat from inside the Earth', 'the Earth\'s heat will not run out.'],
        ['Tidal', 0, 'The rise and fall of the sea', 'the tides come in and go out twice a day.'],
        ['Biomass', 0, 'Crops, wood and animal waste', 'plants can be grown again.'],
        ['Wave', 0, 'Moving waves drive generators', 'the wind keeps making new waves.']
      ];
      const KIND = ['renewable', 'non-renewable', 'it depends'];
      const CX = [130, 510, 320];
      f.rect(150, 18, 340, 84, { fill: '#fff', stroke: C.line, 'stroke-width': 1.2, rx: 12 });
      const nm = f.text(320, 54, '', { cls: 'lg b', al: 'middle' }), hint = f.text(320, 82, '', { cls: 'sm mute', al: 'middle' });
      f.line(250, 124, 250, 340, { stroke: C.line, 'stroke-width': 1 }); f.line(390, 124, 390, 340, { stroke: C.line, 'stroke-width': 1 });
      f.text(CX[0], 142, 'Renewable', Object.assign({ cls: 'b', al: 'middle' }, col(C.good)));
      f.text(CX[2], 142, 'It depends', Object.assign({ cls: 'b', al: 'middle' }, col('#a85d00')));
      f.text(CX[1], 142, 'Non-renewable', Object.assign({ cls: 'b', al: 'middle' }, col(C.clay)));
      const lists = [f.g(), f.g(), f.g()], n = [0, 0, 0];
      let i = 0, score = 0;
      const btns = [];
      const pick = k => {
        if (i >= SRC.length) return;
        const [name, ans, , why] = SRC[i], ok = k === ans;
        if (ok) score++;
        f.text(CX[ans], 172 + n[ans] * 26, name + (ok ? '  ✓' : '  ✗'), Object.assign({ cls: 'sm b', al: 'middle' }, col(ok ? C.good : C.bad)), lists[ans]); n[ans]++;
        f.out(`${ok ? '<b>Right.</b>' : `<b>Not quite:</b> it goes under ${KIND[ans]}.`} <b>${name}</b>: ${why}`);
        i++; card();
      };
      btns.push(f.btn('Renewable', () => pick(0)), f.btn('It depends', () => pick(2)), f.btn('Non-renewable', () => pick(1)));
      function card() {
        if (i < SRC.length) { f.say(nm, SRC[i][0]); f.say(hint, SRC[i][2]); }
        else { f.say(nm, 'All sorted'); f.say(hint, `${score} of ${SRC.length} right first time`); btns.forEach(b => { b.disabled = true; }); }
      }
      card();
      f.out('Is it <b>renewable</b> (naturally replaced, will not run out) or <b>non-renewable</b> (finite, will run out)?');
    }
  });

  /* =====================  s10-5  ===================== */

  G.def('t10-energy-balance', {
    t: 'Energy surplus, deficit and security', k: 'sim', h: 320,
    c: 'Set how much energy a country produces and uses. A deficit must be imported; then see what happens if a supplier cuts supply. Model numbers, not a real country.',
    draw(f) {
      const C = f.C, BASE = 236, K = 1.5;
      f.path(f.smooth([[250, 62], [340, 50], [412, 82], [424, 160], [404, 244], [320, 266], [238, 244], [214, 150]], true), { fill: '#efe7cf', stroke: C.land2, 'stroke-width': 1.6 });
      const title = f.text(320, 30, '', { cls: 'lg b', al: 'middle' });
      const madeR = f.rect(272, BASE, 34, 0, { fill: C.good, stroke: 'none' }), impR = f.rect(272, BASE, 34, 0, { fill: '#9cc3d8', stroke: 'none' });
      const gapR = f.rect(272, BASE, 34, 0, { fill: 'none', stroke: C.bad, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
      const useR = f.rect(342, BASE, 34, 0, { fill: C.hot, stroke: 'none' });
      f.line(258, BASE, 390, BASE, { stroke: C.ink2, 'stroke-width': 1.2 });
      f.text(289, BASE + 18, 'Supply', { cls: 'sm b', al: 'middle' }); f.text(359, BASE + 18, 'Use', { cls: 'sm b', al: 'middle' });
      const supT = f.text(289, 0, '', { cls: 'sm halo', al: 'middle' }), useT = f.text(359, 0, '', { cls: 'sm halo', al: 'middle' });
      const imp = f.g(), exp = f.g(), sup = f.g();
      const impA = f.arrow(70, 150, 214, 150, { stroke: '#6fa3c2', 'stroke-width': 6 }, imp), impT = f.text(142, 128, '', { cls: 'sm b halo', al: 'middle' }, imp);
      const expA = f.arrow(420, 150, 600, 150, { stroke: C.good, 'stroke-width': 6 }, exp), expT = f.text(512, 128, '', { cls: 'sm b halo', al: 'middle' }, exp);
      const s1 = f.g({}, sup), s3 = f.g({}, sup);
      f.circle(40, 150, 20, { fill: '#dfe9ec', stroke: C.ink2, 'stroke-width': 1.2 }, s1);
      const cross1 = f.path('M24 134 L56 166 M56 134 L24 166', { stroke: C.bad, 'stroke-width': 3 }, s1);
      [[40, 96], [40, 150], [40, 204]].forEach(([x, y]) => f.circle(x, y, 13, { fill: '#dfe9ec', stroke: C.ink2, 'stroke-width': 1.2 }, s3));
      f.path('M53 100 L120 146 M53 200 L120 154', { stroke: '#6fa3c2', 'stroke-width': 2 }, s3);
      const cross3 = f.path('M30 86 L50 106 M50 86 L30 106', { stroke: C.bad, 'stroke-width': 3 }, s3);
      f.text(40, 240, 'Suppliers', { cls: 'sm mute', al: 'middle' }, sup);
      const sec = f.text(320, 300, '', { cls: 'b', al: 'middle' });
      const st = { P: 60, U: 80, one: true, cut: false };
      f.slider({ l: 'Energy produced', min: 0, max: 100, step: 5, v: 60, u: 'units', on: v => { st.P = v; upd(); } });
      f.slider({ l: 'Energy used', min: 10, max: 100, step: 5, v: 80, u: 'units', on: v => { st.U = v; upd(); } });
      f.choice({ l: 'Imports from', o: ['One supplier', 'Many suppliers'], v: 0, on: i => { st.one = i === 0; upd(); } });
      toggle(f, 'Supplier cuts supply', false, v => { st.cut = v; upd(); });
      function upd() {
        const diff = st.P - st.U, d = Math.max(0, -diff), lost = st.cut ? (st.one ? d : Math.round(d / 3)) : 0, got = d - lost;
        f.set(madeR, { y: BASE - st.P * K, height: st.P * K });
        f.set(impR, { y: BASE - (st.P + got) * K, height: got * K });
        f.set(gapR, { y: BASE - st.U * K, height: lost * K, display: lost ? null : 'none' });
        f.set(useR, { y: BASE - st.U * K, height: st.U * K });
        f.say(supT, String(st.P + got)); f.set(supT, { y: BASE - (st.P + got + (lost ? lost : 0)) * K - 6 });
        f.say(useT, String(st.U)); f.set(useT, { y: BASE - st.U * K - 6 });
        f.say(title, diff > 0 ? 'Energy surplus' : diff < 0 ? 'Energy deficit' : 'In balance');
        f.set(imp, { display: d ? null : 'none' }); f.set(sup, { display: d ? null : 'none' }); f.set(exp, { display: diff > 0 ? null : 'none' });
        f.set(impA, { 'stroke-width': (2 + d * 0.12).toFixed(1) }); f.set(expA, { 'stroke-width': (2 + Math.max(0, diff) * 0.12).toFixed(1) });
        f.say(impT, `Imports ${got}`); f.say(expT, `Exports ${Math.max(0, diff)}`);
        f.set(s1, { display: st.one ? null : 'none' }); f.set(s3, { display: st.one ? 'none' : null });
        f.set(cross1, { display: st.cut ? null : 'none' }); f.set(cross3, { display: st.cut ? null : 'none' });
        const dep = d / st.U, risk = dep * (st.one ? 1 : 0.4);
        const lv = lost > 0 ? [st.one ? 'Very low: shortages' : 'Low: some shortage', C.bad] : risk < 0.1 ? ['High', C.good] : risk < 0.2 ? ['Medium', '#a85d00'] : ['Low', C.bad];
        f.say(sec, 'Energy security: ' + lv[0]); sec.setAttribute('style', 'fill:' + lv[1]);
        let o;
        if (diff > 0) o = `<b>Energy surplus</b> of ${diff}: the country produces more than it uses, so it can <b>export</b> energy. It does not depend on imports, so its <b>energy security</b> is high.` + (st.cut ? ' A cut by a supplier does not matter.' : '');
        else if (diff === 0) o = 'Production just matches use. Any rise in demand would mean importing energy.';
        else o = `<b>Energy deficit</b> of ${d}: ${Math.round(dep * 100)}% of its energy must be <b>imported</b>. ` + (st.one ? 'All of it comes from <b>one supplier</b>, so a cut or price rise there would hit hard: <b>energy insecurity</b>.' : 'Buying from <b>many suppliers</b> spreads the risk: <b>diversifying</b> improves energy security.') + (lost ? ` The cut leaves a <b>shortage of ${lost}</b>: prices rise and there may be power cuts.` : '');
        f.out(o);
      }
      upd();
    }
  });

  G.def('t10-energy-development', {
    t: 'Energy use as a country develops', k: 'sim', h: 256,
    c: 'Slide from LIC to HIC and watch energy use per person grow and the energy mix change. The shares are illustrative, not data for a real country.',
    draw(f) {
      const C = f.C;
      const SRC = [['Fuelwood', C.soil], ['Oil', C.clay], ['Gas', '#7fb0cf'], ['Coal', '#6b6560'], ['Nuclear', '#a79fd0'], ['HEP', C.water2], ['Wind and solar', C.veg]];
      const LV = [[70, 15, 0, 2, 0, 10, 3], [10, 25, 12, 40, 2, 6, 5], [3, 35, 25, 10, 10, 5, 12]], PP = [1, 4, 10];
      f.text(20, 32, 'Energy used per person', { cls: 'sm b' });
      f.rect(20, 42, 520, 24, { fill: '#fff', stroke: C.line, 'stroke-width': 1 });
      const ppR = f.rect(20, 42, 0, 24, { fill: C.sun, stroke: 'none' }), ppT = f.text(0, 59, '', { cls: 'sm b halo' });
      f.text(20, 110, 'Energy mix', { cls: 'sm b' });
      const segs = SRC.map(s => f.rect(0, 120, 0, 46, { fill: s[1], stroke: '#fff', 'stroke-width': 1 })), segT = SRC.map(() => f.text(0, 149, '', { cls: 'sm b halo', al: 'middle' }));
      SRC.forEach((s, k) => { const x = 20 + (k % 4) * 150, y = 200 + Math.floor(k / 4) * 28; f.rect(x, y - 11, 13, 13, { fill: s[1], stroke: 'none', rx: 2 }); f.text(x + 19, y, s[0], { cls: 'sm' }); });
      const TXT = [
        '<b>LIC</b>: most energy is used in homes for cooking and heating, from <b>fuelwood</b>, charcoal and other biomass, because it is free or cheap and found locally. Many people have no electricity; what there is often comes from HEP or imported oil.',
        '<b>MIC</b>: energy use rises fast with industrialisation. Factories, building and transport rely heavily on cheap fossil fuels, especially <b>coal</b>, and renewables are growing quickly.',
        '<b>HIC</b>: the most energy per person, from a wide <b>energy mix</b>: oil for transport, gas, coal, nuclear and a growing share of renewables. HICs can afford costly technology such as nuclear power and offshore wind.'
      ];
      const name = v => v < 0.5 ? 'LIC' : v < 1.5 ? 'MIC' : 'HIC';
      f.slider({ l: 'Level of development', min: 0, max: 2, step: 0.1, v: 0, fmt: name, on: upd });
      function upd(v) {
        const a = Math.min(1, Math.floor(v)), k = v - a, mix = LV[a].map((s, j) => f.lerp(s, LV[a + 1][j], k)), tot = mix.reduce((p, q) => p + q, 0);
        const pp = f.lerp(PP[a], PP[a + 1], k), w = 52 * pp;
        f.set(ppR, { width: w.toFixed(1) }); f.say(ppT, `${f.fx(pp, 1)} unit${pp === 1 ? '' : 's'}`); f.set(ppT, { x: (20 + w + 8).toFixed(1) });
        let x = 20;
        mix.forEach((s, j) => { const sw = 600 * s / tot; f.set(segs[j], { x: x.toFixed(1), width: sw.toFixed(1) }); f.say(segT[j], sw >= 48 ? Math.round(100 * s / tot) + '%' : ''); f.set(segT[j], { x: (x + sw / 2).toFixed(1) }); x += sw; });
        f.out(TXT[v < 0.5 ? 0 : v < 1.5 ? 1 : 2]);
      }
      upd(0);
    }
  });

  /* =====================  s10-6  ===================== */

  G.def('t10-wind-power', {
    t: 'Wind speed and turbine output', k: 'sim', h: 344,
    c: 'Change the wind speed and watch the turbine and its output. The cut-in, rated and cut-out speeds are typical values in a simple model; real turbines differ.',
    draw(f) {
      const C = f.C, VI = 4, VR = 13, VO = 25, VM = 30, gx0 = 300, gx1 = 620, gy0 = 270, gy1 = 64;
      const X = v => gx0 + (gx1 - gx0) * v / VM, Y = p => gy0 - (gy0 - gy1) * p / 100;
      const PW = v => v < VI ? 0 : v < VR ? 100 * (v ** 3 - VI ** 3) / (VR ** 3 - VI ** 3) : v <= VO ? 100 : 0;
      f.rect(0, 0, 250, 344, { fill: C.sky, stroke: 'none' }); f.rect(0, 296, 250, 48, { fill: '#c9d79e', stroke: 'none' });
      const R = f.rand(9), streaks = [];
      for (let k = 0; k < 12; k++) streaks.push({ x: R() * 250, y: 40 + R() * 230, el: f.line(0, 0, 0, 0, { stroke: C.ink3, 'stroke-width': 1.2 }) });
      f.path('M123 296 L127 96 L133 96 L137 296Z', { fill: '#f1f2f2', stroke: C.ink3, 'stroke-width': 1.2 });
      f.rect(118, 84, 30, 14, { fill: '#f1f2f2', stroke: C.ink3, 'stroke-width': 1.2, rx: 5 });
      const rotor = f.g();
      [0, 120, 240].forEach(a => f.path('M0 0 L-5 -10 L-2 -76 L3 -76 L5 -10Z', { fill: '#fbfbfb', stroke: C.ink3, 'stroke-width': 1, transform: `rotate(${a})` }, rotor));
      f.circle(0, 0, 6, { fill: '#e3e6e8', stroke: C.ink3, 'stroke-width': 1 }, rotor);
      const outT = f.text(125, 328, '', { cls: 'b halo', al: 'middle' });
      for (let p = 0; p <= 100; p += 50) { f.line(gx0, Y(p), gx1, Y(p), { stroke: C.faint, 'stroke-width': 1 }); f.text(gx0 - 8, Y(p) + 4, String(p), { cls: 'sm mute', al: 'end' }); }
      for (let v = 0; v <= VM; v += 5) f.text(X(v), gy0 + 20, String(v), { cls: 'sm mute', al: 'middle' });
      f.line(gx0, gy1 - 6, gx0, gy0, {}); f.line(gx0, gy0, gx1, gy0, {});
      f.text(gx0 - 30, 22, 'Output (% of maximum)', { cls: 'sm b' });
      f.text((gx0 + gx1) / 2, gy0 + 54, 'Wind speed (m/s)', { cls: 'sm', al: 'middle' });
      [[VI, 'Cut-in'], [VR, 'Rated'], [VO, 'Cut-out']].forEach(([v, s]) => { f.line(X(v), gy1, X(v), gy0, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 4' }); f.text(X(v), gy1 - 12, s, { cls: 'sm b', al: 'middle' }); });
      const pts = []; for (let v = 0; v <= VM; v += 0.25) { pts.push([X(v), Y(PW(v))]); if (v === VO) pts.push([X(VO), Y(0)]); }
      f.path('M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L'), { stroke: C.teal, 'stroke-width': 3 });
      const dropV = f.line(0, 0, 0, 0, { stroke: C.clay, 'stroke-width': 1, 'stroke-dasharray': '2 3' }), dot = f.circle(0, 0, 6, { fill: C.clay, stroke: '#fff', 'stroke-width': 1.5 });
      let v = 8, ang = 0;
      const upd = () => {
        const p = PW(v);
        f.set(dot, { cx: X(v), cy: Y(p) }); f.set(dropV, { x1: X(v), y1: Y(p), x2: X(v), y2: gy0 });
        f.say(outT, v > VO ? 'Stopped' : `Output ${Math.round(p)}%`);
        f.out(v < VI ? `At ${v} m/s the wind is below the <b>cut-in speed</b>: the blades turn too weakly to make electricity.` :
          v < VR ? `At ${v} m/s the turbine gives <b>${Math.round(p)}%</b> of its maximum. Output rises steeply with wind speed (power grows with the cube of the speed), so a little more wind makes much more electricity.` :
          v <= VO ? `At ${v} m/s the turbine is above its <b>rated speed</b> and gives its maximum output. Strong, steady winds are why offshore wind farms work well.` :
          `At ${v} m/s the wind is above the <b>cut-out speed</b>: the turbine stops to avoid damage and gives nothing. Wind power is <b>intermittent</b>: unreliable when the wind is too weak or too strong.`);
      };
      f.slider({ l: 'Wind speed', min: 0, max: VM, step: 1, v, u: 'm/s', on: x => { v = x; upd(); } });
      upd();
      f.loop((t, dt) => {
        const w = v > VO ? 0 : Math.min(v, VR) * 26; ang = (ang + w * dt) % 360;
        rotor.setAttribute('transform', `translate(133 91) rotate(${ang.toFixed(1)})`);
        streaks.forEach(s => { s.x += v * 14 * dt; if (s.x > 260) { s.x = -30; s.y = 40 + R() * 230; } f.set(s.el, { x1: s.x.toFixed(1), y1: s.y.toFixed(1), x2: (s.x + 10 + v * 1.2).toFixed(1), y2: s.y.toFixed(1), opacity: v ? Math.min(1, v / 8).toFixed(2) : 0 }); });
      });
    }
  });

  G.def('t10-energy-impacts', {
    t: 'Impacts of producing energy', k: 'dia', h: 370,
    c: 'Every energy source has costs for people and the environment. Tap a label, or press Hide labels and name each impact.',
    draw(f) {
      const C = f.C;
      f.rect(0, 0, f.W, 196, { fill: C.sky, stroke: 'none' });
      f.path('M0 196 H560 L520 370 H0Z', { fill: C.land, stroke: 'none' });
      f.path('M560 196 H640 V370 H520Z', { fill: C.sea, stroke: 'none' });
      f.path('M560 196 L520 370', { stroke: C.water2, 'stroke-width': 1.2 });
      /* hills, dam and flooded valley */
      f.path('M0 196 L0 120 Q40 100 70 130 Q100 96 140 112 L176 196Z', { fill: '#c9bd95', stroke: 'none' });
      f.poly([[24, 168], [118, 168], [112, 196], [32, 196]], { fill: C.water, stroke: 'none' });
      [[50, 168], [76, 168], [98, 168]].forEach(([x, y]) => f.path(`M${x} ${y} v-8 m-5 4 l5 -6 l5 6`, { stroke: C.veg2, 'stroke-width': 1.4 }));
      f.poly([[118, 160], [128, 160], [134, 196], [112, 196]], { fill: '#cfcabe', stroke: C.rock2, 'stroke-width': 1 });
      /* wind turbines */
      [[200, 196], [246, 196]].forEach(([x, y]) => { f.line(x, y, x, y - 70, { stroke: C.ink3, 'stroke-width': 2.4 }); [0, 120, 240].forEach(a => f.line(x, y - 70, x + Math.sin(a * Math.PI / 180) * 26, y - 70 - Math.cos(a * Math.PI / 180) * 26, { stroke: C.ink3, 'stroke-width': 1.8 })); });
      f.path('M226 92 q4 -4 8 0 q4 -4 8 0', { stroke: C.ink2, 'stroke-width': 1.2 });
      /* coal power station with smoke */
      f.rect(300, 160, 70, 36, { fill: '#d8d3c8', stroke: C.ink2, 'stroke-width': 1 });
      f.rect(352, 100, 12, 60, { fill: '#bdb7ab', stroke: C.ink2, 'stroke-width': 1 });
      f.path('M358 100 Q352 80 372 70 Q392 56 420 66 Q440 58 456 74', { stroke: C.grey, 'stroke-width': 10, opacity: 0.6 });
      /* open-cast coal mine */
      f.path('M220 232 H340 L326 244 H234 L248 256 H312 L300 266 H262Z', { fill: '#5f5a55', stroke: C.ink2, 'stroke-width': 1 });
      /* fracking rig */
      f.path('M80 270 L92 226 L104 270 M84 256 H100 M88 240 H96', { stroke: C.ink2, 'stroke-width': 1.4 });
      f.line(92, 270, 92, 330, { stroke: C.ink3, 'stroke-width': 2 });
      f.path('M92 330 l-14 6 M92 330 l14 4 M92 330 l-4 12 M92 330 l10 -8', { stroke: C.clay, 'stroke-width': 1.2 });
      f.line(40, 318, 150, 318, { stroke: C.land2, 'stroke-width': 1, 'stroke-dasharray': '4 3' });
      /* solar farm */
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) f.poly([[392 + c * 26 + r * 6, 236 + r * 14], [414 + c * 26 + r * 6, 236 + r * 14], [418 + c * 26 + r * 6, 246 + r * 14], [396 + c * 26 + r * 6, 246 + r * 14]], { fill: C.slate, stroke: '#fff', 'stroke-width': 0.8 });
      /* nuclear station and waste */
      f.path('M480 196 V172 Q500 146 520 172 V196Z', { fill: '#e6e2d8', stroke: C.ink2, 'stroke-width': 1 });
      f.rect(520, 176, 26, 20, { fill: '#d8d3c8', stroke: C.ink2, 'stroke-width': 1 });
      [[478, 212], [492, 212], [485, 200]].forEach(([x, y]) => f.rect(x - 5, y - 10, 10, 12, { fill: C.sun, stroke: C.ink2, 'stroke-width': 0.8, rx: 2 }));
      /* tanker and oil spill */
      f.path('M574 246 H630 L622 260 H582Z', { fill: C.ink3, stroke: C.ink2, 'stroke-width': 1 }); f.rect(616, 236, 10, 10, { fill: '#e6e2d8', stroke: C.ink2, 'stroke-width': 0.8 });
      f.path('M560 280 Q590 268 616 284 Q630 300 600 306 Q566 312 552 298Z', { fill: '#2f2c2a', opacity: 0.8, stroke: 'none' });
      lab(f, 70, 176, 'Flooded valley', { at: [16, 40], al: 'start', d: 'HEP dams flood large areas, displace people and destroy habitats; they also trap sediment and block fish migration.' });
      lab(f, 226, 100, 'Wind farm', { at: [236, 76], d: 'visual and noise impact, and the turbines can harm birds and bats.' });
      lab(f, 410, 64, 'Air pollution', { at: [404, 40], al: 'middle', d: 'burning coal emits the most carbon dioxide per unit of energy, adding to climate change, and causes air pollution and acid rain.' });
      lab(f, 485, 206, 'Nuclear waste', { at: [632, 40], al: 'end', d: 'radioactive waste stays dangerous for thousands of years; accidents are rare but serious.' });
      lab(f, 92, 330, 'Fracking', { at: [16, 356], al: 'start', d: 'fracking for shale gas and oil may pollute groundwater and cause small earthquakes.' });
      lab(f, 280, 250, 'Mine scar', { at: [262, 344], d: 'coal mining scars the landscape and is dangerous for miners.' });
      lab(f, 440, 254, 'Solar farm', { at: [420, 344], d: 'large solar farms take up land that could be used for other things.' });
      lab(f, 590, 292, 'Oil spill', { at: [632, 356], al: 'end', d: 'oil spills from tankers and wells damage coasts and wildlife.' });
    }
  });

  G.def('t10-energy-mix', {
    t: 'Build an electricity mix', k: 'sim', h: 300,
    c: 'Fill the ten blocks with the buttons, and tap a block to take it out. Aim for low carbon, reliable supply and good energy security. The scores come from a simple model.',
    draw(f) {
      const C = f.C;
      const SRC = {
        Coal: { c: '#6b6560', w: true, co2: 10 }, Gas: { c: '#a9c8de', co2: 5 }, Nuclear: { c: '#c3bde0', co2: 0 },
        HEP: { c: '#8fc3cc', co2: 0 }, Wind: { c: '#c4dca8', co2: 0, int: true }, Solar: { c: '#f4d08a', co2: 0, int: true }
      };
      let mix = ['Coal', 'Coal', 'Coal', 'Gas', 'Gas', 'Gas', 'Nuclear', 'HEP', 'Wind', 'Solar'];
      f.text(20, 28, 'Electricity mix: tap a block to remove it', { cls: 'sm b' });
      const slots = [];
      for (let k = 0; k < 10; k++) {
        const x = 20 + (k % 5) * 122, y = 40 + Math.floor(k / 5) * 54, g = f.g({ tabindex: 0, role: 'button' });
        const r = f.rect(x, y, 112, 46, { rx: 8 }, g), t = f.text(x + 56, y + 29, '', { cls: 'sm b', al: 'middle' }, g);
        const rm = () => { if (mix[k]) { mix.splice(k, 1); upd(); } };
        g.style.cursor = 'pointer'; g.addEventListener('click', rm); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rm(); } });
        slots.push({ g, r, t });
      }
      const meter = (x, y, name, c) => { f.text(x, y, name, { cls: 'sm b' }); f.rect(x, y + 10, 200, 14, { fill: '#fff', stroke: C.line, 'stroke-width': 1, rx: 3 }); return { bar: f.rect(x, y + 10, 0, 14, { fill: c, stroke: 'none', rx: 3 }), val: f.text(x + 212, y + 22, '', { cls: 'sm b' }) }; };
      const M = [meter(20, 178, 'Carbon emissions', C.bad), meter(330, 178, 'Low-carbon share', C.good), meter(20, 244, 'Reliability', C.cool), meter(330, 244, 'Energy security', C.slate)];
      Object.keys(SRC).forEach(n => f.btn('+ ' + n, () => { if (mix.length < 10) { mix.push(n); upd(); } else f.out('All ten blocks are full. Tap a block to take it out first.'); }));
      f.btn('Clear', () => { mix = []; upd(); });
      const word = v => v >= 0.8 ? 'High' : v >= 0.5 ? 'Medium' : 'Low';
      function upd() {
        slots.forEach((s, k) => {
          const n = mix[k], S = n && SRC[n];
          f.set(s.r, n ? { fill: S.c, stroke: C.ink2, 'stroke-width': 1, 'stroke-dasharray': null } : { fill: 'none', stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '5 4' });
          f.say(s.t, n || ''); f.set(s.t, { cls: 't sm b' + (S && S.w ? ' w' : '') });
          s.g.setAttribute('aria-label', n ? 'Remove ' + n : 'Empty block');
        });
        const N = mix.length, cnt = n => mix.filter(x => x === n).length;
        const carbon = N ? mix.reduce((a, n) => a + SRC[n].co2, 0) / (10 * N) : 0;
        const low = N ? mix.filter(n => !SRC[n].co2).length / N : 0;
        const inter = N ? mix.filter(n => SRC[n].int).length / N : 0;
        const steady = N ? f.clamp(1 - Math.max(0, inter - 0.3) * 1.6, 0, 1) : 0;
        const kinds = new Set(mix).size, top = N ? Math.max(...Object.keys(SRC).map(cnt)) / N : 0;
        const secure = N ? f.clamp([0, 0.25, 0.5, 0.75, 0.9, 1, 1][kinds] - Math.max(0, top - 0.5) * 0.6, 0, 1) : 0;
        const V = [[carbon, Math.round(carbon * 100) + '%'], [low, Math.round(low * 100) + '%'], [steady, N ? word(steady) : '–'], [secure, N ? word(secure) : '–']];
        M.forEach((m, k) => { f.set(m.bar, { width: (200 * V[k][0]).toFixed(1) }); f.say(m.val, V[k][1]); });
        if (!N) { f.out('Add blocks with the buttons to build a mix.'); return; }
        const say = [];
        if (N < 10) say.push(`Add ${10 - N} more block${10 - N === 1 ? '' : 's'} to supply everyone.`);
        say.push(`Emissions are <b>${Math.round(carbon * 100)}%</b> of an all-coal mix and <b>${Math.round(low * 100)}%</b> of the electricity is low-carbon.`);
        if (cnt('Coal') >= 4) say.push('Coal is cheap and reliable but emits the most carbon dioxide.');
        if (inter > 0.3) say.push('Lots of wind and solar is <b>intermittent</b>: it needs storage, such as batteries or pumped storage, and back-up.');
        if (cnt('Nuclear') >= 3) say.push('Nuclear is low-carbon and steady, but very expensive and leaves radioactive waste.');
        if (cnt('HEP') >= 3) say.push('Big HEP schemes are reliable, but dams flood valleys and displace people.');
        if (kinds <= 2) say.push('Relying on one or two sources lowers <b>energy security</b>; a diverse <b>energy mix</b> is safer.');
        if (N === 10 && low >= 0.7 && steady >= 0.8 && secure >= 0.8) say.push('Low-carbon, reliable and diverse: the aim of <b>sustainable energy</b> plans.');
        f.out(say.join(' '));
      }
      upd();
    }
  });
})(window.GeoFig);
