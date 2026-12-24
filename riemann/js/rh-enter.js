// The entrance film, about four and a half seconds, as Chemistry's: it plays when the page opens (the first visit of a
// browser session, or #enter). The primes below 10,000 appear as a spiral of points (n at radius √n, angle 2π√n); they
// let go and fall onto the critical line, where the first zeros light up; the line winds itself into the path of
// ζ(½ + it), which passes through 0 at every zero, and comes to rest exactly where the hero picture keeps it.
// Skipping asks twice (the film waits meanwhile), then a note says it can be watched again from the top of the page
// ("Watch the opening", which calls RHEnter.play). It does not play by itself for people who ask for reduced motion.
(function () {
  'use strict';
  const root = document.documentElement;
  let el = document.getElementById('rh-enter'), cv, g, cap, ask, ended = true, asking = false;
  if (!window.RH) { if (el) el.remove(); root.classList.remove('intro'); return; }
  function build() {
    if (!el) {
      el = document.createElement('div'); el.id = 'rh-enter';
      el.innerHTML = '<canvas></canvas><p class="cap"><b></b><span></span></p><button type="button" class="skip-in">Skip</button>';
      document.body.prepend(el);
    }
    el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Opening film'); el.removeAttribute('aria-hidden');
    el.style.opacity = ''; el.style.pointerEvents = ''; el.style.transition = '';
    cv = el.querySelector('canvas'); cv.setAttribute('aria-hidden', 'true'); g = cv.getContext('2d'); cap = el.querySelector('.cap');
    if (!el.querySelector('.ask')) {
      ask = document.createElement('div'); ask.className = 'ask'; ask.hidden = true;
      ask.setAttribute('role', 'alertdialog'); ask.setAttribute('aria-modal', 'true'); ask.setAttribute('aria-labelledby', 'rh-ask-h');
      ask.innerHTML = '<h2 id="rh-ask-h"></h2><p></p><div><button type="button" data-stay>Keep watching</button><button type="button" data-go></button></div>';
      el.appendChild(ask);
      ask.querySelector('[data-stay]').addEventListener('click', (e) => { e.stopPropagation(); resume(); });
      ask.querySelector('[data-go]').addEventListener('click', (e) => { e.stopPropagation(); if (asking === 1) step(2); else { asking = false; ask.hidden = true; finish(true); note(); } });
      ask.addEventListener('pointerdown', (e) => e.stopPropagation());
      el.querySelector('.skip-in').addEventListener('click', (e) => { e.stopPropagation(); askSkip(); });
      el.addEventListener('pointerdown', (e) => { if (e.target === cv || e.target === el) askSkip(); });
    } else ask = el.querySelector('.ask');
  }
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = 'opacity ' + (fast ? 0.2 : 0.5) + 's ease'; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    const gone = el;
    setTimeout(() => { root.classList.remove('intro'); gone.remove(); if (el === gone) el = null; }, fast ? 220 : 520);
  }
  // ---------- skipping: asked twice, while the film waits ----------
  const STEPS = {
    1: ['Skip the opening?', 'It only takes about five seconds.', 'Skip'],
    2: ['Are you sure?', 'It shows the primes turning into the zeros: the idea this whole page is about.', 'Yes, skip it']
  };
  function step(k) {
    asking = k; ask.hidden = false;
    ask.querySelector('h2').textContent = STEPS[k][0]; ask.querySelector('p').textContent = STEPS[k][1];
    ask.querySelector('[data-go]').textContent = STEPS[k][2];
    ask.querySelector('[data-stay]').focus();
  }
  function askSkip() { if (ended || asking) return; step(1); }
  function resume() { asking = false; ask.hidden = true; }
  // the note afterwards: it can always be watched again
  function note() {
    let n = document.querySelector('.rh-note');
    if (n) n.remove();
    n = document.createElement('div'); n.className = 'rh-note'; n.setAttribute('role', 'status');
    n.innerHTML = '<p>No problem. You can always watch the opening again: press <b>Watch the opening</b> at the top of this page.</p><button type="button" data-again>Watch it now</button><button type="button" class="x" aria-label="Close">×</button>';
    document.body.appendChild(n);
    const close = () => { n.classList.remove('on'); setTimeout(() => n.remove(), 300); };
    n.querySelector('[data-again]').addEventListener('click', () => { close(); play(); });
    n.querySelector('.x').addEventListener('click', close);
    requestAnimationFrame(() => n.classList.add('on'));
    setTimeout(close, 10000);
  }

  // ---------- the numbers ----------
  const R = window.RH, primes = R.sieve(10000), N = primes.length, TMAX = 42;
  let zeros = null, curve = null;
  function numbers() {
    if (curve) return;
    zeros = R.zeros(42); curve = [];
    for (let i = 0; i < N; i++) { const t = i / (N - 1) * TMAX; curve.push(R.zeta(0.5, t)); }
  }

  // ---------- timing (seconds) ----------
  const A0 = 0.25, A1 = 1.35, B0 = 1.45, B1 = 2.45, C0 = 2.75, C1 = 3.85, END = 4.6;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const sm = (x) => x * x * (3 - 2 * x), eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eo = (x) => 1 - Math.pow(1 - x, 3);
  const lerp = (a, b, f) => a + (b - a) * f;

  let W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    if (cv) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  }
  window.addEventListener('resize', () => { if (!ended) size(); });
  // where the curve ends: on the hero picture (600 × 600, origin at (210, 300), 112 px a unit), if it is on screen
  function heroBox() {
    const h = document.querySelector('.hero-art'), r = h && h.getBoundingClientRect();
    if (r && r.width > 40 && r.top < H * 0.8 && r.bottom > 60) return { x: r.left, y: r.top, s: r.width };
    const s = Math.min(W, H) * 0.7; return { x: (W - s) / 2, y: (H - s) / 2, s };
  }
  const caps = [['primes', 'the first 1,229, each placed at radius √n'], ['zeros', 'on the line Re(s) = ½, where ζ(s) = 0'], ['ζ(½ + it)', 'its path passes through 0 at every zero']];
  let capOn = -1;
  function caption(k) {
    if (k === capOn) return; capOn = k;
    cap.classList.remove('on');
    setTimeout(() => { if (k < 0) return; cap.firstChild.textContent = caps[k][0]; cap.lastChild.textContent = caps[k][1]; cap.classList.add('on'); }, 90);
  }

  function frame(t) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#07130f'; g.fillRect(0, 0, W, H);
    const m = Math.min(W, H * 0.82), cx = W / 2, cy = H * 0.42;
    // the spiral
    const sr = m * 0.4 / Math.sqrt(10000), rot = t * 0.12;
    // the line: t = 0 at the bottom, 42 at the top
    const lx = cx, ly0 = cy + m * 0.38, ly1 = cy - m * 0.38;
    // the curve, first large in the middle, then moving onto the hero picture
    const big = { x: cx - m * 0.38 * (210 / 300), y: cy - m * 0.38, s: m * 0.76 };
    const hb = heroBox(), mv = eio(seg(t, C0 + 0.35, END - 0.2));
    const box = { x: lerp(big.x, hb.x, mv), y: lerp(big.y, hb.y, mv), s: lerp(big.s, hb.s, mv) };
    const kx = (v) => box.x + (210 + v * 112) / 600 * box.s, ky = (v) => box.y + (300 - v * 112) / 600 * box.s;

    const pa = seg(t, A0, A1), pb = seg(t, B0, B1), pc = seg(t, C0, C1);
    // the critical strip, faintly, while the line is there
    const la = sm(seg(t, B0, B0 + 0.4)) * (1 - sm(seg(t, C0, C0 + 0.6)));
    if (la > 0) {
      g.globalAlpha = la * 0.06; g.fillStyle = '#dcef9f'; g.fillRect(lx - m * 0.12, ly1 - 20, m * 0.24, ly0 - ly1 + 40);
      g.globalAlpha = la * 0.7; g.strokeStyle = '#dcef9f'; g.lineWidth = 1; g.beginPath(); g.moveTo(lx, ly0 + 10); g.lineTo(lx, ly1 - 10); g.stroke();
      g.globalAlpha = 1;
    }
    // the points
    g.fillStyle = '#f3c77a';
    for (let i = 0; i < N; i++) {
      const p = primes[i], r = Math.sqrt(p), a = 2 * Math.PI * r + rot;
      let x = cx + sr * r * Math.cos(a), y = cy + sr * r * Math.sin(a);
      const appear = clamp((pa * 1.25 - i / N) * 6, 0, 1);
      if (appear <= 0) continue;
      // each point leaves in turn and falls onto the line
      const fb = eio(clamp(pb * 1.4 - (i / N) * 0.4, 0, 1));
      const tl = i / (N - 1) * TMAX, yl = lerp(ly0, ly1, tl / TMAX);
      x = lerp(x, lx, fb); y = lerp(y, yl, fb);
      // then the line winds into the curve
      const fc = eio(clamp(pc * 1.3 - (1 - i / N) * 0.3, 0, 1));
      if (fc > 0) { const z = curve[i]; x = lerp(x, kx(z[0]), fc); y = lerp(y, ky(z[1]), fc); }
      const sz = 1.6 + 0.6 * (1 - fc);
      g.globalAlpha = appear * (1 - 0.7 * sm(seg(t, C1 - 0.1, END - 0.3)));
      if (fc > 0.02) g.fillStyle = i / N < 0.5 ? '#7fe0c0' : '#dcef9f'; else g.fillStyle = '#f3c77a';
      g.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    }
    g.globalAlpha = 1;
    // the zeros light up on the line
    const za = sm(seg(t, B1 - 0.3, B1 + 0.1)) * (1 - sm(seg(t, C0, C0 + 0.5)));
    if (za > 0) for (const z of zeros) {
      const y = lerp(ly0, ly1, z / TMAX);
      g.globalAlpha = za; g.strokeStyle = '#f3c77a'; g.lineWidth = 1.4; g.beginPath(); g.arc(lx, y, 7, 0, 7); g.stroke();
      g.font = '500 12px Jost, system-ui, sans-serif'; g.fillStyle = '#b9cbc1'; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText('½ + ' + z.toFixed(2) + 'i', lx + 14, y);
    }
    g.globalAlpha = 1;
    // the curve itself, drawn as the hero draws it, taking over from the points
    const ca = sm(seg(t, C1 - 0.4, C1 + 0.4));
    if (ca > 0) {
      const n = curve.length, w = box.s / 600;
      for (let i = 1; i < n; i++) {
        g.strokeStyle = i / n < 0.5 ? '#7fe0c0' : '#dcef9f'; g.globalAlpha = ca * (0.25 + 0.75 * i / n); g.lineWidth = (1.2 + 1.4 * i / n) * w;
        g.beginPath(); g.moveTo(kx(curve[i - 1][0]), ky(curve[i - 1][1])); g.lineTo(kx(curve[i][0]), ky(curve[i][1])); g.stroke();
      }
      g.globalAlpha = ca; g.strokeStyle = '#f3c77a'; g.lineWidth = 2 * w; g.beginPath(); g.arc(kx(0), ky(0), 9 * w, 0, 7); g.stroke();
      g.globalAlpha = 1;
    }
    caption(t < A0 + 0.2 ? -1 : t < B0 + 0.3 ? 0 : t < C0 + 0.2 ? 1 : t < C1 + 0.1 ? 2 : -1);
  }

  // ---------- playing ----------
  const FREEZE = /[?&]enterT=([\d.]+)/.exec(location.search);   // for checking a single frame: ?enterT=2.2
  let t = 0, last = 0;
  function loop(now) {
    if (ended) return;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
    if (!asking) t += dt;
    const tt = FREEZE ? +FREEZE[1] : t;
    if (tt >= END) { frame(END); finish(false); return; }
    frame(tt);
    requestAnimationFrame(loop);
  }
  function play() {
    if (!ended) return;
    numbers(); build(); ended = false; asking = false; ask.hidden = true; t = 0; last = 0; capOn = -1;
    root.classList.add('intro'); size();
    try { sessionStorage.setItem('rh.intro', '1'); } catch (e) { /* private mode */ }
    frame(0); requestAnimationFrame(loop);
  }
  // keys: Escape asks to skip (Escape again while asking keeps watching)
  window.addEventListener('keydown', (e) => {
    if (ended) return;
    if (e.key === 'Escape') { e.preventDefault(); if (asking) resume(); else askSkip(); }
  });
  // a tab left in the background: don't leave the film in the way when the student comes back
  document.addEventListener('visibilitychange', () => { if (document.hidden && !ended && !asking) finish(true); });
  // the button at the top of the page
  document.querySelectorAll('[data-enter-again]').forEach((b) => b.addEventListener('click', play));
  window.RHEnter = { play };
  if (root.classList.contains('intro')) play(); else if (el) { el.remove(); el = null; }
})();
