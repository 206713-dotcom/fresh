/* EcBiz Business: "Banknote & Ledger" look.
   1. Turns the look on (html.lx-on) only while the default theme (daylight) is used: a theme from the
      Theme shop or dark mode keeps its own colours.
   2. Draws the guilloché patterns (the fine engraved lines on banknotes) once, as CSS images.
   3. Plays the entrance once per visit: six bars, one per section, grow like a chart and light up into
      a city skyline. It runs while the site loads, can be skipped, and is not shown with reduced motion.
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

  /* ---------- 3. the entrance ---------- */
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
  var seen = false;
  try { seen = sessionStorage.getItem('lx-intro') === '1'; } catch (e) { }
  var h = (location.hash || '').replace('#', '');
  if (reduce || seen || (h && h !== 'start')) return;
  try { sessionStorage.setItem('lx-intro', '1'); } catch (e) { }

  var HUES = ['#3f8f5f', '#c8742f', '#b3546a', '#4f86c6', '#b08a1e', '#2b8a7a'];
  var HEIGHTS = [170, 235, 205, 290, 260, 345], W = 1200, H = 540, BW = 112, GAP = 30;
  var x0 = (W - (6 * BW + 5 * GAP)) / 2, base = 470, bars = '', wins = '', pts = [];
  HEIGHTS.forEach(function (bh, k) {
    var x = x0 + k * (BW + GAP), y = base - bh;
    /* one building per section: a front face, a shaded side, a lit roof ledge and its section number */
    bars += '<g class="lx-bar" style="--d:' + (0.15 + k * 0.09).toFixed(2) + 's"><rect x="' + x + '" y="' + y + '" width="' + BW + '" height="' + bh + '" fill="' + HUES[k] + '"/>' +
      '<rect x="' + (x + BW * 0.72) + '" y="' + y + '" width="' + (BW * 0.28) + '" height="' + bh + '" fill="#000" fill-opacity=".18"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - 5) + '" width="' + (BW + 6) + '" height="6" fill="#f4f1e2" fill-opacity=".85"/></g>' +
      '<text class="lx-num" style="--d:' + (0.5 + k * 0.09).toFixed(2) + 's" x="' + (x + BW / 2) + '" y="' + (base + 36) + '">' + (k + 1) + '</text>';
    for (var r = 0, wy = y + 16; wy + 14 < base - 8; r++, wy += 26) {
      for (var c = 0; c < 4; c++) {
        if ((r * 7 + c * 3 + k) % 5 === 0) continue;   // a few dark windows, like a real building at dusk
        var d = (1.0 + ((r * 13 + c * 7 + k * 5) % 17) / 22).toFixed(2);
        wins += '<rect class="lx-win" style="--d:' + d + 's" x="' + (x + 12 + c * 25) + '" y="' + wy + '" width="14" height="12" rx="1.5"/>';
      }
    }
    pts.push((x + BW / 2) + ',' + (y - 26));
  });
  var TERMS = ['Added value', 'Break-even', 'Cash flow', 'Economies of scale', 'Market segmentation', 'Stakeholders', 'Motivation', 'Market share', 'Exchange rates', 'Product life cycle', 'Gross profit', 'Lean production', 'Interest rates', 'Sole trader'];
  var tape = TERMS.map(function (t, i) { return '<span><i class="' + (i % 3 === 1 ? 'dn' : 'up') + '"></i>' + t + '</span>'; }).join('');

  /* on a narrow screen, frame just the buildings so they fill the width */
  var narrow = (window.innerWidth || 1200) < 700,
    view = narrow ? (x0 - 30) + ' 0 ' + (W - 2 * x0 + 60) + ' ' + H : '0 0 ' + W + ' ' + H;
  var el = document.createElement('div');
  el.id = 'lx-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="lx-grid"></div><div class="lx-ros"></div>' +
    '<div class="lx-mark"><b class="lx-word"><span>Ec</span><span>Biz</span></b><span class="lx-rule"></span><span class="lx-sub">Business Studies</span></div>' +
    '<svg class="lx-city" viewBox="' + view + '" preserveAspectRatio="xMidYMax meet">' +
      '<line class="lx-axis" x1="' + (x0 - 40) + '" y1="' + base + '" x2="' + (W - x0 + 40) + '" y2="' + base + '"/>' +
      '<g>' + bars + '</g><g class="lx-wins">' + wins + '</g>' +
      '<polyline class="lx-trend" points="' + pts.join(' ') + '"/>' +
      pts.map(function (p, i) { var q = p.split(','); return '<circle class="lx-dot" style="--d:' + (0.95 + i * 0.1).toFixed(2) + 's" cx="' + q[0] + '" cy="' + q[1] + '" r="5"/>'; }).join('') +
    '</svg>' +
    '<div class="lx-tape"><div class="lx-tape-in">' + tape + tape + '</div></div>' +
    '<button type="button" class="lx-skip" tabindex="0">Skip intro</button>';

  var done = false, timer;
  function finish() {
    if (done) return; done = true; clearTimeout(timer);
    el.classList.add('lx-out');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); html.classList.remove('lx-intro-on'); }, 760);
    document.removeEventListener('keydown', onKey, true);
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); } }
  el.addEventListener('click', finish);
  document.addEventListener('keydown', onKey, true);
  function mount() {
    if (!document.body) return setTimeout(mount, 10);
    html.classList.add('lx-intro-on');
    document.body.appendChild(el);
    timer = setTimeout(finish, 3300);
  }
  mount();
})();
