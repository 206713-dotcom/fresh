/* Fresh Practical · Chemistry: the practicals.
   Every observation follows the Cambridge IGCSE Chemistry 0620 syllabus (2026–2028),
   "Notes for use in qualitative analysis", in its own words where it gives them. */
(function () {
  'use strict';
  const L = window.LAB, D = document, $ = s => D.querySelector(s);
  if (!L || L.noGL) return;
  const T = L.T, V = L.V, fm = L.fm;
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const now = () => performance.now();

  /* ---------- panel helpers ---------- */
  const obsEl = $('#pObs');
  const ui = {
    obs(o) {
      const li = D.createElement('li'); li.className = 'new' + (o.warn ? ' warn' : '');
      li.innerHTML = (o.what ? `<span class="o-what">${fm(o.what)}</span>` : '') + `<span class="o-see">${fm(o.see)}</span>` + (o.why ? `<span class="o-why">${fm(o.why)}</span>` : '');
      obsEl.appendChild(li); setTimeout(() => li.classList.remove('new'), 700);
    },
    method(list) { $('#pMethod').innerHTML = list.map(s => `<li>${fm(s)}</li>`).join(''); },
    tick(i) { const li = $('#pMethod').children[i]; if (li) li.classList.add('done'); },
    extra(html) { const e = $('#pExtra'); e.innerHTML = html || ''; return e; },
  };
  const sw = (c, a) => c == null || a === 0 ? '<span class="sw" style="background:#fff"></span>' : `<span class="sw" style="background:#${new T.Color(c).getHexString()}"></span>`;

  // a multiple-choice check (used for unknowns): opts [{id, html}], ans id
  function quiz(el, q, opts, ans, right, wrong) {
    el.innerHTML = `<h3>${q}</h3><div class="quiz-opts">${opts.map(o => `<button type="button" class="mode" data-id="${o.id}">${fm(o.html)}</button>`).join('')}</div><p class="verdict" hidden></p>`;
    const v = el.querySelector('.verdict');
    el.querySelectorAll('button').forEach(b => b.onclick = () => {
      const ok = b.dataset.id === ans;
      b.classList.add(ok ? 'right' : 'wrong'); v.hidden = false; v.className = 'verdict ' + (ok ? 'ok' : 'no');
      v.innerHTML = fm(ok ? right : wrong);
      if (ok) el.querySelectorAll('button').forEach(x => x.disabled = true);
    });
  }

  /* ---------- shared bench pieces ---------- */
  function rack(n, x, z, labels, names) {
    const r = L.add('rack', L.make.rack(n, labels), { x, z, off: true });
    return r.xs.map((dx, i) => {
      const t = L.add('t' + (i + 1), L.make.tube(), { x: x + dx, y: 0.08, z, name: names ? names[i] : 'Test tube ' + (i + 1), tagY: 1.75, ringR: 0.26 });
      t.s = {}; t.pieces = []; return t;
    });
  }
  function bottle(id, o, x, z) { return L.add(id, L.make.bottle(o), { x, z, name: o.name, tagY: 1.45, hint: o.hint, store: o.store }); }
  function bunsen(x, z) { const b = L.add('bun', L.make.bunsen(), { x, z, name: 'Bunsen burner', tagY: 1.5 }); L.setFlame(b); return b; }
  const tubeOK = t => t && t.vessel === 'tube';
  function tubeName(t) { return t.name; }

  async function shake(t) {
    const h = t.home.clone();
    await L.moveTo(t, h.clone().add(V(0, 0.4, 0)), 0, 220);
    await L.tween(800, k => { t.g.rotation.z = Math.sin(k * Math.PI * 8) * 0.2 * (1 - k); });
    await L.moveTo(t, h, 0, 220);
  }
  // warm a test tube in the Bunsen flame (held in a test-tube holder)
  async function warm(t) {
    const b = L.get('bun');
    if (!b) return false;
    if (!b.lit) { L.toast('Light the Bunsen burner first: tap it.'); return false; }
    if (!b.air) { L.toast('Open the air hole first. Heat with a blue flame, not the sooty yellow one.'); return false; }
    const fp = L.flamePoint(b).add(V(0, 0.05, 0)), rz = 0.55, pos = fp.clone().sub(V(-0.3 * Math.sin(rz), 0.3 * Math.cos(rz), 0));
    await L.moveTo(t, t.home.clone().add(V(0, 1.2, 0)), 0, 380);
    await L.moveTo(t, pos.clone().add(V(0, 0.5, 0)), rz, 420);
    await L.moveTo(t, pos, rz, 300);
    await L.tween(1600, k => { t.g.position.x = pos.x + Math.sin(k * Math.PI * 6) * 0.06; });
    await L.moveTo(t, t.home.clone().add(V(0, 1.2, 0)), 0, 420);
    await L.moveTo(t, t.home, 0, 320);
    return true;
  }
  async function emptyTube(t, keepLevel) {
    L.bubbles(t, 0);
    t.pieces.forEach(p => { t.g.remove(p); p.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }); t.pieces = [];
    await L.fill(t, { level: keepLevel || 0, ppt: 0, a: 0, col: 0xeaf3f8 }, 450);
    t.s = {};
  }
  const tubeActions = (t, extra) => {
    const a = extra ? extra.slice() : [];
    if (t.c.level > 0.01 || t.pieces.length) a.push({ label: 'Empty and wash', ghost: true, fn: () => emptyTube(t) });
    return a;
  };
  // move a long tool to a tube's mouth and back up
  async function toMouth(tool, t, deep, rz) {
    const m = L.mouthWorld(t).add(V(0, deep ? -0.35 : 0.06, 0));
    await L.toolTo(tool, m.clone().add(V(-0.3, 0.45, 0)), rz ?? -0.5, 380);
    await L.toolTo(tool, m, rz ?? -0.5, 320);
  }
  async function paperTo(paper, col, ms) {
    const c0 = paper.paperMat.color.clone(), c1 = new T.Color(col);
    await L.tween(ms || 900, k => paper.paperMat.color.copy(c0).lerp(c1, k));
  }

  /* =====================================================================
     1. FLAME TESTS
     ===================================================================== */
  const FLAMES = [
    { id: 'li', ion: 'Li^+', salt: 'Lithium chloride', f: 'LiCl', col: 0xe8102e, word: 'red', op: 0.85 },
    { id: 'na', ion: 'Na^+', salt: 'Sodium chloride', f: 'NaCl', col: 0xffb300, word: 'yellow', op: 0.95 },
    { id: 'k', ion: 'K^+', salt: 'Potassium chloride', f: 'KCl', col: 0xb58cf0, word: 'lilac', op: 0.55 },
    { id: 'ca', ion: 'Ca^2+', salt: 'Calcium chloride', f: 'CaCl2', col: 0xff4d14, word: 'orange-red', op: 0.9 },
    { id: 'ba', ion: 'Ba^2+', salt: 'Barium chloride', f: 'BaCl2', col: 0x9be35a, word: 'light green', op: 0.8 },
    { id: 'cu', ion: 'Cu^2+', salt: 'Copper(II) chloride', f: 'CuCl2', col: 0x17c9a0, word: 'blue-green', op: 0.85, solid: 0x7cc0b4 },
  ];
  const flame = {
    id: 'flame', title: 'Flame tests', kick: 'Identifying cations', blurb: 'Hold a wire loop of each salt in a blue flame and name the metal ion from its colour.',
    aim: 'Identify metal ions from the colour they give a blue Bunsen flame.',
    modes: [{ id: 'known', label: 'Six known salts' }, { id: 'x', label: 'Unknown X', x: true }],
    method: [
      'Light the Bunsen burner and open the air hole to get a blue (non-luminous) flame.',
      'Clean the nichrome wire loop: dip it in concentrated hydrochloric acid, then hold it in the flame until there is no colour.',
      'Dip the clean loop into the solid sample.',
      'Hold the loop at the edge of the blue flame and note the colour.',
      'Clean the loop again before testing the next sample.',
    ],
    view: { yaw: 0.05, pitch: 0.42, dist: 9.5, tx: 0.2, ty: 0.8, tz: 0, w: 8.4 },
    idle: 'Start with the Bunsen burner: tap it to light it. Then pick up the wire loop.',
    build(mode, S) {
      S.loop = { res: 'dirty', acid: false };
      const list = mode === 'x' ? [S.secret = rnd(FLAMES)] : FLAMES;
      list.forEach((s, i) => {
        const x = mode === 'x' ? -0.6 : -3.1 + i * 1.05;
        L.add('d_' + s.id, L.make.dish({ col: s.solid ?? 0xf6f6f2, label: [mode === 'x' ? 'X' : s.f] }), { x, z: -1.4, name: mode === 'x' ? 'Solid X' : `${s.salt}, ${s.f}`, sample: s, tagY: 0.8 });
      });
      bunsen(3.3, 0.2);
      L.add('hcl', L.make.beaker({ r: 0.3, h: 0.55, label: ['conc. HCl'], c: { level: 0.22 } }), { x: 1.7, z: 0.9, name: 'Concentrated hydrochloric acid', tagY: 1 });
      L.add('loop', L.make.loop(), { x: -2.6, z: 1.3, name: 'Nichrome wire loop', tagY: 0.6, hint: 'Dip it in the acid or a sample, or hold it in the flame.' });
    },
    actions(t) { return t.id === 'bun' ? bunsenActions(t) : []; },
    describe(t) {
      if (t.id === 'bun') return !t.lit ? 'Not lit.' : t.air ? 'Air hole open: a blue, non-luminous flame. Use this one.' : 'Air hole closed: a yellow, luminous flame.';
      if (t.sample) return 'Pick up the wire loop first, then tap this dish.';
      if (t.id === 'hcl') return 'Used to clean the wire loop. Pick up the loop, then tap the acid.';
      return '';
    },
    holdHint: t => t.hint || 'Tap where you want to use it.',
    async apply(h, t) {
      const S = this.S;
      if (h.id !== 'loop') return false;
      if (t.id === 'hcl') {
        const m = L.mouthWorld(t).add(V(0, -0.35, 0));
        await L.toolTo(h, m.clone().add(V(0, 0.6, 0)), -0.9, 380); await L.toolTo(h, m, -0.9, 300); await L.wait(350);
        await L.toolTo(h, m.clone().add(V(0, 0.6, 0)), -0.9, 300);
        S.loop.acid = true;
        L.toast('Dipped in acid. Now hold the loop in the flame to burn off anything left on it.');
        return true;
      }
      if (t.sample) {
        const m = t.home.clone().add(V(0, 0.1, 0));
        await L.toolTo(h, m.clone().add(V(0, 0.5, 0)), -0.6, 380); await L.toolTo(h, m, -0.6, 280); await L.wait(250);
        await L.toolTo(h, m.clone().add(V(0, 0.5, 0)), -0.6, 280);
        S.loop.prev = S.loop.res; S.loop.res = t.sample.id; S.loop.acid = false;
        if (!S.loop.prev) this.tickNext(2);
        L.toast(S.loop.prev ? 'Sample on the loop. The loop was not clean, so the result may not be reliable.' : 'Sample on the loop. Now hold it at the edge of the flame.');
        return true;
      }
      if (t.id === 'bun') {
        if (!t.lit) { L.toast('Light the Bunsen burner first: put the loop down, tap the burner and press Light it.'); return true; }
        if (!t.air) { L.toast('Open the air hole first. You need a blue, non-luminous flame, or the yellow flame hides the colour.'); return true; }
        const fp = L.flamePoint(t).add(V(-0.1, -0.12, 0));
        await L.toolTo(h, fp.clone().add(V(-0.4, 0.2, 0)), -0.25, 380); await L.toolTo(h, fp, -0.25, 300);
        const r = S.loop.res, samp = FLAMES.find(f => f.id === r);
        h.glow.material.opacity = 0.9; L.kick();
        if (S.loop.acid) {   // cleaning: whatever is left burns off, then the flame shows no colour
          if (r) { t.test = { col: samp ? samp.col : 0xffb300, op: 0.55 }; L.setFlame(t); await L.wait(1300); t.test = null; L.setFlame(t); }
          await L.wait(700); h.glow.material.opacity = 0;
          S.loop.res = null; S.loop.prev = null; S.loop.acid = false; this.tickNext(1); if (S.tested) this.tickNext(4);
          L.toast(r ? 'Cleaning: what was left on the loop burnt off. Now the flame shows no colour, so the loop is clean.' : 'Clean: the flame shows no colour. Dip the loop into a solid sample.');
          return true;
        }
        if (r === 'dirty' || (samp && S.loop.prev === 'dirty')) {
          t.test = { col: 0xffb300, op: 0.75 }; L.setFlame(t); await L.wait(2200);
          if (samp && S.loop.prev === 'dirty') ui.obs({ what: `${this.mode === 'x' ? 'Solid X' : samp.salt} on a dirty loop`, see: 'yellow flame', why: 'The yellow comes from sodium left on the loop and hides the real colour. Clean the loop and test again.', warn: true });
          else ui.obs({ what: 'Wire loop before cleaning', see: 'yellow flame', why: 'Traces of sodium from earlier tests. Clean the loop: dip it in the acid and heat it until the flame shows no colour.', warn: true });
        } else if (samp) {
          t.test = { col: samp.col, op: samp.op }; L.setFlame(t); await L.wait(2600);
          const name = this.mode === 'x' ? 'Solid X' : `${samp.salt}`;
          ui.obs({ what: name, see: `${samp.word} flame`, why: this.mode === 'x' ? (samp.id === 'k' ? 'Look carefully: this colour is faint.' : '') : `${samp.word[0].toUpperCase() + samp.word.slice(1)} shows ${samp.ion} ions.${samp.id === 'k' ? ' Lilac is faint: a trace of sodium (yellow) can hide it.' : ''}`, warn: S.loop.prev && S.loop.prev !== r });
          this.tickNext(3); S.tested = true;
        } else {
          await L.wait(900);
          L.toast('No colour: the loop is clean. Dip it into a solid sample next.');
        }
        t.test = null; L.setFlame(t);
        h.glow.material.opacity = 0;
        return true;
      }
      return false;
    },
    extra() {
      if (this.mode !== 'x') return ui.extra('');
      const e = ui.extra('<div class="card" id="qz"></div>'), s = this.S.secret;
      quiz(e.querySelector('#qz'), 'Which ion is in solid X?', FLAMES.map(f => ({ id: f.id, html: f.ion })), s.id,
        `Yes: ${/^[aeiou]/.test(s.word) ? 'an' : 'a'} ${s.word} flame shows ${s.ion}.`, 'Not that one. Compare the flame colour with the six known salts (press Six known salts), then try again.');
    },
  };
  function bunsenActions(t) {
    if (!t.lit) return [{ label: 'Light it', fn: async () => { t.lit = true; t.air = false; L.setFlame(t); L.toast('Lit with the air hole closed: a yellow safety flame.'); } }];
    return [
      { label: t.air ? 'Close the air hole' : 'Open the air hole', fn: async () => { t.air = !t.air; L.setFlame(t); if (t.air && L.P.id === 'flame') L.P.tickNext(0); } },
      { label: 'Turn it off', ghost: true, fn: async () => { t.lit = false; L.setFlame(t); } },
    ];
  }

  /* =====================================================================
     2. TESTS FOR CATIONS (aqueous NaOH and aqueous NH3)
     ===================================================================== */
  const W = 0xf6f6f2, CLEAR = 0xeaf3f8;
  // n: what the first few drops give; x: what happens in excess. p = precipitate colour (null = none)
  const CATS = {
    al: { ion: 'Al^3+', name: 'Aluminium sulfate', f: 'Al2(SO4)3', sol: [CLEAR, 0],
      naoh: { p: W, t: 'white precipitate', dis: true, xt: 'precipitate dissolves in excess, giving a colourless solution' },
      nh3: { p: W, t: 'white precipitate', xt: 'precipitate is insoluble in excess' } },
    nh4: { ion: 'NH4^+', name: 'Ammonium chloride', f: 'NH4Cl', sol: [CLEAR, 0],
      naoh: { p: null, t: 'no visible change', xt: 'no visible change (warm it and test for ammonia)' },
      nh3: { p: null, t: 'no visible change', xt: 'no visible change' } },
    ca: { ion: 'Ca^2+', name: 'Calcium nitrate', f: 'Ca(NO3)2', sol: [CLEAR, 0],
      naoh: { p: W, t: 'white precipitate', xt: 'precipitate is insoluble in excess' },
      nh3: { p: null, t: 'no precipitate, or a very slight white precipitate', xt: 'no change' } },
    cr: { ion: 'Cr^3+', name: 'Chromium(III) sulfate', f: 'Cr2(SO4)3', sol: [0x5a8f62, 0.75],
      naoh: { p: 0x6d8f5c, t: 'green precipitate', dis: true, xc: [0x2f6b3c, 0.95], xt: 'precipitate dissolves in excess (a green solution forms)' },
      nh3: { p: 0x6d8f5c, t: 'green precipitate', xt: 'precipitate is insoluble in excess' } },
    cu: { ion: 'Cu^2+', name: 'Copper(II) sulfate', f: 'CuSO4', sol: [0x3d8fe0, 0.72],
      naoh: { p: 0x76b6ec, t: 'light blue precipitate', xt: 'precipitate is insoluble in excess' },
      nh3: { p: 0x76b6ec, t: 'light blue precipitate', dis: true, xc: [0x1c3aa8, 1], xt: 'precipitate dissolves in excess, giving a dark blue solution' } },
    fe2: { ion: 'Fe^2+', name: 'Iron(II) sulfate', f: 'FeSO4', sol: [0xbcdba4, 0.5],
      naoh: { p: 0x4f6e36, t: 'green precipitate', xt: 'precipitate is insoluble in excess. On standing it turns brown near the surface.', stand: true },
      nh3: { p: 0x4f6e36, t: 'green precipitate', xt: 'precipitate is insoluble in excess. On standing it turns brown near the surface.', stand: true } },
    fe3: { ion: 'Fe^3+', name: 'Iron(III) chloride', f: 'FeCl3', sol: [0xd9a03c, 0.75],
      naoh: { p: 0x8b3a14, t: 'red-brown precipitate', xt: 'precipitate is insoluble in excess' },
      nh3: { p: 0x8b3a14, t: 'red-brown precipitate', xt: 'precipitate is insoluble in excess' } },
    zn: { ion: 'Zn^2+', name: 'Zinc sulfate', f: 'ZnSO4', sol: [CLEAR, 0],
      naoh: { p: W, t: 'white precipitate', dis: true, xt: 'precipitate dissolves in excess, giving a colourless solution' },
      nh3: { p: W, t: 'white precipitate', dis: true, xt: 'precipitate dissolves in excess, giving a colourless solution' } },
  };
  const REAG = { naoh: 'aqueous sodium hydroxide', nh3: 'aqueous ammonia' };
  const sampleName = (P, s) => P.mode === 'x' ? 'Solution X' : `${s.name} solution`;

  const cation = {
    id: 'cations', title: 'Tests for cations', kick: 'Identifying cations', blurb: 'Add aqueous sodium hydroxide and aqueous ammonia, a few drops then in excess, and read the precipitates.',
    aim: 'Identify a metal or ammonium ion with aqueous sodium hydroxide and aqueous ammonia.',
    sampleSet: CATS,
    modes: Object.keys(CATS).map(k => ({ id: k, label: fm(CATS[k].ion) })).concat([{ id: 'x', label: 'Unknown X', x: true }]),
    method: [
      'Pour about 2 cm³ of the solution into two test tubes.',
      'Add aqueous sodium hydroxide to the first tube a few drops at a time. Note any precipitate and its colour.',
      'Keep adding sodium hydroxide until it is in excess. Does the precipitate dissolve?',
      'Do the same with aqueous ammonia in the second tube.',
      'If sodium hydroxide gave no precipitate, warm that tube gently and hold damp red litmus paper at the mouth.',
    ],
    view: { yaw: 0, pitch: 0.42, dist: 10, tx: 0, ty: 0.9, tz: 0, w: 7.6 },
    idle: 'Pick up the sample bottle and pour some into two test tubes.',
    build(mode, S) {
      const id = mode === 'x' ? rnd(Object.keys(CATS)) : mode; S.id = id; S.s = CATS[id]; S.secret = id;
      rack(4, 0.7, 0.5);
      const s = S.s;
      bottle('smp', { label: [mode === 'x' ? 'Solution X' : s.f, mode === 'x' ? 'unknown' : s.name.toLowerCase()], name: sampleName(this, s), drop: false, col: s.sol[0], a: s.sol[1], cap: 0x5c6670, hint: 'Tap an empty test tube to pour some in.' }, -2.8, -1.2);
      bottle('naoh', { label: ['NaOH(aq)', 'sodium hydroxide'], name: 'Aqueous sodium hydroxide, NaOH(aq)', hint: 'Tap a tube to add a few drops. Keep adding to reach excess.' }, -1.8, -1.2);
      bottle('nh3', { label: ['NH3(aq)', 'ammonia solution'], name: 'Aqueous ammonia, NH3(aq)', hint: 'Tap a tube to add a few drops. Keep adding to reach excess.' }, -0.8, -1.2);
      L.add('lit', L.make.paper(0xd9534f), { x: -3.4, z: 1.4, name: 'Damp red litmus paper', tagY: 0.4, hint: 'Tap a test tube to hold the paper at its mouth.' });
      bunsen(3.1, 0.2);
    },
    describe(t) {
      if (t.id === 'bun') return bunsenDescribe(t);
      if (!tubeOK(t)) return '';
      const s = t.s; if (!s.ion) return 'Empty and clean.';
      return `${sampleName(this, this.S.s)}${s.reag ? ` + ${REAG[s.reag]}${s.n >= 3 ? ' in excess' : ', a few drops'}` : ''}${s.warm ? ', warmed' : ''}.`;
    },
    actions(t) {
      if (t.id === 'bun') return bunsenActions(t);
      if (!tubeOK(t)) return [];
      return tubeActions(t, t.s.ion ? [{ label: 'Warm gently', fn: () => this.warmTube(t) }] : []);
    },
    holdHint: t => t.hint || 'Tap where you want to use it.',
    async warmTube(t) {
      if (!(await warm(t))) return;
      t.s.warm = true;
      if (t.s.reag === 'naoh' && t.s.id === 'nh4' || t.s.reag === 'nh3') { t.s.gas = 'NH3'; L.bubbles(t, 0.25, 3000); }
      ui.obs({ what: `${tubeName(t)} warmed`, see: t.s.gas ? 'a gas is given off' : 'no visible change' });
    },
    async apply(h, t) {
      const S = this.S, P = this;
      if (h.id === 'smp') {
        if (!tubeOK(t)) return false;
        if (t.s.ion) { L.toast('This tube already has something in it. Use an empty one, or select it and press Empty and wash.'); return true; }
        await L.pour(h, t, { during: () => L.fill(t, { level: 0.45, col: S.s.sol[0], a: S.s.sol[1] }, 650) });
        t.s = { ion: S.s.ion, id: S.id, n: 0 };
        if ([...L.things.values()].filter(x => tubeOK(x) && x.s.ion).length >= 2) P.tickNext(0);
        return true;
      }
      if (h.id === 'naoh' || h.id === 'nh3') {
        if (!tubeOK(t)) return false;
        const s = t.s;
        if (!s.ion) { L.toast('Pour some of the sample solution into this tube first.'); return true; }
        if (s.reag && s.reag !== h.id) { L.toast('Use a fresh tube for each reagent, so each result is clear.'); return true; }
        if (s.n >= 3) { L.toast('It is already in excess. Select the tube to warm it, or try the other reagent in another tube.'); return true; }
        s.reag = h.id; s.n++;
        const R = S.s[h.id], what = `${tubeName(t)}: ${sampleName(P, S.s)} + ${REAG[h.id]}`;
        if (s.n === 1) {
          await L.pour(h, t, { drops: 3, during: () => L.fill(t, R.p != null ? { level: t.c.level + 0.06, ppt: 0.85, pcol: R.p } : { level: t.c.level + 0.06 }, 900) });
          ui.obs({ what: what + ', a few drops', see: R.t });
          P.tickNext(h.id === 'naoh' ? 1 : 3);
        } else if (s.n === 2) {
          await L.pour(h, t, { drops: 3, during: () => L.fill(t, { level: t.c.level + 0.06 }, 500) });
          L.toast('Keep adding: it needs to be in excess.');
        } else {
          await L.pour(h, t, { drops: 6, during: () => L.fill(t, { level: t.c.level + 0.3 }, 1200) });
          await shake(t);
          if (R.dis) { const xc = R.xc || S.s.sol; await L.fill(t, { ppt: 0, col: xc[0], a: xc[1] }, 1100); }
          ui.obs({ what: what + ' in excess', see: R.xt });
          if (R.stand) L.fill(t, { pcol: 0x6a5524 }, 7000);
          P.tickNext(h.id === 'naoh' ? 2 : 3);
        }
        return true;
      }
      if (h.id === 'lit') {
        if (!tubeOK(t)) return false;
        if (!t.s.ion) { L.toast('This tube is empty. Hold the paper at the mouth of a tube you are testing.'); return true; }
        await paperTo(h, 0xd9534f, 10);
        await toMouth(h, t, false, -0.35); await L.wait(500);
        if (t.s.gas === 'NH3') {
          await paperTo(h, 0x4a6fd0, 900);
          ui.obs({ what: `${tubeName(t)}: damp red litmus paper at the mouth`, see: 'damp red litmus paper turns blue',
            why: t.s.reag === 'nh3' ? 'This ammonia comes from the aqueous ammonia you added, so it tells you nothing about the sample. That is why the test for NH₄⁺ uses sodium hydroxide.' : (P.mode === 'x' ? 'Ammonia is produced on warming.' : 'Ammonia is produced on warming, so NH₄⁺ ions are present.') });
          if (t.s.reag === 'naoh') P.tickNext(4);
        } else {
          await L.wait(600);
          ui.obs({ what: `${tubeName(t)}: damp red litmus paper at the mouth`, see: 'litmus paper stays red', why: t.s.reag === 'naoh' && !t.s.warm ? 'Warm the tube gently first: ammonia is only given off on warming.' : '' });
          if (t.s.reag === 'naoh' && t.s.warm) P.tickNext(4);
        }
        return true;
      }
      return false;
    },
    onDrop(t) { if (t.id === 'lit') t.paperMat.color.set(0xd9534f); },
    extra() { unknownQuiz(this, 'Which ion is in solution X?', CATS); },
  };
  function unknownQuiz(P, q, set) {
    if (P.mode !== 'x') return ui.extra('');
    const e = ui.extra('<div class="card" id="qz"></div>'), id = P.S.secret, s = set[id];
    quiz(e.querySelector('#qz'), q, Object.keys(set).map(k => ({ id: k, html: set[k].ion || set[k].f })), id,
      `Yes, it is ${s.ion || s.f}. Press Unknown X again for a new one.`, 'Not quite. Look back at your observations and the method, and try again.');
  }
  function bunsenDescribe(t) { return !t.lit ? 'Not lit. Tap Light it.' : t.air ? 'Blue, non-luminous flame: good for heating.' : 'Yellow, luminous flame: open the air hole to heat with it.'; }

  /* =====================================================================
     3. TESTS FOR ANIONS
     ===================================================================== */
  const ANS = {
    co3: { ion: 'CO3^2-', name: 'Sodium carbonate', f: 'Na2CO3' },
    cl: { ion: 'Cl^-', name: 'Sodium chloride', f: 'NaCl', ag: [0xf7f7f3, 'white precipitate'] },
    br: { ion: 'Br^-', name: 'Sodium bromide', f: 'NaBr', ag: [0xf0e2b4, 'cream precipitate'] },
    i: { ion: 'I^-', name: 'Sodium iodide', f: 'NaI', ag: [0xf0d63c, 'yellow precipitate'] },
    so4: { ion: 'SO4^2-', name: 'Sodium sulfate', f: 'Na2SO4' },
    so3: { ion: 'SO3^2-', name: 'Sodium sulfite', f: 'Na2SO3' },
    no3: { ion: 'NO3^-', name: 'Sodium nitrate', f: 'NaNO3' },
  };
  const anion = {
    id: 'anions', title: 'Tests for anions', kick: 'Identifying anions', blurb: 'Carbonate, halides, sulfate, sulfite and nitrate: one test each, with real fizzing and precipitates.',
    aim: 'Identify an anion. Use a fresh tube of sample for each test.',
    modes: Object.keys(ANS).map(k => ({ id: k, label: fm(ANS[k].ion) })).concat([{ id: 'x', label: 'Unknown X', x: true }]),
    method: [
      'Carbonate: add dilute acid. If it fizzes, bubble the gas through limewater.',
      'Chloride, bromide, iodide: acidify with dilute nitric acid, then add aqueous silver nitrate.',
      'Sulfate: acidify with dilute nitric acid, then add aqueous barium nitrate.',
      'Sulfite: add a small volume of acidified aqueous potassium manganate(VII).',
      'Nitrate: add aqueous sodium hydroxide, then aluminium foil. Warm carefully and hold damp red litmus paper at the mouth.',
    ],
    view: { yaw: 0, pitch: 0.42, dist: 12, tx: -0.2, ty: 1.0, tz: 0, w: 10.4 },
    idle: 'Pour some sample into a tube, then add the reagents for one test. Use a fresh tube for each test.',
    build(mode, S) {
      const id = mode === 'x' ? rnd(Object.keys(ANS)) : mode; S.id = id; S.s = ANS[id]; S.secret = id;
      rack(5, 1.7, 0.6);
      const s = S.s;
      bottle('smp', { label: [mode === 'x' ? 'Solution X' : s.f, mode === 'x' ? 'unknown' : s.name.toLowerCase()], name: mode === 'x' ? 'Solution X' : `${s.name} solution, ${s.f}`, drop: false, cap: 0x5c6670, hint: 'Tap an empty test tube to pour some in.' }, -4.8, -1.3);
      bottle('hcl', { label: ['HCl(aq)', 'dilute'], name: 'Dilute hydrochloric acid', drop: false, cap: 0xb83a2e, hint: 'Tap a tube to add some acid.' }, -4.1, -1.3);
      bottle('hno3', { label: ['HNO3(aq)', 'dilute'], name: 'Dilute nitric acid', drop: false, cap: 0xc9a227, hint: 'Tap a tube to acidify it.' }, -3.4, -1.3);
      bottle('ag', { label: ['AgNO3(aq)', 'silver nitrate'], name: 'Aqueous silver nitrate', amber: true, hint: 'Tap a tube to add a few drops.' }, -2.7, -1.3);
      bottle('ba', { label: ['Ba(NO3)2(aq)', 'barium nitrate'], name: 'Aqueous barium nitrate', hint: 'Tap a tube to add a few drops.' }, -2.0, -1.3);
      bottle('mn', { label: ['KMnO4', 'acidified'], name: 'Acidified aqueous potassium manganate(VII)', col: 0x7a1fa0, a: 1, hint: 'Tap a tube to add a small volume.' }, -1.3, -1.3);
      bottle('naoh', { label: ['NaOH(aq)', 'sodium hydroxide'], name: 'Aqueous sodium hydroxide', hint: 'Tap a tube to add some.' }, -0.6, -1.3);
      L.add('al', L.make.solid({ col: 0xd5d9dd, shape: 'foil', label: ['Al foil'] }), { x: -0.6, z: 1.5, name: 'Aluminium foil', tagY: 0.6, hint: 'Tap a tube to drop a piece in.' });
      L.add('lw', L.make.kit({ c: { level: 0.55, col: CLEAR } }), { x: 3.8, z: -1.3, name: 'Limewater, with a delivery tube', tagY: 2.5, hint: 'Tap the tube that is fizzing to bubble its gas through the limewater.' });
      L.add('lit', L.make.paper(0xd9534f), { x: -4.6, z: 1.5, name: 'Damp red litmus paper', tagY: 0.4, hint: 'Tap a test tube to hold the paper at its mouth.' });
      bunsen(4.2, 1.1);
    },
    describe(t) {
      if (t.id === 'bun') return bunsenDescribe(t);
      if (t.id === 'lw') return 'Pick it up, then tap a fizzing tube.';
      if (!tubeOK(t)) return '';
      const s = t.s; if (!s.ion) return 'Empty and clean.';
      const bits = [s.hcl && 'dilute HCl', s.hno3 && 'dilute HNO3', s.ag && 'silver nitrate', s.ba && 'barium nitrate', s.mn && 'acidified KMnO4', s.naoh && 'NaOH(aq)', s.al && 'aluminium foil', s.warm && 'warmed'].filter(Boolean);
      return (this.mode === 'x' ? 'Solution X' : `${this.S.s.name} solution`) + (bits.length ? ' + ' + bits.join(', ') : '') + '.';
    },
    actions(t) {
      if (t.id === 'bun') return bunsenActions(t);
      if (!tubeOK(t)) return [];
      return tubeActions(t, t.s.ion ? [{ label: 'Warm carefully', fn: () => this.warmTube(t) }] : []);
    },
    holdHint: t => t.hint || 'Tap where you want to use it.',
    async warmTube(t) {
      if (!(await warm(t))) return;
      const s = t.s; s.warm = true;
      if (s.naoh && s.al) {
        s.gas = s.id === 'no3' ? 'NH3' : 'H2'; s.gasUntil = now() + 60000; L.bubbles(t, 0.6, 60000);
        ui.obs({ what: `${tubeName(t)} warmed`, see: 'effervescence (the aluminium reacts with the alkali)', why: 'Now test the gas with damp red litmus paper.' });
      } else if ((s.hcl || s.hno3 || s.mn) && s.id === 'so3' && !s.mnDone) { s.gas = 'SO2'; s.gasUntil = now() + 20000; ui.obs({ what: `${tubeName(t)} warmed`, see: 'a gas with a choking smell is given off' }); }
      else ui.obs({ what: `${tubeName(t)} warmed`, see: 'no visible change' });
    },
    async apply(h, t) {
      const S = this.S, P = this, X = P.mode === 'x';
      const what = x => `${tubeName(t)}: ${x}`;
      if (h.id === 'lw') {
        if (!tubeOK(t)) return false;
        const s = t.s, gas = s.gasUntil > now() ? s.gas : null;
        if (!gas) { L.toast(s.gas ? 'The fizzing has stopped, so no more gas is coming off. Use a fresh tube: add the acid, then bring the limewater straight away.' : 'No gas is coming off this tube.'); return true; }
        if (h.c.ppt > 0.05) await L.fill(h, { ppt: 0 }, 300);
        const plug = L.mouthWorld(t).add(V(0, -0.08, 0)), pos = plug.clone().sub(h.plug);
        await L.moveTo(h, pos.clone().add(V(0, 0.6, 0)), 0, 420); await L.moveTo(h, pos, 0, 300);
        L.bubbles(h, 0.8, 3200, h.tubeT);
        if (gas === 'CO2') { await L.fill(h, { ppt: 0.75, pcol: 0xf2f2ee }, 2600); ui.obs({ what: what('gas bubbled through limewater'), see: 'limewater turns milky', why: X ? '' : 'Carbon dioxide is produced, so carbonate ions are present.' }); P.tickNext(0); }
        else { await L.wait(2600); ui.obs({ what: what('gas bubbled through limewater'), see: 'limewater stays colourless' }); }
        await L.moveTo(h, pos.clone().add(V(0, 0.6, 0)), 0, 300);
        return true;
      }
      if (h.id === 'lit') {
        if (!tubeOK(t)) return false;
        if (!t.s.ion) { L.toast('This tube is empty. Hold the paper at the mouth of a tube you are testing.'); return true; }
        await paperTo(h, 0xd9534f, 10);
        await toMouth(h, t, false, -0.35); await L.wait(500);
        const gas = t.s.gasUntil > now() ? t.s.gas : null;
        if (gas === 'NH3') {
          await paperTo(h, 0x4a6fd0, 900);
          ui.obs({ what: what('damp red litmus paper at the mouth'), see: 'damp red litmus paper turns blue', why: X ? 'Ammonia is produced.' : 'Ammonia is produced, so nitrate ions are present.' }); P.tickNext(4);
        } else {
          await L.wait(500);
          ui.obs({ what: what('damp red litmus paper at the mouth'), see: 'litmus paper stays red', why: t.s.naoh && t.s.al && !t.s.warm ? 'Warm the tube carefully first.' : '' });
          if (t.s.naoh && t.s.al && t.s.warm) P.tickNext(4);
        }
        return true;
      }
      if (!tubeOK(t)) return false;
      const s = t.s;
      if (h.id === 'smp') {
        if (s.ion) { L.toast('This tube already has something in it. Use an empty one, or select it and press Empty and wash.'); return true; }
        await L.pour(h, t, { during: () => L.fill(t, { level: 0.4, col: CLEAR, a: 0 }, 600) });
        t.s = { ion: S.s.ion, id: S.id }; return true;
      }
      if (!s.ion) { L.toast('Pour some of the sample into this tube first.'); return true; }
      const fizzIfCarbonate = async () => {
        if (s.id === 'co3' && !s.co3gone) { s.co3gone = true; s.gas = 'CO2'; s.gasUntil = now() + 90000; L.bubbles(t, 0.95, 90000); return true; }
        return false;
      };
      if (h.id === 'hcl' || h.id === 'hno3') {
        if (s[h.id]) { L.toast('You have already added that acid to this tube. Use a fresh tube for another test.'); return true; }
        await L.pour(h, t, { during: () => L.fill(t, { level: t.c.level + 0.18 }, 500) });
        s[h.id] = true;
        const fz = await fizzIfCarbonate();
        ui.obs({ what: what(`dilute ${h.id === 'hcl' ? 'hydrochloric' : 'nitric'} acid added`), see: fz ? 'effervescence (fizzing)' : 'no visible change', why: fz ? 'Bubble the gas through limewater to see what it is.' : '' });
        return true;
      }
      if (h.id === 'ag' || h.id === 'ba') {
        const nm = h.id === 'ag' ? 'aqueous silver nitrate' : 'aqueous barium nitrate';
        if (!s.hcl && !s.hno3) { L.toast('Acidify with dilute nitric acid first. Without acid, carbonate ions would also give a precipitate.'); return true; }
        if (s[h.id]) { L.toast('You have already added that. Use a fresh tube for another test.'); return true; }
        s[h.id] = true;
        let pc = null, see = 'no visible change (no precipitate)', why = '', warn = false;
        if (h.id === 'ag') {
          if (s.hcl) { pc = 0xf7f7f3; see = 'white precipitate'; warn = true; why = 'But hydrochloric acid contains chloride ions, so you get a white precipitate whatever the sample. Acidify with dilute nitric acid instead.'; }
          else if (ANS[s.id].ag) { pc = ANS[s.id].ag[0]; see = ANS[s.id].ag[1]; why = X ? '' : `${see[0].toUpperCase() + see.slice(1)} shows ${ANS[s.id].ion} ions.`; }
          if (s.hno3 && !s.hcl) P.tickNext(1);
        } else {
          if (s.id === 'so4') { pc = 0xf7f7f3; see = 'white precipitate'; why = X ? '' : 'A white precipitate with barium nitrate shows sulfate ions.'; }
          if (s.hcl && !s.hno3) why = (why ? why + ' ' : '') + 'The syllabus test acidifies with dilute nitric acid.';
          if (s.hno3) P.tickNext(2);
        }
        await L.pour(h, t, { drops: 3, during: () => L.fill(t, pc != null ? { level: t.c.level + 0.06, ppt: 0.85, pcol: pc } : { level: t.c.level + 0.06 }, 900) });
        ui.obs({ what: what(`${nm} added`), see, why, warn });
        return true;
      }
      if (h.id === 'mn') {
        if (s.mn) { L.toast('Already added. Use a fresh tube for another test.'); return true; }
        s.mn = true;
        await L.pour(h, t, { drops: 4, during: () => L.fill(t, { level: t.c.level + 0.1, col: 0x7a1fa0, a: 0.85 }, 600) });
        await L.wait(700);
        const fz = await fizzIfCarbonate();
        let see = 'stays purple', why = '';
        if (s.id === 'so3') { await L.fill(t, { col: CLEAR, a: 0 }, 1500); see = 'the acidified aqueous potassium manganate(VII) changes colour from purple to colourless'; why = X ? '' : 'This shows sulfite ions.'; s.mnDone = true; }
        else if (s.id === 'i') { await L.fill(t, { col: 0xa0581c, a: 0.8 }, 1500); see = 'the purple colour disappears and the solution turns brown'; why = X ? '' : 'Iodide ions are oxidised to brown iodine. This is not the sulfite result: use silver nitrate to test for iodide.'; }
        if (fz) see = 'effervescence; ' + see;
        ui.obs({ what: what('acidified aqueous potassium manganate(VII) added'), see, why });
        P.tickNext(3);
        return true;
      }
      if (h.id === 'naoh') {
        if (s.naoh) { L.toast('You have already added sodium hydroxide to this tube.'); return true; }
        await L.pour(h, t, { drops: 5, during: () => L.fill(t, { level: t.c.level + 0.15 }, 600) });
        s.naoh = true;
        L.toast(s.al ? 'Sodium hydroxide added.' : 'Sodium hydroxide added. Now add aluminium foil, then warm carefully.');
        return true;
      }
      if (h.id === 'al') {
        if (!s.naoh) { L.toast('Add aqueous sodium hydroxide first, then the aluminium foil.'); return true; }
        if (s.al) { L.toast('There is already foil in this tube.'); return true; }
        const p = await L.dropSolid(h, t, { scale: 0.5 }); t.pieces.push(p); s.al = true;
        L.toast('Foil added. Now select the tube and warm it carefully.');
        return true;
      }
      return false;
    },
    onDrop(t) { if (t.id === 'lit') t.paperMat.color.set(0xd9534f); },
    extra() { unknownQuiz(this, 'Which ion is in solution X?', ANS); },
  };

  /* =====================================================================
     4. TESTS FOR GASES
     ===================================================================== */
  const GASES = {
    h2: { f: 'H2', name: 'Hydrogen', make: 'Magnesium ribbon in dilute hydrochloric acid', liq: [CLEAR, 0], solid: { col: 0xc9ccce, shape: 'ribbon' }, fizz: 0.9 },
    o2: { f: 'O2', name: 'Oxygen', make: 'Hydrogen peroxide with manganese(IV) oxide', liq: [0x34312e, 0.55], ppt: 0x2a2724, fizz: 0.9 },
    co2: { f: 'CO2', name: 'Carbon dioxide', make: 'Marble chips (calcium carbonate) in dilute hydrochloric acid', liq: [CLEAR, 0], solid: { col: 0xf1efe8, shape: 'lump' }, fizz: 0.85 },
    nh3: { f: 'NH3', name: 'Ammonia', make: 'Ammonium chloride and sodium hydroxide solution, warmed', liq: [CLEAR, 0], fizz: 0.3 },
    cl2: { f: 'Cl2', name: 'Chlorine', make: 'Bleach and dilute hydrochloric acid (done in a fume cupboard)', liq: [0xd8e79a, 0.45], fizz: 0.45, tint: true },
    so2: { f: 'SO2', name: 'Sulfur dioxide', make: 'Sodium sulfite and dilute hydrochloric acid, warmed', liq: [CLEAR, 0], fizz: 0.35 },
  };
  // [what you see, effect] for each test on each gas
  const GT = {
    ls: { name: 'lighted splint at the mouth', h2: ['the gas pops with a lighted splint', 'pop'], o2: ['the splint burns more brightly', 'bright'], co2: ['the splint goes out', 'out'], nh3: ['the splint goes out', 'out'], cl2: ['the splint goes out', 'out'], so2: ['the splint goes out', 'out'] },
    gs: { name: 'glowing splint in the tube', h2: ['the glowing splint does not relight', 'out'], o2: ['the glowing splint relights', 'relight'], co2: ['the glowing splint goes out', 'out'], nh3: ['the glowing splint does not relight', 'out'], cl2: ['the glowing splint does not relight', 'out'], so2: ['the glowing splint does not relight', 'out'] },
    lw: { name: 'bubbled through limewater', h2: ['limewater stays colourless'], o2: ['limewater stays colourless'], co2: ['limewater turns milky', 'milky'], nh3: ['limewater stays colourless'], cl2: ['limewater does not turn milky'], so2: ['limewater turns milky', 'milky'] },
    mn: { name: 'bubbled through acidified aqueous potassium manganate(VII)', h2: ['stays purple'], o2: ['stays purple'], co2: ['stays purple'], nh3: ['stays purple'], cl2: ['stays purple'], so2: ['turns from purple to colourless', 'clear'] },
    rl: { name: 'damp red litmus paper at the mouth', h2: ['no change'], o2: ['no change'], co2: ['no change'], nh3: ['damp red litmus paper turns blue', 0x4a6fd0], cl2: ['damp litmus paper is bleached (turns white)', 0xf3f0e8], so2: ['no change (stays red)'] },
    bl: { name: 'damp blue litmus paper at the mouth', h2: ['no change'], o2: ['no change'], co2: ['slowly turns red', 0xd9534f], nh3: ['no change (stays blue)'], cl2: ['turns red, then is bleached white', 0xd9534f, 0xf3f0e8], so2: ['turns red', 0xd9534f] },
  };
  const KEY = { h2: 'ls', o2: 'gs', co2: 'lw', nh3: 'rl', cl2: 'bl', so2: 'mn' };
  const STEP = { ls: 0, gs: 1, lw: 2, rl: 3, bl: 4, mn: 5 };
  const gas = {
    id: 'gases', title: 'Tests for gases', kick: 'Identifying gases', blurb: 'Squeaky pop, relit splint, milky limewater, litmus and manganate(VII): test all six gases.',
    aim: 'Identify a gas with the right test. Try the other tests too, to see what does not happen.',
    modes: Object.keys(GASES).map(k => ({ id: k, label: fm(GASES[k].f) })).concat([{ id: 'x', label: 'Unknown gas X', x: true }]),
    method: [
      'Hydrogen: hold a lighted splint at the mouth of the tube.',
      'Oxygen: put a glowing splint into the tube.',
      'Carbon dioxide: bubble the gas through limewater.',
      'Ammonia: hold damp red litmus paper at the mouth.',
      'Chlorine: hold damp litmus paper at the mouth.',
      'Sulfur dioxide: bubble the gas through acidified aqueous potassium manganate(VII).',
    ],
    view: { yaw: 0, pitch: 0.4, dist: 10.5, tx: -0.4, ty: 1.1, tz: 0, w: 9 },
    idle: 'Pick up a test (a splint, litmus paper or a delivery tube) and tap the gas tube.',
    build(mode, S) {
      const id = mode === 'x' ? rnd(Object.keys(GASES)) : mode; S.id = id; S.g = GASES[id]; S.secret = id;
      const g = S.g, X = mode === 'x';
      const [t] = rack(1, 0, 0.4, null, [X ? 'Gas X' : `${g.name}: ${g.make.toLowerCase()}`]);
      t.c.level = X ? 0 : 0.5; t.c.col.set(g.liq[0]); t.c.a = g.liq[1]; if (!X && g.ppt) { t.c.ppt = 0.6; t.c.pcol.set(g.ppt); }
      L.look(t); t.s = { gen: true };
      if (X) {
        const bung = L.mesh(new T.CylinderGeometry(0.115, 0.09, 0.18, 12), L.lam(0xb3402f), 0, 1.55, 0, t.g); t.bung = bung;
        if (g.tint) { t.c.level = 1.35; t.c.col.set(0xdfeaa0); t.c.a = 0.12; L.look(t); }
      } else {
        if (g.solid) { const sd = L.make.solid(g.solid); const p = sd.makePiece(); p.scale.setScalar(0.5); if (g.solid.shape === 'ribbon') { p.rotation.z = Math.PI / 2; p.position.y = 0.2; } else p.position.y = 0.06; t.g.add(p); sd.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
        L.bubbles(t, g.fizz, Infinity);
      }
      const tool = (id2, made, z, name, extra) => L.add(id2, made, Object.assign({ x: -4.4, z, name, tagY: 0.45, hint: 'Tap the gas tube to test the gas.' }, extra));
      tool('ls', L.make.splint('lit'), -1.0, 'Lighted splint', { orig: 'lit' });
      tool('gs', L.make.splint('glow'), -0.45, 'Glowing splint', { orig: 'glow' });
      tool('rl', L.make.paper(0xd9534f), 0.5, 'Damp red litmus paper', { orig: 0xd9534f });
      tool('bl', L.make.paper(0x4a6fd0), 1.1, 'Damp blue litmus paper', { orig: 0x4a6fd0 });
      L.add('lw', L.make.kit({ c: { level: 0.55, col: CLEAR } }), { x: 2.2, z: -1.2, name: 'Limewater, with a delivery tube', tagY: 2.5, hint: 'Tap the gas tube to bubble the gas through.' });
      L.add('mn', L.make.kit({ c: { level: 0.55, col: 0x7a1fa0, a: 0.85 } }), { x: 3.6, z: -1.2, name: 'Acidified aqueous potassium manganate(VII), with a delivery tube', tagY: 2.5, hint: 'Tap the gas tube to bubble the gas through.' });
      if (!X) ui.obs({ what: 'Making the gas', see: g.make, why: g.f === 'Cl2' ? 'Chlorine is toxic: this is done in a fume cupboard.' : '' });
    },
    describe(t) { return t.s && t.s.gen ? (this.mode === 'x' ? 'A stoppered tube of an unknown gas.' : 'Gas is being made in this tube.') : ''; },
    actions() { return []; },
    holdHint: t => t.hint || 'Tap the gas tube.',
    async apply(h, t) {
      const S = this.S, P = this, X = P.mode === 'x', test = GT[h.id];
      if (!test || !t.s || !t.s.gen) return false;
      if (t.bung) { t.bung.visible = false; L.kick(); }
      const [see, fx, fx2] = test[S.id], what = `Gas${X ? ' X' : ''}: ${test.name}`;
      if (h.id === 'ls' || h.id === 'gs') {
        L.splintMode(h, h.orig);
        await toMouth(h, t, h.id === 'gs', h.id === 'gs' ? -1.0 : -0.45); await L.wait(450);
        if (fx === 'pop') { L.sound('pop'); await flash(L.mouthWorld(t).add(V(0, 0.1, 0))); }
        else if (fx === 'bright') { L.splintMode(h, 'bright'); await L.wait(1400); }
        else if (fx === 'relight') { L.splintMode(h, 'lit'); await L.wait(1200); }
        else { L.splintMode(h, 'out'); await L.wait(900); }
      } else if (h.id === 'rl' || h.id === 'bl') {
        h.paperMat.color.set(h.orig);
        await toMouth(h, t, false, -0.35); await L.wait(500);
        if (fx != null) { await paperTo(h, fx, h.id === 'bl' && S.id === 'co2' ? 1800 : 900); if (fx2 != null) { await L.wait(400); await paperTo(h, fx2, 900); } }
        else await L.wait(700);
      } else {
        if (h.c.ppt > 0.05 || h.c.a < 0.5 && h.id === 'mn') await L.fill(h, h.id === 'mn' ? { ppt: 0, col: 0x7a1fa0, a: 0.85 } : { ppt: 0 }, 300);
        const plug = L.mouthWorld(t).add(V(0, -0.08, 0)), pos = plug.clone().sub(h.plug);
        await L.moveTo(h, pos.clone().add(V(0, 0.6, 0)), 0, 420); await L.moveTo(h, pos, 0, 300);
        L.bubbles(h, 0.8, 3000, h.tubeT);
        if (fx === 'milky') await L.fill(h, { ppt: 0.75, pcol: 0xf2f2ee }, 2500);
        else if (fx === 'clear') await L.fill(h, { col: CLEAR, a: 0 }, 2500);
        else await L.wait(2500);
        await L.moveTo(h, pos.clone().add(V(0, 0.6, 0)), 0, 300);
      }
      const key = KEY[S.id] === h.id || (S.id === 'cl2' && h.id === 'rl');
      ui.obs({ what, see, why: key && !X ? `This is the test for ${GASES[S.id].name.toLowerCase()}.` : (S.id === 'so2' && h.id === 'lw' && !X ? 'Sulfur dioxide also turns limewater milky, so use acidified potassium manganate(VII) to tell it from carbon dioxide.' : '') });
      P.tickNext(STEP[h.id]);
      return true;
    },
    onDrop(t) { if (t.orig != null) { if (t.paperMat) t.paperMat.color.set(t.orig); else L.splintMode(t, t.orig); } },
    extra() {
      if (this.mode !== 'x') return ui.extra('');
      const e = ui.extra('<div class="card" id="qz"></div>'), id = this.S.secret;
      quiz(e.querySelector('#qz'), 'Which gas is X?', Object.keys(GASES).map(k => ({ id: k, html: GASES[k].f })), id,
        `Yes, it is ${GASES[id].name.toLowerCase()}. Press Unknown gas X again for a new one.`, 'Not quite. Which test gave a positive result? Try again.');
    },
  };
  async function flash(p) {
    const m = L.mesh(new T.SphereGeometry(0.2, 12, 8), new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.9, depthWrite: false }), p.x, p.y, p.z);
    m.renderOrder = 7; L.get('t1').g.parent.add(m);
    await L.tween(380, k => { m.scale.setScalar(1 + k * 2.2); m.material.opacity = 0.9 * (1 - k); });
    m.parent.remove(m); m.geometry.dispose(); m.material.dispose();
  }

  /* =====================================================================
     5. INDICATORS AND pH
     ===================================================================== */
  const SOLS = [
    { id: 'hcl', name: 'Dilute hydrochloric acid', short: 'HCl', pH: 1, kind: 'strong acid' },
    { id: 'eth', name: 'Ethanoic acid', short: 'ethanoic', pH: 3, kind: 'weak acid' },
    { id: 'w', name: 'Pure water', short: 'water', pH: 7, kind: 'neutral' },
    { id: 'hco3', name: 'Sodium hydrogencarbonate solution', short: 'NaHCO3', pH: 8, kind: 'weak alkali' },
    { id: 'nh3', name: 'Aqueous ammonia', short: 'NH3(aq)', pH: 11, kind: 'weak alkali' },
    { id: 'naoh', name: 'Aqueous sodium hydroxide', short: 'NaOH', pH: 13, kind: 'strong alkali' },
  ];
  const UI_SCALE = [0xd7263d, 0xe5372c, 0xf05a26, 0xf48a24, 0xf7b525, 0xe3cf2a, 0x2fa34a, 0x1f9a8a, 0x2a86c0, 0x2a6ac8, 0x2a56c6, 0x3d3fb5, 0x5634a8, 0x6b2fa0];
  const INDS = {
    lit: { name: 'Litmus solution', short: 'Litmus', bottle: 0x7d4f9e, a: 0.8, c: pH => pH < 7 ? [0xd2343a, 'red'] : pH === 7 ? [0x7d4f9e, 'purple'] : [0x3f5fbf, 'blue'] },
    mo: { name: 'Methyl orange', short: 'Methyl orange', bottle: 0xef7a1f, a: 0.85, c: pH => pH <= 3 ? [0xd83a2c, 'red'] : [0xf2c21b, 'yellow'] },
    tp: { name: 'Thymolphthalein', short: 'Thymolphthalein', bottle: CLEAR, a: 0, c: pH => pH < 10 ? [null, 'colourless'] : [0x2457d6, 'blue'] },
    ui: { name: 'Universal indicator', short: 'Universal indicator', bottle: 0x2fa34a, a: 0.8, c: pH => [UI_SCALE[Math.min(13, pH - 1)], { 1: 'red', 3: 'orange', 7: 'green', 8: 'blue-green', 11: 'blue', 13: 'purple' }[pH]] },
  };
  const indicator = {
    id: 'indicators', title: 'Indicators and pH', kick: 'Acids, bases and salts', blurb: 'Litmus, methyl orange, thymolphthalein and universal indicator in six acids and alkalis.',
    aim: 'See how each indicator shows acids and alkalis, and find pH with universal indicator.',
    method: [
      'Add a few drops of an indicator to each solution.',
      'Litmus, methyl orange and thymolphthalein only tell you acid or alkali. Note each colour.',
      'Use universal indicator and compare the colour with the pH chart to find the pH.',
    ],
    view: { yaw: 0, pitch: 0.42, dist: 9, tx: 0.6, ty: 0.9, tz: 0, w: 7.6 },
    idle: 'Pick up an indicator bottle and tap a test tube to add a few drops.',
    build(mode, S) {
      S.grid = {};
      const tubes = rack(6, -0.9, 0.5, SOLS.map(s => s.short), SOLS.map(s => s.name));
      tubes.forEach((t, i) => { t.sol = SOLS[i]; t.c.level = 0.5; L.look(t); });
      Object.keys(INDS).forEach((k, i) => bottle(k, { label: [INDS[k].short.split(' ')[0], INDS[k].short.split(' ')[1] || 'indicator'], name: INDS[k].name, col: INDS[k].bottle, a: INDS[k].a, hint: 'Tap a test tube to add a few drops.' }, 1.6 + i * 0.8, -0.9));
    },
    describe(t) { return t.sol ? (t.s.ind ? `Has ${INDS[t.s.ind].name.toLowerCase()} in it.` : 'No indicator yet.') : ''; },
    actions(t) { return t.sol && t.s.ind ? [{ label: 'Empty and refill', ghost: true, fn: () => this.refill(t) }] : []; },
    async refill(t) { await L.fill(t, { col: CLEAR, a: 0, level: 0.5 }, 450); t.s = {}; },
    async apply(h, t) {
      if (!INDS[h.id] || !t.sol) return false;
      if (t.s.ind) { L.toast(`This tube already has ${INDS[t.s.ind].name.toLowerCase()} in it. Select it and press Empty and refill, or use Fresh tubes.`); return true; }
      const ind = INDS[h.id], [col, word] = ind.c(t.sol.pH);
      t.s.ind = h.id;
      await L.pour(h, t, { drops: 3, during: () => L.fill(t, { level: 0.55, col: col ?? CLEAR, a: col == null ? 0 : 0.85 }, 900) });
      this.S.grid[t.sol.id + h.id] = [col, word];
      ui.obs({ what: `${ind.name} in ${t.sol.name.toLowerCase()}`, see: word, why: h.id === 'ui' ? `pH ${t.sol.pH}: ${t.sol.kind}.` : '' });
      this.tickNext(0); this.tickNext(h.id === 'ui' ? 2 : 1);
      this.extra();
      return true;
    },
    extra() {
      const g = this.S.grid, ks = Object.keys(INDS);
      const rows = SOLS.map(s => `<tr><td>${fm(s.short)}</td>${ks.map(k => { const r = g[s.id + k]; return `<td>${r ? sw(r[0]) + r[1] : '<span class="cross">–</span>'}</td>`; }).join('')}</tr>`).join('');
      const e = ui.extra(`<div class="card"><h3>Results</h3><table class="grid-t"><tr><th>Solution</th>${ks.map(k => `<th>${INDS[k].short}</th>`).join('')}</tr>${rows}</table>
        <div class="row-btns"><button type="button" class="btn ghost" id="bFresh">Fresh tubes</button></div></div>
        <div class="card"><h3>Universal indicator pH chart</h3><div class="uichart">${UI_SCALE.map((c, i) => `<span style="background:#${new T.Color(c).getHexString()}">${i + 1}</span>`).join('')}</div>
        <p>pH 1–6 acid (lower is stronger) · pH 7 neutral · pH 8–14 alkali (higher is stronger)</p></div>`);
      e.querySelector('#bFresh').onclick = () => L.run(async () => { for (const t of L.things.values()) if (t.sol) { t.s = {}; L.fill(t, { col: CLEAR, a: 0, level: 0.5 }, 450); } await L.wait(460); });
    },
  };

  /* =====================================================================
     6. TITRATION
     ===================================================================== */
  const titration = {
    id: 'titration', title: 'Acid–alkali titration', kick: 'Quantitative chemistry', blurb: 'Fill a burette, pipette the alkali, find the end-point drop by drop, then work out the concentration.',
    aim: 'Find the concentration of sodium hydroxide using 0.100 mol/dm³ hydrochloric acid.',
    method: [
      'Rinse the burette with the acid, fill it, and read the initial volume at the bottom of the meniscus.',
      'Use a pipette and pipette filler to put 25.0 cm³ of sodium hydroxide into a conical flask on a white tile.',
      'Add a few drops of indicator (methyl orange or thymolphthalein).',
      'Run in the acid while swirling. Go drop by drop near the end-point.',
      'Stop at the colour change and record the final reading. Repeat until two titres agree within 0.10 cm³.',
    ],
    view: { yaw: 0.1, pitch: 0.22, dist: 14, tx: 0, ty: 3.2, tz: 0, w: 6.2, fp: -0.3 },
    idle: 'Pick up the hydrochloric acid and tap the burette to fill it.',
    build(mode, S) {
      S.c = Math.round((0.08 + Math.random() * 0.025) * 1000) / 1000;
      S.need = 25.0 * S.c / 0.100; S.rows = []; S.reading = null; S.init = null; S.flask = false; S.ind = null;
      L.add('tile', L.make.tile(), { x: 0, z: 0.35, off: true });
      L.add('fl', L.make.flask({ s: 0.95 }), { x: 0, y: 0.04, z: 0.35, name: 'Conical flask', tagY: 1.5 });
      L.add('bur', L.make.burette(), { x: 0, z: 0.35, name: 'Burette', tagY: 7.5, ringR: 0.3 });
      bottle('acid', { label: ['HCl(aq)', '0.100 mol/dm³'], name: 'Hydrochloric acid, 0.100 mol/dm³', drop: false, cap: 0xb83a2e, hint: 'Tap the burette to fill it.' }, -2.6, -0.8);
      bottle('alk', { label: ['NaOH(aq)', 'concentration ?'], name: 'Aqueous sodium hydroxide (unknown concentration)', drop: false, cap: 0x2f5e8c, hint: 'Tap the conical flask to pipette 25.0 cm³ into it.' }, -1.6, -0.8);
      bottle('mo', { label: ['Methyl', 'orange'], name: 'Methyl orange indicator', col: 0xef7a1f, a: 0.85, hint: 'Tap the flask to add a few drops.' }, 1.6, -0.8);
      bottle('tp', { label: ['Thymol-', 'phthalein'], name: 'Thymolphthalein indicator', hint: 'Tap the flask to add a few drops.' }, 2.6, -0.8);
    },
    describe(t) {
      const S = this.S;
      if (t.id === 'bur') return S.reading == null ? 'Empty. Pick up the acid and tap the burette to fill it.' : `Reading: ${S.reading.toFixed(2)} cm³.`;
      if (t.id === 'fl') return !S.flask ? 'Empty.' : `25.0 cm³ of sodium hydroxide${S.ind ? ' with ' + (S.ind === 'mo' ? 'methyl orange' : 'thymolphthalein') : ''}.`;
      return '';
    },
    actions(t) { return t.id === 'fl' && this.S.flask ? [{ label: 'Empty and wash', ghost: true, fn: () => this.washFlask() }] : []; },
    async washFlask() { const S = this.S, f = L.get('fl'); await L.fill(f, { level: 0, col: CLEAR, a: 0 }, 450); S.flask = false; S.ind = null; S.added = 0; if (S.reading != null) S.init = S.reading; this.extra(); },
    colour() {
      const S = this.S, v = S.added, n = S.need;
      if (S.ind === 'mo') return v < n - 0.025 ? [0xf2c21b, 0.8] : v <= n + 0.05 ? [0xf08a24, 0.82] : [0xe0402e, 0.85];
      if (S.ind === 'tp') return v < n - 0.025 ? [0x2457d6, 0.8 * Math.min(1, 0.35 + (n - v) / 0.4)] : [CLEAR, 0];
      return [CLEAR, 0];
    },
    async fillBurette(h, t) {
      const S = this.S;
      t.c.level = 6.6; t.c.col.set(0xbfdcef); t.c.a = 0.45; L.look(t);   // the same pale blue as the magnified scale
      const start = 50;
      S.init = Math.round(Math.random() * 30) * 0.05; S.added = 0;
      await L.pour(h, t, { during: () => L.tween(1300, k => { S.reading = start + (S.init - start) * k; t.reading = S.reading; t.setLevel(); }) });
      S.reading = S.init; t.reading = S.reading; t.setLevel();
      ui.obs({ what: 'Burette filled with hydrochloric acid', see: `initial reading: ${S.init.toFixed(2)} cm³` });
      this.tickNext(0); this.extra();
    },
    async apply(h, t) {
      const S = this.S;
      if (h.id === 'acid' && t.id === 'bur') {
        if (S.added > 0) { L.toast('Finish this titration first: record the end-point, then press Set up the next titration (or empty and wash the flask).'); return true; }
        if (S.reading != null && S.reading <= 1.5) { L.toast('The burette is already filled.'); return true; }
        await this.fillBurette(h, t); return true;
      }
      if (h.id === 'alk' && t.id === 'fl') {
        if (S.flask) { L.toast('The flask already has sodium hydroxide in it. Select it to empty and wash it.'); return true; }
        await L.pour(h, t, { during: () => L.fill(t, { level: 0.27, col: CLEAR, a: 0 }, 900) });
        S.flask = true; S.added = 0;
        ui.obs({ what: 'Pipette', see: '25.0 cm³ of aqueous sodium hydroxide put into the conical flask' });
        this.tickNext(1); this.extra(); return true;
      }
      if ((h.id === 'mo' || h.id === 'tp') && t.id === 'fl') {
        if (!S.flask) { L.toast('Pipette the sodium hydroxide into the flask first.'); return true; }
        if (S.ind) { L.toast('There is already indicator in the flask.'); return true; }
        S.ind = h.id; const [c, a] = this.colour();
        await L.pour(h, t, { drops: 3, during: () => L.fill(t, { col: c, a }, 800) });
        ui.obs({ what: `${h.id === 'mo' ? 'Methyl orange' : 'Thymolphthalein'} added to the alkali`, see: h.id === 'mo' ? 'yellow' : 'blue', why: h.id === 'mo' ? 'At the end-point it turns orange. Too much acid makes it red.' : 'At the end-point it turns colourless.' });
        this.tickNext(2); this.extra(); return true;
      }
      return false;
    },
    // run acid in: dv cm³ over ms
    flowTo(dv) {
      const S = this.S, f = L.get('fl'), b = L.get('bur');
      dv = Math.min(dv, 50 - (S.init + S.added));
      if (dv <= 0.0005) { if (!S.emptyTold) { S.emptyTold = true; L.toast('The burette is empty (50.00 cm³). Empty and wash the flask, then refill the burette with the acid.'); } return; }
      S.emptyTold = false;
      S.added = Math.round((S.added + dv) * 1000) / 1000; S.reading = Math.min(50, S.init + S.added);
      b.reading = S.reading; b.setLevel();
      const [c, a] = this.colour(); f.c.col.set(c); f.c.a = a; f.c.level = 0.27 + S.added * 0.0095; L.look(f); L.kick();
      this.showReading();
    },
    showReading() {
      const S = this.S, el = D.getElementById('tRead'); if (!el) return;
      el.textContent = S.reading == null ? '—' : S.reading.toFixed(2);
      drawMag(D.getElementById('tMag'), S.reading);
    },
    extra() {
      const S = this.S, ready = S.reading != null && S.flask && S.ind, P = this;
      const rows = S.rows.map((r, i) => `<tr class="${r.conc ? 'conc' : ''}"><td>${i ? 'Run ' + i : 'Rough'}</td><td class="num">${r.fin.toFixed(2)}</td><td class="num">${r.init.toFixed(2)}</td><td class="num"><b>${r.titre.toFixed(2)}</b></td></tr>`).join('');
      const e = ui.extra(`<div class="card"><h3>Burette</h3>
        <div class="tit-read"><canvas id="tMag" width="184" height="300" aria-hidden="true"></canvas>
        <div><p class="sm">Reading (bottom of the meniscus)</p><p class="big"><span id="tRead">—</span> cm³</p>
        <p class="sm">${S.reading == null ? 'Fill the burette first.' : !S.flask ? 'Pipette the alkali into the flask.' : !S.ind ? 'Add a few drops of indicator.' : 'Run the acid in. Swirl. Watch for the colour change.'}</p></div></div>
        <div class="row-btns"><button type="button" class="btn hold" id="tOpen" ${ready ? '' : 'disabled'}>Hold to open the tap</button>
        <button type="button" class="btn ghost" id="tDrop" ${ready ? '' : 'disabled'}>Add one drop</button>
        <button type="button" class="btn ghost" id="tRec" ${ready && S.added > 0 ? '' : 'disabled'}>Record the end-point</button></div></div>
        ${S.rows.length ? `<div class="card"><h3>Results</h3><table class="grid-t"><tr><th></th><th>Final / cm³</th><th>Initial / cm³</th><th>Titre / cm³</th></tr>${rows}</table>
        <div class="row-btns"><button type="button" class="btn" id="tNext">Set up the next titration</button></div><div id="tCalc"></div></div>` : ''}`);
      this.showReading();
      const open = e.querySelector('#tOpen');
      if (open && ready) {
        let on = false, last = 0;
        const loop = t => { if (!on) return; const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; P.flowTo(dt * 1.6); requestAnimationFrame(loop); };
        const start = ev => { ev.preventDefault(); if (on) return; on = true; last = 0; open.classList.add('on'); L.get('fl').g.rotation.y = 0; requestAnimationFrame(loop); P.tickNext(3); stream(true); };
        const stop = () => { if (!on) return; on = false; open.classList.remove('on'); stream(false); swirl(); P.extraButtons(); };
        open.addEventListener('pointerdown', start); open.addEventListener('pointerup', stop); open.addEventListener('pointerleave', stop); open.addEventListener('pointercancel', stop);
        open.addEventListener('keydown', ev => { if (ev.key === ' ' || ev.key === 'Enter') start(ev); }); open.addEventListener('keyup', stop);
      }
      const drop = e.querySelector('#tDrop');
      if (drop) drop.onclick = () => L.run(async () => { await dripOne(); P.flowTo(0.05); swirl(); P.extraButtons(); P.tickNext(3); });
      const rec = e.querySelector('#tRec');
      if (rec) rec.onclick = () => this.record();
      const nx = e.querySelector('#tNext');
      if (nx) nx.onclick = () => L.run(() => this.next());
      this.calc();
    },
    extraButtons() { const r = D.getElementById('tRec'); if (r) r.disabled = !(this.S.added > 0); },
    record() {
      const S = this.S, fin = Math.round(S.reading / 0.05) * 0.05, titre = Math.round((fin - S.init) * 100) / 100;
      const over = S.ind === 'mo' && S.added > S.need + 0.05;
      S.rows.push({ init: S.init, fin, titre });
      ui.obs({ what: S.rows.length === 1 ? 'Rough titration' : `Run ${S.rows.length - 1}`, see: `final reading ${fin.toFixed(2)} cm³; titre ${titre.toFixed(2)} cm³`, why: over ? 'The solution is red: you went past the end-point. Go drop by drop near the end next time.' : (S.ind === 'tp' && S.added > S.need + 0.3 ? 'Thymolphthalein stays colourless after the end-point, so overshooting is easy to miss. Go drop by drop.' : ''), warn: over });
      const acc = S.rows.slice(1);
      acc.forEach(r => r.conc = false);
      for (let i = 0; i < acc.length; i++) for (let j = i + 1; j < acc.length; j++) if (Math.abs(acc[i].titre - acc[j].titre) <= 0.1001) { acc[i].conc = acc[j].conc = true; }
      if (acc.some(r => r.conc)) this.tickNext(4);
      S.ind = S.ind; S.done = true; S.readyNext = true;
      this.extra();
      D.getElementById('tOpen') && (D.getElementById('tOpen').disabled = true, D.getElementById('tDrop').disabled = true, D.getElementById('tRec').disabled = true);
    },
    async next() {
      const S = this.S, f = L.get('fl'), b = L.get('bur'), ind = S.ind || 'mo';
      await L.fill(f, { level: 0, col: CLEAR, a: 0 }, 400);
      S.flask = false; S.ind = null;
      await L.fill(f, { level: 0.27 }, 600); S.flask = true; S.added = 0;
      S.ind = ind; const [c, a] = this.colour(); await L.fill(f, { col: c, a }, 400);
      const start = S.reading; S.init = Math.round(Math.random() * 30) * 0.05;
      await L.tween(800, k => { S.reading = start + (S.init - start) * k; b.reading = S.reading; b.setLevel(); });
      S.reading = S.init; b.reading = S.reading; b.setLevel();
      ui.obs({ what: 'Next titration set up', see: `flask washed, 25.0 cm³ of alkali and indicator added; burette refilled, initial reading ${S.init.toFixed(2)} cm³` });
      this.extra();
    },
    calc() {
      const S = this.S, el = D.getElementById('tCalc'); if (!el) return;
      const conc = S.rows.slice(1).filter(r => r.conc);
      if (conc.length < 2) { el.innerHTML = `<p class="sm" style="color:var(--muted);font-size:.85rem;margin-top:.6rem">Do accurate runs until two titres agree within 0.10 cm³ (concordant).</p>`; return; }
      const mean = Math.round(conc.reduce((a, r) => a + r.titre, 0) / conc.length * 100) / 100, ans = 0.100 * mean / 25.0;
      el.innerHTML = `<div class="calc" style="margin-top:.7rem"><p>Mean of the concordant titres: <b>${mean.toFixed(2)} cm³</b></p>
        <p>Work out the concentration of the sodium hydroxide in mol/dm³ (3 significant figures).</p>
        <div class="row-btns"><input id="cIn" inputmode="decimal" placeholder="e.g. 0.0950" aria-label="Your answer in mol/dm³"><button type="button" class="btn" id="cGo">Check</button></div><p class="verdict" id="cV" hidden></p></div>`;
      el.querySelector('#cGo').onclick = () => {
        const v = parseFloat(el.querySelector('#cIn').value), out = el.querySelector('#cV'), ok = Math.abs(v - ans) <= ans * 0.012;
        out.hidden = false; out.className = 'verdict ' + (ok ? 'ok' : 'no');
        const n = 0.100 * mean / 1000;
        out.innerHTML = (ok ? 'Correct. ' : 'Not quite. ') + `Moles of HCl = 0.100 × ${mean.toFixed(2)} ÷ 1000 = ${n.toPrecision(3)} mol. NaOH + HCl → NaCl + H<sub>2</sub>O, so moles of NaOH = ${n.toPrecision(3)} mol. Concentration = ${n.toPrecision(3)} ÷ 0.0250 = <b>${ans.toPrecision(3)} mol/dm³</b>.`;
      };
    },
  };
  // burette helpers: a thin stream while the tap is open, single drops, swirling
  let streamM = null;
  function stream(on) {
    const b = L.get('bur'), f = L.get('fl'); if (!b || !f) return;
    if (on && !streamM) {
      const top = b.home.y + b.tipY, bot = f.home.y + 0.3, len = top - bot;
      streamM = L.mesh(new T.CylinderGeometry(0.012, 0.012, len, 6), new T.MeshLambertMaterial({ color: 0xdfeef6, transparent: true, opacity: 0.7 }), b.home.x, bot + len / 2, b.home.z);
      b.g.parent.add(streamM); L.kick();
    } else if (!on && streamM) { streamM.parent.remove(streamM); streamM.geometry.dispose(); streamM.material.dispose(); streamM = null; L.kick(); }
  }
  async function dripOne() {
    const b = L.get('bur'), f = L.get('fl'), top = b.home.y + b.tipY, bot = f.home.y + 0.3;
    const d = L.mesh(new T.SphereGeometry(0.03, 8, 6), new T.MeshLambertMaterial({ color: 0xdfeef6, transparent: true, opacity: 0.85 }), b.home.x, top, b.home.z);
    b.g.parent.add(d); L.sound('drip');
    await L.tween(320, k => { d.position.y = top - (top - bot) * k * k; }, k => k);
    d.parent.remove(d); d.geometry.dispose(); d.material.dispose();
  }
  function swirl() { const f = L.get('fl'); if (!f) return; L.tween(700, k => { f.g.rotation.z = Math.sin(k * Math.PI * 4) * 0.06 * (1 - k); f.g.position.x = f.home.x + Math.sin(k * Math.PI * 4) * 0.05 * (1 - k); }); }
  // the magnified burette scale around the reading
  function drawMag(cv, r) {
    if (!cv) return;
    const g = cv.getContext('2d'), w = cv.width, h = cv.height; g.clearRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    const x0 = 70, x1 = 130, px = 100;   // pixels per cm³
    g.fillStyle = '#eef4f7'; g.fillRect(x0, 0, x1 - x0, h);
    if (r == null) { g.fillStyle = '#9aa'; g.font = '600 22px system-ui'; g.textAlign = 'center'; g.fillText('empty', w / 2, h / 2); return; }
    const yOf = v => h / 2 + (v - r) * px;
    g.fillStyle = 'rgba(190,220,240,.85)'; g.fillRect(x0, yOf(r) - 2, x1 - x0, h);
    g.beginPath(); g.moveTo(x0, yOf(r) - 14); g.quadraticCurveTo((x0 + x1) / 2, yOf(r) + 10, x1, yOf(r) - 14); g.lineTo(x1, yOf(r) - 1); g.lineTo(x0, yOf(r) - 1); g.closePath();
    g.fillStyle = '#fff'; g.fill();
    g.beginPath(); g.moveTo(x0, yOf(r) - 14); g.quadraticCurveTo((x0 + x1) / 2, yOf(r) + 10, x1, yOf(r) - 14); g.strokeStyle = '#3d6e8f'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#1c2a24'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.font = '700 22px system-ui';
    for (let v = Math.floor((r - 1.6) * 10) / 10; v <= r + 1.6; v = Math.round((v + 0.1) * 10) / 10) {
      if (v < 0 || v > 50) continue;
      const y = yOf(v), whole = Math.abs(v - Math.round(v)) < 1e-6;
      g.fillRect(x0, y - 1, whole ? 44 : Math.abs((v * 10) % 5) < 1e-6 ? 30 : 18, 2);
      if (whole) g.fillText(String(Math.round(v)), x0 - 8, y);
    }
    g.strokeStyle = '#7d8a83'; g.lineWidth = 2; g.strokeRect(x0, -2, x1 - x0, h + 4);
  }

  /* =====================================================================
     7. DISPLACEMENT REACTIONS
     ===================================================================== */
  const METALS = [
    { id: 'mg', name: 'Magnesium', salt: 'MgSO4', sol: [CLEAR, 0], col: 0xc9ccce, shape: 'ribbon', label: 'Mg ribbon' },
    { id: 'zn', name: 'Zinc', salt: 'ZnSO4', sol: [CLEAR, 0], col: 0x9aa2a9, shape: 'lump', label: 'Zn' },
    { id: 'fe', name: 'Iron', salt: 'FeSO4', ion: 'iron(II)', sol: [0xbcdba4, 0.5], col: 0x5b5f63, shape: 'nail', label: 'Fe' },
    { id: 'cu', name: 'Copper', salt: 'CuSO4', ion: 'copper(II)', sol: [0x3d8fe0, 0.72], col: 0xc27448, shape: 'foil', label: 'Cu foil' },
  ];
  const HALS = [
    { id: 'cl', name: 'Chlorine water', h: 'Cl2(aq)', salt: 'KCl', halide: 'chloride', col: 0xe2eec4, a: 0.3, word: 'pale green' },
    { id: 'br', name: 'Bromine water', h: 'Br2(aq)', salt: 'KBr', halide: 'bromide', col: 0xe8891f, a: 0.85, word: 'orange' },
    { id: 'i', name: 'Iodine solution', h: 'I2(aq)', salt: 'KI', halide: 'iodide', col: 0x7a3a10, a: 0.9, word: 'brown' },
  ];
  function metalResult(m, sIdx) {
    const mi = METALS.indexOf(m), s = METALS[sIdx];
    if (mi >= sIdx) return null;
    const on = m.name.toLowerCase();
    if (s.id === 'zn') return { dep: 0x8c9196, sol: [CLEAR, 0], t: `grey solid (zinc) forms on the ${on}` };
    if (s.id === 'fe') return { dep: 0x3a3d40, sol: [CLEAR, 0], t: `dark grey solid (iron) forms on the ${on}; the pale green colour fades` };
    return { dep: 0xa4562e, sol: m.id === 'fe' ? [0xbcdba4, 0.5] : [CLEAR, 0], t: m.id === 'fe' ? 'brown solid (copper) forms on the iron; the solution turns from blue to pale green' : `brown solid (copper) forms on the ${on}; the blue colour fades; the tube gets warm` };
  }
  const displacement = {
    id: 'displacement', title: 'Displacement reactions', kick: 'Reactivity', blurb: 'Metals in salt solutions and halogens with halides: which displaces which?',
    aim: 'Find the order of reactivity from which displacement reactions happen.',
    modes: [{ id: 'metal', label: 'Metals' }, { id: 'hal', label: 'Halogens' }],
    view: { yaw: 0, pitch: 0.45, dist: 9, tx: 0, ty: 0.85, tz: 0.3, w: 6 },
    build(mode, S) {
      S.grid = {};
      if (mode === 'metal') {
        this.method = ['Put a small piece of each metal into each salt solution, one metal per tube.',
          'Look for a solid forming on the metal and a change in the colour of the solution.',
          'A metal displaces a less reactive metal from a solution of its salt. Use your results to put the metals in order.'];
        this.idle = 'Pick up a metal and tap a tube to drop a piece in.';
        const tubes = rack(4, 0, 0.3, METALS.map(m => m.salt), METALS.map(m => `${m.ion ? m.ion[0].toUpperCase() + m.ion.slice(1) : m.name} sulfate solution, ${m.salt}`));
        tubes.forEach((t, i) => { t.salt = i; t.c.level = 0.5; t.c.col.set(METALS[i].sol[0]); t.c.a = METALS[i].sol[1]; L.look(t); });
        METALS.forEach((m, i) => L.add('m_' + m.id, L.make.solid({ col: m.col, shape: m.shape, label: [m.label] }), { x: -2.4 + i * 1.6, z: 1.65, name: m.name, metal: m, tagY: 0.6, hint: 'Tap a tube to drop a piece in.' }));
      } else {
        this.method = ['Add a few drops of each halogen solution to each potassium halide solution.',
          'A colour change shows a reaction: the halogen has displaced a less reactive halogen.',
          'Use your results to put chlorine, bromine and iodine in order of reactivity.'];
        this.idle = 'Pick up a halogen solution and tap a tube to add a few drops.';
        const tubes = rack(3, 1.3, 0.4, HALS.map(h => h.salt), HALS.map(h => `Potassium ${h.halide} solution, ${h.salt}`));
        tubes.forEach((t, i) => { t.hal = i; t.c.level = 0.5; L.look(t); });
        HALS.forEach((h, i) => bottle('h_' + h.id, { label: [h.h, h.name.split(' ')[0].toLowerCase()], name: `${h.name}, ${h.h}`, col: h.col, a: h.a, store: h.id === 'cl' ? 'fume' : undefined, hint: h.id === 'cl' ? 'Chlorine is toxic, so this bottle is kept in the fume cupboard. Tap a tube to add a few drops.' : 'Tap a tube to add a few drops.' }, -2.2 + i * 0.9, -1.1));
      }
      ui.method(this.method);
    },
    describe(t) { if (!tubeOK(t)) return ''; return t.s.done ? 'Already used. Press Fresh tubes to try again.' : 'Fresh solution.'; },
    actions(t) { return []; },
    holdHint: t => t.hint || 'Tap a tube.',
    async apply(h, t) {
      const S = this.S;
      if (!tubeOK(t)) return false;
      if (t.s.done) { L.toast('This tube has been used. Press Fresh tubes to start again.'); return true; }
      if (h.metal && t.salt != null) {
        const m = h.metal, r = metalResult(m, t.salt);
        const p = await L.dropSolid(h, t, { scale: 0.5 }); t.pieces.push(p); t.s.done = true;
        await L.wait(500);
        if (r) {
          const mats = []; p.traverse(o => { if (o.material) mats.push(o.material); });
          const c0 = mats[0].color.clone(), c1 = new T.Color(r.dep);
          await Promise.all([L.tween(2200, k => mats.forEach(mm => mm.color.copy(c0).lerp(c1, k))), L.fill(t, { col: r.sol[0], a: r.sol[1] }, 2400)]);
        } else await L.wait(900);
        S.grid[m.id + t.salt] = r;
        ui.obs({ what: `${m.name} in ${METALS[t.salt].ion || METALS[t.salt].name.toLowerCase()} sulfate solution`, see: r ? r.t : 'no visible change', why: r ? `${m.name} is more reactive than ${METALS[t.salt].name.toLowerCase()}, so it displaces it.` : (m === METALS[t.salt] ? 'A metal does not react with a solution of its own ions.' : `${m.name} is less reactive than ${METALS[t.salt].name.toLowerCase()}, so there is no reaction.`) });
        this.tickNext(0); this.tickNext(1); this.extra();
        return true;
      }
      if (h.id && h.id.startsWith('h_') && t.hal != null) {
        const hi = HALS.findIndex(x => 'h_' + x.id === h.id), hal = HALS[hi], salt = HALS[t.hal], react = hi < t.hal;
        t.s.done = true;
        const prod = react ? HALS[t.hal] : hal;
        await L.pour(h, t, { drops: 4, during: () => L.fill(t, { level: 0.58, col: prod.col, a: react ? 0.8 : hal.a * 0.75 }, 1200) });
        let see;
        if (react) see = `the solution turns ${salt.word}`;
        else if (hi === t.hal) see = hal.id === 'cl' ? 'no visible change' : `no reaction: the ${hal.word} colour is just the ${hal.name.toLowerCase()}`;
        else see = hal.id === 'cl' ? 'no visible change' : `no reaction: the ${hal.word} colour is just the ${hal.name.toLowerCase()}`;
        const elem = { cl: 'chlorine', br: 'bromine', i: 'iodine' };
        S.grid[hal.id + t.hal] = react ? [salt.col, salt.word] : null;
        ui.obs({ what: `${hal.name} + potassium ${salt.halide}`, see, why: react ? `${elem[hal.id][0].toUpperCase() + elem[hal.id].slice(1)} is more reactive than ${elem[salt.id]}, so it displaces ${elem[salt.id]} from the ${salt.halide} ions.` : (hi === t.hal ? '' : `${elem[hal.id][0].toUpperCase() + elem[hal.id].slice(1)} is less reactive than ${elem[salt.id]}, so there is no reaction.`) });
        this.tickNext(0); this.tickNext(1); this.extra();
        return true;
      }
      return false;
    },
    extra() {
      const S = this.S, metal = this.mode === 'metal';
      const rowsM = () => METALS.map(m => `<tr><td><b>${m.name}</b></td>${METALS.map((s, j) => { const k = m.id + j; if (!(k in S.grid)) return '<td><span class="cross">–</span></td>'; return `<td>${S.grid[k] ? '<span class="tick">✓</span>' : '<span class="cross">✗</span>'}</td>`; }).join('')}</tr>`).join('');
      const rowsH = () => HALS.map(h => `<tr><td><b>${fm(h.h)}</b></td>${HALS.map((s, j) => { const k = h.id + j; if (!(k in S.grid)) return '<td><span class="cross">–</span></td>'; return `<td>${S.grid[k] ? sw(S.grid[k][0]) + '<span class="tick">✓</span>' : '<span class="cross">✗</span>'}</td>`; }).join('')}</tr>`).join('');
      const head = metal ? METALS.map(m => `<th>${fm(m.salt)}</th>`).join('') : HALS.map(h => `<th>${fm(h.salt)}</th>`).join('');
      const e = ui.extra(`<div class="card"><h3>Results (✓ = reaction)</h3><table class="grid-t"><tr><th></th>${head}</tr>${metal ? rowsM() : rowsH()}</table>
        <div class="row-btns"><button type="button" class="btn ghost" id="bFresh">Fresh tubes</button></div></div><div class="card" id="qz"></div>`);
      e.querySelector('#bFresh').onclick = () => L.run(async () => {
        for (const t of L.things.values()) if (tubeOK(t)) {
          t.pieces.forEach(p => { t.g.remove(p); }); t.pieces = []; t.s = {};
          if (t.salt != null) L.fill(t, { col: METALS[t.salt].sol[0], a: METALS[t.salt].sol[1], level: 0.5 }, 450); else L.fill(t, { col: CLEAR, a: 0, level: 0.5 }, 450);
        }
        await L.wait(460);
      });
      if (metal) quiz(e.querySelector('#qz'), 'Which order of reactivity fits your results? (most reactive first)',
        [{ id: 'a', html: 'Mg > Zn > Fe > Cu' }, { id: 'b', html: 'Cu > Fe > Zn > Mg' }, { id: 'c', html: 'Zn > Mg > Fe > Cu' }], 'a',
        'Yes: magnesium displaces all three, copper displaces none.', 'Not quite. The metal that displaces the most others is the most reactive.');
      else quiz(e.querySelector('#qz'), 'Which order of reactivity fits your results? (most reactive first)',
        [{ id: 'a', html: 'Cl2 > Br2 > I2' }, { id: 'b', html: 'I2 > Br2 > Cl2' }, { id: 'c', html: 'Br2 > Cl2 > I2' }], 'a',
        'Yes: reactivity decreases down Group VII.', 'Not quite. Chlorine displaced both bromine and iodine.');
    },
  };

  /* ---------- the practicals list, menu and modes ---------- */
  const PR = [flame, cation, anion, gas, indicator, titration, displacement];
  if (/[?&]test\b/.test(location.search)) window.PRACT = PR;   // for automated checks only
  PR.forEach(p => {
    p.tickNext = function (i) { ui.tick(i); };
  });
  let current = null;
  function open(id, mode) {
    const p = PR.find(x => x.id === id) || PR[0];
    L.clear(); current = p; L.P = p; p.S = {};
    p.mode = mode || (p.modes ? p.modes[0].id : null);
    $('#pTitle').textContent = p.title; $('#pAim').innerHTML = fm(p.aim);
    L.board && L.board(p.title, p.aim);
    D.title = `${p.title} · Chemistry practicals | Fresh Practical`;
    obsEl.innerHTML = ''; ui.extra('');
    p.build(p.mode, p.S);
    if (p.method) ui.method(p.method);
    renderModes(p);
    L.view(p.view, true);
    if (location.hash.slice(1) !== p.id) history.replaceState(null, '', '#' + p.id);
    p.extra && p.extra();
    L.refresh();
    D.querySelectorAll('.mcard').forEach(c => c.classList.toggle('on', c.dataset.id === p.id));
  }
  function renderModes(p) {
    const box = $('#pModes'); box.innerHTML = '';
    if (!p.modes) return;
    p.modes.forEach(m => {
      const b = D.createElement('button'); b.type = 'button'; b.className = 'mode' + (m.x ? ' x' : ''); b.innerHTML = m.label;
      b.setAttribute('aria-pressed', String(p.mode === m.id));
      if (m.x) b.title = 'A random unknown: work out what it is';
      b.onclick = () => { if (L.isBusy()) return; open(p.id, m.id); };
      box.appendChild(b);
    });
  }
  const menu = $('#menu');
  $('#menuGrid').innerHTML = PR.map(p => `<button type="button" class="mcard" data-id="${p.id}"><span class="mk">${p.kick}</span><b>${p.title}</b><span>${fm(p.blurb)}</span></button>`).join('');
  $('#menuGrid').addEventListener('click', e => { const c = e.target.closest('.mcard'); if (!c) return; menu.close(); open(c.dataset.id); });
  $('#bMenu').onclick = () => menu.showModal();
  $('#menuX').onclick = () => menu.close();
  menu.addEventListener('click', e => { if (e.target === menu) menu.close(); });
  $('#bView').onclick = () => L.resetView();
  const bs = $('#bSound');
  const setS = () => { bs.textContent = L.isMuted() ? 'Sound off' : 'Sound on'; bs.setAttribute('aria-pressed', String(!L.isMuted())); };
  bs.onclick = () => { L.setMuted(!L.isMuted()); setS(); }; setS();
  addEventListener('hashchange', () => { const id = location.hash.slice(1); if (PR.some(p => p.id === id) && (!current || current.id !== id)) open(id); });

  const start = location.hash.slice(1);
  open(PR.some(p => p.id === start) ? start : 'flame');
  if (!PR.some(p => p.id === start) && menu.showModal) menu.showModal();
})();
