/* Fresh Practical · Physics: the practicals.
   Seven Cambridge IGCSE Physics 0625 practicals in the same 3D lab as Chemistry (../chemistry/lab.js).
   Each one ends the way Paper 5/6 does: your own results table, a graph with a line of best fit,
   its gradient, and a value worked out from it. Hidden values (spring constant, density, resistance
   per metre, refractive index, focal length, heater power) change every visit. */
(function () {
  'use strict';
  const L = window.LAB, D = document, $ = s => D.querySelector(s);
  if (!L || L.noGL) return;
  const T = L.T, V = L.V, lam = L.lam, mesh = L.mesh, PI = Math.PI;
  const rr = (a, b) => a + Math.random() * (b - a);
  const snap = (v, s) => Math.round(v / s) * s;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fx = (v, dp) => { const s = (+v).toFixed(dp); return /^-0(\.0*)?$/.test(s) ? s.slice(1) : s; };
  const sig = (v, n) => { if (!isFinite(v)) return '—'; const s = (+v).toPrecision(n || 3); return s.includes('e') ? String(Number(s)) : s; };
  // a typed reading: "12,3", "12.3 cm", " 12.30 " all give 12.3; nothing typed gives null
  const num = s => { const m = String(s || '').trim().replace(/,/g, '.').match(/-?\d*\.?\d+/); return m ? parseFloat(m[0]) : null; };
  const rad = d => d * PI / 180;

  /* ---------- panel helpers ---------- */
  const notes = $('#pObs');
  const ui = {
    note(o) {
      const li = D.createElement('li'); li.className = 'new' + (o.warn ? ' warn' : '');
      li.innerHTML = (o.what ? `<span class="o-what">${o.what}</span>` : '') + `<span class="o-see">${o.see}</span>` + (o.why ? `<span class="o-why">${o.why}</span>` : '');
      notes.appendChild(li); setTimeout(() => li.classList.remove('new'), 700);
    },
    method(list) { $('#pMethod').innerHTML = list.map(s => `<li>${s}</li>`).join(''); },
    tick(i) { const li = $('#pMethod').children[i]; if (li) li.classList.add('done'); },
  };
  const readBox = (id, label, unit) => `<div class="rd"><canvas class="mag" id="${id}C" width="520" height="300" aria-hidden="true"></canvas>
    <label class="rd-in"><span>${label}</span><input id="${id}I" inputmode="decimal" autocomplete="off" placeholder="your reading"><span class="u">${unit}</span></label></div>`;

  /* ---------- 3D pieces ---------- */
  function tex(w, h, paint) {
    const c = D.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    const t = new T.CanvasTexture(c); t.anisotropy = 4;
    t.paint = p => { p(g, w, h); t.needsUpdate = true; L.kick(); };
    if (paint) paint(g, w, h);
    return t;
  }
  const M = c => (typeof c === 'number' ? lam(c) : c);
  const box = (w, h, d, c, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), M(c), x, y, z, p);
  const cyl = (r, h, c, x, y, z, p, r2, seg) => mesh(new T.CylinderGeometry(r, r2 ?? r, h, seg || 14), M(c), x, y, z, p);
  const plane = (w, h, map, x, y, z, p) => mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }), x, y, z, p);
  const METAL = 0x8c959d, DARK = 0x3c4349, WOOD = 0xc9a171, BRASS = 0xb98a3a;
  function stand(g, x, z, h) { box(1.3, 0.08, 0.9, DARK, x + 0.4, 0.04, z, g); cyl(0.04, h, METAL, x, h / 2, z, g, null, 10); }
  function arm(g, x0, x1, y, z) { box(Math.abs(x1 - x0), 0.07, 0.07, METAL, (x0 + x1) / 2, y, z, g); box(0.15, 0.15, 0.15, 0x6d757c, x0, y, z, g); }
  // a wooden rule `cm` long: zero at the left edge, ticks along the top or bottom edge
  function ruleTex(cm, edge) {
    const ppc = clamp(Math.floor(2048 / cm), 8, 40), W = cm * ppc, H = 64, bot = edge === 'bottom';
    return tex(W, H, g => {
      g.fillStyle = '#ecdca4'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2417';
      const step = ppc >= 16 ? 1 : 5;
      for (let mm = 0; mm <= cm * 10; mm += step) {
        const x = Math.min(W - 1, mm * ppc / 10), len = mm % 100 === 0 ? 30 : mm % 10 === 0 ? 22 : mm % 5 === 0 ? 14 : 8;
        g.fillRect(x - 0.5, bot ? H - len : 0, mm % 10 ? 1 : 2, len);
      }
      g.font = `700 ${ppc >= 16 ? 18 : 15}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle';
      const every = ppc >= 30 ? 1 : ppc >= 16 ? 5 : 10;
      for (let c = every; c < cm; c += every) g.fillText(String(c), c * ppc, bot ? 17 : H - 17);
    });
  }
  // a digital display; returns show(text, unit)
  function lcd(g, w, h, x, y, z) {
    const t = tex(256, 96); mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t }), x, y, z, g);
    const show = (txt, unit) => t.paint((c, W, H) => {
      c.fillStyle = '#c9d4bd'; c.fillRect(0, 0, W, H); c.fillStyle = '#1b241d';
      c.font = '700 58px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(txt, W - (unit ? 74 : 16), H / 2 + 3);
      if (unit) { c.font = '700 34px system-ui'; c.textAlign = 'left'; c.fillText(unit, W - 64, H / 2 + 4); }
    });
    show('', ''); return show;
  }
  function meter(g, label, col) {
    box(1.1, 0.62, 0.55, col || 0x2f3a40, 0, 0.31, 0, g);
    box(0.92, 0.38, 0.01, 0x1c2328, 0, 0.38, 0.28, g);
    const show = lcd(g, 0.84, 0.3, 0, 0.38, 0.29);
    cyl(0.05, 0.1, 0xc0392b, -0.25, 0.67, 0.12, g); cyl(0.05, 0.1, 0x222222, 0.25, 0.67, 0.12, g);
    if (label) plane(0.5, 0.16, L.labelTex([label], { w: 200, h: 64, px: 34 }), 0, 0.12, 0.28, g);
    return show;
  }
  // a flexible lead between two world points
  function lead(g, a, b, col, lift) {
    const m = a.clone().add(b).multiplyScalar(0.5); m.y = Math.max(a.y, b.y) + (lift ?? 0.45);
    const curve = new T.CatmullRomCurve3([a, a.clone().add(V(0, 0.22, 0)), m, b.clone().add(V(0, 0.22, 0)), b]);
    return mesh(new T.TubeGeometry(curve, 28, 0.022, 6, false), lam(col), 0, 0, 0, g);
  }
  function tray(label) {
    const g = new T.Group(), c = 0x7f9b8a;
    box(1.8, 0.06, 1.1, c, 0, 0.03, 0, g);
    box(1.8, 0.2, 0.05, c, 0, 0.12, 0.53, g); box(1.8, 0.2, 0.05, c, 0, 0.12, -0.53, g); box(0.05, 0.2, 1.1, c, 0.88, 0.12, 0, g); box(0.05, 0.2, 1.1, c, -0.88, 0.12, 0, g);
    box(0.5, 0.3, 0.4, DARK, -0.5, 0.2, -0.15, g); cyl(0.05, 0.9, METAL, 0.2, 0.12, 0.25, g).rotation.z = PI / 2; cyl(0.18, 0.16, BRASS, 0.45, 0.14, -0.2, g);
    plane(1.3, 0.3, L.labelTex([label], { w: 360, h: 84, px: 34 }), 0, 0.13, 0.56, g);
    return { g, kind: 'tray', holdable: true, hit: [1.9, 0.5, 1.2], blobW: 2.3, blobD: 1.6 };
  }

  /* ---------- magnified readings (2D) ---------- */
  // an analogue scale around the true value v. dir: 'down' (rule hanging from the top), 'up' (cylinder, thermometer), 'right'
  function drawScale(cv, o) {
    if (!cv) return;
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, vert = o.dir !== 'right', len = vert ? H : W, sgn = o.dir === 'up' ? -1 : 1;
    const at = u => len / 2 + sgn * (u - o.v) * o.ppu, half = len / 2 / o.ppu + o.minor;
    const a0 = vert ? 120 : 110, a1 = vert ? 260 : 210;
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.fillStyle = o.bg || '#f1e6c3';
    if (vert) g.fillRect(a0, 0, a1 - a0, H); else g.fillRect(0, a0, W, a1 - a0);
    const p = at(o.v), mid = (a0 + a1) / 2;
    if (o.kind === 'meniscus') {
      g.beginPath(); g.moveTo(a0, p - 18); g.quadraticCurveTo(mid, p + 18, a1, p - 18); g.lineTo(a1, H); g.lineTo(a0, H); g.closePath();
      g.fillStyle = 'rgba(160,205,232,.75)'; g.fill();
      g.beginPath(); g.moveTo(a0, p - 18); g.quadraticCurveTo(mid, p + 18, a1, p - 18); g.strokeStyle = '#2f5f7f'; g.lineWidth = 3; g.stroke();
    }
    if (o.kind === 'column') {
      g.fillStyle = '#e6e9e8'; g.fillRect(mid + 20, 0, 18, H);
      g.fillStyle = '#c0392b'; g.fillRect(mid + 22, p, 14, H - p);
    }
    g.fillStyle = '#1e2a24'; g.font = '700 26px system-ui';
    const k0 = Math.ceil((o.v - half) / o.minor), k1 = Math.floor((o.v + half) / o.minor);
    const rMid = Math.round(o.mid / o.minor), rMaj = Math.round(o.major / o.minor);
    for (let k = k0; k <= k1; k++) {
      const u = k * o.minor;
      if ((o.min != null && u < o.min - 1e-9) || (o.max != null && u > o.max + 1e-9)) continue;
      const q = at(u), big = k % rMaj === 0, md = !big && k % rMid === 0, tl = big ? 58 : md ? 40 : 24;
      if (vert) { g.fillRect(a0, q - 1.5, tl, 3); if (big) { g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(fx(u, 0), a0 - 12, q); } }
      else { g.fillRect(q - 1.5, a0, 3, tl); if (big) { g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText(fx(u, 0), q, a0 - 8); } }
    }
    if (o.kind === 'mark') {
      g.fillStyle = '#c0392b'; g.font = '700 22px system-ui';
      if (vert) { g.fillRect(a0 - 30, p - 2, a1 - a0 + 60, 4); g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText(o.mlabel || '', a1 + 40, p - 6); }
      else { g.fillRect(p - 2, a0 - 40, 4, a1 - a0 + 70); g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(o.mlabel || '', Math.min(p + 10, W - 190), a1 + 34); }
    }
    // caption: top right beside a vertical scale, top left above a horizontal one
    g.fillStyle = '#5d6c64'; g.font = '600 21px system-ui'; g.textBaseline = 'top';
    if (vert) { g.textAlign = 'left'; (o.cap || 'Magnified').split(', ').forEach((s, i) => g.fillText(i ? s : s + ',', a1 + 40, 12 + i * 25)); if (o.unit) g.fillText('scale in ' + o.unit, a1 + 40, H - 34); }
    else { caption(g, o.cap || 'Magnified', 12, 10); if (o.unit) caption(g, o.unit, W - 12, 10, true); }
  }
  // a caption on a white label, so it never runs into the scale
  function caption(g, txt, x, y, right, col) {
    g.font = '600 21px system-ui'; g.textBaseline = 'top'; g.textAlign = 'left';
    const w = g.measureText(txt).width, x0 = right ? x - w : x;
    g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(x0 - 6, y - 4, w + 12, 29);
    g.fillStyle = col || '#5d6c64'; g.fillText(txt, x0, y);
  }
  // the protractor around the refracted ray: angles from the normal, 1° divisions
  function drawProt(cv, r) {
    if (!cv) return;
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, R = 900, a = rad(r);
    const ox = W / 2 - R * Math.sin(a), oy = H * 0.66 - R * Math.cos(a), P2 = (d, rr2) => [ox + rr2 * Math.sin(rad(d)), oy + rr2 * Math.cos(rad(d))];
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.beginPath(); g.arc(ox, oy, R + 6, 0, PI); g.arc(ox, oy, R - 96, PI, 0, true); g.closePath(); g.fillStyle = 'rgba(205,225,236,.55)'; g.fill();
    g.strokeStyle = '#1e2a24'; g.fillStyle = '#1e2a24'; g.font = '700 26px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let d = Math.floor(r) - 18; d <= Math.ceil(r) + 18; d++) {
      if (d < 0 || d > 90) continue;
      const l = d % 10 === 0 ? 56 : d % 5 === 0 ? 40 : 24, [x0, y0] = P2(d, R), [x1, y1] = P2(d, R - l);
      g.lineWidth = d % 5 === 0 ? 3 : 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      if (d % 5 === 0) { const [tx, ty] = P2(d, R - 78); g.fillText(String(d), tx, ty); }
    }
    const [r0x, r0y] = P2(r, R - 420), [r1x, r1y] = P2(r, R + 300);
    g.strokeStyle = '#e8590c'; g.lineWidth = 5; g.beginPath(); g.moveTo(r0x, r0y); g.lineTo(r1x, r1y); g.stroke();
    caption(g, 'Protractor, magnified', 12, 10); caption(g, 'refracted ray', W - 12, H - 36, true, '#b8480b');
  }
  // the image on the screen: an inverted F, blurred when the screen is not where the image is
  function drawImg(g, W, H, blur, mag) {
    g.save(); g.fillStyle = '#b4b0a3'; g.fillRect(0, 0, W, H);
    const h = clamp(H * 0.34 * mag, H * 0.08, H * 0.9), w = h * 0.7, x = W / 2 + w / 2, y = H / 2 + h / 2;
    const shape = (dx, dy) => {   // inverted: drawn from the bottom right
      g.fillRect(x - w * 0.24 + dx, y - h + dy, w * 0.24, h);
      g.fillRect(x - w + dx, y - h * 0.2 + dy, w, h * 0.2);
      g.fillRect(x - w * 0.78 + dx, y - h * 0.6 + dy, w * 0.78, h * 0.18);
    };
    g.fillStyle = '#fffaf0';
    if (blur < 0.6) shape(0, 0);
    else if ('filter' in g) { g.filter = `blur(${blur.toFixed(1)}px)`; shape(0, 0); g.filter = 'none'; }
    else { g.globalAlpha = 0.16; for (let i = 0; i < 12; i++) shape(Math.cos(i * 0.52) * blur, Math.sin(i * 0.52) * blur); g.globalAlpha = 1; }
    g.restore();
  }

  /* ---------- graph: least squares, gradient triangle ---------- */
  function fitLine(p) {
    const n = p.length; let sx = 0, sy = 0, sxx = 0, sxy = 0;
    p.forEach(([x, y]) => { sx += x; sy += y; sxx += x * x; sxy += x * y; });
    const m = (n * sxy - sx * sy) / (n * sxx - sx * sx), c = (sy - m * sx) / n;
    return { m, c };
  }
  function nice(span) { const p = 10 ** Math.floor(Math.log10(span)), f = span / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
  function axis(lo, hi, zero) {
    if (zero) { lo = Math.min(0, lo); hi = Math.max(0, hi); }
    if (hi - lo < 1e-12) hi = lo + 1;
    const st = nice((hi - lo) / 5);
    let a = Math.floor(lo / st + 1e-9) * st, b = Math.ceil(hi / st - 1e-9) * st;
    if (b - a < 1e-12) b = a + st;
    return { lo: a, hi: b, st, dec: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
  }
  function graph(pts, f, o) {
    const X0 = 56, X1 = 328, Y0 = 210, Y1 = 12;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const ax = axis(Math.min(...xs), Math.max(...xs), o.zx), ay = axis(Math.min(...ys, o.showC ? f.c : Infinity), Math.max(...ys, o.showC ? f.c : -Infinity), o.zy);
    const sx = x => X0 + (x - ax.lo) / (ax.hi - ax.lo) * (X1 - X0), sy = y => Y0 - (y - ay.lo) / (ay.hi - ay.lo) * (Y0 - Y1);
    let s = `<svg class="graph" viewBox="0 0 340 252" role="img" aria-label="Graph of ${o.yl} against ${o.xl} with the line of best fit"><defs><clipPath id="gc"><rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/></clipPath></defs>`;
    for (let k = 0, v = ax.lo; v <= ax.hi + ax.st * 1e-6; k++, v = ax.lo + k * ax.st) { const x = sx(v); s += `<line x1="${x}" y1="${Y1}" x2="${x}" y2="${Y0}" class="gl"/><text x="${x}" y="${Y0 + 14}" text-anchor="middle">${fx(v, ax.dec)}</text>`; }
    for (let k = 0, v = ay.lo; v <= ay.hi + ay.st * 1e-6; k++, v = ay.lo + k * ay.st) { const y = sy(v); s += `<line x1="${X0}" y1="${y}" x2="${X1}" y2="${y}" class="gl"/><text x="${X0 - 5}" y="${y + 3.5}" text-anchor="end">${fx(v, ay.dec)}</text>`; }
    s += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" class="ax"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" class="ax"/>`;
    s += `<line clip-path="url(#gc)" x1="${sx(ax.lo)}" y1="${sy(f.m * ax.lo + f.c)}" x2="${sx(ax.hi)}" y2="${sy(f.m * ax.hi + f.c)}" class="fit"/>`;
    const dlo = Math.min(...xs), dhi = Math.max(...xs), xa = dlo + 0.15 * (dhi - dlo), xb = dhi - 0.15 * (dhi - dlo), ya = f.m * xa + f.c, yb = f.m * xb + f.c;
    s += `<path d="M${sx(xa)} ${sy(ya)} H${sx(xb)} V${sy(yb)}" class="tri"/><text x="${(sx(xa) + sx(xb)) / 2}" y="${sy(ya) + (yb > ya ? 13 : -5)}" text-anchor="middle" class="tl">Δx</text><text x="${sx(xb) + 4}" y="${(sy(ya) + sy(yb)) / 2 + 4}" class="tl">Δy</text>`;
    pts.forEach(([x, y]) => { const X = sx(x), Y = sy(y); s += `<path d="M${X - 4} ${Y - 4}L${X + 4} ${Y + 4}M${X - 4} ${Y + 4}L${X + 4} ${Y - 4}" class="pt"/>`; });
    if (o.showC) s += `<circle cx="${sx(0)}" cy="${sy(f.c)}" r="4" class="ic"/>`;
    s += `<text x="${(X0 + X1) / 2}" y="244" text-anchor="middle" class="al">${o.xl}</text><text transform="rotate(-90)" x="${-(Y0 + Y1) / 2}" y="12" text-anchor="middle" class="al">${o.yl}</text></svg>`;
    return { svg: s, xa, xb, ya, yb };
  }

  /* ---------- one practical: set up, readings, table, graph, answer ---------- */
  function kit(d) {
    const p = {
      id: d.id, title: d.title, kick: d.kick, blurb: d.blurb, aim: d.aim, view: d.view || { tx: 0, fp: -0.55 },
      method: [`Fetch the ${d.kitName} from the apparatus bench and set it up on your bench.`].concat(d.method),
      get idle() { return this.S && this.S.up ? d.idle : `Fetch the <b>${d.kitName}</b>: walk to the apparatus bench by the right wall, tap the tray, then tap the top of your bench to unpack it there. Or press Set it up for me in the panel.`; },
      get where() { return this.S && this.S.up ? 'Your bench is the middle of the front row. Take your readings in the panel; tap the apparatus to see what it is.' : 'The apparatus bench is along the right wall. Your bench is the middle of the front row.'; },
      build(mode, S) {
        S.rows = []; S.order = []; S.up = false; S.tries = {}; S.tips = {}; S.o = {};
        d.hidden(S);
        L.add('tray', tray(d.kitName), { name: `${d.kitName[0].toUpperCase()}${d.kitName.slice(1)} (tray)`, tagY: 0.9 });
      },
      holdHint() { return 'Walk to your bench (the middle of the front row) and tap its top to unpack the kit there.'; },
      onDrop(t) { const h = t.home; if (t.id === 'tray' && h.y < 0.1 && h.x > -8 && h.x < 8 && h.z > -5 && h.z < 2.6) this.unpack(); },
      apply() { return false; },
      cannot() { return 'Put the tray down on your own bench to unpack it.'; },
      describe(t) { return t.desc || ''; },
      unpack() {
        const S = this.S; if (S.up) return;
        L.remove('tray'); d.rig(S, this); S.up = true; ui.tick(0);
        ui.note({ what: 'Set up on your bench', see: d.kitList });
        this.extra(); L.refresh();
      },
      extra() {
        const S = this.S, e = $('#pExtra');
        if (!S.up) {
          e.innerHTML = `<div class="card"><h3>Set up</h3><p>${d.kitList}.</p><p class="sm">Carry the tray from the apparatus bench to your bench, or let the lab set it up.</p><div class="row-btns"><button type="button" class="btn" id="xSet">Set it up for me</button></div></div>`;
          e.querySelector('#xSet').onclick = () => { if (L.isBusy()) return; L.run(async () => this.unpack()).then(() => L.resetView()); };
          return;
        }
        e.innerHTML = '<div class="card" id="xCtl"></div><div class="card" id="xRes"></div>';
        this.ctl(); this.res();
      },
      ctl() { const el = $('#xCtl'); if (el) d.card(el, this.S, this); },
      say(el, msg, ok) { const v = el.querySelector('#xMsg'); if (!v) return; v.hidden = !msg; v.className = 'verdict ' + (ok ? 'ok' : 'no'); v.innerHTML = msg || ''; },
      // check a typed analogue reading against the instrument; returns the student's value or null
      take(el, id, truth, tol, dp, what, how) {
        const S = this.S, inp = el.querySelector(`#${id}I`), v = num(inp && inp.value);
        if (v == null) { this.say(el, `Type your reading of ${what} first.`); inp && inp.focus(); return null; }
        if (Math.abs(v - truth) > tol + 1e-9) {
          const n = S.tries[id] = (S.tries[id] || 0) + 1;
          this.say(el, n >= 2 ? `Look again at ${what}: it reads about ${fx(truth, dp)}. ${how}` : `That is not what ${what} shows. ${how}`);
          inp.select(); return null;
        }
        S.tries[id] = 0; this.say(el, '');
        return snap(v, 10 ** -dp);
      },
      tip(key, see, warn) { const S = this.S; if (S.tips[key]) return; S.tips[key] = 1; ui.note({ what: warn ? 'Watch out' : 'Mark-scheme tip', see, warn }); },
      record(row) {
        const S = this.S, i = S.rows.findIndex(r => r.key === row.key);
        if (i >= 0) { S.rows[i] = row; S.order = S.order.filter(k => k !== row.key); L.toast('You already had a reading there, so it has been replaced by this one.'); }
        else S.rows.push(row);
        S.order.push(row.key);
        S.rows.sort((a, b) => (a.key > b.key) - (a.key < b.key));
        if (d.derive) d.derive(S.rows);
        ui.tick(1); ui.tick(2); ui.tick(3); if (S.rows.length >= 5) ui.tick(4);
        this.res();
      },
      res() {
        const S = this.S, el = $('#xRes'), P = this; if (!el) return;
        const rows = S.rows;
        if (!rows.length) { el.innerHTML = `<h3>Results</h3><p class="sm">Your readings go into a table here. Take at least five, spread across the whole range, to draw the graph.</p>`; return; }
        const head = d.cols.map(c => `<th>${c.h}</th>`).join('');
        const body = rows.map(r => `<tr>${d.cols.map(c => `<td class="${c.dp == null ? '' : 'num'}">${r[c.k] == null ? '—' : c.dp == null ? r[c.k] : fx(r[c.k], c.dp)}</td>`).join('')}</tr>`).join('');
        let h = `<h3>Results</h3><div class="tbl"><table class="grid-t"><tr>${head}</tr>${body}</table></div>`;
        if (!d.noDelete) h += `<div class="row-btns"><button type="button" class="btn ghost" id="xDel">Delete the last reading</button></div>`;
        const pts = rows.filter(r => d.plot.x(r) != null && d.plot.y(r) != null).map(r => [d.plot.x(r), d.plot.y(r)]);
        const nx = new Set(pts.map(q => q[0].toPrecision(6))).size;
        let f = null;
        if (pts.length < 5) h += `<p class="sm">Take ${5 - pts.length} more reading${5 - pts.length > 1 ? 's' : ''} to draw the graph.</p>`;
        else if (nx < 3) h += `<p class="sm">Spread your readings out across the range, so the graph shows the pattern.</p>`;
        else {
          f = fitLine(pts);
          const gr = graph(pts, f, d.plot), dy = gr.yb - gr.ya, dx = gr.xb - gr.xa;
          h += `<h3 class="g-h">Graph of ${d.plot.yl.split(' /')[0]} against ${d.plot.xl.split(' /')[0]}</h3>${gr.svg}
            <p class="sm">Line of best fit through your points. Gradient = Δy ÷ Δx = ${sig(dy, 3)} ÷ ${sig(dx, 3)} = <b>${sig(f.m, 3)}${d.plot.gu ? ' ' + d.plot.gu : ''}</b>${d.plot.showC ? `. It crosses the ${d.plot.yl.split(' /')[0]} axis at <b>${sig(f.c, 3)} ${d.plot.cu}</b>` : ''}.</p>
            <div class="calc"><p>${d.answer.q}</p><div class="row-btns"><input id="aIn" inputmode="decimal" autocomplete="off" aria-label="Your answer in ${d.answer.unit || 'no unit'}"><span class="u">${d.answer.unit}</span><button type="button" class="btn" id="aGo">Check</button></div><p class="verdict" id="aV" hidden></p></div>`;
        }
        el.innerHTML = h;
        const del = el.querySelector('#xDel');
        if (del) del.onclick = () => { const k = S.order.pop(); S.rows = S.rows.filter(r => r.key !== k); if (d.derive) d.derive(S.rows); P.res(); };
        if (f) {
          ui.tick(4);
          const go = el.querySelector('#aGo'), inp = el.querySelector('#aIn'), out = el.querySelector('#aV');
          let tries = 0;
          const check = () => {
            const v = num(inp.value), want = d.answer.from(f, S), truth = d.answer.truth(S);
            if (v == null) { out.hidden = false; out.className = 'verdict no'; out.innerHTML = 'Type your answer first.'; return; }
            const ok = Math.abs(v - want) <= Math.abs(want) * 0.03; tries++;
            out.hidden = false; out.className = 'verdict ' + (ok ? 'ok' : 'no');
            if (!ok && tries < 2) { out.innerHTML = `Not quite. ${d.answer.hint}`; return; }
            const off = Math.abs(want - truth) / truth * 100, u = d.answer.unit ? ' ' + d.answer.unit : '';
            out.innerHTML = `${ok ? 'Correct.' : 'Here is the working.'} ${d.answer.work(f, want, S)}
              <span class="truth">The true value in this lab was <b>${sig(truth, 3)}${u}</b>${d.answer.fixed ? '' : ' (it changes every visit)'}. Your result is ${off < 0.5 ? 'spot on' : `${sig(off, 2)}% ${want > truth ? 'high' : 'low'}`}. ${d.answer.why(S, want, truth)}</span>`;
            if (ok) { ui.tick(5); inp.disabled = go.disabled = true; }
          };
          go.onclick = check; inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
        }
      },
    };
    p.tickNext = i => ui.tick(i);
    return p;
  }

  /* =====================================================================
     1. PERIOD OF A PENDULUM
     ===================================================================== */
  const pendLen = l => snap(l + rr(-0.4, 0.4), 0.01);
  function setPend(S, lt) { const u = lt / 10, o = S.o; o.str.scale.y = u; o.str.position.y = -u / 2; o.bob.position.y = -u; L.kick(); }
  const pendulum = kit({
    id: 'pendulum', title: 'Period of a pendulum', kick: 'Motion, forces and energy', kitName: 'pendulum kit',
    blurb: 'Time 20 swings at five or more lengths, plot T² against l and find g from the gradient.',
    aim: 'Find the acceleration of free fall, g, from how the period of a simple pendulum depends on its length.',
    view: { tx: 0, fp: 0.02 },
    kitList: 'Clamp stand with a split cork, string and bob, metre rule and stopwatch',
    method: [
      'Set a length and measure it on the metre rule, from the point of suspension to the centre of the bob.',
      'Pull the bob a little to one side (a small angle) and let it go.',
      'Time 20 complete swings, twice. Find the mean time, then the period T = mean ÷ 20.',
      'Repeat for at least five lengths between 20 cm and 100 cm.',
      'Plot T² against l, draw the line of best fit and work out g from its gradient.',
    ],
    idle: 'Use the panel: set the length, read it on the rule, then time 20 swings twice.',
    hidden(S) { S.g = 9.81; S.l = 50; S.lt = pendLen(50); S.times = []; S.watch = 0; },
    rig(S) {
      const g = new T.Group(), PY = 11.05;
      stand(g, -1.6, 0, 12.2); arm(g, -1.6, 0.15, 11.4, 0);
      box(0.3, 0.36, 0.04, WOOD, 0, 11.24, 0.05, g); box(0.3, 0.36, 0.04, WOOD, 0, 11.24, -0.05, g);
      const pv = new T.Group(); pv.position.y = PY; g.add(pv);
      S.o.pv = pv; S.o.str = cyl(0.008, 1, 0xf2eee2, 0, -0.5, 0, pv, null, 6); S.o.bob = mesh(new T.SphereGeometry(0.2, 18, 12), lam(BRASS), 0, -5, 0, pv);
      plane(10.4, 0.3, ruleTex(104, 'bottom'), 0.52, PY - 5.2, 0, g).rotation.z = -PI / 2;
      L.add('pend', { g, hit: [0.9, 11.4, 0.6], blob: false }, { x: 0, z: -1.6, name: 'Pendulum and metre rule', tagY: 6, desc: 'The metre rule reads 0 at the point of suspension. Read the length to the centre of the bob.' });
      setPend(S, S.lt);
      const w = new T.Group(); box(0.55, 0.12, 0.7, 0x2b3034, 0, 0.06, 0, w); cyl(0.2, 0.03, 0xd7dccf, 0, 0.13, 0.05, w, null, 20); cyl(0.04, 0.1, METAL, 0, 0.08, -0.4, w).rotation.x = PI / 2;
      L.add('watch', { g: w, hit: [0.6, 0.3, 0.8] }, { x: 2.6, z: 0.6, name: 'Stopwatch', tagY: 0.5, desc: 'Reads to 0.01 s. Start and stop it with the button in the panel.' });
    },
    card(el, S, P) {
      el.innerHTML = `<h3>Length</h3>
        <div class="ctl"><button type="button" class="btn ghost" data-d="-5">− 5 cm</button><span>about <b>${S.l} cm</b></span><button type="button" class="btn ghost" data-d="5">+ 5 cm</button></div>
        ${readBox('pl', 'Length l, from the point of suspension to the centre of the bob', 'cm')}
        <h3 class="h-gap">Time 20 swings</h3>
        <p class="watch"><span id="pW">${fx(S.watch, 2)}</span> s</p>
        <p class="sm">Timings at this length: ${S.times.length ? S.times.map(t => fx(t, 2) + ' s').join(' and ') : 'none yet'}. The stopwatch runs four times faster here, so you do not wait so long.</p>
        <div class="row-btns"><button type="button" class="btn ghost" id="pGo" ${S.times.length >= 2 ? 'disabled' : ''}>${S.times.length ? 'Time 20 swings again' : 'Release and time 20 swings'}</button>
        <button type="button" class="btn" id="pRec" ${S.times.length < 2 ? 'disabled' : ''}>Record this length</button></div>
        <p class="verdict" id="xMsg" hidden></p>`;
      drawScale(el.querySelector('#plC'), { v: S.lt, dir: 'down', minor: 0.1, mid: 0.5, major: 1, ppu: 120, kind: 'mark', mlabel: 'centre of bob', cap: 'Metre rule, magnified', unit: 'cm' });
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        if (L.isBusy()) return;
        const nl = clamp(S.l + +b.dataset.d, 20, 100); if (nl === S.l) return;
        L.run(async () => { const from = S.lt; S.l = nl; S.lt = pendLen(nl); S.times = []; S.watch = 0; await L.tween(500, k => setPend(S, from + (S.lt - from) * k)); }).then(() => P.ctl());
      });
      el.querySelector('#pGo').onclick = () => {
        if (L.isBusy()) return;
        const Tp = 2 * PI * Math.sqrt(S.lt / 100 / S.g), tt = snap(20 * Tp + rr(-0.18, 0.18), 0.01), w = el.querySelector('#pW'), amp = 0.13, pv = S.o.pv;
        L.run(async () => {
          await L.tween(450, k => { pv.rotation.z = amp * k; });
          await L.tween(tt / 4 * 1000, k => { const t = k * tt; pv.rotation.z = amp * Math.cos(2 * PI * t / Tp); w.textContent = fx(k >= 1 ? tt : t, 2); }, k => k);
          await L.tween(400, k => { pv.rotation.z = amp * (1 - k); });
          S.times.push(tt); S.watch = tt;
        }).then(() => {
          P.ctl();
          P.tip('fid', 'Start and stop the stopwatch as the bob passes the centre of its swing (a marker there helps): it moves fastest there, so the moment is clearest.');
          if (S.times.length === 2) P.tip('20', 'Timing 20 swings, not one, makes your reaction time a tiny part of the total. Repeat and take the mean.');
        });
      };
      el.querySelector('#pRec').onclick = () => {
        const l = P.take(el, 'pl', S.lt, 0.1, 1, 'the rule', 'Read to the nearest 0.1 cm (1 mm), level with the centre of the bob.'); if (l == null) return;
        const tm = (S.times[0] + S.times[1]) / 2, Tp = snap(tm / 20, 0.001);
        P.record({ key: S.l, l, t1: S.times[0], t2: S.times[1], tm: snap(tm, 0.01), T: Tp, T2: snap(Tp * Tp, 0.001) });
        P.say(el, `Recorded l = ${fx(l, 1)} cm, T = ${fx(Tp, 3)} s. Now change the length.`, true);
      };
    },
    cols: [{ k: 'l', h: 'l / cm', dp: 1 }, { k: 't1', h: 't₁ / s', dp: 2 }, { k: 't2', h: 't₂ / s', dp: 2 }, { k: 'tm', h: 'mean / s', dp: 2 }, { k: 'T', h: 'T / s', dp: 3 }, { k: 'T2', h: 'T² / s²', dp: 3 }],
    plot: { x: r => r.l / 100, y: r => r.T2, xl: 'l / m', yl: 'T² / s²', zx: true, zy: true, gu: 's²/m' },
    answer: {
      q: 'Work out g from your gradient: g = 4π² ÷ gradient.', unit: 'm/s²', fixed: true, hint: 'Use the gradient of your line, in s²/m, and divide 4π² (39.5) by it.',
      from: f => 4 * PI * PI / f.m, truth: S => S.g,
      work: (f, v) => `g = 4π² ÷ ${sig(f.m, 3)} = <b>${sig(v, 3)} m/s²</b>.`,
      why: () => 'g is the same everywhere in this lab: 9.81 m/s². The line should pass close to the origin, because T² is proportional to l.',
    },
  });

  /* =====================================================================
     2. FORCE AND EXTENSION OF A SPRING
     ===================================================================== */
  const ST = 7.05, LS = 1.0;
  function setSpring(S, e) {   // e: extension in cm
    const o = S.o; o.sp.scale.y = (LS + e / 10) / LS; o.low.position.y = ST - LS - e / 10; L.kick();
  }
  function springLoad(S) { const o = S.o; o.hanger.visible = S.n >= 1; o.masses.forEach((m, i) => { m.visible = i < S.n - 1; }); }
  const springX = S => S.x0 + 100 * S.n / S.k;
  const spring = kit({
    id: 'spring', title: 'Stretching a spring', kick: 'Motion, forces and energy', kitName: 'spring kit',
    blurb: 'Add 100 g masses one at a time, read the pointer, plot load against extension and find the spring constant.',
    aim: 'Find how the extension of a spring depends on the load, and work out its spring constant k.',
    view: { tx: 0, fp: -0.12 },
    kitList: 'Clamp stand, spring with a pointer, mass hanger, 100 g slotted masses and a half-metre rule',
    method: [
      'Read the pointer on the rule with no load, with your eye level with the pointer.',
      'Add a 100 g mass (1.0 N). Wait for the spring to stop moving, then read the pointer again.',
      'Extension = reading − reading with no load.',
      'Keep adding masses up to 6.0 N, recording each reading.',
      'Plot load F against extension e. The gradient is the spring constant k.',
    ],
    idle: 'Use the panel: read the pointer with no load first, then add masses one at a time.',
    hidden(S) { S.k = snap(rr(40, 80), 0.5); S.x0 = snap(rr(10, 15), 0.01); S.n = 0; },
    rig(S) {
      const g = new T.Group();
      stand(g, -1.3, 0, 7.6); arm(g, -1.3, 0.1, 7.2, 0);
      cyl(0.03, 0.18, METAL, 0, 7.12, 0, g, null, 8);
      const pts = []; for (let i = 0; i <= 14 * 16; i++) { const a = i / 16 * 2 * PI, y = -i / (14 * 16); pts.push(V(0.13 * Math.cos(a), y * 0.96 - 0.02, 0.13 * Math.sin(a))); }
      pts.unshift(V(0, 0, 0)); pts.push(V(0, -1, 0));
      const sp = new T.Group(); sp.position.y = ST; g.add(sp);
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 400, 0.018, 5, false), lam(0x9aa3ab), 0, 0, 0, sp);
      const low = new T.Group(); g.add(low);
      box(0.72, 0.025, 0.025, 0xc0392b, 0.36, 0, 0, low);
      const hanger = new T.Group(); low.add(hanger);
      cyl(0.02, 0.45, BRASS, 0, -0.22, 0, hanger, null, 8); cyl(0.2, 0.03, BRASS, 0, -0.44, 0, hanger, null, 18);
      const masses = []; for (let i = 0; i < 5; i++) masses.push(cyl(0.19, 0.085, 0xa77b34, 0, -0.38 + i * 0.09, 0, low, null, 18));
      const RT = ST - LS + S.x0 / 10;
      plane(5, 0.3, ruleTex(50, 'bottom'), 0.88, RT - 2.5, 0, g).rotation.z = -PI / 2;
      S.o.sp = sp; S.o.low = low; S.o.hanger = hanger; S.o.masses = masses;
      L.add('spr', { g, hit: [1.2, 7.4, 0.6], blob: false }, { x: 0, z: -1.6, name: 'Spring, pointer and rule', tagY: 5.5, desc: 'The rule reads down from the top. Read where the red pointer is.' });
      springLoad(S); setSpring(S, 0);
      const mb = new T.Group(); for (let i = 0; i < 5; i++) cyl(0.19, 0.085, 0xa77b34, (i % 3) * 0.42 - 0.42, 0.045 + Math.floor(i / 3) * 0.09, 0, mb, null, 18);
      L.add('spare', { g: mb, hit: [1.4, 0.3, 0.5] }, { x: 2.4, z: 0.4, name: '100 g slotted masses', tagY: 0.5, desc: 'Each 100 g mass weighs 1.0 N. Add them with the buttons in the panel.' });
    },
    card(el, S, P) {
      el.innerHTML = `<h3>Load</h3>
        <div class="ctl"><button type="button" class="btn ghost" data-d="-1">Take one off</button><span><b>${fx(S.n, 1)} N</b> (${S.n * 100} g)</span><button type="button" class="btn ghost" data-d="1">Add 100 g</button></div>
        ${readBox('sx', 'Pointer reading on the rule', 'cm')}
        <div class="row-btns"><button type="button" class="btn" id="sRec">Record this load</button></div>
        <p class="verdict" id="xMsg" hidden></p>`;
      drawScale(el.querySelector('#sxC'), { v: springX(S), dir: 'down', minor: 0.1, mid: 0.5, major: 1, ppu: 120, kind: 'mark', mlabel: 'pointer', cap: 'Rule at the pointer, magnified', unit: 'cm' });
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        if (L.isBusy()) return;
        const n = clamp(S.n + +b.dataset.d, 0, 6); if (n === S.n) { if (n === 6) L.toast('6.0 N is the most for this spring: more could take it past its limit of proportionality.'); return; }
        L.run(async () => {
          const e0 = 100 * S.n / S.k; S.n = n; springLoad(S); const e1 = 100 * S.n / S.k;
          await L.tween(1300, k => setSpring(S, e1 + (e0 - e1) * Math.exp(-4 * k) * Math.cos(5 * PI * k) * (1 - k)), k => k);
          setSpring(S, e1);
        }).then(() => P.ctl());
      });
      el.querySelector('#sRec').onclick = () => {
        if (S.n > 0 && !S.rows.some(r => r.F === 0)) { P.say(el, 'Record the reading with no load first: every extension is measured from it. Take the masses off.'); return; }
        const x = P.take(el, 'sx', springX(S), 0.1, 1, 'the pointer', 'Read to the nearest 0.1 cm (1 mm), with your eye level with the pointer.'); if (x == null) return;
        P.record({ key: S.n, F: S.n, x, e: null });
        P.say(el, S.n < 6 ? 'Recorded. Add the next mass.' : 'Recorded. That is the last load.', true);
        P.tip('par', 'Read the pointer with your eye level with it. Looking from above or below gives a parallax error.');
        if (S.n >= 1) P.tip('still', 'Wait for the spring to stop bouncing before you read it.');
      };
    },
    derive(rows) { const z = rows.find(r => r.F === 0); rows.forEach(r => { r.e = z ? snap(r.x - z.x, 0.1) : null; }); },
    cols: [{ k: 'F', h: 'load F / N', dp: 1 }, { k: 'x', h: 'reading / cm', dp: 1 }, { k: 'e', h: 'extension e / cm', dp: 1 }],
    plot: { x: r => (r.e == null ? null : r.e / 100), y: r => r.F, xl: 'e / m', yl: 'F / N', zx: true, zy: true, gu: 'N/m' },
    answer: {
      q: 'What is the spring constant k? (F = kx, so k is the gradient.)', unit: 'N/m', hint: 'k is the gradient of your graph of F against e, with e in metres.',
      from: f => f.m, truth: S => S.k,
      work: (f, v) => `k = gradient = <b>${sig(v, 3)} N/m</b>.`,
      why: () => 'The points lie on a straight line through the origin, so the extension is proportional to the load: the spring obeys Hooke’s law up to 6.0 N.',
    },
  });

  /* =====================================================================
     3. DENSITY OF STONES (DISPLACEMENT)
     ===================================================================== */
  function setWater(S, v) { const o = S.o, h = v * 0.024; o.water.scale.y = h; o.water.position.y = 0.12 + h / 2; L.kick(); }
  const density = kit({
    id: 'density', title: 'Density of stones', kick: 'Motion, forces and energy', kitName: 'density kit',
    blurb: 'Weigh six stones and find their volumes by displacement, then plot mass against volume.',
    aim: 'Find the density of a type of rock from the masses and volumes of several stones.',
    view: { tx: 0, fp: -0.62 },
    kitList: 'Digital balance, 100 cm³ measuring cylinder of water, six stones of the same rock on threads',
    method: [
      'Choose a stone and weigh it on the balance.',
      'Read the water level V₁ in the measuring cylinder, at the bottom of the meniscus with your eye level with it.',
      'Lower the stone gently into the water on its thread. Read the new level V₂. Volume of the stone V = V₂ − V₁.',
      'Repeat for the other stones (at least five).',
      'Plot mass m against volume V. The gradient is the density.',
    ],
    idle: 'Use the panel: choose a stone, weigh it, read the water level, then lower it in.',
    hidden(S) {
      S.rho = snap(rr(2.5, 3.0), 0.01);
      const vs = [5, 8, 11, 14, 17, 20].map(v => v + rr(-1.2, 1.2)).sort(() => Math.random() - 0.5);
      S.stones = vs.map((v, i) => ({ id: 'ABCDEF'[i], v, m: snap(S.rho * v + rr(-0.15, 0.15), 0.1) }));
      S.done = []; S.cur = null; S.stage = 0; S.weighed = false; S.v1 = 50;
    },
    rig(S) {
      const b = new T.Group();
      box(1.4, 0.3, 1.3, 0xe8ebe6, 0, 0.15, 0, b); cyl(0.45, 0.04, 0xc8ced2, 0, 0.32, -0.08, b, null, 24);
      box(0.8, 0.26, 0.01, 0x1c2328, 0, 0.15, 0.655, b);
      S.o.bal = lcd(b, 0.72, 0.2, 0, 0.15, 0.662); S.o.bal('0.0', 'g');
      L.add('bal', { g: b, hit: [1.4, 0.5, 1.3], blobW: 2, blobD: 1.8 }, { x: -2.6, z: -1.4, name: 'Digital balance', tagY: 0.9, desc: 'Reads to 0.1 g.' });
      const c = new T.Group(), H = 2.75;
      cyl(0.32, 0.06, 0x3c4349, 0, 0.03, 0, c, null, 6);
      const wall = cyl(0.17, H, L.glass, 0, 0.06 + H / 2, 0, c, null, 20); wall.renderOrder = 3;
      const sc = tex(64, 1024, (g2, w, h) => {
        g2.clearRect(0, 0, w, h); g2.fillStyle = '#1c2a24'; g2.font = '600 20px system-ui'; g2.textBaseline = 'middle';
        for (let v = 0; v <= 100; v++) { const y = h - (0.06 + v * 0.024) / H * h; g2.fillRect(0, y - 1, v % 10 ? (v % 5 ? 12 : 20) : 28, 2); if (v % 10 === 0 && v) g2.fillText(String(v), 31, y); }
      });
      const scm = mesh(new T.CylinderGeometry(0.173, 0.173, H, 20, 1, true, -0.7, 1.4), new T.MeshBasicMaterial({ map: sc, transparent: true, depthWrite: false }), 0, 0.06 + H / 2, 0, c); scm.renderOrder = 4;
      S.o.water = cyl(0.158, 1, new T.MeshLambertMaterial({ color: 0xbfdcef, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0, c, null, 18); S.o.water.renderOrder = 1;
      L.add('cyl', { g: c, hit: [0.6, 2.9, 0.6], blobW: 0.9, blobD: 0.9 }, { x: 1.2, z: -1.6, name: 'Measuring cylinder, 100 cm³', tagY: 3.1, desc: 'Divisions of 1 cm³. Read the bottom of the meniscus.' });
      setWater(S, S.v1);
      const tr = new T.Group(); box(3.0, 0.04, 0.7, 0x6d8b7a, 0, 0.02, 0, tr);
      S.stones.forEach((s, i) => plane(0.28, 0.2, L.labelTex([s.id], { w: 96, h: 70, px: 44 }), -1.25 + i * 0.5, 0.045, 0.24, tr).rotation.x = -PI / 2);
      L.add('stray', { g: tr, hit: [3, 0.1, 0.7], blob: false }, { x: -0.4, z: 0.9, name: 'Stones A to F', tagY: 0.6, off: true });
      S.stones.forEach((s, i) => {
        const g = new T.Group(), r = 0.06 * Math.cbrt(s.v / 5) * 1.25, col = [0x8d8f88, 0x7d7f78, 0x989a90][i % 3];
        const m = mesh(new T.DodecahedronGeometry(r), lam(col), 0, r * 0.75, 0, g); m.scale.set(1, 0.75, 0.9); m.rotation.set(i, i * 2, 0);
        cyl(0.005, 0.9, 0xf2eee2, 0, r * 0.75 + 0.45, 0, g, null, 4);
        s.t = L.add('st' + i, { g, hit: [0.36, 0.5, 0.36], blob: false }, { x: -1.25 + i * 0.5, z: 0.8, y: 0.04, name: `Stone ${s.id}`, tagY: 1.1, desc: 'Weigh it and find its volume in the panel.' });
      });
    },
    card(el, S, P) {
      const st = S.cur == null ? null : S.stones[S.cur];
      const btns = S.stones.map((s, i) => `<button type="button" class="mode" data-s="${i}" aria-pressed="${S.cur === i}">${s.id}${S.done[i] ? ' ✓' : ''}</button>`).join('');
      let body = '';
      if (!st) body = `<p class="sm">Choose a stone.</p>`;
      else if (S.stage === 0) body = `<p>Balance: <b class="dig">${S.weighed ? fx(st.m, 1) + ' g' : '—'}</b></p>${readBox('dv1', 'Water level before, V₁', 'cm³')}
        <div class="row-btns"><button type="button" class="btn ghost" id="dW" ${S.weighed ? 'disabled' : ''}>Weigh it</button><button type="button" class="btn" id="dIn">Lower it into the water</button></div>`;
      else body = `<p>Mass <b class="dig">${fx(st.m, 1)} g</b> · V₁ = <b class="dig">${fx(S.v1r, 1)} cm³</b></p>${readBox('dv2', 'Water level with the stone in, V₂', 'cm³')}
        <div class="row-btns"><button type="button" class="btn" id="dRec">Record this stone</button></div>`;
      el.innerHTML = `<h3>Stone</h3><div class="p-modes">${btns}</div>${body}<p class="verdict" id="xMsg" hidden></p>`;
      const cyl2 = (id, v) => drawScale(el.querySelector(`#${id}C`), { v, dir: 'up', minor: 1, mid: 5, major: 10, ppu: 13, kind: 'meniscus', cap: 'Measuring cylinder, magnified', unit: 'cm³', min: 0, max: 100, bg: '#f3f6f7' });
      if (st && S.stage === 0) cyl2('dv1', S.v1);
      if (st && S.stage === 1) cyl2('dv2', S.v1 + st.v);
      const cylT = L.get('cyl'), balT = L.get('bal');
      const back = async () => { const s = S.stones[S.cur]; if (!s) return; const t = s.t; await L.moveTo(t, t.g.position.clone().add(V(0, 3.4 - t.g.position.y, 0)), 0, 400); await L.moveTo(t, t.home.clone().add(V(0, 0.6, 0)), 0, 500); await L.moveTo(t, t.home, 0, 250); };
      el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
        if (L.isBusy()) return; const i = +b.dataset.s; if (i === S.cur) return;
        L.run(async () => {
          if (S.cur != null && (S.weighed || S.stage)) { await back(); }
          if (S.stage) await L.tween(500, k => setWater(S, S.v1 + S.stones[S.cur].v * (1 - k)));
          S.cur = i; S.stage = 0; S.weighed = false; S.o.bal('0.0', 'g');
          const v0 = S.v1; S.v1 = rr(46, 56); await L.tween(600, k => setWater(S, v0 + (S.v1 - v0) * k));
        }).then(() => P.ctl());
      });
      const w = el.querySelector('#dW');
      if (w) w.onclick = () => {
        if (L.isBusy()) return;
        L.run(async () => { const t = st.t; await L.moveTo(t, t.home.clone().add(V(0, 0.8, 0)), 0, 350); await L.moveTo(t, balT.home.clone().add(V(0, 1.0, -0.08)), 0, 600); await L.moveTo(t, balT.home.clone().add(V(0, 0.34, -0.08)), 0, 300); S.weighed = true; S.o.bal(fx(st.m, 1), 'g'); L.sound('clink'); })
          .then(() => { P.ctl(); ui.note({ what: `Stone ${st.id} on the balance`, see: `mass = ${fx(st.m, 1)} g` }); });
      };
      const inB = el.querySelector('#dIn');
      if (inB) inB.onclick = () => {
        if (L.isBusy()) return;
        if (!S.weighed) { P.say(el, 'Weigh the stone first, while it is dry.'); return; }
        const v1 = P.take(el, 'dv1', S.v1, 0.5, 1, 'the water level', 'Read the bottom of the meniscus to the nearest 0.5 cm³, with your eye level with it.'); if (v1 == null) return;
        S.v1r = v1;
        L.run(async () => {
          const t = st.t, top = cylT.home.clone().add(V(0, 3.3, 0));
          await L.moveTo(t, balT.home.clone().add(V(0, 1.2, 0)), 0, 300); await L.moveTo(t, top, 0, 700);
          await L.moveTo(t, cylT.home.clone().add(V(0, 0.75 + S.v1 * 0.024, 0)), 0, 500);
          await Promise.all([L.moveTo(t, cylT.home.clone().add(V(0, 0.12, 0)), 0, 900), L.tween(900, k => setWater(S, S.v1 + st.v * k))]);
          S.stage = 1;
        }).then(() => { P.ctl(); P.tip('gentle', 'Lower the stone gently on its thread, so no water splashes out and no air bubbles cling to it.'); });
      };
      const rec = el.querySelector('#dRec');
      if (rec) rec.onclick = () => {
        if (L.isBusy()) return;
        const v2 = P.take(el, 'dv2', S.v1 + st.v, 0.5, 1, 'the water level', 'Read the bottom of the meniscus to the nearest 0.5 cm³, with your eye level with it.'); if (v2 == null) return;
        P.record({ key: st.id, stone: st.id, m: st.m, v1: S.v1r, v2, V: snap(v2 - S.v1r, 0.1) });
        S.done[S.cur] = true;
        P.tip('men', 'Read the measuring cylinder at the bottom of the meniscus, with your eye level with the water surface.');
        L.run(async () => { await back(); await L.tween(500, k => setWater(S, S.v1 + st.v * (1 - k))); S.o.bal('0.0', 'g'); S.cur = null; S.stage = 0; S.weighed = false; }).then(() => P.ctl());
      };
    },
    cols: [{ k: 'stone', h: 'stone', dp: null }, { k: 'm', h: 'm / g', dp: 1 }, { k: 'v1', h: 'V₁ / cm³', dp: 1 }, { k: 'v2', h: 'V₂ / cm³', dp: 1 }, { k: 'V', h: 'V / cm³', dp: 1 }],
    plot: { x: r => r.V, y: r => r.m, xl: 'V / cm³', yl: 'm / g', zx: true, zy: true, gu: 'g/cm³' },
    answer: {
      q: 'Work out the density of the rock from your gradient (density = mass ÷ volume).', unit: 'g/cm³', hint: 'The gradient of mass against volume is the density, in g/cm³.',
      from: f => f.m, truth: S => S.rho,
      work: (f, v) => `density = gradient = <b>${sig(v, 3)} g/cm³</b> (${Math.round(v * 1000)} kg/m³).`,
      why: () => 'A measuring cylinder reads to about ±0.5 cm³, which is a big part of a small stone’s volume. A graph of several stones averages these errors out.',
    },
  });

  /* =====================================================================
     4. RESISTANCE OF A WIRE
     ===================================================================== */
  const WZ = 0.48, X0W = -5;
  const wireLen = l => snap(l + rr(-0.3, 0.3), 0.01);
  function wireReads(S) {
    const R = (S.rpm * S.lt / 100 + S.rc) * (1 + 0.015 * S.warm), I = 1.5 / (R + 1.2);
    return { V: snap(I * R, 0.01), I: snap(I, 0.01) };
  }
  function wireShow(S) { const o = S.o, r = wireReads(S); o.vm(S.on ? fx(r.V, 2) : '0.00', 'V'); o.am(S.on ? fx(r.I, 2) : '0.00', 'A'); }
  function wireLeads(S) {
    const o = S.o, g = o.leads; while (g.children.length) { const c = g.children[0]; g.remove(c); c.geometry.dispose(); c.material.dispose(); }
    const cx = X0W + S.lt / 10, F = V(X0W, 0.14, WZ), C = V(cx, 0.14, WZ);
    lead(g, V(-4.75, 0.42, -2.4), V(-2.5, 0.14, -2.4), 0xc0392b, 0.3); lead(g, V(-1.9, 0.14, -2.4), V(0.05, 0.7, -2.28), 0xc0392b, 0.3);
    lead(g, V(0.55, 0.7, -2.28), F, 0xc0392b, 0.6); lead(g, C, V(-3.65, 0.42, -2.4), 0x222222, 0.9);
    lead(g, V(2.75, 0.7, -2.28), F, 0x2a6ac8, 1.1); lead(g, V(3.25, 0.7, -2.28), C, 0xd8a32a, 1.0);
    L.kick();
  }
  function clipMesh(col) { const g = new T.Group(); box(0.12, 0.1, 0.34, col, 0, 0.08, 0.08, g); box(0.14, 0.05, 0.12, METAL, 0, 0.05, -0.12, g); return g; }
  const wire = kit({
    id: 'wire', title: 'Resistance of a wire', kick: 'Electricity', kitName: 'resistance wire kit',
    blurb: 'Move the clip along the wire, read V and I at each length, and find the resistance per metre.',
    aim: 'Find how the resistance of a wire depends on its length, and the resistance of one metre of it.',
    view: { tx: 0, fp: -0.66 },
    kitList: 'Resistance wire taped along a metre rule, crocodile clips, a 1.5 V cell, switch, digital ammeter and voltmeter, leads',
    method: [
      'Put the sliding clip on the wire and measure the length l between the clips.',
      'Close the switch, read the voltmeter and ammeter, then open the switch again.',
      'Work out the resistance R = V ÷ I.',
      'Repeat for lengths from 10 cm to 90 cm.',
      'Plot R against l. The gradient is the resistance per metre.',
    ],
    idle: 'Use the panel: set the clip, read the length, close the switch and record V and I.',
    hidden(S) { S.rpm = snap(rr(3, 6), 0.01); S.rc = 0.2; S.l = 50; S.lt = wireLen(50); S.on = false; S.warm = 0; },
    rig(S) {
      const r = new T.Group();
      plane(10.4, 0.42, ruleTex(104, 'top'), 0.2, 0.012, 0.6, r).rotation.x = -PI / 2;
      cyl(0.012, 10.6, 0xb08d57, 0, 0.03, WZ - 0.6, r, null, 6).rotation.z = PI / 2;
      [-5.25, 5.3].forEach(x => box(0.3, 0.02, 0.2, 0xe9e1c8, x, 0.04, WZ - 0.6, r));
      const fixed = clipMesh(0x222222); fixed.position.set(X0W - 0.0, 0, WZ - 0.6); r.add(fixed);
      L.add('rule', { g: r, hit: [10.6, 0.15, 0.6], blob: false }, { x: 0, z: 0.6, name: 'Wire on a metre rule', tagY: 0.5, desc: 'The fixed clip is at 0 cm. Read the length to the sliding clip.' });
      const cg = clipMesh(0xc0392b);
      S.o.clip = L.add('clip', { g: cg, hit: [0.4, 0.3, 0.5], blob: false }, { x: X0W + S.lt / 10, z: WZ, name: 'Sliding crocodile clip', tagY: 0.6, desc: 'Move it with the buttons in the panel.' });
      const cell = new T.Group(); box(1.3, 0.3, 0.5, 0x3c4349, 0, 0.15, 0, cell); cyl(0.17, 0.9, 0xd8a32a, 0, 0.42, 0, cell).rotation.z = PI / 2;
      cyl(0.04, 0.1, 0xc0392b, -0.55, 0.36, 0, cell); cyl(0.04, 0.1, 0x222222, 0.55, 0.36, 0, cell);
      L.add('cell', { g: cell, hit: [1.3, 0.6, 0.5] }, { x: -4.2, z: -2.4, name: 'Cell, 1.5 V', tagY: 0.9 });
      const sw = new T.Group(); box(0.8, 0.08, 0.4, 0xe3e1da, 0, 0.04, 0, sw); const lever = new T.Group(); lever.position.set(-0.3, 0.12, 0); sw.add(lever); box(0.6, 0.03, 0.06, METAL, 0.3, 0, 0, lever);
      lever.rotation.z = 0.45; S.o.lever = lever;
      L.add('sw', { g: sw, hit: [0.8, 0.4, 0.4] }, { x: -2.2, z: -2.4, name: 'Switch', tagY: 0.6, desc: 'Open or close it in the panel.' });
      const am = new T.Group(); S.o.am = meter(am, 'A'); L.add('am', { g: am, hit: [1.1, 0.7, 0.55] }, { x: 0.3, z: -2.4, name: 'Ammeter', tagY: 1.0, desc: 'Reads the current to 0.01 A.' });
      const vm = new T.Group(); S.o.vm = meter(vm, 'V'); L.add('vm', { g: vm, hit: [1.1, 0.7, 0.55] }, { x: 3.0, z: -2.4, name: 'Voltmeter', tagY: 1.0, desc: 'Connected across the wire between the clips. Reads to 0.01 V.' });
      const lg = new T.Group(); S.o.leads = lg; L.add('leads', { g: lg, hit: [0.01, 0.01, 0.01], blob: false }, { x: 0, z: 0, off: true });
      wireLeads(S); wireShow(S);
    },
    card(el, S, P) {
      const r = wireReads(S);
      el.innerHTML = `<h3>Length of wire</h3>
        <div class="ctl"><button type="button" class="btn ghost" data-d="-10">− 10 cm</button><span>clip at about <b>${S.l} cm</b></span><button type="button" class="btn ghost" data-d="10">+ 10 cm</button></div>
        ${readBox('wl', 'Length l of wire between the clips', 'cm')}
        <h3 class="h-gap">Meters</h3>
        <p class="meters"><span>V = <b class="dig">${S.on ? fx(r.V, 2) : '0.00'}</b> V</span><span>I = <b class="dig">${S.on ? fx(r.I, 2) : '0.00'}</b> A</span></p>
        <div class="row-btns"><button type="button" class="btn ghost" id="wSw">${S.on ? 'Open the switch' : 'Close the switch'}</button><button type="button" class="btn" id="wRec" ${S.on ? '' : 'disabled'}>Record</button></div>
        <p class="verdict" id="xMsg" hidden></p>`;
      drawScale(el.querySelector('#wlC'), { v: S.lt, dir: 'right', minor: 0.1, mid: 0.5, major: 1, ppu: 120, kind: 'mark', mlabel: 'edge of the clip', cap: 'Metre rule, magnified', unit: 'cm' });
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        if (L.isBusy()) return;
        const nl = clamp(S.l + +b.dataset.d, 10, 90); if (nl === S.l) return;
        L.run(async () => {
          const t = S.o.clip, from = S.lt; S.l = nl; S.lt = wireLen(nl);
          await L.tween(500, k => { const lt = from + (S.lt - from) * k; t.g.position.x = X0W + lt / 10; });
          t.home.x = X0W + S.lt / 10; wireLeads(S); wireShow(S);
        }).then(() => P.ctl());
      });
      el.querySelector('#wSw').onclick = () => {
        if (L.isBusy()) return;
        L.run(async () => { const on = !S.on, lv = S.o.lever; await L.tween(220, k => { lv.rotation.z = on ? 0.45 * (1 - k) : 0.45 * k; }); S.on = on; if (!on) S.warm = 0; wireShow(S); L.sound('clink'); }).then(() => P.ctl());
      };
      el.querySelector('#wRec').onclick = () => {
        const l = P.take(el, 'wl', S.lt, 0.1, 1, 'the rule', 'Read to the nearest 0.1 cm, at the edge of the clip that touches the wire.'); if (l == null) return;
        const rd = wireReads(S);
        if (S.warm > 0) ui.note({ what: 'Watch out', see: 'The switch stayed closed since your last reading, so the wire warmed up and its resistance went up.', why: 'Open the switch between readings. You can record this length again after opening it.', warn: true });
        P.record({ key: S.l, l, V: rd.V, I: rd.I, R: snap(rd.V / rd.I, 0.01) });
        S.warm++;
        P.say(el, 'Recorded. Open the switch, then move the clip.', true);
        P.tip('open', 'Open the switch between readings, so the current does not heat the wire and change its resistance.');
      };
    },
    cols: [{ k: 'l', h: 'l / cm', dp: 1 }, { k: 'V', h: 'V / V', dp: 2 }, { k: 'I', h: 'I / A', dp: 2 }, { k: 'R', h: 'R / Ω', dp: 2 }],
    plot: { x: r => r.l / 100, y: r => r.R, xl: 'l / m', yl: 'R / Ω', zx: true, zy: true, gu: 'Ω/m', showC: true, cu: 'Ω' },
    answer: {
      q: 'What is the resistance of one metre of this wire?', unit: 'Ω/m', hint: 'The gradient of R against l (in metres) is the resistance per metre.',
      from: f => f.m, truth: S => S.rpm,
      work: (f, v) => `resistance per metre = gradient = <b>${sig(v, 3)} Ω/m</b>.`,
      why: () => 'The line does not pass through the origin: about 0.2 Ω comes from the clips and their contact with the wire. Using the gradient leaves that out.',
    },
  });

  /* =====================================================================
     5. REFRACTION THROUGH A GLASS BLOCK
     ===================================================================== */
  const EZ = 0.6, EX = -0.45;
  const refrR = S => Math.asin(Math.sin(rad(S.i)) / S.n) * 180 / PI;
  function rays(S) {
    const o = S.o, g = o.rays;
    while (g.children.length) { const c = g.children[0]; g.remove(c); c.geometry.dispose(); }
    const i = rad(S.i), r = rad(refrR(S)), E = V(EX, 0.022, EZ), din = V(Math.sin(i), 0, -Math.cos(i)), dr = V(Math.sin(r), 0, -Math.cos(r));
    const seg = (a, b, w, mat) => { const len = a.distanceTo(b), m = mesh(new T.BoxGeometry(w, 0.004, len), mat, (a.x + b.x) / 2, a.y, (a.z + b.z) / 2, g); m.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); };
    const X = E.clone().add(dr.clone().multiplyScalar(1.2 / Math.cos(r)));
    seg(E.clone().sub(din.clone().multiplyScalar(1.45)), E, 0.035, o.rm); seg(E, X, 0.035, o.rm2); seg(X, X.clone().add(din.clone().multiplyScalar(1.4)), 0.035, o.rm);
    const rb = o.rb, p = E.clone().sub(din.clone().multiplyScalar(1.75)); rb.position.set(p.x, 0, p.z); rb.rotation.y = Math.atan2(din.x, din.z);
    L.kick();
  }
  const refraction = kit({
    id: 'refraction', title: 'Refraction through a glass block', kick: 'Light', kitName: 'ray box kit',
    blurb: 'Shine a ray into a glass block at different angles, measure the angle of refraction and find the refractive index.',
    aim: 'Find the refractive index of glass from angles of incidence and refraction.',
    view: { tx: 0, fp: -0.8 },
    kitList: 'Ray box with a single slit, rectangular glass block, plain paper, protractor, pencil and ruler',
    method: [
      'Draw round the block on the paper and draw a normal where the ray enters.',
      'Shine a ray at an angle of incidence i to the normal. Mark the rays with crosses well apart, then join them up.',
      'Measure the angle of refraction r inside the block, from the normal, with a protractor.',
      'Repeat for angles of incidence from 20° to 70°.',
      'Plot sin i against sin r. The gradient is the refractive index n.',
    ],
    idle: 'Use the panel: set the angle of incidence, then read the angle of refraction on the protractor.',
    hidden(S) { S.n = snap(rr(1.45, 1.55), 0.01); S.i = 40; },
    rig(S) {
      const g = new T.Group();
      const paper = mesh(new T.PlaneGeometry(3.8, 2.9), lam(0xfbfbf6), 0, 0.006, 0, g); paper.rotation.x = -PI / 2;
      const pencil = new T.MeshBasicMaterial({ color: 0x55606a });
      [[0, 0.6, 2.0, 0.012], [0, -0.6, 2.0, 0.012]].forEach(([x, z, w, d]) => box(w, 0.003, d, pencil, x, 0.012, z, g));
      [[-1, 0], [1, 0]].forEach(([x]) => box(0.012, 0.003, 1.2, pencil, x, 0.012, 0, g));
      for (let z = EZ + 0.9; z > -1.3; z -= 0.16) box(0.012, 0.003, 0.08, pencil, EX, 0.012, z, g);
      const geo = new T.BoxGeometry(2.0, 0.3, 1.2), bm = new T.MeshPhongMaterial({ color: 0xd4ecef, specular: 0xffffff, shininess: 80, transparent: true, opacity: 0.32, depthWrite: false });
      const blk = mesh(geo, bm, 0, 0.16, 0, g); blk.renderOrder = 3;
      const ed = new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: 0x7fa7ad })); ed.position.y = 0.16; g.add(ed);
      S.o.rm = new T.MeshBasicMaterial({ color: 0xff6a1a }); S.o.rm2 = new T.MeshBasicMaterial({ color: 0xff9a52 });
      const rays0 = new T.Group(); g.add(rays0); S.o.rays = rays0;
      const rb = new T.Group(); box(0.36, 0.3, 0.6, 0x2b3034, 0, 0.17, -0.3, rb); box(0.12, 0.2, 0.01, 0xfff3d6, 0, 0.12, 0.005, rb); cyl(0.03, 0.6, 0x222222, 0, 0.2, -0.75, rb, null, 6).rotation.x = PI / 2;
      g.add(rb); S.o.rb = rb;   // its slit is at the +z end; rays() turns it along the ray
      L.add('paper', { g, hit: [3.8, 0.35, 2.9], blob: false }, { x: 0, z: -1.2, name: 'Glass block on paper', tagY: 0.8, desc: 'The dashed line is the normal where the ray enters the block.' });
      rays(S);
    },
    card(el, S, P) {
      el.innerHTML = `<h3>Angle of incidence</h3>
        <div class="ctl"><button type="button" class="btn ghost" data-d="-5">− 5°</button><span>i = <b>${S.i}°</b></span><button type="button" class="btn ghost" data-d="5">+ 5°</button></div>
        ${readBox('rr', 'Angle of refraction r, from the normal', '°')}
        <div class="row-btns"><button type="button" class="btn" id="rRec">Record this angle</button></div>
        <p class="verdict" id="xMsg" hidden></p>`;
      drawProt(el.querySelector('#rrC'), refrR(S));
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        if (L.isBusy()) return;
        const ni = clamp(S.i + +b.dataset.d, 20, 70); if (ni === S.i) return;
        S.i = ni; rays(S); P.ctl();
      });
      el.querySelector('#rRec').onclick = () => {
        const r = P.take(el, 'rr', refrR(S), 1, 0, 'the protractor', 'Read where the ray crosses the scale, to the nearest degree. Angles are measured from the normal.'); if (r == null) return;
        P.record({ key: S.i, i: S.i, r, si: snap(Math.sin(rad(S.i)), 0.001), sr: snap(Math.sin(rad(r)), 0.001) });
        P.say(el, 'Recorded. Change the angle of incidence.', true);
        P.tip('cross', 'Mark each ray with two crosses at least 5 cm apart and join them with a sharp pencil: this gives the angles more accurately.');
      };
    },
    cols: [{ k: 'i', h: 'i / °', dp: 0 }, { k: 'r', h: 'r / °', dp: 0 }, { k: 'si', h: 'sin i', dp: 3 }, { k: 'sr', h: 'sin r', dp: 3 }],
    plot: { x: r => r.sr, y: r => r.si, xl: 'sin r', yl: 'sin i', zx: true, zy: true, gu: '' },
    answer: {
      q: 'What is the refractive index n of the glass? (n = sin i ÷ sin r)', unit: '', hint: 'n is the gradient of sin i against sin r. It has no unit.',
      from: f => f.m, truth: S => S.n,
      work: (f, v) => `n = gradient = <b>${sig(v, 3)}</b>.`,
      why: () => 'Reading angles to the nearest degree limits the accuracy, most of all for small angles: that is why large angles of incidence help.',
    },
  });

  /* =====================================================================
     6. FOCAL LENGTH OF A CONVERGING LENS
     ===================================================================== */
  const OX = -6, OY = 0.62;
  const lensX = S => OX + S.u / 10, imgV = S => 1 / (1 / S.f - 1 / S.u);
  const blurOf = S => clamp(140 * Math.abs(S.s - imgV(S)) / imgV(S), 0, 30);
  const sMax = S => Math.round(((7.4 - lensX(S)) * 10) * 10) / 10;
  function lensPlace(S) {
    const o = S.o, lx = lensX(S); o.lens.g.position.x = lx; o.lens.home.x = lx; o.scr.g.position.x = lx + S.s / 10; o.scr.home.x = lx + S.s / 10;
    o.st.paint((g, W, H) => drawImg(g, W, H, blurOf(S) * W / 260, imgV(S) / S.u)); L.kick();
  }
  const lens = kit({
    id: 'lens', title: 'Focal length of a lens', kick: 'Light', kitName: 'optical bench kit',
    blurb: 'Focus a sharp image on a screen for several object distances, plot 1/v against 1/u and find the focal length.',
    aim: 'Find the focal length of a converging lens from object and image distances.',
    view: { tx: 0, fp: -0.5 },
    kitList: 'Illuminated object (a lamp behind an F-shaped hole), converging lens in a holder, white screen, optical bench with a scale',
    method: [
      'Set the object distance u between the illuminated object and the centre of the lens.',
      'Move the screen until the image on it is as sharp as you can get it.',
      'Measure the image distance v from the centre of the lens to the screen.',
      'Repeat for at least five object distances.',
      'Plot 1/v against 1/u. Where the line meets the 1/v axis, 1/v = 1/f.',
    ],
    idle: 'Use the panel: set u, slide the screen until the image is sharp, then read v.',
    hidden(S) { S.f = snap(rr(10, 20), 0.5); S.u = 40; S.s = 20; },
    rig(S) {
      const b = new T.Group();
      box(14.2, 0.12, 0.36, 0x9aa1a6, 0.5, 0.06, 0, b);
      plane(13, 0.12, ruleTex(130, 'top'), 0.5, 0.06, 0.182, b);
      box(0.6, 0.7, 0.6, 0x2f3a40, OX - 0.36, 0.47, 0, b);
      const fo = tex(64, 64, (g, w, h) => { g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6d8'; g.fillRect(20, 12, 8, 40); g.fillRect(20, 12, 26, 7); g.fillRect(20, 28, 18, 6); });
      plane(0.42, 0.42, fo, OX - 0.05, OY, 0, b).rotation.y = PI / 2;
      L.add('bench', { g: b, hit: [14, 0.3, 0.4, 0.5], blob: false }, { x: 0, z: -1.2, name: 'Optical bench', tagY: 1.2, desc: 'The illuminated object is at the left end. The lens and screen slide along it.' });
      const lg = new T.Group(); box(0.3, 0.05, 0.3, DARK, 0, 0.145, 0, lg); cyl(0.03, 0.35, METAL, 0, 0.3, 0, lg, null, 8);
      const ring = mesh(new T.TorusGeometry(0.3, 0.025, 6, 24), lam(0x3c4349), 0, OY, 0, lg); ring.rotation.y = PI / 2;
      const lm = mesh(new T.SphereGeometry(0.29, 20, 12), new T.MeshPhongMaterial({ color: 0xdff0f4, transparent: true, opacity: 0.45, shininess: 90, depthWrite: false }), 0, OY, 0, lg); lm.scale.set(0.16, 1, 1); lm.renderOrder = 3;
      S.o.lens = L.add('lens', { g: lg, hit: [0.4, 1.0, 0.7] , blob: false }, { x: lensX(S), z: -1.2, name: 'Converging lens', tagY: 1.2, desc: 'Distances are measured from the centre of the lens.' });
      const sg = new T.Group(); box(0.3, 0.05, 0.3, DARK, 0, 0.145, 0, sg); cyl(0.03, 0.3, METAL, 0, 0.28, 0, sg, null, 8);
      S.o.st = tex(128, 128); const sp = plane(0.95, 0.8, S.o.st, 0, OY + 0.05, 0, sg); sp.rotation.y = -0.96;
      box(0.98, 0.83, 0.02, 0xe8e6df, -0.012, OY + 0.05, -0.008, sg).rotation.y = -0.96;
      S.o.scr = L.add('scr', { g: sg, hit: [0.5, 1.1, 0.9], blob: false }, { x: lensX(S) + S.s / 10, z: -1.2, name: 'White screen', tagY: 1.3, desc: 'Slide it with the panel until the image on it is sharp.' });
      lensPlace(S);
    },
    card(el, S, P) {
      const mx = sMax(S);
      el.innerHTML = `<h3>Object distance</h3>
        <div class="ctl"><button type="button" class="btn ghost" data-d="-5">− 5 cm</button><span>u = <b>${fx(S.u, 1)} cm</b></span><button type="button" class="btn ghost" data-d="5">+ 5 cm</button></div>
        <h3 class="h-gap">Screen</h3>
        <canvas class="mag" id="lImg" width="520" height="300" aria-label="The image on the screen"></canvas>
        <input type="range" class="slide" id="lS" min="5" max="${mx}" step="0.1" value="${S.s}" aria-label="Screen distance from the lens">
        <div class="ctl tight"><button type="button" class="btn ghost" data-m="-1">− 1</button><button type="button" class="btn ghost" data-m="-0.1">− 0.1</button><span class="sm">move the screen (cm)</span><button type="button" class="btn ghost" data-m="0.1">+ 0.1</button><button type="button" class="btn ghost" data-m="1">+ 1</button></div>
        ${readBox('lv', 'Image distance v, lens to screen', 'cm')}
        <div class="row-btns"><button type="button" class="btn" id="lRec">Record</button></div>
        <p class="verdict" id="xMsg" hidden></p>`;
      const draw = () => {
        const c = el.querySelector('#lImg'); drawImg(c.getContext('2d'), c.width, c.height, blurOf(S) * 2, imgV(S) / S.u);
        drawScale(el.querySelector('#lvC'), { v: S.s, dir: 'right', minor: 0.1, mid: 0.5, major: 1, ppu: 120, kind: 'mark', mlabel: 'screen', cap: 'Rule from the centre of the lens, magnified', unit: 'cm' });
      };
      draw();
      const moveTo = s => { S.s = clamp(Math.round(s * 10) / 10, 5, mx); el.querySelector('#lS').value = S.s; lensPlace(S); draw(); };
      el.querySelector('#lS').oninput = e => moveTo(+e.target.value);
      el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => moveTo(S.s + +b.dataset.m));
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        if (L.isBusy()) return;
        const nu = clamp(S.u + +b.dataset.d, 25, 70); if (nu === S.u) return;
        L.run(async () => { const a = S.u; await L.tween(500, k => { S.u = a + (nu - a) * k; lensPlace(S); }); S.u = nu; S.s = Math.min(S.s, sMax(S)); lensPlace(S); }).then(() => P.ctl());
      });
      el.querySelector('#lRec').onclick = () => {
        const v = P.take(el, 'lv', S.s, 0.1, 1, 'the rule', 'Read to the nearest 0.1 cm where the screen is.'); if (v == null) return;
        if (blurOf(S) > 3) { P.say(el, 'The image is still blurred. Move the screen back and forth until the image is as sharp as you can get it, then read v again.'); return; }
        P.record({ key: S.u, u: S.u, v, iu: snap(1 / S.u, 0.0001), iv: snap(1 / v, 0.0001) });
        P.say(el, 'Recorded. Change the object distance.', true);
        P.tip('sharp', 'Move the screen to and fro past the sharpest position a few times and settle in the middle. A darkened room makes the image easier to see.');
      };
    },
    cols: [{ k: 'u', h: 'u / cm', dp: 1 }, { k: 'v', h: 'v / cm', dp: 1 }, { k: 'iu', h: '1/u / cm⁻¹', dp: 4 }, { k: 'iv', h: '1/v / cm⁻¹', dp: 4 }],
    plot: { x: r => r.iu, y: r => r.iv, xl: '1/u / cm⁻¹', yl: '1/v / cm⁻¹', zx: true, zy: true, gu: '', showC: true, cu: 'cm⁻¹' },
    answer: {
      q: 'Work out the focal length f. Where your line meets the 1/v axis (1/u = 0), 1/v = 1/f.', unit: 'cm', hint: 'Find where the line crosses the 1/v axis, then f = 1 ÷ that value.',
      from: f => 1 / f.c, truth: S => S.f,
      work: (f, v) => `The line meets the 1/v axis at ${sig(f.c, 3)} cm⁻¹, so f = 1 ÷ ${sig(f.c, 3)} = <b>${sig(v, 3)} cm</b>.`,
      why: () => 'The gradient is close to −1, because 1/u + 1/v = 1/f. You could also work out f = uv ÷ (u + v) for each row and take the mean.',
    },
  });

  /* =====================================================================
     7. SPECIFIC HEAT CAPACITY OF ALUMINIUM
     ===================================================================== */
  const TH = th => 0.95 + (th + 10) / 120 * 2.35;
  function shcModel(S) {
    S.thv = []; S.Ev = [];
    let th = S.room, tt = S.room;
    for (let s = 0; s <= 600; s++) {
      if (s % 60 === 0) { S.thv.push(tt); S.Ev.push(S.P * s / 1000); }
      const Pin = S.P * (1 - Math.exp(-s / 40));
      th += (Pin - S.h * (th - S.room)) / (S.mass * 900); tt += (th - tt) / 25;
    }
  }
  function setTh(S, th) { const c = S.o.col, y = TH(th); c.scale.y = y - 0.5; c.position.y = 0.5 + (y - 0.5) / 2; L.kick(); }
  const shc = kit({
    id: 'shc', title: 'Specific heat capacity', kick: 'Thermal physics', kitName: 'heating kit',
    blurb: 'Heat a 1 kg aluminium block, read the thermometer every minute and find c from the gradient.',
    aim: 'Find the specific heat capacity of aluminium by heating a 1.00 kg block with an electric heater.',
    view: { tx: 0, fp: -0.42 },
    kitList: '1.00 kg aluminium block with two holes, insulation, 50 W heater, thermometer, joulemeter and power supply',
    method: [
      'Put the heater and the thermometer (with a drop of oil) in the holes. Wrap the block in insulation.',
      'Read the thermometer and the joulemeter before switching on.',
      'Switch on. Every minute, read the thermometer; the joulemeter gives the energy supplied.',
      'Keep going for 10 minutes.',
      'Plot θ against E. Work out c = 1 ÷ (m × gradient).',
    ],
    idle: 'Use the panel: record the starting temperature, then switch on and read the thermometer every minute.',
    hidden(S) { S.mass = 1.0; S.P = snap(rr(46, 52), 0.1); S.h = rr(0.28, 0.42); S.room = snap(rr(21, 25), 0.1); S.min = 0; shcModel(S); },
    rig(S) {
      const g = new T.Group(), felt = 0xd9cfae;
      box(0.72, 0.72, 0.72, 0xc3c8cc, 0, 0.38, 0, g);
      box(1.0, 0.06, 1.0, felt, 0, 0.03, 0, g); box(1.0, 0.8, 0.14, felt, 0, 0.4, 0.43, g); box(1.0, 0.8, 0.14, felt, 0, 0.4, -0.43, g); box(0.14, 0.8, 0.72, felt, 0.43, 0.4, 0, g); box(0.14, 0.8, 0.72, felt, -0.43, 0.4, 0, g);
      cyl(0.075, 0.5, 0x5d666d, -0.18, 0.95, 0, g); cyl(0.09, 0.1, 0x222222, -0.18, 1.24, 0, g);
      const tg = cyl(0.035, 3.0, L.glass, 0.2, 1.95, 0, g, null, 10); tg.renderOrder = 3;
      const sc = tex(64, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#1c2a24'; c.font = '600 22px system-ui'; c.textBaseline = 'middle'; for (let t = -10; t <= 110; t += 5) { const y = h - (TH(t) - 0.45) / 3.0 * h; c.fillRect(0, y - 1, t % 10 ? 12 : 24, 2); if (t % 20 === 0) c.fillText(String(t), 28, y); } });
      const scm = mesh(new T.PlaneGeometry(0.16, 3.0), new T.MeshBasicMaterial({ map: sc, transparent: true, depthWrite: false }), 0.3, 1.95, 0.02, g); scm.renderOrder = 4;
      S.o.col = cyl(0.013, 1, 0xc0392b, 0.2, 0, 0, g, null, 6);
      L.add('blk', { g, hit: [1.0, 3.5, 1.0] , blobW: 1.4, blobD: 1.4 }, { x: -0.6, z: -1.4, name: 'Aluminium block, 1.00 kg', tagY: 3.6, desc: 'Insulated, with the heater in one hole and the thermometer in the other.' });
      const ps = new T.Group(); box(1.3, 0.7, 0.8, 0xe3e5e1, 0, 0.35, 0, ps); box(0.5, 0.2, 0.01, 0x1c2328, -0.25, 0.48, 0.405, ps); cyl(0.05, 0.1, 0xc0392b, 0.3, 0.3, 0.42, ps).rotation.x = PI / 2; cyl(0.05, 0.1, 0x222222, 0.5, 0.3, 0.42, ps).rotation.x = PI / 2;
      lcd(ps, 0.44, 0.15, -0.25, 0.48, 0.41)('12.0', 'V');
      L.add('psu', { g: ps, hit: [1.3, 0.8, 0.8] }, { x: -3.4, z: -2.2, name: 'Power supply', tagY: 1.1 });
      const jm = new T.Group(); box(1.4, 0.62, 0.6, 0x2f3a40, 0, 0.31, 0, jm); box(1.1, 0.36, 0.01, 0x1c2328, 0, 0.38, 0.305, jm);
      S.o.jm = lcd(jm, 1.02, 0.3, 0, 0.38, 0.312); plane(0.7, 0.14, L.labelTex(['joulemeter'], { w: 260, h: 52, px: 30 }), 0, 0.12, 0.305, jm);
      L.add('jm', { g: jm, hit: [1.4, 0.7, 0.6] }, { x: 2.0, z: -2.2, name: 'Joulemeter', tagY: 1.0, desc: 'Counts the electrical energy supplied to the heater, in joules.' });
      const lg = new T.Group();
      lead(lg, V(-3.1, 0.3, -1.78), V(1.6, 0.66, -2.08), 0xc0392b, 0.5); lead(lg, V(-2.9, 0.3, -1.78), V(1.85, 0.66, -2.08), 0x222222, 0.6);
      lead(lg, V(2.2, 0.66, -2.08), V(-0.8, 1.28, -1.4), 0xc0392b, 0.5); lead(lg, V(2.4, 0.66, -2.08), V(-0.74, 1.28, -1.4), 0x222222, 0.6);
      L.add('leads', { g: lg, hit: [0.01, 0.01, 0.01], blob: false }, { x: 0, z: 0, off: true });
      setTh(S, S.thv[0]); S.o.jm('0', 'J');
    },
    card(el, S, P) {
      const done = S.rows.some(r => r.t === S.min), last = S.min >= 10;
      el.innerHTML = `<p class="meters"><span>Time <b class="dig">${S.min} min</b></span><span>Joulemeter <b class="dig">${fx(S.Ev[S.min], 2)} kJ</b></span><span>Heater <b>${S.min > 0 && !(last && done) ? 'on' : 'off'}</b></span></p>
        ${readBox('ht', 'Thermometer reading θ', '°C')}
        <div class="row-btns"><button type="button" class="btn" id="hRec" ${done ? 'disabled' : ''}>Record θ at ${S.min} min</button>
        <button type="button" class="btn ghost" id="hNext" ${!done || last ? 'disabled' : ''}>${S.min === 0 ? 'Switch on and wait 1 minute' : 'Wait one more minute'}</button></div>
        <p class="verdict" id="xMsg" hidden></p>`;
      drawScale(el.querySelector('#htC'), { v: S.thv[S.min], dir: 'up', minor: 1, mid: 5, major: 10, ppu: 13, kind: 'column', cap: 'Thermometer, magnified', unit: '°C', min: -10, max: 110, bg: '#f4f6f7' });
      if (last && done) P.say(el, 'Ten minutes done: the heater is switched off.', true);
      el.querySelector('#hRec').onclick = () => {
        const th = P.take(el, 'ht', S.thv[S.min], 0.5, 1, 'the thermometer', 'Read to the nearest 0.5 °C, with your eye level with the top of the liquid.'); if (th == null) return;
        P.record({ key: S.min, t: S.min, E: snap(S.Ev[S.min], 0.01), th });
        if (S.min === 0) P.tip('oil', 'A drop of oil in the thermometer hole gives good thermal contact, and insulation round the block cuts the energy lost to the room.');
        P.ctl();
      };
      el.querySelector('#hNext').onclick = () => {
        if (L.isBusy()) return;
        const m0 = S.min, m1 = m0 + 1;
        L.run(async () => { await L.tween(1600, k => { setTh(S, S.thv[m0] + (S.thv[m1] - S.thv[m0]) * k); S.o.jm(String(Math.round((S.Ev[m0] + (S.Ev[m1] - S.Ev[m0]) * k) * 1000)), 'J'); }); S.min = m1; })
          .then(() => { P.ctl(); if (S.min === 1) P.tip('lag', 'The temperature rises slowly at first, while the heater itself warms up. Use the straight part of the graph.'); });
      };
    },
    noDelete: true,
    cols: [{ k: 't', h: 't / min', dp: 0 }, { k: 'E', h: 'E / kJ', dp: 2 }, { k: 'th', h: 'θ / °C', dp: 1 }],
    plot: { x: r => r.E, y: r => r.th, xl: 'E / kJ', yl: 'θ / °C', zx: true, zy: false, gu: '°C/kJ' },
    answer: {
      q: 'Work out c for aluminium. c = E ÷ (mΔθ) = 1 ÷ (m × gradient). Your gradient is in °C per kJ, so c = 1000 ÷ (1.00 × gradient).', unit: 'J/(kg °C)', fixed: true,
      hint: 'Divide 1000 by your gradient (m = 1.00 kg). The answer is in J/(kg °C).',
      from: (f, S) => 1000 / (S.mass * f.m), truth: () => 900,
      work: (f, v) => `c = 1000 ÷ (1.00 × ${sig(f.m, 3)}) = <b>${sig(v, 3)} J/(kg °C)</b>.`,
      why: (S, v) => v > 900 ? 'Your value is too high: some of the energy heated the room, the insulation, the heater and the thermometer, not just the block, so the temperature rose less than it should. Better insulation would help.' : 'Your value is close: the insulation kept the energy lost to the room small.',
    },
  });

  /* ---------- the practicals list, menu and hash ---------- */
  const PR = [pendulum, spring, density, wire, refraction, lens, shc];
  if (/[?&]test\b/.test(location.search)) window.PRACT = PR;   // for automated checks only
  let current = null;
  function open(id) {
    const p = PR.find(x => x.id === id) || PR[0];
    L.clear(); current = p; L.P = p; p.S = {};
    $('#pTitle').textContent = p.title; $('#pAim').innerHTML = p.aim;
    L.board && L.board(p.title, p.aim);
    D.title = `${p.title} · Physics practicals | Fresh Practical`;
    notes.innerHTML = ''; $('#pExtra').innerHTML = '';
    p.build(null, p.S);
    ui.method(p.method);
    L.view(p.view, true);
    if (location.hash.slice(1) !== p.id) history.replaceState(null, '', '#' + p.id);
    p.extra();
    L.refresh();
    D.querySelectorAll('.mcard').forEach(c => c.classList.toggle('on', c.dataset.id === p.id));
  }
  const menu = $('#menu');
  $('#menuGrid').innerHTML = PR.map(p => `<button type="button" class="mcard" data-id="${p.id}"><span class="mk">${p.kick}</span><b>${p.title}</b><span>${p.blurb}</span></button>`).join('');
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
  open(PR.some(p => p.id === start) ? start : 'pendulum');
  if (!PR.some(p => p.id === start) && menu.showModal) menu.showModal();
})();
