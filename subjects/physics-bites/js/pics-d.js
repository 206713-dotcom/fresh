/* Physics Bites: pictures for the videos (see js/pics.js), part four: Olympiad (asked for by Linze, December 2026).
   In an Olympiad video they are tried before every other picture ('oly'); elsewhere only after the IGCSE and A Level
   ones. Each draws in a 100 × 100 box. A picture that shows a worked example reads the numbers the sentence itself says
   (got, raw below) and works its answers out from them; with none, it draws the set-up in words and symbols (Linze,
   December 2026: "the animation is not showing what it is telling"). */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lerp, cyc, cl, arc, path, ease, bounce } = k;
  const def = (id, re, draw) => P.def(id, re, draw, 'oly');
  const TAU = Math.PI * 2;
  const curve = (f, x0, x1, col, w, dash, n) => path((c) => { n = n || 80; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, col, w, dash);
  const axes = (x0, y0, w, h, xl, yl) => { arrow(x0, y0, x0 + w, y0, C.soft, 0.4, 1.6); arrow(x0, y0, x0, y0 - h, C.soft, 0.4, 1.6); if (xl) text(xl, x0 + w, y0 + 4, C.soft, 3, 'right'); if (yl) text(yl, x0 + 1.5, y0 - h - 1, C.soft, 3, 'left'); };
  // a line of text shrunk (never below 2.8) until it fits in width w
  const fit = (s, x, y, col, size, align, weight, w) => { const g = k.ctx; g.font = `${weight || 500} ${size}px Jost, "Avenir Next", system-ui, sans-serif`; const m = g.measureText(s).width; text(s, x, y, col, m > (w || 94) ? Math.max(2.8, size * (w || 94) / m) : size, align, weight); };
  const note = (s, y, col, size) => fit(s, 50, y, col || C.ink, size || 3.2, 'center', 500, 95);
  const formula = (s, y, a) => alpha(a == null ? 1 : a, () => { rect(12, y - 5.5, 76, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); fit(s, 50, y, C.green, 3.7, 'center', 600, 72); });
  const spring = (x1, x2, y, n, col) => path((c) => { c.moveTo(x1, y); const L = x2 - x1; for (let i = 1; i < n * 2; i++) c.lineTo(x1 + L * (0.1 + 0.8 * i / (n * 2)), y + (i % 2 ? -2.4 : 2.4)); c.lineTo(x2, y); }, col || C.soft, 0.5);
  const dots = (x, y, w, h, gap, col) => { for (let i = x + gap / 2; i < x + w; i += gap) for (let j = y + gap / 2; j < y + h; j += gap) { circ(i, j, 0.8, null, col || 'rgba(127,180,255,.5)', 0.3); circ(i, j, 0.22, col || 'rgba(127,180,255,.7)'); } };
  const loop = (t, p) => ease(bounce(t / p, 0, 1));     // 0 → 1 → 0, eased, every 2p seconds
  const g0 = 9.81;

  /* ---- the sentence's own numbers ---- */
  const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const clean = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/[\u00a0\u202f\u2009\s]+/g, ' ');
  const val = (x) => { const m = String(x).match(/([\d.]+)\s*×\s*10(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/); if (m) return parseFloat(m[1]) * Math.pow(10, (m[2] ? -1 : 1) * +[...m[3]].map((c) => SUPD.indexOf(c)).join('')); return parseFloat(String(x).replace(/,/g, '')); };
  const raw = (s, re) => { const m = clean(s).match(re); return m ? m[1] : null; };          // the number as written
  const got = (s, re) => { const r = raw(s, re); return r == null ? null : val(r); };       // and as a number
  const every = (s, re) => [...clean(s).matchAll(re)].map((m) => val(m[1]));
  // a draw function's sums, worked out once per sentence rather than every frame
  const memo = (f) => { let key = null, v = null; return (s) => (s === key ? v : (key = s, v = f(s))); };
  const sig = (v, n) => { if (!isFinite(v)) return '?'; if (v === 0) return '0'; const p = n - 1 - Math.floor(Math.log10(Math.abs(v))); return v.toFixed(cl(p, 0, 8)); };
  const sci = (v, n) => { let e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e); if (+Math.abs(m).toFixed(n - 1) >= 10) { m /= 10; e++; } return m.toFixed(n - 1) + ' × 10' + (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map((d) => SUPD[d]).join(''); };
  const grp = (v) => Math.abs(v) < 10000 ? String(Math.round(v)) : String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const deg = (r) => r * 180 / Math.PI;

  /* ================= dimensions ================= */
  def('dimplanck', /planck|ħ ?g\b|ħg over c|fundamental constants of nature|ħ, g and c/, (t, s) => {
    [['ħ', 'M L² T⁻¹', C.blue], ['G', 'M⁻¹ L³ T⁻²', C.green], ['c³', 'L³ T⁻³', C.orange]].forEach(([n, d, col], i) => alpha(ph(t, 0.3 + i * 0.5, 0.8 + i * 0.5), () => { text(n, 40, 11 + i * 8, col, 3.8, 'right', 600); text(d, 46, 11 + i * 8, C.ink, 3.6, 'left'); }));
    alpha(ph(t, 2, 2.6), () => { text('ħ G / c³:  masses and times cancel, L² is left', 50, 40, C.soft, 3.1); });
    formula('l_P = √(ħG / c³) ≈ 1.6 × 10⁻³⁵ m', 53, ph(t, 2.6, 3.2));
    if (/planck time|t p equals|5\.4/.test(s)) note('t_P = l_P / c ≈ 5.4 × 10⁻⁴⁴ s', 66, C.ink, 3.2);
    if (/planck mass|2\.2 × 10⁻⁸|micrograms/.test(s)) note('m_P ≈ 2.2 × 10⁻⁸ kg, about 22 micrograms', 74, C.ink, 3.2);
    note('the one length nature itself cares about', 88, C.soft, 3);
  });
  def('dimG', /dimensions of g\b|g ?= ?fr ?²|g = fr\^?2/, (t) => {
    circ(14, 14, 3.4, C.orange); circ(36, 14, 2.2, C.blue); line(17.4, 14, 33.8, 14, C.soft, 0.3, [1, 1]); text('r', 25.6, 11, C.soft, 3); text('M', 14, 21, C.orange, 3); text('m', 36, 21, C.blue, 3);
    text('F = G M m / r²', 70, 14, C.ink, 3.8, 'center', 600);
    alpha(ph(t, 0.4, 1), () => text('so  G = F r² / (M m)', 50, 28, C.ink, 3.6));
    [['F:  M L T⁻²', C.orange], ['r²:  L²', C.blue], ['M m:  M²', C.green]].forEach(([d, col], i) => alpha(ph(t, 1.2 + i * 0.5, 1.7 + i * 0.5), () => text(d, 30 + i * 22, 38, col, 3.4, 'center', 600)));
    alpha(ph(t, 2.8, 3.4), () => text('M L T⁻² × L² ÷ M²', 50, 50, C.soft, 3.6));
    formula('[G] = M⁻¹ L³ T⁻²', 64, ph(t, 3.4, 4));
    note('rearrange a law you know, then put in each dimension', 82, C.soft, 3);
  });
  def('dimcheck', /homogeneous|each term has the same dimensions|length added to a time|v ?² ?\/ ?2g ?\+ ?v|first term is a length/, (t) => {
    text('h  =  v² / 2g  +  v', 50, 16, C.ink, 4.4, 'center', 600);
    alpha(ph(t, 0.6, 1.2), () => { line(34, 21, 58, 21, C.green, 0.5); text('L', 46, 26, C.green, 3.6, 'center', 600); text('a length ✓', 46, 32, C.green, 3); });
    alpha(ph(t, 1.6, 2.2), () => { line(63, 21, 71, 21, C.red, 0.5); text('L T⁻¹', 67, 26, C.red, 3.6, 'center', 600); text('a speed ✗', 67, 32, C.red, 3); });
    alpha(ph(t, 2.6, 3.2), () => text('a length plus a speed: wrong before any numbers', 50, 46, C.ink, 3.1));
    formula('every term must have the same dimensions', 62, ph(t, 3, 3.6));
    note('the check takes seconds; it can only rule an answer out', 80, C.soft, 3);
  });
  def('dimfunc', /pure numbers inside|sin, cos, exp|e to the power of minus t|decaying oscillation x|must both be dimensionless|radians, or numbers like|angles in radians are pure/, (t, s) => {
    const tau = raw(s, /decay time of ([\d.]+) s/);
    text('x = A e^(−t/τ) cos ωt', 50, 10, C.ink, 4, 'center', 600);
    const pk = ph(t, 0.2, 2.2); curve((x) => 28 - 9 * Math.exp(-(x - 12) / 26) * Math.cos((x - 12) * 0.55), 12, 12 + 76 * pk, C.blue, 0.7, null, 120);
    curve((x) => 28 - 9 * Math.exp(-(x - 12) / 26), 12, 88, 'rgba(127,180,255,.35)', 0.4, [1, 1]);
    alpha(ph(t, 1, 1.6), () => text('t / τ: a pure number, so τ is a time', 50, 46, C.orange, 3.3));
    alpha(ph(t, 1.8, 2.4), () => text('ω t: a pure number, so ω is a rate, T⁻¹', 50, 54, C.green, 3.3));
    formula('sin, cos, exp and log need pure numbers', 68, ph(t, 2.4, 3));
    if (/e to the power of minus t/.test(s)) note(`e^(−t) with t in seconds ✗     e^(−t/τ)${tau ? ', τ = ' + tau + ' s' : ''} ✓`, 84, C.ink, 3.1);
    else note('radians are pure numbers too: they carry no dimensions', 84, C.soft, 3);
  });
  def('dimtable', /\[a\] equals|l t⁻²|m l⁻¹|joule and a newton metre/, (t, s) => {
    const rows = [['acceleration', 'L T⁻²'], ['force', 'M L T⁻²'], ['pressure', 'M L⁻¹ T⁻²'], ['viscosity', 'M L⁻¹ T⁻¹'], ['G', 'M⁻¹ L³ T⁻²'], ['energy and torque', 'M L² T⁻²']], j = /joule/.test(s);
    rows.forEach(([n, d], i) => alpha(ph(t, 0.2 + i * 0.4, 0.7 + i * 0.4), () => { const hi = j && i === 5; text(n, 48, 10 + i * 9, hi ? C.orange : C.soft, 3.4, 'right'); text(d, 54, 10 + i * 9, hi ? C.orange : C.ink, 3.6, 'left', 600); }));
    note(j ? 'a joule and a newton metre: same dimensions, different things' : 'every quantity is a product of powers of M, L and T', 72, j ? C.orange : C.ink, 3.1);
    note('M mass, L length, T time', 84, C.soft, 3);
  });
  def('dimwater', /waves on deep water|speed of waves on deep|only ρ contains mass|v ?= ?cλ|√ ?\(gλ|square root of gλ|swell with a wavelength of/, (t, s) => {
    const lam = raw(s, /wavelength of ([\d.]+) m\b/);
    curve((x) => 14 - 2.6 * Math.sin((x - 4) / 30 * TAU - t * 2), 4, 34, C.blue, 0.7); line(4, 21, 34, 21, C.soft, 0.3); line(4, 19.5, 4, 22.5, C.soft, 0.3); line(34, 19.5, 34, 22.5, C.soft, 0.3); text('λ', 19, 24.5, C.blue, 3.2);
    text('v = C λᵃ gᵇ ρᶜ', 68, 11, C.ink, 4, 'center', 600);
    alpha(ph(t, 0.5, 1.1), () => text('L T⁻¹ = Lᵃ (L T⁻²)ᵇ (M L⁻³)ᶜ', 66, 20, C.soft, 3.3));
    [['M:   0 = c', C.orange], ['T:   −1 = −2b', C.green], ['L:   1 = a + b − 3c', C.blue]].forEach(([e, col], i) => alpha(ph(t, 1.2 + i * 0.6, 1.7 + i * 0.6), () => text(e, 32, 32 + i * 8, col, 3.5, 'left', 600)));
    alpha(ph(t, 3, 3.6), () => text('so c = 0, b = ½, a = ½', 50, 58, C.ink, 3.5));
    formula('v = C √(g λ)', 70, ph(t, 3.6, 4.2));
    if (lam || /full theory|2π/.test(s)) { note('full theory: C = 1 / √(2π) ≈ 0.40', 82, C.soft, 3.1); if (lam) note(`λ = ${lam} m:  v = √(9.81 × ${lam} / 2π) ≈ ${sig(Math.sqrt(g0 * val(lam) / TAU), 3)} m/s`, 90, C.ink, 3.2); }
    else note('dimensions give the form, never the number C', 86, C.soft, 3);
  });
  const fr = memo((s) => { const l = got(s, /legs? (?:of )?([\d.]+) m\b/), g = got(s, /g is ([\d.]+)/); return { l: l || (g ? 0.9 : null), lr: raw(s, /legs? (?:of )?([\d.]+) m\b/) || (g ? '0.9' : null), g: g || g0, gr: raw(s, /g is ([\d.]+)/) || '9.81', child: /child|quarter/.test(s) }; });
  def('froude', /^(?!.*useful estimates)(?=.*(froude|walking (turns|speed)|walking leg|walks naturally|break into a jog|same legs|legs? .{0,40}(walks?|switch(es)?) ))/, (t, s) => {
    const c = fr(s), gnd = 64;
    const man = (x, L, a, col) => { const y = gnd - L; line(x, y, x + L * Math.sin(a), y + L * Math.cos(a), col, 0.9); line(x, y, x - L * Math.sin(a), y + L * Math.cos(a), C.soft, 0.7); line(x, y, x, y - L * 0.85, C.ink, 0.7); circ(x, y - L * 1.02, L * 0.15, null, C.ink, 0.6); line(x, y - L * 0.65, x - L * 0.3 * Math.sin(a), y - L * 0.25, C.soft, 0.5); };
    line(4, gnd, 96, gnd, C.dim, 0.5);
    const a1 = 0.42 * Math.sin(t * 2.6); man(24, 26, a1, C.orange);
    alpha(0.8, () => { arc(24, gnd - 26, 8, Math.PI / 2 - 0.42, Math.PI / 2 + 0.42, C.faint, 0.4); text('l', 30, gnd - 12, C.orange, 3.4, 'left', 600); });
    text('the leg swings like a pendulum', 66, 14, C.ink, 3.1); text('time per step ∝ √(l / g)', 66, 21, C.soft, 3.1);
    if (c.child) { man(72, 6.5, 0.42 * Math.sin(t * 5.2), C.blue); text('¼ of the leg', 72, 44, C.blue, 3.1); text('½ the speed', 72, 50, C.blue, 3.1); }
    formula('walk turns into run when v² / g l ≈ 0.5', 76);
    if (c.l) { const v = Math.sqrt(0.5 * c.g * c.l); note(`l = ${c.lr} m, g = ${c.gr} m/s²:  v = √(0.5 g l) ≈ ${v < 1 ? v.toFixed(2) : v.toFixed(1)} m/s`, 89, C.ink, 3.2); }
    else note('so a natural walking speed scales as √(g l)', 89, C.soft, 3.1);
  });
  def('dims', /(?<!(?:one|two)[\s-])dimension|\[[mlt]\]|m l t\b|l t to the (power|minus)|power usually comes out|list every quantity|could depend on|scales? as|need real physics|constant is often close|number in front|buckingham|pi theorem/, (t) => {
    const a = 0.35 * Math.sin(t * 2.2), px = 18 + 22 * Math.sin(a), py = 14 + 22 * Math.cos(a);
    line(6, 14, 30, 14, C.soft, 0.5); line(18, 14, px, py, C.ink, 0.4); circ(px, py, 2.6, C.orange);
    text('l', 13, 26, C.blue, 3.6, 'center', 600); text('m', px + 5, py + 0.5, C.orange, 3.4, 'left', 600); arrow(32, 30, 32, 42, C.green, 0.6, 1.6); text('g', 35, 36, C.green, 3.4, 'left', 600);
    text('T = k lᵃ gᵇ mᶜ', 70, 12, C.ink, 4, 'center', 600);
    alpha(ph(t, 0.6, 1.2), () => text('T¹ = Lᵃ (L T⁻²)ᵇ Mᶜ', 70, 22, C.soft, 3.6));
    [['M:   c = 0', C.orange], ['T:   −2b = 1', C.green], ['L:   a + b = 0', C.blue]].forEach(([s, col], i) => alpha(ph(t, 1.4 + i * 0.7, 2 + i * 0.7), () => text(s, 58, 36 + i * 8, col, 3.6, 'left', 600)));
    alpha(ph(t, 3.6, 4.2), () => text('so b = −½, a = ½', 70, 62, C.ink, 3.6));
    formula('T = k √(l / g)', 77, ph(t, 4.2, 4.8));
    note('dimensions give the form, never the number k', 92, C.soft, 3);
  });
  const re1 = memo((s) => {
    const d = got(s, /([\d.]+) cm across/), v = got(s, /at ([\d.]+) m\/s/), rho = got(s, /density (?:of )?([\d.]+) kg/), eta = got(s, /viscosity (?:of )?([\d.]+(?:\s*×\s*10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)/);
    return d && v && rho && eta ? { d, v, rho, eta, re: rho * v * d / 100 / eta } : null;
  });
  def('reynolds', /^(?!.*(\brails?\b|glycerol|steel ball|raindrop|terminal))(?=.*(reynolds|\bre (of|is|would|uses)|\bre ?=|high re\b|low re\b|turbulen|laminar|inertial force|drag coefficient|half rho v squared ?a|½ ?ρ ?v ?² ?a))/, (t, s) => {
    const panel = (cx, turb) => {
      const cy = 30, a = 5;
      [0.8, 4, 8.5].forEach((d0) => [-1, 1].forEach((sg) => {
        const f = (x) => cy + sg * (d0 + a * a * a / ((x - cx) ** 2 + a * a)) + (turb && x > cx ? Math.sin(x * 0.9 - t * 6 + d0) * Math.min(1, (x - cx) / 10) * 1.6 / (1 + d0 / 5) : 0);
        curve(f, cx - 20, cx + 20, 'rgba(127,180,255,.55)', 0.4, null, 50);
        const u = ((t * 0.25 + d0 * 0.13 + (sg > 0 ? 0.5 : 0)) % 1), x = cx - 20 + 40 * u; circ(x, f(x), 0.6, C.blue);
      }));
      circ(cx, cy, a, '#1a1a1d', C.ink, 0.6);
      if (turb) [[8, -2.6], [13, 2.2], [18, -1.4]].forEach(([dx, dy], i) => arc(cx + dx, cy + dy, 1.8, t * 4 + i, t * 4 + i + 4.4, C.orange, 0.4));
    };
    panel(26, false); panel(74, true);
    text('low Re: smooth', 26, 50, C.ink, 3.2, 'center', 600); text('F = 6πηrv', 26, 56, C.soft, 3.2);
    text('high Re: turbulent wake', 74, 50, C.ink, 3.2, 'center', 600); text('F ≈ ½ C_D ρ A v²', 74, 56, C.soft, 3.2);
    formula('Re = ρ v d / η', 70);
    const c = re1(s);
    if (c) note(`Re = ${raw(s, /density (?:of )?([\d.]+) kg/)} × ${raw(s, /at ([\d.]+) m\/s/)} × ${sig(c.d / 100, 2)} / ${sci(c.eta, 2)} ≈ ${sci(c.re, 2)}`, 84, C.ink, 3.2);
    else note('inertia over viscosity: the ratio that decides the flow', 84, C.soft, 3);
  });
  const st1 = memo((s) => {
    const r = got(s, /radius (?:of )?([\d.]+) mm/), ds = every(s, /density (?:of )?(\d[\d.]*) kg/g), eta = got(s, /viscosity (?:of )?([\d.]+) pa/);
    if (!(r && ds.length >= 2 && eta)) return null;
    const v = 2 * (r / 1000) ** 2 * (ds[0] - ds[1]) * g0 / (9 * eta);
    return { r: raw(s, /radius (?:of )?([\d.]+) mm/), drho: ds[0] - ds[1], eta: raw(s, /viscosity (?:of )?([\d.]+) pa/), v, re: ds[1] * v * 2 * r / 1000 / eta };
  });
  def('stokes', /^(?!.*(\brails?\b|stokes drift))(?=.*(stokes|6πηrv|6 ?pi ?η|falling ball|steel ball|glycerol|raindrop|sphere of radius r moving|find the terminal speed, then check))/, (t, s) => {
    rect(30, 6, 40, 62, 'rgba(255,211,107,.12)', C.ink, 0.5); const y = 12 + ((t * 9) % 50); circ(50, y, 3.4, C.metal);
    arrow(50, y + 4, 50, y + 12, C.blue, 0.6, 1.6); arrow(50, y - 4, 50, y - 11, C.orange, 0.6, 1.6); text('drag 6πηrv', 54, y - 9, C.orange, 3, 'left'); text('weight − upthrust', 54, y + 10, C.blue, 3, 'left');
    const term = /terminal|balancing|glycerol|steel ball|raindrop/.test(s), c = st1(s);
    formula(term ? 'v_t = 2r²(ρ_s − ρ_f) g / 9η' : 'F = 6πηrv', 78);
    if (c) { note(`r = ${c.r} mm, Δρ = ${grp(c.drho)} kg/m³, η = ${c.eta} Pa s`, 89, C.soft, 3.1); note(`v_t ≈ ${sig(c.v * 100, 2)} cm/s, so Re ≈ ${sig(c.re, 1)}: Stokes holds`, 96, C.ink, 3.1); }
    else note(/raindrop|football/.test(s) ? 'a raindrop has Re ≫ 1: Stokes’ law fails' : 'only for slow, small bodies: Re ≪ 1', 91, C.soft, 3.1);
  });

  /* ================= frames ================= */
  def('rain', /rain (falls|relative)|raindrops streak|rain’s velocity/, (t, s) => {
    const vr = got(s, /down at ([\d.]+) m\/s/), vc = got(s, /drive at ([\d.]+) m\/s/), R = vr || 8, V = vc || 20;
    rect(8, 26, 34, 12, 'rgba(127,180,255,.1)', C.blue, 0.6, 2); rect(14, 18, 20, 8, 'rgba(255,255,255,.05)', C.faint, 0.4, 1.5); circ(15, 39, 3, '#111', C.ink, 0.5); circ(35, 39, 3, '#111', C.ink, 0.5);
    arrow(20, 47, 34, 47, C.green, 0.7, 1.6); text('car', 27, 51.5, C.green, 3);
    const ang = Math.atan2(V, R); for (let i = 0; i < 9; i++) { const u = ((t * 0.9 + i * 0.37) % 1); const x0 = 18 + (i * 7) % 30 + 20 * u * Math.sin(ang), y0 = 2 + 30 * u; line(x0, y0, x0 + 2.4 * Math.sin(ang), y0 + 2.4 * Math.cos(ang), 'rgba(127,180,255,.6)', 0.4); }
    text('as seen from the car', 26, 8, C.soft, 3);
    const s0 = 1.6, ox = 62, oy = 12, L = Math.hypot(R, V);
    alpha(ph(t, 0.4, 1), () => { arrow(ox + V * s0, oy, ox + V * s0, oy + R * s0, C.blue, 0.7, 1.6); text('rain', ox + V * s0 + 2, oy + R * s0 / 2, C.blue, 3, 'left'); });
    alpha(ph(t, 1, 1.6), () => { arrow(ox + V * s0, oy + R * s0, ox, oy + R * s0, C.orange, 0.7, 1.6); text('− car', ox + V * s0 / 2, oy + R * s0 + 4, C.orange, 3); });
    alpha(ph(t, 1.6, 2.2), () => { arrow(ox + V * s0, oy, ox, oy + R * s0, C.green, 0.8, 1.6); text('rain rel. car', ox - 2, oy + 4, C.green, 3, 'left'); });
    formula('v(rain, car) = v(rain, ground) − v(car, ground)', 72);
    if (vr && vc) note(`√(${raw(s, /down at ([\d.]+) m\/s/)}² + ${raw(s, /drive at ([\d.]+) m\/s/)}²) = ${sig(L, 3)} m/s, at ${Math.round(deg(ang))}° from the vertical`, 85, C.ink, 3.2);
    else note('subtract the car’s velocity: the rain streaks backwards', 85, C.soft, 3.1);
  });
  def('relvel', /^(?!.*(no medium|for light|centre of mass|boat.s mass|\bwalks\b))(?=.*(relative to (the )?(water|bank|ground|car|river|train|frame)|relative velocit|velocity of a relative|vector triangle|\briver|frame of the water|v a,c|v a,b|galilean|x′ ?= ?x ?− ?vt|drops by v|smoothly moving train|changing frame))/, (t) => {
    rect(4, 14, 92, 40, 'rgba(90,160,255,.12)', null, 0, 0); line(4, 14, 96, 14, C.wood, 0.8); line(4, 54, 96, 54, C.wood, 0.8);
    for (let i = 0; i < 6; i++) { const x = 4 + ((i * 17 + t * 8) % 92); arrow(x, 24 + (i % 3) * 12, x + 6, 24 + (i % 3) * 12, 'rgba(127,180,255,.5)', 0.4, 1.2); }
    const p = cyc(t, 5), by = lerp(50, 18, p);
    line(50, 54, 50, 14, C.green, 0.3, [1, 1]);
    at(50, by, -0.55, () => poly([[0, -4], [1.8, 2], [-1.8, 2]], C.orange, C.ink, 0.3));
    text('v(A,C) = v(A,B) + v(B,C)', 50, 7, C.ink, 3.4, 'center', 600);
    const ox = 46, oy = 95, tx = 32, ty = 70;
    alpha(ph(t, 0.4, 1), () => { arrow(ox, oy, tx, ty, C.orange, 0.7, 1.8); text('boat rel. water', 37, 86, C.orange, 3, 'right'); });
    alpha(ph(t, 1, 1.6), () => { arrow(tx, ty, ox, ty, C.blue, 0.7, 1.8); text('water rel. bank', 39, 65, C.blue, 3); });
    alpha(ph(t, 1.6, 2.2), () => { arrow(ox, oy, ox, ty + 0.5, C.green, 0.8, 1.8); text('boat rel. bank', 49, 84, C.green, 3, 'left'); });
  });
  const gl = memo((s) => ({ a: got(s, /(?:upwards|downwards|accelerating) at ([\d.]+) m\/s/), ar: raw(s, /(?:upwards|downwards|accelerating) at ([\d.]+) m\/s/), down: /downwards/.test(s), m: got(s, /(\d[\d.]*) kg/), mr: raw(s, /(\d[\d.]*) kg/), h: got(s, /([\d.]+) m below/), hr: raw(s, /([\d.]+) m below/) }));
  def('gefflift', /\blift accelerating|in a lift|lift (speeding|slowing)|elevator|standing on scales|scales reads?/, (t, s) => {
    const c = gl(s), tank = /pressure|tank|depth/.test(s);
    line(50, 2, 50, 12, C.soft, 0.4); rect(28, 12, 44, 58, 'rgba(127,180,255,.06)', C.ink, 0.7, 1.5);
    arrow(80, 56, 80, 30, C.green, 0.8, 1.8); text('a', 84, 43, C.green, 3.6, 'left', 600);
    if (tank) {
      rect(36, 34, 28, 34, 'rgba(90,160,255,.25)', C.ink, 0.4); line(36, 38, 64, 38, C.blue, 0.4); circ(50, 56, 1.2, C.orange); line(66, 38, 66, 56, C.orange, 0.4); text('h', 67.5, 47, C.orange, 3.2, 'left', 600);
      formula('p = ρ (g ' + (c.down ? '−' : '+') + ' a) h', 80);
      if (c.a != null && c.h) { const g2 = c.down ? g0 - c.a : g0 + c.a; note(`1000 × ${sig(g2, 4)} × ${c.hr} = ${grp(1000 * g2 * c.h)} Pa, not ${grp(1000 * g0 * c.h)} Pa`, 91, C.ink, 3.2); }
      else note('the water weighs more in the lift: g_eff = g + a', 91, C.soft, 3.1);
      return;
    }
    rect(40, 64, 20, 4, C.metal, null, 0, 0.6); const hy = 40; line(50, hy, 50, 54, C.ink, 0.7); line(50, 54, 47, 64, C.ink, 0.7); line(50, 54, 53, 64, C.ink, 0.7); circ(50, hy - 3, 2.6, null, C.ink, 0.6); line(45, 46, 55, 46, C.ink, 0.6);
    const sq = 1 + 0.25 * ph(t, 0.4, 1.4); arrow(44, 63, 44, 63 - 12 * sq, C.orange, 0.7, 1.6); text('N', 41, 55, C.orange, 3.4, 'right', 600); arrow(56, 50, 56, 62, C.blue, 0.6, 1.6); text('mg', 59, 58, C.blue, 3.2, 'left');
    formula('scales read N = m (g ' + (c.down ? '−' : '+') + ' a) = m g_eff', 80);
    if (c.a != null && c.m) { const g2 = c.down ? g0 - c.a : g0 + c.a; note(`${c.mr} × ${sig(g2, 4)} ≈ ${Math.round(c.m * g2)} N instead of ${Math.round(c.m * g0)} N`, 91, C.ink, 3.2); }
    else note('accelerating up feels like stronger gravity', 91, C.soft, 3.1);
  });
  const tk = memo((s) => ({ a: got(s, /accelerates? (?:forwards )?at ([\d.]+) m\/s/), ar: raw(s, /accelerates? (?:forwards )?at ([\d.]+) m\/s/), L: got(s, /tank ([\d.]+) m long/), Lr: raw(s, /tank ([\d.]+) m long/) }));
  def('tank', /accelerating (tank|container)|in an accelerating tank|container accelerating|tanker lorry|tilts the surface|tan θ ?= ?a ?\/ ?g|tan theta equals a over g|∇p|pressure gradient balances|surfaces of constant pressure|vertical part of g_?eff|tilted surface|back wall|boat floating in that tank|less dense than the fluid moves|tank.s frame/, (t, s) => {
    const c = tk(s), a = c.a || 3, th = Math.atan(a / g0) * ph(t, 0.3, 2), x0 = 18, x1 = 82, yb = 70, ym = 48;
    line(4, 76, 96, 76, C.dim, 0.5); circ(28, 73, 3, '#111', C.ink, 0.5); circ(72, 73, 3, '#111', C.ink, 0.5);
    const sy = (x) => ym + (x - 50) * Math.tan(th);
    poly([[x0, sy(x0)], [x1, sy(x1)], [x1, yb], [x0, yb]], 'rgba(90,160,255,.3)');
    line(x0, sy(x0), x1, sy(x1), C.blue, 0.6); rect(x0, 30, x1 - x0, yb - 30, null, C.ink, 0.7);
    arrow(52, 20, 72, 20, C.green, 0.8, 1.8); text('a', 62, 16, C.green, 3.6, 'center', 600);
    const gx = 66, gy = 52; arrow(gx, gy, gx, gy + 12, C.soft, 0.5, 1.4); text('g', gx + 1.5, gy + 10, C.soft, 3, 'left');
    alpha(ph(t, 1.6, 2.4), () => { arrow(gx, gy, gx - 12 * Math.sin(th), gy + 12 * Math.cos(th), C.orange, 0.7, 1.6); text('g_eff', gx - 12 * Math.sin(th) - 1.5, gy + 14, C.orange, 3, 'right'); });
    if (/boat/.test(s)) { const bx = 44, by = sy(bx); at(bx, by, th, () => poly([[-5, -1], [5, -1], [3.5, 2], [-3.5, 2]], C.wood, C.ink, 0.3)); }
    if (/less dense|balloon/.test(s)) { const u = ph(t, 2.4, 4.4); circ(lerp(36, 74, u), 62, 1.6, C.yellow); text('lighter: moves forwards', 50, 34.5, C.yellow, 3); }
    formula('surface ⟂ g_eff:  tan θ = a / g', 85);
    if (c.a) note(`a = ${c.ar} m/s²: θ = ${sig(deg(Math.atan(c.a / g0)), 3)}°` + (c.L ? `, back ${(c.L * c.a / g0).toFixed(2)} m higher` : ''), 95, C.ink, 3.2);
    else note('the back stands higher: that extra depth pushes the water forwards', 95, C.soft, 3);
  });
  def('rotframe', /^(?!.*(liquid|bucket|water|fluid|barrier|mercury))(?=.*(centrifugal|coriolis|frame rotating|rotating frame|space station of radius|artificial gravity|direction of rotation|at the north pole))/, (t, s) => {
    const cx = 34, cy = 40, R = 24, w = 0.5, a = t * w;
    circ(cx, cy, R, 'rgba(255,255,255,.03)', C.ink, 0.8); for (let i = 0; i < 3; i++) line(cx, cy, cx + R * Math.cos(a + i * TAU / 3), cy + R * Math.sin(a + i * TAU / 3), C.faint, 0.4);
    arc(cx, cy, R + 4, -1.2, -0.3, C.soft, 0.4); arrow(cx + (R + 4) * Math.cos(-0.35), cy + (R + 4) * Math.sin(-0.35), cx + (R + 4) * Math.cos(-0.2), cy + (R + 4) * Math.sin(-0.2), C.soft, 0.4, 1.3); text('ω', cx + R + 6, cy - 12, C.soft, 3.4, 'left', 600);
    const pa = a + Math.PI / 2, px = cx + R * Math.cos(pa), py = cy + R * Math.sin(pa), ux = Math.cos(pa), uy = Math.sin(pa);
    line(px, py, px - ux * 7, py - uy * 7, C.ink, 0.8); circ(px - ux * 8.4, py - uy * 8.4, 1.4, null, C.ink, 0.6);
    arrow(px - ux * 3, py - uy * 3, px + ux * 6, py + uy * 6, C.orange, 0.7, 1.5);
    text('in the turning frame:', 80, 20, C.soft, 3); text('centrifugal m ω² r', 80, 27, C.orange, 3.2, 'center', 600); text('outwards', 80, 33, C.orange, 3);
    alpha(ph(t, 1.2, 1.8), () => { text('moving across it, also', 80, 44, C.soft, 3); text('Coriolis −2m ω × v', 80, 51, C.blue, 3.2, 'center', 600); text('sideways to v', 80, 57, C.blue, 3); });
    const q = cyc(t, 3), bx = cx - 12 + 22 * q, by = cy + 10 - 9 * q * q; path((c) => { c.moveTo(cx - 12, cy + 10); for (let u = 0; u <= q; u += 0.05) c.lineTo(cx - 12 + 22 * u, cy + 10 - 9 * u * u); }, 'rgba(127,180,255,.7)', 0.5); circ(bx, by, 1.2, C.blue);
    if (/space station|artificial gravity/.test(s)) { formula('artificial gravity = ω² R', 80); note('feet on the rim, head towards the axis', 91, C.soft, 3); }
    else { formula('only in a rotating frame: mω²r and −2mω × v', 80); note('at rest in the frame: centrifugal alone; moving: Coriolis too', 91, C.soft, 3); }
  });
  def('torque', /torque is the turning|τ ?= ?rf ?sin|rf sin θ|perpendicular distance from the axis to its line/, (t) => {
    const P0 = [20, 62], E = [66, 62], th = 1.0, u = [Math.cos(-th), Math.sin(-th)];
    rect(10, 66, 20, 3, C.faint); circ(P0[0], P0[1], 3.4, '#1a1a1d', C.ink, 0.6); circ(P0[0], P0[1], 0.9, C.ink); line(P0[0], P0[1], E[0], E[1], C.metal, 2.2);
    text('r', 44, 66.5, C.ink, 3.4, 'center', 600); text('axis', P0[0], 72.5, C.soft, 3);
    alpha(ph(t, 0.3, 1), () => { arrow(E[0], E[1], E[0] + 24 * u[0], E[1] + 24 * u[1], C.orange, 0.9, 2); text('F', E[0] + 26 * u[0] + 1, E[1] + 26 * u[1], C.orange, 3.6, 'left', 600); arc(E[0], E[1], 6, -th, 0, C.soft, 0.4); text('θ', E[0] + 8, E[1] - 3, C.soft, 3.2); });
    const d = (P0[0] - E[0]) * u[0] + (P0[1] - E[1]) * u[1], F = [E[0] + d * u[0], E[1] + d * u[1]];
    alpha(ph(t, 1.2, 2), () => { line(E[0], E[1], F[0], F[1], C.orange, 0.3, [1, 1]); line(P0[0], P0[1], F[0], F[1], C.green, 0.6, [1.2, 0.8]); text('r sin θ', (P0[0] + F[0]) / 2 - 2, (P0[1] + F[1]) / 2 - 2, C.green, 3.2, 'right', 600); });
    formula('τ = r F sin θ', 84); note('force × perpendicular distance from the axis to its line', 94, C.soft, 3);
  });
  const ps = memo((s) => ({ a: got(s, /accelerates? (?:forwards )?at ([\d.]+) m\/s/), ar: raw(s, /accelerates? (?:forwards )?at ([\d.]+) m\/s/) }));
  def('pseudo', /pseudo.?force|fictitious|non.?inertial|accelerat(ing|ed) frame|frame .{0,25}accelerat|g_?eff|g eff|effective gravity|plumb line|helium balloon|equivalence principle/, (t, s) => {
    const c = ps(s), A = Math.atan((c.a || 3.6) / g0), th = A * (1 - Math.exp(-t * 0.9) * Math.cos(t * 3));
    const gnd = 66, off = (0.5 * 6 * t * t) % 10;
    line(2, gnd, 98, gnd, C.dim, 0.5); for (let x = -off; x < 100; x += 10) line(x, gnd + 2, x + 4, gnd + 2, C.faint, 0.5);
    rect(20, 38, 52, 22, 'rgba(127,180,255,.08)', C.blue, 0.6, 3); rect(52, 41, 16, 8, 'rgba(255,255,255,.05)', C.faint, 0.4, 1);
    circ(30, 61, 4, '#111', C.ink, 0.6); circ(62, 61, 4, '#111', C.ink, 0.6);
    const sx = 40, sy = 39, L = 14, bx = sx - L * Math.sin(th), by = sy + L * Math.cos(th);
    line(sx, sy, bx, by, C.ink, 0.4); circ(bx, by, 1.8, C.orange);
    arrow(bx, by, bx, by + 9, C.blue, 0.6, 1.6); arrow(bx, by, bx - 7, by, C.orange, 0.6, 1.6);
    alpha(0.8, () => line(sx, sy, sx - 22 * Math.sin(A), sy + 22 * Math.cos(A), C.green, 0.4, [1, 1]));
    if (/balloon|buoyancy/.test(s)) { const hx = 58 + 8 * Math.sin(th), hy = 59 - 8 * Math.cos(th); line(58, 59, hx, hy, C.soft, 0.3); circ(hx, hy - 2, 2.4, 'rgba(255,154,213,.5)', C.pink, 0.4); text('balloon: forwards', 76, 34, C.pink, 3); }
    arrow(48, 30, 70, 30, C.green, 0.8, 2); text('a', 59, 26, C.green, 3.6, 'center', 600);
    text('mg', bx + 2.5, by + 8, C.blue, 3, 'left'); text('−ma', bx - 8, by - 3, C.orange, 3, 'right');
    note('in the car add a pseudo-force −ma to every body', 77, C.ink, 3.1);
    if (c.a) note(`a = ${c.ar} m/s²:  tan θ = a/g, θ = ${Math.round(deg(A))}°,  g_eff = ${sig(Math.hypot(g0, c.a), 4)} m/s²`, 86, C.ink, 3.1);
    else note('the plumb line hangs along g_eff, tilted back', 86, C.soft, 3);
  });

  /* ================= collisions ================= */
  const mn = (x) => String(x).replace(/^-/, '−');
  def('wallreb', /rebound(s|ing)? from a wall|m\(u ?\+ ?v\)|bounces? off a (stationary )?wall and/, (t) => {
    const W = 78, p = cyc(t, 3), e = 0.7;
    rect(W, 14, 4, 40, C.metal); for (let y = 16; y < 54; y += 4) line(W + 4, y, W + 7, y - 3, C.faint, 0.4);
    const x = p < 0.5 ? lerp(12, W - 3, p * 2) : lerp(W - 3, W - 3 - 50 * e, (p - 0.5) * 2);
    circ(x, 36, 3, C.orange);
    if (p < 0.5) { arrow(x, 27, x + 14, 27, C.orange, 0.7, 1.6); text('u', x + 7, 23, C.orange, 3.4, 'center', 600); }
    else { arrow(x, 27, x - 10, 27, C.blue, 0.7, 1.6); text('v', x - 5, 23, C.blue, 3.4, 'center', 600); }
    text('before: +m u', 28, 62, C.orange, 3.2); text('after: −m v', 70, 62, C.blue, 3.2);
    formula('Δp = m v − (−m u) = m(u + v)', 76); note('the direction reverses, so it is not m(v − u)', 89, C.soft, 3.1);
  });
  const bc = memo((s) => { const m = clean(s).match(/drop from ([\d.]+) m that rebounds to ([\d.]+) m/); return m ? { h1: val(m[1]), h2: val(m[2]), r1: m[1], r2: m[2] } : null; });
  def('bounce', /bounc(es|ing) on the floor|ball bouncing(?! back)|bouncing ball|rebound height|drop height|from heights|h rebound|drop from [\d.]+ m that rebounds/, (t, s) => {
    const c = bc(s), e = c ? Math.sqrt(c.h2 / c.h1) : 0.8, gnd = 72, H = 54, hs = [H, H * e * e, H * e ** 4, H * e ** 6], tf = (h) => 0.16 * Math.sqrt(h);
    let tt = t % (tf(H) + 2 * (tf(hs[1]) + tf(hs[2]) + tf(hs[3])) + 1), y = 0;
    if (tt < tf(H)) y = H * (1 - (tt / tf(H)) ** 2);
    else { tt -= tf(H); for (let i = 1; i < 4; i++) { const D = 2 * tf(hs[i]); if (tt < D) { const u = tt / D; y = 4 * hs[i] * u * (1 - u); break; } tt -= D; } }
    line(4, gnd, 96, gnd, C.dim, 0.6); circ(30, gnd - y - 2.4, 2.4, C.orange);
    line(20, gnd - H, 60, gnd - H, C.soft, 0.3, [1, 1]); line(20, gnd - hs[1], 60, gnd - hs[1], C.green, 0.4, [1, 1]);
    text(c ? `h = ${c.r1} m` : 'drop height h', 62, gnd - H, C.soft, 3.2, 'left'); text(c ? `rebound ${c.r2} m` : 'rebound e² h', 62, gnd - hs[1], C.green, 3.2, 'left');
    text('rebound speed = e × impact speed', 50, 8, C.ink, 3.1);
    formula(c ? `e = √(${c.r2} / ${c.r1}) = ${e.toFixed(2)}` : 'rebound height = e² × drop height', 83);
    note(c ? `not ${c.r2} / ${c.r1} = ${(c.h2 / c.h1).toFixed(2)}: e is a ratio of speeds` : 'e is a ratio of speeds, so the heights go as e²', 94, C.soft, 3.1);
  });
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), frac = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
  const cc = memo((s) => { const m = clean(s).match(/([\d.]+) kg \w+ hitting an? ([\d.]+) kg/); return { m1: m ? val(m[1]) : null, m2: m ? val(m[2]) : null, eq: /equal masses/.test(s), third: /u ?\/ ?3|two thirds of u|third of u/.test(s) }; });
  def('cmcircle', /circle of radius (v|u)|possible (final velocities|outcomes)|maximum deflection|deflected by at most|separate at 90|steepest line|only turns the velocities|use the circle/, (t, s) => {
    const c = cc(s), r21 = c.eq ? 1 : c.m1 ? c.m2 / c.m1 : 0.5, U = Math.min(66, 26 * (1 + r21) / r21, 80), V = U / (1 + r21), R = U * r21 / (1 + r21), ox = 12, oy = 50, cx = ox + V;
    line(ox, oy, ox + U, oy, C.faint, 0.3, [1, 1]); text('u', ox + U + 2, oy + 1, C.soft, 3, 'left');
    arc(cx, oy, R, 0, TAU, C.green, 0.5, [1.2, 1]);
    arrow(ox, oy, cx, oy, C.orange, 0.8, 1.6); text('V', (ox + cx) / 2, oy + 4.5, C.orange, 3.4, 'center', 600); circ(cx, oy, 0.8, C.orange);
    const a = 0.9 + 1.1 * Math.sin(t * 0.7), Px = cx + R * Math.cos(a), Py = oy - R * Math.sin(a);
    line(cx, oy, Px, Py, C.green, 0.5); text('v*', (cx + Px) / 2 + 2, (oy + Py) / 2, C.green, 3.2, 'left', 600);
    arrow(ox, oy, Px, Py, C.blue, 0.8, 1.6);
    if (c.eq) { const Qx = cx - R * Math.cos(a), Qy = oy + R * Math.sin(a); arrow(ox, oy, Qx, Qy, C.pink, 0.8, 1.6); text('90° between them', 50, 84, C.ink, 3.2); }
    else if (R < V) { const th = Math.asin(R / V), L = Math.sqrt(V * V - R * R) + 6; line(ox, oy, ox + L * Math.cos(th), oy - L * Math.sin(th), C.soft, 0.4, [1, 1]); arc(ox, oy, 9, -th, 0, C.soft, 0.4); text('θ max', ox + 11, oy - 3.5, C.soft, 3, 'left'); }
    text('every possible outcome lies on the circle', 50, 8, C.ink, 3.2);
    if (c.eq) formula('equal masses, one at rest: they separate at 90°', 92);
    else {
      formula('sin θ_max = v* / V = m₂ / m₁', 82);
      if (c.m1 && Number.isInteger(c.m1 * 10) && Number.isInteger(c.m2 * 10)) { const [a1, b1] = frac(Math.round(c.m1 * 10), Math.round((c.m1 + c.m2) * 10)), [a2, b2] = frac(Math.round(c.m2 * 10), Math.round((c.m1 + c.m2) * 10)); note(`V = ${a1}u/${b1}, v* = ${a2}u/${b2}: sin θ = ${sig(c.m2 / c.m1, 2)}, so θ ≤ ${Math.round(deg(Math.asin(Math.min(1, c.m2 / c.m1))))}°`, 93, C.ink, 3.2); }
      else if (c.third) note('V = 2u/3, v* = u/3: sin θ = ½, so θ ≤ 30°', 93, C.ink, 3.2);
      else note('a heavy body hitting a light one is only turned a little', 93, C.soft, 3);
    }
  });
  const ce = memo((s) => { const m = clean(s).match(/(\d[\d,]*) kg \w+ at ([\d.]+) m\/s runs into an identical/); if (!m) return null; const M = val(m[1]), u = val(m[2]); return { tot: 0.5 * M * u * u / 1000, av: 0.25 * M * u * u / 1000, mu: M / 2, ur: m[2] }; });
  def('cmenergy', /^(?!.*(bohr|astronomers|eth ?=|mpc|σmout))(?=.*(cross term|cm.frame energy|reduced mass|v_?rel ?²|v rel squared|energy available|available in a collision|two beams (collide )?head.on|beams collide head.on|fixed target|belongs to the centre of mass|locked up in (the )?moving|runs into an identical))/, (t, s) => {
    const c = ce(s), rel = /mev|gev|mpc|proton|relativ|particles? in an accelerator/.test(s), q = Math.min(1, cyc(t, 3) * 1.4);
    const row = (y, head, title) => {
      text(title, 4, y - 9, C.soft, 3, 'left');
      const xa = lerp(6, 24, q); circ(xa, y, 2.6, C.orange); arrow(xa + 3, y, xa + 9, y, C.orange, 0.5, 1.2);
      const xb = head ? lerp(48, 30, q) : 30; circ(xb, y, 2.6, C.blue); if (head) arrow(xb - 3, y, xb - 9, y, C.blue, 0.5, 1.2);
      const W = 38, av = head ? 1 : 0.5; rect(56, y - 2.5, W * av, 5, C.orange, null, 0, 1); if (!head) rect(56 + W * av, y - 2.5, W * (1 - av), 5, C.faint, null, 0, 1);
      text(head ? 'all available' : 'available', 56, y + 6, C.orange, 3, 'left'); if (!head) text('moves the CM', 94, y + 6, C.soft, 3, 'right');
    };
    row(24, false, 'one moving, one at rest'); row(56, true, 'head-on, equal and opposite');
    if (c) text(`${grp(c.tot)} kJ in all: ${grp(c.av)} kJ available`, 75, 14, C.ink, 3, 'center', 600);
    formula(rel ? 'only the energy in the CM frame can make new particles' : 'E_k = ½ M V² + ½ μ v_rel²', 78);
    note(c ? `μ = ${grp(c.mu)} kg:  ½ × ${grp(c.mu)} × ${c.ur}² = ${grp(c.av)} kJ` : 'the part that moves the centre of mass cannot be used up', 90, c ? C.ink : C.soft, 3.1);
  });
  const vm = memo((s) => { const m = clean(s).match(/at ([\d.]+) kg\/s onto a belt running at ([\d.]+) m\/s/); return m ? { q: val(m[1]), v: val(m[2]), qr: m[1], vr: m[2] } : null; });
  def('varmass', /^(?!.*(rocket|thrust|exhaust))(?=.*(dm ?\/ ?dt|dm over dt|added mass arrives|incoming mass|picked up by something moving|conveyor|sand (drops|falls)|leaking sand|stream of mass|picking up mass|delta m over delta t))/, (t, s) => {
    const c = vm(s), y = 50;
    rect(10, y, 80, 6, 'rgba(255,255,255,.05)', C.ink, 0.5, 3); circ(13, y + 3, 2.4, null, C.soft, 0.4); circ(87, y + 3, 2.4, null, C.soft, 0.4);
    for (let x = 14 + (t * 8) % 8; x < 86; x += 8) line(x, y, x + 2, y, C.soft, 0.4);
    poly([[26, 8], [42, 8], [36, 18], [32, 18]], 'rgba(200,149,90,.25)', C.wood, 0.5); text('dm/dt', 46, 12, C.wood, 3.2, 'left', 600);
    for (let i = 0; i < 7; i++) circ(34 + (i % 3 - 1) * 0.8, 18 + ((t * 30 + i * 4.6) % 31), 0.6, C.wood);
    for (let i = 0; i < 7; i++) circ(34 + ((t * 8 + i * 7.4) % 52), y - 1, 0.7, C.wood);
    arrow(58, 42, 74, 42, C.green, 0.7, 1.6); text('v', 66, 38, C.green, 3.4, 'center', 600);
    arrow(90, y + 3, 98, y + 3, C.orange, 0.8, 1.6); text('F', 94, y + 9, C.orange, 3.4, 'center', 600);
    formula('F = v dm/dt', 70);
    if (c) { note(`F = ${c.vr} × ${c.qr} = ${sig(c.v * c.q, 3)} N, power F v = ${sig(c.v * c.v * c.q, 3)} W`, 82, C.ink, 3.2); note(`the sand gains ½ v² dm/dt = ${sig(0.5 * c.v * c.v * c.q, 3)} W; the rest heats the belt`, 90, C.soft, 3.1); }
    else { note('use how fast the mass moves relative to the body as it joins', 82, C.soft, 3.1); note('half the motor’s work heats the belt while the sand slides up to speed', 90, C.soft, 3); }
  });
  def('firework', /firework|shell that bursts|bursts in mid.air/, (t) => {
    const q = t % 6, vx = 14, vy = 30, gg = 14, X = (u) => 8 + vx * u, Y = (u) => 74 - vy * u + 0.5 * gg * u * u, tb = vy / gg;
    line(2, 74, 98, 74, C.dim, 0.5);
    curve((x) => { const u = (x - 8) / vx; return Y(u); }, 8, X(2 * tb), C.green, 0.4, [1.2, 1]);
    if (q < tb) { circ(X(q), Y(q), 1.8, C.orange); }
    else {
      const tau = q - tb, rel = [[12, -6], [-12, 6], [-10, -8], [10, 8], [3, -14], [-3, 14]]; let landed = false;
      rel.forEach(([dx, dy]) => { const x = X(q) + dx * tau, y = Y(q) + dy * tau; if (y >= 74) { landed = true; return; } if (x > 0 && x < 100) circ(x, y, 1.3, C.orange); line(X(tb) + dx * Math.max(0, tau - 0.25), Y(tb + Math.max(0, tau - 0.25)) - (Y(tb + Math.max(0, tau - 0.25)) - Y(q)) + dy * Math.max(0, tau - 0.25), x, y, 'rgba(255,184,107,.3)', 0.3); });
      alpha(landed ? 0.35 : 1, () => { circ(X(q), Y(q), 1.6, null, C.green, 0.6); text('centre of mass', X(q) + 3, Y(q) - 3, C.green, 3, 'left'); });
    }
    formula('the centre of mass keeps to the same parabola', 86); note('until the first piece lands: then the ground pushes', 95, C.soft, 3);
  });
  const tr = memo((s) => { const a = clean(s).match(/([\d.]+) kg (\w+) at ([\d.]+) m\/s hits an? ([\d.]+) kg \w+ at rest, with e ?= ?([\d.]+)/); if (!a) return null; const m1 = val(a[1]), u = val(a[3]), m2 = val(a[4]), e = val(a[5]), V = m1 * u / (m1 + m2); return { a, e, u, V, sum: m1 + m2, v1: (1 + e) * V - e * u, v2: (1 + e) * V }; });
  def('cmframe', /cm frame|cm.frame|frame of the centre of mass|centre.of.mass frame|zero.momentum frame|restitution|reverse and scale|relative to the centre of mass|with e ?= ?0?\.\d|for e ?= ?[01]\b|separate at .{0,25}after approaching/, (t, s) => {
    const e = 0.6, r1 = 4, r2 = 3, m1 = 1, m2 = 1.8, p = cyc(t, 4);
    const d = p < 0.5 ? (0.5 - p) * 2 : (p - 0.5) * 2 * e;
    const x1 = 50 - r1 - d * 34 * (m2 / (m1 + m2)) * 2, x2 = 50 + r2 + d * 34 * (m1 / (m1 + m2)) * 2;
    line(50, 26, 50, 54, C.green, 0.4, [1, 1]); text('CM', 50, 23, C.green, 3, 'center', 600);
    line(4, 46, 96, 46, C.faint, 0.3); circ(x1, 40, r1, C.orange); circ(x2, 40, r2, C.blue);
    const sg = p < 0.5 ? 1 : -e, L1 = 12 * sg * (m2 / (m1 + m2)) * 2, L2 = -12 * sg * (m1 / (m1 + m2)) * 2;
    arrow(x1, 32, x1 + L1, 32, C.orange, 0.6, 1.6); arrow(x2, 32, x2 + L2, 32, C.blue, 0.6, 1.6);
    text('centre-of-mass frame: total momentum zero', 50, 9, C.ink, 3.2);
    text(p < 0.5 ? 'before: they close in' : 'after: each velocity reversed, × e', 50, 60, p < 0.5 ? C.soft : C.ink, 3.2);
    const c = tr(s);
    if (c) {
      const f1 = (v) => v.toFixed(1), A = c.a;
      formula('v = (1 + e)V − e u', 70);
      note(`V = (${A[1]} × ${A[3]}) ÷ ${f1(c.sum)} = ${f1(c.V)} m/s`, 80, C.ink, 3.2);
      note(`first: ${f1(1 + c.e)} × ${f1(c.V)} − ${A[5]} × ${A[3]} = ${mn(f1(c.v1))} m/s`, 87, C.ink, 3.2);
      note(`second: ${f1(1 + c.e)} × ${f1(c.V)} − ${A[5]} × 0 = ${f1(c.v2)} m/s`, 94, C.ink, 3.2);
      return;
    }
    formula('v = (1 + e)V − eu', 76); note('then add the CM velocity V back on', 89, C.soft, 3);
  });
  const bt = memo((s) => { const a = clean(s).match(/(\d+) kg person walks ([\d.]+) m .{0,40}?(\d+) kg boat/); return a ? { m: val(a[1]), d: val(a[2]), M: val(a[3]), a } : null; });
  def('cmass', /walks? .{0,60}boat|boat (slides|moves)|floating boat|boat.s mass|relative to the boat|cat jumping|astronaut pushing|centre of mass (of a system|does not (accelerate|move)|cannot move|stays)|r ?= ?σmr|σmr ?\/ ?m|mv equals σ|m dv over dt equals f ext|its velocity is the total momentum|internal forces cancel/, (t, s) => {
    const c = bt(s), m = c ? c.m : 70, M = c ? c.M : 140, f = m / (m + M), lab = c || !/\d/.test(s);
    const pr = 4 + 30 * loop(t, 3.5), xb = 22 - (pr - 4) * f, cm = (26 * m + 42 * M) / (m + M);
    rect(0, 56, 100, 20, 'rgba(90,160,255,.14)', null, 0, 0); line(0, 56, 100, 56, C.blue, 0.4);
    poly([[xb, 50], [xb + 40, 50], [xb + 36, 58], [xb + 4, 58]], C.wood, C.ink, 0.4);
    const px = xb + pr; circ(px, 34, 2, null, C.ink, 0.6); line(px, 36, px, 44, C.ink, 0.6); line(px, 44, px - 2.5, 50, C.ink, 0.6); line(px, 44, px + 2.5, 50, C.ink, 0.6); line(px - 3, 39, px + 3, 39, C.ink, 0.6);
    line(cm, 18, cm, 70, C.green, 0.5, [1.2, 1]); circ(cm, 48, 1.4, C.green); text('centre of mass', cm, 14, C.green, 3, 'center', 600);
    if (lab) { text((c ? c.a[1] : 70) + ' kg', px, 28, C.soft, 3); text((c ? c.a[3] : 140) + ' kg', xb + 20, 66, C.soft, 3); }
    note('the person walks forward, the boat slides back', 80, C.ink, 3.1);
    if (c) note(`boat: ${c.a[1]} × ${c.a[2]} ÷ ${m + M} = ${sig(m * c.d / (m + M), 2)} m back; person: ${sig(c.d * (1 - f), 2)} m forward`, 89, C.ink, 3.1);
    else note('no outside force: the centre of mass stays put', 89, C.soft, 3);
  });

  /* ================= rotation ================= */
  const swp = memo((s) => ({ L: got(s, /uniform ([\d.]+) m rod/), Lr: raw(s, /uniform ([\d.]+) m rod/), far: /far end/.test(s), near: /too near the hand/.test(s) }));
  def('sweetspot', /strike a free rod|impulse j\b|sweet spot|centre of percussion|no jolt|sting in your hands|handle is (jerked|shoved)|spin moves the rod backwards|where the two cancel|moves off at j|hammers, swords|striker of a bell|h \+ b equals/, (t, s) => {
    const c = swp(s), top = 10, Lp = 64, hx = 30, b = c.far ? 0.5 : c.near ? 0.08 : 1 / 6, q = t % 4.5;
    const vy = (y) => 1 + 12 * b * y;            // speed (in units of J/M) at y × L below the centre of mass
    const tau = Math.max(0, q - 1) * 5, X = (y) => hx + vy(y) * tau;
    const bx = q < 1 ? lerp(4, hx - 2, q) : null, sy = top + Lp * (0.5 + b);
    line(X(-0.5), top, X(0.5), top + Lp, C.wood, 2.2);
    circ(X(-0.5), top, 1.2, C.ink); text('hand', X(-0.5) - 3, top, C.soft, 3, 'right');
    circ(X(0), top + Lp / 2, 1.4, C.green); text('CM', X(0) - 3, top + Lp / 2, C.green, 3, 'right', 600);
    if (bx != null) { circ(bx, sy, 1.8, C.orange); } else { arrow(hx - 9, sy, hx - 2, sy, C.orange, 0.8, 1.6); text('J', hx - 10, sy - 3, C.orange, 3.4, 'center', 600); }
    if (q > 1) [-0.5, -0.25, 0, 0.25, 0.5].forEach((y) => { const v = vy(y); if (Math.abs(v) > 0.05) arrow(X(y) + 1.5 * Math.sign(v), top + Lp * (0.5 + y), X(y) + 1.5 * Math.sign(v) + v * 5, top + Lp * (0.5 + y), C.blue, 0.5, 1.2); });
    text(c.far ? 'hit at the far end:' : c.near ? 'hit too near the hand:' : 'hit at the sweet spot:', 72, 20, C.ink, 3.1);
    text(c.far ? 'the handle jerks back' : c.near ? 'the handle is shoved forwards' : 'the hand feels nothing', 72, 26.5, c.far || c.near ? C.red : C.green, 3.1);
    text('spin + shift', 72, 40, C.soft, 3); text('cancel at the hand', 72, 46, C.soft, 3);
    formula('b = I_cm / (M h)', 82);
    if (c.L) { const h = c.L / 2, bb = c.L * c.L / 12 / h; note(`h = ${sig(h, 2)} m:  b = (${c.Lr}² ÷ 12) ÷ ${sig(h, 2)} = ${sig(bb, 2)} m, so ${sig(h + bb, 2)} m from the hand`, 93, C.ink, 3.1); }
    else note('a uniform rod held at one end: two thirds of the way down', 93, C.soft, 3);
  });
  def('yoyo', /yo.?yo|string unwinds|string leaves|pulley (turning|adds)|a pulley adds|adds i ?\/ ?r ?²|a ?= ?2g ?\/ ?3/, (t, s) => {
    if (/pulley/.test(s) && !/yo.?yo/.test(s)) {
      const y = 36 + 22 * loop(t, 2.4), a = (y - 36) / 9;
      line(30, 6, 70, 6, C.soft, 0.5); line(50, 6, 50, 22, C.soft, 0.5); circ(50, 22, 9, 'rgba(255,255,255,.05)', C.ink, 0.6); for (let i = 0; i < 3; i++) line(50, 22, 50 + 9 * Math.cos(a + i * TAU / 3), 22 + 9 * Math.sin(a + i * TAU / 3), C.soft, 0.4);
      line(59, 22, 59, y, C.ink, 0.4); rect(55, y, 8, 8, C.blue, null, 0, 1); text('m', 59, y + 4, '#000', 3.2, 'center', 600);
      text('the turning pulley', 26, 40, C.soft, 3); text('also stores ½ I ω²', 26, 46, C.soft, 3);
      formula('effective mass m + I / r²', 76); note('a = m g / (m + I / r²)', 88, C.ink, 3.2); return;
    }
    const m = got(s, /mass (?:of )?([\d.]+) kg/), y = 26 + 36 * loop(t, 2.2), ang = (y - 26) / 3;
    line(14, 6, 46, 6, C.soft, 0.5); line(30, 6, 30, y, C.ink, 0.4);
    circ(33, y, 10, 'rgba(196,155,255,.18)', C.purple, 0.6); circ(33, y, 3, '#1a1a1d', C.ink, 0.5); for (let i = 0; i < 3; i++) line(33 + 3 * Math.cos(ang + i * TAU / 3), y + 3 * Math.sin(ang + i * TAU / 3), 33 + 10 * Math.cos(ang + i * TAU / 3), y + 10 * Math.sin(ang + i * TAU / 3), C.soft, 0.3);
    arrow(30, y - 2, 30, y - 11, C.orange, 0.7, 1.4); text('T', 27.5, y - 8, C.orange, 3.2, 'right', 600); arrow(33, y, 33, y + 14, C.blue, 0.7, 1.4); text('mg', 35, y + 12, C.blue, 3.2, 'left');
    [['mg − T = m a', C.ink], ['T r = ½ m r² α', C.purple], ['a = α r', C.soft]].forEach(([e, col], i) => alpha(ph(t, 0.4 + i * 0.5, 0.9 + i * 0.5), () => text(e, 54, 16 + i * 8, col, 3.4, 'left', 600)));
    alpha(ph(t, 2, 2.6), () => { text('a = 2g / 3 ≈ 6.54 m/s²', 54, 44, C.green, 3.3, 'left', 600); text(m ? `T = m g / 3 ≈ ${sig(m * g0 / 3, 2)} N` : 'T = m g / 3', 54, 52, C.green, 3.3, 'left', 600); });
    formula('the radius cancels: fat or thin, they fall together', 80); note('take torques about the centre of mass, never the moving string', 91, C.soft, 3);
  });
  const bs = memo((s) => ({ v0: got(s, /forwards at ([\d.]+) m\/s/), v0r: raw(s, /forwards at ([\d.]+) m\/s/), rim: got(s, /rim moves at ([\d.]+) m\/s/), rimr: raw(s, /rim moves at ([\d.]+) m\/s/), times: got(s, /([\d.]+) times the launch speed/), ball: /solid ball|k = 0\.4|snooker|stun/.test(s) }));
  def('backspin', /backspin|stun shot|stops dead|launched sliding|wrong spin|rubs on the ground|point on the ground|v ?= ?\(?v ?0? ?− ?kr|v 0 minus kr|mv 0r minus|kinetic friction μmg both|while it slides|choice of point/, (t, s) => {
    const c = bs(s), kk = c.ball ? 0.4 : 1, v0 = c.v0 || 3, rw = c.times ? c.times * v0 : (c.rim || 5), vf = (v0 - kk * rw) / (1 + kk);
    const q = t % 5.5, Ts = 1.6, sc = 8, R = 8, gnd = 64, x0 = 30;
    const xs = (u) => x0 + sc * (v0 * u + (vf - v0) * u * u / (2 * Ts)), x = q < Ts ? xs(q) : xs(Ts) + sc * vf * (q - Ts);
    const ws = (u) => sc * (-rw * u + (vf + rw) * u * u / (2 * Ts)) / R, ang = q < Ts ? ws(q) : ws(Ts) + sc * vf * (q - Ts) / R;
    const v = q < Ts ? v0 + (vf - v0) * q / Ts : vf;
    line(2, gnd, 98, gnd, C.dim, 0.5);
    if (c.ball) circ(x, gnd - R, R, 'rgba(255,184,107,.2)', C.orange, 0.6); else circ(x, gnd - R, R, null, C.orange, 1.2);
    for (let i = 0; i < 4; i++) line(x, gnd - R, x + R * Math.cos(ang + i * Math.PI / 2), gnd - R + R * Math.sin(ang + i * Math.PI / 2), C.soft, 0.35);
    if (Math.abs(v) > 0.05) arrow(x, gnd - R, x + v * 4, gnd - R, C.blue, 0.7, 1.4);
    if (q < Ts) { arc(x, gnd - R, R + 3, -2.4, -0.8, C.pink, 0.5); arrow(x - 2, gnd + 2, x - 10, gnd + 2, C.red, 0.6, 1.4); text('friction', x - 11, gnd + 5.5, C.red, 3, 'right'); text('backspin', x, gnd - R - 13, C.pink, 3); }
    else text(Math.abs(vf) < 0.05 ? 'stopped dead' : vf < 0 ? 'rolls back' : 'rolls on', x, gnd - R - 13, C.green, 3.2, 'center', 600);
    text(c.v0 ? `thrown at ${c.v0r} m/s` + (c.rim ? `, rim ${c.rimr} m/s the other way` : '') : 'thrown forwards with backspin', 50, 10, C.ink, 3.1);
    formula('v = (v₀ − k r ω₀) / (1 + k)', 77);
    if (c.v0 && c.rim) note(`hoop, k = 1:  (${c.v0r} − ${c.rimr}) ÷ 2 = ${mn(vf.toFixed(1))} m/s, so it rolls back`, 88, C.ink, 3.2);
    else if (c.times) note(`solid ball, k = 0.4: rim speed ${c.times} v₀ gives v = 0`, 88, C.ink, 3.2);
    else note('take angular momentum about a point on the ground: friction there has no torque', 88, C.soft, 3);
  });
  def('loop', /loop the loop|vertical loop|2\.7 ?r\b|square root of gr at the top/, (t) => {
    const R = 18, cx = 70, gnd = 80, cy = gnd - R, h = 2.7 * R, A = [8, gnd - h], Cn = [44, gnd], B = [cx, gnd];
    const bez = (u) => [(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * Cn[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * Cn[1] + u * u * B[1]];
    path((c) => { for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = bez(u); u ? c.lineTo(x, y) : c.moveTo(x, y); } c.lineTo(96, gnd); }, C.ink, 0.6);
    circ(cx, cy, R, null, C.ink, 0.6);
    line(6, gnd - 2.7 * R, 94, gnd - 2.7 * R, C.orange, 0.4, [1, 1]); line(6, gnd - 2.5 * R, 94, gnd - 2.5 * R, C.soft, 0.3, [1, 1]);
    text('2.7R: a rolling ball', 12, gnd - 2.7 * R - 3, C.orange, 3.1, 'left', 600); text('2.5R: a sliding bead', 92, gnd - 2.5 * R + 4, C.soft, 3, 'right');
    const q = t % 4.4; let P;
    if (q < 1.6) P = bez(ease(q / 1.6)); else { const w = Math.min(1, (q - 1.6) / 2.2), a = Math.PI / 2 - TAU * w; P = [cx + (R - 2) * Math.cos(a), cy + (R - 2) * Math.sin(a)]; }
    circ(P[0], P[1], 2, C.orange);
    note('at the top it still needs v² = gR', 8, C.ink, 3.1);
    formula('h − 2R = ½ R (1 + k);  k = 0.4 gives 2.7R', 92);
  });
  const rc = memo((s) => ({ h: got(s, /slope ([\d.]+) m high/), hr: raw(s, /slope ([\d.]+) m high/) }));
  def('race', /race four|rolling races?|sliding block reaches|reaches the bottom at|over 1 \+ k|\(1 ?\+ ?k\)|1 \+ k\b|k ?= ?i ?\/ ?mr|i ?\+ ?mr ?²|½ ?m ?\(1 ?\+|every moving part adds|multiplies the mass by 1/, (t, s) => {
    const c = rc(s), O = [['block', 0, '0', C.ink], ['solid ball', 0.4, '⅖', C.orange], ['cylinder', 0.5, '½', C.blue], ['hoop', 1, '1', C.green]], q = t % 5;
    O.forEach(([n, kk, ks, col], i) => {
      const y0 = 8 + i * 14, A = [6, y0], B = [54, y0 + 9], u = Math.min(1, (q / (1.8 * Math.sqrt(1 + kk))) ** 2), x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) - 2.2, an = Math.atan2(9, 48);
      line(A[0], A[1] + 0.6, B[0], B[1] + 0.6, C.faint, 0.5); line(B[0], B[1] + 0.6, 58, B[1] + 0.6, C.faint, 0.5);
      if (kk === 0) at(x, y, an, () => rect(-2.2, -2, 4.4, 4.2, col)); else { circ(x, y, 2.2, kk === 1 ? null : col, col, kk === 1 ? 0.8 : 0.3); const r = u * 48 / 2.2; line(x, y, x + 2.2 * Math.cos(r), y + 2.2 * Math.sin(r), kk === 1 ? col : '#000', 0.3); }
      text(n, 62, y0 + 3, col, 3.2, 'left', 600); text(c.h ? `${Math.sqrt(2 * g0 * c.h / (1 + kk)).toFixed(2)} m/s` : 'k = ' + ks, 96, y0 + 3, C.soft, 3.1, 'right');
    });
    formula('v = √(2gh / (1 + k)),   k = I / mr²', 70);
    note(c.h ? `from ${c.hr} m high, whatever the mass or size` : 'spin takes its share: the bigger k, the slower', 82, c.h ? C.ink : C.soft, 3.1);
    note('kinetic energy ½ m v² (1 + k)', 90, C.soft, 3);
  });
  const bw = memo((s) => ({ r: got(s, /radius ([\d.]+) cm rolling/), rr: raw(s, /radius ([\d.]+) cm rolling/), R: got(s, /bowl of radius ([\d.]+) cm/), Rr: raw(s, /bowl of radius ([\d.]+) cm/) }));
  def('bowl', /(rolling|rolls?)( without slipping)? inside a bowl|rolling in a bowl|5g ?\/ ?\(?7|7 ?\/ ?5 of the sliding|7\/5 of the sliding/, (t, s) => {
    const c = bw(s), cx = 50, cy = 8, R = 58, r = 7, a = Math.PI / 2 + 0.5 * Math.sin(t * 1.8), px = cx + (R - r) * Math.cos(a), py = cy + (R - r) * Math.sin(a);
    arc(cx, cy, R, Math.PI / 2 - 0.85, Math.PI / 2 + 0.85, C.ink, 0.8); arc(cx, cy, R - r, Math.PI / 2 - 0.7, Math.PI / 2 + 0.7, C.green, 0.4, [1.2, 1]);
    circ(px, py, r, 'rgba(255,184,107,.2)', C.orange, 0.6); const sp = -(R - r) / r * (a - Math.PI / 2); line(px, py, px + r * Math.cos(sp), py + r * Math.sin(sp), C.orange, 0.5);
    line(cx, cy, cx + R * Math.cos(Math.PI / 2 + 0.55), cy + R * Math.sin(Math.PI / 2 + 0.55), C.faint, 0.3, [1, 1]); text('R', cx - 14, cy + 30, C.soft, 3.2, 'center', 600); text('R − r', cx + 14, cy + 26, C.green, 3.2, 'center', 600); circ(cx, cy, 0.8, C.soft);
    text('its centre moves on a circle of radius R − r', 50, 74, C.ink, 3);
    formula('solid ball: ω² = 5g / 7(R − r)', 84);
    if (c.r && c.R) { const L = (c.R - c.r) / 100; note(`R − r = ${sig(L, 2)} m: rolling T = ${(TAU * Math.sqrt(7 * L / (5 * g0))).toFixed(2)} s, sliding bead ${(TAU * Math.sqrt(L / g0)).toFixed(2)} s`, 94, C.ink, 3.1); }
    else note('spin takes energy, so it swings more slowly than a sliding bead', 94, C.soft, 3);
  });
  const rx = memo((s) => ({ L: got(s, /([\d.]+) m rod of mass/), M: got(s, /rod of mass ([\d.]+) kg/) }));
  def('rodaxes', /four times as hard to spin|about its middle|quarter of the way in|7 ?\/ ?48|13 ?\/ ?48|between two axes|neither of which passes|go back to the centre.of.mass axis|go through the centre.of.mass axis/, (t, s) => {
    if (/quarter|48|two axes|neither|go back|go through/.test(s)) {
      line(14, 22, 86, 22, C.wood, 2.2); [[14, 'end', C.ink], [32, '¼ in', C.orange], [50, 'centre', C.green]].forEach(([x, n, col]) => { line(x, 14, x, 30, col, 0.4, [1, 1]); text(n, x, 11, col, 3, 'center', 600); });
      alpha(ph(t, 0.4, 1), () => { arc(23, 22, 9, Math.PI, TAU, C.red, 0.4, [1, 1]); });
      alpha(ph(t, 1, 1.6), () => { arc(32, 30, 18, 0.2, Math.PI - 0.2, C.green, 0.4); arc(41, 30, 9, Math.PI + 0.3, TAU - 0.3, C.green, 0.4); });
      text('end:  ML²/3', 50, 40, C.ink, 3.4, 'center', 600);
      alpha(ph(t, 0.6, 1.2), () => { fit('ML²/3 − M(L/4)² = 13ML²/48', 50, 48, C.red, 3.3, 'center', 500, 80); line(26, 48, 74, 48, C.red, 0.4); });
      alpha(ph(t, 1.4, 2), () => fit('✓  ML²/3 − M(L/2)² = ML²/12, the centre', 50, 57, C.green, 3.3, 'center', 500, 90));
      alpha(ph(t, 2.2, 2.8), () => fit('✓  ML²/12 + M(L/4)² = 7ML²/48', 50, 65, C.green, 3.3, 'center', 500, 90));
      formula('I = I_cm + M d²: always start from the centre of mass', 79); note('never jump straight between two axes that miss the centre', 90, C.soft, 3); return;
    }
    const c = rx(s), a1 = t * 1.6, a2 = t * 0.4;
    line(22 - 14 * Math.cos(a1), 34 - 14 * Math.sin(a1), 22 + 14 * Math.cos(a1), 34 + 14 * Math.sin(a1), C.wood, 1.8); circ(22, 34, 1.1, C.green);
    line(64, 34, 64 + 28 * Math.cos(a2), 34 + 28 * Math.sin(a2), C.wood, 1.8); circ(64, 34, 1.1, C.orange); arc(64, 34, 28, 0, TAU, C.faint, 0.3, [1, 1]);
    text('about the middle', 22, 66, C.green, 3.1); text('ML² / 12', 22, 72, C.green, 3.4, 'center', 600);
    text('about one end', 64, 66, C.orange, 3.1); text('ML² / 3', 64, 72, C.orange, 3.4, 'center', 600);
    if (c.L && c.M) { const I1 = c.M * c.L * c.L / 12; text(`${sig(I1, 2)} kg m²`, 22, 78, C.ink, 3.1); text(`${sig(4 * I1, 2)} kg m²`, 64, 78, C.ink, 3.1); }
    formula('four times as hard to spin about the end', 87); note('I_end = I_cm + M (L/2)²', 96, C.soft, 3);
  });
  const crd = memo((s) => { const m = got(s, /([\d.]+) kg lump/), v = got(s, /moving at ([\d.]+) m\/s/), d = got(s, /end of a ([\d.]+) m rod/); return m && v && d ? { L: m * v * d, a: [raw(s, /([\d.]+) kg lump/), raw(s, /moving at ([\d.]+) m\/s/), raw(s, /end of a ([\d.]+) m rod/)] } : null; });
  def('clayrod', /lump of clay|rod and clay|ball striking a pivoted rod|hits a pivoted rod|pivot (exerts|pushes)|sticks to a rotating|body sticks to|choosing the pivot/, (t, s) => {
    const c = crd(s), q = t % 5, hit = 1.2, P0 = [16, 46], L = 62, ang = q < hit ? 0 : -0.5 * (q - hit);
    const E = [P0[0] + L * Math.cos(ang), P0[1] + L * Math.sin(ang)];
    line(P0[0], P0[1], E[0], E[1], C.wood, 2); circ(P0[0], P0[1], 2, '#1a1a1d', C.ink, 0.6); text('pivot', P0[0], P0[1] + 6, C.soft, 3);
    if (q < hit) { const y = lerp(86, P0[1] + 2.4, q / hit); circ(P0[0] + L, y, 2.2, C.orange); arrow(P0[0] + L + 4, y + 3, P0[0] + L + 4, y - 5, C.orange, 0.6, 1.4); text('clay', P0[0] + L + 6, y, C.orange, 3, 'left'); }
    else { circ(E[0], E[1] + 2, 2.2, C.orange); arc(P0[0], P0[1], L * 0.6, -0.9, -0.15, C.soft, 0.4); }
    if (q > hit - 0.1 && q < hit + 0.6) { arrow(P0[0], P0[1] - 2, P0[0], P0[1] - 10, C.red, 0.7, 1.4); text('the pivot pushes', P0[0] + 2, P0[1] - 12, C.red, 3, 'left'); }
    line(P0[0], P0[1] + 10, P0[0] + L, P0[1] + 10, C.soft, 0.3, [1, 1]); text('d', P0[0] + L / 2, P0[1] + 13.5, C.soft, 3.2, 'center', 600);
    formula('about the pivot: m v d = (I_rod + m d²) ω', 78);
    note(c ? `the clay brings L = ${c.a[0]} × ${c.a[1]} × ${c.a[2]} = ${sig(c.L, 2)} kg m²/s` : 'linear momentum is not kept: the pivot pushes during the hit', 89, c ? C.ink : C.soft, 3.1);
  });
  def('linemom', /angular momentum of a particle|particle moving in a straight line has angular|mvr ?⊥|r ?× ?mv\b/, (t) => {
    const O = [30, 68], y = 26, x = 6 + 88 * cyc(t, 6);
    line(4, y, 96, y, C.faint, 0.4, [1.2, 1]); circ(O[0], O[1], 1.4, C.ink); text('O', O[0] - 3, O[1] + 2, C.soft, 3.2, 'right');
    line(O[0], O[1], O[0], y, C.green, 0.5, [1.2, 1]); text('r⊥', O[0] + 2, (O[1] + y) / 2, C.green, 3.4, 'left', 600);
    arrow(O[0], O[1], x, y + 1.6, C.orange, 0.6, 1.4); text('r', (O[0] + x) / 2 + 2, (O[1] + y) / 2 + 3, C.orange, 3.2, 'left', 600);
    circ(x, y, 1.8, C.blue); arrow(x + 2, y, x + 11, y, C.blue, 0.7, 1.4); text('m v', x + 6, y - 4, C.blue, 3.2, 'center', 600);
    formula('L = m v r⊥: the same all along the line', 84); note('a body moving straight still has angular momentum about O', 94, C.soft, 3);
  });
  const pp = memo((s) => (/metre rule swinging/.test(s) ? { T: TAU / Math.sqrt(g0 * 0.5 / (1 / 12 + 0.25)) } : null));
  def('physpend', /physical pendulum|compound pendulum|mgd over i|mgd ?\/ ?i|swinging (rod|ruler|bar)|pivoted a distance d|u ?= ?mgd|coordinate that is an angle|metre rule swinging|pivot inwards/, (t, s) => {
    const th = 0.45 * Math.sin(t * 2), px = 50, py = 12, L = 52, dx = Math.sin(th), dy = Math.cos(th);
    line(38, py, 62, py, C.soft, 0.5); circ(px, py, 1.2, C.ink);
    line(px, py, px + L * dx, py + L * dy, C.wood, 2.4);
    const cx = px + L / 2 * dx, cy = py + L / 2 * dy; circ(cx, cy, 1.6, C.green);
    line(px + 4 * dy, py - 4 * dx, cx + 4 * dy, cy - 4 * dx, C.orange, 0.4); text('d', (px + cx) / 2 + 6, (py + cy) / 2, C.orange, 3.4, 'center', 600);
    arrow(cx, cy, cx, cy + 10, C.blue, 0.6, 1.6); text('mg', cx + 3, cy + 9, C.blue, 3, 'left');
    formula('ω² = mgd / I', 80);
    const c = pp(s);
    if (c) note(`d = 0.50 m, I = m/12 + m(0.50)² = m/3: ω² = 1.5g, T = ${c.T.toFixed(2)} s`, 92, C.ink, 3.1);
    else note('I about the pivot: I_cm + md²', 92, C.soft, 3);
  });
  def('moi', /^(?!.*(thrown at|clears an obstacle|spoke|copper disc))(?=.*(moment of inertia|parallel axis|perpendicular axis|\bi ?= ?(m|σ|∑|½|i ?cm)|i equals (mr|i cm|σ)|hoop|solid sphere|hollow sphere|thin shell|stack of discs|set of rings|hard to spin|i z equals|ml ?(²|squared) ?\/ ?(3|12)|basketball|bicycle wheel))/, (t, s) => {
    const sh = [['hoop', 'MR²'], ['disc', '½MR²'], ['solid ball', '⅖MR²'], ['shell', '⅔MR²'], ['rod', 'ML²/12']], a = t * 1.6;
    const named = [/\b(hoops?|rings?|bicycle wheel)\b/, /\b(discs?|cylinders?|roller)\b/, /solid (sphere|ball)|(?<!hollow )\bspheres?\b/, /hollow sphere|thin shell|basketball/, /\brods?\b/].map((re, i) => [s.search(re), i]).filter(([at0]) => at0 >= 0).sort((x, y) => x[0] - y[0]);
    const on = named.length ? named[0][1] : Math.floor(t / 1.5) % 5;
    sh.forEach(([n, f], i) => {
      const x = 12 + i * 19, y = 30, r = 7.5, hi = i === on, col = hi ? C.orange : C.soft;
      if (i === 0) { circ(x, y, r, null, col, 0.9); circ(x + r * Math.cos(a), y + r * Math.sin(a), 1.1, col); }
      if (i === 1) { circ(x, y, r, hi ? 'rgba(255,184,107,.25)' : 'rgba(255,255,255,.06)', col, 0.5); line(x, y, x + r * Math.cos(a), y + r * Math.sin(a), col, 0.5); }
      if (i === 2 || i === 3) { circ(x, y, r, i === 2 ? (hi ? 'rgba(255,184,107,.2)' : 'rgba(255,255,255,.05)') : null, col, i === 3 ? 0.9 : 0.5); at(x, y, 0, () => { const g = k.ctx; g.strokeStyle = col; g.lineWidth = 0.35; g.beginPath(); g.ellipse(0, 0, r * Math.abs(Math.cos(a)), r, 0, 0, TAU); g.stroke(); }); }
      if (i === 4) { line(x - 8.5 * Math.cos(a), y - 8.5 * Math.sin(a), x + 8.5 * Math.cos(a), y + 8.5 * Math.sin(a), col, 1.2); circ(x, y, 0.9, C.ink); }
      text(n, x, 45, hi ? C.ink : C.soft, 3.1); text(f, x, 52, col, 3.4, 'center', 600);
    });
    if (/parallel axis/.test(s)) formula('I = I_cm + M d²', 70);
    else if (/perpendicular axis|i z equals/.test(s)) formula('I_z = I_x + I_y  (flat bodies only)', 70);
    else formula('I = Σ m r²', 70);
    note('mass further from the axis: harder to spin', 84, C.soft, 3);
  });
  def('rolling', /^(?!.*cycloid)(?=.*(roll(s|ing)? without slipping|rolling|v ?= ?ωr|v equals omega r|contact point|slips? as well|kinetic friction .{0,25}spin))/, (t) => {
    const R = 13, gnd = 68, x = 14 + 72 * cyc(t, 5), cy = gnd - R, ang = (x - 14) / R;
    line(2, gnd, 98, gnd, C.dim, 0.5);
    circ(x, cy, R, 'rgba(255,255,255,.04)', C.ink, 0.7);
    for (let i = 0; i < 4; i++) { const a = ang + i * Math.PI / 2; line(x, cy, x + R * Math.cos(a), cy + R * Math.sin(a), C.soft, 0.35); }
    arrow(x, cy - R, x + 16, cy - R, C.orange, 0.8, 1.8); text('2v', x + 18, cy - R, C.orange, 3.2, 'left', 600);
    arrow(x, cy, x + 8, cy, C.blue, 0.8, 1.8); text('v', x + 10, cy, C.blue, 3.2, 'left', 600);
    circ(x, gnd, 1.3, C.green); text('0', x, gnd + 4.5, C.green, 3.2, 'center', 600);
    formula('v = ωr', 82); note('the contact point is at rest for an instant', 94, C.soft, 3);
  });

  /* ================= orbits ================= */
  def('ueff', /effective potential|u_?eff|u eff|centrifugal barrier|barrier term|horizontal line at e|line is above the curve|line at the minimum|½ ?mr ?² ?θ̇|replace θ̇|perigee|apogee|turning point ṙ|quadratic in r whose|l squared over 2mr/, (t) => {
    const x0 = 10, y0 = 40, X = (r) => x0 + r * 20, Y = (u) => y0 - u * 20;
    const plot = (f, col, w, dash) => path((c) => { let on = false; for (let r = 0.3; r <= 4.25; r += 0.025) { const y = Y(f(r)); if (y < 6 || y > 78) { on = false; continue; } on ? c.lineTo(X(r), y) : c.moveTo(X(r), y); on = true; } }, col, w, dash);
    arrow(x0, 80, x0, 4, C.soft, 0.4, 1.6); arrow(x0, y0, 96, y0, C.soft, 0.4, 1.6); text('r', 96, y0 + 4, C.soft, 3, 'right'); text('U_eff', x0 + 2, 6, C.soft, 3, 'left');
    plot((r) => 1 / (r * r), 'rgba(255,184,107,.5)', 0.4, [1, 1]); plot((r) => -2 / r, 'rgba(127,180,255,.5)', 0.4, [1, 1]);
    plot((r) => 1 / (r * r) - 2 / r, C.ink, 0.9);
    text('barrier L²/2mr²', 24, 10, C.orange, 3, 'left'); text('−GMm/r', 26, 74, C.blue, 3, 'left');
    const hl = Math.floor(t / 2.5) % 3;
    alpha(hl === 0 ? 1 : 0.5, () => { line(X(0.47), Y(0.3), 92, Y(0.3), C.green, 0.6); text('open', 94, Y(0.3) - 2.5, C.green, 3, 'right'); });
    alpha(hl === 1 ? 1 : 0.5, () => { line(X(0.586), Y(-0.5), X(3.414), Y(-0.5), C.orange, 0.6); text('ellipse', X(3.414) + 2, Y(-0.5), C.orange, 3, 'left'); circ(X(2 - 1.414 * Math.cos(t * 1.4)), Y(-0.5), 1.2, C.orange); });
    alpha(hl === 2 ? 1 : 0.5, () => { line(X(0.75), Y(-1), X(1.3), Y(-1), C.pink, 0.6); circ(X(1), Y(-1), 1.2, C.pink); text('circle', X(1.3) + 2, Y(-1) + 1, C.pink, 3, 'left'); });
    formula('U_eff = L² / 2mr² − GMm / r', 86); note('the body can be only where its energy line is above the curve', 95, C.soft, 3);
  });
  const hm = memo((s) => ({ r1: got(s, /orbit at ([\d.]+) au/), r2: got(s, /mars at ([\d.]+) au/), r1r: raw(s, /orbit at ([\d.]+) au/), r2r: raw(s, /mars at ([\d.]+) au/), sp: [...clean(s).matchAll(/([\d.]+) km\/s/g)].map((m) => m[1]), days: raw(s, /about (\d+) days/), ahead: raw(s, /about (\d+)° ahead/), first: /first burn/.test(s), second: /second burn/.test(s) }));
  def('hohmann', /transfer (ellipse|orbit)|hohmann|two short burns|first burn|(?<!per )second burn|periapsis|apoapsis|trip (outwards|inwards)|launch windows?|meeting point|must already be about|mars covers/, (t, s) => {
    const c = hm(s), q = c.r1 && c.r2 ? c.r2 / c.r1 : 1.524, cx = 50, cy = 42, R1 = 17, R2 = R1 * q, a = (R1 + R2) / 2, b = Math.sqrt(R1 * R2), xc = cx + R1 - a, e = (a - R1) / a;
    const Tt = 3, w1 = Math.PI / Tt * Math.pow(a / R1, 1.5), w2 = w1 / Math.pow(q, 1.5), thM0 = Math.PI - w2 * Tt;
    circ(cx, cy, R1, null, 'rgba(127,180,255,.5)', 0.4); circ(cx, cy, R2, null, 'rgba(255,143,138,.5)', 0.4); circ(cx, cy, 2.6, C.yellow);
    const g = k.ctx; g.setLineDash([1, 1]); g.strokeStyle = C.faint; g.lineWidth = 0.3; g.beginPath(); g.ellipse(xc, cy, a, b, 0, 0, TAU); g.stroke(); g.setLineDash([]);
    path((cc) => { for (let E = 0; E <= Math.PI + 0.001; E += 0.05) { const x = xc + a * Math.cos(E), y = cy - b * Math.sin(E); E ? cc.lineTo(x, y) : cc.moveTo(x, y); } }, C.green, 0.6);
    const tau = cl((t % 6) - 0.5, 0, Tt), pos = (R, th) => [cx + R * Math.cos(th), cy - R * Math.sin(th)];
    let M = Math.PI * tau / Tt, E = M; for (let i = 0; i < 6; i++) E = M + e * Math.sin(E);
    circ(...pos(R1, w1 * tau), 1.6, C.blue); circ(...pos(R2, thM0 + w2 * tau), 1.6, C.red); circ(xc + a * Math.cos(E), cy - b * Math.sin(E), 1.1, C.ink);
    arrow(cx + R1, cy, cx + R1, cy - 8, C.orange, 0.6, 1.4); text('Δv₁', cx + R1 + 1.5, cy - 6, C.orange, 3.2, 'left', 600);
    arrow(cx - R2, cy, cx - R2, cy + 8, C.orange, 0.6, 1.4); text('Δv₂', cx - R2 - 1.5, cy + 7, C.orange, 3.2, 'right', 600);
    if (c.first && c.sp.length >= 2) text(`${c.sp[0]} → ${c.sp[1]} km/s`, cx + R1 + 1, cy + 5, C.orange, 3, 'left');
    if (c.second && c.sp.length >= 2) text(`${c.sp[0]} → ${c.sp[1]} km/s`, cx - R2 - 1, cy - 5, C.orange, 3, 'right');
    if (c.days) text(`coast: ${c.days} days`, xc, cy - b - 3, C.green, 3);
    if (c.ahead) { const [mx, my] = pos(R2, thM0); text(`Mars ${c.ahead}° ahead at launch`, mx + 2, my - 3, C.red, 3, 'left'); }
    text('Earth', cx + R1 - 2, cy + 3.5, C.blue, 3, 'right');
    formula(c.r1 && c.r2 ? `a = (${c.r1r} + ${c.r2r}) / 2 = ${sig((c.r1 + c.r2) / 2, 4)} AU` : 'transfer ellipse: a = (r₁ + r₂) / 2', 84);
    note('one burn at each end; coast for half the ellipse’s period', 94, C.soft, 3);
  });
  def('binary', /orbit their centre of mass|both (stars|bodies) (move|orbit)|second star|binary|r₁ ?\/ ?r₂ ?= ?m|m ?1 ?r ?1 equals|m₁ ?r₁ ?= ?m₂|separation of the two bodies|one.body problem|central mass m|period depends on the total mass|orbit a point|circles a point|moves round that point|kind of wobble/, (t) => {
    const cx = 50, cy = 36, r1 = 7, r2 = 21, a = t * 0.9;
    circ(cx, cy, r1, null, C.faint, 0.4); circ(cx, cy, r2, null, C.faint, 0.4);
    const b1 = [cx - r1 * Math.cos(a), cy + r1 * Math.sin(a)], b2 = [cx + r2 * Math.cos(a), cy - r2 * Math.sin(a)];
    line(b1[0], b1[1], b2[0], b2[1], C.soft, 0.3, [1, 1]); circ(...b1, 4.2, C.orange); circ(...b2, 2, C.blue);
    line(cx - 1.6, cy, cx + 1.6, cy, C.green, 0.6); line(cx, cy - 1.6, cx, cy + 1.6, C.green, 0.6); text('CM', cx + 2, cy + 3.5, C.green, 3, 'left', 600);
    text('m₁', b1[0], b1[1] - 6, C.orange, 3.2, 'center', 600); text('m₂', b2[0], b2[1] - 4.5, C.blue, 3.2, 'center', 600);
    formula('m₁ r₁ = m₂ r₂', 68); note('T² = 4π² a³ / G(m₁ + m₂),  a = r₁ + r₂', 80, C.ink, 3.2); note('a is the full separation, and both masses count', 90, C.soft, 3);
  });
  def('kepler', /^(?!.*mirror)(?=.*(kepler|ellipse|semi.major|equal areas|perihelion|aphelion|eccentric|sweeps? (out )?equal|da over dt|vis.viva|area swept|nearest and furthest))/, (t, s) => {
    const a = 34, b = 24, c0 = Math.sqrt(a * a - b * b), e = c0 / a, cx = 46, cy = 40, sx = cx + c0;
    const pos = (M) => { let E = M; for (let i = 0; i < 8; i++) E = M + e * Math.sin(E); return [cx + a * Math.cos(E), cy + b * Math.sin(E)]; };
    const g = k.ctx; g.strokeStyle = C.faint; g.lineWidth = 0.4; g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, TAU); g.stroke();
    circ(sx, cy, 3, C.yellow); const [px, py] = pos(t * TAU / 7); circ(px, py, 1.8, C.blue); line(sx, cy, px, py, C.soft, 0.3);
    if (/semi.major|nearest and furthest|furthest distance|r_?p ?\+|perihelion|aphelion/.test(s)) {
      line(sx, cy, cx + a, cy, C.orange, 0.6); text('r_p', (sx + cx + a) / 2, cy + 4, C.orange, 3.2, 'center', 600);
      line(cx - a, cy, sx, cy, C.blue, 0.4, [1, 1]); text('r_a', (cx - a + sx) / 2, cy + 4, C.blue, 3.2, 'center', 600);
      line(cx - a, cy - b - 3, cx + a, cy - b - 3, C.green, 0.4); text('2a', cx, cy - b - 5.5, C.green, 3.2, 'center', 600);
      text('a = (r_p + r_a) / 2', 50, 75, C.ink, 3.4, 'center', 600); text('fastest at r_p, slowest at r_a', 50, 82, C.soft, 3);
    } else {
      [[0, C.orange], [Math.PI, C.blue]].forEach(([M0, col]) => { const pts = [[sx, cy]]; for (let i = 0; i <= 12; i++) pts.push(pos(M0 - 0.35 + 0.7 * i / 12)); alpha(0.35, () => poly(pts, col)); });
      text('equal times, equal areas', 50, 74, C.ink, 3.4, 'center', 600); text('fastest when closest', 50, 81, C.soft, 3);
    }
    formula('T² ∝ a³', 91);
  });
  def('angmom', /^(?!.*(bohr|de broglie))(?=.*(angular momentum|l ?= ?iω|\biω\b|i omega|skater pulling|spins? faster|\barms? in\b|conserv(ed|ation of) angular))/, (t) => {
    const Lx = lerp(22, 7, loop(t, 2.5)), I = (L) => 6 + 0.12 * L * L, w0 = 1.2, I0 = I(22);
    let ang = 0; for (let tt = 0; tt < t; tt += 0.04) { const L = lerp(22, 7, loop(tt, 2.5)); ang += w0 * I0 / I(L) * 0.04; }
    const w = w0 * I0 / I(Lx), cx = 50, cy = 38;
    arc(cx, cy, 28, ang - 1.2, ang - 0.2, C.faint, 0.5);
    line(cx - Lx * Math.cos(ang), cy - Lx * Math.sin(ang), cx + Lx * Math.cos(ang), cy + Lx * Math.sin(ang), C.ink, 0.9);
    circ(cx + Lx * Math.cos(ang), cy + Lx * Math.sin(ang), 1.6, C.orange); circ(cx - Lx * Math.cos(ang), cy - Lx * Math.sin(ang), 1.6, C.orange);
    circ(cx, cy, 4.2, '#1a1a1d', C.ink, 0.6);
    text('seen from above', 50, 6, C.soft, 3);
    rect(20, 71, 60 * cl(w / (w0 * 5)), 3, C.orange, null, 0, 1); text('spin', 82, 72.5, C.orange, 3, 'left', 600);
    formula('L = I ω stays the same', 85); note('arms in: smaller I, faster spin', 96, C.soft, 3);
  });

  /* ================= oscillations ================= */
  const pc = (x, n) => (x * 100).toFixed(n || 0) + '%';
  const r2 = (v, n) => { const m = Math.pow(10, Math.floor(Math.log10(Math.abs(v))) - n + 1); return Math.round(v / m) * m; };
  def('potwell', /^(?!.*(u′ ?\+ ?v|u′v|u′ \+ v|velocit))(?=.*(potential energy u\b|u\(x\)|u′|u″|u'|u''|bottom of (the|a) (well|potential)|small.oscillation|equilibrium is where|stable equilibri|unstable (equilibri|point|position)|higher powers|a half kx|½kx²|½ ?k ?x ?squared|well shaped like|pencil balanced))/, (t, s) => {
    s = clean(s);
    const hill = /pencil|negative|unstable/.test(s) && !/stable equilibria have/.test(s), quart = /x⁴|shaped like x/.test(s);
    const x0 = 50, y0 = hill ? 30 : 60;
    const u = hill ? (x) => -0.018 * (x - x0) ** 2 : quart ? (x) => 0.0000045 * (x - x0) ** 4 : (x) => { const d = x - x0; return 0.018 * d * d - 0.00022 * d * d * d; };
    axes(8, 70, 86, 62, 'x', 'U(x)');
    curve((x) => y0 - u(x), 12, 90, C.blue, 0.9);
    if (hill) {
      const q = cyc(t, 3), bx = x0 + 1.2 * (Math.exp(q * 3.4) - 1); circ(bx, y0 - u(bx) - 1.8, 1.8, C.orange);
      text('U″ < 0: a tiny tilt grows', 50, 46, C.red, 3.2); formula('unstable: no oscillation', 82); note('stable needs U″ > 0', 94, C.soft, 3); return;
    }
    const A = quart ? 12 + 10 * loop(t, 4) : 12, bx = x0 + A * Math.sin(t * (quart ? 0.9 + A / 14 : 2.2)); circ(bx, y0 - u(bx) - 1.8, 1.8, C.orange);
    if (quart) { text('U = cx⁴: U″ = 0 at the bottom', 50, 22, C.green, 3.1); formula('period changes with amplitude', 82); note('so not simple harmonic', 94, C.soft, 3); return; }
    alpha(ph(t, 1, 2), () => curve((x) => y0 - 0.018 * (x - x0) ** 2, 30, 70, C.green, 0.6, [1.2, 1]));
    alpha(ph(t, 1, 2), () => text('near the bottom: ½Kx²', 55, 22, C.green, 3, 'left'));
    line(x0, y0, x0, 72, C.faint, 0.3, [1, 1]); text('x₀: U′ = 0', x0, 75, C.soft, 2.9);
    formula(/½mẋ/.test(s) ? 'ω² = K / M' : 'ω² = U″(x₀) / m', 84); note('any well, small swings: simple harmonic', 95, C.soft, 3);
  });
  def('coupled', /energy flows completely to the other|passes completely to the other|join two [\d.]+ m pendulums|weaker the spring|exciting one oscillator alone|x a equals acos|x b equals asin/, (t, s) => {
    s = clean(s);
    const ph1 = t * 7, slow = t * 0.55, aA = Math.cos(slow), aB = Math.sin(slow);
    line(14, 12, 86, 12, C.soft, 0.8);
    [[32, aA, C.blue, 'A'], [68, aB, C.orange, 'B']].forEach(([x, a, col, n]) => { const th = 0.32 * a * Math.cos(ph1), bx = x + 34 * Math.sin(th), by = 12 + 34 * Math.cos(th); line(x, 12, bx, by, C.ink, 0.4); circ(bx, by, 3, col); text(n, x, 8, col, 3.2, 'center', 600); });
    spring(32 + 34 * Math.sin(0.32 * aA * Math.cos(ph1)) * 0.5 + 0, 68 + 34 * Math.sin(0.32 * aB * Math.cos(ph1)) * 0.5, 29, 5, C.soft);
    rect(20, 54, 26 * aA * aA, 3, C.blue, null, 0, 1); rect(56, 54, 26 * aB * aB, 3, C.orange, null, 0, 1); text('energy', 50, 61, C.soft, 2.9);
    const L = got(s, /two ([\d.]+) m pendulums/), q = got(s, /2k ?\/ ?m ?= ?([\d.]+)/);
    if (L && q) { const w1 = Math.sqrt(g0 / L), w2 = Math.sqrt(w1 * w1 + q); note(`ω₁ = √(g/L) = ${w1.toFixed(3)},  ω₂ = √(ω₁² + 2k/m) = ${w2.toFixed(3)} rad/s`, 70, C.ink, 3); formula(`hand-over time π/Δω ≈ ${Math.round(Math.PI / (w2 - w1))} s`, 84); return; }
    note('the swing passes from A to B and back again', 72, C.ink, 3.1);
    formula('all the energy moves across in π / Δω', 86);
    if (/weaker/.test(s)) note('weaker spring: smaller Δω, slower hand-over', 96, C.soft, 3);
  });
  def('modes', /normal modes?|coupled|symmetric mode|antisymmetric|in each mode|every part moves at the same frequency/, (t, s) => {
    s = clean(s);
    const want = /antisymmetric|opposite mode|stretches it by twice/.test(s) ? 1 : /symmetric mode|in.step mode/.test(s) ? 0 : -1;
    const anti = want < 0 ? Math.floor(t / 5) % 2 === 1 : want === 1, w = anti ? 3.2 : 1.9, A = 4.5, d = A * Math.sin(t * w);
    const x1 = 34 + d, x2 = 66 + (anti ? -d : d), y = 36;
    rect(4, 26, 3, 20, C.faint); rect(93, 26, 3, 20, C.faint);
    spring(7, x1 - 4, y, 5); spring(x1 + 4, x2 - 4, y, 4, anti ? C.orange : C.soft); spring(x2 + 4, 93, y, 5);
    rect(x1 - 4, y - 4, 8, 8, C.blue, null, 0, 1); rect(x2 - 4, y - 4, 8, 8, C.blue, null, 0, 1);
    text(anti ? 'opposite: the middle spring stretches by 2x' : 'in step: middle spring never stretched', 50, 56, anti ? C.orange : C.green, 3.1);
    text(anti ? 'mode 2' : 'mode 1', 50, 14, C.ink, 3.6, 'center', 600);
    if (anti) formula('ω₂² = ω₁² + 2k / m', 76); else note('any motion is a mix of the normal modes', 76, C.ink, 3.1);
    note('in each mode every part shares one frequency', 88, C.soft, 3);
  });

  /* ================= fluids ================= */
  let flowT = null;
  const hOf = (x) => x < 36 ? 24 : x < 48 ? lerp(24, 10, (x - 36) / 12) : x < 66 ? 10 : x < 78 ? lerp(10, 24, (x - 66) / 12) : 24;
  def('bernoulli', /bernoulli|venturi|continuity|\bav ?= ?const|a₁v₁|a 1v 1|what flows into a section|fast.moving liquid is at lower|narrow(ing|er) (pipe|part|section)|flow speeds up|streamlines?|torricelli|empty a tank|√ ?\(?2gh|root 2gh|pressure drop at a narrowing|last quarter of the depth|real jets narrow/, (t, s) => {
    s = clean(s);
    if (/tank|torricelli|2gh|drain|jets? narrow/.test(s)) {
      const h = lerp(46, 18, loop(t, 4)), top = 70 - h;
      rect(14, 20, 30, 50, null, C.ink, 0.6); rect(14.3, top, 29.4, 70 - top - 0.3, 'rgba(90,160,255,.3)');
      const v = Math.sqrt(h) * 2.4; curve((x) => 66 + (x - 44) * (x - 44) / (v * v) * 6, 44, 44 + v * 3.2, C.blue, 0.9);
      line(48, top, 48, 66, C.orange, 0.4, [1, 1]); text('h', 51, (top + 66) / 2, C.orange, 3.4, 'left', 600);
      const H = got(s, /tank ([\d.]+) m deep/);
      if (H) { note(`h = ${raw(s, /tank ([\d.]+) m deep/)} m:  v = √(2 × ${g0} × ${raw(s, /tank ([\d.]+) m deep/)}) ≈ ${Math.sqrt(2 * g0 * H).toFixed(1)} m/s`, 80, C.ink, 3.1); formula('time to empty ∝ √(depth)', 91); return; }
      formula('v = √(2gh)', 84);
      note(/last quarter/.test(s) ? 'time ∝ √h: the last quarter takes half the time' : /jets? narrow/.test(s) ? 'the jet narrows: real flow ≈ 60% of a√(2gh)' : 'as h falls the jet slows, so the tank empties ever slower', 95, C.soft, 2.9); return;
    }
    if (!flowT) { flowT = [0]; for (let x = 6; x < 94; x += 0.5) flowT.push(flowT[flowT.length - 1] + 0.5 * hOf(x + 0.25) / 24); }
    const total = flowT[flowT.length - 1], cy = 48;
    path((c) => { for (let x = 6; x <= 94; x += 1) { const y = cy - hOf(x) / 2; x === 6 ? c.moveTo(x, y) : c.lineTo(x, y); } }, C.ink, 0.6);
    path((c) => { for (let x = 6; x <= 94; x += 1) { const y = cy + hOf(x) / 2; x === 6 ? c.moveTo(x, y) : c.lineTo(x, y); } }, C.ink, 0.6);
    for (let i = 0; i < 24; i++) {
      const tt = ((t * 12 + i * total / 24) % total), j = flowT.findIndex((v) => v >= tt), x = 6 + Math.max(0, j) * 0.5, lane = (i % 3 - 1) * 0.3;
      circ(x, cy + lane * hOf(x), 0.7, C.blue);
    }
    [[20, 24], [57, 10]].forEach(([x, hh]) => { const col = hh > 20 ? 26 : 12; rect(x - 2, cy - hh / 2 - 34, 4, 34, null, C.faint, 0.4); rect(x - 1.7, cy - hh / 2 - col, 3.4, col, 'rgba(90,160,255,.4)'); });
    const v1 = got(s, /at ([\d.]+) m\/s in a pipe/), d1 = got(s, /pipe ([\d.]+) cm across/), d2 = got(s, /throat ([\d.]+) cm across/);
    if (v1 && d1 && d2) {
      const v2 = v1 * (d1 / d2) ** 2, dp = 0.5 * 1000 * (v2 * v2 - v1 * v1);
      text(`${raw(s, /at ([\d.]+) m\/s in a pipe/)} m/s`, 20, 72, C.soft, 3); text(`${v2.toFixed(1)} m/s`, 57, 64, C.orange, 3);
      note(`area × ${(d2 / d1) ** 2 === 0.25 ? '¼' : ((d2 / d1) ** 2).toFixed(2)}, speed × ${((d1 / d2) ** 2).toFixed(0)}:  Δp = ½ρ(v₂² − v₁²) ≈ ${(dp / 1000).toFixed(1)} kPa`, 82, C.ink, 3); formula('A₁v₁ = A₂v₂', 92); return;
    }
    text('slow: high pressure', 20, 72, C.soft, 2.9); text('fast: low pressure', 57, 64, C.orange, 2.9);
    formula(/a₁v₁|a 1v 1 equals a 2v 2,|flows into a section/.test(s) && !/rho/.test(s) ? 'A₁v₁ = A₂v₂' : 'p + ½ρv² + ρgh = constant', 84);
  });
  def('bubble', /soap bubble|bubble with two surfaces|two surfaces, so|4 ?γ ?\/ ?r|4 gamma over r|cut a drop in half|2πrγ|tension γ per unit length|γ is 0\.072|delta p equals 2 gamma over r/, (t, s) => {
    s = clean(s);
    if (/join|tube and the small/.test(s)) {
      const q = loop(t, 5), r1 = lerp(9, 4, q), r2 = lerp(13, 14.4, q);
      circ(26, 40, r1, 'rgba(196,155,255,.12)', C.purple, 0.6); circ(72, 40, r2, 'rgba(196,155,255,.12)', C.purple, 0.6);
      line(26 + r1, 39, 72 - r2, 39, C.soft, 0.5); line(26 + r1, 41, 72 - r2, 41, C.soft, 0.5); arrow(40, 34, 52, 34, C.orange, 0.5, 1.4);
      text('small r: higher pressure', 26, 62, C.orange, 3); text('grows', 72, 62, C.soft, 3);
      formula('Δp = 4γ / r: smaller r, bigger Δp', 82); note('the small bubble empties into the big one', 94, C.soft, 3); return;
    }
    const cx = 50, cy = 36, R = 18;
    arc(cx, cy, R, Math.PI, TAU, C.blue, 0.7); arc(cx, cy, R, 0, Math.PI, 'rgba(127,180,255,.3)', 0.5, [1, 1]);
    line(cx - R, cy, cx + R, cy, C.soft, 0.4, [1, 1]);
    alpha(ph(t, 0.4, 1.2), () => { arrow(cx - R, cy - 1, cx - R, cy + 7, C.orange, 0.6, 1.4); arrow(cx + R, cy - 1, cx + R, cy + 7, C.orange, 0.6, 1.4); text('γ pulls on the rim: 2πrγ', cx, cy + 12, C.orange, 3); });
    alpha(ph(t, 1.2, 2), () => { for (let i = -2; i <= 2; i++) arrow(cx + i * 6, cy + 3, cx + i * 6, cy - 5, C.green, 0.5, 1.3); text('pressure on the cut: πr²Δp', cx, cy - R - 4, C.green, 3); });
    const g = got(s, /γ (?:is |about )*([\d.]+) n\/m/), m = clean(s).match(/(?:radius|radius of) ([\d.]+) ?(mm|cm)|([\d.]+) ?(mm|cm) in radius/);
    const two = /bubble|two surfaces|soap/.test(s) && !/drop of radius/.test(s);
    if (g && m) {
      const rr = parseFloat(m[1] || m[3]) * ((m[2] || m[4]) === 'cm' ? 0.01 : 0.001), dp = (two ? 4 : 2) * g / rr;
      note(`${two ? '4' : '2'}γ / r = ${two ? 4 : 2} × ${raw(s, /γ (?:is |about )*([\d.]+) n\/m/)} ÷ ${rr.toFixed(4).replace(/0+$/, '')} m ≈ ${sig(dp, 2)} Pa`, 70, C.ink, 3.1);
      const rt = got(s, /tube of radius ([\d.]+) mm/);
      if (rt) note(`tube r = ${raw(s, /tube of radius ([\d.]+) mm/)} mm: h = 2γ / ρgr ≈ ${(200 * g / (1000 * g0 * rt * 1e-3)).toFixed(1)} cm`, 79, C.blue, 3.1);
    }
    formula(two ? 'bubble, two surfaces: Δp = 4γ / r' : 'Δp = 2γ / r  (bubble: 4γ / r)', 90);
  });
  def('surftens', /surface tension|capillar|meniscus|contact angle|surface energy|fewer neighbours|creating surface|needle can rest/, (t) => {
    rect(6, 58, 52, 26, 'rgba(90,160,255,.22)', null, 0, 0); line(6, 58, 58, 58, C.blue, 0.4); rect(6, 58, 52, 26, null, C.ink, 0.4);
    [[16, 6, 14], [32, 4, 21], [46, 2.4, 35]].forEach(([x, w, h], i) => { const hh = h * ph(t, 0.3 + i * 0.3, 2 + i * 0.3); rect(x - w / 2, 22, w, 50, null, C.ink, 0.4); rect(x - w / 2 + 0.3, 58 - hh, w - 0.6, hh + 13, 'rgba(90,160,255,.4)'); arc(x, 58 - hh + w / 2, w / 2, Math.PI, 0, C.blue, 0.4); });
    text('narrower tube: higher rise', 32, 16, C.ink, 3);
    circ(80, 44, 11, 'rgba(90,160,255,.2)', C.blue, 0.5);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; arrow(80 + 11 * Math.cos(a), 44 + 11 * Math.sin(a), 80 + 6 * Math.cos(a), 44 + 6 * Math.sin(a), C.orange, 0.4, 1.2); }
    text('surface pulled in', 80, 61, C.orange, 2.9);
    formula('h = 2γ cos θ / ρgr', 90);
  });
  def('rotfluid', /spin(ning)? (a )?bucket|rotating (fluid|bucket|liquid|water)|liquid turning|paraboloid|spinning mercury|liquid mirror|omega squaredr squared over 2g|ω ?² ?r ?² ?\/ ?2g|½ρω²r²|free surface is at right angles|equal drop and rise/, (t, s) => {
    s = clean(s);
    const d = 9 * ph(t, 0.3, 2.6), f = (x) => 50 + d - 2 * d * ((x - 50) / 24.7) ** 2;
    rect(25, 24, 50, 56, null, C.ink, 0.7);
    path((c) => { c.moveTo(25.3, 79.7); for (let x = 25.3; x <= 74.7; x += 1) c.lineTo(x, f(x)); c.lineTo(74.7, 79.7); c.closePath(); c.fillStyle = 'rgba(90,160,255,.3)'; c.fill(); }, C.blue, 0.4);
    line(50, 18, 50, 84, C.faint, 0.3, [1, 1]); line(25, 50, 75, 50, C.faint, 0.3, [1, 1]);
    const g = k.ctx; g.strokeStyle = C.orange; g.lineWidth = 0.5; g.beginPath(); g.ellipse(50, 18, 10, 2.4, 0, 0.3, Math.PI * 1.7); g.stroke();
    const a = t * 3; circ(50 + 10 * Math.cos(a), 18 + 2.4 * Math.sin(a), 0.9, C.orange); text('ω', 64, 17, C.orange, 3.4, 'left', 600);
    const R = got(s, /bucket of radius ([\d.]+) cm/), n = got(s, /at ([\d.]+) turns per second/), f0 = got(s, /focal length of ([\d.]+) m/);
    if (R && n) { const w = TAU * n, h = w * w * (R / 100) ** 2 / (2 * g0) * 100; note(`ω = 2π × ${raw(s, /at ([\d.]+) turns/)} ≈ ${w.toFixed(1)} rad/s:  ω²R²/2g ≈ ${h.toFixed(0)} cm`, 88, C.ink, 3); note(`middle ${(h / 2).toFixed(0)} cm down, rim ${(h / 2).toFixed(0)} cm up`, 96, C.soft, 3); return; }
    if (f0) { const w = Math.sqrt(g0 / (2 * f0)); for (let i = -2; i <= 2; i++) if (i) line(50 + i * 9, 4, 50 + i * 9, f(50 + i * 9), 'rgba(255,211,107,.5)', 0.4); note(`f = ${raw(s, /focal length of ([\d.]+) m/)} m:  ω = √(g / 2f) ≈ ${w.toFixed(2)} rad/s, ${(w * 60 / TAU).toFixed(0)} turns a minute`, 88, C.ink, 3); note('a paraboloid focuses parallel light', 96, C.soft, 3); return; }
    alpha(ph(t, 2.6, 3.2), () => text('middle drops, edge rises', 50, 8, C.ink, 3));
    if (/½ρω²r²|p = p₀/.test(s)) { formula('p = p₀ + ρgz′ + ½ρω²r²', 90); return; }
    formula(/equal drop|fixed volume/.test(s) ? 'drop = rise = ω²R² / 4g' : 'z = ω²r² / 2g', 90);
    if (/liquid turning|outward/.test(s)) note('turning frame: g down plus ω²r outward', 98, C.soft, 3);
  });
  def('metacentre', /metacentre|centre of buoyancy|bm ?(=|equals|is)|box.shaped barge|halfway down the submerged|width matters as the cube|plank floating|moves b sideways|tilting it changes|stability needs b above|stable if gm/, (t, s) => {
    s = clean(s);
    if (/fully submerged|submerged body/.test(s)) {
      const g = k.ctx; g.fillStyle = 'rgba(185,194,207,.16)'; g.strokeStyle = C.metal; g.lineWidth = 0.7; g.beginPath(); g.ellipse(50, 40, 30, 11, 0.12 * Math.sin(t * 1.4), 0, TAU); g.fill(); g.stroke();
      rect(4, 14, 92, 56, 'rgba(90,160,255,.10)');
      circ(50, 36, 1.6, C.green); text('B', 54, 36, C.green, 3.4, 'left', 600); circ(50, 45, 1.6, C.orange); text('G', 54, 45, C.orange, 3.4, 'left', 600);
      formula('stable when B is above G', 82); note('buoyancy acts at B, weight at G', 94, C.soft, 3); return;
    }
    const th = 0.12 * Math.sin(t * 1.3), W = 44, H = 20, D = 8, cx = 50, wl = 44;
    rect(4, wl, 92, 40, 'rgba(90,160,255,.16)'); line(4, wl, 96, wl, C.blue, 0.4);
    at(cx, wl, th, () => {
      rect(-W / 2, D - H, W, H, 'rgba(200,149,90,.18)', C.wood, 0.7);
      const pts = [['K', D, C.soft], ['B', D / 2, C.green], ['G', D - 12, C.orange]];
      pts.forEach(([n, y, col]) => { circ(0, y, 1.2, col); text(n, 3, y, col, 3.2, 'left', 600); });
    });
    const My = wl - 22; circ(cx, My, 1.4, C.red); text('M', cx + 3, My - 1, C.red, 3.4, 'left', 600); line(cx, My, cx + Math.sin(th) * 30, My + Math.cos(th) * 30, C.faint, 0.3, [1, 1]);
    const L = got(s, /barge ([\d.]+) m long/), w = got(s, /([\d.]+) m wide/), dd = got(s, /floats ([\d.]+) m deep/);
    if (L && w && dd) { const I = L * w ** 3 / 12, V = L * w * dd; note(`I = ${grp(I)} m⁴,  V = ${grp(V)} m³,  BM = I / V ≈ ${(I / V).toFixed(1)} m`, 80, C.ink, 3.1); formula('stable if M is above G', 91); return; }
    const kb = raw(s, /([\d.]+) m above the keel, so/), km = raw(s, /about ([\d.]+) m above the keel/);
    if (kb && km) { note(`B: ${kb} m above the keel,  M: about ${km} m`, 80, C.ink, 3.1); formula('keep G below M', 91); return; }
    formula(/width|cube/.test(s) ? 'BM = I / V, with I ∝ width³' : 'BM = I / V', 82); note('stable if M is above G', 93, C.soft, 3);
  });
  def('viscous', /^(?!.*(\brails?\b|reynolds|stokes|terminal|sphere|6πηrv|falling ball))(?=.*(viscosity|viscous|velocity gradient))/, (t) => {
    line(10, 20, 90, 20, C.ink, 1); line(10, 70, 90, 70, C.ink, 1); arrow(60, 15, 80, 15, C.orange, 0.7, 1.8); text('top plate pulled', 40, 15, C.orange, 3);
    for (let i = 0; i < 6; i++) { const y = 66 - i * 9, v = i / 5; arrow(14, y, 14 + v * 26, y, C.blue, 0.5, 1.3); for (let j = 0; j < 3; j++) circ(10 + ((j * 27 + t * v * 14) % 80), y, 0.9, 'rgba(127,180,255,.6)'); }
    text('each layer drags the next', 66, 46, C.soft, 3);
    formula('stress = η × velocity gradient', 84);
  });

  /* ================= thermal ================= */
  const pvAxes = () => axes(12, 74, 82, 64, 'V', 'p');
  def('pvsqueeze', /squash ([\d.]+) litre|adiabatic squeeze|two reasons at once|diesel engine squeezes|twentieth of its volume|bicycle tyre quickly|pump grows warm/, (t, s) => {
    s = clean(s);
    if (/diesel|twentieth|tyre|pump/.test(s)) {
      const q = loop(t, 3), px = lerp(70, 22, q);
      rect(14, 30, 64, 24, null, C.ink, 0.6); rect(px, 31, 3, 22, C.metal); line(px + 3, 42, 92, 42, C.metal, 1.2);
      rect(14.3, 30.3, px - 14.6, 23.4, `rgba(255,${Math.round(lerp(184, 120, q))},107,${0.12 + 0.3 * q})`);
      const r = /twentieth/.test(s) ? 20 : null, T1 = got(s, /starting at ([\d.]+) k/);
      if (r && T1) { const T2 = T1 * Math.pow(r, 0.4); text(`${raw(s, /starting at ([\d.]+) k/)} K → ${r2(T2, 2)} K`, 46, 22, C.orange, 3.4, 'center', 600); formula(`T₂ = T₁ × ${r}^0.4 ≈ ${r2(T2, 2)} K`, 74); note('hot enough to light the fuel', 88, C.soft, 3); return; }
      note('work goes in faster than heat can leave', 70, C.ink, 3.1); formula('quick squeeze: adiabatic, so it warms', 84); return;
    }
    pvAxes();
    const X = (V) => 14 + V * 70, Y = (p) => 74 - p * 18, iso = (V) => 1 / V, adi = (V) => Math.pow(1 / V, 1.4);
    const q = ph(t, 0.3, 2.6), Vn = lerp(1, 0.5, q);
    curve((x) => Y(iso((x - 14) / 70)), X(Vn), X(1), C.blue, 0.8); curve((x) => Y(adi((x - 14) / 70)), X(Vn), X(1), C.orange, 0.9);
    circ(X(1), Y(1), 1.2, C.ink); circ(X(Vn), Y(iso(Vn)), 1.2, C.blue); circ(X(Vn), Y(adi(Vn)), 1.2, C.orange);
    text('slow: isothermal', X(Vn) - 2.5, Y(iso(Vn)) + 1, C.blue, 2.9, 'right'); text('quick: adiabatic', X(Vn) - 2.5, Y(adi(Vn)) - 1, C.orange, 2.9, 'right');
    const Vl = got(s, /squash ([\d.]+) litre/), p1 = got(s, /at ([\d.]+) kpa/), T1 = got(s, /kpa and ([\d.]+) k/);
    if (Vl && p1 && T1) {
      const pV = p1 * 1000 * Vl / 1000, Wi = pV * Math.log(2), p2 = p1 * Math.pow(2, 1.4), T2 = T1 * Math.pow(2, 0.4), Wa = (p2 * 1000 * Vl / 2000 - pV) / 0.4;
      note(`isothermal: W = pV ln 2 ≈ ${Wi.toFixed(0)} J`, 82, C.blue, 3.1); note(`adiabatic: ${p2.toFixed(0)} kPa, ${T2.toFixed(0)} K, W ≈ ${Wa.toFixed(0)} J`, 90, C.orange, 3.1); return;
    }
    note('the adiabat is steeper: more area, more work', 84, C.ink, 3.1); note('the pressure rises with V falling and T rising', 92, C.soft, 3);
  });
  def('lapse', /for every kilometre|k per (kilometre|km)|mountain tops are cold/, (t, s) => {
    s = clean(s);
    poly([[6, 84], [40, 22], [58, 40], [74, 16], [96, 84]], 'rgba(185,194,207,.1)', C.soft, 0.5);
    const y = lerp(80, 26, cyc(t, 5)), r = lerp(4, 5.6, cyc(t, 5)); circ(22, y, r, 'rgba(255,184,107,.15)', C.orange, 0.5); arrow(22, y - r - 1, 22, y - r - 5, C.orange, 0.4, 1.2);
    for (let i = 0; i < 4; i++) { const yy = 80 - i * 18; line(80, yy, 86, yy, C.soft, 0.3); text(`${i} km`, 88, yy, C.soft, 2.8, 'left'); }
    text('rises, expands, cools', 22, 18, C.orange, 3);
    if (/1005/.test(s)) { formula('g / c_p = 9.81 ÷ 1005 ≈ 9.8 K per km', 92); return; }
    formula('dry air: about 10 K cooler per km', 92);
  });
  def('pvcurves', /^(?!.*(carnot|rectangle|squash|twentieth|closed loop|free expansion|δs))(?=.*(isochor|isobar|isotherm|adiabat|pv\^γ|w adiabatic|p1v1 − p2v2))/, (t, s) => {
    s = clean(s);
    pvAxes();
    const X = (V) => 12 + V * 20, Y = (p) => 74 - p * 13, P0 = [2, 2];
    const want = { ch: /isochor/.test(s), ba: /isobar/.test(s), th: /isotherm/.test(s), ad: /adiabat|pv\^γ|tv\^|p1v1/.test(s) };
    const any = want.ch || want.ba || want.th || want.ad, on = (k2) => !any || want[k2];
    alpha(on('ch') ? 1 : 0.2, () => { line(X(2), Y(0.6), X(2), Y(4.4), C.green, 0.8); text('isochore', X(2) + 1.5, Y(4.4), C.green, 2.8, 'left'); });
    alpha(on('ba') ? 1 : 0.2, () => { line(X(0.7), Y(2), X(3.9), Y(2), C.purple, 0.8); text('isobar', X(3.9), Y(2) - 3, C.purple, 2.8, 'right'); });
    alpha(on('th') ? 1 : 0.2, () => { curve((x) => Y(4 / ((x - 12) / 20)), X(1), X(3.9), C.blue, 0.8); text('isotherm', X(3.9), Y(4 / 3.9) - 3, C.blue, 2.8, 'right'); });
    alpha(on('ad') ? 1 : 0.2, () => { curve((x) => Y(2 * Math.pow(2 / ((x - 12) / 20), 1.4)), X(1.25), X(3.9), C.orange, 0.8); text('adiabat', X(1.25) - 1, Y(4.2), C.orange, 2.8, 'right'); });
    circ(X(P0[0]), Y(P0[1]), 1.3, C.ink);
    const one = [want.ch, want.ba, want.th, want.ad].filter(Boolean).length === 1;
    if (one && want.th) formula('ΔU = 0,  Q = W = nRT ln(V₂/V₁)', 88);
    else if (one && want.ad) formula(/tv\^|pv\^γ/.test(s) && !/p1v1|w adiabatic/.test(s) ? 'pV^γ and TV^(γ−1) stay constant' : 'Q = 0,  W = (p₁V₁ − p₂V₂) / (γ − 1)', 88);
    else if (one && want.ch) formula('W = 0,  Q = ΔU = nC_vΔT', 88);
    else if (one && want.ba) formula('W = pΔV = nRΔT,  Q = nC_pΔT', 88);
    else formula('adiabats are steeper than isotherms', 88);
    if (/negative for a compression|sign/.test(s)) note('a compression: W by the gas is negative', 97, C.soft, 3);
  });
  def('rectcycle', /round a rectangle|q_?in is 6\.5|corners run from t0|temperature at each corner|units of p₀v₀|units of p0v0|positive values to get q_?in|net work over heat taken in|divide by the heat rejected|dividing the net work|heat taken in on the stages/, (t, s) => {
    s = clean(s);
    pvAxes();
    const X = (V) => 12 + V * 26, Y = (p) => 74 - p * 24, c4 = [[1, 1, 'T₀'], [1, 2, '2T₀'], [2, 2, '4T₀'], [2, 1, '2T₀']];
    poly(c4.map(([V, p]) => [X(V), Y(p)]), 'rgba(134,227,182,.12)', C.soft, 0.6);
    c4.forEach(([V, p, T], i) => { circ(X(V), Y(p), 1.1, C.ink); text(T, X(V) + (i < 2 ? -2 : 2), Y(p) + (p > 1 ? -3 : 3.5), C.soft, 2.9, i < 2 ? 'right' : 'left'); });
    arrow(X(1) - 1.5, Y(1.2), X(1) - 1.5, Y(1.8), C.orange, 0.6, 1.4); arrow(X(1.2), Y(2) - 1.5, X(1.8), Y(2) - 1.5, C.orange, 0.6, 1.4);
    arrow(X(2) + 1.5, Y(1.8), X(2) + 1.5, Y(1.2), C.blue, 0.6, 1.4); arrow(X(1.8), Y(1) + 1.5, X(1.2), Y(1) + 1.5, C.blue, 0.6, 1.4);
    const q = cyc(t, 6) * 4, i = Math.floor(q), u = q - i, a = c4[i], b = c4[(i + 1) % 4]; circ(X(lerp(a[0], b[0], u)), Y(lerp(a[1], b[1], u)), 1.5, C.ink);
    text('W = p₀V₀', X(1.5), Y(1.5), C.green, 3.2, 'center', 600);
    text('heat in: 1.5 + 5 = 6.5 p₀V₀', 66, 14, C.orange, 3); text('heat out on the other two', 66, 20, C.blue, 2.9);
    formula('η = W / Q_in = 1 / 6.5 ≈ 15%', 86);
    note(/75%|carnot/.test(s) ? 'Carnot between T₀ and 4T₀: 1 − ¼ = 75%' : 'divide by the heat taken in, never the heat rejected', 96, C.soft, 3);
  });
  def('heatpump', /^(?!.*η c equals)(?=.*(heat pump|refrigerator|fridge|\bcop\b|run backwards))/, (t, s) => {
    s = clean(s);
    rect(20, 4, 60, 14, 'rgba(255,184,107,.12)', C.orange, 0.5, 2); text('inside: T_H', 50, 11, C.orange, 3.2);
    rect(20, 64, 60, 14, 'rgba(127,180,255,.12)', C.blue, 0.5, 2); text('outside: T_C', 50, 71, C.blue, 3.2);
    circ(50, 41, 8, '#1a1a1d', C.ink, 0.6); text('pump', 50, 41, C.ink, 2.8);
    const f = cyc(t, 2);
    arrow(50, 63, 50, 50, C.blue, 1, 2); arrow(50, 33, 50, 19, C.orange, 1.6, 2.4); arrow(80, 41, 59, 41, C.green, 0.8, 1.8);
    circ(50, lerp(63, 50, f), 0.8, C.blue); circ(50, lerp(33, 19, f), 0.8, C.orange);
    const cop = got(s, /cop of ([\d.]+)/), Th = got(s, /house at ([\d.]+) °c/), Tc = got(s, /it is ([\-\d.]+) °c outside/);
    let lc = 'Q_C', lw = 'W', lh = 'Q_H = Q_C + W';
    if (cop && /for every joule/.test(s)) { lh = `${cop} J`; lw = '1 J'; lc = `${cop - 1} J`; }
    text(lc, 54, 57, C.blue, 3.2, 'left', 600); text(lw, 70, 37, C.green, 3.2, 'center', 600); text(lh, 54, 26, C.orange, 3.2, 'left', 600);
    if (Th != null && Tc != null) { const TH = Th + 273, d = Th - Tc; formula(`COP ≤ T_H / (T_H − T_C) = ${TH} / ${d} ≈ ${(TH / d).toFixed(1)}`, 88); return; }
    formula(/fridge|refrigerator/.test(s) && !/heat pump/.test(s) ? 'COP = Q_C / W' : 'COP = Q_H / W', 88);
    if (/difference is small|coldest/.test(s)) note('small T_H − T_C: big COP', 97, C.soft, 3);
  });
  def('entropy', /entropy|ds ?= ?dq|delta s equals|δs|r ln 2|nr ln|free expansion|rush into a vacuum|second law says the entropy/, (t, s) => {
    s = clean(s);
    if (/vacuum|free expansion|r ln|v₂ ?\/ ?v₁|v ?2 ?\/ ?v ?1/.test(s)) {
      rect(14, 14, 72, 36, null, C.ink, 0.6); const q = ph(t, 0.6, 2.6);
      alpha(1 - q, () => line(50, 14, 50, 50, C.soft, 0.8)); const R = k.seeded(5);
      for (let i = 0; i < 28; i++) { const x0 = 16 + R() * 32, y0 = 16 + R() * 32, x1 = 16 + R() * 68; circ(lerp(x0, x1, q) + Math.sin(t * 3 + i) * 0.8, y0 + Math.cos(t * 2.6 + i) * 0.8, 0.8, C.blue); }
      alpha(1 - q, () => text('vacuum', 68, 32, C.soft, 3)); alpha(q, () => text('no heat, no work: T stays the same', 50, 56, C.ink, 3.1));
      const n = got(s, /([\d.]+) mol of gas/);
      if (n && /double/.test(s)) { formula(`ΔS = nR ln 2 = ${raw(s, /([\d.]+) mol of gas/)} × 8.31 × 0.693 ≈ ${(n * 8.314 * Math.LN2).toFixed(1)} J/K`, 72); return; }
      formula('ΔS = nR ln(V₂ / V₁)', 72);
      if (/q ?\/ ?t ?= ?0|trap/.test(s)) note('Q / T = 0 is wrong: the formula needs a reversible path', 86, C.red, 3);
      return;
    }
    rect(8, 18, 30, 26, 'rgba(255,184,107,.12)', C.orange, 0.5, 2); rect(62, 18, 30, 26, 'rgba(127,180,255,.12)', C.blue, 0.5, 2);
    const Q = got(s, /let ([\d.]+) j of heat/), Th = got(s, /reservoir at ([\d.]+) k to/), Tc = got(s, /to one at ([\d.]+) k/);
    text(Th ? `${Th} K` : 'hot', 23, 31, C.orange, 3.4, 'center', 600); text(Tc ? `${Tc} K` : 'cold', 77, 31, C.blue, 3.4, 'center', 600);
    arrow(40, 31, 60, 31, C.yellow, 1.2, 2.2); circ(lerp(40, 58, cyc(t, 1.6)), 31, 0.8, C.yellow); text(Q ? `${Q} J` : 'Q', 50, 26, C.yellow, 3.2, 'center', 600);
    if (Q && Th && Tc) {
      const a = Q / Th, b = Q / Tc; note(`hot: −${Q} / ${Th} = −${a.toFixed(2)} J/K     cold: +${Q} / ${Tc} = +${b.toFixed(2)} J/K`, 56, C.ink, 3);
      formula(`total: +${(b - a).toFixed(2)} J/K, so it only goes this way`, 72); return;
    }
    if (/carnot|q_h ?\/ ?t_h/.test(s)) { note('out of hot: Q_H / T_H     into cold: Q_C / T_C', 56, C.ink, 3); formula('Carnot: Q_H / T_H = Q_C / T_C, ΔS = 0', 72); return; }
    note('hot loses Q / T_H, cold gains more: Q / T_C', 56, C.ink, 3);
    formula(/≥|never decreases|second law|total/.test(s) ? 'ΔS_total ≥ 0' : 'ΔS = Q / T  (reversible)', 72);
  });
  def('cycle', /carnot|isotherms and two adiabats|heat enters only at|1 ?− ?t_?c ?\/ ?t_?h|1 minus t c over t h|heat engine|engine cycle|power station|celsius into carnot|always use kelvin|closed loop on a pv|area (inside|enclosed)|most any engine|any real cycle|enclosed area/, (t, s) => {
    s = clean(s);
    const Th = got(s, /steam at ([\d.]+) °c/), Tc = got(s, /cooling water at ([\d.]+) °c/);
    if (Th && Tc) {
      const TH = Th + 273, TC = Tc + 273;
      rect(10, 10, 80, 12, 'rgba(255,184,107,.12)', C.orange, 0.5, 2); text(`steam ${Th} °C = ${TH} K`, 50, 16, C.orange, 3.2);
      rect(10, 46, 80, 12, 'rgba(127,180,255,.12)', C.blue, 0.5, 2); text(`cooling water ${Tc} °C = ${TC} K`, 50, 52, C.blue, 3.2);
      arrow(50, 22, 50, 46, C.yellow, 1, 2); arrow(54, 34, 74, 34, C.green, 0.8, 1.8); text('work', 78, 34, C.green, 3, 'left');
      formula(`η ≤ 1 − ${TC} / ${TH} ≈ ${pc(1 - TC / TH)}`, 72); note(`in °C: 1 − ${Tc} / ${Th} ≈ ${pc(1 - Tc / Th)}  ✗`, 86, C.red, 3.1); return;
    }
    const X = (V) => 14 + (V - 0.6) * 14, Y = (p) => 80 - p * 15, g5 = 5 / 3;
    const seg = [[1, 2, (V) => 4 / V, C.orange], [2, 5.65, (V) => 2 * Math.pow(2, g5) / Math.pow(V, g5), C.soft], [5.65, 2.83, (V) => 2 / V, C.blue], [2.83, 1, (V) => 4 / Math.pow(V, g5), C.soft]];
    axes(12, 82, 82, 70, 'V', 'p');
    const pts = []; seg.forEach(([a, b, f]) => { for (let i = 0; i <= 20; i++) { const V = a + (b - a) * i / 20; pts.push([X(V), Y(f(V))]); } });
    alpha(0.25, () => poly(pts, 'rgba(134,227,182,.5)'));
    seg.forEach(([a, b, f, col]) => curve((x) => Y(f((x - 14) / 14 + 0.6)), X(Math.min(a, b)), X(Math.max(a, b)), col, 0.9));
    const q = cyc(t, 8) * pts.length, i = Math.floor(q) % pts.length; circ(pts[i][0], pts[i][1], 1.6, C.ink);
    text('hot isotherm: takes in Q_H', X(1.5) + 4, Y(4 / 1.5) - 3, C.orange, 3, 'left'); text('cold isotherm: gives out Q_C', X(4) - 2, Y(2 / 4) + 5, C.blue, 3);
    text('shaded area = work done', 52, 54, C.green, 3, 'left'); line(51, 55, 42, 61, C.green, 0.3);
    formula(/celsius|kelvin/.test(s) ? 'η = 1 − T_C / T_H, in kelvin' : 'η = 1 − T_C / T_H', 92);
  });
  def('equipart', /^(?!.*(rectangle|cylinder|mean free|mayer))(?=.*(equipartition|degrees? of freedom|quadratic term|½ ?kt|a half kt|\bc_?v ?=|c v equals|diatomic|monatomic|freeze out|frozen out|vibration (needs|counts|wakes)|takes its share|bent molecule|with f = [35]|rotations of nitrogen|f becomes 7|5 over 2 nrt))/, (t, s) => {
    s = clean(s);
    const bent = /bent|water/.test(s);
    const cols = [[18, '3 × ½kT', 'monatomic'], [50, '5 × ½kT', 'diatomic'], bent ? [82, '6 × ½kT', 'bent: 3 rotations'] : [82, '7 × ½kT', 'hot: vibrating too']];
    cols.forEach(([x, f, n], i) => {
      const y = 34;
      if (i === 0) { circ(x, y, 3.4, C.blue); [[1, 0], [0, -1], [-0.6, 0.6]].forEach(([dx, dy]) => arrow(x, y, x + dx * 10, y + dy * 10, C.soft, 0.4, 1.4)); }
      else if (i === 2 && bent) { const a = t * 1.2; circ(x, y - 2, 3.4, C.red); [-1, 1].forEach((sg) => { const bx = x + sg * 7 * Math.cos(a * 0.3), by = y + 4; line(x, y - 2, bx, by, C.soft, 0.6); circ(bx, by, 2.2, C.ink); }); arc(x, y, 12, -2.4, -0.7, C.faint, 0.4); }
      else {
        const a = i === 1 ? t * 1.4 : t * 1.1, L = i === 2 ? 6 + 1.6 * Math.sin(t * 9) : 6;
        const ax = Math.cos(a) * L, ay = Math.sin(a) * L * 0.5;
        if (i === 2) spring(x - ax, x + ax, y, 4, C.soft); else line(x - ax, y - ay, x + ax, y + ay, C.soft, 0.6);
        circ(x - ax, y - (i === 2 ? 0 : ay), 3, C.orange); circ(x + ax, y + (i === 2 ? 0 : ay), 3, C.orange);
        arc(x, y, 12, -2.4, -0.7, C.faint, 0.4);
      }
      text(n, x, 52, C.soft, 2.9); text(f, x, 59, C.ink, 3.6, 'center', 600);
    });
    if (/f over 2|f\/2|γ ?=|gamma/.test(s)) { formula('C_v = (f/2) R,   γ = 1 + 2/f', 78); return; }
    formula('each quadratic term holds ½kT', 78);
    const st = raw(s, /step for nitrogen is about ([\d.]+ ev)/), kt = raw(s, /only ([\d.]+ ev)/);
    if (st && kt) note(`vibration step ${st} ≫ kT ${kt}: frozen out`, 91, C.soft, 3);
    else note(/freeze|frozen|takes its share/.test(s) ? 'a mode needs kT near its level spacing to join in' : 'more ways to hold energy: bigger heat capacity', 91, C.soft, 3);
  });

  /* ================= kinetic theory ================= */
  def('mfp', /mean free path|sweeps out a cylinder|inside that cylinder|√2 corrects|on average a distance λ|knocked off course|random walk|λ grows to|λ depends only on pressure|collides about|per cubic metre and d about/, (t, s) => {
    s = clean(s);
    if (/vacuum chamber/.test(s)) {
      rect(6, 10, 88, 54, null, C.soft, 0.5); const R = k.seeded(9); for (let i = 0; i < 5; i++) circ(12 + R() * 76, 16 + R() * 42, 1.6, 'rgba(127,180,255,.45)');
      const q = cyc(t, 3); line(8, 30, 8 + 84 * q, 30 + 8 * q, C.orange, 0.6); circ(8 + 84 * q, 30 + 8 * q, 1.5, C.orange); text('straight across, no collisions', 50, 70, C.orange, 3);
      formula('λ = 1 / (√2 n π d²): tiny n, huge λ', 80); note(`λ ≈ ${raw(s, /λ grows to about ([\d.]+ m)\b/) || 'tens of metres'}: further than across the chamber`, 92, C.soft, 3); return;
    }
    const R = k.seeded(7); const pts = []; for (let i = 0; i < 26; i++) pts.push([8 + R() * 84, 8 + R() * 56]); pts.forEach(([x, y]) => circ(x, y, 1.6, 'rgba(127,180,255,.45)'));
    const R2 = k.seeded(3); let x = 12, y = 36; const n = Math.floor(t * 1.5) % 12 + 1, seg = [];
    path((c) => { c.moveTo(x, y); for (let i = 0; i < n; i++) { const nx = cl(x + (R2() - 0.3) * 30, 8, 92), ny = cl(y + (R2() - 0.5) * 30, 8, 64); seg.push([x, y, nx, ny]); x = nx; y = ny; c.lineTo(x, y); } }, C.orange, 0.6); circ(x, y, 1.5, C.orange);
    if (/cylinder|πd²/.test(s) && seg.length) { const [a, b, c2, d] = seg[seg.length - 1], L = Math.hypot(c2 - a, d - b) || 1, nx = -(d - b) / L * 3, ny = (c2 - a) / L * 3; line(a + nx, b + ny, c2 + nx, d + ny, C.green, 0.4, [1, 1]); line(a - nx, b - ny, c2 - nx, d - ny, C.green, 0.4, [1, 1]); text('cross-section πd²', 50, 70, C.green, 3); }
    formula('λ = 1 / (√2 n π d²)', 80);
    const lam = raw(s, /λ grows to about ([\d.]+ m)\b/);
    note(lam ? `λ ≈ ${lam}: further than across the chamber` : /halving the pressure/.test(s) ? 'half the pressure: twice the free path' : /random walk|smell/.test(s) ? 'a random walk: distance grows only as √time' : /2\.4 × 10/.test(s) ? `air: λ = 1 / (√2 × 2.4 × 10²⁵ × π × (3.7 × 10⁻¹⁰)²) ≈ 7 × 10⁻⁸ m` : 'the average distance between collisions', 92, C.soft, 3);
  });
  def('wallhit', /bouncing back and forth|hits? the (right.hand )?wall|cube of side|2mv_?x|2mcx|momentum 2m|delivers momentum|v_?x ?\/ ?2l|v x over 2l|adding up all n molecules|one third of ⟨c²⟩|no direction is special/, (t, s) => {
    s = clean(s);
    const v = /\bcx\b|mcx|cx2|c_x/.test(s) ? 'cₓ' : 'vₓ';
    rect(18, 16, 64, 52, null, C.ink, 0.6);
    const x = bounce(t * 30, 20.5, 79.5), y = bounce(t * 13 + 10, 18.5, 65.5); circ(x, y, 1.8, C.orange);
    const near = cl(1 - (79.5 - x) / 6); alpha(near, () => { rect(81, 16, 2, 52, C.orange); arrow(84, y, 92, y, C.orange, 0.7, 1.6); text('2m' + v, 93, y - 4, C.orange, 3, 'center', 600); });
    line(18, 72, 82, 72, C.soft, 0.3); text('L', 50, 75.5, C.soft, 3);
    note(`each hit: Δp = 2m${v}; back again every 2L / ${v}`, 84, C.ink, 3.1);
    formula(/one third|no direction|all n/.test(s) ? '⟨' + v + '²⟩ = ⅓⟨c²⟩, so p = ⅓ ρ⟨c²⟩' : `force = m${v}² / L`, 94);
  });
  def('maxwell', /^(?!.*maxwell.s equations)(?=.*(maxwell|distribution of speeds|most probable|long tail|boltzmann factor|e to the power minus e over kt|e ?\^ ?\(?−e ?\/ ?kt|barometric))/, (t, s) => {
    axes(10, 78, 84, 64, 'speed', 'number');
    const f = (v, a) => (v * v) / (a * a * a) * Math.exp(-(v * v) / (a * a));
    const aC = 16, aH = lerp(16, 30, loop(t, 3));
    curve((x) => 78 - 900 * f(x - 10, aC), 10, 94, C.blue, 0.8); curve((x) => 78 - 900 * f(x - 10, aH), 10, 94, C.orange, 0.9);
    const vp = 10 + aH; line(vp, 78, vp, 78 - 900 * f(aH, aH), C.orange, 0.3, [1, 1]); text('most probable', vp + 2, 78 - 900 * f(aH, aH) - 3.5, C.orange, 2.8, 'left');
    text('cold', 10 + aC - 2, 78 - 900 * f(aC, aC) - 3.5, C.blue, 2.8, 'right');
    if (/root mean square|mean speed/.test(clean(s))) { note('most probable < mean < root mean square', 88, C.ink, 3.1); formula('c_rms = √(3kT / m)', 96); return; }
    note('rises from zero, peaks, then a long tail', 88, C.ink, 3.1); note(/escape|leak/.test(s) ? 'the fast tail can escape' : 'hotter: the peak moves right and flattens', 95, C.soft, 3);
  });

  /* ================= electricity and magnetism ================= */
  def('image', /image charge|method of images|earthed (plane|sphere|conduct)|mirror point|induced charges?|image force|work to remove it|image sits a distance/, (t, s) => {
    s = clean(s);
    const q1 = [50, 30], q2 = [50, 86], gy = 58;
    rect(4, gy, 92, 3, C.metal); for (let x = 6; x < 96; x += 4) line(x, gy + 3, x - 3, gy + 7, C.faint, 0.4);
    const E = (x, y) => { const d1 = [x - q1[0], y - q1[1]], d2 = [x - q2[0], y - q2[1]], r1 = Math.hypot(...d1) ** 3, r2 = Math.hypot(...d2) ** 3; return [d1[0] / r1 - d2[0] / r2, d1[1] / r1 - d2[1] / r2]; };
    const p = ph(t, 0.2, 2.4);
    for (let i = 0; i < 12; i++) {
      const a = (i + 0.5) * TAU / 12; let x = q1[0] + 3 * Math.cos(a), y = q1[1] + 3 * Math.sin(a);
      path((c) => { c.moveTo(x, y); for (let st = 0; st < 260 * p; st++) { const [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1; x += ex / m * 0.5; y += ey / m * 0.5; if (y >= gy || x < 2 || x > 98 || y < 2) break; c.lineTo(x, y); } }, 'rgba(255,184,107,.65)', 0.4);
    }
    circ(q1[0], q1[1], 2.6, C.red); text('+q', q1[0] + 5, q1[1], C.red, 3.4, 'left', 600);
    line(20, q1[1], 20, gy, C.soft, 0.3); text('d', 17, (q1[1] + gy) / 2, C.soft, 3.2, 'right', 600);
    alpha(ph(t, 2.4, 3.2), () => { circ(q2[0], 72, 2.4, null, C.blue, 0.5); text('image −q, d below', 56, 72, C.blue, 3.1, 'left', 600); line(50, 34, 50, 70, C.faint, 0.3, [1, 1]); });
    text('earthed plane', 8, gy - 3, C.soft, 2.8, 'left');
    if (/force|work|separation|2d/.test(s)) formula('F = q² / 4πε₀(2d)² = q² / 16πε₀d²', 92);
    else note(/sphere|curved/.test(s) ? 'a sphere\'s image is smaller and not at the mirror point' : 'field lines meet the metal at right angles', 92, C.soft, 3);
  });
  def('conductor', /conductor in equilibrium|hollow conductor|inside (a|the) (hollow )?conductor|inside the metal|faraday cage|electrostatic shielding|charges? (sit|sits|reside|lives?) on the (outer )?surface|field (is )?zero inside|sharp points|small sphere at the same potential|placed inside a hollow|e equals sigma over epsilon 0 at right/, (t, s) => {
    s = clean(s);
    if (/sharp|small sphere/.test(s)) {
      circ(28, 40, 16, 'rgba(185,194,207,.14)', C.metal, 0.7); circ(78, 40, 5, 'rgba(185,194,207,.14)', C.metal, 0.7); line(44, 40, 73, 40, C.metal, 0.6);
      for (let i = 0; i < 10; i++) { const a = i * TAU / 10; text('+', 28 + 16 * Math.cos(a), 40 + 16 * Math.sin(a), C.red, 3, 'center', 700); }
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; text('+', 78 + 5.6 * Math.cos(a), 40 + 5.6 * Math.sin(a), C.red, 2.6, 'center', 700); }
      const g = ph(t, 0.5, 1.5); [0, 1, 2].forEach((i) => { const a = -0.6 + i * 0.6; arrow(28 + 17 * Math.cos(a), 40 + 17 * Math.sin(a), 28 + (17 + 4 * g) * Math.cos(a), 40 + (17 + 4 * g) * Math.sin(a), C.orange, 0.4, 1.2); arrow(78 + 6.5 * Math.cos(a), 40 + 6.5 * Math.sin(a), 78 + (6.5 + 12 * g) * Math.cos(a), 40 + (6.5 + 12 * g) * Math.sin(a), C.orange, 0.5, 1.4); });
      text('same potential', 50, 64, C.ink, 3.2); formula('smaller r: denser charge, stronger field', 80); note('so charge crowds at sharp points', 92, C.soft, 3); return;
    }
    const cx = 50, cy = 42, rx = 26, ry = 17, R = k.seeded(11), p = ph(t, 0.3, 2.4);
    const g = k.ctx; g.fillStyle = 'rgba(185,194,207,.14)'; g.strokeStyle = C.metal; g.lineWidth = 0.7; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill(); g.stroke();
    if (/placed inside a hollow/.test(s)) {
      g.fillStyle = '#0d0d0f'; g.beginPath(); g.ellipse(cx, cy, 11, 7, 0, 0, TAU); g.fill(); g.stroke(); circ(cx, cy, 1.6, C.red); text('q', cx + 3, cy, C.red, 3, 'left', 600);
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; text('−', cx + 13 * Math.cos(a), cy + 8.6 * Math.sin(a), C.blue, 3, 'center', 700); text('+', cx + (rx + 2.4) * Math.cos(a), cy + (ry + 2.4) * Math.sin(a), C.red, 3, 'center', 700); }
      note('wall of the hollow: −q;  outer surface: +q', 76, C.ink, 3.1); formula('E = 0 inside the metal', 90); return;
    }
    for (let i = 0; i < 16; i++) {
      const a = i * TAU / 16, sx = cx + (R() - 0.5) * rx, sy = cy + (R() - 0.5) * ry, ex = cx + (rx - 2) * Math.cos(a), ey = cy + (ry - 2) * Math.sin(a);
      text('+', lerp(sx, ex, p), lerp(sy, ey, p), C.red, 3.6, 'center', 700);
      alpha(ph(t, 2.4, 3), () => { const nx = Math.cos(a) / rx, ny = Math.sin(a) / ry, m = Math.hypot(nx, ny); arrow(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(a) + nx / m * 8, cy + ry * Math.sin(a) + ny / m * 8, C.orange, 0.4, 1.3); });
    }
    alpha(ph(t, 2.4, 3), () => text('E = 0 inside', cx, cy, C.green, 3.6, 'center', 600));
    note('charge moves until it all sits on the surface', 76, C.ink, 3.1);
    if (/σ|sigma/.test(s)) formula('just outside: E = σ / ε₀, at right angles', 89); else note('outside, the field meets the surface at right angles', 86, C.soft, 3);
  });
  def('gauss', /^(?!.*(ampère|ampere|emf|flux can change|rate of change of flux))(?=.*(gauss|closed surface|enclosed charge|q ?_?enc|catches the same lines|same flux|spherical symmetry|three such symmetries|flux through|inside a thin uniform shell|zero enclosed charge|which way the field must point|cube of charge|centre of a cube|corner of the cube|faces that meet at the corner))/, (t, s) => {
    s = clean(s);
    if (/cube/.test(s) && !/cube of charge/.test(s)) {
      const o = [30, 64], u = 30, dx = 14, dy = -12, P = (a, b, c) => [o[0] + a * u + c * dx, o[1] - b * u + c * dy];
      const E = [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[0, 0, 1], [1, 0, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[0, 1, 1], [0, 0, 1]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]]];
      E.forEach(([a, b]) => line(...P(...a), ...P(...b), C.soft, 0.5));
      const corner = /corner/.test(s), q = corner ? P(0, 0, 0) : P(0.5, 0.5, 0.5);
      for (let i = 0; i < 10; i++) { const a = corner ? -1.5 + i * 0.15 : i * TAU / 10 + 0.2, L = corner ? 18 : 12; arrow(q[0], q[1], q[0] + L * Math.cos(a), q[1] + L * Math.sin(a), 'rgba(255,184,107,.6)', 0.4, 1.2); }
      circ(q[0], q[1], 2, C.red); text('Q', q[0] - 3, q[1] + 3, C.red, 3.2, 'right', 600);
      const Q = got(s, /charge of ([\d.]+) nc/);
      if (Q) { const F = Q * 1e-9 / 8.854e-12; note(`Φ = Q / ε₀ = ${raw(s, /charge of ([\d.]+) nc/)} × 10⁻⁹ ÷ 8.85 × 10⁻¹² ≈ ${F.toFixed(0)} V m`, 80, C.ink, 3); formula(`each face: Φ / 6 ≈ ${(F / 6).toFixed(1)} V m`, 91); return; }
      formula(corner ? 'one eighth of Q/ε₀, through the 3 far faces' : 'each face carries one sixth of Q / ε₀', 86);
      if (corner) note('the three faces at the corner carry none: the field runs along them', 96, C.soft, 2.9); return;
    }
    if (/shell|zero enclosed|zero total flux/.test(s)) {
      circ(40, 42, 22, null, C.red, 0.6); for (let i = 0; i < 16; i++) { const a = i * TAU / 16; text('+', 40 + 22 * Math.cos(a), 42 + 22 * Math.sin(a), C.red, 2.8, 'center', 700); }
      circ(40, 42, 12, null, C.green, 0.5, [1.2, 1]); text('E = 0', 40, 42, C.green, 3.4, 'center', 600);
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; arrow(40 + 25 * Math.cos(a), 42 + 25 * Math.sin(a), 40 + 33 * Math.cos(a), 42 + 33 * Math.sin(a), C.orange, 0.4, 1.2); }
      text('nothing enclosed', 84, 38, C.green, 3); text('and symmetry:', 84, 44, C.green, 3); text('so E = 0', 84, 50, C.green, 3);
      formula('zero flux alone does not make E zero', 88); return;
    }
    if (/cube of charge|short rod|cannot answer|which way the field must point/.test(s)) {
      rect(36, 30, 20, 20, 'rgba(255,143,138,.15)', C.red, 0.5); text('+', 46, 40, C.red, 4, 'center', 700);
      [[0, 1], [0.6, 1.4], [1, 0.95], [1.6, 1.3], [2.36, 1.05], [3.14, 1], [3.8, 1.35], [4.71, 0.95], [5.5, 1.4]].forEach(([a, m]) => arrow(46 + 14 * Math.cos(a), 40 + 14 * Math.sin(a), 46 + (14 + 10 * m) * Math.cos(a), 40 + (14 + 10 * m) * Math.sin(a), C.orange, 0.5, 1.3));
      text('E differs round any simple surface', 50, 72, C.ink, 3.1); formula('no symmetry: Gauss alone gives no E', 86); return;
    }
    if (/plan(e|ar)|sheet/.test(s) && !/spher/.test(s)) {
      line(50, 8, 50, 76, C.red, 1); for (let y = 12; y < 76; y += 6) text('+', 46.5, y, C.red, 3, 'center', 700);
      for (let y = 14; y < 76; y += 10) { arrow(52, y, 72, y, C.orange, 0.5, 1.4); arrow(48, y, 28, y, C.orange, 0.5, 1.4); }
      rect(36, 34, 28, 12, null, C.green, 0.5, 1); text('pillbox', 50, 52, C.green, 2.8);
      formula('E = σ / 2ε₀', 88); return;
    }
    if (/three such symmetries|spherical, cylindrical/.test(s)) {
      circ(18, 36, 10, null, C.green, 0.5, [1.2, 1]); circ(18, 36, 1.6, C.red); text('spherical', 18, 54, C.soft, 2.9);
      line(50, 22, 50, 50, C.red, 1); rect(44, 28, 12, 16, null, C.green, 0.5, 5); text('cylindrical', 50, 54, C.soft, 2.9);
      line(82, 22, 82, 50, C.red, 1); rect(76, 32, 12, 8, null, C.green, 0.5, 1); text('planar', 82, 54, C.soft, 2.9);
      formula('Φ = Q_enc / ε₀', 76); note('pick the surface that matches the symmetry', 90, C.soft, 3); return;
    }
    const cx = 40, cy = 42, m = loop(t, 3);
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; arrow(cx + 3 * Math.cos(a), cy + 3 * Math.sin(a), cx + 34 * Math.cos(a), cy + 34 * Math.sin(a), 'rgba(255,184,107,.7)', 0.4, 1.3); }
    path((c) => { for (let i = 0; i <= 80; i++) { const a = i * TAU / 80, r = 16 + m * (6 * Math.sin(3 * a + 0.5) + 3 * Math.cos(5 * a)); const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, C.green, 0.6, [1.4, 1]);
    circ(cx, cy, 2.6, C.red); text('+Q', cx, cy - 5.5, C.red, 3, 'center', 600);
    text('every line crosses,', 82, 34, C.ink, 3); text('whatever the', 82, 40, C.ink, 3); text('surface\'s shape', 82, 46, C.ink, 3);
    formula(/small area/.test(s) ? 'flux = E⊥ × area' : 'Φ = Q_enc / ε₀', 88);
  });
  def('resnet', /^(?!.*(sphere|sharp))(?=.*(symmetry (of the network|swaps|says)|the symmetry (that )?swaps|antisymmetry|cube of (resistors|wires|twelve)|resistors? on (the|each) edges?|face diagonal|body diagonal|infinite (ladder|network|grid|chain|square grid)|ladder|inject a current|same potential|equal potential|balanced bridge|mirror plane|neighbouring node|i\/4 (goes|comes)|r adjacent|grid of [\d.]+ kω|paths are identical|potential drops along any one route|join two points by a wire|negative root))/, (t, s) => {
    s = clean(s);
    if (/grid|neighbouring node|i\/4|r adjacent/.test(s)) {
      for (let i = 0; i < 6; i++) { line(10, 14 + i * 12, 90, 14 + i * 12, C.faint, 0.4); line(10 + i * 16, 8, 10 + i * 16, 74, C.faint, 0.4); }
      const A = [42, 38], B = [58, 38]; circ(...A, 1.8, C.red); circ(...B, 1.8, C.green);
      const two = /draw i out|add the two|i\/2|r ?\/ ?2|r over 2|500/.test(s);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { arrow(A[0], A[1], A[0] + dx * 12, A[1] + dy * 10, C.orange, 0.6, 1.4); text('I/4', A[0] + dx * 9 - (dy ? 3 : 0), A[1] + dy * 8 - (dx ? 3 : 0), C.orange, 2.6); });
      if (two) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => arrow(B[0] + dx * 12, B[1] + dy * 10, B[0] + 1.5 * dx, B[1] + 1.2 * dy, C.blue, 0.6, 1.4));
      const r = got(s, /grid of ([\d.]+) kω/);
      formula(two ? 'A to B carries I/4 + I/4 = I/2, so R_AB = R / 2' : 'I in at one node: I/4 along each resistor', 86);
      if (r) note(`${raw(s, /grid of ([\d.]+) kω/)} kΩ grid: neighbours ${grp(r * 500)} Ω apart`, 96, C.ink, 3); return;
    }
    if (/ladder|infinite|negative root/.test(s)) {
      line(6, 30, 94, 30, C.ink, 0.5); line(6, 62, 94, 62, C.ink, 0.5);
      for (let i = 0; i < 5; i++) { const x = 14 + i * 17, a = i ? 1 - i * 0.18 : 1; alpha(a, () => { rect(x - 4, 28, 8, 4, '#1a1a1d', i ? C.soft : C.orange, 0.5); rect(x + 6.5, 42, 4, 8, '#1a1a1d', i ? C.soft : C.orange, 0.5); }); }
      text('…', 96, 46, C.soft, 4); circ(6, 30, 1, C.ink); circ(6, 62, 1, C.ink);
      alpha(ph(t, 1, 1.8), () => { rect(26, 22, 70, 46, null, C.green, 0.4, 2); text('still R∞', 62, 20, C.green, 3); });
      if (/1 ω|golden/.test(s)) { note('R∞ = 1 + (1 ∥ R∞)  →  R∞ = (1 + √5) / 2 ≈ 1.618 Ω', 76, C.ink, 3); formula('each section passes on 1/φ² ≈ 38%', 89); return; }
      text(/negative root/.test(s) ? 'keep the positive root: R > 0' : 'take one section off: the rest is the same ladder', 50, 74, C.ink, 3);
      formula('R∞ = r + (r ∥ R∞)', 88); return;
    }
    const F = [[28, 64], [62, 64], [62, 30], [28, 30]], B = F.map(([x, y]) => [x + 16, y - 14]), V = F.concat(B);
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    const face = /face diagonal|mirror plane|half the (applied )?voltage/.test(s);
    E.forEach(([a, b]) => { line(V[a][0], V[a][1], V[b][0], V[b][1], C.soft, 0.5); const mx = (V[a][0] + V[b][0]) / 2, my = (V[a][1] + V[b][1]) / 2; circ(mx, my, 1, '#1a1a1d', C.soft, 0.4); });
    if (face) {
      const A = 0, Bn = 2, mid = [1, 3, 5, 7];
      E.forEach(([a, b]) => { const u = cyc(t, 2); circ(lerp(V[a][0], V[b][0], u), lerp(V[a][1], V[b][1], u), 0.6, 'rgba(255,211,107,.6)'); });
      circ(...V[A], 2, C.red); circ(...V[Bn], 2, C.green); circ(...V[4], 1.6, C.orange); circ(...V[6], 1.6, C.blue); mid.forEach((i) => circ(...V[i], 1.6, C.purple));
      text('in', V[A][0] - 4, V[A][1] + 3, C.red, 3); text('out', V[Bn][0] - 4, V[Bn][1] - 2, C.green, 3, 'right');
      text('purple corners: all at half the voltage', 50, 76, C.ink, 3.1); formula('face diagonal: R = 3r / 4', 89); return;
    }
    const A = 0, Bn = 6, g1 = [1, 3, 4], g2 = [2, 5, 7];
    E.forEach(([a, b]) => { const [p, q] = a === A || b === Bn ? [a, b] : g1.includes(a) && g2.includes(b) ? [a, b] : g1.includes(b) && g2.includes(a) ? [b, a] : [a, b]; const u = cyc(t, 2); circ(lerp(V[p][0], V[q][0], u), lerp(V[p][1], V[q][1], u), 0.7, C.yellow); });
    circ(...V[A], 2, C.red); circ(...V[Bn], 2, C.green); g1.forEach((i) => circ(...V[i], 1.6, C.orange)); g2.forEach((i) => circ(...V[i], 1.6, C.blue));
    text('in', V[A][0] - 4, V[A][1] + 3, C.red, 3); text('out', V[Bn][0] + 4, V[Bn][1] - 2, C.green, 3, 'left');
    if (/inject|follow it|split the current|potential drops/.test(s)) { text('I/3, then I/6, then I/3', 50, 76, C.yellow, 3.1); formula('V = (I/3 + I/6 + I/3) r = 5Ir / 6', 89); return; }
    text(/join two points|look alike/.test(s) ? 'only join points the symmetry swaps with the terminals fixed' : 'same colour: same potential', 50, 76, C.ink, 3);
    const r = got(s, /twelve ([\d.]+) ?ω/);
    formula(r ? `body diagonal: R = 5r / 6 = ${sig(5 * r / 6, 2)} Ω` : 'body diagonal: R = 5r / 6', 89);
  });
  def('lr', /self.inductance|μ₀n²a|lr circuit|time constant l ?\/ ?r|½ ?li²|a half li|breaking a circuit|inductor (resists|acts like)|ideal inductor acts|solenoid of [\d.]+ turns|iron.cored coil|resists changes in current/, (t, s) => {
    s = clean(s);
    const N = got(s, /solenoid of ([\d.]+) turns/);
    if (N) {
      for (let i = 0; i < 12; i++) { const x = 18 + i * 5; k.ctx.strokeStyle = C.orange; k.ctx.lineWidth = 0.6; k.ctx.beginPath(); k.ctx.ellipse(x, 30, 2, 10, 0, 0, TAU); k.ctx.stroke(); }
      for (let i = 0; i < 3; i++) arrow(14, 26 + i * 4, 86, 26 + i * 4, 'rgba(127,180,255,.6)', 0.4, 1.3);
      const l = got(s, /([\d.]+) cm long/) / 100, A = got(s, /cross.section of ([\d.]+) cm²/) * 1e-4, R = got(s, /with ([\d.]+) ω/), L = 4e-7 * Math.PI * N * N * A / l;
      note(`L = μ₀N²A / l = 4π × 10⁻⁷ × ${N}² × ${(A * 1e4).toFixed(1)} × 10⁻⁴ ÷ ${l.toFixed(2)} ≈ ${(L * 1000).toFixed(2)} mH`, 54, C.ink, 2.9);
      if (R) formula(`τ = L / R = ${(L * 1000).toFixed(2)} mH ÷ ${raw(s, /with ([\d.]+) ω/)} Ω ≈ ${(L / R * 1000).toFixed(2)} ms`, 72);
      note('μ₀ in H/m, areas in m², lengths in m', 88, C.soft, 3); return;
    }
    const Lh = got(s, /coil of ([\d.]+) h\b/), I = got(s, /carrying ([\d.]+) a\b/);
    if (/½li|half li|spark|stores|energy stored/.test(s) || Lh) {
      for (let i = 0; i < 4; i++) arc(30, 24 + i * 6, 3, -Math.PI / 2, Math.PI / 2, C.ink, 0.6); line(30, 18, 30, 21, C.ink, 0.5); line(30, 45, 30, 48, C.ink, 0.5);
      const f = 1 - ph(cyc(t, 4) * 4, 2, 2.4); rect(44, 20, 44 * f, 6, C.orange, null, 0, 1); text('energy in the field', 66, 15, C.orange, 3);
      alpha(1 - f, () => { text('spark!', 54, 34, C.yellow, 3.6, 'center', 700); });
      if (Lh && I) { const E = 0.5 * Lh * I * I, dt = /millisecond/.test(s) ? 1e-3 : null; note(`½LI² = ½ × ${raw(s, /coil of ([\d.]+) h/)} × ${raw(s, /carrying ([\d.]+) a/)}² = ${sig(E, 2)} J`, 56, C.ink, 3.1); if (dt) formula(`back EMF ≈ LI / Δt = ${grp(Lh * I / dt)} V`, 72); return; }
      formula('energy stored = ½LI²', 66); note('break the circuit fast: a big back EMF, a spark', 80, C.soft, 3); return;
    }
    line(8, 14, 40, 14, C.ink, 0.5); line(8, 14, 8, 40, C.ink, 0.5); line(8, 40, 40, 40, C.ink, 0.5); k.cell(8, 27, 8); rect(18, 12, 8, 4, '#1a1a1d', C.ink, 0.5); text('R', 22, 9, C.soft, 2.8);
    for (let i = 0; i < 4; i++) arc(40, 18 + i * 5.5, 2.75, -Math.PI / 2, Math.PI / 2, C.ink, 0.6); text('L', 46, 27, C.soft, 3);
    const gx = 56, gy = 42; axes(gx, gy, 38, 28, 't', 'I'); const q = cyc(t, 5) * 1.25;
    curve((x) => gy - 26 * (1 - Math.exp(-(x - gx) / 7)), gx, gx + 36 * Math.min(1, q), C.orange, 0.8);
    line(gx, gy - 26, gx + 36, gy - 26, C.faint, 0.3, [1, 1]); text('E / R', gx + 37, gy - 26, C.soft, 2.6, 'left');
    if (/just after/.test(s)) { circ(gx, gy, 1.4, C.red); note('at first: I = 0, the inductor acts like a break', 60, C.red, 3.1); }
    else if (/long time later|plain wire/.test(s)) { circ(gx + 36, gy - 26, 1.4, C.green); note('in the end: I = E / R, like a plain wire', 60, C.green, 3.1); }
    else note('the back EMF slows the change, not the current', 60, C.ink, 3.1);
    formula(/self.inductance/.test(s) ? 'L = μ₀N²A / l' : 'I = (E/R)(1 − e^(−t/τ)),  τ = L / R', 76);
  });
  def('lc', /\blc\b|lc circuit|1 ?\/ ?√ ?\(?lc|would oscillate because of the circuit.s inductance/, (t) => {
    const w = 1.6, q = Math.cos(t * w), i = Math.sin(t * w);
    line(16, 20, 84, 20, C.ink, 0.5); line(16, 60, 84, 60, C.ink, 0.5); line(16, 20, 16, 36, C.ink, 0.5); line(16, 44, 16, 60, C.ink, 0.5);
    line(10, 36, 22, 36, C.ink, 0.8); line(10, 44, 22, 44, C.ink, 0.8);
    const n = Math.round(Math.abs(q) * 4); for (let j = 0; j < n; j++) { text(q > 0 ? '+' : '−', 11 + j * 3.4, 33, C.red, 3, 'center', 700); text(q > 0 ? '−' : '+', 11 + j * 3.4, 47.5, C.blue, 3, 'center', 700); }
    line(84, 20, 84, 28, C.ink, 0.5); line(84, 52, 84, 60, C.ink, 0.5); for (let j = 0; j < 4; j++) arc(84, 31 + j * 6, 3, -Math.PI / 2, Math.PI / 2, C.ink, 0.6);
    for (let j = 0; j < 4; j++) { const u = (cyc(t, 3) * (i >= 0 ? 1 : -1) + j / 4 + 1) % 1; circ(lerp(20, 80, u), 60, 0.9, C.yellow); }
    text('C', 4, 40, C.soft, 3.4); text('L', 92, 40, C.soft, 3.4);
    rect(26, 68, 46 * q * q, 3.6, C.blue, null, 0, 1); text('electric', 24, 70, C.blue, 2.8, 'right');
    rect(26, 75, 46 * i * i, 3.6, C.orange, null, 0, 1); text('magnetic', 24, 77, C.orange, 2.8, 'right');
    formula('ω = 1 / √(LC)', 90);
  });
  def('helix', /helix|spirals?\b|cycloid|e ?× ?b|e cross b|drift(s|ing)? sideways|v ?_?drift|v drift|q ?\( ?e ?\+ ?v|crossed fields|auroral?|magnetic bottle|component along b|along the field is unaffected|v = e\/b|feels no net force|frame moving at e\/b|the drift speed is/, (t, s) => {
    s = clean(s);
    if (/cycloid|drift|e ?× ?b|e\/b|e over b|crossed/.test(s)) {
      dots(4, 14, 92, 62, 9); arrow(92, 70, 92, 54, C.orange, 0.7, 1.8); text('E', 95, 62, C.orange, 3.4, 'left', 600); text('B out of the page', 6, 10, C.blue, 2.8, 'left');
      const R = 7, ph2 = t * 2.4, X = (p) => 8 + R * (p - Math.sin(p)) * 0.9, Y = (p) => 72 - R * (1 - Math.cos(p)) * 1.4;
      path((c) => { for (let p = 0; p <= ph2; p += 0.08) { const x = X(p); if (x > 90) break; p ? c.lineTo(x, Y(p)) : c.moveTo(x, Y(p)); } }, C.green, 0.7);
      if (X(ph2) < 90) circ(X(ph2), Y(ph2), 1.4, C.red);
      const E = got(s, /e = ([\d.]+ × 10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|[\d.]+) v\/m/), B = got(s, /b = ([\d.]+) t\b/);
      if (E && B) { formula(`drift speed E / B = ${sci(E / B, 2)} m/s`, 88); note('the same for electrons and protons', 97, C.soft, 3); return; }
      formula('drift speed = E / B', 88); if (/rest|stops/.test(s)) note('it stops for an instant at the bottom of each loop', 97, C.soft, 3); return;
    }
    arrow(6, 70, 94, 70, C.blue, 0.7, 2); text('B', 94, 74, C.blue, 3.4, 'right', 600);
    const L = 76 * cyc(t, 6), r = 14;
    for (let u = 0; u < L; u += 0.25) { const a = u * 0.42, z = Math.sin(a); circ(12 + u + 6 * z, 40 + r * Math.cos(a), 0.35, z > 0 ? C.green : 'rgba(134,227,182,.3)'); }
    const a = L * 0.42; circ(12 + L + 6 * Math.sin(a), 40 + r * Math.cos(a), 1.6, C.red);
    note('circles across B, slides along B: a helix', 82, C.ink, 3.1); formula(/q ?\( ?e ?\+|total force/.test(s) ? 'F = q(E + v × B)' : 'r = m v⊥ / qB', 92);
  });
  def('biot', /biot|savart|ampère|ampere.s law|μ ?₀ ?i|mu 0 i|field of a (long|straight) wire|circles? round (the|a) wire|piece of current|current loop|loop of current|centre of a circular loop|thick wire|cable carrying [\d.]+ a makes|turns per metre carrying/, (t, s) => {
    s = clean(s);
    if (/turns per metre/.test(s)) {
      for (let i = 0; i < 12; i++) { const x = 18 + i * 5.6; k.ctx.strokeStyle = C.yellow; k.ctx.lineWidth = 0.6; k.ctx.beginPath(); k.ctx.ellipse(x, 36, 2, 12, 0, 0, TAU); k.ctx.stroke(); }
      for (let i = 0; i < 4; i++) arrow(12, 29 + i * 4.6, 90, 29 + i * 4.6, 'rgba(127,180,255,.7)', 0.4, 1.3);
      const n = got(s, /([\d.]+) turns per metre/), I = got(s, /carrying ([\d.]+) a\b/);
      if (n && I) note(`B = μ₀nI = 4π × 10⁻⁷ × ${n} × ${raw(s, /carrying ([\d.]+) a/)} ≈ ${(4e-7 * Math.PI * n * I * 1000).toFixed(1)} mT`, 64, C.ink, 3.1);
      formula('uniform inside: B = μ₀nI', 80); return;
    }
    if (/circular loop/.test(s)) {
      k.ctx.strokeStyle = C.yellow; k.ctx.lineWidth = 0.9; k.ctx.beginPath(); k.ctx.ellipse(50, 40, 26, 9, 0, 0, TAU); k.ctx.stroke();
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(50 + 26 * Math.cos(a), 40 + 9 * Math.sin(a), 50, 40, C.faint, 0.3, [1, 1]); }
      arrow(50, 40, 50, 18, C.blue, 0.8, 1.8); text('B', 53, 20, C.blue, 3.4, 'left', 600); text('every piece at distance R, at right angles', 50, 60, C.ink, 3);
      formula('at the centre: B = μ₀I / 2R', 80); return;
    }
    if (/thick wire/.test(s)) {
      axes(10, 70, 82, 56, 'r', 'B'); const a = 30; line(10 + a, 70, 10 + a, 16, C.faint, 0.3, [1, 1]); text('a', 10 + a, 74, C.soft, 3);
      curve((x) => 70 - 46 * (x - 10) / a, 10, 10 + a, C.orange, 0.9); curve((x) => 70 - 46 * a / (x - 10), 10 + a, 92, C.blue, 0.9);
      text('inside: B ∝ r', 26, 34, C.orange, 3); text('outside: B ∝ 1/r', 70, 40, C.blue, 3);
      formula('inside: B = μ₀Ir / 2πa²', 86); return;
    }
    line(50, 6, 50, 92, C.ink, 1); arrow(50, 60, 50, 40, C.yellow, 1, 2.4); text('I', 54, 46, C.yellow, 3.6, 'left', 600);
    const g = k.ctx; [9, 18, 28].forEach((rx, i) => { g.strokeStyle = `rgba(127,180,255,${0.7 - i * 0.18})`; g.lineWidth = 0.5; g.beginPath(); g.ellipse(50, 50, rx, rx * 0.3, 0, 0, TAU); g.stroke(); const a = -t * 2.4 / (i + 1); circ(50 + rx * Math.cos(a), 50 + rx * 0.3 * Math.sin(a), 1, C.blue); });
    text('weaker further out', 82, 30, C.soft, 3);
    const I = got(s, /carrying ([\d.]+) a\b/), r = got(s, /at ([\d.]+) cm\b/);
    if (I && r) { formula(`B = μ₀I / 2πr = ${sci(2e-7 * I / (r / 100), 2)} T`, 82); return; }
    formula(/ampère|ampere/.test(s) ? '∮B·dl = μ₀I_enc' : 'B = μ₀I / 2πr', 82); note('each bit of wire adds dB ∝ I dl sin θ / r²', 94, C.soft, 2.9);
  });
  def('railrod', /^(?!.*(stokes|reynolds|raindrop))(?=.*(rails?\b|sliding rod|rod (slid|mov|of length)|motional|disc spinning|spinning disc|faraday disc|homopolar|axial field|bωr|b omega r|½bωl|copper disc|wingspan|steady driving force|heat produced in the resistor|heats the resistor|b squaredl squared|b²l²|eddy currents|if instead b is vertical|rotating rod|factor of ½ for the rotating))/, (t, s) => {
    s = clean(s);
    if (/disc|homopolar|axial|spinning|rotating rod|½bωl|factor of ½/.test(s)) {
      dots(14, 10, 72, 62, 9); circ(50, 40, 24, /disc|homopolar/.test(s) ? 'rgba(185,194,207,.14)' : null, /disc|homopolar/.test(s) ? C.metal : null, 0.7);
      const a = t * 2; line(50, 40, 50 + 24 * Math.cos(a), 40 + 24 * Math.sin(a), C.orange, 0.8); circ(50, 40, 1.4, C.ink);
      for (let i = 1; i <= 3; i++) { const r = 24 * i / 3; arrow(50 + r * Math.cos(a), 40 + r * Math.sin(a), 50 + r * Math.cos(a) - 5 * i / 3 * Math.sin(a), 40 + r * Math.sin(a) + 5 * i / 3 * Math.cos(a), C.green, 0.4, 1.1); }
      text(/factor of ½/.test(s) ? 'speed grows from 0 to ωl: average ωl/2' : 'centre to rim', 50, 72, C.orange, 3);
      const r = got(s, /radius ([\d.]+) cm/), n = got(s, /([\d.]+) turns a minute/), B = got(s, /in a ([\d.]+) t field/);
      if (r && n && B) { const w = n * TAU / 60; formula(`½Bωl² = ½ × ${raw(s, /in a ([\d.]+) t/)} × ${w.toFixed(0)} × ${(r / 100).toFixed(2)}² ≈ ${(0.5 * B * w * (r / 100) ** 2).toFixed(1)} V`, 86); return; }
      formula('ε = ½ B ω l²', 86); return;
    }
    if (/wingspan/.test(s)) {
      poly([[10, 44], [90, 44], [86, 40], [14, 40]], 'rgba(185,194,207,.16)', C.metal, 0.5); line(50, 30, 50, 54, C.metal, 1.4);
      for (let i = 0; i < 5; i++) arrow(14 + i * 18, 70, 14 + i * 18, 58, 'rgba(127,180,255,.6)', 0.4, 1.3); text('vertical B', 92, 64, C.blue, 2.8, 'right');
      const L = got(s, /([\d.]+) m wingspan/), v = got(s, /at ([\d.]+) m\/s/), B = got(s, /field of ([\d.]+) μt/);
      if (L && v && B) formula(`BLv = ${raw(s, /field of ([\d.]+) μt/)} × 10⁻⁶ × ${L} × ${v} = ${(B * 1e-6 * L * v).toFixed(2)} V`, 80);
      note('a wire along the wing gets the same EMF: no current', 92, C.soft, 3); return;
    }
    if (/vertical rails|drop a|gravity does work/.test(s)) {
      line(20, 8, 20, 74, C.metal, 1); line(44, 8, 44, 74, C.metal, 1); line(20, 8, 44, 8, C.ink, 0.5); rect(28, 6, 8, 4, '#1a1a1d', C.ink, 0.5);
      const q = cyc(t, 4), y = 14 + 56 * (q * q * 0.3 + q * 0.7); line(17, y, 47, y, C.orange, 1.6); arrow(32, y, 32, y + 8, C.blue, 0.6, 1.4); text('mg', 34, y + 7, C.blue, 2.8, 'left');
      const gx = 56, gy = 46; axes(gx, gy, 38, 30, 't', 'v'); curve((x) => gy - 26 * (1 - Math.exp(-(x - gx) / 7)), gx, gx + 36, C.orange, 0.8); line(gx, gy - 26, gx + 36, gy - 26, C.faint, 0.3, [1, 1]);
      const m = got(s, /drop a ([\d.]+) g rod/), l = got(s, /([\d.]+) m long/), B = got(s, /([\d.]+) t field/), R = got(s, /with ([\d.]+) ω/);
      if (m && l && B && R) { const vt = m / 1000 * g0 * R / (B * B * l * l), tau = m / 1000 * R / (B * B * l * l); text(`v_t = ${vt.toFixed(2)} m/s`, gx + 20, gy - 29.5, C.soft, 2.8); note(`v_t = mgR / B²l² ≈ ${vt.toFixed(2)} m/s,  τ = mR / B²l² ≈ ${tau.toFixed(2)} s`, 84, C.ink, 3); return; }
      const P = raw(s, /work at ([\d.]+) w/), I = raw(s, /current of ([\d.]+) a/);
      if (P && I) { note(`gravity: ${P} W   resistor: ${I}² × ${raw(s, /× ([\d.]+), which/) || 'R'} ≈ ${P} W`, 84, C.ink, 3); return; }
      formula('terminal speed: mg = B²l²v / R', 84); return;
    }
    const x = 26 + 56 * cyc(t, 4);
    dots(12, 22, 84, 46, 9); rect(12, 22, x - 12, 46, 'rgba(134,227,182,.08)');
    line(8, 22, 96, 22, C.metal, 1); line(8, 68, 96, 68, C.metal, 1); line(10, 22, 10, 68, C.ink, 0.5); rect(8, 40, 4, 10, '#1a1a1d', C.ink, 0.5);
    line(x, 18, x, 72, C.orange, 1.6); arrow(x, 45, x + 10, 45, C.green, 0.7, 1.8); text('v', x + 12, 45, C.green, 3.2, 'left', 600);
    text('B out of the page', 12, 14, C.blue, 2.8, 'left'); text('l', x - 4, 30, C.orange, 3.2, 'center', 600);
    if (/inclin|sloping|cos θ|b is vertical|sin θ|sin theta/.test(s)) {
      if (/vertical|cos θ|cos² θ/.test(s)) { note('B vertical, rails sloping: one cos θ in the EMF, one in the force', 80, C.ink, 2.9); formula('v_t = mgR sin θ / (B²l² cos²θ)', 91); return; }
      note('B at right angles to the sloping rails: g becomes g sin θ', 80, C.ink, 3); formula(/dv over dt/.test(s) ? 'm dv/dt = mg sin θ − B²l²v / R' : 'v_t = mgR sin θ / B²l²', 91); return;
    }
    if (/braking|b²l²|b squaredl|steady driving|terminal|heat produced|eddy/.test(s)) { arrow(x - 1, 56, x - 12, 56, C.red, 0.7, 1.6); text('braking', x - 14, 60, C.red, 2.8, 'right'); note('braking force grows with speed, like a fluid drag', 80, C.ink, 3.1); formula('F = B²l²v / R', 91); return; }
    if (/free charge|qvb/.test(s)) { for (let i = 0; i < 3; i++) arrow(x + 2, 60 - i * 14, x + 2, 52 - i * 14, C.yellow, 0.4, 1.2); note('qvB pushes each charge along the rod', 80, C.ink, 3.1); formula('ε = B l v', 91); return; }
    note('the loop\'s area, so its flux, grows every second', 80, C.ink, 3.1); formula('ε = B l v', 91);
  });

  /* ================= waves and optics ================= */
  def('wavestring', /piece of string|small piece|tension pulls|wave equation|∂²|√ ?\(?t ?\/ ?μ|t over mu|keeps its shape|flick sent|mass per metre/, (t, s) => {
    s = clean(s);
    const xc = 4 + 92 * cyc(t, 4), y0 = 40, f = (x) => y0 - 14 * Math.exp(-(((x - xc) / 9) ** 2));
    curve(f, 2, 98, C.blue, 0.8, null, 120);
    const x1 = xc - 9, x2 = xc - 4; path((c) => { for (let x = x1; x <= x2; x += 0.5) x === x1 ? c.moveTo(x, f(x)) : c.lineTo(x, f(x)); }, C.orange, 1.6);
    const sl = (x) => (f(x + 0.2) - f(x - 0.2)) / 0.4, T = (x, sg) => { const m = Math.hypot(1, sl(x)); arrow(x, f(x), x + sg * 9 / m, f(x) + sg * 9 * sl(x) / m, C.orange, 0.5, 1.4); };
    if (x1 > 4 && x2 < 96) { T(x1, -1); T(x2, 1); }
    const mu = got(s, /([\d.]+) g of mass per metre/), Tn = got(s, /under ([\d.]+) n of tension/);
    if (mu && Tn) { const v = Math.sqrt(Tn / (mu / 1000)), L = got(s, /([\d.]+) m long/); formula(`v = √(${Tn} ÷ ${(mu / 1000).toFixed(4)}) ≈ ${v.toFixed(0)} m/s`, 72); if (L) note(`lowest note f = v / 2L = ${v.toFixed(0)} ÷ ${(2 * L).toFixed(1)} ≈ ${(v / 2 / L).toFixed(0)} Hz`, 86, C.ink, 3.1); return; }
    note('the two tension pulls differ in direction: a net sideways force', 66, C.ink, 3); formula('v = √(T / μ)', 80);
    note('a pulse keeps its shape as it travels', 92, C.soft, 3);
  });
  def('beats', /^(?!.*(damp|decaying|modal|only the component))(?=.*(beats?\b|beat frequency|f ?1 ?− ?f ?2|f 1 minus f 2|group velocity|phase velocity|dispersion|wave packet|envelope|swell|carrier wave))/, (t, s) => {
    s = clean(s);
    const f1 = 1.0, f2 = 1.12, sh = t * 6;
    if (/group|phase velocity|dispersion|packet|swell|carrier/.test(s)) {
      const xc = 10 + (t * 8) % 80, ph1 = t * 14;
      curve((x) => 36 - 14 * Math.exp(-(((x - xc) / 12) ** 2)) * Math.cos((x * 0.9) - ph1), 2, 98, C.blue, 0.7, null, 160);
      curve((x) => 36 - 14 * Math.exp(-(((x - xc) / 12) ** 2)), 2, 98, C.orange, 0.4, [1, 1]);
      text('crests move at the phase velocity', 50, 58, C.blue, 3); text('the envelope (energy) at the group velocity', 50, 65, C.orange, 3);
      const Ts = every(s, /([\d.]+) s swell/g), T1 = got(s, /period of ([\d.]+) s/);
      if (Ts.length >= 2) { const [a, b] = Ts, va = g0 * a / (4 * Math.PI), vb = g0 * b / (4 * Math.PI), D = 86400 / (1 / vb - 1 / va); note(`group speeds: ${a} s → ${va.toFixed(1)} m/s,  ${b} s → ${vb.toFixed(1)} m/s`, 76, C.ink, 3); formula(`a day apart: D ≈ ${grp(Math.round(D / 1e5) * 100)} km`, 88); return; }
      if (T1) { note(`T = ${T1} s:  λ = gT²/2π ≈ ${r2(g0 * T1 * T1 / TAU, 2)} m,  crests ${(g0 * T1 / TAU).toFixed(1)} m/s`, 76, C.ink, 3); formula(`energy arrives at v_g = ${(g0 * T1 / (2 * TAU)).toFixed(1)} m/s`, 88); return; }
      formula(/deep|gt|half/.test(s) ? 'deep water: v_g = ½ v_p' : 'v_g = dω / dk', 86); return;
    }
    curve((x) => 18 - 5 * Math.sin((x + sh) * f1), 4, 96, 'rgba(127,180,255,.8)', 0.5, null, 160);
    curve((x) => 34 - 5 * Math.sin((x + sh) * f2), 4, 96, 'rgba(255,184,107,.8)', 0.5, null, 160);
    curve((x) => 60 - 5 * (Math.sin((x + sh) * f1) + Math.sin((x + sh) * f2)), 4, 96, C.ink, 0.6, null, 200);
    curve((x) => 60 - 10 * Math.abs(Math.cos((x + sh) * (f2 - f1) / 2)), 4, 96, C.green, 0.4, [1, 1]);
    text('add them:', 4, 46, C.soft, 2.8, 'left');
    const f0 = got(s, /against a ([\d.]+) hz fork/), b = got(s, /hears ([\d.]+) beats/);
    if (f0 && b) { formula(`string at ${f0 - b} Hz or ${f0 + b} Hz`, 80); note(/speed up to/.test(s) ? `tighten, beats speed up: it was ${f0 + b} Hz` : `fork ${f0} Hz, ${b} beats a second`, 92, C.soft, 3); return; }
    if (/envelope, which has frequency|two beats per envelope/.test(s)) { formula('envelope (f₁ − f₂)/2: two beats per cycle', 86); return; }
    formula(/15 hz|rough/.test(s) ? 'beyond about 15 Hz: roughness, not beats' : 'beat frequency = |f₁ − f₂|', 86);
  });
  def('fermat', /^(?!.*(2nt|grating|thin sheet|number of orders|ellipse))(?=.*(fermat|least time|travel time is stationary|time is stationary|lifeguard|mirage|least optical path|∫ ?n ?ds|∫n ds))/, (t, s) => {
    s = clean(s);
    rect(4, 8, 92, 40, 'rgba(255,211,107,.08)'); rect(4, 48, 92, 40, 'rgba(90,160,255,.16)'); line(4, 48, 96, 48, C.soft, 0.4);
    const v1 = got(s, /runs on sand at ([\d.]+) m\/s/), v2 = got(s, /swims at only ([\d.]+) m\/s/), life = v1 && v2;
    const A = [16, 16], B = [80, 80], tt = (x) => Math.hypot(x - A[0], 48 - A[1]) / (life ? v1 : 2) + Math.hypot(B[0] - x, B[1] - 48) / (life ? v2 : 1);
    let best = 16, bt = 1e9; for (let x = 16; x <= 80; x += 0.2) { const v = tt(x); if (v < bt) { bt = v; best = x; } }
    const cands = [30, 48, 66, 80], on = Math.floor(t / 1.2);
    cands.forEach((x, i) => alpha(on >= i ? 0.6 : 0.15, () => { line(A[0], A[1], x, 48, C.soft, 0.35); line(x, 48, B[0], B[1], C.soft, 0.35); }));
    alpha(ph(t, 5, 5.8), () => { line(A[0], A[1], best, 48, C.green, 0.8); line(best, 48, B[0], B[1], C.green, 0.8); text('quickest', best + 2, 52, C.green, 2.8, 'left'); });
    circ(...A, 1.8, C.orange); circ(...B, 1.8, C.red); text('start', 16, 12, C.orange, 2.8); text('end', 86, 84, C.red, 2.8, 'left');
    text(life ? `sand: ${raw(s, /sand at ([\d.]+) m\/s/)} m/s` : 'fast medium', 90, 14, C.soft, 2.8, 'right'); text(life ? `water: ${raw(s, /swims at only ([\d.]+) m\/s/)} m/s` : 'slow medium', 90, 58, C.soft, 2.8, 'right');
    if (life) note('runs further on sand, swims less: it bends like light', 80, C.ink, 3);
    formula(/∫|n ds/.test(s) ? 't = (1/c) ∫ n ds is stationary' : 'light takes the path of stationary time', 92);
  });
  def('optpath', /^(?!.*(2nt|slit|sheet|least optical))(?=.*(optical path|n times the distance|block of glass [\d.]+ m thick))/, (t, s) => {
    s = clean(s);
    rect(36, 46, 28, 22, C.glass, C.blue, 0.5); text('n', 50, 72, C.blue, 3);
    const p = cyc(t, 3);
    const inside = (x) => x > 36 && x < 64, pos = (q) => { let x = 8, need = q * 112; const step = 0.5; while (need > 0 && x < 92) { need -= inside(x) ? step * 1.5 : step; x += step; } return x; };
    line(8, 28, 92, 28, C.soft, 0.3, [1, 1]); line(8, 57, 92, 57, C.soft, 0.3, [1, 1]);
    circ(Math.min(92, 8 + p * 112), 28, 1.6, C.yellow); circ(pos(p), 57, 1.6, C.orange);
    text('vacuum', 6, 24, C.soft, 2.8, 'left'); text('through glass', 6, 53, C.soft, 2.8, 'left');
    const d = got(s, /glass ([\d.]+) m thick/), n = got(s, /n = ([\d.]+) has/);
    if (d && n) { note(`optical path = n d = ${raw(s, /n = ([\d.]+) has/)} × ${raw(s, /glass ([\d.]+) m thick/)} = ${(n * d).toFixed(1)} m`, 80, C.ink, 3.1); formula(`${(n * d / 0.3).toFixed(1)} ns instead of ${(d / 0.3).toFixed(1)} ns`, 91); return; }
    formula('optical path = n × distance', 84); note('the distance light would cover in a vacuum in that time', 95, C.soft, 2.9);
  });
  def('sheetslit', /thin sheet|cover one of young|\bmica\b|moves the pattern the wrong way|central fringe moves towards/, (t, s) => {
    s = clean(s);
    line(20, 8, 20, 30, C.ink, 1); line(20, 34, 20, 46, C.ink, 1); line(20, 50, 20, 72, C.ink, 1);
    rect(21, 29, 4, 6, 'rgba(196,155,255,.4)', C.purple, 0.4); text('sheet', 27, 26, C.purple, 2.8, 'left');
    const sh = -10 * ph(t, 0.6, 2.4); line(84, 8, 84, 72, C.soft, 0.4);
    for (let m = -3; m <= 3; m++) { const y = 40 + sh + m * 8; if (y > 8 && y < 72) { line(84, y, 92, y, m === 0 ? C.green : C.yellow, m === 0 ? 1.2 : 0.6); } }
    line(25, 32, 84, 40 + sh, 'rgba(134,227,182,.4)', 0.4); line(25, 48, 84, 40 + sh, 'rgba(134,227,182,.4)', 0.4);
    text('centre moves towards the covered slit', 52, 78, C.ink, 3);
    const tt = got(s, /mica ([\d.]+) μm thick/), n = got(s, /n = ([\d.]+)/), lam = got(s, /with ([\d.]+) nm light/);
    if (tt && n && lam) { formula(`(n − 1)t / λ = ${(n - 1).toFixed(2)} × ${raw(s, /mica ([\d.]+) μm/)} ÷ ${(lam / 1000).toFixed(2)} ≈ ${((n - 1) * tt / (lam / 1000)).toFixed(1)} fringes`, 90); return; }
    formula('shift = (n − 1)t / λ fringes', 90);
  });
  def('orders', /\bgrating|number of orders|highest order|lines per mm|lines per millimetre|(?<!mass )spectrometer|m max/, (t, s) => {
    s = clean(s);
    line(14, 8, 14, 76, C.ink, 0.8); for (let y = 10; y < 76; y += 2.5) line(12.5, y, 15.5, y, C.soft, 0.3);
    for (let i = 0; i < 3; i++) { const x = 4 + ((t * 6 + i * 3) % 9); line(x, 20, x, 64, 'rgba(255,211,107,.4)', 0.4); }
    const N = got(s, /([\d.]+) lines per mm/), lam = got(s, /([\d.]+) nm/), dl = N && lam ? 1e6 / N / lam : 2.83;
    for (let m = -3; m <= 3; m++) {
      const sn = m / dl; if (Math.abs(sn) >= 1) { if (m > 0) text(`m = ${m}: sin θ > 1, none`, 60, 76, C.red, 3); continue; }
      const a = Math.asin(sn), L = 38 * ph(t, 0.4 + Math.abs(m) * 0.4, 1 + Math.abs(m) * 0.4);
      line(14, 42, 14 + L * Math.cos(a), 42 - L * Math.sin(a), m === 0 ? C.ink : C.yellow, 0.6);
      if (m >= 0) text(N && lam && m > 0 ? `m = ${m}: ${deg(a).toFixed(1)}°` : `m = ${m}`, 16 + 39 * Math.cos(a), 42 - 39 * Math.sin(a) - 2.5, m ? C.yellow : C.soft, 2.9, 'left');
    }
    if (N) { formula(`d = 1 / ${N} mm = ${(1000 / N).toFixed(2)} μm`, 86); if (lam) note(`d / λ = ${dl.toFixed(2)}: highest order ${Math.floor(dl)}`, 96, C.soft, 3); return; }
    formula('d sin θ = mλ,  m ≤ d / λ', 86);
  });
  def('ellmirror', /ellipse.shaped mirror|inside an ellipse|stationary is not always a minimum|focus to the wall/, (t) => {
    const a = 40, b = 26, c = Math.sqrt(a * a - b * b), cx = 50, cy = 42;
    const g = k.ctx; g.strokeStyle = C.metal; g.lineWidth = 0.9; g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, TAU); g.stroke();
    circ(cx - c, cy, 1.6, C.orange); circ(cx + c, cy, 1.6, C.green); text('F₁', cx - c, cy + 5, C.orange, 3); text('F₂', cx + c, cy + 5, C.green, 3);
    for (let i = 0; i < 7; i++) { const th = 0.4 + i * 0.75 + 0.15 * Math.sin(t * 0.6), x = cx + a * Math.cos(th), y = cy + b * Math.sin(th); alpha(ph(t, i * 0.3, i * 0.3 + 0.6), () => { line(cx - c, cy, x, y, 'rgba(255,211,107,.6)', 0.4); line(x, y, cx + c, cy, 'rgba(255,211,107,.6)', 0.4); }); }
    note('every path F₁ → wall → F₂ has the same length', 78, C.ink, 3.1); formula('stationary, not a minimum', 90);
  });
  def('thinfilm', /^(?!.*(vacuum|chamber|mean free path|two surfaces, so))(?=.*(thin film|soap film|oil (film|on water)|newton.s rings|anti.?reflect|coating|2nt|phase change of|half.wavelength (shift|flip)|count the flips|zero or two flips|film of thickness|flips the wave|reflection off a higher index))/, (t, s) => {
    s = clean(s);
    const two = /coating|anti|two flips|zero or two/.test(s), one = /soap|one flip/.test(s) && !two;
    rect(4, 40, 92, 10, 'rgba(196,155,255,.22)'); line(4, 40, 96, 40, C.purple, 0.4); line(4, 50, 96, 50, C.purple, 0.4);
    if (two) rect(4, 50, 92, 14, 'rgba(160,200,255,.12)');
    const p = ph(t, 0.2, 1.4);
    line(12, 10, lerp(12, 36, p), lerp(10, 40, p), C.yellow, 0.7);
    alpha(ph(t, 1.2, 1.8), () => { arrow(36, 40, 58, 12, C.yellow, 0.6, 1.6); line(36, 40, 44, 50, C.yellow, 0.5); line(44, 50, 52, 40, C.yellow, 0.5); arrow(52, 40, 74, 12, C.orange, 0.6, 1.6); });
    alpha(ph(t, 1.8, 2.4), () => {
      text(two || one ? 'top: flip' : 'top', 58, 8, C.yellow, 2.8, 'center'); text(two ? 'bottom: flip' : one ? 'bottom: no flip' : 'bottom', 82, 18, C.orange, 2.8, 'center');
      text('extra path 2nt', 50, 46, C.ink, 2.9); text(two ? 'film on glass' : one ? 'film in air' : 'film', 92, 46, C.soft, 2.6, 'right');
    });
    const tt = got(s, /film ([\d.]+) nm thick/), n = got(s, /n = ([\d.]+)/), lam = got(s, /light of ([\d.]+) nm/);
    if (tt) { const p2 = got(s, /2nt = ([\d.]+) nm/) || 2 * 1.33 * tt; note(`2nt = ${grp(p2)} nm: bright at ${(p2 / 1.5).toFixed(0)} nm and ${(p2 / 2.5).toFixed(0)} nm`, 66, C.ink, 3.1); formula('bright: 2nt = (m + ½)λ', 80); note('red plus violet: it looks magenta', 92, C.soft, 3); return; }
    if (n && lam && /coating/.test(s)) { formula(`t = λ / 4n = ${lam} ÷ (4 × ${raw(s, /n = ([\d.]+)/)}) ≈ ${r2(lam / (4 * n), 2)} nm`, 72); note('red and blue only partly cancelled: faintly purple', 86, C.soft, 3); return; }
    note(two ? 'two flips cancel out' : one ? 'one flip: half a wave' : 'the two reflections add or cancel', 66, C.ink, 3.1);
    formula(two ? (/cancel|coating|anti/.test(s) ? 'cancels when 2nt = λ/2' : 'bright: 2nt = mλ') : 'one flip: bright when 2nt = (m + ½)λ', 80);
    if (!one && !two) note('a flip only off a higher index', 92, C.soft, 3);
  });
  def('fibre', /fibres?\b|fibers?\b|numerical aperture|acceptance (angle|cone)|cladding|modal dispersion|steepest trapped ray|slowest trapped ray|smear into|delta t equals ln 1 over c/, (t, s) => {
    s = clean(s);
    rect(4, 30, 92, 24, 'rgba(127,180,255,.14)'); rect(4, 24, 92, 6, 'rgba(255,255,255,.05)'); rect(4, 54, 92, 6, 'rgba(255,255,255,.05)');
    text('core', 8, 42, C.soft, 2.6, 'left'); text('cladding', 8, 21, C.soft, 2.6, 'left');
    const zig = (slope, col, sp) => { const pts = []; let x = 4, y = 42, dy = slope; while (x < 96) { const yt = dy > 0 ? 54 : 30, dx = Math.abs((yt - y) / dy); pts.push([x, y]); x += dx; y = yt; dy = -dy; } pts.push([Math.min(x, 96), y]);
      const L = (t * 22 * sp) % 130; let sd = 0; path((c) => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const sg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (sd + sg > L) { const u = (L - sd) / sg; c.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); break; } sd += sg; c.lineTo(pts[i][0], pts[i][1]); } }, col, 0.6); };
    line(4, 42, Math.min(96, 4 + (t * 22) % 130), 42, C.green, 0.6); zig(0.6, C.orange, 1);
    const n1 = got(s, /core of index ([\d.]+)/), n2 = got(s, /cladding of ([\d.]+)/);
    if (n1 && n2) { const na = Math.sqrt(n1 * n1 - n2 * n2); note(`critical angle sin⁻¹(${n2} / ${n1}) ≈ ${deg(Math.asin(n2 / n1)).toFixed(1)}°`, 68, C.ink, 3.1); formula(`NA = √(${n1}² − ${n2}²) ≈ ${na.toFixed(2)}: up to ${deg(Math.asin(na)).toFixed(0)}°`, 82); return; }
    text('straight ray', 50, 66, C.green, 3); text('steep ray: further to go, arrives later', 50, 73, C.orange, 3);
    if (/ns after|smear/.test(s)) { formula(`Δt = (L n₁ / c)(n₁ / n₂ − 1)`, 86); return; }
    formula(/numerical|aperture|acceptance|cone|n₁|cladding|dispersion|steep|trapped|zigzag/.test(s) ? (/dispersion|steep|trapped|zigzag|delta t/.test(s) ? 'Δt = (L n₁ / c)(n₁ / n₂ − 1)' : 'NA = √(n₁² − n₂²)') : 'kept in by total internal reflection', 88);
  });
  def('apparent', /apparent depth|looks? (closer|shallow)|appears higher|real depth|d apparent|pool looks|traces them back|image rises|appears to be at|travelling microscope/, (t, s) => {
    s = clean(s);
    rect(4, 40, 92, 50, 'rgba(90,160,255,.18)'); line(4, 40, 96, 40, C.blue, 0.5);
    const O = [38, 80], S = [56, 40], Eye = [86, 10];
    const p = ph(t, 0.3, 2);
    line(O[0], O[1], lerp(O[0], S[0], p), lerp(O[1], S[1], p), C.orange, 0.7);
    alpha(ph(t, 1.8, 2.4), () => { arrow(S[0], S[1], Eye[0], Eye[1], C.orange, 0.7, 1.8); });
    const dirx = Eye[0] - S[0], diry = Eye[1] - S[1], u = (O[0] - S[0]) / dirx, ay = S[1] + diry * u;
    alpha(ph(t, 2.6, 3.2), () => { line(S[0], S[1], O[0], ay, C.soft, 0.4, [1, 1]); circ(O[0], ay, 1.8, null, C.soft, 0.5); text('looks here', O[0] - 3, ay, C.soft, 3, 'right'); });
    circ(O[0], O[1], 2, C.yellow); text('really here', O[0] - 3, O[1], C.yellow, 3, 'right'); k.eye(Eye[0], Eye[1], -1, 3);
    line(S[0], 30, S[0], 52, C.faint, 0.3, [1, 1]);
    const m = s.match(/([\d.]+) ?(m|cm) (deep|thick)/), n = got(s, /n = ([\d.]+)/);
    if (m && n) { const d = parseFloat(m[1]); text(`${m[1]} ${m[2]} ÷ ${raw(s, /n = ([\d.]+)/)} ≈ ${(d / n).toFixed(d / n < 10 ? 1 : 0)} ${m[2]}`, 72, 52, C.ink, 3.2, 'center', 600); const f = got(s, /fish ([\d.]+) m down/); if (f) text(`fish: ${raw(s, /fish ([\d.]+) m/)} ÷ ${raw(s, /n = ([\d.]+)/)} ≈ ${(f / n).toFixed(2)} m`, 72, 60, C.soft, 3); }
    formula(/critical angle/.test(s) ? 'at the critical angle it reaches the surface' : 'apparent depth = real depth / n', 95);
  });
  def('airy', /circular aperture|1\.22|just resolved|pupil [\d.]+ mm|headlights [\d.]+ m apart|hubble telescope|big telescopes are big|smallest separation|θ_?min|theta min is|angle must be in radians when you multiply|fine detail you need/, (t, s) => {
    s = clean(s);
    axes(8, 60, 86, 46, 'angle', 'intensity'); const sep = lerp(26, 12, loop(t, 3));
    const sinc = (x) => (x === 0 ? 1 : (Math.sin(x) / x) ** 2);
    curve((x) => 60 - 40 * sinc((x - 50 + sep / 2) / 4.2), 8, 94, C.blue, 0.6, null, 200); curve((x) => 60 - 40 * sinc((x - 50 - sep / 2) / 4.2), 8, 94, C.orange, 0.6, null, 200);
    text(sep < 14 ? 'too close: one blur' : 'two peaks: resolved', 50, 10, C.ink, 3.2);
    const D = got(s, /pupil ([\d.]+) mm/), lam = got(s, /([\d.]+) nm light/), sp = got(s, /([\d.]+) m apart/);
    if (D && lam) { const th = 1.22 * lam * 1e-9 / (D / 1000); note(`θ = 1.22 × ${lam} × 10⁻⁹ ÷ ${(D / 1000).toFixed(4).replace(/0+$/, '')} ≈ ${sci(th, 2)} rad`, 72, C.ink, 3); if (sp) formula(`merge beyond ${sp} ÷ θ ≈ ${(sp / th / 1000).toFixed(1)} km`, 86); return; }
    const th = raw(s, /resolves about ([\d.]+ × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) rad/), s2 = raw(s, /that is about ([\d.]+) m\b/);
    if (th && s2) { note(`θ ≈ ${th} rad`, 72, C.ink, 3.1); formula(`at the Moon: s = Lθ ≈ ${s2} m`, 86); return; }
    formula(/multiply|distance/.test(s) ? 'θ in radians: s_min ≈ L θ_min' : 'θ_min ≈ 1.22 λ / D', 80);
    if (/big|detail/.test(s)) note('bigger D or shorter λ: finer detail', 92, C.soft, 3);
  });
  def('slit', /single slit|central maximum|a ?sin ?θ ?= ?λ|a sin theta equals|aperture of width/, (t) => {
    line(4, 20, 46, 20, C.ink, 1.2); line(54, 20, 96, 20, C.ink, 1.2);
    for (let i = 0; i < 3; i++) { const y = 6 + ((t * 6 + i * 4.5) % 13); line(20, y, 80, y, 'rgba(127,180,255,.5)', 0.4); }
    for (let i = 0; i < 4; i++) { const r = ((t * 6 + i * 8) % 32); alpha(1 - r / 32, () => arc(50, 20, r, 0.2, Math.PI - 0.2, 'rgba(127,180,255,.6)', 0.4)); }
    const sinc = (x) => (x === 0 ? 1 : (Math.sin(x) / x) ** 2); line(4, 82, 96, 82, C.soft, 0.4);
    curve((x) => 82 - 26 * sinc((x - 50) / 5), 4, 96, C.yellow, 0.8, null, 200);
    text('central maximum: twice as wide', 50, 54, C.ink, 3);
    formula('first minimum: a sin θ = λ', 93);
  });

  /* ================= relativity ================= */
  def('muon', /muons?|atmosphere squashed|0\.995c|lifetime stretched/, (t, s) => {
    s = clean(s);
    const H = got(s, /made ([\d.]+) km up/) || 15, b = got(s, /at ([\d.]+)c/) || 0.995, gm = 1 / Math.sqrt(1 - b * b), tau = 2.2e-6, d0 = b * 3e8 * tau;
    const show = /without relativity|657/.test(s) ? 'n' : /own frame|riding|squashed/.test(s) ? 'm' : /stretched|22 μs|6\.6|ground we see/.test(s) ? 'e' : 'both';
    const panel = (x, lab, h, col) => { rect(x, 12, 30, 62, 'rgba(127,180,255,.06)', C.faint, 0.4); line(x, 74 - h, x + 30, 74 - h, C.soft, 0.4, [1, 1]); line(x, 74, x + 30, 74, C.wood, 1); text(lab, x + 15, 8, col, 3); };
    const fall = (x, frac, col, top = 12) => { const q = cyc(t, 3), hh = 74 - top; if (q < frac) circ(x + 15, top + hh * q, 1.4, col); else alpha(0.4, () => text('×', x + 15, top + hh * frac, C.red, 3.4)); };
    const two = show === 'both' || show === 'm', xg = two ? 10 : 35, xm = 58;
    if (show !== 'x') {
      panel(xg, 'ground frame', 62, C.ink); fall(xg, show === 'n' ? d0 / (H * 1000) : Math.min(1, gm * d0 / (H * 1000)), show === 'n' ? C.red : C.orange);
      text(`${H} km of air`, xg + 2, 70, C.soft, 2.8, 'left');
    }
    if (show === 'both' || show === 'm') { panel(xm, 'muon frame', 62 / gm, C.ink); fall(xm, Math.min(1, gm * d0 / (H * 1000)), C.orange, 74 - 62 / gm); text(`air: ${(H / gm).toFixed(1)} km`, xm + 2, 70 - 62 / gm, C.soft, 2.8, 'left'); }
    if (show === 'n') note(`no relativity: v τ = ${b}c × 2.2 μs ≈ ${d0.toFixed(0)} m`, 84, C.red, 3.1);
    else if (show === 'e') note(`γ ≈ ${gm.toFixed(0)}: lifetime ${(tau * gm * 1e6).toFixed(0)} μs, about ${(gm * d0 / 1000).toFixed(1)} km`, 84, C.ink, 3.1);
    else if (show === 'm') note(`lifetime 2.2 μs, but the air is only ${(H / gm).toFixed(1)} km`, 84, C.ink, 3.1);
    else note('slower clocks, or shorter air: the same count', 84, C.ink, 3.1);
    formula(`γ = ${gm.toFixed(0)} at ${b}c`, 94);
  });
  def('lightclock', /light clock|time dilation|moving clocks?|run slow|lorentz factor|proper time|which clock is proper|twin|γ on the wrong side|gamma on the wrong side|light must move at c|share one time|principle of relativity|travels diagonally|gps satellites|γ is exactly 1\.25|γ exceeds 1/, (t, s) => {
    s = clean(s);
    const P = 2.2, q = cyc(t, P), yb = 56, yt = 16, y = q < 0.5 ? lerp(yb, yt, q * 2) : lerp(yt, yb, (q - 0.5) * 2);
    line(10, yt, 30, yt, C.metal, 1); line(10, yb, 30, yb, C.metal, 1); circ(20, y, 1.4, C.yellow); text('at rest', 20, 64, C.soft, 3);
    const v = 9, qq = cyc(t, P * 1.5), mx = 46 + ((v * t) % 40);
    line(mx - 8, yt, mx + 8, yt, C.metal, 1); line(mx - 8, yb, mx + 8, yb, C.metal, 1);
    const half = P * 1.5 / 2, start = mx - qq * P * 1.5 * v, mid = start + half * v;
    path((c) => { c.moveTo(start, yb); const ux = qq < 0.5 ? lerp(start, mid, qq * 2) : mid; c.lineTo(ux, qq < 0.5 ? lerp(yb, yt, qq * 2) : yt); if (qq >= 0.5) c.lineTo(mx, lerp(yt, yb, (qq - 0.5) * 2)); }, 'rgba(255,211,107,.5)', 0.4);
    circ(mx, qq < 0.5 ? lerp(yb, yt, qq * 2) : lerp(yt, yb, (qq - 0.5) * 2), 1.4, C.yellow); arrow(mx - 6, 66, mx + 6, 66, C.green, 0.6, 1.6); text('moving', mx, 70.5, C.soft, 3);
    if (/principle|maxwell|share one time|light must move/.test(s)) { note('light moves at c in every frame', 80, C.ink, 3.1); formula('so moving clocks must run slow', 91); return; }
    if (/0\.6c|1\.25/.test(s)) { note('v = 0.6c: γ = 1.25     v = 0.8c: γ = 5/3', 80, C.ink, 3.1); formula('γ − 1 ≈ v² / 2c² at low speed', 91); return; }
    if (/gps/.test(s)) { note(`GPS: about ${raw(s, /about ([\d.]+ μs) a day/) || '7 μs'} a day behind`, 80, C.ink, 3.1); formula('tiny γ − 1, but it adds up', 91); return; }
    note(/proper|wrong side|shortest/.test(s) ? 'proper time: the one clock at both events, the shortest' : 'same speed c, longer path: fewer ticks', 80, C.ink, 3.1); formula(/tick is 2l/.test(s) ? 'one tick: 2L / c' : 'Δt = γ Δτ', 91);
  });
  def('contract', /length contraction|contracted|proper length|mark both ends|moving rod|l₀ ?\/ ?γ|l 0 over gamma|only along the direction of motion/, (t, s) => {
    const b = 0.95 * loop(t, 3), g = 1 / Math.sqrt(1 - b * b), L0 = 60, L = L0 / g;
    rect(20, 22, L0, 6, C.blue, null, 0, 1); for (let i = 0; i <= 6; i++) line(20 + i * 10, 22, 20 + i * 10, 28, '#000', 0.3); text('at rest: L₀', 50, 16, C.blue, 3);
    rect(50 - L / 2, 46, L, 6, C.orange, null, 0, 1); for (let i = 0; i <= 6; i++) line(50 - L / 2 + i * L / 6, 46, 50 - L / 2 + i * L / 6, 52, '#000', 0.3);
    arrow(50 + L / 2 + 2, 49, 50 + L / 2 + 10, 49, C.green, 0.6, 1.6); text('moving: shorter', 50, 60, C.ink, 3.2);
    if (/mark both ends/.test(clean(s))) { alpha(ph(cyc(t, 3) * 3, 1, 1.4), () => { line(50 - L / 2, 40, 50 - L / 2, 56, C.yellow, 0.5); line(50 + L / 2, 40, 50 + L / 2, 56, C.yellow, 0.5); text('both ends marked at once', 50, 68, C.yellow, 3); }); }
    formula('L = L₀ / γ', 82); note('only along the motion', 93, C.soft, 3);
  });
  def('interval', /\binterval\b|timelike|spacelike|lightlike|causality/, (t, s) => {
    s = clean(s);
    const ox = 50, oy = 76, L = 44;
    arrow(8, oy, 94, oy, C.soft, 0.5, 1.8); arrow(ox, oy + 2, ox, oy - L - 8, C.soft, 0.5, 1.8); text('x', 94, oy + 4, C.soft, 3); text('ct', ox + 2, oy - L - 8, C.soft, 3, 'left');
    poly([[ox, oy], [ox - L, oy - L], [ox + L, oy - L]], 'rgba(255,211,107,.06)'); line(ox, oy, ox + L, oy - L, C.yellow, 0.5, [1.2, 1]); line(ox, oy, ox - L, oy - L, C.yellow, 0.5, [1.2, 1]);
    circ(ox, oy, 1.4, C.ink); text('A', ox - 3, oy + 3, C.ink, 3);
    const dt = got(s, /events ([\d.]+) μs/), dx = got(s, /and ([\d.]+) m apart/);
    if (dt && dx) {
      const ct = dt * 300, sc = L / Math.max(ct, dx) * 0.9, bx = ox + dx * sc, by = oy - ct * sc;
      circ(bx, by, 1.6, C.red); line(ox, oy, bx, by, C.red, 0.5, [1, 1]); text('B', bx + 2.5, by, C.red, 3, 'left');
      note(`cΔt = ${grp(ct)} m,  Δx = ${grp(dx)} m:  ${grp(ct)}² − ${grp(dx)}² < 0`, 86, C.ink, 3); formula('spacelike: no signal can link them', 95); return;
    }
    const want = /positive|timelike/.test(s) && !/negative|spacelike/.test(s) ? 0 : /negative|spacelike/.test(s) && !/positive/.test(s) ? 1 : /zero|lightlike/.test(s) && !/positive|negative/.test(s) ? 2 : -1;
    [[ox - 8, oy - 40, 'timelike', C.green], [ox + 40, oy - 14, 'spacelike', C.red], [ox + 30, oy - 30, 'lightlike', C.yellow]].forEach(([x, y, n, col], i) => alpha(want < 0 || want === i ? 1 : 0.25, () => { circ(x, y, 1.5, col); text(n, x + 2.5, y - 2, col, 3, 'left'); }));
    formula('s² = (cΔt)² − Δx², the same in every frame', 90);
  });
  def('veladd', /u′ ?\+ ?v|u′v|combine as \(|velocities as u|at 0\.700c each|probe forwards|never exceeds c/, (t, s) => {
    s = clean(s);
    const vs = every(s, /([\d.]+) ?c\b/g).filter((x) => x > 0 && x < 1);
    let v = vs[0], u = /each/.test(s) ? vs[0] : vs[1];
    const nums = v && u; if (!nums) { v = 0.5 + 0.4 * loop(t, 3); u = v; }
    const w = (u + v) / (1 + u * v), X = (f) => 8 + f * 56;
    line(X(1), 10, X(1), 62, C.yellow, 0.6, [1.2, 1]); text('c', X(1), 7, C.yellow, 3.2);
    text(`ship: v = ${v.toFixed(nums ? 1 : 2)}c`, X(0), 15, C.blue, 2.9, 'left'); rect(X(0), 18, X(v) - X(0), 5, C.blue, null, 0, 1);
    rect(X(v), 26, X(u) - X(0), 5, 'rgba(255,184,107,.35)', C.orange, 0.4, 1); text(`+ u′ = ${u.toFixed(nums ? 1 : 2)}c from the ship`, X(v) - 1, 35, C.orange, 2.9, 'right');
    alpha(ph(cyc(t, 4) * 4, 1, 1.6), () => { rect(X(0), 46, X(w) - X(0), 5, C.green, null, 0, 1); text(`together: ${w.toFixed(2)}c, below c`, X(0), 56, C.green, 3, 'left'); });
    if (nums) { text(`not ${(u + v).toFixed(1)}c ✗`, Math.min(96, X(u + v)), 41, C.red, 3, 'right'); formula(`(${u.toFixed(1)} + ${v.toFixed(1)}) / (1 + ${(u * v).toFixed(2)}) ≈ ${w.toFixed(2)}c`, 76); return; }
    formula('u = (u′ + v) / (1 + u′v / c²)', 76); note('never above c; light still comes out at c', 90, C.soft, 3);
  });
  def('spacetime', /lorentz transformation|spacetime|space.time|minkowski|world.?lines?|light cones?|simultane|coordinates of one event|ct ?′|x ?′ ?= ?γ|its inverse is the same|lightning bolts|barn/, (t, s) => {
    s = clean(s);
    const ox = 18, oy = 78, L = 64, bS = got(s, /at ([\d.]+)c/), b = bS || 0.55 * loop(t, 3), a = Math.atan(b);
    arrow(ox, oy, ox + L + 6, oy, C.soft, 0.5, 1.8); arrow(ox, oy, ox, oy - L - 6, C.soft, 0.5, 1.8); text('x', ox + L + 6, oy + 4, C.soft, 3.2); text('ct', ox - 4, oy - L - 4, C.soft, 3.2);
    line(ox, oy, ox + L, oy - L, C.yellow, 0.5, [1.2, 1]); text('light', ox + L - 4, oy - L + 2, C.yellow, 2.8, 'right');
    arrow(ox, oy, ox + L * Math.cos(a), oy - L * Math.sin(a), C.orange, 0.7, 1.8); arrow(ox, oy, ox + L * Math.sin(a), oy - L * Math.cos(a), C.orange, 0.7, 1.8);
    text('x′', ox + L * Math.cos(a) + 3, oy - L * Math.sin(a), C.orange, 3.2, 'left'); text('ct′', ox + L * Math.sin(a) + 2, oy - L * Math.cos(a) - 3, C.orange, 3.2, 'left');
    if (/lightning|simultan|barn/.test(s)) {
      const x2 = ox + 40; circ(ox + 2, oy - 1, 1.5, C.red); circ(x2, oy - 1, 1.5, C.red); text('both on t = 0', ox + 21, oy - 4, C.red, 2.8); text('train: different t′', 70, 40, C.orange, 2.8);
      text('same time on the platform', 50, 14, C.ink, 3);
      const Lp = got(s, /([\d.]+) m platform/);
      if (Lp && bS) { const g = 1 / Math.sqrt(1 - bS * bS); formula(`train: Δt′ = γvΔx / c² = ${(g * bS * Lp / 3e8 * 1e6).toFixed(2)} μs apart`, 92); return; }
      formula('Δt′ = −γ v Δx / c²: not simultaneous for the train', 92); return;
    }
    text('v = ' + b.toFixed(2) + ' c', 76, 30, C.ink, 3.2);
    formula(/inverse/.test(s) ? 'inverse: swap v for −v' : 'x′ = γ(x − vt),  t′ = γ(t − vx/c²)', 92);
  });
  def('relmom', /^(?!.*(0\.0529|13\.6))(?=.*(e ?² ?= ?\(?pc|e squared equals|rest energy|four.?momentum|relativistic (momentum|energy|mass|kinetic)|γmc|gamma mc|γmv|gamma mv|threshold energy|at threshold|fixed target|mpc²|invariant mass|pc ?= ?√|newton.s ½mv²|electron becomes relativistic))/, (t, s) => {
    s = clean(s);
    const K = got(s, /with ([\d.]+) mev of kinetic/), ox = 16, oy = 70;
    if (K) {
      const E = K + 0.511, p = Math.sqrt(E * E - 0.511 * 0.511), u = 44, pcd = p * u, mcd = 0.511 * u;
      line(ox, oy, ox + pcd, oy, C.blue, 1); line(ox + pcd, oy, ox + pcd, oy - mcd, C.green, 1); line(ox, oy, ox + pcd, oy - mcd, C.orange, 1.1);
      text(`pc ≈ ${p.toFixed(2)} MeV`, ox + pcd / 2, oy + 5, C.blue, 3.2, 'center', 600); text('mc² = 0.511', ox + pcd - 2, oy - mcd - 3, C.green, 3, 'right', 600); text(`E = ${E.toFixed(3)} MeV`, ox + pcd / 2 - 8, oy - mcd / 2 - 5, C.orange, 3.2, 'center', 600);
      note(`E = K + mc² = ${raw(s, /with ([\d.]+) mev/)} + 0.511 = ${E.toFixed(3)} MeV`, 24, C.ink, 3.1); note('pc = √(E² − (mc²)²)', 34, C.soft, 3);
      formula(`β = pc / E = ${(p / E).toFixed(2)}`, 86); return;
    }
    const mc = 26, pcd = 52 * loop(t, 3), mcd = mc;
    line(ox, oy, ox + pcd, oy, C.blue, 1); line(ox + pcd, oy, ox + pcd, oy - mcd, C.green, 1); line(ox, oy, ox + pcd, oy - mcd, C.orange, 1.1);
    text('pc', ox + pcd / 2, oy + 5, C.blue, 3.4, 'center', 600); text('mc²', ox + pcd + 3, oy - mcd / 2, C.green, 3.4, 'left', 600); text('E', ox + pcd / 2 - 3, oy - mcd / 2 - 4, C.orange, 3.6, 'center', 600);
    if (/16 − 1 − 1|antiproton/.test(s)) { note('(16 − 1 − 1) / 2 = 7 m_pc²;  K = 6 m_pc² ≈ 5.6 GeV', 18, C.ink, 3.1); formula('E_th = ((Σm_out)² − m² − M²)c² / 2M', 86); return; }
    if (/fixed target/.test(s)) { formula('E_th = ((Σm_out)² − m² − M²)c² / 2M', 86); return; }
    if (/head.on/.test(s)) { note('head-on: no energy is locked up in moving the centre', 18, C.ink, 3.1); formula(`each proton needs only m_pc² ≈ ${raw(s, /([\d.]+) mev/) || '938'} MeV`, 86); return; }
    if (/newton/.test(s)) { note('½mv² = 1.0 MeV would need v ≈ 2c ✗', 18, C.red, 3.1); formula('K = (γ − 1)mc²', 86); return; }
    text(pcd < 3 ? 'at rest: E = mc²' : 'faster: E grows, mc² stays', 50, 18, C.ink, 3.2);
    formula(/kinetic|γ − 1|gamma minus 1/.test(s) ? 'K = (γ − 1)mc²,  E = γmc²' : /threshold|invariant/.test(s) ? 'invariant mass: (Σ E)² − (Σ pc)²' : /k² \+ 2k|√ k squared/.test(s) ? 'pc = √(K² + 2Kmc²)' : 'E² = (pc)² + (mc²)²', 86);
  });

  /* ================= quantum ================= */
  def('compton', /^(?!.*(planck|ħg|l p equals))(?=.*(compton|scattered (photon|x.ray)|recoil(ing|s)? electron|1 ?− ?cos ?θ|1 minus cos theta|radiation pressure|momentum at a rate|(?<!\bl )p ?\/ ?c\b|p over c|light pressure|solar sail|pressure is 2i|\bi over c\b|scattered straight back|keeps only|leaves at angle θ|collides with an electron at rest|much less than 0\.511|photons carry momentum|x.rays of [\d.]+ pm))/, (t, s) => {
    s = clean(s);
    if (/radiation pressure|momentum at a rate|p ?\/ ?c|p over c|light pressure|sail|pressure is 2i|\bi over c\b|pushes with force/.test(s)) {
      const tilt = /tilt|cos ?θ|cos²/.test(s) ? 0.5 : 0, x = 70 + 3 * ph(t, 1, 4);
      for (let i = 0; i < 5; i++) { const xx = ((t * 30 + i * 13) % 60) + 6; if (xx < x - 2) path((c) => { for (let u = 0; u <= 8; u += 0.5) { const px = xx + u, py = 26 + i * 8 - 1.5 * Math.sin(u * 1.6); u ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.yellow, 0.5); }
      at(x + 2, 42, tilt, () => rect(-2, -22, 4, 44, C.metal)); arrow(x + 6, 42, x + 16, 42, C.orange, 0.8, 1.8); text('pushed', x + 11, 36, C.orange, 3);
      const P = got(s, /([\d.]+) mw laser/), I = got(s, /brings ([\d.]+) w\/m²/), side = got(s, /sail ([\d.]+) m square/);
      if (P) { formula(`F = P / c = ${raw(s, /([\d.]+) mw laser/)} × 10⁻³ ÷ 3.0 × 10⁸ ≈ ${sci(P * 1e-3 / 3e8, 2)} N`, 86); return; }
      if (I && side) { const F = 2 * I * side * side / 3e8; formula(`F = 2IA / c = 2 × ${I} × ${side}² ÷ 3.0 × 10⁸ ≈ ${F.toFixed(3)} N`, 86); return; }
      formula(tilt ? 'F = 2IA cos²θ / c' : 'F = P / c   (2P / c if reflected)', 86); return;
    }
    const th0 = got(s, /through ([\d.]+)°/), back = /straight back|bouncing straight/.test(s), th = th0 ? th0 * Math.PI / 180 : back ? Math.PI : 0.7;
    const p = cyc(t, 5), ex = 52, ey = 46;
    if (p < 0.4) { const x = lerp(4, ex - 4, p / 0.4); path((c) => { for (let u = 0; u <= 14; u += 0.4) { const px = x - 14 + u, py = ey - 2 * Math.sin(u * 1.4); u ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.yellow, 0.6); circ(ex, ey, 1.8, C.blue); }
    else {
      const q = (p - 0.4) / 0.6, d = q * 38;
      at(ex + d * Math.cos(th), ey - d * Math.sin(th), -th, () => path((c) => { for (let u = -14; u <= 0; u += 0.4) { const py = -2 * Math.sin(u * 0.95); u === -14 ? c.moveTo(u, py) : c.lineTo(u, py); } }, C.orange, 0.6));
      const ea = back ? 0 : 0.8, ed = q * 26; circ(ex + ed * Math.cos(ea), ey + ed * Math.sin(ea), 1.8, C.blue);
      if (!back) { arc(ex, ey, 10, -th, 0, C.soft, 0.4); text('θ', ex + 12 * Math.cos(th / 2), ey - 12 * Math.sin(th / 2) - 1, C.soft, 3); }
      line(ex, ey, ex + 14, ey, C.faint, 0.3, [1, 1]);
    }
    const lam = got(s, /x.rays of ([\d.]+) pm/), E = got(s, /([\d.]+) mev gamma ray/) || got(s, /gamma ray of ([\d.]+) mev/);
    if (lam && th0) { const dl = 2.43 * (1 - Math.cos(th)); text(`${lam} pm`, 20, 40, C.yellow, 3); note(`λ′ = ${lam} + 2.43 × (1 − cos ${th0}°) ≈ ${(lam + dl).toFixed(1)} pm`, 74, C.ink, 3.1); formula('λ′ − λ = (h / mₑc)(1 − cos θ)', 88); return; }
    if (E && back) { const E2 = E / (1 + 2 * E / 0.511); note(`straight back: E′ = E / (1 + 2E / 0.511) ≈ ${E2.toFixed(2)} MeV`, 74, C.ink, 3.1); formula(`electron takes ${(E - E2).toFixed(2)} MeV`, 88); return; }
    text('longer λ: less energy', 80, 14, C.orange, 3); text('electron recoils', 70, 76, C.blue, 3);
    formula(/1\/e|1 over e/.test(s) ? '1/E′ − 1/E = (1 − cos θ) / mₑc²' : 'λ′ − λ = (h / mₑc)(1 − cos θ)', 90);
  });
  def('hatom', /0\.0529|−13\.6 ev|bohr|hydrogen.like|coincidences|whole number of de broglie|e\(r\) ?= ?ħ²|atoms do not collapse|size of every atom|squeezing the electron|1\/λ ?= ?r\(|1 over lambda equals rz|series limit|balmer|ionised helium|drop from n = 3|radii and energies of hydrogen/, (t, s) => {
    s = clean(s);
    if (/1\/λ|1 over lambda|series|balmer|helium|drop from n|spectrum|radii and energies|hydrogen.like|coincidences|z²/.test(s)) {
      const lev = (n) => 76 - 62 * (1 - 1 / (n * n)); for (let n = 1; n <= 6; n++) { line(24, lev(n), 84, lev(n), n === 1 ? C.ink : C.soft, 0.4); if (n <= 3) text(`n = ${n}`, 22, lev(n), C.soft, 2.6, 'right'); }
      line(24, 14, 84, 14, C.faint, 0.3, [1, 1]); text('E = 0', 86, 14, C.soft, 2.6, 'left');
      const q = ph(cyc(t, 4) * 4, 0.3, 1.3);
      arrow(50, lev(3), 50, lerp(lev(3), lev(2), q), C.red, 0.8, 1.6); text(/656/.test(s) ? '656 nm' : '3 → 2', 53, (lev(3) + lev(2)) / 2, C.red, 2.9, 'left');
      arrow(66, lev(6), 66, lerp(lev(6), lev(2), q), C.purple, 0.6, 1.4);
      if (/656|n = 3 to 2/.test(s)) { formula('1/λ = 1.097 × 10⁷ × (¼ − 1/9): λ ≈ 656 nm', 88); return; }
      formula(/helium|z ?= ?2|z²/.test(s) ? 'charge Ze: every energy Z² times bigger' : '1/λ = R(1/n_lower² − 1/n_upper²)', 88); return;
    }
    if (/bohr|de broglie|whole number/.test(s) && !/0\.0529 nm|the answer is r|e\(r\)|minimum/.test(s)) {
      circ(50, 40, 22, null, C.faint, 0.4); circ(50, 40, 2.4, C.red);
      path((c) => { for (let i = 0; i <= 200; i++) { const a = i * TAU / 200, r = 22 + 3 * Math.sin(4 * a + t * 2); const x = 50 + r * Math.cos(a), y = 40 + r * Math.sin(a); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, C.blue, 0.6);
      text('4 wavelengths round: n = 4', 50, 70, C.ink, 3.1); formula('mvr = nħ  ⇔  2πr = nλ', 86); return;
    }
    axes(10, 78, 84, 70, 'r', 'E'); const z = 44;
    const f = (x) => { const r = (x - 10) / 18; return z - 12 * (1 / (r * r) - 2 / r); };
    curve((x) => cl(f(x), 6, 78), 15, 92, C.orange, 0.8, null, 120); line(10, z, 94, z, C.faint, 0.3, [1, 1]);
    const rm = 10 + 18; circ(rm, f(rm), 1.6, C.green); line(rm, f(rm), rm, 78, C.green, 0.3, [1, 1]);
    text('squeeze: kinetic ħ²/2mr² climbs', 60, 14, C.soft, 2.9); text('minimum: the atom\'s size', rm + 3, f(rm) + 4, C.green, 2.9, 'left');
    formula(/0\.0529/.test(s) ? 'r ≈ 0.0529 nm,  E ≈ −13.6 eV' : 'E(r) = ħ²/2mr² − ke²/r', 90);
  });
  def('pbox', /particle in a box|infinite (square )?well|box of (width|length)|n ?² ?h ?²|n squared h squared|8ml|zero.point|quanti[sz]ed energ|box [\d.]+ nm wide|levels get further apart/, (t, s) => {
    s = clean(s);
    line(20, 8, 20, 84, C.ink, 1); line(80, 8, 80, 84, C.ink, 1); line(20, 84, 80, 84, C.ink, 0.6);
    [[1, 76], [2, 58], [3, 28]].forEach(([n, y]) => { line(20, y, 80, y, C.faint, 0.3, [1, 1]); const A = 6 * Math.cos(t * n * n * 0.8); curve((x) => y - A * Math.sin(n * Math.PI * (x - 20) / 60), 20, 80, n === 1 ? C.blue : n === 2 ? C.green : C.orange, 0.8); text('n = ' + n, 84, y, C.soft, 3, 'left'); });
    text('E ∝ n²', 50, 12, C.ink, 3.4, 'center', 600);
    const L = got(s, /box ([\d.]+) nm wide/);
    if (L) { const E = (6.626e-34) ** 2 / (8 * 9.109e-31 * (L * 1e-9) ** 2) / 1.602e-19; formula(`electron, L = ${raw(s, /box ([\d.]+) nm/)} nm: E₁ ≈ ${E.toFixed(0)} eV`, 93); return; }
    formula('Eₙ = n²h² / 8mL²', 93);
  });
  def('uncertp', /uncertainty principle|heisenberg|δx ?δp|delta x delta p|ħ ?\/ ?2|h.?bar over 2|δe ?δt|momentum to about ħ ?\/ ?r|wave confined to a small region|electron live inside a nucleus/, (t, s) => {
    s = clean(s);
    const w = lerp(4, 16, loop(t, 3));
    axes(6, 56, 40, 40, 'x', ''); axes(56, 56, 40, 40, 'p', '');
    curve((x) => 56 - 30 * Math.exp(-(((x - 26) / w) ** 2)) * (0.6 + 0.4 * Math.cos((x - 26) * 1.4 - t * 6)), 6, 46, C.blue, 0.7, null, 120);
    curve((x) => 56 - 30 * (4 / w) * 0.9 * Math.exp(-(((x - 76) * w / 22) ** 2)), 56, 96, C.orange, 0.8, null, 120);
    text('where it is', 26, 62, C.blue, 3); text('its momentum', 76, 62, C.orange, 3);
    if (/nucleus/.test(s)) { note('pc ≈ ħc / r = 197 MeV fm ÷ 5 fm ≈ 40 MeV', 74, C.ink, 3.1); formula('far more than nuclei can hold: no electrons inside', 88); return; }
    note('pin down x and p spreads out, and back', 74, C.ink, 3.1); formula(/ħ ?\/ ?r|estimate/.test(s) ? 'estimate: p ≈ ħ / r' : 'Δx Δp ≥ ħ / 2', 88);
  });
  def('tunnel', /tunnel(l)?ing|potential barrier|barrier (higher|of height|width)|through (a|the) barrier|decays? exponentially inside|evanescent/, (t) => {
    rect(46, 22, 12, 48, 'rgba(255,143,138,.18)', C.red, 0.4); text('barrier', 52, 18, C.red, 3);
    const ph0 = t * 4, y0 = 50, k0 = 0.5;
    curve((x) => y0 - 10 * Math.sin(k0 * x - ph0), 4, 46, C.blue, 0.8, null, 100);
    const a46 = 10 * Math.sin(k0 * 46 - ph0);
    curve((x) => y0 - a46 * Math.exp(-(x - 46) * 0.16), 46, 58, C.blue, 0.8);
    curve((x) => y0 - 10 * Math.exp(-12 * 0.16) * Math.sin(k0 * x - ph0 - 0.0), 58, 96, C.blue, 0.8, null, 100);
    text('dies away inside', 52, 76, C.soft, 2.9); text('a little gets through', 78, 40, C.green, 2.9);
    formula('T ≈ e^(−2κd)', 90);
  });
})();
