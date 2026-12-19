/* Physics Bites: pictures for the videos (see js/pics.js), part two: waves, light, sound, electricity, magnetism,
   electromagnetism, the atom and radioactivity, and space. Each draws in a 100 × 100 box.
   A picture beside a sentence that gives its own numbers draws that sentence's example (read with the helpers below and
   worked out here, so every value shown is the sentence's own or follows from it); where they cannot be drawn it shows
   the quantities in words or symbols. The default example appears only beside sentences with no numbers. */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lin, cyc, lerp, cl, arc, path } = k;
  const def = P.def;
  const wave = (x0, x1, y, A, lam, phase, col, w) => path((g) => { for (let x = x0; x <= x1; x += 0.8) { const yy = y - A * Math.sin((x - x0) / lam * Math.PI * 2 - phase); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } }, col || C.blue, w || 0.8);
  const ray = (pts, col, q) => { // a ray along the points, drawn up to fraction q of its length, with a head where it stops
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let left = L * cl(q == null ? 1 : q);
    for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seg[i - 1]), [a, b] = [pts[i - 1], pts[i]], x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
      if (f < 1 || i === pts.length - 1) arrow(a[0], a[1], x, y, col || C.yellow, 0.7, 2); else line(a[0], a[1], x, y, col || C.yellow, 0.7); left -= seg[i - 1]; }
  };
  const wire = (pts, col) => poly(pts, null, col || C.ink, 0.6, true);
  const flow = (pts, t, n, col, speed) => { // dots running round a circuit
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { seg.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); L += seg[i - 1]; }
    for (let j = 0; j < n; j++) { let d = ((t * (speed || 12) + j * L / n) % L + L) % L; for (let i = 1; i < pts.length; i++) { if (d <= seg[i - 1]) { const f = d / seg[i - 1]; circ(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f, 0.8, col || C.yellow); break; } d -= seg[i - 1]; } }
  };
  const resistor = (x, y, vert, lbl) => { if (vert) rect(x - 2, y - 5, 4, 10, '#0d0d0f', C.ink, 0.6); else rect(x - 5, y - 2, 10, 4, '#0d0d0f', C.ink, 0.6); if (lbl) text(lbl, x, vert ? y : y - 5, C.soft, 2.8); };
  const magnet = (x, y, w, h, rot) => at(x, y, rot || 0, () => { rect(-w / 2, -h / 2, w / 2, h, 'rgba(255,143,138,.85)'); rect(0, -h / 2, w / 2, h, 'rgba(127,180,255,.85)'); text('N', -w / 4, 0, '#000', h * 0.55, 'center', 700); text('S', w / 4, 0, '#000', h * 0.55, 'center', 700); });
  const sun = (x, y, r) => circ(x, y, r, 'rgba(255,211,107,.9)');

  /* ---- the sentence's own numbers ---- */
  const NUM = '(\\d{1,3}(?: \\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)';
  const pf = (x) => parseFloat(String(x).replace(/ /g, ''));
  const near = (a, b, tol) => Math.abs(a - b) <= (tol || 0.06) * Math.max(Math.abs(a), Math.abs(b), 1e-12);
  const uniq = (a) => a.filter((v, i) => a.findIndex((w) => near(v, w, 1e-6)) === i);
  const digits = (s) => /\d/.test(s);
  // every value written just before a unit, times its prefix, each once: vals(s, 'v|volts?', { k: 1e3, m: 1e-3 })
  const vals = (s, unit, pre) => {
    const ps = Object.keys(pre || {}).sort((a, b) => b.length - a.length);
    const re = new RegExp(NUM + ' ?(?:(' + (ps.length ? ps.join('|') : '\\u0000') + ') ?)?(?:' + unit + ')(?![a-zα-ω\\/²³])', 'g');
    const out = []; let m; while ((m = re.exec(s))) out.push(pf(m[1]) * (m[2] ? pre[m[2]] : 1)); return uniq(out);
  };
  const first = (s, re) => { const m = s.match(re); return m ? pf(m[1]) : null; };
  // a number shown as the sentences write them: two significant figures (0.50, 2.0, 30), whole numbers from 100 up
  const fmt = (x, sf) => { const a = Math.abs(x); if (a >= 100) { const r = Number(x.toPrecision(sf || 3)); return String(Math.round(r)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace(/^(\d) (\d{3})$/, '$1$2'); } return a === 0 ? '0' : x.toPrecision(sf || 2); };
  // a value the sentence itself gives, shown as it is written (4.98 stays 4.98)
  const g = (x) => { const r = Number(Number(x).toPrecision(4)); return Math.abs(r) >= 10000 ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(r); };
  const amps = (x, f) => ((f || fmt) === g && x < 0.1 ? g(x * 1000) + ' mA' : x < 0.1 ? fmt(x * 1000) + ' mA' : (f || fmt)(x) + ' A');
  const ohms = (x, f) => { f = f || fmt; return x >= 1e6 ? f(x / 1e6) + ' MΩ' : x >= 1000 ? f(x / 1000) + ' kΩ' : f(x) + ' Ω'; };
  const OHM = 'ω|ohms?', VOLT = 'v|volts?', AMP = 'a|amps?|amperes?';
  const R_ = (s) => vals(s, OHM, { k: 1e3, m: 1e6 }), V_ = (s) => vals(s, VOLT, { k: 1e3, m: 1e-3 }), I_ = (s) => vals(s, AMP, { m: 1e-3, 'μ': 1e-6, micro: 1e-6 });
  // the resistors a circuit sentence names before it says how they are joined ("Put 6.0 Ω and 3.0 Ω in parallel on 6.0 V")
  const parts = (s, how) => {
    const i = s.search(how), head = i > 0 ? s.slice(0, i) : s;
    const two = head.match(new RegExp('(?:two|both) (?:identical )?' + NUM + ' ?(k ?|m ?)?(?:' + OHM + ')'));
    if (two) { const r = pf(two[1]) * (two[2] ? (two[2][0] === 'k' ? 1e3 : 1e6) : 1); return [r, r]; }
    return R_(head);
  };
  const supply = (s) => first(s, new RegExp('(?:on|across|gives?|from|of) (?:a |an |the )?' + NUM + ' ?(?:v|volts?)\\b'));

  // nuclides the sentence names (uranium-238, "to the power 235 92U"), with their proton numbers
  const EL = { hydrogen: [1, 'H'], helium: [2, 'He'], lithium: [3, 'Li'], beryllium: [4, 'Be'], boron: [5, 'B'], carbon: [6, 'C'], nitrogen: [7, 'N'], oxygen: [8, 'O'], fluorine: [9, 'F'], neon: [10, 'Ne'], sodium: [11, 'Na'], magnesium: [12, 'Mg'],
    aluminium: [13, 'Al'], silicon: [14, 'Si'], phosphorus: [15, 'P'], sulfur: [16, 'S'], chlorine: [17, 'Cl'], argon: [18, 'Ar'], potassium: [19, 'K'], calcium: [20, 'Ca'], iron: [26, 'Fe'], cobalt: [27, 'Co'], nickel: [28, 'Ni'], copper: [29, 'Cu'], zinc: [30, 'Zn'],
    krypton: [36, 'Kr'], strontium: [38, 'Sr'], yttrium: [39, 'Y'], zirconium: [40, 'Zr'], technetium: [43, 'Tc'], iodine: [53, 'I'], xenon: [54, 'Xe'], caesium: [55, 'Cs'], barium: [56, 'Ba'], gold: [79, 'Au'], lead: [82, 'Pb'], bismuth: [83, 'Bi'],
    polonium: [84, 'Po'], radon: [86, 'Rn'], radium: [88, 'Ra'], actinium: [89, 'Ac'], thorium: [90, 'Th'], protactinium: [91, 'Pa'], uranium: [92, 'U'], neptunium: [93, 'Np'], plutonium: [94, 'Pu'], americium: [95, 'Am'] };
  const SYM = {}; Object.entries(EL).forEach(([n, [z, sy]]) => { SYM[z] = [n, sy]; });
  const nuclides = (s) => {
    const out = [], add = (A, Z, m) => { if (Z == null || out.some((o) => o.A === A && o.Z === Z)) return; out.push({ A, Z, sym: SYM[Z] ? SYM[Z][1] : '?', name: SYM[Z] ? SYM[Z][0] + '-' + A + (m ? 'm' : '') : '', m: !!m }); };
    let m; const re = new RegExp('\\b(' + Object.keys(EL).join('|') + ')-(\\d{1,3})(m?)\\b', 'g');
    while ((m = re.exec(s))) add(+m[2], EL[m[1]][0], m[3]);
    const re2 = /to the power (\d{1,3}) (\d{1,2}) ?([a-z]{1,2})\b/g;
    while ((m = re2.exec(s))) { const z = +m[2]; if (SYM[z] && SYM[z][1].toLowerCase() === m[3]) add(+m[1], z); }
    return out;
  };
  const nuclideLabel = (x, y, A, Z, sym, col, size) => { size = size || 5; text(String(A), x - size * 0.28, y - size * 0.45, col || C.ink, size * 0.55, 'right', 600); text(String(Z), x - size * 0.28, y + size * 0.5, col || C.ink, size * 0.55, 'right', 600); text(sym, x, y, col || C.ink, size, 'left', 700); };

  /* ================= waves ================= */
  def('slinky', /^(?!.*(compressive|tension|concrete|stone)).*(transverse|longitudinal|slinky|compressions?|rarefactions?|vibrat\w+ (at right angles|along|parallel))/, (t) => {
    text('transverse', 50, 8, C.ink, 3.6, 'center', 600); wave(8, 92, 26, 8, 28, t * 4, C.blue, 0.8);
    const mx = 36; circ(mx, 26 - 8 * Math.sin((mx - 8) / 28 * Math.PI * 2 - t * 4), 1.6, C.orange); arrow(mx + 4, 22, mx + 4, 30, C.orange, 0.4, 1.4); arrow(mx + 4, 30, mx + 4, 22, C.orange, 0.4, 1.4);
    text('the coils move up and down; the wave moves along', 50, 42, C.soft, 2.9);
    text('longitudinal', 50, 54, C.ink, 3.6, 'center', 600);
    for (let i = 0; i < 46; i++) { const x0 = 8 + i * 1.85, x = x0 + 2.2 * Math.sin(x0 / 22 * Math.PI * 2 - t * 4); line(x, 64, x, 76, i === 15 ? C.orange : C.blue, i === 15 ? 0.7 : 0.4); }
    text('compression', 8 + 0.25 * 22 + (t * 4 / (Math.PI * 2) * 22) % 22, 82, C.soft, 2.6);
    text('the coils move back and forth along the wave', 50, 92, C.soft, 2.9);
  });

  // a ripple tank: through a gap (narrow or wide), off a barrier, or over a shallow region
  def('ripple', /^(?!.*(slats|fence|time gap|polaris|smoke)).*(ripple tank|diffract|\bgaps?\b.{0,80}\b(waves?|wavelengths?|ripples?|spread\w*|λ)|\b(waves?|wavelengths?|ripples?|spreading|diffraction|λ)\b.{0,80}\bgaps?\b|spreads? out (after|through)|edge of a barrier|plane waves?|\bdipper\b|shallow(er)? (water|region))/, (t, s) => {
    rect(4, 4, 92, 92, 'rgba(90,160,255,.1)', C.faint, 0.4, 2);
    const ph0 = (t * 8) % 10;
    if (/shallow|glass plate/.test(s) && !/gap/.test(s)) {
      rect(50, 4, 46, 92, 'rgba(160,200,255,.12)'); text('shallower', 73, 10, C.soft, 2.9);
      for (let i = 0; i < 5; i++) { const x = 6 + i * 10 + ph0; if (x < 50) line(x, 14, x, 86, C.blue, 0.7); }
      for (let i = 0; i < 8; i++) { const x = 50 + i * 6 + ph0 * 0.6; if (x < 95) line(x, 14, x, 86, C.blue, 0.7); }
      text('slower in shallow water: shorter wavelength, same frequency', 50, 94, C.ink, 2.8); return;
    }
    if (/reflect/.test(s) && !/gap/.test(s)) {
      line(54, 92, 92, 30, C.ink, 1.4);
      for (let i = 0; i < 6; i++) { const d = i * 10 + ph0; path((g) => { g.moveTo(8 + d, 8); g.lineTo(8 + d, 92); }, C.blue, 0.7); }
      text('barrier', 84, 64, C.soft, 2.9); text('waves leave the barrier at the angle they arrive', 50, 96, C.ink, 2.8); return;
    }
    const wide = /much wider|many wavelengths wide|wider than the wavelength|10 cm|straight.edged/.test(s), g0 = wide ? 26 : 42, g1 = wide ? 74 : 58;
    for (let i = 0; i < 4; i++) { const x = 8 + i * 10 + ph0; if (x < 46) line(x, 8, x, 92, C.blue, 0.7); }
    rect(46, 4, 3, g0 - 4, C.ink); rect(46, g1, 3, 96 - g1, C.ink);
    for (let i = 0; i < 5; i++) { const r = i * 10 + ph0; if (r > 2 && r < 46) { if (wide) { line(49 + r, g0 + 4, 49 + r, g1 - 4, C.blue, 0.7); arc(49 + r - 4, g0 + 4, 4, -Math.PI / 2, 0, C.blue, 0.6); arc(49 + r - 4, g1 - 4, 4, 0, Math.PI / 2, C.blue, 0.6); } else arc(49, 50, r, -1.3, 1.3, C.blue, 0.7); } }
    text(wide ? 'wide gap: the waves go almost straight on' : 'gap about one wavelength: the waves spread out', 50, 96, C.soft, 2.9);
  });

  def('vfl', /^(?!.*(mains|a\.c\.|alternating|current|particles vibrate|red-?shift|redder|blueshift|spectrum|absorption lines|galax|\bstars?\b|time-base)).*(v ?= ?f ?λ|v ?= ?fλ|frequency (is|=|of)|wavelength|amplitude|crests?|troughs?|wave ?speed|hertz|\bhz\b|wavefronts?|period of (a|the) wave)/, (t) => {
    wave(6, 94, 46, 14, 30, t * 3, C.blue, 0.9); line(6, 46, 94, 46, C.faint, 0.4, [1, 1]);
    const pk = 6 + 7.5 + ((t * 3) / (Math.PI * 2)) * 30 % 30;
    alpha(ph(t, 0.4, 1.2), () => { line(pk, 28, pk + 30, 28, C.orange, 0.5); line(pk, 25, pk, 31, C.orange, 0.5); line(pk + 30, 25, pk + 30, 31, C.orange, 0.5); text('wavelength λ', pk + 15, 23, C.orange, 3.2); });
    alpha(ph(t, 1.4, 2.2), () => { arrow(10, 46, 10, 32.5, C.green, 0.5, 1.6); text('amplitude', 12, 38, C.green, 3, 'left'); });
    alpha(ph(t, 2.4, 3.2), () => { rect(18, 70, 64, 20, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); text('wave speed = frequency × wavelength', 50, 76, C.soft, 3.1); text('v = f λ', 50, 84, C.ink, 4.4, 'center', 600); });
  });

  /* ================= light ================= */
  // total internal reflection at the sentence's own critical angle (water 49°, diamond 24°, glass 42° when it names none)
  def('tir', /total internal reflection|critical angle|optical fib|endoscope|reflects? (back )?inside|beyond c\b|all of it reflects|partial reflection|trapped by total/, (t, s) => {
    if (/fib|endoscope|jet of water/.test(s)) {
      path((g) => { g.moveTo(4, 40); g.bezierCurveTo(40, 40, 50, 70, 96, 64); }, 'rgba(127,180,255,.5)', 14); path((g) => { g.moveTo(4, 40); g.bezierCurveTo(40, 40, 50, 70, 96, 64); }, 'rgba(10,10,12,.9)', 11);
      const q = cyc(t, 3); const pts = [[4, 40], [22, 45], [38, 36], [52, 56], [66, 66], [82, 58], [96, 64]]; ray(pts, C.yellow, q);
      text('the light reflects off the inside wall again and again', 50, 90, C.ink, 3.1); return;
    }
    let c = first(s, /critical angle[^.,;:°\d]{0,30}?(\d+(?:\.\d+)?) ?°/) || first(s, /(\d+(?:\.\d+)?) ?° critical/) || first(s, /passes (?:about )?(\d+(?:\.\d+)?) ?°, the critical/);
    const sc = s.match(/sin ?(?:c|θc|θ ?c) ?= ?(\d+(?:\.\d+)?) ?÷ ?(\d+(?:\.\d+)?)/); if (!c && sc && +sc[1] < +sc[2]) c = Math.asin(+sc[1] / +sc[2]) * 57.3;
    const named = c != null, crit = (named ? c : 42) / 57.3, shown = named || !digits(s);
    const med = /diamond/.test(s) ? 'diamond' : /water|pool/.test(s) && !/glass/.test(s) ? 'water' : 'glass';
    rect(10, 50, 80, 40, 'rgba(160,200,255,.14)', C.soft, 0.4); text(med, 82, 85, C.soft, 3); line(50, 30, 50, 90, C.faint, 0.4, [1, 1]);
    const a = lerp(Math.max(0.1, crit - 0.45), Math.min(1.45, crit + 0.25), cyc(t, 6)), L = 34, sx = 50 - Math.sin(a) * L, sy = 50 + Math.cos(a) * L;
    ray([[sx, sy], [50, 50]], C.yellow);
    if (a < crit) { const r = Math.asin(Math.min(1, Math.sin(a) / Math.sin(crit))); ray([[50, 50], [50 + Math.sin(r) * 34, 50 - Math.cos(r) * 34]], C.yellow); alpha(0.35, () => ray([[50, 50], [50 + Math.sin(a) * 30, 50 + Math.cos(a) * 30]], C.yellow)); text('refracts out', 72, 20, C.yellow, 3.2); }
    else { ray([[50, 50], [50 + Math.sin(a) * L, 50 + Math.cos(a) * L]], C.yellow); text('past the critical angle: all reflected', 50, 20, C.green, 3.4); }
    text(shown ? 'angle ' + Math.round(a * 57.3) + '° (critical ' + Math.round(crit * 57.3) + '°)' : a < crit ? 'angle below the critical angle c' : 'angle past the critical angle c', 50, 96, C.soft, 3);
  });

  // an echo: the pulse there and back, with the sentence's own speed and time (distance = speed × time ÷ 2)
  def('echo', /\becho(es)?\b|sonar|reflected sound|ultrasound|depth of the sea|distance = speed × time ÷ 2/, (t, s) => {
    const scene = /cliff|clap|wall|shout/.test(s) ? 'cliff' : /\bbats?\b|moth/.test(s) ? 'bat' : /ultrasound|tissue|organ|bab(y|ies)|steel|crack|crystal|probe|scan/.test(s) ? 'body' : 'sea';
    const v0 = { cliff: 340, bat: 340, body: /steel/.test(s) ? 5000 : 1540, sea: 1500 }[scene];
    const v = vals(s, 'm\\/s')[0] || v0, T = vals(s, 's|seconds?', { micro: 1e-6, 'μ': 1e-6, m: 1e-3, milli: 1e-3 })[0], D = vals(s, 'm|metres?', { c: 0.01, k: 1000 })[0];
    let d = null, tt = T; if (T != null) d = v * T / 2; else if (D != null) { d = D; tt = 2 * D / v; }
    if (d != null && D != null && !near(d, D, 0.08) && !vals(s, 'm|metres?', { c: 0.01, k: 1000 }).some((x) => near(x, d, 0.08))) d = null;
    const tStr = (x, f) => (x < 1e-3 ? (f || fmt)(x * 1e6) + ' µs' : (f || fmt)(x) + ' s'), dStr = (x, f) => (x < 1 ? (f || fmt)(x * 100) + ' cm' : (f || fmt)(x) + ' m');
    const q = cyc(t, 3), go = q < 0.5;
    if (scene === 'sea') {
      rect(4, 30, 92, 60, 'rgba(90,160,255,.16)'); line(4, 30, 96, 30, C.blue, 0.5);
      poly([[30, 30], [34, 24], [56, 24], [62, 30]], 'rgba(255,255,255,.12)', C.ink, 0.5);
      for (let x = 4; x < 96; x += 6) circ(x + 3, 88, 3, 'rgba(200,149,90,.3)'); line(4, 86, 96, 86, C.wood, 0.6);
      const y = go ? lerp(32, 85, q * 2) : lerp(85, 32, (q - 0.5) * 2);
      arc(46, y, 6, 0.2, Math.PI - 0.2, go ? C.yellow : C.orange, 0.7);
      text(go ? 'pulse goes down' : 'echo comes back', 70, 50, go ? C.yellow : C.orange, 3.2);
    } else {
      const lab = { cliff: ['you', 'cliff'], bat: ['bat', 'moth'], body: /steel/.test(s) ? ['probe', 'far side'] : ['probe', 'boundary'] }[scene];
      if (scene === 'cliff') { circ(12, 40, 2.6, null, C.ink, 0.6); line(12, 43, 12, 54, C.ink, 0.6); line(12, 54, 9, 62, C.ink, 0.6); line(12, 54, 15, 62, C.ink, 0.6); line(12, 46, 16, 44, C.ink, 0.6); poly([[84, 20], [96, 20], [96, 64], [86, 64], [88, 44]], 'rgba(200,149,90,.35)', C.wood, 0.5); line(4, 64, 96, 64, C.soft, 0.5); }
      else if (scene === 'bat') { poly([[8, 40], [13, 36], [16, 40], [19, 36], [24, 40], [16, 44]], C.soft); circ(86, 40, 1.6, C.wood); line(84, 38, 88, 42, C.wood, 0.4); line(84, 42, 88, 38, C.wood, 0.4); }
      else { rect(20, 26, 70, 30, /steel/.test(s) ? 'rgba(185,194,207,.25)' : 'rgba(255,154,213,.12)', C.soft, 0.4, 2); rect(10, 34, 10, 14, '#222', C.ink, 0.5); line(86, 26, 86, 56, C.pink, 0.6, [1, 1]); }
      const x0 = scene === 'body' ? 21 : 18, x1 = scene === 'body' ? 86 : 84, y = scene === 'body' ? 41 : 40, x = go ? lerp(x0, x1, q * 2) : lerp(x1, x0, (q - 0.5) * 2);
      arc(x, y, 5, go ? -0.9 : Math.PI - 0.9, go ? 0.9 : Math.PI + 0.9, go ? C.yellow : C.orange, 0.7);
      text(lab[0], 12, 70, C.soft, 2.9); text(lab[1], 88, 70, C.soft, 2.9);
      text(go ? 'the pulse goes out' : 'the echo comes back', 50, 16, go ? C.yellow : C.orange, 3.2);
    }
    if (d != null) { text('distance = speed × time ÷ 2', 50, scene === 'sea' ? 14 : 80, C.ink, 3.2); text(g(v) + ' m/s × ' + tStr(tt, T != null ? g : fmt) + ' ÷ 2 = ' + dStr(d, T == null ? g : fmt), 50, scene === 'sea' ? 94 : 88, C.green, 3.4, 'center', 600); }
    else text(digits(s) ? 'distance = speed × time, halved (there and back)' : 'distance = speed × time ÷ 2 (there and back)', 50, scene === 'sea' ? 14 : 84, C.ink, 3.3);
  });

  // reflection at the sentence's own angle (measured from the normal), or the image in a plane mirror
  def('mirror', /^(?!.*(mirror plane|\bsound\b|echo|ultrasound|radar|speed gun|impedance|tissue|\bfilm\b|\bsail\b|reflected back on itself|incident wave|from a moving|intensit|ripples|focal|lens|red.?shift)).*(mirror|reflect(s|ion|ed)?|angle of incidence (equals|=)|normal line)/, (t, s) => {
    const dist = s.match(/(\d+(?:\.\d+)?) ?(m|cm) in front/);
    if (/image|behind/.test(s) && !/° to/.test(s)) {
      line(50, 14, 50, 80, C.metal, 1.4); for (let y = 16; y < 80; y += 4) line(50, y, 53, y - 2, C.faint, 0.4);
      const dx = 30; line(50 - dx, 70, 50 - dx, 50, C.green, 1); poly([[50 - dx - 2, 52], [50 - dx, 48], [50 - dx + 2, 52]], C.green);
      alpha(ph(t, 0.8, 1.6), () => { line(50 + dx, 70, 50 + dx, 50, 'rgba(134,227,182,.5)', 1, [1, 1]); poly([[50 + dx - 2, 52], [50 + dx, 48], [50 + dx + 2, 52]], 'rgba(134,227,182,.5)'); });
      const q = lin(cyc(t, 6) * 6, 0, 2.2); ray([[50 - dx, 48], [50, 38], [14, 22]], C.yellow, q * 1.2); alpha(q > 0.6 ? 1 : 0, () => line(50, 38, 50 + dx, 48, C.yellow, 0.4, [1.2, 1]));
      const lab = dist ? dist[1] + ' ' + dist[2] : 'd';
      line(50 - dx, 76, 50, 76, C.soft, 0.4); line(50, 76, 50 + dx, 76, C.soft, 0.4, [1, 1]); text(lab + ' in front', 50 - dx / 2, 80, C.ink, 3); text(lab + ' behind', 50 + dx / 2, 80, C.green, 3);
      text('object', 50 - dx, 44, C.green, 3); text('virtual image', 50 + dx, 44, C.green, 3);
      text('the image is as far behind the mirror as the object is in front', 50, 92, C.ink, 2.8); return;
    }
    const surf = first(s, /(\d+(?:\.\d+)?) ?° to (?:the |its )?(?:surface|mirror)/), inc = first(s, /angle of incidence (?:is |of )?(\d+(?:\.\d+)?) ?°/);
    const ideg = surf != null ? 90 - surf : inc, a = (ideg != null ? ideg : 40) / 57.3, L = 44;
    line(10, 70, 90, 70, C.metal, 1.4); for (let x = 12; x < 90; x += 4) line(x, 70, x - 2, 73, C.faint, 0.4);
    line(50, 20, 50, 70, C.soft, 0.4, [1.2, 1]); text('normal', 50, 16, C.soft, 3);
    const p0 = [50 - Math.sin(a) * L, 70 - Math.cos(a) * L], p1 = [50 + Math.sin(a) * L, 70 - Math.cos(a) * L];
    const q = lin(cyc(t, 6) * 6, 0, 2.2); ray([p0, [50, 70], p1], C.yellow, q * 1.2);
    alpha(q > 0.5 ? 1 : 0, () => {
      arc(50, 70, 12, -Math.PI / 2 - a, -Math.PI / 2, C.orange, 0.5); arc(50, 70, 12, -Math.PI / 2, -Math.PI / 2 + a, C.green, 0.5);
      const lx = Math.sin(a / 2) * 16, ly = 70 - Math.cos(a / 2) * 16;
      if (ideg != null) { text('i = ' + fmt(ideg) + '°', 50 - lx - 1, ly, C.orange, 3.2, 'right'); text('r = ' + fmt(ideg) + '°', 50 + lx + 1, ly, C.green, 3.2, 'left'); if (surf != null) { arc(50, 70, 20, Math.PI, Math.PI + (Math.PI / 2 - a), C.soft, 0.4); text(fmt(surf) + '° to the mirror', 22, 78, C.soft, 2.9); } }
      else { text('i', 50 - lx - 1, ly, C.orange, 3.6, 'right'); text('r', 50 + lx + 1, ly, C.green, 3.6, 'left'); }
      text(ideg != null ? 'measure from the normal: angle i = angle r' : 'angle i = angle r', 50, 88, C.ink, 3.6, 'center', 600); });
  });

  def('prism', /prism|dispersion|spectrum of (colours|light)|rainbow|white light (is )?(split|made)/, (t) => {
    poly([[50, 22], [30, 74], [70, 74]], 'rgba(160,200,255,.12)', C.soft, 0.5);
    const q = ph(cyc(t, 5), 0, 0.5); ray([[6, 52], [40, 48]], '#fff', q * 2);
    const cols = ['#ff6b6b', '#ffb86b', '#ffd36b', '#86e3b6', '#7fb4ff', '#9b8cff', '#c49bff'];
    if (q > 0.5) cols.forEach((c2, i) => { const f = (q - 0.5) * 2; ray([[40, 48], [60, 52 + i * 1.2], [94, 58 + i * 4.4]], c2, f); });
    text('white light splits: violet bends the most', 50, 92, C.ink, 3.2);
  });

  // a lens: drawn to scale for the sentence's object distance and focal length (image distance worked out from 1/f = 1/u + 1/v)
  def('lens', /converging lens|diverging lens|lens(es)?\b|focal (length|point)|principal focus|real image|virtual image|magnif|spreads? out as if/, (t, s) => {
    line(4, 50, 96, 50, C.faint, 0.4);
    if (/diverging/.test(s) && !/converging/.test(s)) {
      path((g) => { g.moveTo(47, 22); g.quadraticCurveTo(51, 50, 47, 78); g.lineTo(53, 78); g.quadraticCurveTo(49, 50, 53, 22); g.closePath(); }, C.blue, 0.6);
      circ(32, 50, 1, C.orange); text('F', 32, 55, C.orange, 3); const q = lin(cyc(t, 5) * 5, 0, 2.5);
      [38, 44, 56, 62].forEach((y) => { const end = [94, y + (y - 50) / 18 * 44]; ray([[6, y], [50, y], end], C.yellow, q); alpha(q > 0.6 ? 0.5 : 0, () => line(50, y, 32, 50, C.yellow, 0.4, [1, 1])); });
      text('a diverging lens spreads the rays out,', 50, 88, C.ink, 3); text('as if they came from F on the near side', 50, 94, C.ink, 3); return;
    }
    path((g) => { g.moveTo(50, 22); g.quadraticCurveTo(57, 50, 50, 78); g.quadraticCurveTo(43, 50, 50, 22); }, C.blue, 0.6);
    const f = first(s, /focal length (?:of |is )?(?:about )?(\d+(?:\.\d+)?) ?cm/), u = first(s, /object (?:is )?(\d+(?:\.\d+)?) ?cm/) || first(s, /(\d+(?:\.\d+)?) ?cm (?:from|above|in front of) (?:a|the)/);
    const given = f != null && u != null && Math.abs(u - f) > 0.05 * f;
    const virt = given ? u < f : /virtual|magnifying|closer to .{0,30} than its focal length|upright/.test(s), F = given ? f : 1, U = given ? u : virt ? 0.6 : 1.5;
    const V = U * F / (U - F), mag = -V / U, sc = Math.min(40 / Math.max(U, Math.abs(V) * (virt ? 1 : 0.95), F * 1.1), 30);
    const ox = 50 - U * sc, fx = F * sc, ho = 12, ix = 50 + V * sc, hi = ho * mag;
    circ(50 + fx, 50, 1, C.orange); circ(50 - fx, 50, 1, C.orange); text('F', 50 + fx, 55, C.orange, 3); text('F', 50 - fx, 55, C.orange, 3);
    line(ox, 50, ox, 50 - ho, C.green, 1); poly([[ox - 2, 50 - ho + 2], [ox, 50 - ho - 2], [ox + 2, 50 - ho + 2]], C.green); text('object', ox, 50 - ho - 5, C.green, 3);
    const q = lin(cyc(t, 5) * 5, 0, 2.5), top = [ox, 50 - ho];
    if (!virt) {
      ray([top, [50, 50 - ho], [ix, 50 - hi]], C.yellow, q); ray([top, [50, 50], [ix, 50 - hi]], C.yellow, q);
      alpha(q > 0.8 ? 1 : 0, () => { line(ix, 50, ix, 50 - hi, C.green, 1); poly([[ix - 2, 50 - hi - 2], [ix, 50 - hi + 2], [ix + 2, 50 - hi - 2]], C.green); text('real, upside-down image', cl(ix, 22, 78), Math.max(50 - hi + 5, 61), C.green, 3); });
    } else {
      const far = 96; ray([top, [50, 50 - ho], [far, 50 - ho + (far - 50) * ho / fx]], C.yellow, q); ray([top, [far, 50 - ho + (far - ox) * ho / (50 - ox)]], C.yellow, q);
      alpha(q > 0.7 ? 1 : 0, () => { line(50, 50 - ho, ix, 50 - hi, C.yellow, 0.35, [1, 1]); line(ox, 50 - ho, ix, 50 - hi, C.yellow, 0.35, [1, 1]); line(ix, 50, ix, 50 - hi, 'rgba(134,227,182,.6)', 1, [1, 1]); text('virtual, upright, magnified', cl(ix, 24, 76), 50 - hi - 4, C.green, 3); });
    }
    if (given) { text('u = ' + g(u) + ' cm,  f = ' + g(f) + ' cm', 50, 84, C.ink, 3.2); text((virt ? 'image on the same side, ' : 'image ') + fmt(Math.abs(V)) + ' cm from the lens, ' + fmt(Math.abs(mag)) + ' times as tall', 50, 91, C.green, 3); }
  });

  def('eyesight', /short.?sight|long.?sight|retina|corrective|glasses|spectacles/, (t, s) => {
    const short = !/long/.test(s), glasses = cyc(t, 6) > 0.5, F = glasses ? 80 : short ? 70 : 90;
    circ(60, 50, 20, 'rgba(255,255,255,.03)', C.soft, 0.6); path((g) => { g.moveTo(42, 40); g.quadraticCurveTo(46, 50, 42, 60); g.quadraticCurveTo(38, 50, 42, 40); }, C.blue, 0.6);
    arc(60, 50, 20, -0.9, 0.9, C.red, 1); text('retina', 84, 36, C.red, 3, 'left');
    if (glasses) path((g) => { if (short) { g.moveTo(21, 38); g.quadraticCurveTo(25, 50, 21, 62); g.lineTo(28, 62); g.quadraticCurveTo(24, 50, 28, 38); g.closePath(); } else { g.moveTo(25, 38); g.quadraticCurveTo(30, 50, 25, 62); g.quadraticCurveTo(20, 50, 25, 38); } }, C.green, 0.6);
    [42, 58].forEach((y) => { const end = [80, y + (50 - y) * (80 - 42) / (F - 42)]; ray(F < 80 ? [[6, y], [42, y], [F, 50], end] : [[6, y], [42, y], end], C.yellow); });
    text(short ? 'short sight: the light focuses before the retina' : 'long sight: the light would focus behind the retina', 50, 10, C.ink, 3.1);
    if (glasses) text(short ? 'a diverging lens moves the focus back' : 'a converging lens brings the focus forward', 50, 92, C.green, 3.2);
  });

  // refraction into a block at the sentence's own angles (Snell: n = sin i ÷ sin r)
  def('refract', /refract|glass block|bends? (towards|away from) the normal|refractive index|snell|slows? down (in|when it enters)|n ?= ?sin/, (t, s) => {
    const n0 = first(s, /n ?= ?(\d\.\d+)/) || first(s, /(?:refractive )?index (?:of )?(?:about )?(\d\.\d+)/);
    const ang = (s.match(/(\d+(?:\.\d+)?) ?°/g) || []).map(pf).filter((x, j, all) => x > 0 && x < 90 && all.indexOf(x) === j);
    let i = null, r = null, n = n0;
    if (ang.length >= 2 && !n0) { i = ang[0]; r = ang[1]; n = Math.sin(i / 57.3) / Math.sin(r / 57.3); }
    else if (ang.length >= 1 && n0) { i = ang[0]; r = Math.asin(Math.sin(i / 57.3) / n0) * 57.3; if (ang[1] != null && !near(ang[1], r, 0.08)) r = null; }
    const out = /glass to air|leaving|leaves|into air|away from the normal/.test(s) && !/enter/.test(s);
    rect(14, 40, 72, 30, 'rgba(160,200,255,.14)', C.soft, 0.5); text('glass', 80, 66, C.soft, 3);
    const ai = (i != null && r != null ? i : 45) / 57.3, ar = (i != null && r != null ? r : 28) / 57.3, q = lin(cyc(t, 6) * 6, 0, 2) * 1.15;
    line(44, 22, 44, 58, C.faint, 0.4, [1, 1]);
    const p0 = [44 - Math.tan(ai) * 18, 22], p1 = [44, 40], p2 = [44 + Math.tan(ar) * 30, 70], p3 = [p2[0] + Math.tan(ai) * 18, 88];
    ray(out ? [p3, p2, p1, p0] : [p0, p1, p2, p3], C.yellow, q);
    alpha(q > 0.4 ? 1 : 0, () => { arc(44, 40, 9, -Math.PI / 2 - ai, -Math.PI / 2, C.orange, 0.5); arc(44, 40, 9, Math.PI / 2 - ar, Math.PI / 2, C.green, 0.5);
      if (i != null && r != null) { text('i = ' + g(i) + '°', 30, 30, C.orange, 3.2, 'right'); text('r = ' + fmt(r) + '°', 42, 54, C.green, 3.2, 'right'); text('n = sin ' + g(i) + '° ÷ sin ' + fmt(r) + '° = ' + (n0 ? g(n0) : fmt(n)), 50, 95, C.ink, 3.2); }
      else { text('i', 37, 30, C.orange, 3.4); text('r', 49, 52, C.green, 3.4); text(out ? 'leaving the glass it bends away from the normal' : 'into the glass it slows and bends towards the normal', 50, 95, C.ink, 2.9); if (n0) text('n = ' + n0, 80, 34, C.soft, 3.2); } });
  });

  def('emspec', /^(?!.*(background|cmb|\d ?w\b)).*(electromagnetic (spectrum|waves?|radiation)|radio waves|microwaves?|ultraviolet|visible light|em (waves|spectrum))/, (t, s) => {
    const names = ['radio', 'micro', 'IR', 'visible', 'UV', 'X-ray', 'gamma'], cols = [C.red, C.orange, '#ff8f8a', C.yellow, C.purple, C.blue, C.green];
    names.forEach((n, i) => { const x = 8 + i * 13; alpha(ph(t, i * 0.3, i * 0.3 + 0.5), () => { rect(x, 50, 12, 10, i === 3 ? 'rgba(255,211,107,.3)' : 'rgba(255,255,255,.05)', cols[i], 0.4, 1); text(n, x + 6, 55, C.ink, 2.8); }); });
    path((g) => { for (let x = 8; x <= 92; x += 0.4) { const f = (x - 8) / 84, lam = 18 * Math.pow(0.08, f); const y = 32 - 6 * Math.sin((x * 6) / lam - t * 3); x === 8 ? g.moveTo(x, y) : g.lineTo(x, y); } }, C.blue, 0.5);
    arrow(14, 70, 86, 70, C.soft, 0.5, 2); text('shorter wavelength, higher frequency, more energy →', 50, 76, C.soft, 2.8);
    text(digits(s) && !/3 ?× ?10/.test(s) ? 'all travel at the speed of light in a vacuum' : 'all travel at 3 × 10⁸ m/s in a vacuum', 50, 88, C.ink, 3.3);
  });

  /* ================= sound ================= */
  def('belljar', /bell jar|bell in a jar|vacuum (pump|jar)|needs? a medium|cannot travel through (a )?vacuum|sound .{0,20}vacuum|air is pumped out/, (t) => {
    const p = ph(cyc(t, 8), 0.2, 0.7);
    path((g) => { g.moveTo(30, 80); g.lineTo(30, 30); g.quadraticCurveTo(50, 10, 70, 30); g.lineTo(70, 80); }, C.soft, 0.6); line(24, 80, 76, 80, C.ink, 1);
    circ(50, 50, 6, C.yellow); line(50, 30, 50, 44, C.soft, 0.4);
    for (let i = 0; i < 3; i++) { const r = 8 + ((t * 10 + i * 8) % 24); arc(50, 50, r, -0.6, 0.6, `rgba(127,180,255,${(1 - p) * (1 - r / 32)})`, 0.6); arc(50, 50, r, Math.PI - 0.6, Math.PI + 0.6, `rgba(127,180,255,${(1 - p) * (1 - r / 32)})`, 0.6); }
    const R = k.seeded(5); for (let i = 0; i < Math.round(30 * (1 - p)); i++) circ(34 + R() * 32, 30 + R() * 48, 0.5, C.faint);
    line(70, 76, 88, 76, C.ink, 0.6); text('to pump', 88, 72, C.soft, 2.8);
    text(p < 0.5 ? 'air in the jar: we hear the bell' : 'air pumped out: silence, though the bell still rings', 50, 92, C.ink, 3);
  });

  def('pitch', /(?<!football )\bpitch\b|\bloud(er|ness|ly)?\b|\bquiet(er|ly)?\b|oscilloscope|audible|20 ?hz|20 ?000 ?hz|high.frequency sound|low.frequency (sound|note)/, (t) => {
    [['quiet, low', 22, 5, 26], ['loud, low', 46, 12, 26], ['quiet, high', 70, 5, 10]].forEach(([n, y, A, lam], i) => alpha(ph(t, i * 0.7, i * 0.7 + 0.6), () => { rect(8, y - 10, 70, 20, '#0b120d', 'rgba(134,227,182,.3)', 0.4, 1); wave(10, 76, y, A * 0.75, lam, t * 4, C.green, 0.6); text(n, 82, y, C.ink, 3, 'left'); }));
    text('taller: louder.  squeezed: higher pitch', 50, 94, C.soft, 3);
  });

  def('speaker', /^(?!.*(analogue|digital|signal|\bcd\b)).*(sound waves?|loudspeaker|speed of sound|vibrating (object|source)|air particles|sound travels)/, (t, s) => {
    rect(10, 40, 8, 20, '#222', C.ink, 0.5); poly([[18, 40], [26, 30], [26, 70], [18, 60]], 'rgba(255,255,255,.08)', C.ink, 0.5);
    const cone = 26 + Math.sin(t * 10) * 1.2; line(cone, 30, cone, 70, C.ink, 0.8);
    const R = k.seeded(4); for (let i = 0; i < 140; i++) { const x0 = 30 + R() * 66, y = 28 + R() * 44; const x = x0 + 1.8 * Math.sin(x0 / 14 * Math.PI * 2 - t * 10); circ(x, y, 0.55, C.blue); }
    text('the air particles only move back and forth; the sound moves on', 50, 86, C.ink, 2.9);
    const rg = s.match(/(\d+)\s*[–-]\s*(\d+) ?m\/s/), sp = vals(s, 'm\\/s');
    if (rg) text('about ' + rg[1] + '–' + rg[2] + ' m/s in air', 50, 93, C.soft, 3);
    else if (sp.length) text('about ' + g(sp[0]) + ' m/s', 50, 93, C.soft, 3);
    else if (!digits(s)) text('about 340 m/s in air', 50, 93, C.soft, 3);
  });

  /* ================= electricity ================= */
  def('charge', /^(?!.*nucle).*(\bstatic\b|charged by friction|\brub(bed|bing|s)?\b|electrons? (are )?transferred|polythene|acetate|like charges|unlike charges|electric field|\bcharge[ds]?\b.{0,60}\b(attract|repel)|\b(attract|repel)\w*\b.{0,60}\bcharges?\b)/, (t, s) => {
    if (/like charges|repel|unlike|attract/.test(s) && !/\brub/.test(s)) {
      const p = 0.5 - 0.5 * Math.cos(t * 1.2);
      [[24, 'like charges repel', 1], [64, 'unlike charges attract', -1]].forEach(([y, lbl, sgn]) => { const gap = sgn > 0 ? 14 + p * 8 : 14 - p * 6;
        circ(50 - gap, y, 5, 'rgba(255,143,138,.3)', C.red, 0.6); text('+', 50 - gap, y, C.red, 5, 'center', 700);
        circ(50 + gap, y, 5, sgn > 0 ? 'rgba(255,143,138,.3)' : 'rgba(127,180,255,.3)', sgn > 0 ? C.red : C.blue, 0.6); text(sgn > 0 ? '+' : '−', 50 + gap, y, sgn > 0 ? C.red : C.blue, 5, 'center', 700);
        text(lbl, 50, y + 11, C.ink, 3.2); });
      return;
    }
    const acetate = /acetate/.test(s) && !/polythene/.test(s), rodS = acetate ? '+' : '−', clothS = acetate ? '−' : '+';
    const p = cyc(t, 6), rub = Math.sin(t * 9) * 5 * (p < 0.5 ? 1 : 0);
    rect(20, 44, 50, 8, 'rgba(255,255,255,.18)', C.ink, 0.5, 4); text(acetate ? 'acetate rod' : 'polythene rod', 45, 40, C.soft, 3);
    rect(40 + rub, 52, 18, 12, 'rgba(200,149,90,.45)', C.wood, 0.4, 2); text('cloth', 49 + rub, 70, C.wood, 3);
    const n = Math.floor(8 * ph(p, 0.05, 0.45)); for (let i = 0; i < n; i++) text(rodS, 24 + i * 5.6, 48, acetate ? C.red : C.blue, 4, 'center', 700);
    for (let i = 0; i < n; i++) text(clothS, 42 + (i % 4) * 4 + rub, 58 + Math.floor(i / 4) * 4, acetate ? C.blue : C.red, 3.4, 'center', 700);
    text(acetate ? 'rubbing moves electrons from the rod to the cloth' : 'rubbing moves electrons from the cloth to the rod', 50, 86, C.ink, 3); text('only electrons move', 50, 92, C.soft, 3);
  });

  // a potential divider: V_out = V_in × R2 ÷ (R1 + R2), with the sentence's resistors and supply
  def('divider', /potential divider|potentiometer|variable resistor|rheostat|sensing circuit|v ?out\b|v_\{?out|output (voltage )?(is |taken )?across|(share|shared|split|splits) (the|its) (supply.s )?voltage|(voltage is shared|share the voltage)|in proportion to (their|the) resistances|ratio of (their|the) resistances|picks off/, (t, s) => {
    const R = parts(s, /in series|across|output/), Vin = supply(s) || (V_(s).length ? Math.max(...V_(s)) : null);
    let r1 = R[0], r2 = R[1]; const across = s.match(new RegExp('output across (?:the )?' + NUM + ' ?(k ?|m ?)?(?:' + OHM + ')'));
    if (across && R.length >= 2) { const a = pf(across[1]) * (across[2] ? (across[2][0] === 'k' ? 1e3 : 1e6) : 1); if (near(a, r1, 1e-6)) { r1 = R[1]; r2 = R[0]; } }
    let vout = R.length >= 2 && Vin ? Vin * r2 / (r1 + r2) : null;
    if (vout != null) { const said = V_(s).filter((v) => !near(v, Vin, 1e-6)); if (said.length && !said.some((v) => near(v, vout, 0.04) || near(v, Vin - vout, 0.04))) vout = null; }
    const sensor = /ldr|light.dependent|dark/.test(s) ? 'ldr' : /thermistor|temperature/.test(s) ? 'therm' : null;
    const usable = vout != null, plain = !usable && digits(s);
    wire([[20, 14], [20, 86]]); wire([[20, 14], [60, 14]]); wire([[20, 86], [60, 86]]); wire([[60, 14], [60, 24]]); wire([[60, 76], [60, 86]]);
    rect(12, 44, 16, 10, '#0b0b0d'); k.cell(20, 49, 10); text(usable ? g(Vin) + ' V' : plain ? 'V in' : '6 V', 8, 49, C.ink, 3, 'right');
    const top = !usable && sensor && /across the fixed resistor/.test(s), dy = top ? -32 : 0; // the sensor on top when the output is taken across the fixed resistor
    resistor(60, 34, true, ''); if (!top) text(usable ? ohms(r1, g) : 'R₁', 55, 34, C.soft, 3, 'right'); wire([[60, 39], [60, 61]]);
    resistor(60, 66, true, ''); if (top) text('fixed R', 55, 66, C.soft, 3, 'right');
    if (sensor === 'ldr') { arrow(48, 56 + dy, 56, 62 + dy, C.yellow, 0.4, 1.4); arrow(46, 60 + dy, 54, 66 + dy, C.yellow, 0.4, 1.4); } else if (sensor === 'therm') { line(54, 72 + dy, 66, 60 + dy, C.orange, 0.5); line(54, 72 + dy, 51, 72 + dy, C.orange, 0.5); } else if (!usable) line(54, 72, 66, 60, C.orange, 0.5);
    text(usable ? ohms(r2, g) : sensor === 'ldr' ? 'LDR' : sensor === 'therm' ? 'thermistor' : 'R₂', sensor ? 57 : usable ? 55 : 66, sensor ? 78 + dy * 1.1 : 66, C.soft, 3, sensor || usable ? 'right' : 'left');
    wire([[60, 50], [80, 50]]); wire([[60, 86], [80, 86]]);
    if (usable) { k.meter(80, 68, 'V', fmt(vout) + ' V', C.green); text('V out = ' + g(Vin) + ' × ' + g(r2 / (r2 >= 1000 ? 1000 : 1)) + ' ÷ (' + g(r1 / (r2 >= 1000 ? 1000 : 1)) + ' + ' + g(r2 / (r2 >= 1000 ? 1000 : 1)) + ') = ' + fmt(vout) + ' V', 50, 96, C.ink, 2.9); return; }
    if (plain) { k.meter(80, 68, 'V', 'V out', C.green); text('V out = V in × R₂ ÷ (R₁ + R₂)', 50, 96, C.ink, 3); return; }
    const r2v = sensor === 'ldr' ? 1 + 0.9 * Math.cos(t * 0.9) : 1 + Math.sin(t * 0.9) * 0.8, v6 = 6 * (top ? 1 : r2v) / (1 + r2v); k.meter(80, 68, 'V', v6.toFixed(1) + ' V', C.green);
    if (top) { text(r2v > 1 ? (sensor === 'ldr' ? 'darker' : 'colder') + ': the sensor takes more, so V out falls' : (sensor === 'ldr' ? 'brighter' : 'hotter') + ': the sensor takes less, so V out rises', 50, 96, C.ink, 2.9); return; }
    if (sensor === 'ldr') text(r2v > 1 ? 'darker: the LDR resists more, so it takes more of the voltage' : 'brighter: the LDR resists less, so it takes less', 50, 96, C.ink, 2.8);
    else text('bigger share of the resistance, bigger share of the voltage', 50, 96, C.ink, 2.9);
  });

  // a series circuit with the sentence's own resistors and supply (I = V ÷ total R, each p.d. = I R)
  def('series', /^(?!.*(capacit|\brod\b|\brails?\b|q\/c|1\/c\b|reciprocally|thermal resistance)).*(in series|series circuit|same current (everywhere|through)|voltages? (add|share)|potential differences? (add|share)|p\.d\.s add)/, (t, s) => {
    const R = parts(s, /in series/), Vs = supply(s), Iv = I_(s);
    let mode = 'default', I = null, V = Vs, pd = [], lab = [];
    if (R.length >= 2) { const Rt = R.reduce((a, b) => a + b, 0); lab = R.map((r) => ohms(r, g));
      if (V) { I = V / Rt; pd = R.map((r) => I * r); if (Iv.length && !Iv.some((x) => near(x, I))) mode = 'plain'; else mode = 'full'; } else mode = 'sum';
 }
    else if (digits(s)) { const vv = V_(s), sup = Vs || (vv.length ? Math.max(...vv) : null), rest = vv.filter((v) => !near(v, sup, 1e-6));
      if (sup && rest.length >= 2 && near(rest.slice(0, 3).reduce((a, b) => a + b, 0), sup, 0.03)) { mode = 'split'; V = sup; pd = rest.slice(0, 3); } else mode = 'plain'; }
    const n = mode === 'full' || mode === 'sum' ? Math.min(3, R.length) : mode === 'split' ? pd.length : 2, lampish = !/resist|ω|ohm/.test(s) && /lamp|bulb|led\b/.test(s);
    const pts = [[14, 30], [86, 30], [86, 74], [14, 74], [14, 30]]; wire(pts); flow(pts, t, 14);
    rect(10, 46, 8, 12, '#0b0b0d'); k.cell(14, 52, 10);
    text(mode === 'full' || mode === 'split' ? g(V) + ' V' : mode === 'plain' || mode === 'sum' ? 'V' : '6 V', 8, 52, C.ink, 3, 'right');
    const xs = n === 3 ? [32, 52, 72] : [40, 66];
    xs.forEach((x, i) => { if (lampish || mode === 'default') k.lamp(x, 30, 0.8, 4); else resistor(x, 30, false);
      const top = mode === 'full' || mode === 'sum' ? lab[i] : mode === 'plain' ? 'R' + '₁₂₃'[i] : '';
      if (top) text(top, x, 21, C.soft, 2.9);
      const v = mode === 'full' ? fmt(pd[i]) + ' V' : mode === 'split' ? g(pd[i]) + ' V' : mode === 'default' ? '3 V' : mode === 'plain' ? 'V' + '₁₂₃'[i] : '';
      if (v) text(v, x, mode === 'default' ? 22 : 40, C.green, 3.2); });
    k.meter(50, 74, 'A', mode === 'full' ? amps(I) : mode === 'default' ? '0.2 A' : mode === 'plain' ? 'I' : null, C.blue);
    if (mode === 'full') text('R = ' + R.slice(0, n).map((r) => g(r >= 1000 ? r / 1000 : r)).join(' + ') + ' = ' + ohms(R.slice(0, n).reduce((a, b) => a + b, 0)) + ';  I = ' + g(V) + ' ÷ ' + fmt(R.slice(0, n).reduce((a, b) => a + b, 0)) + ' = ' + amps(I), 50, 92, C.ink, 2.9);
    else if (mode === 'sum') text('in series the resistances add: R = ' + R.slice(0, n).map((r) => g(r >= 1000 ? r / 1000 : r)).join(' + ') + ' = ' + ohms(R.slice(0, n).reduce((a, b) => a + b, 0)), 50, 92, C.ink, 3);
    else if (mode === 'split') text('one path, the same current; ' + pd.map(g).join(' V + ') + ' V = ' + g(V) + ' V', 50, 92, C.ink, 3);
    else if (mode === 'plain') text('one path: the same current everywhere; V = V₁ + V₂', 50, 92, C.ink, 3);
    else text('one path: the same current everywhere; the 6 V is shared', 50, 92, C.ink, 3);
  });

  // a parallel circuit: the sentence's branches, each with the full voltage; branch currents add at the junction
  def('parallel', /^(?!.*(capacit|\bcars?\b)).*(in parallel|parallel circuit|branch(es)?|junction|currents? (add|split)|splits? (up )?at)/, (t, s) => {
    const R = parts(s, /in parallel/), Vs = supply(s), Iv = I_(s);
    let mode = 'default', I = [], It = null;
    if (R.length >= 2 && Vs) { I = R.slice(0, 2).map((r) => Vs / r); It = I[0] + I[1]; mode = Iv.length && !Iv.some((x) => I.some((y) => near(x, y)) || near(x, It)) ? 'plain' : 'full'; }
    else if (Iv.length >= 3 && near(Iv[0], Iv[1] + Iv[2], 0.03)) { mode = 'amps'; It = Iv[0]; I = [Iv[1], Iv[2]]; }
    else if (digits(s)) mode = 'plain';
    wire([[14, 20], [86, 20], [86, 74], [14, 74], [14, 20]]); wire([[30, 20], [30, 74]]); wire([[50, 20], [50, 74]]);
    flow([[86, 74], [14, 74], [14, 20], [30, 20], [30, 74], [86, 74]], t, 6, C.yellow, 10);
    flow([[14, 20], [50, 20], [50, 74]], t, 4, C.yellow, 10); flow([[14, 20], [86, 20], [86, 74]], t, 4, C.yellow, 10);
    rect(10, 42, 8, 12, '#0b0b0d'); k.cell(14, 48, 10);
    const lampish = !/resist|ω|ohm/.test(s);
    [50, 86].forEach((x, i) => { if (lampish) k.lamp(x, 48, 0.85, 4); else resistor(x, 48, true); if (mode === 'full') text(ohms(R[i], g), x + 4, 58, C.soft, 2.8, 'left'); });
    const lab = mode === 'full' ? [amps(It), amps(I[0]), amps(I[1])] : mode === 'amps' ? [amps(It, g), amps(I[0], g), amps(I[1], g)] : mode === 'plain' ? ['I', 'I₁', 'I₂'] : ['2 A', '1 A', '1 A'];
    text(lab[0], 22, 16, C.blue, 3.2); text(lab[1], 54, 36, C.blue, 3, 'left'); text(lab[2], 90, 36, C.blue, 3, 'left');
    if (mode === 'full') { text(g(Vs) + ' V', 8, 48, C.ink, 3, 'right'); text('each branch has ' + g(Vs) + ' V: ' + amps(I[0]) + ' + ' + amps(I[1]) + ' = ' + amps(It), 50, 86, C.ink, 3); text('total R = ' + g(Vs) + ' V ÷ ' + amps(It) + ' = ' + ohms(Vs / It), 50, 93, C.soft, 3); }
    else if (mode === 'amps') { text('current in = current out: ' + lab[0] + ' = ' + lab[1] + ' + ' + lab[2], 50, 88, C.ink, 3); text('no charge is lost at a junction', 50, 94, C.soft, 3); }
    else { text(mode === 'plain' ? 'I = I₁ + I₂ at the junction' : 'the current splits at a junction and joins again', 50, 88, C.ink, 3); text('each branch gets the full voltage', 50, 94, C.soft, 3); }
  });

  // an I–V graph of the component the sentence names, through its own readings (R = V ÷ I at each point);
  // R against temperature or light for a thermistor or LDR, and R against length for a wire
  def('ohm', /^(?!.*(cables?|power lines?|transmi|thermal|\bslab\b)).*(ohm.s law|\bohmic|non-ohmic|i.v (graph|characteristic)|v ?= ?ir|v ?= ?i ?r|v equals i ?r|r ?= ?v ?\/ ?i|r equals v over i|resistance (is|=|of)|resistors?|\bohms?\b|filament lamp|thermistor|\bldrs?\b|light.dependent|\bdiodes?\b)/, (t, s) => {
    const kind = /filament|lamp/.test(s) ? 'lamp' : /diode|\bled\b/.test(s) ? 'diode' : /thermistor|ntc/.test(s) ? (/i.v|curve|current rises|graph/.test(s) ? 'thermiv' : 'therm') : /ldr|light.dependent/.test(s) ? 'ldr' : /length/.test(s) && /resistance/.test(s) ? 'length' : 'ohm';
    const x0 = 14, y0 = 74, gw = 72, gh = 58;
    if (kind === 'therm' || kind === 'ldr') {
      k.graph(x0, y0, gw, gh, (x) => 0.08 + 0.9 * Math.exp(-3 * x), ph(t, 0.2, 2.6), C.orange, kind === 'therm' ? 'temperature' : 'light', 'resistance');
      text(kind === 'therm' ? 'thermistor: hotter, less resistance' : 'LDR: brighter, less resistance', 50, 90, C.ink, 3.2); return;
    }
    if (kind === 'length') {
      const pts = []; let m; const re = new RegExp(NUM + ' ?(m|cm) length[^.]*?' + NUM + ' ?(?:' + OHM + ')', 'g');
      while ((m = re.exec(s))) { const L = pf(m[1]) * (m[2] === 'cm' ? 0.01 : 1), r = pf(m[3]); if (!pts.some((p) => near(p[0], L, 1e-6))) pts.push([L, r]); }
      const ok = pts.length && pts.every((p) => near(p[1] / p[0], pts[0][1] / pts[0][0], 0.05));
      arrow(x0, y0, x0 + gw + 3, y0, C.soft, 0.4, 1.6); arrow(x0, y0, x0, y0 - gh - 3, C.soft, 0.4, 1.6); text('length', x0 + gw, y0 + 4, C.soft, 3, 'right'); text('resistance', x0 + 1, y0 - gh - 4, C.soft, 3, 'left');
      const Lm = ok ? Math.max(...pts.map((p) => p[0])) * 1.2 : 1, Rm = ok ? Math.max(...pts.map((p) => p[1])) * 1.2 : 1, q = ph(t, 0.2, 2);
      line(x0, y0, x0 + gw * q, y0 - gh * q * (ok ? (Lm * pts[0][1] / pts[0][0]) / Rm : 0.85), C.orange, 0.9);
      if (ok) pts.forEach(([L, r], i) => alpha(ph(t, 1 + i * 0.5, 1.5 + i * 0.5), () => { const px = x0 + L / Lm * gw, py = y0 - r / Rm * gh; circ(px, py, 1.2, C.yellow); text((L < 1 ? g(L * 100) + ' cm' : g(L) + ' m') + ': ' + ohms(r, g), px + 2, py - 3, C.ink, 2.9, 'left'); }));
      text('double the length, double the resistance', 50, 90, C.ink, 3.2); return;
    }
    // the sentence's own (V, I) readings
    const Vv = V_(s), Iv = I_(s), Rs = R_(s); let pts = [];
    if (Vv.length && Iv.length) pts = Vv.length === Iv.length ? Vv.map((v, i) => [v, Iv[i]]) : [[Vv[0], Iv[0]]];
    pts = pts.filter((p) => p[0] > 0 && p[1] > 0);
    if (pts.length && Rs.length && !pts.every((p) => Rs.some((r) => near(r, p[0] / p[1])))) pts = [];
    const q = ph(t, 0.2, 2.6);
    if (pts.length) {
      arrow(x0, y0, x0 + gw + 3, y0, C.soft, 0.4, 1.6); arrow(x0, y0, x0, y0 - gh - 3, C.soft, 0.4, 1.6); text('V', x0 + gw + 2, y0 + 4, C.soft, 3); text('I', x0 + 3, y0 - gh - 3, C.soft, 3);
      const srt = pts.slice().sort((a, b) => a[0] - b[0]), Vm = srt[srt.length - 1][0] * 1.25, Im = Math.max(...pts.map((p) => p[1])) * 1.25;
      const X = (v) => x0 + v / Vm * gw, Y = (i) => y0 - i / Im * gh;
      path((g) => { g.moveTo(X(0), Y(0));
        if (kind === 'ohm' || kind === 'thermiv' && srt.length === 1) { const sl = srt[0][1] / srt[0][0]; g.lineTo(X(Vm * q), Y(Vm * q * sl)); }
        else if (kind === 'diode' && srt.length === 1) { const [v, i] = srt[0]; g.lineTo(X(v * 0.75 * Math.min(1, q * 2)), Y(0)); if (q > 0.5) g.quadraticCurveTo(X(v * 0.95), Y(i * 0.15), X(v + (v * 0.06) * (q - 0.5) * 2), Y(i * (1 + 0.2 * (q - 0.5) * 2))); }
        else { let px = 0, py = 0; srt.forEach(([v, i], j) => { if (j / srt.length > q) return; const cx = (px + v) / 2, cy = kind === 'lamp' ? (py + i) / 2 + (i - py) * 0.25 : (py + i) / 2 - (i - py) * 0.25; g.quadraticCurveTo(X(cx), Y(cy), X(v), Y(i)); px = v; py = i; }); }
      }, C.orange, 0.9);
      srt.forEach(([v, i], j) => alpha(ph(t, 1.6 + j * 0.6, 2.2 + j * 0.6), () => { circ(X(v), Y(i), 1.3, C.yellow); line(X(v), Y(i), X(v), y0, C.faint, 0.3, [1, 1]); line(X(v), Y(i), x0, Y(i), C.faint, 0.3, [1, 1]); text(g(v) + ' V, ' + amps(i, g), X(v) + (X(v) > 70 ? -2 : 2), Y(i) - 3.5, C.ink, 2.9, X(v) > 70 ? 'right' : 'left'); }));
      pts.slice(0, 2).forEach(([v, i], j) => text('R = ' + g(v) + ' ÷ ' + g(i) + ' = ' + ohms(v / i), 50, 85 + j * 6.5, C.green, 3.2));
      return;
    }
    const f = kind === 'lamp' ? (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.55) * 0.9 : kind === 'diode' ? (x) => (x > 0.35 ? (x - 0.35) * 2.2 : 0) : kind === 'thermiv' ? (x) => Math.sign(x) * Math.pow(Math.abs(x), 1.8) * 0.9 : (x) => x * 0.8;
    const cx = 50, cy = 50; // the full-range graph through the origin
    arrow(8, cy, 92, cy, C.soft, 0.4, 1.6); arrow(cx, 92, cx, 8, C.soft, 0.4, 1.6); text('V', 92, cy + 4, C.soft, 3); text('I', cx + 3, 9, C.soft, 3);
    path((g) => { for (let i = 0; i <= 80 * q; i++) { const x = -1 + i / 40, y = cl(f(x), -1, 1); i ? g.lineTo(cx + x * 40, cy - y * 40) : g.moveTo(cx + x * 40, cy - y * 40); } }, C.orange, 0.9);
    text(kind === 'lamp' ? 'filament lamp: hotter, more resistance, it curves' : kind === 'diode' ? 'diode: current one way only' : kind === 'thermiv' ? 'thermistor: warmer, less resistance, it curves up' : 'resistor: straight line, V = I R', 50, 96, C.ink, 3.2);
  });

  // a voltmeter across a part, reading the sentence's own voltage
  def('voltmeter', /^(?!.*(induc|\bcoils?\b|flux|back.?e|motor|\brod\b|generator|transformer|magnet|kilovolts|millivolts|volts \d|accelerated|tesla|kg m)).*(voltmeter|potential difference|\bp\.?d\.?s?\b|\bvolts?\b|\bemfs?\b|e\.m\.f|electromotive|energy per (unit )?charge|joules per coulomb|cells? and batter)/, (t, s) => {
    const pts = [[16, 34], [84, 34], [84, 70], [16, 70], [16, 34]]; wire(pts); flow(pts, t, 12);
    rect(12, 46, 8, 12, '#0b0b0d'); k.cell(16, 52, 10); resistor(50, 34, false);
    const vv = V_(s), rd = vv.length ? g(vv[0]) + ' V' : digits(s) ? '' : '6 V';
    wire([[42, 34], [42, 16], [46, 16]]); wire([[54, 16], [58, 16], [58, 34]]); k.meter(50, 16, 'V', null, C.green); if (rd) text(rd, 64, 14, C.green, 3.4, 'left');
    if (/e\.?m\.?f|emf|electromotive/.test(s) && !/voltmeter/.test(s)) { text('e.m.f.: the energy the source gives each coulomb', 50, 84, C.ink, 3); text('p.d.: the energy each coulomb hands to a part', 50, 90, C.soft, 2.9); }
    else { text('a voltmeter goes across (in parallel with) the part', 50, 84, C.ink, 3); text('it measures the energy each coulomb gives up', 50, 90, C.soft, 2.9); }
  });

  // current round a loop, the ammeter reading the sentence's own current
  def('current', /^(?!.*(coulomb (force|term|repulsion)|coulomb.s law|newtons per coulomb|\d coulombs has|squared over \d coulombs)).*(electric current|ammeter|\bamperes?\b|\bamps?\b|flow of charge|coulombs?\b|q ?= ?it|electrons? (flow|move|drift)|conventional current)/, (t, s) => {
    const pts = [[16, 30], [84, 30], [84, 72], [16, 72], [16, 30]]; wire(pts); flow(pts, -t, 18, C.blue, 9);
    const iv = I_(s), rd = iv.length ? amps(iv[0], g) : digits(s) ? null : '0.5 A';
    rect(12, 44, 8, 12, '#0b0b0d'); k.cell(16, 50, 10); k.lamp(84, 51, 0.9, 4.4); k.meter(50, 30, 'A', rd, C.blue);
    arrow(36, 24, 46, 24, C.orange, 0.6, 1.8); text('conventional current: + to −', 30, 18, C.orange, 2.8);
    arrow(60, 78, 50, 78, C.blue, 0.6, 1.8); text('electrons flow the other way', 66, 84, C.blue, 2.8);
    text('an ammeter goes in the loop (in series)', 50, 94, C.ink, 3);
  });

  // energy = power × time, for the sentence's own appliance (in kWh when it talks of kWh, else in joules)
  def('kwh', /kilowatt.?hours?|kwh|electricity bill|cost of (using|running)|units? of electricity|e ?= ?pt|power (rating|of the)|^(?!.*(water|\bkg\b)).*\d ?k?w\b[^.]{0,40}\b(for|running for) \d/, (t, s) => {
    const W = vals(s, 'w|watts?', { k: 1e3, m: 1e6 })[0], hr = vals(s, 'h|hours?')[0], mn = vals(s, 'min|minutes?')[0], sec = vals(s, 's|seconds?')[0];
    const tsec = hr != null ? hr * 3600 : mn != null ? mn * 60 : sec, inK = hr != null || (/kwh|kilowatt/.test(s) && sec == null);
    const name = (s.match(/(kettle|heater|microwave|led bulb|bulb|lamp|television|tv|fridge|oven|hair ?dryer|charger|toaster|iron)/) || [])[1];
    const price = first(s, /(\d+(?:\.\d+)?) ?p (?:per|a|for each) (?:kwh|unit|kilowatt)/);
    const own = W != null && tsec != null, plain = !own && digits(s);
    rect(14, 38, 26, 34, 'rgba(255,255,255,.08)', C.ink, 0.6, 3); rect(18, 30, 18, 8, '#333', C.soft, 0.4, 2); line(40, 46, 48, 42, C.ink, 0.8);
    for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.4, 1.6); circ(24 + i * 3, 30 - q * 14, 1 + q * 2, `rgba(255,255,255,${0.4 * (1 - q)})`); }
    rect(54, 30, 40, 16, '#0d0d0f', C.ink, 0.5, 2);
    if (own) {
      const kW = W / 1000, h = tsec / 3600, f = cl(t / 6), E = inK ? kW * h : W * tsec;
      text((W >= 1000 ? g(kW) + ' kW ' : g(W) + ' W ') + (name || 'appliance'), 27, 80, C.ink, 3.2);
      text(inK ? (kW * h * f).toFixed(2) + ' kWh' : Math.round(W * tsec * f) + ' J', 74, 38, C.yellow, 4.2, 'center', 600);
      alpha(ph(t, 6, 7), () => { rect(50, 60, 48, 20, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
        text(inK ? g(kW) + ' kW × ' + g(h) + ' h = ' + fmt(E) + ' kWh' : g(W) + ' W × ' + g(tsec) + ' s = ' + g(E) + ' J', 74, 66, C.green, 3.1);
        if (price != null && inK) text('× ' + g(price) + 'p = ' + fmt(E * price) + 'p', 74, 73, C.green, 3.1); });
      return;
    }
    if (plain) { text(name || 'appliance', 27, 80, C.ink, 3.2); text('kWh', 74, 38, C.yellow, 4.2, 'center', 600); text('energy (kWh) = power (kW) × time (h)', 50, 90, C.ink, 3.1); return; }
    text('2 kW kettle', 27, 80, C.ink, 3.2);
    const h = cl(t / 6) * 0.5; text((2 * h).toFixed(2) + ' kWh', 74, 38, C.yellow, 4.2, 'center', 600);
    text('on for ' + Math.round(h * 60) + ' min', 74, 54, C.soft, 3);
    alpha(ph(t, 6, 7), () => { rect(52, 62, 44, 18, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('2 kW × 0.5 h = 1 kWh', 74, 68, C.green, 3.2); text('× 30p = 30p', 74, 75, C.green, 3.2); });
  });

  def('plug', /^(?!.*(hydrogen|helium|nuclei|deuterium|bohr|electromagnet|\batom|tanker|aircraft|\bfuel\b)).*(\bplugs?\b|\bfuses?\b|earth wire|live wire|live and neutral|neutral (wire|and|\()|circuit breaker|double insulat|mains (electricity|supply)|electric shock|\bearthed\b|\brcd\b)/, (t, s) => {
    const rating = first(s, /(\d+(?:\.\d+)?) ?a fuse/);
    rect(20, 20, 60, 62, 'rgba(255,255,255,.04)', C.ink, 0.6, 6);
    path((g) => { g.moveTo(50, 82); g.lineTo(50, 66); g.quadraticCurveTo(50, 40, 50, 30); }, '#86e3b6', 1.4); path((g) => { g.moveTo(50, 30); g.lineTo(50, 22); }, '#ffd36b', 1.4); text('earth (green/yellow)', 52, 26, C.green, 2.8, 'left');
    path((g) => { g.moveTo(44, 82); g.lineTo(44, 70); g.quadraticCurveTo(30, 60, 30, 52); }, '#3b7bff', 1.4); text('neutral (blue)', 24, 50, C.blue, 2.8, 'right');
    path((g) => { g.moveTo(56, 82); g.lineTo(56, 70); g.quadraticCurveTo(68, 62, 68, 56); }, '#a0602a', 1.4); text('live (brown)', 76, 66, C.wood, 2.8, 'left');
    const blow = cyc(t, 6) > 0.6; rect(64, 40, 8, 16, blow ? 'rgba(255,143,138,.3)' : 'rgba(255,255,255,.1)', C.ink, 0.5, 2); text(rating != null ? g(rating) + ' A fuse' : 'fuse', 80, 46, C.ink, 2.8, 'left');
    if (blow) { line(66, 47, 70, 49, C.red, 0.6); text('too much current: the fuse melts and cuts the live wire', 50, 94, C.red, 2.8); } else text('the fuse sits in the live wire', 50, 94, C.ink, 3);
  });

  def('acdc', /^(?!.*(r\.?m\.?s|root.mean|peaks? (at|value))).*(alternating|direct current|\ba\.?c\.?\b|\bd\.?c\.?\b|50 hz|changes direction|mains .{0,30}\bhz\b|50 cycles)/, (t) => {
    text('direct current', 26, 14, C.ink, 3.4, 'center', 600); text('alternating current', 74, 14, C.ink, 3.4, 'center', 600);
    line(6, 50, 46, 50, C.faint, 0.4); line(54, 50, 94, 50, C.faint, 0.4);
    path((g) => { g.moveTo(6, 34); g.lineTo(46, 34); }, C.blue, 0.8); wave(54, 94, 50, 16, 20, t * 4, C.orange, 0.8);
    text('one way, steady', 26, 70, C.soft, 3); text('back and forth, 50 cycles a second', 74, 70, C.soft, 3);
  });

  /* ================= magnetism and electromagnetism ================= */
  // transformer: turns and voltages from the sentence (Vs = Vp × Ns ÷ Np), or the grid
  def('transformer', /transformers?|step.up|step.down|national grid|turns ratio|vp ?\/ ?vs|high voltage(s)? (for|to reduce)|transmission|primary (coil|and)|secondary coil|raising the voltage|power lines?|cables?\b.{0,60}\b(heat|wastes?|loss)/, (t, s) => {
    if (/grid|transmission|pylon|cables?|power lines?|raising the voltage/.test(s) && !/turns/.test(s)) {
      const plain = digits(s);
      rect(4, 50, 14, 20, 'rgba(255,255,255,.06)', C.ink, 0.5); text('power station', 11, 76, C.soft, 2.6);
      [[24, 'step up'], [72, 'step down']].forEach(([x, n]) => { rect(x - 4, 52, 8, 14, 'rgba(127,180,255,.2)', C.blue, 0.5); text(n, x, 72, C.blue, 2.6); });
      [38, 56].forEach((x) => { line(x, 70, x - 4, 40, C.soft, 0.5); line(x, 70, x + 4, 40, C.soft, 0.5); line(x - 6, 44, x + 6, 44, C.soft, 0.5); });
      line(28, 56, 76, 56, C.faint, 0.4); path((g) => { g.moveTo(28, 50); g.quadraticCurveTo(47, 56, 68, 50); }, C.ink, 0.4);
      for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.25, 1); circ(lerp(28, 68, q), 50 + Math.sin(q * Math.PI) * 3, 0.8, C.yellow); }
      text(plain ? 'very high voltage: small current, so little I²R heating' : '400 000 V: small current, little heat lost', 48, 30, C.ink, 3); rect(86, 54, 10, 12, 'rgba(255,255,255,.06)', C.ink, 0.5); text(plain ? 'homes' : 'homes 230 V', 91, 72, C.soft, 2.6); return;
    }
    const N = vals(s, 'turns?'), V = V_(s), I = I_(s), num = digits(s);
    let np = 100, ns = 200, vp = '230 V', vs = '460 V', ip = null, is = null, mode = num ? 'plain' : 'default';
    if (N.length >= 2 && V.length) { const v2 = V[0] * N[1] / N[0]; if (V.length < 2 || near(V[1], v2, 0.04)) { np = N[0]; ns = N[1]; vp = g(V[0]) + ' V'; vs = (V.length > 1 ? g(V[1]) : fmt(v2)) + ' V'; mode = 'own'; } }
    else if (V.length >= 2 && !N.length) { vp = g(V[0]) + ' V'; vs = g(V[1]) + ' V'; mode = 'volts'; }
    const sec = s.match(new RegExp(NUM + ' ?(m ?)?a from the secondary')), pri = s.match(new RegExp(NUM + ' ?(m ?)?a from the (mains|primary)'));
    if (sec) is = pf(sec[1]) * (sec[2] ? 1e-3 : 1); if (pri) ip = pf(pri[1]) * (pri[2] ? 1e-3 : 1); if (is != null || ip != null) mode = mode === 'plain' ? 'amps' : mode;
    rect(30, 26, 40, 48, null, C.metal, 4);
    for (let i = 0; i < 5; i++) line(24, 34 + i * 8, 36, 36 + i * 8, C.orange, 1);
    for (let i = 0; i < 10; i++) line(64, 30 + i * 4, 76, 32 + i * 4, C.green, 0.8);
    wave(4, 22, 50, 6, 18, t * 4, C.orange, 0.6); wave(78, 96, 50, 12, 18, t * 4, C.green, 0.6);
    const own = mode === 'own' || mode === 'default';
    text(own ? g(np) + ' turns' : 'primary', 30, 20, C.orange, 3); text(own ? g(ns) + ' turns' : 'secondary', 70, 20, C.green, 3);
    if (own || mode === 'volts') { text(vp, 12, 64, C.orange, 3); text(vs, 88, 70, C.green, 3); }
    else if (mode === 'amps') { if (ip != null) text(amps(ip, g), 12, 64, C.orange, 3); if (is != null) text(amps(is, g), 88, 70, C.green, 3); }
    else { text('Vp', 12, 64, C.orange, 3); text('Vs', 88, 70, C.green, 3); }
    text(mode === 'amps' ? 'Vp × Ip = Vs × Is (no power lost)' : 'Vp / Vs = Np / Ns', 50, 88, C.ink, 4, 'center', 600); text('it works only with a.c.', 50, 95, C.soft, 3);
  });

  def('motor', /motor effect|electric motor|\bmotors?\b.{0,30}(spin|turn|coil|back.?e|start)|commutator|split.ring|fleming(?!.s right)|left.hand rule|force on a (current|wire)|\bbil\b|f ?= ?bil|f equals bil|catapult field|coil (turns|rotates|spins)|coil between the poles|wire (jumps|kicks)|back.?e\.?m\.?f|stalled motor/, (t, s) => {
    if (/coil|motor|commutator|split/.test(s)) {
      rect(6, 30, 14, 40, 'rgba(255,143,138,.8)'); rect(80, 30, 14, 40, 'rgba(127,180,255,.8)'); text('N', 13, 50, '#000', 5, 'center', 700); text('S', 87, 50, '#000', 5, 'center', 700);
      const a = t * 2.4, w = 26 * Math.cos(a); poly([[50 - w, 34], [50 + w, 34], [50 + w, 66], [50 - w, 66]], null, C.orange, 1);
      arrow(50 - w, 40, 50 - w, 40 + (Math.cos(a) > 0 ? -1 : 1) * 10, C.green, 0.7, 1.8); arrow(50 + w, 60, 50 + w, 60 + (Math.cos(a) > 0 ? 1 : -1) * 10, C.green, 0.7, 1.8);
      if (/back.?e/.test(s)) { text('the spinning coil also makes a back e.m.f.', 50, 84, C.ink, 3); text('which holds the current down once it is up to speed', 50, 91, C.soft, 2.8); return; }
      text('forces on the two sides turn the coil', 50, 84, C.ink, 3); text('the commutator flips the current every half turn', 50, 91, C.soft, 2.8); return;
    }
    rect(10, 26, 26, 48, 'rgba(255,143,138,.8)'); rect(64, 26, 26, 48, 'rgba(127,180,255,.8)'); text('N', 23, 50, '#000', 5, 'center', 700); text('S', 77, 50, '#000', 5, 'center', 700);
    for (let y = 32; y <= 68; y += 9) arrow(36, y, 64, y, 'rgba(255,255,255,.3)', 0.4, 1.4);
    const jump = Math.max(0, Math.sin(t * 2)) * 10; circ(50, 50 - jump, 3, '#0d0d0f', C.orange, 0.8); circ(50, 50 - jump, 0.8, C.orange);
    arrow(56, 50 - jump, 56, 36 - jump, C.green, 0.9, 2); text('force', 60, 34 - jump, C.green, 3, 'left');
    text('current out of the page, field N → S: the wire is pushed up', 50, 88, C.ink, 2.8); text('F = B I L', 50, 95, C.soft, 3.2);
  });

  def('induction', /^(?!.*(nail|magnetism\b(?! is))).*(induc(ed|tion|es)|generator|dynamo|magnet (is )?(moved|pushed) into|magnet .{0,30}(into|through|out of|inside|resting inside) (a |the )?coil|(push|pull|drop)\w* (a |the )?(bar |strong )?(magnet|north pole|magnet.s north pole)|(needle|meter) flicks|moving the (magnet|coil)|cuts? (through )?(the )?field lines|faraday|lenz|fleming.s right|right-hand rule: if a wire|e\.?m\.?f\.?.{0,60}\b(coil|flux|rod|wire)|\b(coil|flux|rod)\b.{0,60}e\.?m\.?f)/, (t, s) => {
    if (/rotat|spinning|spins|turning|sine|alternator|coil.s plane|edge-on|plane is parallel|alternating e\.?m\.?f/.test(s) && !/magnet .{0,20}into/.test(s)) {
      rect(4, 30, 12, 40, 'rgba(255,143,138,.8)'); rect(84, 30, 12, 40, 'rgba(127,180,255,.8)'); text('N', 10, 50, '#000', 4.4, 'center', 700); text('S', 90, 50, '#000', 4.4, 'center', 700);
      const a = t * 1.6, w = 22 * Math.cos(a); poly([[50 - w, 36], [50 + w, 36], [50 + w, 64], [50 - w, 64]], null, C.orange, 1);
      k.graph(20, 92, 60, 14, (x) => 0.5 + 0.5 * Math.sin(x * Math.PI * 4), 1, 'rgba(134,227,182,.25)');
      const xn = (a / (Math.PI * 4)) % 1; circ(20 + xn * 60, 92 - (0.5 + 0.5 * Math.sin(a)) * 14, 1.2, C.green);
      text(Math.abs(Math.sin(a)) > 0.8 ? 'coil parallel to the field: biggest e.m.f.' : Math.abs(Math.sin(a)) < 0.25 ? 'coil facing the field: no e.m.f.' : 'a spinning coil makes an alternating e.m.f.', 50, 16, C.ink, 3.2); return;
    }
    if (/\brod\b|wire moves|straight wire|right-hand rule/.test(s)) {
      for (let x = 14; x <= 86; x += 9) for (let y = 22; y <= 70; y += 8) { line(x - 1, y - 1, x + 1, y + 1, C.faint, 0.4); line(x - 1, y + 1, x + 1, y - 1, C.faint, 0.4); }
      const y = 64 - cyc(t, 3) * 36; line(20, y, 80, y, C.metal, 1.6); arrow(50, y, 50, y - 10, C.orange, 0.7, 2); text('motion', 53, y - 8, C.orange, 3, 'left');
      arrow(70, y + 3, 30, y + 3, C.green, 0.6, 1.8); text('induced current', 28, y + 7, C.green, 3, 'left');
      text('field into the page (×)', 50, 12, C.soft, 3); text('a wire cutting field lines has an e.m.f.; joined up, a current flows', 50, 90, C.ink, 2.8); return;
    }
    for (let i = 0; i < 7; i++) path((g) => { g.ellipse(48 + i * 4, 50, 2.4, 10, 0, 0, Math.PI * 2); }, C.orange, 0.9);
    const drop = /drop/.test(s), x = drop ? lerp(10, 92, cyc(t, 3)) : 26 + Math.sin(t * 1.6) * 16, v = drop ? Math.sin(cyc(t, 3) * Math.PI * 2) : Math.cos(t * 1.6);
    magnet(x - 4, 50, 22, 8);
    wire([[48, 60], [48, 80], [60, 80]]); wire([[72, 60], [72, 80], [62, 80]]);
    at(60, 80, 0, () => { circ(0, 0, 7, '#0d0d0f', C.ink, 0.6); line(0, 3, v * 5, -4, C.green, 0.6); });
    if (/oppos|lenz|repel|push(es)? back/.test(s) && !drop && v > 0.2) { text('N', 45, 40, C.red, 3.6, 'center', 700); text('the near end becomes N: it pushes back', 50, 94, C.soft, 3); }
    else text(drop ? 'falling through: two flicks, the second one bigger' : 'faster: bigger; the other way: reversed', 50, 94, C.soft, 3);
    text(Math.abs(v) < 0.2 ? 'magnet still: no current' : 'moving magnet: a current is induced', 50, 14, C.ink, 3.2);
  });

  def('solenoid', /^(?!.*(transformer|secondary|primary|\bjar\b|pumped)).*(solenoid|electromagnets?|coil of wire|iron core|\brelays?\b|electric bell|magnetic field (around|of) a (long )?(straight )?(current.carrying )?(wire|current)|right.hand grip|concentric circles)/, (t, s) => {
    if (/straight|grip|concentric|circles round/.test(s) && !/solenoid|coil of wire|iron core/.test(s)) {
      circ(50, 50, 3, '#0d0d0f', C.orange, 0.8); circ(50, 50, 0.9, C.orange); text('current out of the page', 50, 92, C.orange, 3);
      for (let r = 10; r <= 34; r += 8) { arc(50, 50, r, 0, Math.PI * 2, C.faint, 0.5); const a = -t * 0.8 + r; arrow(50 + Math.cos(a) * r, 50 + Math.sin(a) * r, 50 + Math.cos(a - 0.2) * r, 50 + Math.sin(a - 0.2) * r, C.blue, 0.6, 1.8); }
      text('circles round the wire', 50, 8, C.blue, 3.2); return;
    }
    rect(28, 42, 44, 16, 'rgba(185,194,207,.3)', C.metal, 0.4, 1); text('iron core', 50, 50, C.soft, 2.6);
    for (let i = 0; i < 10; i++) path((g) => g.ellipse(30 + i * 4.4, 50, 2, 11, 0, 0, Math.PI * 2), C.orange, 0.8);
    const on = cyc(t, 6) < 0.6;
    if (on) { for (let r = 1; r <= 3; r++) path((g) => g.ellipse(50, 50, 24 + r * 6, 8 + r * 7, 0, 0, Math.PI * 2), 'rgba(127,180,255,.4)', 0.5); text('N', 78, 50, C.red, 4, 'center', 700); text('S', 22, 50, C.blue, 4, 'center', 700); }
    const clipY = on ? 64 : 84; rect(46, clipY, 8, 3, C.metal); text(on ? 'switch on: it picks up the clip' : 'switch off: it drops it', 50, 94, on ? C.green : C.soft, 3.2);
  });

  // two magnets pushing apart or pulling together, or a magnet attracting an unmagnetised nail
  def('poles', /(like|unlike|north|south|two|same|opposite) poles? (repel|attract)|poles? (repel|attract)|north pole attracts|repulsion is the only|only (a )?(push away|repulsion) proves|attracted by (a|either|the) (magnet|pole)|(is|are|gets?) (also )?attracted.{0,30}(magnet|pole)|pulled towards either end|magnetic materials? (are|is) attracted|induced magnetism|attracts an unmagnetised|end of the nail|nail (nearest|is attracted)/, (t, s) => {
    if (/nail|unmagnetised|induced|paper clip|either (end|pole)|magnetic material|iron/.test(s) && !/like poles|two (north|south)/.test(s)) {
      const p = ph(t, 0.3, 1.6); magnet(28, 50, 30, 10);
      const nx = lerp(80, 56, p); rect(nx - 9, 48, 18, 4, C.metal); poly([[nx + 9, 48], [nx + 13, 50], [nx + 9, 52]], C.metal);
      alpha(ph(t, 1.6, 2.4), () => { text('S', nx - 6, 44, C.blue, 3.4, 'center', 700); text('N', nx + 7, 44, C.red, 3.4, 'center', 700); });
      text('the near end of the nail becomes the opposite pole', 50, 80, C.ink, 3); text('so either pole attracts it: only repulsion proves a magnet', 50, 87, C.soft, 2.9); return;
    }
    const p = 0.5 - 0.5 * Math.cos(t * 1.2);
    [[28, 'like poles repel', 1], [64, 'unlike poles attract', -1]].forEach(([y, lbl, sgn]) => { const gap = sgn > 0 ? 3 + p * 8 : 9 - p * 6;
      magnet(50 - gap - 12, y, 24, 8); magnet(50 + gap + 12, y, 24, 8, sgn > 0 ? Math.PI : 0); text(lbl, 50, y + 11, C.ink, 3.2); });
  });

  def('magnet', /^(?!.*(electric|charged?\b|charges|plates|gravit|on a mass|resonan|positive|negative)).*(magnets?\b|magnetic (field|poles?|materials?|lines)|(?<!at the )north pole|south pole|compass(es)?|field lines|soft iron|iron filings)/, (t) => {
    magnet(50, 50, 30, 10);
    for (let i = 1; i <= 3; i++) { const h = 8 + i * 9; path((g) => { g.moveTo(36, 48); g.bezierCurveTo(30, 48 - h * 1.6, 70, 48 - h * 1.6, 64, 48); }, 'rgba(255,255,255,.28)', 0.5); path((g) => { g.moveTo(36, 52); g.bezierCurveTo(30, 52 + h * 1.6, 70, 52 + h * 1.6, 64, 52); }, 'rgba(255,255,255,.28)', 0.5); }
    const field = (x, y) => { let bx = 0, by = 0; [[38, 1], [62, -1]].forEach(([px, q]) => { const dx = x - px, dy = y - 50, r3 = Math.pow(dx * dx + dy * dy, 1.5); bx += q * dx / r3; by += q * dy / r3; }); return Math.atan2(by, bx); };
    [[20, 30], [50, 22], [80, 30], [20, 70], [50, 78], [80, 70], [12, 50], [88, 50]].forEach(([x, y], i) => {
      const a = field(x, y) + 1.2 * Math.exp(-t * 1.2) * Math.sin(t * 5 + i * 1.7);
      at(x, y, a, () => { circ(0, 0, 4, '#0d0d0f', C.soft, 0.4); poly([[3.2, 0], [0, -0.9], [0, 0.9]], C.red); poly([[-3.2, 0], [0, -0.9], [0, 0.9]], C.blue); }); });
    text('field lines run from N to S; each compass needle lines up with them', 50, 95, C.ink, 2.8);
  });

  /* ================= the atom and radioactivity ================= */
  def('rutherford', /rutherford(?!.s first artificial)|gold foil|alpha.particle scattering|scattering experiment|plum pudding|nucleus is (tiny|small)|mostly empty space|bounce back|passes? far from (any|the) nucleus|very close to a nucleus|repel them that strongly|geiger and marsden/, (t) => {
    rect(54, 10, 3, 80, 'rgba(255,211,107,.4)'); text('gold foil', 55, 96, C.yellow, 3);
    const R = k.seeded(8);
    for (let i = 0; i < 9; i++) { const y = 14 + i * 9, q = cyc(t * 0.5 + R(), 1), x = 4 + q * 96, hit = i === 4, deflect = i === 3 || i === 5;
      if (hit) { const xb = q < 0.5 ? 4 + q * 2 * 50 : 54 - (q - 0.5) * 2 * 50; circ(xb, y, 1.2, C.red); }
      else if (deflect && x > 55) circ(x, y + (i === 3 ? -1 : 1) * (x - 55) * 0.6, 1.2, C.orange);
      else circ(x, y, 1.2, C.green); }
    circ(55.5, 50, 1, C.ink);
    text('most go straight through; a very few bounce back', 50, 4, C.ink, 3.1);
  });

  // a decay or reaction equation: the sentence's nuclide, its daughter worked out (alpha: A − 4, Z − 2; beta: Z + 1), and the sums
  def('decay', /alpha decay|beta decay|β[⁻⁺−+-]? decay|decays? by (alpha|beta|β)|(gives?|gave|giving) out an? (alpha|beta)|emits? an? (alpha|beta)|(alpha|beta)[- ]emission|by (alpha|beta) emission|neutron turns into a proton|turns into a proton|gamma (emission|ray changes)|gamma: the same|a gamma ray changes|gives this out as a gamma|decay equation|nuclear (equation|reaction)|transmutation|nucleon numbers? (on top|stays)|top numbers|bottom numbers|loses 4 from|beta to the power|too many neutrons|is hit by an alpha|n gives p/, (t, s) => {
    const q = ph(t, 0.4, 1.4), nn = nuclides(s), plain = digits(s) && !nn.length;
    const eq = (lhs, rhs, y) => { // terms: [A, Z, sym] drawn as nuclide symbols with + and →
      const all = lhs.concat([null]).concat(rhs), w = 100 / (all.length + 1); let x = w * 0.7;
      all.forEach((term, i) => { if (term === null) { arrow(x - 2, y, x + 4, y, C.soft, 0.6, 1.8); x += w; return; }
        if (i && all[i - 1] !== null) text('+', x - w / 2 + 1, y, C.soft, 3.6);
        alpha(i > lhs.length ? q : 1, () => nuclideLabel(x, y, term[0], term[1], term[2], term[3] || C.ink, 5)); x += w; });
    };
    if (/transmutation|nitrogen/.test(s) && /alpha|42he|helium/.test(s) && !/beryllium/.test(s)) {
      eq([[14, 7, 'N'], [4, 2, 'He', C.red]], [[17, 8, 'O', C.green], [1, 1, 'H']], 34);
      text('top: 14 + 4 = 17 + 1      bottom: 7 + 2 = 8 + 1', 50, 66, C.ink, 3.1); text('an alpha particle turns nitrogen into oxygen', 50, 76, C.soft, 3); return;
    }
    if (/beryllium/.test(s)) {
      const solved = /neutron|a is 1/.test(s); eq([[9, 4, 'Be'], [4, 2, 'He', C.red]], [[12, 6, 'C', C.green], solved ? [1, 0, 'n', C.blue] : ['A', 'Z', '?', C.blue]], 34);
      text('top: 9 + 4 = 12 + A, so A = 1', 50, 62, C.ink, 3.2); text('bottom: 4 + 2 = 6 + Z, so Z = 0', 50, 69, C.ink, 3.2); text(solved ? 'the missing particle is a neutron' : 'what particle has A = 1 and Z = 0?', 50, 80, C.soft, 3); return;
    }
    const ia = s.search(/alpha|α/), ib = s.search(/beta|β/);
    const kind = /gives this out as a gamma|gamma (emission|ray changes)|gamma: the same|a gamma ray changes/.test(s) ? 'g' : ia >= 0 && (ib < 0 || ia < ib) ? 'a' : ib >= 0 ? (/β⁺|β\+|beta.?plus|power \+|positron/.test(s) && !/β⁻|β−|minus/.test(s) ? 'b+' : 'b') : /neutron turns|n gives p/.test(s) ? 'b' : 'a';
    if (kind === 'b' && !nn.length && /free neutron|neutron turns into|neutron decays|n gives p/.test(s)) {
      eq([[1, 0, 'n', C.blue]], [[1, 1, 'p', C.red], [0, -1, 'e', C.blue]], 34);
      text('a neutron turns into a proton and an electron', 50, 62, C.ink, 3.2); text('the electron leaves as a beta particle', 50, 70, C.soft, 3); return;
    }
    const dflt = { a: { A: 238, Z: 92, sym: 'U' }, b: { A: 14, Z: 6, sym: 'C' }, 'b+': { A: 18, Z: 9, sym: 'F' }, g: { A: 99, Z: 43, sym: 'Tc', m: true } }[kind];
    const par = nn[0] || dflt, dA = kind === 'a' ? -4 : 0, dZ = kind === 'a' ? -2 : kind === 'b' ? 1 : kind === 'b+' ? -1 : 0;
    const dau = { A: par.A + dA, Z: par.Z + dZ }; dau.sym = SYM[dau.Z] ? SYM[dau.Z][1] : 'Y';
    const part = { a: [4, 2, 'He', C.red], b: [0, -1, 'e', C.blue], 'b+': [0, 1, 'e', C.blue], g: [0, 0, 'γ', C.green] }[kind];
    if (plain) {
      eq([['A', 'Z', 'X']], [[kind === 'a' ? 'A−4' : 'A', kind === 'a' ? 'Z−2' : kind === 'b' ? 'Z+1' : kind === 'b+' ? 'Z−1' : 'Z', kind === 'g' ? 'X' : 'Y', C.green], part[2] === 'γ' ? [' ', ' ', 'γ', C.green] : part], 34);
      text(kind === 'a' ? 'alpha: A falls by 4 and Z by 2' : kind === 'b' ? 'beta minus: A stays, Z rises by 1' : kind === 'b+' ? 'beta plus: A stays, Z falls by 1' : 'gamma: A and Z stay the same', 50, 64, C.ink, 3.3);
      text('the top numbers add up, and so do the bottom ones', 50, 72, C.soft, 3); return;
    }
    eq([[par.A, par.Z, par.sym + (par.m ? 'm' : '')]], [[dau.A, dau.Z, dau.sym, C.green], part[2] === 'γ' ? [' ', ' ', 'γ', C.green] : part], 34);
    if (kind === 'g') { text('gamma: the same nucleus, with less energy', 50, 62, C.ink, 3.3); text('A and Z do not change', 50, 70, C.soft, 3); return; }
    text('top: ' + par.A + ' = ' + dau.A + ' + ' + part[0], 50, 60, C.ink, 3.3); text('bottom: ' + par.Z + ' = ' + dau.Z + ' + ' + (part[1] < 0 ? '(' + part[1] + ')' : part[1]), 50, 67, C.ink, 3.3);
    const nm = (x) => (SYM[x.Z] ? SYM[x.Z][0] + '-' + x.A : '');
    text(nm(par) && nm(dau) ? nm(par) + ' becomes ' + nm(dau) : '', 50, 76, C.soft, 3);
  });

  // alpha, beta and gamma between charged plates (or in a magnetic field)
  def('abfield', /^(?=.*(alpha|beta|gamma|α|β|γ)).*(deflect|curves?\b|bends? (towards|the)|charged plates|goes straight on|passes straight|being uncharged|in a magnetic field, treat)/, (t, s) => {
    const mag = /magnetic/.test(s), q = lin(cyc(t, 6) * 6, 0, 3), x = 12 + q * 80;
    rect(4, 44, 8, 12, '#333', C.ink, 0.5); text('source', 8, 62, C.soft, 2.8);
    if (mag) { for (let xx = 20; xx <= 90; xx += 10) for (let y = 16; y <= 84; y += 10) { line(xx - 1, y - 1, xx + 1, y + 1, C.faint, 0.4); line(xx - 1, y + 1, xx + 1, y - 1, C.faint, 0.4); } text('magnetic field into the page', 56, 94, C.soft, 2.9); }
    else { rect(20, 14, 72, 3, 'rgba(255,143,138,.6)'); rect(20, 83, 72, 3, 'rgba(127,180,255,.6)'); text('+ plate', 80, 21, C.red, 2.8); text('− plate', 80, 79, C.blue, 2.8); }
    const tr = (k2, col, lbl, sgn) => { path((g) => { for (let xx = 12; xx <= x; xx += 1) { const d = Math.max(0, xx - 16); const y = 50 + sgn * k2 * d * d; if (Math.abs(y - 50) > 33) break; xx === 12 ? g.moveTo(xx, y) : g.lineTo(xx, y); } }, col, 0.7); const d = Math.max(0, x - 16), yE = cl(50 + sgn * k2 * d * d, 17, 83); text(lbl, Math.min(x, 90), yE + (sgn > 0 ? 4 : -3), col, 3.6, 'center', 700); };
    tr(0.003, C.red, 'α', 1); tr(0.03, C.blue, 'β', -1); tr(0, C.green, 'γ', 0);
    text(mag ? 'alpha and beta curve opposite ways; beta far more' : 'α bends towards −, β towards + and far more, γ goes straight', 50, mag ? 8 : 8, C.ink, 2.9);
  });

  def('fission', /fission|chain reaction|control rods?|moderator|nuclear reactor|split (more|another) nucle|splits? (a heavy|into two medium)|uranium-235 (absorbs|captures)|splitting a uranium|to the power 235 92u/, (t) => {
    const q = cyc(t, 5), x = lerp(4, 36, ph(q, 0, 0.3));
    circ(40, 50, 8, 'rgba(185,194,207,.3)', C.metal, 0.5); if (q < 0.32) { text('U-235', 40, 50, C.ink, 3); circ(x, 50, 1.4, C.blue); }
    else { const f = ph(q, 0.32, 0.7); circ(40 + f * 24, 50 - f * 22, 6, 'rgba(255,184,107,.4)', C.orange, 0.5); circ(40 + f * 24, 50 + f * 22, 5, 'rgba(255,184,107,.4)', C.orange, 0.5);
      for (let i = 0; i < 3; i++) circ(40 + f * 50, 50 + (i - 1) * f * 12, 1.4, C.blue);
      alpha(f, () => { [[90, 38], [90, 50], [90, 62]].forEach(([nx, ny]) => circ(nx, ny, 5, 'rgba(185,194,207,.2)', C.metal, 0.4)); text('each neutron can split another nucleus', 50, 88, C.ink, 3); }); }
    text('a neutron splits a big nucleus: energy and 2 or 3 neutrons', 50, 8, C.ink, 3);
  });

  def('fusion', /^(?!.*(\(fusion\)|latent|kj\/kg)).*(\bfusion\b|\bfuse[sd]?\b|\bfusing\b|hydrogen nuclei (join|combine)|light nuclei join|nuclei join|stars? (are|is) powered|core of the sun)/, (t, s) => {
    const q = cyc(t, 4), f = ph(q, 0, 0.45), he = /helium (to fuse|fuses|into carbon)/.test(s), a = he ? 'He' : 'H', b = he ? 'C' : 'He';
    if (q < 0.5) { circ(lerp(16, 46, f), 50, 4, he ? C.orange : C.red); circ(lerp(84, 54, f), 50, 4, he ? C.orange : C.red); text(a, lerp(16, 46, f), 50, '#000', 3.4, 'center', 700); text(a, lerp(84, 54, f), 50, '#000', 3.4, 'center', 700); }
    else { circ(50, 50, 6, he ? C.metal : C.orange); text(b, 50, 50, '#000', 3.4, 'center', 700); const r = (q - 0.5) * 60; circ(50, 50, r, null, `rgba(255,211,107,${1 - (q - 0.5) * 2})`, 0.8); }
    text(he ? 'later in a star\u2019s life, helium nuclei fuse into carbon' : 'light nuclei join: a little mass becomes a lot of energy', 50, 84, C.ink, 3); text('it needs huge temperatures, as in the Sun', 50, 91, C.soft, 3);
  });

  // a nucleus with the sentence's own protons and neutrons (neutrons = A − Z), or two isotopes of one element
  def('isotope', /isotopes?|same number of protons|nucleon number|proton number|mass number|atomic number|neutrons?\b(?! star)|\bnuclides?\b/, (t, s) => {
    let list = nuclides(s).map((n) => ({ Z: n.Z, N: n.A - n.Z, name: n.name }));
    const pz = first(s, /(\d+) protons/), pn = first(s, /(\d+) neutrons/);
    if (!list.length && pz != null && pn != null) list = [{ Z: pz, N: pn, name: SYM[pz] ? SYM[pz][0] + '-' + (pz + pn) : '' }];
    const plain = !list.length && digits(s);
    if (!list.length && !plain) list = [{ Z: 6, N: 6, name: 'carbon-12' }, { Z: 6, N: 8, name: 'carbon-14' }];
    if (plain) {
      const R = k.seeded(3); for (let i = 0; i < 14; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 8; circ(50 + Math.cos(a) * r, 40 + Math.sin(a) * r, 2.2, i % 2 ? C.metal : C.red, '#000', 0.2); }
      nuclideLabel(50, 66, 'A', 'Z', 'X', C.ink, 6);
      text('Z protons (red): the proton number', 50, 80, C.red, 3.1); text('A − Z neutrons (grey); A counts both', 50, 87, C.soft, 3.1); return;
    }
    list = list.slice(0, 2); const xs = list.length === 2 ? [28, 72] : [50];
    list.forEach((n, j) => { const x = xs[j], tot = n.Z + n.N, show = ph(t, j * 0.6, j * 0.6 + 1.2);
      alpha(show, () => { if (tot <= 40) { const R = k.seeded(3 + j), rad = 2.2 * Math.sqrt(tot) * 0.62 + 1; for (let i = 0; i < tot; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * rad; circ(x + Math.cos(a) * r, 44 + Math.sin(a) * r, 2, i < n.Z ? C.red : C.metal, '#000', 0.2); } }
        else { circ(x, 44, 14, 'rgba(185,194,207,.25)', C.metal, 0.5); text(n.Z + ' p', x, 41, C.red, 3.4, 'center', 600); text(n.N + ' n', x, 47, C.soft, 3.4, 'center', 600); } });
      if (n.name) text(n.name, x, 66, C.ink, 3.6, 'center', 600); text(n.Z + ' protons, ' + n.N + ' neutrons', x, 72, C.soft, 3); });
    text(list.length === 2 && list[0].Z === list[1].Z ? 'same element, different numbers of neutrons' : 'neutrons = nucleon number − proton number', 50, 88, C.ink, 3.3);
  });

  def('penetrate', /^(?!.*(half-life|random|mev|compton|scatter|nucleus decays?|deflect)).*(penetrat|stopped (completely )?by|absorbed by|sheet of paper|(mm|millimetres) of aluminium|thick lead|lead or concrete|\bionis(ing|es)\b|\b(alpha|beta|gamma)( particles?| rays?| sources?| emitters?| radiation| would| is| passes| goes| can)\b|\((α|β|γ)\)|\b(uses?|with) (alpha|beta|gamma)\b|thickness (control|gauge))/, (t) => {
    const q = cyc(t, 4);
    rect(36, 16, 2, 70, 'rgba(255,255,255,.75)'); rect(58, 16, 5, 70, C.metal); rect(80, 16, 10, 70, '#6b7280');
    text('paper', 37, 12, C.soft, 2.8); text('aluminium', 60.5, 12, C.soft, 2.8); text('lead', 85, 12, C.soft, 2.8);
    [[30, 'α', C.red, 35], [52, 'β', C.blue, 57], [74, 'γ', C.green, 84]].forEach(([y, n, col, stop]) => { const x = Math.min(stop, 8 + q * 100);
      text(n, 6, y, col, 5, 'center', 700); if (n === 'γ') wave(10, x, y, 1.6, 4, t * 8, col, 0.6); else { line(10, y, x, y, col, 0.4, [1, 1]); circ(x, y, n === 'α' ? 2.2 : 1.2, col); } });
    text('gamma is weakened by thick lead, never quite stopped', 50, 94, C.soft, 2.9);
  });

  // a counter: the sentence's reading, its background and what the source alone gives
  def('geiger', /geiger|background (radiation|count)|counts? per (minute|second)|count rates?|\bradon\b|cosmic rays|corrected count|subtract (it|the background)/, (t, s) => {
    const bg = first(s, new RegExp('background (?:count |count rate |reading )?(?:is |of |was )?(?:about )?' + NUM)), rd = first(s, new RegExp('(?:reads?|reading of|reading is|measures?) (?:about )?' + NUM)) || first(s, new RegExp(NUM + ' counts? per (?:minute|second) near'));
    const src = first(s, new RegExp(NUM + ' counts? per (?:minute|second) (?:are )?(?:really )?from the source')) || first(s, new RegExp('source (?:alone )?gives ' + NUM));
    const per = /per second/.test(s) ? 'per second' : 'per minute';
    let R = rd, B = bg, S = src; if (R != null && B != null && S == null) S = R - B; else if (R != null && S != null && B == null) B = R - S; else if (S != null && B != null && R == null) R = S + B;
    const full = R != null && B != null && S != null && S >= 0, plain = !full && digits(s);
    rect(12, 44, 34, 12, 'rgba(255,255,255,.1)', C.ink, 0.5, 6); rect(46, 40, 22, 22, '#0d0d0f', C.ink, 0.5, 2);
    const Rr = k.seeded(Math.floor(t * 6)); const click = Rr() < 0.25; if (click) circ(12, 50, 4, 'rgba(255,211,107,.35)');
    if (full) { text(g(R), 57, 51, C.green, 5, 'center', 600); text(per, 57, 68, C.soft, 3);
      alpha(ph(t, 1, 2), () => { text('reading ' + g(R) + ' − background ' + g(B), 50, 80, C.ink, 3.2); text('= ' + g(S) + ' ' + per + ' from the source', 50, 87, C.green, 3.2, 'center', 600); }); return; }
    if (!plain) text(String(Math.floor(t * 1.5 + (click ? 1 : 0))), 57, 51, C.green, 5, 'center', 600); else text('···', 57, 51, C.green, 5, 'center', 600);
    text('counts', 57, 68, C.soft, 3);
    if (plain) { text('corrected count = reading − background', 50, 84, C.ink, 3); text('background: rocks, radon, space, food', 50, 91, C.soft, 2.9); return; }
    text('clicks at random, even with no source near', 50, 84, C.ink, 3); text('background: rocks, radon, space, food', 50, 91, C.soft, 2.9);
  });

  // half-life with the sentence's own half-life and starting activity: half of what is left goes each half-life
  def('halflife', /half.?li(fe|ves)|decay curve|activity (halves|falls)|becquerels?|\d ?bq\b|radioactive decay|decays? randomly|random (process|decay)|it is also random|(which|particular) nucleus will decay/, (t, s) => {
    const U = '(years?|days?|hours?|h|minutes?|min|seconds?|s)\\b';
    let m = s.match(new RegExp('half-?li(?:fe|ves) (?:is |of )?(?:about |only |just |roughly )?' + NUM + ' ?' + U)) || s.match(new RegExp('half-?life[^.]{0,40}\\((?:about )?' + NUM + ' ?' + U + '\\)')) || s.match(new RegExp(NUM + '[- ]' + '(year|day|hour|minute|second|h)s?[- ]half-?life')) || s.match(new RegExp('t½ ?= ?' + NUM + ' ?' + U));
    const T = m ? pf(m[1]) : null, Ts = m ? m[1] : '', unit = m ? ({ h: 'hours', min: 'minutes', s: 'seconds' }[m[2]] || m[2].replace(/s?$/, 's')) : '';
    const am = s.match(new RegExp('(?:sample of |giving |gives |activity of |reads )' + NUM + ' ?bq')) || s.match(new RegExp(NUM + ' ?bq (?:falls|drops)'));
    const A0 = am ? pf(am[1]) : null, plain = digits(s) && T == null && A0 == null;
    const Tl = 1.6, qq = Math.min(t, 6.4);
    const R = k.seeded(6); let n = 0;
    for (let i = 0; i < 64; i++) { const life = -Math.log(R()) * Tl / Math.LN2, x = 10 + (i % 8) * 5, y = 20 + Math.floor(i / 8) * 7; const alive = life > qq; circ(x, y, 1.8, alive ? C.orange : 'rgba(255,255,255,.12)'); if (alive) n++; }
    if (!digits(s)) text(n + ' of 64 left', 27, 80, C.ink, 3.4); else text('nuclei left', 27, 80, C.ink, 3.4);
    const gx = 56, gy = 76, gw = 38, gh = 52;
    k.graph(gx, gy, gw, gh, (x) => Math.pow(0.5, x * 4), qq / 6.4, C.orange, 'time', A0 != null ? 'activity' : 'nuclei left');
    [1, 2, 3].forEach((i) => alpha(qq > Tl * i ? 1 : 0, () => { const v = Math.pow(0.5, i), x = gx + i * 9.5, y = gy - v * gh;
      line(gx, y, x, y, C.green, 0.4, [1, 1]); line(x, gy, x, y, C.green, 0.4, [1, 1]);
      text(i === 1 ? 'T' : i + 'T', x, gy + 3.5, C.green, 2.8);
      if (A0 != null) text(fmt(A0 * v), gx - 1, y, C.green, 2.8, 'right'); else if (i === 2 && /quarter/.test(s)) text('¼ left', x + 2, y - 2, C.green, 2.8, 'left'); }));
    if (A0 != null) text(g(A0), gx - 1, gy - gh, C.orange, 2.8, 'right');
    if (T != null) text('half-life T = ' + Ts + ' ' + unit, 75, 14, C.ink, 3.2);
    text('every half-life, half of what is left decays', 50, 92, C.green, 3.2);
  });

  def('atom', /^(?!.*(beam of protons|shell theorem)).*(atoms?\b|nucleus|nuclei|protons?|electrons? orbit|electron shells?|nuclear model)/, (t) => {
    for (let i = 0; i < 3; i++) path((g) => g.ellipse(50, 48, 30, 11, i * 1.047, 0, Math.PI * 2), C.faint, 0.5);
    const R = k.seeded(2); for (let i = 0; i < 7; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 3.6; circ(50 + Math.cos(a) * r, 48 + Math.sin(a) * r, 1.6, i < 3 ? C.red : C.metal); }
    for (let i = 0; i < 3; i++) { const a = t * (1.4 + i * 0.3) + i * 2, rot = i * 1.047; const ex = Math.cos(a) * 30, ey = Math.sin(a) * 11; circ(50 + ex * Math.cos(rot) - ey * Math.sin(rot), 48 + ex * Math.sin(rot) + ey * Math.cos(rot), 1.4, C.blue); }
    text('protons (red) and neutrons in a tiny nucleus', 50, 84, C.ink, 3.1); text('electrons (blue) far outside', 50, 91, C.soft, 3);
  }, true);

  /* ================= space ================= */
  def('seasons', /seasons?|axis (is )?tilted|tilt(ed)?\b.{0,40}\b(axis|earth|sun)|\b(earth|axis)\b.{0,40}\btilt|23\.[45]|(northern|southern) (summer|winter)|summer (and|or) winter|winter (and|or) summer|summer days|winter sun/, (t) => {
    sun(50, 50, 7); path((g) => g.ellipse(50, 50, 38, 20, 0, 0, Math.PI * 2), C.faint, 0.5);
    const a = t * 0.8, x = 50 + Math.cos(a) * 38, y = 50 + Math.sin(a) * 20;
    circ(x, y, 4, 'rgba(90,160,255,.8)'); line(x - 3, y + 6, x + 3, y - 6, C.ink, 0.6);
    text(Math.cos(a) < -0.7 ? 'north tilted towards the Sun: northern summer' : Math.cos(a) > 0.7 ? 'north tilted away: northern winter' : 'the tilt stays pointing the same way', 50, 90, C.ink, 3);
  });

  def('moonphase', /^(?!.*planet).*(phases? of the moon|new moon|full moon|crescent|moon orbits|lunar month|27 days|29 days)/, (t) => {
    circ(50, 50, 6, 'rgba(90,160,255,.8)'); text('Earth', 50, 60, C.soft, 2.8); arrow(4, 10, 16, 10, C.yellow, 0.6, 1.8); text('sunlight', 6, 5, C.yellow, 2.8, 'left');
    const a = t * 0.7, x = 50 + Math.cos(a) * 30, y = 50 + Math.sin(a) * 30; circ(50, 50, 30, null, C.faint, 0.4);
    circ(x, y, 4, '#2a2a2e'); k.ctx.beginPath(); k.ctx.arc(x, y, 4, Math.PI / 2, Math.PI * 1.5); k.ctx.closePath(); k.ctx.fillStyle = '#eee'; k.ctx.fill();
    at(84, 84, 0, () => { const g = k.ctx, f = Math.cos(a), side = Math.sin(a) > 0 ? 1 : -1; circ(0, 0, 8, '#2a2a2e');
      g.beginPath(); g.arc(0, 0, 8, -Math.PI / 2, Math.PI / 2, side < 0); g.closePath(); g.fillStyle = '#eee'; g.fill();
      g.beginPath(); g.ellipse(0, 0, Math.abs(f) * 8, 8, 0, 0, Math.PI * 2); g.fillStyle = f > 0 ? '#eee' : '#2a2a2e'; g.fill(); });
    text('what we see', 84, 96, C.soft, 2.8);
  });

  def('daynight', /^(?!.*(space station|orbit|satellite|sidereal)).*(day and night|spins? on its axis|rotates? (once|on)|24 hours|sunrise|sunset)/, (t) => {
    arrow(4, 50, 26, 50, C.yellow, 0.7, 2); arrow(4, 38, 26, 38, C.yellow, 0.7, 2); arrow(4, 62, 26, 62, C.yellow, 0.7, 2);
    circ(54, 50, 22, 'rgba(90,160,255,.7)'); k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(54, 50, 22, -Math.PI / 2, Math.PI / 2); k.ctx.fillStyle = 'rgba(0,0,0,.55)'; k.ctx.fill(); k.ctx.restore();
    const a = t * 0.6; const px = 54 + Math.sin(a) * 22, vis = Math.cos(a) > 0; circ(px, 40, 1.6, vis ? C.orange : 'rgba(255,184,107,.4)');
    text(Math.sin(a) < 0 ? 'day for the dot' : 'night for the dot', 54, 84, C.ink, 3.2); text('one turn every 24 hours', 54, 91, C.soft, 3);
  });

  // light travelling from the Sun (about 8 minutes), or to a star or galaxy the sentence names, at its own distance
  def('lightyear', /^(?!.*(mpc|km\/s)).*(light.?seconds?|light.?years?|light takes|8 minutes|astronomical unit|distance(s)? to (the )?stars?|looking back in time|as it was \d)/, (t, s) => {
    const ls = s.match(new RegExp(NUM + ' ?light.?seconds?'));
    if (ls && /moon/.test(s)) { // the Moon in light-seconds: a signal there and back
      const d = pf(ls[1]); circ(12, 50, 5, 'rgba(90,160,255,.9)'); text('Earth', 12, 60, C.soft, 2.8); circ(88, 50, 2, C.metal); text('Moon', 88, 58, C.soft, 2.8);
      const q = cyc(t, 4), back = q > 0.5, x = back ? lerp(86, 18, (q - 0.5) * 2) : lerp(18, 86, q * 2); line(back ? 86 : 18, 50, x, 50, C.yellow, 0.6); circ(x, 50, 1, C.yellow);
      text(g(d) + ' light-seconds', 50, 40, C.yellow, 3.4, 'center', 600);
      text('there and back: 2 × ' + g(d) + ' s = ' + fmt(2 * d) + ' s', 50, 80, C.ink, 3); text('a light-second is how far light goes in one second', 50, 87, C.soft, 3); return;
    }
    if (!/light.?years?|proxima|andromeda|galax|as it was|years ago/.test(s) || /8 minutes|sunlight/.test(s)) {
      sun(10, 50, 5); circ(90, 50, 3, 'rgba(90,160,255,.9)'); text('Sun', 10, 60, C.soft, 2.8); text('Earth', 90, 58, C.soft, 2.8);
      const q = cyc(t, 5); const x = 16 + q * 70; line(16, 50, x, 50, C.yellow, 0.6); circ(x, 50, 1, C.yellow);
      text(Math.round(q * 8.3 * 10) / 10 + ' min', x, 44, C.yellow, 3);
      text('light from the Sun takes about 8 minutes to reach us', 50, 80, C.ink, 3); text('a light-year is how far light goes in a year', 50, 87, C.soft, 3); return;
    }
    const dm = s.match(new RegExp(NUM + ' ?(million |billion )?light.?years? (?:away|across)')) || s.match(new RegExp('(?:as it was|left it) ' + NUM + ' ?(million |billion )?years ago'));
    const target = /andromeda/.test(s) ? 'the Andromeda galaxy' : /proxima/.test(s) ? 'Proxima Centauri' : /galax/.test(s) ? 'a galaxy' : 'a star';
    circ(10, 50, 3, 'rgba(90,160,255,.9)'); text('Earth', 10, 58, C.soft, 2.8);
    if (/galax/.test(target)) for (let i = 0; i < 3; i++) path((g) => g.ellipse(88, 50, 7, 2.6, 0.4 + i * 0.05, 0, Math.PI * 2), 'rgba(196,155,255,.6)', 0.5); else circ(88, 50, 2.4, '#fff');
    text(target, 88, 60, C.soft, 2.8);
    const q = cyc(t, 5), x = 84 - q * 70; line(84, 50, x, 50, C.yellow, 0.6); circ(x, 50, 1, C.yellow);
    if (dm) { const d = (dm[1] + ' ' + (dm[2] || '')).replace(/\s+$/, ''); text(d + ' light-years' + (/across/.test(dm[0]) ? ' across' : ''), 50, 40, C.yellow, 3.4, 'center', 600); text(/across/.test(dm[0]) ? 'light takes ' + d + ' years to cross it' : 'the light we see left it ' + d + ' years ago', 50, 80, C.ink, 3); }
    else if (/9\.5/.test(s)) { text('1 light-year ≈ 9.5 × 10¹⁵ m', 50, 40, C.yellow, 3.4, 'center', 600); text('how far light goes in one year', 50, 80, C.ink, 3); }
    else text('looking far away is looking back in time', 50, 80, C.ink, 3);
    text('a light-year is a distance, not a time', 50, 87, C.soft, 3);
  });

  def('orbit', /^(?!.*(sphere as big|wider circles|particles make)).*(orbit(s|al|ing)?|elliptical|comets?|satellites?|gravity (keeps|holds)|orbital speed|v ?= ?2πr|2 ?π ?r ?\/ ?t)/, (t, s) => {
    if (/comet|ellip/.test(s)) {
      const A = 34, B = 18, c = Math.sqrt(A * A - B * B), e = c / A, cx = 22 + c; sun(22, 50, 4);
      path((g) => g.ellipse(cx, 50, A, B, 0, 0, Math.PI * 2), C.faint, 0.5);
      const M = t * 0.9; let E = M; for (let i = 0; i < 8; i++) E = M + e * Math.sin(E);
      const x = cx - A * Math.cos(E), y = 50 + B * Math.sin(E), d = Math.hypot(x - 22, y - 50); circ(x, y, 1.6, C.blue);
      if (d < 22) line(x, y, x + (x - 22) / d * (24 - d), y + (y - 50) / d * (24 - d), 'rgba(255,255,255,.45)', 0.8);
      text('fastest when closest to the Sun', 50, 90, C.ink, 3.1); return;
    }
    const earth = /satellite|space station|\biss\b|earth.s centre|(round|around|orbits?) (the )?earth|above the (earth|equator)/.test(s);
    if (earth) { circ(40, 50, 7, 'rgba(90,160,255,.9)'); text('Earth', 40, 61, C.soft, 2.8); } else sun(40, 50, 5);
    circ(40, 50, 28, null, C.faint, 0.5); const a = t * 0.9, x = 40 + Math.cos(a) * 28, y = 50 + Math.sin(a) * 28; circ(x, y, earth ? 1.8 : 2.6, earth ? C.metal : C.blue);
    arrow(x, y, x - Math.sin(a) * 14, y + Math.cos(a) * 14, C.green, 0.7, 2); arrow(x, y, x + (40 - x) * 0.35, y + (50 - y) * 0.35, C.orange, 0.7, 2);
    text('gravity pulls in', 86, 20, C.orange, 3); text('speed along', 86, 26, C.green, 3); text('speed = circumference ÷ period', 50, 90, C.ink, 3.2, 'center', 600);
  });

  def('starlife', /life cycle|red giant|white dwarf|supernova|neutron star|black hole|main sequence|nebula|protostar/, (t) => {
    const st = [['nebula', 'rgba(196,155,255,.4)', 9], ['protostar', C.orange, 5], ['main sequence', C.yellow, 6], ['red giant', C.red, 11], ['white dwarf', '#fff', 2.4]];
    st.forEach(([n, col, r], i) => { const x = 10 + i * 20, on = ph(t, i * 0.8, i * 0.8 + 0.6); alpha(on, () => { if (i === 0) { const R = k.seeded(4); for (let j = 0; j < 30; j++) circ(x + (R() - 0.5) * 16, 46 + (R() - 0.5) * 16, 0.6, col); } else circ(x, 46, r, col); text(n, x, 64, C.ink, 2.7); if (i) arrow(x - 13, 46, x - 9, 46, C.soft, 0.4, 1.4); }); });
    alpha(ph(t, 4.6, 5.4), () => text('much heavier stars: supernova, then a neutron star or black hole', 50, 84, C.soft, 2.8));
  });

  // red-shift: a spectral line moved from its laboratory wavelength to the one the sentence says is seen (z = Δλ ÷ λ, v = z c)
  def('redshift', /red.?shift|expanding universe|universe is expanding|galax(y|ies) (are |is )?moving (away|apart)|big bang|hubble (found|discovered|showed)|cosmic microwave|microwave background|\bcmb|line .{0,30}(is )?seen at|appears in a galaxy|blueshift/, (t, s) => {
    const nm = vals(s, 'nm'), lon = first(s, new RegExp(NUM + ' ?nm longer'));
    let l0 = nm[0], dl = lon != null ? lon : nm.length >= 2 ? nm[1] - nm[0] : null; if (dl != null && lon == null && nm[2] != null && near(nm[2], dl, 0.02)) dl = nm[2];
    if (l0 != null && dl != null && dl > 0 && l0 > 300 && l0 < 800) {
      const z = dl / l0, v = z * 3e5, X = (l) => 10 + (l - 400) / 300 * 80;
      for (let i = 0; i < 40; i++) { const l = 400 + i * 7.5, hue = 270 - (l - 400) / 300 * 270; rect(X(l), 30, 2.1, 14, `hsla(${hue},70%,55%,.55)`); }
      const sx = X(l0), shift = Math.max(X(l0 + dl) - sx, 3) * ph(t, 0.6, 2);
      line(sx, 26, sx, 48, 'rgba(255,255,255,.4)', 0.5, [1, 1]); text('lab ' + g(l0) + ' nm', sx, 22, C.soft, 2.9);
      line(sx + shift, 28, sx + shift, 46, '#000', 1.2); arrow(sx, 52, sx + shift + 0.5, 52, C.red, 0.6, 1.6);
      text('seen ' + (lon != null ? g(dl) + ' nm longer' : g(l0 + dl) + ' nm') + (X(l0 + dl) - sx < 3 ? ' (shift drawn bigger)' : ''), Math.min(sx + shift + 2, 70), 58, C.red, 2.9, 'left');
      text('z = Δλ ÷ λ = ' + (lon != null ? g(dl) : fmt(dl)) + ' ÷ ' + g(l0) + ' = ' + (z < 0.01 ? z.toPrecision(2) : fmt(z)), 50, 74, C.ink, 3.2);
      text('v = z c ≈ ' + fmt(v, 2) + ' km/s, moving away', 50, 82, C.green, 3.2, 'center', 600); return;
    }
    const sc = 1 + 0.3 * cyc(t, 6);
    circ(50, 50, 30 * sc, 'rgba(255,255,255,.03)', C.faint, 0.5);
    [[-14, -8], [10, -16], [16, 8], [-6, 16], [-20, 10]].forEach(([x, y], i) => { circ(50 + x * sc, 50 + y * sc, 1.8, C.purple); if (i) line(50 - 14 * sc, 50 - 8 * sc, 50 + x * sc, 50 + y * sc, C.faint, 0.3, [1, 1]); });
    text('the balloon grows: every galaxy moves away from every other', 50, 90, C.ink, 2.9);
    path((g) => { for (let x = 6; x <= 40; x += 0.4) { const y = 10 - 3 * Math.sin((x - 6) / (4 * sc) * Math.PI * 2); x === 6 ? g.moveTo(x, y) : g.lineTo(x, y); } }, sc > 1.15 ? C.red : C.orange, 0.5);
    text(/microwave|cmb/.test(s) ? 'the early light, stretched into microwaves' : 'light stretched: redshift', 70, 10, C.red, 3);
  });

  def('solarsys', /^(?!.*(mpc|km\/s|red.?shift|recede|moving away|hubble|h₀|\bh0\b|\bnm\b|age of the universe)).*(solar system|planets?\b|the sun is a star|galax(y|ies)|milky way|the universe|asteroid)/, (t) => {
    sun(14, 50, 7);
    [[24, 0.8, 1.6, C.soft], [32, 0.6, 2.2, C.orange], [42, 0.5, 2.4, C.blue], [52, 0.4, 1.8, C.red], [66, 0.22, 5, C.orange], [80, 0.16, 4.4, C.yellow]].forEach(([r, w, sz, col], i) => { arc(14, 50, r, -0.6, 0.6, C.faint, 0.4); const a = Math.sin(t * w + i) * 0.45; circ(14 + Math.cos(a) * r, 50 + Math.sin(a) * r, sz, col); });
    text('eight planets orbit the Sun', 50, 90, C.ink, 3.2);
  }, true);
})();
