/* Fresh Practical · Chemistry: electrolysis, the gas syringe and paper chromatography.
   First the models (used by ../lab3d/kit.js), then the rules (called by ../lab3d/play.js), as in ../biology/extra.js. */
(function () {
  'use strict';
  const W = window.WORLD, T = window.THREE, C = window.CHEM; if (!W || W.noGL) return;
  const PI = Math.PI;
  // cm moved up the paper = Rf × distance moved by the solvent
  const DYES = [['Green', [['blue', 0x2565c8, 0.8], ['yellow', 0xe0a80c, 0.45]]], ['A', [['blue', 0x2565c8, 0.8]]], ['B', [['yellow', 0xe0a80c, 0.45]]], ['C', [['red', 0xd0333a, 0.6]]]];

  /* ---------------- models ---------------- */
  window.CHEM_MODELS = M => {
    M.power = P => { P.box(2.5, 1.5, 1.5, 0, 0.83, 0, 0x2f5a48, 'satin').box(2.3, 0.08, 1.3, 0, 0.04, 0, 0x1d2a24).box(1.1, 0.52, 0.04, -0.5, 1.1, 0.76, 0x12201a, 'satin').cyl(0.17, 0.17, 0.12, -0.5, 0.5, 0.79, 0xe7e9e6, 'satin', { rx: PI / 2 }).cyl(0.13, 0.13, 0.16, 0.52, 0.75, 0.8, 0x17191a, 'satin', { rx: PI / 2 }).cyl(0.13, 0.13, 0.16, 0.95, 0.75, 0.8, 0xc9302a, 'satin', { rx: PI / 2 }).add(new T.TorusGeometry(0.5, 0.05, 6, 20, PI), W.mat4(0, 1.56, 0), 0x1d2a24, 'satin'); };
    const stand = P => { P.box(2, 0.16, 1, 0.1, 0.08, 0, 0x37424a, 'metal').cyl(0.07, 0.07, 2.1, 0.1, 1.1, -0.3, 0xb9c0c4, 'metal').box(0.22, 0.26, 0.42, 0.1, 1.75, -0.16, 0x3a4448, 'metal').cyl(0.23, 0.23, 2.5, 0, 1.75, 0.12, 0xf2fafa, 'glass', { rz: PI / 2 }).cyl(0.07, 0.07, 0.4, -1.44, 1.75, 0.12, 0xf2fafa, 'glass', { rz: PI / 2 }); for (let i = 0; i <= 10; i++) P.box(0.018, i % 5 ? 0.1 : 0.17, 0.01, -1.15 + i * 0.22, 1.79, 0.355, 0x33413e, 'matte'); };
    const plunger = P => P.cyl(0.19, 0.19, 0.16, -1.07, 1.75, 0.12, 0x2f7d5a, 'satin', { rz: PI / 2 }).cyl(0.05, 0.05, 2.5, 0.2, 1.75, 0.12, 0xdfe9e8, 'satin', { rz: PI / 2 }).cyl(0.2, 0.2, 0.07, 1.47, 1.75, 0.12, 0x2f7d5a, 'satin', { rz: PI / 2 });
    M.syringe = P => { stand(P); plunger(P); }; M.syringeL = stand; M.plunger = plunger;
    M.cpaper = P => { for (let i = 0; i < 4; i++) P.box(1.35, 0.02, 2.2, i * 0.02, 0.02 + i * 0.03, i * -0.03, 0xfdfcf4, 'matte', i * 0.03); P.box(1.3, 0.005, 0.02, 0.06, 0.125, 0.72, 0x5d6562, 'matte', 0.09); };
    M.cpaperL = P => P.box(0.02, 0.004, 0.02, 0, 0.004, 0, 0xfdfcf4);
    M.dyes = P => { P.box(2.5, 0.3, 0.8, 0, 0.15, 0, 0xc79a63, 'satin'); DYES.forEach((d, i) => { const x = -0.9 + i * 0.6; P.cyl(0.2, 0.2, 0.75, x, 0.62, 0, [0x2e8b45, 0x2565c8, 0xe0a80c, 0xd0333a][i], 'satin').cyl(0.11, 0.18, 0.12, x, 1.05, 0, 0xf2fafa, 'glass').cyl(0.12, 0.12, 0.22, x, 1.2, 0, 0x26312c, 'satin'); }); };
  };

  /* ---------------- the rules ---------------- */
  window.LAB_EXTRA = function (A) {
    const { L, items, op, note, toast, say, settle, wait, wpos, mouth, closeMenu, snd, esc, bubble, rgt } = A, X = {}, V = W.V, D = document, K = window.KIT, scene = W.scene;
    const cm = s => s.toFixed(1), clip = t => ({ t, fn: closeMenu });

    X.create = it => {
      const k = it.kind;
      if (k === 'power') { it.cv = D.createElement('canvas'); it.cv.width = 128; it.cv.height = 56; it.tx = new T.CanvasTexture(it.cv); const m = new T.Mesh(new T.PlaneGeometry(1, 0.44), W.basic({ map: it.tx })); m.position.set(-0.5, 1.1, 0.785); it.g.add(m); amps(it, 0); }
      if (k === 'syringe') { it.pl = new T.Group(); const P = W.Parts(); K.M.plunger(P); P.mesh(it.pl, false); it.g.add(it.pl); it.vol = 0; }
      if (k === 'cpaper') {
        it.st = { spots: false, front: 0, end: 0 }; it.cv = D.createElement('canvas'); it.cv.width = 270; it.cv.height = 440; it.tx = new T.CanvasTexture(it.cv); it.tx.encoding = T.sRGBEncoding; it.tx.anisotropy = 4;
        const g = new T.PlaneGeometry(1.35, 2.2); g.rotateX(-PI / 2); it.pg = new T.Group(); it.pg.add(new T.Mesh(g, new T.MeshStandardMaterial({ map: it.tx, color: 0xd9d9d6, roughness: 0.95, side: T.DoubleSide }))); it.g.add(it.pg); sheet(it); lay(it);
      }
    };
    function amps(p, n) { const g = p.cv.getContext('2d'); g.fillStyle = '#12201a'; g.fillRect(0, 0, 128, 56); g.fillStyle = n ? '#c9e265' : '#5f7a55'; g.font = '700 36px ui-monospace, Consolas, monospace'; g.textAlign = 'center'; g.fillText(n.toFixed(1) + ' A', 64, 41); p.tx.needsUpdate = true; W.kick(); }
    X.status = t => (t.kind === 'power' ? (t.cell ? `${t.cell.cu ? 'copper' : 'carbon'} electrodes in ${t.cell.t.n}, switched ${t.on ? 'on' : 'off'}` : 'not connected') : t.kind === 'syringe' ? (t.fit ? `${Math.round(t.vol)} cm³ of gas from ${t.fit.n}` : 'not connected') : t.kind === 'cpaper' ? (t.st.spoilt ? 'the spots have washed off' : t.st.end ? `the solvent moved ${cm(t.st.front)} cm` : t.st.spots ? 'with four spots on the pencil line' : 'with a pencil line') : null);

    // put a stand on the bench next to a vessel
    function beside(h, t) {
      const p = wpos(t), s = W.surfaces.find(q => Math.abs(q.y - p.y) < 1 && p.x > q.x0 && p.x < q.x1 && p.z > q.z0 && p.z < q.z1); if (!s || t.parent && t.parent.kind !== 'rack') { toast('Stand it on a bench first.'); return false; }
      return L.act.put(h, V(p.x, s.y, p.z).addScaledVector(rgt(), t.r + h.r + 0.5), s);
    }
    const wire = (P, a, b, c, r, m) => { const top = Math.max(a.y, b.y) + 0.7; P.add(new T.TubeGeometry(new T.CatmullRomCurve3([a, V(a.x, a.y + 0.35, a.z), V(a.x, top, a.z).lerp(V(b.x, top, b.z), 0.5), b.clone().add(V(0, 0.25, 0)).lerp(V(a.x, b.y, a.z), 0.12), b]), 40, r, 7), W.mat4(), c, m || 'satin'); };
    const gone = g => { if (g && g.parent) { g.parent.remove(g); g.traverse(o => { if (o.geometry && !o.isSprite) o.geometry.dispose(); }); } };

    /* ---------------- electrolysis ---------------- */
    const sign = s => new T.SpriteMaterial({ map: W.tex(64, 64, g => { g.fillStyle = s === '+' ? '#c9302a' : '#17191a'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 32, 34); }) }), SIGN = { '+': sign('+'), '−': sign('−') };
    const coatG = new T.CylinderGeometry(0.115, 0.115, 1, 14);
    function connect(h, t, cu) {
      if (!beside(h, t)) return; const u = new T.Group(), P = W.Parts(), Q = new T.Quaternion(), inv = t.g.getWorldQuaternion(Q).invert(), side = rgt().applyQuaternion(inv).multiplyScalar(t.ves.r * 0.5), top = t.ves.H + 0.55, rods = [-1, 1].map(k => side.clone().multiplyScalar(k));
      rods.forEach((q, i) => { P.cyl(0.095, 0.095, top - 0.2, q.x, (top + 0.2) / 2, q.z, cu ? 0xb8683c : 0x2b2e30, cu ? 'metal' : 'satin').box(0.2, 0.24, 0.2, q.x, top, q.z, i ? 0xc9302a : 0x17191a, 'satin'); const s = new T.Sprite(SIGN[i ? '+' : '−']); s.scale.setScalar(0.42); s.position.set(q.x, top + 0.42, q.z); u.add(s); }); P.mesh(u, false); t.g.add(u);
      const coat = new T.Mesh(coatG, new T.MeshStandardMaterial({ color: W.lin(0x8c4a38), roughness: 0.8, transparent: true, opacity: 0 })); coat.position.set(rods[0].x, 0.5, rods[0].z); coat.visible = false; coat.renderOrder = 5; u.add(coat);
      const w = new T.Group(), R = W.Parts(); h.g.updateWorldMatrix(true, false); t.g.updateWorldMatrix(true, false); rods.forEach((q, i) => wire(R, V(q.x, top + 0.1, q.z).applyMatrix4(t.g.matrixWorld), V(i ? 0.95 : 0.52, 0.75, 0.88).applyMatrix4(h.g.matrixWorld), i ? 0xc9302a : 0x202427, 0.045)); R.mesh(w, false); scene.add(w);
      h.cell = { t, cu, u, w, coat, rods, dep: 0, said: {}, t0: 0 }; t.cell = h; h.on = false; amps(h, 0); snd('clink'); if (L.closeUp) L.closeUp(t);
      note(`Put ${cu ? 'copper' : 'carbon (graphite)'} electrodes in ${t.n}`, 'the electrode joined to − is the cathode; the electrode joined to + is the anode', cu ? [] : [{ eq: '', w: 'carbon conducts electricity and is inert, so it does not react' }]);
    }
    function disconnect(h) { const c = h.cell; if (!c) return; gone(c.u); gone(c.w); c.coat.material.dispose(); c.t.cell = null; h.cell = null; h.on = false; amps(h, 0); }
    // which ions are discharged (IGCSE rules): a metal below hydrogen, or else hydrogen; a concentrated halide, or else oxygen
    const ION = /\^\d*[+-]$/, flows = v => v.vol > 5 && Object.keys(v.m).reduce((a, k) => a + (ION.test(k) ? C.conc(v, k) : k === 'CH3COOH' || k === 'NH3' ? 0.01 * C.conc(v, k) : 0), 0) > 0.004;
    const atCathode = v => (C.conc(v, 'Ag^+') > 0.002 ? 'Ag' : C.conc(v, 'Cu^2+') > 0.004 ? 'Cu' : 'H2'), atAnode = (v, cu) => (cu ? 'Cu' : C.conc(v, 'I^-') > 0.02 ? 'I2' : C.conc(v, 'Br^-') > 0.05 ? 'Br2' : C.conc(v, 'Cl^-') > 1.5 ? 'Cl2' : 'O2');
    const CAT = { Cu: ['a pink-brown solid coats it', 'Cu^2+ + 2e^- → Cu', 'cathode: copper is less reactive than hydrogen, so copper ions gain electrons'], Ag: ['a grey solid coats it', 'Ag^+ + e^- → Ag', 'cathode: silver is less reactive than hydrogen, so silver ions gain electrons'], H2: ['bubbles of a colourless gas', '2H^+ + 2e^- → H2', 'cathode: hydrogen ions gain electrons and give hydrogen'] };
    const ANO = { O2: ['bubbles of a colourless gas', '4OH^- → O2 + 2H2O + 4e^-', 'anode: hydroxide ions lose electrons and give oxygen'], Cl2: ['bubbles of a pale yellow-green gas', '2Cl^- → Cl2 + 2e^-', 'anode: the solution is concentrated, so chloride ions lose electrons and give chlorine'], Br2: ['an orange-brown solution forms around it', '2Br^- → Br2 + 2e^-', 'anode: bromide ions lose electrons and give bromine'], I2: ['a brown solution forms around it', '2I^- → I2 + 2e^-', 'anode: iodide ions lose electrons and give iodine'], Cu: ['it slowly dissolves', 'Cu → Cu^2+ + 2e^-', 'anode: the copper electrode itself loses electrons and gets thinner'] };
    function power(h, on) {
      const c = h.cell; h.on = on; c.t.awake = 2; c.t0 = 0; snd('take'); if (!on) { amps(h, 0); L.changed(); return; }
      if (!flows(c.t.v)) { h.on = false; amps(h, 0); note(`Switched on the power pack: ${c.t.n}`, 'no current flows and nothing happens at the electrodes', [{ eq: '', w: c.t.v.vol > 5 ? 'there are not enough ions in the liquid to carry the current' : 'there is no solution to carry the current' }]); return; }
      if (c.t.ep) A.report(c.t, true); amps(h, 1); c.first = C.snap(c.t.v); c.cu0 = C.conc(c.t.v, 'Cu^2+'); c.said = {}; if (L.closeUp) L.closeUp(c.t); W.kick(); L.changed();
    }
    function electrolyse(t, st) {
      const h = t.cell, c = h.cell, v = t.v; t.awake = 2; if (!flows(v)) { power(h, false); return; }
      const n = 0.5 * st, k = atCathode(v), a = atAnode(v, c.cu), add = (s, q) => { v.m[s] = Math.max(0, (v.m[s] || 0) + q); if (v.m[s] < 1e-9) delete v.m[s]; }, gas = (g, q) => { t.recent[g] = Math.min(0.6, (t.recent[g] || 0) + q); };      // charge as mmol of electrons: much faster than real life
      const halogen = a === 'I2' || a === 'Br2';
      if (k === 'H2') { gas('H2', n / 2); if (C.conc(v, 'H^+') > 1e-3) add('H^+', -n); else if (!halogen) add('OH^-', n); } else { add(k === 'Cu' ? 'Cu^2+' : 'Ag^+', k === 'Cu' ? -n / 2 : -n); c.dep += n / 2; c.coat.material.color.copy(W.lin(k === 'Cu' ? 0x8c4a38 : 0xb4b9bb)); }
      if (a === 'Cu') add('Cu^2+', n / 2); else if (a === 'O2') { gas('O2', n / 4); add('H^+', n); } else if (a === 'Cl2') { gas('Cl2', n / 2); add('Cl^-', -n); } else { add(a === 'I2' ? 'I^-' : 'Br^-', -n); add(a, n / 2); }
      const y1 = Math.max(0.3, t.top) - 0.22; c.coat.visible = c.dep > 0.02; c.coat.scale.set(1 + Math.min(0.5, c.dep * 0.05), y1, 1 + Math.min(0.5, c.dep * 0.05)); c.coat.position.y = 0.22 + y1 / 2; c.coat.material.opacity = Math.min(1, c.dep * 1.2);
      const fizz = (i, q) => { const p = c.rods[i].clone().applyMatrix4(t.g.matrixWorld); for (let j = 0; j < q; j++) { const w = Math.random() * 7; bubble({ x: p.x + Math.cos(w) * 0.13, y: p.y + 0.25 + Math.random() * y1 * 0.8, z: p.z + Math.sin(w) * 0.13, vy: 0.6 + Math.random() * 0.5, top: p.y + t.top, life: 4 }); } }; if (k === 'H2') fizz(0, 3); if (a === 'O2' || a === 'Cl2') fizz(1, 2);
      c.t0 += st; const key = k + a; if (c.t0 > 1.6 && !c.said[key]) { const later = Object.keys(c.said).some(q => /^[A-Z]/.test(q)); c.said[key] = 1; note(later ? `The products changed in ${t.n}` : `Passed a current through ${t.n}`, `cathode (−): ${CAT[k][0]}; anode (+): ${ANO[a][0]}`, [{ eq: CAT[k][1], w: CAT[k][2] }, { eq: ANO[a][1], w: ANO[a][2] }]); if (a === 'Cl2') say('Chlorine is toxic. Switch off as soon as you have tested it.', 'warn'); }
      if (c.cu0 > 0.02 && !c.cu && !c.said.fade && C.conc(v, 'Cu^2+') < c.cu0 * 0.35) { c.said.fade = 1; note(`Kept the current on in ${t.n}`, 'the blue colour of the solution fades', [{ eq: '', w: 'copper ions leave the solution as copper, and the solution becomes acidic' }]); }
      if (c.cu && c.cu0 > 0.02 && c.t0 > 14 && !c.said.stay) { c.said.stay = 1; note(`Kept the current on in ${t.n}`, 'the solution stays the same blue', [{ eq: '', w: 'copper dissolves at the anode as fast as it forms at the cathode. This is how copper is purified' }]); }
      const dy = C.snap(v).dyes; for (const d in dy) if (c.first.dyes[d] && c.first.dyes[d] !== dy[d] && !c.said[d + dy[d]]) { c.said[d + dy[d]] = 1; if (/^(blue|purple|pink|red|yellow|violet)/.test(dy[d])) note(`Kept the current on in ${t.n}`, `the ${C.DYE[d]} turns ${dy[d]}`, [{ eq: '', w: C.conc(v, 'OH^-') > C.conc(v, 'H^+') ? 'hydroxide ions are left in the solution: it is now alkaline' : 'hydrogen ions are left in the solution: it is now acidic' }]); }
      t.dirty = true;
    }

    /* ---------------- the gas syringe ---------------- */
    const COL = ['#2f7a4c', '#c8642a', '#2f5fb0', '#8a3f8f'], el = D.createElement('section'); el.className = 'gas'; el.hidden = true; el.setAttribute('aria-label', 'Gas syringe');
    el.innerHTML = '<header><h2>Gas syringe</h2><button type="button" data-g="x" aria-label="Close">×</button></header><output></output><canvas width="560" height="330" role="img" aria-label="Graph of the volume of gas against time"></canvas><p></p><button type="button" data-g="clear">Clear the graph</button>'; D.querySelector('#stage').appendChild(el);
    const cv = el.querySelector('canvas'); let sy = null; L.runs = [];
    function fitTo(h, t) {
      if (!beside(h, t)) return; const w = new T.Group(), P = W.Parts(); h.g.updateWorldMatrix(true, false); const a = mouth(t), b = V(-1.62, 1.75, 0.12).applyMatrix4(h.g.matrixWorld); P.cyl(t.ves.mouth + 0.08, t.ves.mouth - 0.04, 0.5, a.x, a.y - 0.02, a.z, 0x5a3626, 'satin'); wire(P, a.clone().add(V(0, 0.1, 0)), b, 0xf4fbfa, 0.07, 'glass'); P.mesh(w, false); scene.add(w);
      h.fit = t; t.syr = h; h.w = w; h.run = null; h.g0 = made(t); plunge(h, 0); snd('clink'); sy = h; el.hidden = false; graph(); if (L.closeUp) L.closeUp(t); say('The syringe is ready. Now add the solid: the bung goes straight back in.');
    }
    function unfit(h) { if (!h.fit) return; finish(h); gone(h.w); h.fit.syr = null; h.fit = null; plunge(h, 0); if (sy === h) { sy = null; el.hidden = true; } }
    const made = t => Object.keys(t.v.gas).reduce((a, g) => a + (g === 'H2O' ? 0 : t.v.gas[g]), 0);
    function plunge(h, v) { h.vol = v; h.pl.position.x = Math.min(100, v) * 0.022; }
    function gasStep(t, st) {
      const h = t.syr, m = made(t), d = Math.max(0, m - h.g0); h.g0 = m; let r = h.run;
      if (!r && d > 1e-4) { plunge(h, 0); r = h.run = { n: L.runs.length + 1, t: 0, pts: [[0, 0]], idle: 0, what: (t.added || []).slice() }; L.runs.push(r); if (L.runs.length > 4) L.runs.shift(); }
      if (!r) return; t.awake = Math.max(t.awake, 1); r.t += st; r.idle = d > 2e-5 ? 0 : r.idle + st; plunge(h, Math.min(100, h.vol + d * 24)); W.kick(); if (r.t - r.pts[r.pts.length - 1][0] >= 0.5) { r.pts.push([r.t, h.vol]); graph(); }
      if (h.vol >= 100 && !r.full) { r.full = true; note(`The gas syringe on ${t.n} is full`, `100 cm³ in ${Math.round(r.t)} s`, [{ eq: '', w: 'use less solid, so that all the gas fits in the syringe' }]); } if (r.idle > 3 || r.full) finish(h);
    }
    function finish(h) {
      const r = h.run; if (!r || r.done) return; r.done = true; h.run = null; r.end = Math.max(1, r.t - r.idle); const at = s => { const q = r.pts.filter(p => p[0] <= s + 0.01).pop(); return Math.round(q[1]); }, o = []; for (let s = 0; s <= Math.min(120, r.end + 10); s += 10) o.push(at(s));
      if (!r.full) note(`Run ${r.n}: collected the gas from ${h.fit.n}`, `${Math.round(h.vol)} cm³ of gas in ${Math.round(r.end)} s. Volume every 10 s: ${o.join(', ')} cm³`, [{ eq: '', w: 'the graph is steepest at the start, where the reaction is fastest, and flat when it has finished' }]); graph(); L.changed();
    }
    function graph() {
      if (el.hidden) return; const g = cv.getContext('2d'), Wd = 560, H = 330, l = 58, b = 46, r = 14, t = 12, big = Math.max(40, ...L.runs.map(q => q.t)), xm = [40, 60, 80, 100, 120, 160, 200, 300, 400, 600].find(q => q >= big) || 600, ym = 100, PX = v => l + v / xm * (Wd - l - r), PY = v => H - b - v / ym * (H - b - t);
      g.clearRect(0, 0, Wd, H); g.fillStyle = '#fff'; g.fillRect(l, t, Wd - l - r, H - b - t); g.strokeStyle = '#d3dfd2'; g.fillStyle = '#4a5b52'; g.lineWidth = 1.5; g.font = '600 20px system-ui, sans-serif'; g.textAlign = 'center';
      for (let i = 0; i <= 4; i++) { const v = xm / 4 * i; g.beginPath(); g.moveTo(PX(v), t); g.lineTo(PX(v), H - b); g.stroke(); g.fillText(v, Math.min(PX(v), Wd - 18), H - b + 22); } g.textAlign = 'right'; for (let v = 0; v <= 100; v += 20) { g.beginPath(); g.moveTo(l, PY(v)); g.lineTo(Wd - r, PY(v)); g.stroke(); g.fillText(v, l - 8, PY(v) + 7); }
      g.textAlign = 'center'; g.fillText('time / s', (l + Wd) / 2, H - 4); g.save(); g.translate(16, (H - b) / 2 + 6); g.rotate(-PI / 2); g.fillText('gas / cm³', 0, 0); g.restore();
      L.runs.forEach(q => { g.strokeStyle = COL[(q.n - 1) % 4]; g.lineWidth = 4.5; g.lineJoin = 'round'; g.beginPath(); q.pts.forEach(([x, y], i) => (i ? g.lineTo(PX(Math.min(xm, x)), PY(y)) : g.moveTo(PX(x), PY(y)))); g.stroke(); });
      const now = sy && sy.run || L.runs[L.runs.length - 1]; el.querySelector('output').textContent = now ? `${Math.round(sy && sy.run ? sy.vol : now.pts[now.pts.length - 1][1])} cm³ · ${Math.round(now.done ? now.end : now.t)} s` : '0 cm³ · 0 s';
      el.querySelector('p').innerHTML = L.runs.map(q => `<span style="--c:${COL[(q.n - 1) % 4]}">Run ${q.n}: ${esc(q.what.map(s => s.toLowerCase()).join(', '))}</span>`).join('') || 'The timer starts when gas starts to come off.'; el.querySelector('[data-g=clear]').hidden = !L.runs.length;
    }
    L.drawRuns = graph; el.addEventListener('click', e => { const q = e.target.closest('button'); if (!q) return; if (q.dataset.g === 'x') el.hidden = true; else { L.runs = []; graph(); } });

    /* ---------------- chromatography ---------------- */
    const LINE = 1.6, H0 = 11, Y = c => 440 - (LINE + c) * 40;      // cm from the bottom of the paper; the paper is 11 cm tall, 40 dots to 1 cm
    function draw(g, st, Wd) {
      g.fillStyle = '#fdfcf4'; g.fillRect(0, 0, Wd, H0 * 40); if (st.front > 0) { g.fillStyle = 'rgba(120,150,165,.13)'; g.fillRect(0, Y(st.front), Wd, H0 * 40); if (st.end) { g.strokeStyle = '#5d6562'; g.setLineDash([9, 6]); g.lineWidth = 2; g.beginPath(); g.moveTo(0, Y(st.front)); g.lineTo(Wd, Y(st.front)); g.stroke(); g.setLineDash([]); } }
      g.strokeStyle = '#5d6562'; g.lineWidth = 2; g.beginPath(); g.moveTo(8, Y(0)); g.lineTo(Wd - 8, Y(0)); g.stroke(); g.fillStyle = '#5d6562'; g.font = '700 21px system-ui, sans-serif'; g.textAlign = 'center'; DYES.forEach(([n], i) => g.fillText(n[0], 42 + i * 62, Y(0) + 27));
      if (st.spots) DYES.forEach(([, ds], i) => ds.forEach(([, c, rf]) => { const f = st.front || 0, sp = 1 + f * 0.05, y = Y(rf * f); g.globalAlpha = (st.spoilt ? 0.12 : 0.88) * (ds.length > 1 && !f ? 0.75 : 1); g.fillStyle = '#' + c.toString(16).padStart(6, '0'); g.beginPath(); g.ellipse(42 + i * 62, y, 9 * sp, 8 * sp + f * 0.35, 0, 0, 7); g.fill(); g.globalAlpha = 1; }));
    }
    function sheet(it) { draw(it.cv.getContext('2d'), it.st, 270); it.tx.needsUpdate = true; W.kick(); }
    // flat on the bench, upright in a beaker, tilted towards you in your hand
    function lay(it) { const up = it.parent && it.parent.ves, q = up ? PI / 2 : it.placed ? 0 : 1.15; it.pg.rotation.x = q; it.pg.position.y = up ? 1.16 : it.placed ? 0.07 : 0.9; }
    function stand(h, t) {
      const st = h.st; settle(h, t, 0, 0.05, 0, 0); h.g.quaternion.copy(t.g.getWorldQuaternion(new T.Quaternion()).invert()).multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), W.me.yaw)); lay(h); snd('take'); if (L.closeUp) L.closeUp(t); st.up = 0; W.kick();
      if (t.top - 0.05 > LINE * 0.2 - 0.02) { st.spoilt = true; sheet(h); t.dirty = true; note(`Stood the chromatography paper in ${t.n}`, 'the spots dissolve in the water and wash off the paper', [{ eq: '', w: 'the water is above the start line. Start again with a new sheet and only 25 cm³ of water' }]); }
      else note(`Stood the chromatography paper in ${t.n}`, 'the water soaks up the paper', [{ eq: '', w: 'the start line is above the water, so the spots do not wash off' }]);
    }
    W.ticks.push(dt => { let on = false; for (const it of items) { if (it.kind !== 'cpaper') continue; const s = it.st; if (!it.parent || !it.parent.ves || s.spoilt || s.end || it.parent.v.vol < 4) continue; on = true; s.up += dt; s.front = 8 * Math.sqrt(Math.min(1, s.up / 22)); s.dt = (s.dt || 0) + dt; if (s.dt > 0.12 || s.up >= 22) { s.dt = 0; if (s.up >= 22) { s.front = 8; s.end = 1; } sheet(it); if (s.end) { note(`Left the paper in ${it.parent.n}`, 'the dyes move up the paper; the green colouring separates into a blue spot and a yellow spot', [{ eq: '', w: 'a dye that is more soluble in the water moves further' }]); L.changed(); } } } return on; });
    const big = D.createElement('dialog'); big.id = 'sheet'; big.innerHTML = '<div class="d-in"><div class="d-top"><h2>Measure the paper</h2><button type="button" class="x" aria-label="Close">×</button></div><p>Measure from the pencil line to the centre of each spot. R<sub>f</sub> = distance moved by the dye ÷ distance moved by the solvent.</p><canvas width="700" height="880" role="img"></canvas></div>'; D.body.appendChild(big); big.addEventListener('click', e => { if (e.target === big || e.target.closest('.x')) big.close(); }); ['keydown', 'keyup'].forEach(k => big.addEventListener(k, e => e.stopPropagation()));
    function measure(it) {
      const c = big.querySelector('canvas'), g = c.getContext('2d'), s = it.st; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#e8eee2'; g.fillRect(0, 0, 700, 880); g.setTransform(2, 0, 0, 2, 150, 0); draw(g, s, 270); g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#fff6d8'; g.fillRect(8, 6, 62, 428); g.strokeStyle = g.fillStyle = '#22332b'; g.textAlign = 'right'; g.font = '700 13px system-ui, sans-serif';
      for (let i = 0; i <= 90; i++) { const y = Y(i / 10); g.lineWidth = i % 5 ? 0.6 : 1; g.beginPath(); g.moveTo(70, y); g.lineTo(70 - (i % 10 ? i % 5 ? 7 : 11 : 17), y); g.stroke(); if (i % 10 === 0) g.fillText(i / 10, 49, y + 4.5); } g.fillText('cm', 40, 428); g.setTransform(1, 0, 0, 1, 0, 0);
      const f = s.front, l = [`solvent front ${cm(f)} cm`].concat(DYES.map(([n, ds]) => `${n === 'Green' ? 'green colouring' : 'dye ' + n} ${ds.map(d => cm(d[2] * f)).join(' cm and ')} cm`)).join(', '); c.setAttribute('aria-label', 'Distances from the pencil line: ' + l); L.unlock(); big.showModal();
      if (!s.read) { s.read = true; note('Measured the chromatography paper', l, [{ eq: '', w: 'Rf = distance moved by the dye ÷ distance moved by the solvent. It has no unit' }]); }
    }

    /* ---------------- what you can do ---------------- */
    X.options = (h, t, o) => {
      const hk = h.kind, tv = t.kind === 'ves';
      if (hk === 'power' && tv) { if (!/^b\d/.test(t.id)) o.push(clip('Use a beaker for electrolysis')); else if (t.cell) o.push(clip('There are electrodes in it already')); else [[0, 'Connect the carbon electrodes'], [1, 'Connect the copper electrodes']].forEach(([cu, s]) => o.push(op(s, async () => connect(h, t, cu)))); }
      if (hk === 'syringe' && tv) { if (!['tube', 'btube', 'flask'].includes(t.id)) o.push(clip('The bung only fits a tube or a conical flask')); else if (t.syr) o.push(clip('There is a gas syringe on it already')); else if (t.funnel) o.push(clip('Take the funnel off first')); else if (items.some(i => i.link && i.link.from === t)) o.push(clip('Take the delivery tube off first')); else o.push(op('Fit the bung in it', async () => fitTo(h, t))); }
      if (hk === 'dyes' && t.kind === 'cpaper') { if (t.parent) o.push(clip('Take the paper out and lay it on the bench first')); else if (t.st.spots) o.push(clip('The spots are on it already')); else o.push(op('Put a small spot of each on the pencil line', async () => { await A.toolTo(h, wpos(t, 0.5), 420, V(1, 0, 0)); await wait(500); t.st.spots = true; sheet(t); note('Put a small spot of each dye on the pencil line', 'four small spots: green colouring (G) and dyes A, B and C', [{ eq: '', w: 'the line is in pencil because pencil does not dissolve in the water' }]); })); }
      if (hk === 'cpaper' && tv) { const s = h.st; if (!/^b\d/.test(t.id)) o.push(clip('Use a beaker')); else if (!s.spots) o.push(clip('Put spots of the dyes on the paper first')); else if (s.spoilt || s.end) o.push(clip('This sheet is used. Take a new one')); else if (t.v.vol < 5) o.push(clip('Pour 25 cm³ of distilled water into the beaker first')); else if (t.cell || items.some(i => i.parent === t)) o.push(clip('There is something in it already')); else o.push(op('Stand the paper in it', async () => stand(h, t))); }
      if (hk === 'cpaper' && t.kind === 'dyes') o.push(clip('Lay the paper on the bench, then click it with the dyes'));
    };
    X.bare = (t, o, take) => {
      const add = (s, fn) => o.push({ t: s, fn: () => { closeMenu(); fn(); } });
      if (t.kind === 'power' && t.cell) { if (t.on) add('Switch it off', () => power(t, false)); else { add('Switch it on', () => power(t, true)); take(t, 'Take the power pack and electrodes'); } return true; }
      if (t.kind === 'syringe' && t.fit) { if (el.hidden) add('Show the graph', () => { sy = t; el.hidden = false; graph(); }); take(t, 'Take the gas syringe'); return true; }
      if (t.kind === 'cpaper') { if (t.st.end && !t.st.spoilt) add('Measure the spots', () => measure(t)); take(t, t.parent ? 'Take the paper out' : 'Take the paper'); return true; }
      if (t.ves) { const p = items.find(i => i.kind === 'cpaper' && i.parent === t); if (p) { take(p, 'Take the paper out'); return true; } }
      return false;
    };
    X.step = (it, st) => { if (it.cell && it.cell.on) electrolyse(it, st); if (it.syr) gasStep(it, st); };
    X.drop = it => { if (it.cell) disconnect(it.kind === 'power' ? it : it.cell); if (it.kind === 'syringe') unfit(it); else if (it.syr) unfit(it.syr); };
    // moved or picked up: the wires and tubes come off
    L.on(() => items.forEach(i => { if (i.kind === 'power' && i.cell && !(i.placed && i.cell.t.placed)) disconnect(i); if (i.kind === 'syringe' && i.fit && !(i.placed && i.fit.placed)) unfit(i); if (i.kind === 'cpaper') lay(i); }));
    return X;
  };
})();
