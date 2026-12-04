/* EcBiz Business: "Banknote & Ledger" look.
   1. Turns the look on (html.lx-on) only while the default theme (daylight) is used: a theme from the
      Theme shop or dark mode keeps its own colours.
   2. Draws the guilloché patterns (the fine engraved lines on banknotes) once, as CSS images.
   3. Plays the entrance once per visit, "Market open": a neon chart races across a night city, bursts
      into coins, the sun rises, six section towers shoot up and light up, the EcBiz mark lands in gold,
      then the camera flies into a lit window and the site appears. About 5 seconds, runs while the
      site loads, skippable (click, Esc, Enter, Space), and not shown with reduced motion.
      Speed: every picture is drawn ONCE (towers, chart, coins, stars) and then only moved with CSS
      transform and opacity. Those run on the browser's compositor (GPU) thread, so the entrance stays
      smooth even while the main thread is busy loading the site, and nothing is repainted per frame.
      The page underneath is hidden (visibility) while the entrance covers it, so it is not painted.
   Visual only: no content, routes or stored progress are touched. */
(function () {
  'use strict';
  var html = document.documentElement;

  /* ---------- 1. on only for the default theme ---------- */
  function themed() {
    /* the Theme shop marks its choice on <html data-theme>; "daylight" is the default theme */
    var t = html.getAttribute('data-theme');
    return html.classList.contains('dark') || (!!t && t !== 'daylight');
  }
  function sync() { var on = !themed(); if (html.classList.contains('lx-on') !== on) html.classList.toggle('lx-on', on); }
  sync();
  try { new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ['class', 'data-theme'] }); } catch (e) { }

  /* ---------- 2. guilloché patterns ---------- */
  function rosette(size, rings) {
    var c = size / 2, out = '';
    rings.forEach(function (g) {
      for (var j = 0; j < g.n; j++) {
        var ph = j * 2 * Math.PI / g.n / g.k, d = '';
        for (var i = 0; i < g.pts; i++) {
          var t = 2 * Math.PI * i / g.pts,
            r = g.r * (1 - g.a - g.b + g.a * Math.cos(g.k * (t + ph)) + g.b * Math.sin(g.m * (t + ph)));
          d += (i ? 'L' : 'M') + (c + r * Math.cos(t)).toFixed(1) + ' ' + (c + r * Math.sin(t)).toFixed(1);
        }
        out += '<path d="' + d + 'Z" stroke="' + g.col + '" stroke-opacity="' + g.op + '"/>';
      }
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '"><g fill="none" stroke-width=".6">' + out + '</g></svg>';
  }
  function band(w, h, n, col, op) {
    var out = '';
    for (var j = 0; j < n; j++) {
      var ph = j * Math.PI / n, d = '';
      for (var x = 0; x <= w; x += 6) {
        var y = h / 2 + h * 0.36 * Math.sin(x / w * 2 * Math.PI * 7 + ph) * Math.cos(x / w * 2 * Math.PI * 1.5 + ph / 3);
        d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
      }
      out += '<path d="' + d + '"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none"><g fill="none" stroke="' + col + '" stroke-opacity="' + op + '" stroke-width=".7">' + out + '</g></svg>';
  }
  var uri = function (svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; };
  /* the rosette is drawn once onto a canvas and used as a plain bitmap (blob URL): far cheaper to paint
     than a vector image with thousands of points, which the browser would re-rasterise at every size */
  var RINGS = [
    { n: 14, k: 24, m: 7, r: 300, a: .16, b: .10, pts: 480, col: '#0E2A22', op: .42 },
    { n: 10, k: 18, m: 1, r: 160, a: .22, b: 0, pts: 360, col: '#8A6A1F', op: .5 }
  ];
  function rosetteBlob(px, gold, cb) {
    var c = document.createElement('canvas'); c.width = c.height = px; var g = c.getContext('2d'), k = px / 640, m = px / 2;
    if (!g || !c.toBlob) return cb(null);
    g.lineWidth = Math.max(.7, .7 * k);
    RINGS.forEach(function (rg) {
      g.strokeStyle = gold ? '#ffd97a' : rg.col; g.globalAlpha = gold ? rg.op * 1.1 : rg.op;
      for (var j = 0; j < rg.n; j++) {
        var ph = j * 2 * Math.PI / rg.n / rg.k; g.beginPath();
        for (var i = 0; i <= rg.pts; i++) {
          var t = 2 * Math.PI * i / rg.pts, r = k * rg.r * (1 - rg.a - rg.b + rg.a * Math.cos(rg.k * (t + ph)) + rg.b * Math.sin(rg.m * (t + ph)));
          i ? g.lineTo(m + r * Math.cos(t), m + r * Math.sin(t)) : g.moveTo(m + r * Math.cos(t), m + r * Math.sin(t));
        }
        g.stroke();
      }
    });
    c.toBlob(function (b) { cb(b ? URL.createObjectURL(b) : null); }, 'image/png');
  }
  try {
    html.style.setProperty('--lx-band', uri(band(1200, 90, 12, '#0E2A22', .32)));
    rosetteBlob(640, false, function (u) { html.style.setProperty('--lx-rosette', u ? 'url("' + u + '")' : uri(rosette(640, RINGS))); });
    rosetteBlob(480, true, function (u) { if (u) html.style.setProperty('--lx-rosette-gold', 'url("' + u + '")'); });
  } catch (e) { try { html.style.setProperty('--lx-rosette', uri(rosette(640, RINGS))); } catch (e2) { } }

  /* ---------- 3. the entrance: "Market open" ---------- */
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
  var seen = false;
  try { seen = sessionStorage.getItem('lx-intro') === '1'; } catch (e) { }
  var hsh = (location.hash || '').replace('#', '');
  if (reduce || seen || (hsh && hsh !== 'start')) return;
  // one entrance only: the shared EcBiz film (cities and trade, ../../ecbiz-intro.js) is Business's intro now, so this older skyline stays off
  if (document.querySelector('script[src*="ecbiz-intro.js"]')) return;
  try { sessionStorage.setItem('lx-intro', '1'); } catch (e) { }

  var VW = window.innerWidth || 1200, VH = window.innerHeight || 800;
  var tall = VW < 700 && VH > VW;
  var W = 1200, H = 600, GROUND = 540;
  var T = [
    { c: ['#5ee0a0', '#1d7a52'], h: 230, w: 116, roof: 'flat' },
    { c: ['#ffb066', '#c4561e'], h: 300, w: 104, roof: 'step' },
    { c: ['#ff7aa8', '#a42a5e'], h: 262, w: 112, roof: 'slant' },
    { c: ['#7cc0ff', '#2f5fb8'], h: 372, w: 100, roof: 'spire' },
    { c: ['#ffe27a', '#b58712'], h: 318, w: 116, roof: 'step' },
    { c: ['#5fe6d6', '#16857a'], h: 420, w: 108, roof: 'antenna' }
  ];
  if (tall) { T.forEach(function (t) { t.h = Math.round(t.h * 1.85); }); GROUND = 900; H = 960; }
  var GAP = 26, total = T.reduce(function (a, t) { return a + t.w; }, 0) + GAP * 5, x0 = (W - total) / 2, cx = x0, tallest = 0;
  T.forEach(function (t, k) {
    t.x = cx; cx += t.w + GAP; if (t.h > T[tallest].h) tallest = k;
    t.top = t.roof === 'spire' ? 104 : t.roof === 'antenna' ? 84 : t.roof === 'step' ? 40 : t.roof === 'slant' ? 34 : 4;
    t.wins = [];
    for (var r = 0, wy = 18; wy + 14 < t.h - 10; r++, wy += 24)
      for (var c = 0; c < 4; c++) if ((r * 5 + c * 3 + k * 2) % 7) t.wins.push([12 + c * (t.w - 24) / 4, wy, (t.w - 24) / 4 - 8, (r + c + k) % 3]);
  });
  /* world (W x H, y down from the top, ground at GROUND) -> screen pixels */
  var cam = {};
  if (tall) { var vw0 = total + 48; cam.s = Math.min(VW / vw0, VH * .8 / (H - 40)); cam.ox = (VW - vw0 * cam.s) / 2 - (x0 - 24) * cam.s; }
  else { cam.s = Math.max(VW, 1000) / W; if (H * cam.s > VH * .92) cam.s = VH * .92 / H; cam.ox = (VW - W * cam.s) / 2; }
  cam.oy = VH - 40 - H * cam.s;
  var S = cam.s, X = function (x) { return cam.ox + x * S; }, Y = function (y) { return cam.oy + y * S; };
  var lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 4;
  var DPR = Math.min(lowEnd ? 1 : 1.5, window.devicePixelRatio || 1);

  /* a picture drawn once, at screen size, as a canvas element the GPU can move */
  function pic(cls, left, top, w, h, draw, extra) {
    var c = document.createElement('canvas'); c.className = cls;
    c.width = Math.max(1, Math.round(w * DPR)); c.height = Math.max(1, Math.round(h * DPR));
    c.style.cssText = 'left:' + left.toFixed(1) + 'px;top:' + top.toFixed(1) + 'px;width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;' + (extra || '');
    var g = c.getContext('2d'); if (g) { g.scale(DPR, DPR); draw(g); }
    return c;
  }
  var frag = document.createDocumentFragment();
  function add(node) { frag.appendChild(node); return node; }

  /* stars */
  add(pic('lx-stars', 0, 0, VW, VH * .62, function (g) {
    g.fillStyle = '#fff'; for (var i = 0; i < 130; i++) { g.globalAlpha = .35 + Math.random() * .65; var r = Math.random() * 1.4 + .4; g.fillRect(Math.random() * VW, Math.random() * VH * .62, r, r); }
  }));
  /* distant skyline */
  add(pic('lx-backs', X(-200), Y(GROUND - (tall ? 460 : 260)), (W + 400) * S, (tall ? 460 : 260) * S, function (g) {
    g.scale(S, S); g.fillStyle = '#0d0b2c';
    for (var bi = 0, bx = 10; bx < W + 380; bi++) { var bw = 38 + (bi * 37 % 50), bh = (tall ? 160 : 90) + (bi * 53 % (tall ? 300 : 170)); g.fillRect(bx, (tall ? 460 : 260) - bh, bw, bh); bx += bw + 6; }
  }));
  /* the neon chart, revealed left to right by a moving window (two opposite translations) */
  var chart = [], CN = 22, cTop = tall ? 100 : 50;
  for (var i = 0; i <= CN; i++) { var tr = (tall ? 700 : 400) - i * (tall ? 24 : 13), wob = Math.sin(i * 1.7) * 34 + Math.sin(i * .6) * 22; chart.push([40 + i * (W - 80) / CN, Math.max(tall ? 120 : 70, tr + wob)]); }
  var wipe = document.createElement('div'); wipe.className = 'lx-wipe';
  wipe.style.cssText = 'left:' + X(0).toFixed(1) + 'px;top:' + Y(cTop).toFixed(1) + 'px;width:' + (W * S).toFixed(1) + 'px;height:' + ((GROUND - cTop) * S).toFixed(1) + 'px';
  wipe.appendChild(pic('lx-chart', 0, 0, W * S, (GROUND - cTop) * S, function (g) {
    g.scale(S, S); g.translate(0, -cTop);
    g.beginPath(); chart.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); });
    var lg = g.createLinearGradient(40, 0, W - 40, 0); lg.addColorStop(0, '#3dffa8'); lg.addColorStop(.55, '#ffe27a'); lg.addColorStop(1, '#ff7aa8');
    g.lineJoin = g.lineCap = 'round'; g.strokeStyle = lg;
    g.save(); g.shadowColor = 'rgba(255,230,140,.9)'; g.shadowBlur = 18 * S; g.lineWidth = 6; g.stroke(); g.restore();
    g.lineWidth = 5; g.stroke();
    g.lineTo(chart[CN][0], GROUND); g.lineTo(chart[0][0], GROUND); g.closePath();
    var ag = g.createLinearGradient(0, cTop, 0, GROUND); ag.addColorStop(0, 'rgba(95,255,176,.36)'); ag.addColorStop(1, 'rgba(95,255,176,0)'); g.fillStyle = ag; g.fill();
  }));
  add(wipe);
  var hx = X(chart[CN][0]), hy = Y(chart[CN][1]);
  add(pic('lx-flare', hx - 60, hy - 60, 120, 120, function (g) {
    var rg = g.createRadialGradient(60, 60, 0, 60, 60, 60); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.25, 'rgba(255,240,180,.9)'); rg.addColorStop(1, 'rgba(255,200,100,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 120, 120);
  }));
  /* ground */
  var gd = document.createElement('div'); gd.className = 'lx-ground'; gd.style.top = Y(GROUND).toFixed(1) + 'px'; add(gd);
  /* six towers: dark and lit pictures, stacked; the lit one fades in */
  T.forEach(function (t, k) {
    var top = t.top + 6, w = t.w + 8, h = t.h + top, left = X(t.x - 4), tp = Y(GROUND - t.h - top);
    function tower(lit) {
      return function (g) {
        g.scale(S, S); var x = 4, y = top;
        var gr = g.createLinearGradient(0, y, 0, y + t.h); gr.addColorStop(0, t.c[0]); gr.addColorStop(1, t.c[1]);
        g.fillStyle = gr; g.fillRect(x, y, t.w, t.h);
        g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + t.w * .7, y, t.w * .3, t.h);
        g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x + 8, y + 6); g.lineTo(x + 30, y + 6); g.lineTo(x + 8, y + 120); g.fill();
        g.fillStyle = t.c[1];
        if (t.roof === 'step') { g.fillRect(x + t.w * .18, y - 22, t.w * .64, 22); g.fillRect(x + t.w * .34, y - 40, t.w * .32, 18); }
        if (t.roof === 'slant') { g.fillStyle = t.c[0]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + t.w, y - 34); g.lineTo(x + t.w, y); g.fill(); }
        if (t.roof === 'spire') { g.fillStyle = t.c[0]; g.beginPath(); g.moveTo(x + t.w * .2, y); g.lineTo(x + t.w / 2, y - 70); g.lineTo(x + t.w * .8, y); g.fill(); g.fillStyle = '#fff'; g.fillRect(x + t.w / 2 - 1.5, y - 104, 3, 34); }
        if (t.roof === 'antenna') { g.fillRect(x + t.w * .3, y - 16, t.w * .4, 16); g.fillStyle = '#fff'; g.fillRect(x + t.w / 2 - 1.5, y - 84, 3, 68); }
        t.wins.forEach(function (wn) { g.fillStyle = lit && wn[3] <= lit - 1 ? '#fff3b8' : 'rgba(10,8,30,.35)'; g.fillRect(x + wn[0], y + wn[1], wn[2], 13); });
      };
    }
    var box = document.createElement('div'); box.className = 'lx-tw';
    box.style.cssText = 'left:' + left.toFixed(1) + 'px;top:' + tp.toFixed(1) + 'px;width:' + (w * S).toFixed(1) + 'px;height:' + (h * S).toFixed(1) + 'px;--d:' + (1 + k * .12).toFixed(2) + 's';
    box.appendChild(pic('lx-tw-img', 0, 0, w * S, h * S, tower(0)));
    /* windows light up in three waves */
    for (var wv = 1; wv <= 3; wv++) box.appendChild(pic('lx-tw-lit', 0, 0, w * S, h * S, tower(wv), '--w:' + (1.85 + k * .07 + wv * .18).toFixed(2) + 's'));
    var bx = (t.roof === 'slant' ? t.w - 2 : t.w / 2 + 4) * S, by = (top - t.top) * S;
    var bc = document.createElement('i'); bc.className = 'lx-beacon'; bc.style.cssText = 'left:' + (bx - 6) + 'px;top:' + (by - 6) + 'px;--b:' + (2.1 + k * .11).toFixed(2) + 's'; box.appendChild(bc);
    add(box);
    var num = document.createElement('b'); num.className = 'lx-n'; num.textContent = String(k + 1);
    num.style.cssText = 'left:' + X(t.x + t.w / 2).toFixed(1) + 'px;top:' + Y(GROUND + 12).toFixed(1) + 'px;font-size:' + Math.max(16, 28 * S).toFixed(0) + 'px;--d:' + (1.5 + k * .12).toFixed(2) + 's';
    add(num);
  });
  /* coins and currency symbols: each flies on a precomputed path (x and y on separate layers) */
  var COIN = null;
  function coinPic(px) {
    return pic('lx-coin', 0, 0, px, px, function (g) {
      var r = px / 2, gr = g.createRadialGradient(r * .7, r * .7, 1, r, r, r); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(.6, '#f2c14e'); gr.addColorStop(1, '#a8741a');
      g.fillStyle = gr; g.beginPath(); g.arc(r, r, r - .5, 0, 6.29); g.fill(); g.strokeStyle = 'rgba(120,80,10,.65)'; g.lineWidth = Math.max(1, px / 22); g.beginPath(); g.arc(r, r, r * .68, 0, 6.29); g.stroke();
    });
  }
  var SYM = ['$', '£', '€', '¥', 'RM', '%', '▲'], COLS = ['#ffe27a', '#5fffb0', '#ff9ec4', '#9fd2ff'];
  var many = lowEnd ? 34 : 54;
  for (var pi = 0; pi < many; pi++) {
    var a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5, v = 160 + Math.random() * 380, coin = pi % 3 !== 0;
    var dx = Math.cos(a) * v * 1.3 - 120 * Math.random(), up = Math.max(30, -Math.sin(a) * v * .9), fall = VH - hy + 80 + Math.random() * 120, dur = 1.6 + Math.random() * 1.2;
    var ox = document.createElement('div'); ox.className = 'lx-px';
    ox.style.cssText = 'left:' + hx.toFixed(0) + 'px;top:' + hy.toFixed(0) + 'px;--dx:' + dx.toFixed(0) + 'px;--t:' + dur.toFixed(2) + 's';
    var oy = document.createElement('div'); oy.className = 'lx-py'; oy.style.cssText = '--up:' + (-up).toFixed(0) + 'px;--fall:' + fall.toFixed(0) + 'px;--t:' + dur.toFixed(2) + 's';
    var it;
    if (coin) { var sz = Math.round(14 + Math.random() * 14); it = coinPic(sz); it.style.cssText += ';left:' + (-sz / 2) + 'px;top:' + (-sz / 2) + 'px;--sp:' + (.25 + Math.random() * .4).toFixed(2) + 's'; }
    else { it = document.createElement('span'); it.className = 'lx-sym'; it.textContent = SYM[pi % SYM.length]; it.style.cssText = 'color:' + COLS[pi % 4] + ';font-size:' + Math.round(20 + Math.random() * 18) + 'px'; }
    oy.appendChild(it); ox.appendChild(oy); add(ox);
  }

  var TERMS = ['Added value', 'Break-even', 'Cash flow', 'Economies of scale', 'Market segmentation', 'Stakeholders', 'Motivation', 'Market share', 'Exchange rates', 'Product life cycle', 'Gross profit', 'Lean production', 'Interest rates', 'Sole trader', 'Price elasticity', 'Branding'];
  var tape = TERMS.map(function (t, i) { return '<span><i class="' + (i % 3 === 1 ? 'dn' : 'up') + '"></i>' + t + '</span>'; }).join('');
  var word = 'EcBiz'.split('').map(function (ch, i) { return '<span style="--i:' + i + '">' + ch + '</span>'; }).join('');

  var el = document.createElement('div');
  el.id = 'lx-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="lx-stage">' +
      '<div class="lx-sky lx-night"></div><div class="lx-sky lx-dawn"></div><div class="lx-rays"></div>' +
      '<img class="lx-ros" alt="">' +
      '<div class="lx-world"></div>' +
      '<div class="lx-mark"><b class="lx-word">' + word + '</b><span class="lx-rule"></span><span class="lx-sub">Business Studies <i>· Cambridge IGCSE</i></span></div>' +
      '<div class="lx-tape"><div class="lx-tape-in">' + tape + tape + '</div></div>' +
    '</div>' +
    '<div class="lx-flash"></div>' +
    '<button type="button" class="lx-skip">Skip intro</button>';
  el.querySelector('.lx-world').appendChild(frag);
  var tw0 = T[tallest];
  el.style.setProperty('--fx', X(tw0.x + tw0.w / 2).toFixed(0) + 'px'); el.style.setProperty('--fy', Y(GROUND - tw0.h * .55).toFixed(0) + 'px');
  try { el.querySelector('.lx-ros').replaceWith(pic('lx-ros', 0, 0, 1, 1, function () { })); } catch (e) { }

  /* the rosette, drawn once in gold */
  function drawRosette() {
    var size = Math.min(Math.min(VW, VH) * 1.1, 820), node = el.querySelector('.lx-ros'), keep = DPR; DPR = 1;
    var c = pic('lx-ros', 0, 0, size, size, function (g) {
      var m = size / 2, k = size / 640; g.lineWidth = Math.max(.6, .8 * k); g.strokeStyle = '#ffd97a';
      [{ n: 14, kk: 24, mm: 7, r: 300, a: .16, b: .10, pts: 360, op: .5 }, { n: 10, kk: 18, mm: 1, r: 160, a: .22, b: 0, pts: 260, op: .65 }].forEach(function (rg) {
        g.globalAlpha = rg.op;
        for (var j = 0; j < rg.n; j++) { var ph = j * 2 * Math.PI / rg.n / rg.kk; g.beginPath();
          for (var i = 0; i <= rg.pts; i++) { var tt = 2 * Math.PI * i / rg.pts, rr = k * rg.r * (1 - rg.a - rg.b + rg.a * Math.cos(rg.kk * (tt + ph)) + rg.b * Math.sin(rg.mm * (tt + ph)));
            i ? g.lineTo(m + rr * Math.cos(tt), m + rr * Math.sin(tt)) : g.moveTo(m + rr * Math.cos(tt), m + rr * Math.sin(tt)); }
          g.stroke(); }
      });
    });
    DPR = keep;
    c.style.left = (VW / 2 - size / 2) + 'px'; c.style.top = (VH * .3 - size / 2) + 'px';
    if (node) node.replaceWith(c);
  }

  var done = false, timers = [];
  function finish(fast) {
    if (done) return; done = true; timers.forEach(clearTimeout);
    html.classList.remove('lx-intro-cover');
    el.classList.add(fast ? 'lx-quit' : 'lx-out');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); html.classList.remove('lx-intro-on'); }, fast ? 420 : 1000);
    document.removeEventListener('keydown', onKey, true);
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(true); } }
  el.addEventListener('click', function () { finish(true); });
  document.addEventListener('keydown', onKey, true);
  function mount() {
    if (!document.body) return setTimeout(mount, 10);
    html.classList.add('lx-intro-on', 'lx-intro-cover');
    document.body.appendChild(el);
    /* the rosette and the shake are scheduled right away; the drawing is cheap and happens once */
    setTimeout(drawRosette, 0);
    timers.push(setTimeout(function () { el.classList.add('lx-shake'); }, 1250));
    timers.push(setTimeout(function () { finish(false); }, 4300));
  }
  mount();
})();
