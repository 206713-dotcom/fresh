/* Twistor — "Your universe": the home picture is the reader's own galaxy.
   Every physics topic is a star on one of six spiral arms, one arm per strand (mechanics, waves, electromagnetism,
   matter, quantum, space), running outward from Key Stage 3 near the core to A-Level at the rim. A star is a faint
   speck until its topic is opened, lights in its strand's colour once the topic is marked understood, gains an orbit
   once most of its problems have been answered right, and dims, breathing, when its spaced review is due: reviewing
   relights it. A line joins a topic to the one it builds on, and glows once both are understood; a finished arm gets
   its own nebula; the core brightens with everything learned. Nothing is given for free: a new visitor sees a dark
   galaxy, and the picture only grows as real progress does (the goal-gradient and need-for-accommodation ideas, not
   decoration). Each time home is opened, the stars light again in the order they were learned, and the ones learned
   since the last visit flare.
   Drawn with Canvas 2D: a pre-drawn dust layer turned as one image, and about a hundred stars and lines on top, at most
   30 frames a second, paused when out of sight or behind the start screen, and still for reduced motion.
   Hover or tap a star for its name; click it to open the topic. Also sets --strand on topic pages (the reading and
   practice surfaces use it for their signals). Loaded before app.js; it replaces WL.heroGalaxy (js/twistor.js). */
