/* EcBiz Business: "Banknote & Ledger" look.
   1. Turns the look on (html.lx-on) only while the default theme (daylight) is used: a theme from the
      Theme shop or dark mode keeps its own colours.
   2. Draws the guilloché patterns (the fine engraved lines on banknotes) once, as CSS images.
   3. Plays the entrance once per visit, "Market open": a neon chart races across a night city, bursts
      into coins, the sun rises, six section towers shoot up and light up, the EcBiz mark lands in gold,
      then the camera flies into a lit window and the site appears. About 5 seconds, runs while the
      site loads, skippable (click, Esc, Enter, Space), and not shown with reduced motion.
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
  try {
    html.style.setProperty('--lx-rosette', uri(rosette(640, [
      { n: 14, k: 24, m: 7, r: 300, a: .16, b: .10, pts: 480, col: '#0E2A22', op: .42 },
      { n: 10, k: 18, m: 1, r: 160, a: .22, b: 0, pts: 360, col: '#8A6A1F', op: .5 }
    ])));
    html.style.setProperty('--lx-band', uri(band(1200, 90, 12, '#0E2A22', .32)));
    html.style.setProperty('--lx-band-gold', uri(band(1200, 90, 10, '#D9BC6E', .45)));
  } catch (e) { }

  /* ---------- 3. the entrance: "Market open" ---------- */
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
  var seen = false;
  try { seen = sessionStorage.getItem('lx-intro') === '1'; } catch (e) { }
  var h = (location.hash || '').replace('#', '');
  if (reduce || seen || (h && h !== 'start')) return;
  try { sessionStorage.setItem('lx-intro', '1'); } catch (e) { }

  var W = 1200, H = 600, GROUND = 540;
  /* the six sections, as towers: colour pair, height, width and roof */
  var T = [
    { c: ['#5ee0a0', '#1d7a52'], h: 230, w: 116, roof: 'flat' },
    { c: ['#ffb066', '#c4561e'], h: 300, w: 104, roof: 'step' },
    { c: ['#ff7aa8', '#a42a5e'], h: 262, w: 112, roof: 'slant' },
    { c: ['#7cc0ff', '#2f5fb8'], h: 372, w: 100, roof: 'spire' },
    { c: ['#ffe27a', '#b58712'], h: 318, w: 116, roof: 'step' },
    { c: ['#5fe6d6', '#16857a'], h: 420, w: 108, roof: 'antenna' }
  ];
  /* portrait phones: taller towers so the skyline fills the screen instead of a thin strip */
  var tall = (window.innerWidth || 1200) < 700 && (window.innerHeight || 800) > (window.innerWidth || 1200);
  if (tall) { T.forEach(function (t) { t.h = Math.round(t.h * 1.85); }); GROUND = 900; H = 960; }
  var GAP = 26, total = T.reduce(function (a, t) { return a + t.w; }, 0) + GAP * 5, x0 = (W - total) / 2;
  var defs = '', towers = '', back = '', tops = [];
  /* distant skyline behind, in silhouette */
  for (var b = 0, bx = 10; bx < W - 20; b++) {
    var bw = 38 + (b * 37 % 50), bh = 90 + (b * 53 % 170);
    back += '<rect x="' + bx + '" y="' + (GROUND - bh) + '" width="' + bw + '" height="' + bh + '"/>';
    bx += bw + 6;
  }
  var cx = x0, tallest = 0;
  T.forEach(function (t, k) {
    var x = cx, y = GROUND - t.h, id = 'lxg' + k;
    defs += '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.c[0] + '"/><stop offset="1" stop-color="' + t.c[1] + '"/></linearGradient>';
    var g = '<rect x="' + x + '" y="' + y + '" width="' + t.w + '" height="' + t.h + '" fill="url(#' + id + ')"/>' +
      '<rect x="' + (x + t.w * .7) + '" y="' + y + '" width="' + (t.w * .3) + '" height="' + t.h + '" fill="#000" fill-opacity=".22"/>' +
      '<polygon points="' + (x + 8) + ',' + (y + 6) + ' ' + (x + 30) + ',' + (y + 6) + ' ' + (x + 8) + ',' + (y + 120) + '" fill="#fff" fill-opacity=".16"/>';
    if (t.roof === 'step') g += '<rect x="' + (x + t.w * .18) + '" y="' + (y - 22) + '" width="' + (t.w * .64) + '" height="22" fill="' + t.c[1] + '"/><rect x="' + (x + t.w * .34) + '" y="' + (y - 40) + '" width="' + (t.w * .32) + '" height="18" fill="' + t.c[1] + '"/>';
    if (t.roof === 'slant') g += '<polygon points="' + x + ',' + y + ' ' + (x + t.w) + ',' + (y - 34) + ' ' + (x + t.w) + ',' + y + '" fill="' + t.c[0] + '"/>';
    if (t.roof === 'spire') g += '<polygon points="' + (x + t.w * .2) + ',' + y + ' ' + (x + t.w / 2) + ',' + (y - 70) + ' ' + (x + t.w * .8) + ',' + y + '" fill="' + t.c[0] + '"/><line x1="' + (x + t.w / 2) + '" y1="' + (y - 70) + '" x2="' + (x + t.w / 2) + '" y2="' + (y - 104) + '" stroke="#fff" stroke-width="3"/>';
    if (t.roof === 'antenna') g += '<rect x="' + (x + t.w * .3) + '" y="' + (y - 16) + '" width="' + (t.w * .4) + '" height="16" fill="' + t.c[1] + '"/><line x1="' + (x + t.w / 2) + '" y1="' + (y - 16) + '" x2="' + (x + t.w / 2) + '" y2="' + (y - 84) + '" stroke="#fff" stroke-width="3"/>';
    var topY = t.roof === 'spire' ? y - 104 : t.roof === 'antenna' ? y - 84 : t.roof === 'step' ? y - 40 : t.roof === 'slant' ? y - 34 : y - 4;
    g += '<circle class="lx-beacon" style="--d:' + (1.9 + k * .11).toFixed(2) + 's" cx="' + (x + (t.roof === 'slant' ? t.w - 6 : t.w / 2)) + '" cy="' + topY + '" r="5"/>';
    var wins = '';
    for (var r = 0, wy = y + 18; wy + 14 < GROUND - 10; r++, wy += 24) {
      for (var c = 0; c < 4; c++) {
        if ((r * 5 + c * 3 + k * 2) % 7 === 0) continue;
        var d = (1.75 + r * .045 + c * .03 + ((r * 13 + c * 7 + k) % 9) * .02).toFixed(2);
        wins += '<rect class="lx-win" style="--d:' + d + 's" x="' + (x + 12 + c * (t.w - 24) / 4) + '" y="' + wy + '" width="' + ((t.w - 24) / 4 - 8) + '" height="13" rx="1.5"/>';
      }
    }
    towers += '<g class="lx-tower" style="--d:' + (1.0 + k * .12).toFixed(2) + 's">' + g + '<g>' + wins + '</g></g>' +
      '<text class="lx-num" style="--d:' + (1.5 + k * .12).toFixed(2) + 's" x="' + (x + t.w / 2) + '" y="' + (GROUND + 38) + '">' + (k + 1) + '</text>';
    tops.push([x + t.w / 2, y]);
    if (t.h > T[tallest].h) tallest = k;
    cx += t.w + GAP;
  });
  /* the window the camera flies into: middle of the tallest tower */
  var tt = T[tallest], fx = tops[tallest][0], fy = GROUND - tt.h * .55;
  /* the neon chart that races across first */
  var chart = [], n = 22;
  for (var i = 0; i <= n; i++) {
    var px = 40 + i * (W - 80) / n, trend = (tall ? 700 : 400) - i * (tall ? 24 : 13), wob = Math.sin(i * 1.7) * 34 + Math.sin(i * .6) * 22;
    chart.push([px, Math.max(tall ? 120 : 70, trend + wob)]);
  }
  var cPts = chart.map(function (p) { return p[0].toFixed(0) + ',' + p[1].toFixed(0); }).join(' ');
  var area = 'M' + chart[0][0] + ',' + GROUND + ' L' + cPts.replace(/ /g, ' L') + ' L' + chart[n][0] + ',' + GROUND + ' Z';

  var narrow = (window.innerWidth || 1200) < 700,
    view = narrow ? (x0 - 24) + ' 40 ' + (total + 48) + ' ' + (H - 40) : '0 0 ' + W + ' ' + H;
  var TERMS = ['Added value', 'Break-even', 'Cash flow', 'Economies of scale', 'Market segmentation', 'Stakeholders', 'Motivation', 'Market share', 'Exchange rates', 'Product life cycle', 'Gross profit', 'Lean production', 'Interest rates', 'Sole trader', 'Price elasticity', 'Branding'];
  var tape = TERMS.map(function (t, i) { return '<span><i class="' + (i % 3 === 1 ? 'dn' : 'up') + '"></i>' + t + '<em>' + (i % 3 === 1 ? '-' : '+') + ((i * 7 % 9) + 1) + '.' + (i * 3 % 10) + '%</em></span>'; }).join('');
  var word = 'EcBiz'.split('').map(function (ch, i) { return '<span style="--i:' + i + '">' + ch + '</span>'; }).join('');

  var el = document.createElement('div');
  el.id = 'lx-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="lx-stage">' +
      '<div class="lx-sky lx-night"></div><div class="lx-sky lx-dawn"></div><div class="lx-sun"></div><div class="lx-rays"></div>' +
      '<div class="lx-ros"></div>' +
      '<canvas class="lx-fx"></canvas>' +
      '<svg class="lx-city" viewBox="' + view + '" preserveAspectRatio="xMidYMax meet"><defs>' + defs +
        '<linearGradient id="lxArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fffb0" stop-opacity=".45"/><stop offset="1" stop-color="#5fffb0" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="lxLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dffa8"/><stop offset=".55" stop-color="#ffe27a"/><stop offset="1" stop-color="#ff7aa8"/></linearGradient>' +
        '<filter id="lxGlow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
        '<g class="lx-back">' + back + '</g>' +
        '<path class="lx-area" d="' + area + '"/>' +
        '<polyline class="lx-line" points="' + cPts + '" filter="url(#lxGlow)"/>' +
        '<circle class="lx-head" r="9" cx="' + chart[n][0] + '" cy="' + chart[n][1] + '" filter="url(#lxGlow)"/>' +
        '<rect class="lx-ground" x="-400" y="' + GROUND + '" width="' + (W + 800) + '" height="120"/>' +
        '<line class="lx-axis" x1="-400" y1="' + GROUND + '" x2="' + (W + 400) + '" y2="' + GROUND + '"/>' +
        towers +
      '</svg>' +
      '<div class="lx-mark"><b class="lx-word">' + word + '</b><span class="lx-rule"></span><span class="lx-sub">Business Studies <i>· Cambridge IGCSE</i></span></div>' +
      '<div class="lx-tape"><div class="lx-tape-in">' + tape + tape + '</div></div>' +
    '</div>' +
    '<div class="lx-flash"></div>' +
    '<button type="button" class="lx-skip">Skip intro</button>';

  /* ---------- particles: stars, then a burst of coins and currency symbols ---------- */
  var cv, ctx, dpr = Math.min(2, window.devicePixelRatio || 1), parts = [], stars = [], raf = 0, t0 = 0, burst = false;
  function size() { if (!cv) return; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
  function makeStars() { for (var i = 0; i < 140; i++) stars.push({ x: Math.random(), y: Math.random() * .62, r: Math.random() * 1.4 + .3, p: Math.random() * 6.28 }); }
  function boom(x, y) {
    var SYM = ['$', '£', '€', '¥', 'RM', '%', '▲'];
    for (var i = 0; i < 90; i++) {
      var a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 11, coin = i % 3 !== 0;
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: coin ? 7 + Math.random() * 7 : 14 + Math.random() * 14,
        spin: Math.random() * 6.28, vs: .1 + Math.random() * .25, life: 1, coin: coin, s: SYM[i % SYM.length],
        col: ['#ffe27a', '#5fffb0', '#ff9ec4', '#9fd2ff'][i % 4] });
    }
    for (var j = 0; j < 60; j++) { var b2 = Math.random() * 6.28, w2 = 2 + Math.random() * 16; parts.push({ x: x, y: y, vx: Math.cos(b2) * w2, vy: Math.sin(b2) * w2, r: 2, life: 1, spark: true, spin: 0, vs: 0 }); }
  }
  function frame(now) {
    if (!t0) t0 = now; var t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
    var fade = Math.max(0, 1 - Math.max(0, t - 1.2) / 1.4);
    if (fade > 0) stars.forEach(function (s) { ctx.globalAlpha = fade * (.45 + .55 * Math.sin(s.p + t * 3)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x * innerWidth, s.y * innerHeight, s.r, 0, 6.28); ctx.fill(); });
    if (!burst && t > 1.25) { burst = true; var hd = el.querySelector('.lx-head'), rc = hd && hd.getBoundingClientRect(); boom(rc ? rc.left + rc.width / 2 : innerWidth * .9, rc ? rc.top + rc.height / 2 : innerHeight * .3); }
    parts.forEach(function (q) {
      q.x += q.vx; q.y += q.vy; q.vy += q.spark ? .12 : .22; q.vx *= .99; q.spin += q.vs; q.life -= q.spark ? .022 : .0075;
      if (q.life <= 0) return; ctx.globalAlpha = Math.min(1, q.life * 1.4);
      if (q.spark) { ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * q.life + .5, 0, 6.28); ctx.fill(); return; }
      ctx.save(); ctx.translate(q.x, q.y);
      if (q.coin) {
        var sx = Math.abs(Math.cos(q.spin)) * .9 + .1; ctx.scale(sx, 1);
        var gr = ctx.createRadialGradient(-q.r * .3, -q.r * .3, 1, 0, 0, q.r); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(.6, '#f2c14e'); gr.addColorStop(1, '#a8741a');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, q.r, 0, 6.28); ctx.fill();
        ctx.strokeStyle = 'rgba(120,80,10,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 0, q.r * .72, 0, 6.28); ctx.stroke();
      } else {
        ctx.rotate(Math.sin(q.spin) * .5); ctx.fillStyle = q.col; ctx.shadowColor = q.col; ctx.shadowBlur = 14;
        ctx.font = '700 ' + q.r + 'px "Bodoni Moda", Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(q.s, 0, 0);
      }
      ctx.restore();
    });
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }

  var done = false, timers = [];
  function finish(fast) {
    if (done) return; done = true; timers.forEach(clearTimeout);
    el.classList.add(fast ? 'lx-quit' : 'lx-out');
    setTimeout(function () { cancelAnimationFrame(raf); window.removeEventListener('resize', size); if (el.parentNode) el.parentNode.removeChild(el); html.classList.remove('lx-intro-on'); }, fast ? 420 : 1000);
    document.removeEventListener('keydown', onKey, true);
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(true); } }
  el.addEventListener('click', function () { finish(true); });
  document.addEventListener('keydown', onKey, true);
  function mount() {
    if (!document.body) return setTimeout(mount, 10);
    html.classList.add('lx-intro-on');
    document.body.appendChild(el);
    /* the camera flies into the lit window of the tallest tower */
    var svg = el.querySelector('.lx-city');
    try {
      var m = svg.getScreenCTM(), pt = svg.createSVGPoint(); pt.x = fx; pt.y = fy; var sp = pt.matrixTransform(m);
      el.style.setProperty('--fx', sp.x + 'px'); el.style.setProperty('--fy', sp.y + 'px');
    } catch (e) { }
    cv = el.querySelector('.lx-fx'); try { ctx = cv.getContext('2d'); } catch (e) { ctx = null; }
    if (ctx) { size(); makeStars(); window.addEventListener('resize', size); raf = requestAnimationFrame(frame); }
    timers.push(setTimeout(function () { el.classList.add('lx-shake'); }, 1250));
    timers.push(setTimeout(function () { finish(false); }, 4300));
  }
  mount();
})();