(function () {
  'use strict';
  const WL = (window.WL = window.WL || {});
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const SEEN = 'tw-sky-seen';
  const TAU = Math.PI * 2, clamp = (x, a, b) => (x < a ? a : x > b ? b : x), sm = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const hexRGB = (h) => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- the model: where each star sits and what state it is in ---------- */
  function model() {
    const A = WL.app; if (!A || !A.TR) return null;
    const tr = A.TR.physics, nodes = A.nodes, h = A.h, LS = h.LS() || {}, U = LS.u || {}, P = LS.p || {}, ANS = LS.a || {};
    const due = new Set(h.dueList ? h.dueList() : []);
    const stageIx = {}; (tr.stages || []).forEach((s, i) => (stageIx[s.id] = i));
    const orderIx = {}; tr.order.forEach((id, i) => (orderIx[id] = i));
    const R = rng(1915), stars = [], byId = {};
    tr.strands.forEach((st, si) => {
      const ids = tr.order.filter((id) => nodes[id] && nodes[id].strand === st.id).sort((a, b) => (stageIx[nodes[a].stage] - stageIx[nodes[b].stage]) || (orderIx[a] - orderIx[b]));
      const col = hexRGB(st.colour);
      ids.forEach((id, k) => {
        const t = (k + 0.6) / (ids.length + 0.4), ang = (si / tr.strands.length) * TAU + 2.35 * t + (R() - 0.5) * 0.09, rad = 0.17 + 0.8 * t + (R() - 0.5) * 0.035;
        const marks = P[id] || {}, tried = Object.keys(marks).length, ok = Object.keys(marks).filter((x) => marks[x] === 1).length;
        const u = U[id] || 0, opened = u || tried || (ANS[id] && Object.keys(ANS[id]).length) || LS.last === id;
        const s = { id, title: nodes[id].title, stage: nodes[id].stage, strand: si, col, x: Math.cos(ang) * rad, y: Math.sin(ang) * rad, r: rad,
          lit: !!u, at: u, open: !!opened, orbit: !!u && tried >= 3 && ok >= Math.max(3, Math.ceil(tried * 0.6)), due: !!u && due.has(id), ph: R() * TAU };
        stars.push(s); byId[id] = s;
      });
    });
    const links = [];
    stars.forEach((s) => ((A.prereq || {})[s.id] || []).forEach((p) => { if (byId[p]) links.push([byId[p], s]); }));
    const arms = tr.strands.map((st, si) => { const mine = stars.filter((s) => s.strand === si); return { name: st.name, n: mine.length, lit: mine.filter((s) => s.lit).length, col: hexRGB(st.colour) }; });
    const lit = stars.filter((s) => s.lit);
    /* the order the stars light when home opens: the order they were learned */
    lit.slice().sort((a, b) => a.at - b.at).forEach((s, i) => (s.rank = i));
    const before = new Set(store.get(SEEN) || []);
    const fresh = lit.filter((s) => !before.has(s.id));
    store.set(SEEN, lit.map((s) => s.id));
    const next = h.nextUp ? byId[h.nextUp('physics')] : null;
    /* the nearest goal: the arm closest to complete that still has stars to light */
    const goal = arms.map((a, i) => ({ a, i, left: a.n - a.lit })).filter((g) => g.left > 0 && g.a.lit > 0).sort((x, y) => x.left - y.left)[0] || null;
    return { stars, links, arms, lit: lit.length, total: stars.length, due: stars.filter((s) => s.due).length, fresh, next, goal, firstVisit: !before.size && !lit.length };
  }

  /* ---------- the home hero ---------- */
  function universe(cv) {
    if (!cv) return { destroy() {} };
    const hh = cv.closest('.hh'), ctx = cv.getContext('2d');
    if (!ctx) return { destroy() {} };
    if (hh) hh.classList.add('tw-sky');
    cv.setAttribute('aria-label', 'Your universe: each physics topic is a star that lights when you understand it');
    let W = 0, H = 0, dpr = 1, raf = 0, alive = true, M = null, dust = null, dustR = 0, hover = null, lastDraw = 0, born = 0, seen = true, light = false, tip = null, geo = null;
    const covered = () => { const g = document.getElementById('gate'); return !!(g && !g.hidden && !g.classList.contains('gone')); };
    const io = window.IntersectionObserver ? new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen) loop(); }) : null;
    if (io) io.observe(cv);

    function place() {
      if (W > 1060) return { cx: W < 1300 ? 0.735 : 0.7, cy: 0.52, R: Math.min(W * 0.3, H * 0.74) };
      const inn = hh && hh.querySelector('.hh-in'), pad = (inn && parseFloat(getComputedStyle(inn).paddingBottom)) || 260;
      const R = Math.max(110, Math.min(W * 0.46, pad * 0.9, H * 0.5));
      return { cx: 0.5, cy: Math.min(0.9, 1 - (R * 0.55 + 16) / H), R };
    }
    function resize() {
      const w = cv.clientWidth || innerWidth, h = cv.clientHeight || 600;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (w === W && h === H && dust) return;
      W = w; H = h; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      geo = place(); dust = null;
    }
    /* the dust and arm haze, drawn once at the galaxy's scale and turned as a single image */
    function drawDust() {
      const R = geo.R, S = Math.ceil(R * 2.3 * dpr), off = document.createElement('canvas'); off.width = off.height = S;
      const g = off.getContext('2d'), c = S / 2, k = S / 2.3, rr = rng(42), arms = M ? M.arms : [];
      g.globalCompositeOperation = light ? 'source-over' : 'lighter';
      const haze = g.createRadialGradient(c, c, 0, c, c, k * 1.05);
      haze.addColorStop(0, light ? 'rgba(60,64,140,0.10)' : 'rgba(150,140,255,0.10)'); haze.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = haze; g.fillRect(0, 0, S, S);
      const N = W < 700 ? 1400 : 2800;
      for (let i = 0; i < N; i++) {
        const arm = i % 6, t = Math.pow(rr(), 0.8), ang = (arm / 6) * TAU + 2.35 * t + (rr() - 0.5) * (0.5 - 0.25 * t), rad = 0.1 + 0.95 * t + (rr() - 0.5) * 0.08;
        const x = c + Math.cos(ang) * rad * k, y = c + Math.sin(ang) * rad * k, a = (0.05 + 0.22 * rr()) * (1 - 0.5 * t);
        const col = arms[arm] && arms[arm].lit ? arms[arm].col : [170, 170, 255];
        g.fillStyle = light ? `rgba(40,44,110,${a * 0.9})` : rgba(col, a);
        const sz = (rr() < 0.92 ? 1 : 2) * dpr; g.fillRect(x, y, sz, sz);
      }
      /* each finished arm, and each arm in progress, gets a nebula in proportion to how much of it is lit */
      arms.forEach((a, ai) => {
        const f = a.n ? a.lit / a.n : 0; if (f <= 0) return;
        for (let j = 0; j < 9; j++) {
          const t = (j + 0.5) / 9; if (t > f + 0.06) break;
          const ang = (ai / 6) * TAU + 2.35 * t, rad = 0.17 + 0.8 * t, x = c + Math.cos(ang) * rad * k, y = c + Math.sin(ang) * rad * k;
          const neb = g.createRadialGradient(x, y, 0, x, y, k * (0.12 + 0.1 * (f >= 1 ? 1 : 0)));
          neb.addColorStop(0, rgba(a.col, (light ? 0.08 : 0.1) * (f >= 1 ? 1.6 : 1))); neb.addColorStop(1, rgba(a.col, 0));
          g.fillStyle = neb; g.fillRect(0, 0, S, S);
        }
      });
      dust = off; dustR = S;
    }
    /* from the disc to the screen: turn, then tilt the disc away from us */
    const TILT = 0.56;
    function proj(s, th) {
      const c = Math.cos(th), sn = Math.sin(th), x = s.x * c - s.y * sn, y = s.x * sn + s.y * c;
      return [geo.cx * W + x * geo.R, geo.cy * H + y * geo.R * TILT];
    }
    function draw(now) {
      const T = (now - born) / 1000, th = REDUCED ? 0.3 : 0.3 + T * 0.012;
      if (!dust) drawDust();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const cx = geo.cx * W, cy = geo.cy * H, R = geo.R, f = M.total ? M.lit / M.total : 0;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, TILT); ctx.rotate(th); ctx.drawImage(dust, -dustR / dpr / 2, -dustR / dpr / 2, dustR / dpr, dustR / dpr); ctx.restore();
      /* the core: brighter with everything learned */
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.22 + 0.16 * f));
      core.addColorStop(0, light ? `rgba(70,60,160,${0.1 + 0.25 * f})` : `rgba(255,236,210,${0.16 + 0.6 * f})`); core.addColorStop(0.35, light ? `rgba(70,60,160,${0.05 + 0.1 * f})` : `rgba(190,170,255,${0.08 + 0.22 * f})`); core.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, TILT); ctx.translate(-cx, -cy); ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, R * (0.22 + 0.16 * f), 0, TAU); ctx.fill(); ctx.restore();
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
      /* stars light in the order they were learned; the ones learned since the last visit flare */
      const ign = (s) => (REDUCED || !s.lit ? 1 : sm(0, 0.35, T - 0.25 - s.rank * Math.min(0.09, 1.6 / Math.max(1, M.lit))));
      const P = new Map(); M.stars.forEach((s) => P.set(s, proj(s, th)));
      ctx.lineCap = 'round';
      M.links.forEach(([a, b]) => {
        const both = a.lit && b.lit, one = a.lit || b.lit, k = both ? Math.min(ign(a), ign(b)) : 0;
        const al = both ? (light ? 0.5 : 0.55) * k : one ? (light ? 0.16 : 0.12) : (light ? 0.08 : 0.05);
        if (al < 0.01) return;
        const [x1, y1] = P.get(a), [x2, y2] = P.get(b);
        ctx.strokeStyle = both ? rgba(b.col, al) : light ? `rgba(40,44,110,${al})` : `rgba(180,180,255,${al})`; ctx.lineWidth = both ? 1.2 : 0.8;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });
      M.stars.forEach((s) => {
        const [x, y] = P.get(s), hv = hover === s;
        if (!s.lit) {
          const a = (s.open ? 0.55 : 0.28) + (hv ? 0.4 : 0), r = (s.open ? 1.7 : 1.15) + (hv ? 1 : 0);
          ctx.fillStyle = s.open ? rgba(s.col, a) : light ? `rgba(40,44,110,${a})` : `rgba(200,200,255,${a})`;
          ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
          if (s === M.next) { const p = REDUCED ? 0.6 : 0.5 + 0.5 * Math.sin(T * 2.2); ctx.strokeStyle = light ? `rgba(40,44,110,${0.25 + 0.35 * p})` : `rgba(255,214,150,${0.25 + 0.45 * p})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, 6 + 2 * p, 0, TAU); ctx.stroke(); }
          return;
        }
        const k = ign(s), tw = REDUCED ? 1 : 0.86 + 0.14 * Math.sin(T * 1.6 + s.ph), dim = s.due ? 0.5 + (REDUCED ? 0 : 0.12 * Math.sin(T * 1.3 + s.ph)) : 1;
        const flare = M.fresh.includes(s) && !REDUCED ? Math.exp(-Math.pow((T - 0.6 - s.rank * 0.02) / 0.35, 2)) : 0;
        const halo = (11 + 21 * flare + (s.orbit ? 3 : 0) + (hv ? 5 : 0)) * k;
        const g = ctx.createRadialGradient(x, y, 0, x, y, halo);
        g.addColorStop(0, rgba(s.col, (light ? 0.5 : 0.75) * tw * dim * k)); g.addColorStop(1, rgba(s.col, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, halo, 0, TAU); ctx.fill();
        ctx.fillStyle = light ? rgba(s.col.map((v) => Math.round(v * 0.6)), k) : `rgba(255,255,255,${0.95 * dim * k})`;
        ctx.beginPath(); ctx.arc(x, y, (2 + 1.5 * flare + (hv ? 0.8 : 0)) * Math.max(k, 0.01), 0, TAU); ctx.fill();
        if (s.orbit && k > 0.5 && !light) { const L = 9 * k * dim; ctx.strokeStyle = `rgba(255,255,255,${0.35 * dim * k})`; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y); ctx.moveTo(x, y - L); ctx.lineTo(x, y + L); ctx.stroke(); }
        if (s.orbit && k > 0.5) { ctx.strokeStyle = rgba(s.col, (light ? 0.55 : 0.6) * dim); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.ellipse(x, y, 6.5, 6.5 * 0.55, -0.35, 0, TAU); ctx.stroke(); }
        if (s.due) { const p = REDUCED ? 0.5 : 0.5 + 0.5 * Math.sin(T * 1.3 + s.ph); ctx.strokeStyle = rgba(s.col, 0.12 + 0.18 * p); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, 9 + 3 * p, 0, TAU); ctx.stroke(); }
      });
      ctx.globalCompositeOperation = 'source-over';
      if (hover && tip) { const [x, y] = P.get(hover); tip.style.left = x + 'px'; tip.style.top = y + 'px'; }
      return P;
    }
    let lastP = null;
    function loop() {
      cancelAnimationFrame(raf);
      if (!alive) return;
      raf = requestAnimationFrame((now) => {
        if (!alive) return;
        if (!M) { M = model(); if (!M) { loop(); return; } born = now; light = false; /* the hero keeps its night sky in both themes */ words(); }
        if (covered()) { born = now; loop(); return; }   // wait behind the start screen, then light up when it lifts
        resize();
        if (now - lastDraw >= 33 || !lastP) { lastP = draw(now); lastDraw = now; }
        if (!REDUCED && seen && !document.hidden) loop();
      });
    }
    /* the words beside it: how much is lit, what is fading, and the nearest goal */
    function words() {
      if (!hh) return;
      const copy = hh.querySelector('.hh-copy');
      if (copy && !copy.querySelector('.tw-sky-line')) {
        const p = document.createElement('p'); p.className = 'tw-sky-line';
        const parts = [];
        if (M.lit) parts.push(`<b>${M.lit}</b> of ${M.total} stars lit`); else parts.push(`<b>${M.total}</b> stars, all still dark`);
        if (M.due) parts.push(`<span class="tw-fade">${M.due} fading</span> <a href="#review">review to relight ${M.due === 1 ? 'it' : 'them'}</a>`);
        if (M.goal) parts.push(`${M.goal.left} more ${M.goal.left === 1 ? 'completes' : 'complete'} the ${esc(M.goal.a.name)} arm`);
        else if (M.next) parts.push(`next: <a href="#t-${encodeURIComponent(M.next.id)}">${esc(M.next.title)}</a>`);
        p.innerHTML = parts.join('<i aria-hidden="true"> · </i>');
        const cta = copy.querySelector('.cta'); if (cta) cta.after(p); else copy.append(p);
        if (M.fresh.length && M.lit > M.fresh.length) { const n = document.createElement('p'); n.className = 'tw-sky-new'; n.innerHTML = `New since your last visit: ${M.fresh.slice(0, 3).map((s) => `<a href="#t-${encodeURIComponent(s.id)}">${esc(s.title)}</a>`).join(', ')}${M.fresh.length > 3 ? ` and ${M.fresh.length - 3} more` : ''}.`; p.after(n); }
      }
      const cap = hh.querySelector('.hh-cap');
      if (cap) cap.innerHTML = 'Your universe. Each star is a topic: it lights when you understand it, gains an <b>orbit</b> when you can solve its problems, and <b>fades</b> when its review is due.';
      cv.setAttribute('aria-label', `Your universe: ${M.lit} of ${M.total} topics understood${M.due ? `, ${M.due} due for review` : ''}. Each topic is a star on its strand's spiral arm.`);
      tip = document.createElement('div'); tip.className = 'tw-sky-tip'; tip.hidden = true; hh.append(tip);
    }
    /* hover and tap: the nearest star within reach */
    function pick(e) {
      if (!M || !lastP) return null;
      const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      let best = null, bd = (e.pointerType === 'touch' ? 22 : 14) ** 2;
      lastP.forEach(([sx, sy], s) => { const d = (sx - x) ** 2 + (sy - y) ** 2; if (d < bd) { bd = d; best = s; } });
      return best;
    }
    const state = (s) => (s.due ? 'Understood, review due' : s.orbit ? 'Understood and practised' : s.lit ? 'Understood' : s.open ? 'Started' : s === M.next ? 'Next up' : 'Not started');
    const onMove = (e) => {
      const s = pick(e); if (s === hover) return; hover = s; cv.style.cursor = s ? 'pointer' : '';
      if (tip) { tip.hidden = !s; if (s) tip.innerHTML = `<b>${esc(s.title)}</b><small>${esc(M.arms[s.strand].name)} · ${esc(state(s))}</small>`; }
      if (REDUCED || !seen) lastP = draw(performance.now());
    };
    const onLeave = () => { hover = null; cv.style.cursor = ''; if (tip) tip.hidden = true; };
    const onClick = (e) => { const s = pick(e); if (s) location.hash = 't-' + s.id; };
    cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerleave', onLeave); cv.addEventListener('click', onClick);
    const onVis = () => { if (!document.hidden) loop(); };
    document.addEventListener('visibilitychange', onVis);
    const onResize = () => { W = 0; loop(); };
    addEventListener('resize', onResize);
    loop();
    return { destroy() { alive = false; cancelAnimationFrame(raf); if (io) io.disconnect(); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis); if (tip) tip.remove(); } };
  }
  WL.heroGalaxy = universe;

  /* topic pages: the strand's colour, for the signals on the reading and practice surfaces */
  function strandVar() {
    const m = /^#t-(.+)$/.exec(location.hash || ''), A = WL.app, b = document.body;
    if (!b) return;
    if (m && A && A.nodes[decodeURIComponent(m[1])]) b.style.setProperty('--strand', A.h.strandOf(decodeURIComponent(m[1])).colour);
    else b.style.removeProperty('--strand');
  }
  addEventListener('hashchange', () => setTimeout(strandVar, 0));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(strandVar, 0)); else setTimeout(strandVar, 0);
})();
