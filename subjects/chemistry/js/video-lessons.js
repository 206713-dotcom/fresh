/* Quilio: video lessons. One long video (about 30 minutes) for each topic, going from the basics to A* depth.
   Like the short films, every frame is drawn live on a canvas from a script, so a video costs a few kilobytes,
   stays sharp at any size and can be scrubbed. The script is data: each scene is a kind (title, points, definition,
   worked calculation, table, "pause and think", exam tip, a scene borrowed from a short film, or a custom drawing)
   plus the narration. The narration is recorded once (audio/vl/<topic>.mp3, with each scene's length in <topic>.json)
   and the picture follows the recording; without a recording the device's own voice reads it.
   Each topic's script lives in js/vl/<topic hash>.js and is loaded only when it is opened.
   Routes: #videos · #video/<topic hash>                                                       */
(function () {
  'use strict';
  // which topics have a video so far (the hub shows the rest as "in production")
  const READY = ['ks3-t1', 'ks3-t2', 'ks3-t3', 'ks3-t4', 'ks3-t5', 'ks3-t6', 'ks3-t7', 'ks3-t8', 'igcse-t1', 'igcse-t2', 'igcse-t3', 'igcse-t4', 'igcse-t5', 'igcse-t6', 'igcse-t7', 'igcse-t8', 'igcse-t9', 'igcse-t10', 'igcse-t11', 'igcse-t12', 'as-t1', 'as-t2', 'as-t3', 'as-t4', 'as-t5', 'as-t6', 'as-t7', 'as-t8', 'as-t9', 'as-t10', 'as-t11', 'as-t12', 'as-t13', 'as-t14', 'as-t15', 'as-t16', 'as-t17', 'as-t18', 'as-t19', 'as-t20', 'as-t21', 'as-t22', 'a-level-t23', 'a-level-t24', 'a-level-t25', 'a-level-t26', 'a-level-t27', 'a-level-t28', 'a-level-t29', 'a-level-t30', 'a-level-t31', 'a-level-t32', 'a-level-t33', 'a-level-t34', 'a-level-t35', 'a-level-t36', 'a-level-t37'];
  const W = 960, H = 540, TAU = Math.PI * 2;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, sg = (u, a, b) => ez((u - a) / (b - a));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const G = () => window.GC;
  const LIB = {}, waiting = {};
  const COL = { ink: '#eaf2ff', dim: '#9db3d0', gold: '#ffd84a', blue: '#4ea3ff', pink: '#ff7ab6', green: '#4fd08a', red: '#ff7a7a', card: 'rgba(255,255,255,.06)', line: 'rgba(190,215,255,.35)' };

  /* ---------- loading a topic's script ---------- */
  function add(id, v) { LIB[id] = prepare(v); (waiting[id] || []).forEach(f => f(LIB[id])); delete waiting[id]; }
  function load(id) {
    if (LIB[id]) return Promise.resolve(LIB[id]);
    return new Promise((ok, no) => {
      (waiting[id] = waiting[id] || []).push(ok);
      if (document.querySelector(`script[data-vl="${id}"]`)) return;
      const s = document.createElement('script'); s.src = `js/vl/${id}.js?v=${window.VL_V || 32}`; s.dataset.vl = id; s.onerror = () => { s.remove(); no(new Error('missing')); }; document.head.appendChild(s);
    });
  }
  const words = s => String(s).split(/\s+/).filter(Boolean).length;
  // a "pause and think" becomes two scenes: the question (with a countdown), then the answer
  function prepare(v) {
    const scenes = [], chapters = []; let qn = 0, xn = 0;
    v.chapters.forEach((c, ci) => {
      chapters.push({ t: c.t, at: scenes.length });
      scenes.push({ k: 'title', ch: ci, n: c.n || `Chapter ${ci + 1}. ${c.t}.`, t: c.t, sub: c.sub || '' });
      c.s.forEach(x => {
        // "your turn" questions: the question with a countdown, then the answer AND the reasoning behind it (w)
        if (x.k === 'q') {
          qn++; const w = x.w ? [].concat(x.w) : [];
          scenes.push(Object.assign({}, x, { ch: ci, phase: 0, qi: qn, n: x.n || `Question ${qn}. ${x.q} Pause the video and have a go before the answer appears.`, min: 5.7 }));
          scenes.push(Object.assign({}, x, { ch: ci, phase: 1, qi: qn, w, n: x.an || [x.a, w.length ? 'Here is why. ' + w.join(' ') : ''].join(' ') }));
        }
        // worked examples are taught like a lesson: you try first, then we solve it together
        else if (x.k === 'calc' && !x.demo) {
          scenes.push(Object.assign({}, x, { ch: ci, tryit: 1, n: `Example. ${x.q} Try it yourself first: pause the video now, then we will solve it together.`, min: 6.8 }));
          // taught slowly: plan the route, then one line per scene with why it works and where the idea comes from; the quick walkthrough becomes a recap
          const slow = window.VLSteps && window.VL_SLOW !== false ? window.VLSteps.expand(x, ci) : [];
          slow.forEach(z => scenes.push(z));
          scenes.push(Object.assign({ ch: ci, recap: slow.length ? 1 : 0 }, x));
        }
        // extended (exam-style, multi-part) questions: the whole question, a long pause, then a mark scheme with reasons for each part
        else if (x.k === 'xq') {
          xn++; const tot = x.parts.reduce((a, p) => a + (p.m || 1), 0);
          scenes.push(Object.assign({}, x, { ch: ci, phase: 0, xi: xn, tot, n: `Extended question ${xn}, ${tot} marks. ${x.ctx} ${x.parts.map((p, i) => `Part ${'abcdefgh'[i]}: ${p.q}`).join(' ')} Pause the video and write full answers, as you would in the exam.`, min: 9 + tot * 1.2 }));
          x.parts.forEach((p, i) => { const w = p.w ? [].concat(p.w) : [], a = [].concat(p.a); scenes.push(Object.assign({}, x, { ch: ci, phase: 1, xi: xn, tot, pi: i, part: Object.assign({}, p, { a, w }), n: `Part ${'abcdefgh'[i]}, ${p.m || 1} mark${(p.m || 1) > 1 ? 's' : ''}. ${a.join('. ')}. ${w.length ? 'Why: ' + w.join(' ') : ''}` })); });
        }
        else scenes.push(Object.assign({ ch: ci }, x));
      });
    });
    let at = 0;
    scenes.forEach(s => { s.m0 = Math.round((s.min || 4.5) * 0.88 * 100) / 100; s.d = Math.max(s.m0, words(s.n) / 3.05 + 0.8); s.t0 = at; at += s.d; });
    chapters.forEach(c => { c.t0 = scenes[c.at].t0; });
    return Object.assign({}, v, { scenes, chapters, dur: at });
  }

  /* ---------- drawing ---------- */
  function wrap(g, s, maxW) {
    const out = []; String(s).split('\n').forEach(par => { let line = ''; par.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); out.push(line); });
    return out;
  }
  function text(g, s, x, y, o = {}) {
    const px = o.px || 24, a = o.a == null ? 1 : o.a; if (a <= 0.01) return y;
    g.save(); g.globalAlpha = cl(a); g.fillStyle = o.col || COL.ink; g.font = `${o.wt || 400} ${px}px ${o.serif ? 'Georgia, serif' : 'Jost, sans-serif'}`; g.textAlign = o.al || 'left'; g.textBaseline = 'top';
    const L = o.max ? wrap(g, s, o.max) : [String(s)], lh = o.lh || px * 1.32;
    L.forEach((l, i) => g.fillText(l, x, y + i * lh)); g.restore();
    return y + L.length * lh;
  }
  function card(g, x, y, w, h, col, a = 1, fill) { g.save(); g.globalAlpha = cl(a); g.fillStyle = fill || COL.card; g.strokeStyle = col || COL.line; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 16) : g.rect(x, y, w, h); g.fill(); g.stroke(); g.restore(); }
  const head = (g, s, u, col) => { text(g, s, 60, 44, { px: 34, wt: 300, a: sg(u, 0, 0.06), col }); g.save(); g.globalAlpha = sg(u, 0, 0.08); g.fillStyle = col || COL.gold; g.fillRect(60, 92, 70 * sg(u, 0, 0.12), 3); g.restore(); };
  const reveal = (n, u, span = 0.75) => i => sg(u, 0.04 + i * span / Math.max(1, n), 0.04 + i * span / Math.max(1, n) + 0.06);
  const K = () => window.Films && Films.kit;
  // countdown ring for pauses
  function ring(g, u, d, col, x = W / 2, y = 440, r = 34) { const k = 1 - u; g.save(); g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.stroke(); g.restore(); text(g, String(Math.ceil(k * d)), x, y - 16, { px: 26, al: 'center', wt: 500 }); }

  // largest font size ≤ base at which a list of lines fits between y0 and the bottom of the frame
  function fitPx(g, items, base, lhK, gap, y0, maxW) {
    for (let px = base; px > 13; px -= 1) {
      g.save(); g.font = `400 ${px}px Jost, sans-serif`; let h = y0; items.forEach(t => { h += wrap(g, t, maxW).length * px * lhK + gap; }); g.restore();
      if (h <= H - 18) return px;
    }
    return 14;
  }
  const DRAW = {
    title(g, s, u, t, T, v) {
      const k = K(); if (k) for (let i = 0; i < 40; i++) k.atom(g, 80 + ((k.rnd(i) * 900 + T * 12 * (k.rnd(i + 3) - 0.3)) % 900 + 900) % 900, 60 + k.rnd(i + 7) * 420 + Math.sin(T * 0.6 + i) * 8, 3 + k.rnd(i + 2) * 6, i % 3 ? k.C.A : k.C.e, '', 0.25);
      text(g, `Chapter ${s.ch + 1} of ${v.chapters.length}`, W / 2, 168, { px: 18, al: 'center', col: COL.gold, a: sg(u, 0, 0.15), wt: 500 });
      text(g, s.t, W / 2, 208, { px: 50, al: 'center', wt: 300, a: sg(u, 0.05, 0.25), max: 820, lh: 60 });
      if (s.sub) text(g, s.sub, W / 2, 360, { px: 21, al: 'center', col: COL.dim, a: sg(u, 0.15, 0.35), max: 720 });
    },
    pts(g, s, u) {
      head(g, s.h, u); const r = reveal(s.p.length, u); let y = 126; const PX = fitPx(g, s.p, s.px || 25, 1.35, 16, 126, 790);
      s.p.forEach((p, i) => { const a = r(i); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = s.col || COL.blue; g.beginPath(); g.arc(78, y + 15, 6, 0, TAU); g.fill(); g.restore(); y = text(g, p, 100, y + (1 - a) * 8, { px: PX, a, max: 790, lh: PX * 1.35 }) + 16; });
    },
    def(g, s, u) {
      text(g, 'DEFINITION · learn it word for word', 80, 70, { px: 16, wt: 600, col: COL.gold, a: sg(u, 0, 0.08) });
      card(g, 60, 104, 840, 330, COL.gold, sg(u, 0, 0.1), 'rgba(255,216,74,.07)');
      text(g, s.term, 100, 140, { px: 40, wt: 400, a: sg(u, 0.03, 0.15) });
      text(g, s.text, 100, 210, { px: 27, serif: true, a: sg(u, 0.1, 0.25), max: 760, lh: 40 });
    },
    eq(g, s, u) {
      if (s.h) head(g, s.h, u); const r = reveal(s.lines.length, u, 0.7), n = s.lines.length, gap = Math.min(86, 330 / n);
      s.lines.forEach((l, i) => text(g, l, W / 2, 150 + i * gap + (n < 3 ? 50 : 0), { px: s.px || 38, al: 'center', a: r(i), col: i === n - 1 && s.last ? COL.gold : COL.ink, max: 860 }));
      if (s.note) text(g, s.note, W / 2, 452, { px: 19, al: 'center', col: COL.dim, a: sg(u, 0.75, 0.85), max: 820 });
    },
    calc(g, s, u) {
      if (s.tryit) {
        text(g, 'EXAMPLE · TRY IT FIRST', 80, 70, { px: 16, wt: 600, col: COL.blue });
        card(g, 60, 104, 840, 250, COL.blue, 1, 'rgba(78,163,255,.07)'); text(g, s.h || 'Worked example', 90, 124, { px: 18, col: COL.gold, wt: 500 });
        text(g, s.q, 90, 160, { px: 28, max: 780, lh: 38 }); ring(g, u, s.d, COL.blue); return;
      }
      head(g, (s.recap ? 'Recap · ' : '') + (s.h || 'Worked example'), u, COL.green);
      card(g, 60, 112, 840, 74, COL.line, sg(u, 0, 0.1)); text(g, s.q, 84, 124, { px: 20, a: sg(u, 0.02, 0.12), max: 800, lh: 25 });
      const r = reveal(s.steps.length, u, 0.78); let y = 206;
      s.steps.forEach((p, i) => { const last = i === s.steps.length - 1; y = text(g, (last ? '⇒  ' : `${i + 1}.  `) + p, 84, y, { px: s.px || 23, a: r(i), col: last ? COL.gold : COL.ink, max: 800, lh: (s.px || 23) * 1.3, wt: last ? 500 : 400 }) + 9; });
    },
    plan(g, s, u) {
      text(g, 'PLAN THE ROUTE · BEFORE ANY NUMBERS', 80, 62, { px: 16, wt: 600, col: COL.gold, a: sg(u, 0, 0.08) });
      card(g, 60, 92, 840, 92, COL.line, sg(u, 0, 0.1)); text(g, s.q, 84, 106, { px: 19, a: sg(u, 0.02, 0.12), max: 800, lh: 24 });
      const N = s.names.length;
      if (!N) { text(g, `${s.N} steps. What am I given? What am I asked to find?`, W / 2, 300, { px: 30, al: 'center', a: sg(u, 0.15, 0.3), max: 800 }); return; }
      const r = reveal(N, u, 0.7), bw = Math.min(250, 800 / N - 24), gap = (840 - N * bw) / Math.max(1, N - 1), y = 250, h = 130;
      s.names.forEach((nm, i) => { const a = r(i), x = 60 + i * (bw + (N > 1 ? gap : 0)) + (N === 1 ? (840 - bw) / 2 : 0); if (a <= 0) return;
        card(g, x, y + (1 - a) * 12, bw, h, COL.blue, a, 'rgba(78,163,255,.10)');
        text(g, `Idea ${i + 1}`, x + 14, y + 12, { px: 14, wt: 600, col: COL.gold, a });
        text(g, nm, x + 14, y + 36, { px: bw < 180 ? 17 : 20, a, max: bw - 26, lh: bw < 180 ? 21 : 25, wt: 500 });
        if (i < N - 1 && gap > 18) { g.save(); g.globalAlpha = a; g.strokeStyle = COL.gold; g.lineWidth = 3; g.beginPath(); g.moveTo(x + bw + 6, y + h / 2); g.lineTo(x + bw + gap - 8, y + h / 2); g.stroke();
          g.beginPath(); g.moveTo(x + bw + gap - 8, y + h / 2); g.lineTo(x + bw + gap - 18, y + h / 2 - 7); g.lineTo(x + bw + gap - 18, y + h / 2 + 7); g.closePath(); g.fillStyle = COL.gold; g.fill(); g.restore(); } });
      text(g, 'Each idea is one you have met before. Every step leans on the one before it.', W / 2, 420, { px: 19, al: 'center', col: COL.dim, a: sg(u, 0.6, 0.8), max: 820 });
    },
    step(g, s, u) {
      text(g, `${(s.h || 'WORKED EXAMPLE').toUpperCase()} · STEP ${s.i + 1} OF ${s.N}`, 80, 44, { px: 15, wt: 600, col: COL.green });
      g.save(); g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(80, 68, 800, 6); g.fillStyle = COL.green; g.fillRect(80, 68, 800 * (s.i + sg(u, 0, 0.3)) / s.N, 6); g.restore();
      // earlier lines, small and dim; the current line large and highlighted
      let y = 90; const prev = s.steps.slice(Math.max(0, s.i - 3), s.i);
      if (s.i > 3) { text(g, '…', 84, y, { px: 16, col: COL.dim }); y += 20; }
      prev.forEach((p, j) => { y = text(g, `${s.i - prev.length + j + 1}.  ${p}`, 84, y, { px: 17, col: COL.dim, a: 0.85, max: 800, lh: 21 }) + 4; });
      const a = sg(u, 0.02, 0.14), cy = Math.max(y + 8, 150);
      g.save(); g.font = '500 30px Jost, sans-serif'; const lines = wrap(g, s.steps[s.i], 760).length; g.restore();
      const ch = Math.min(170, 34 + lines * 39);
      card(g, 60, cy, 840, ch, COL.gold, a, 'rgba(255,216,74,.08)');
      text(g, `${s.i + 1}.`, 84, cy + 18, { px: 30, wt: 600, col: COL.gold, a });
      text(g, s.steps[s.i], 130, cy + 18, { px: lines > 3 ? 24 : 30, wt: 500, a, max: 750, lh: lines > 3 ? 30 : 39 });
      const wy = cy + ch + 16;
      if (s.tag) text(g, `WHY · ${s.tag.toUpperCase()}`, 84, wy, { px: 14, wt: 600, col: COL.blue, a: sg(u, 0.12, 0.24) });
      else text(g, 'HOW', 84, wy, { px: 14, wt: 600, col: COL.blue, a: sg(u, 0.12, 0.24) });
      const yy = text(g, s.why, 84, wy + 22, { px: 18, col: COL.ink, a: sg(u, 0.14, 0.28), max: 800, lh: 24 });
      if (s.link && yy < H - 30) { g.save(); g.globalAlpha = sg(u, 0.55, 0.7); g.fillStyle = 'rgba(79,208,138,.14)'; g.beginPath(); g.roundRect ? g.roundRect(70, yy + 6, 820, Math.min(56, H - yy - 12), 10) : g.rect(70, yy + 6, 820, 50); g.fill(); g.restore();
        text(g, '↺ ' + s.link, 84, yy + 14, { px: 16, col: COL.green, a: sg(u, 0.55, 0.7), max: 790, lh: 20 }); }
    },
    tbl(g, s, u) {
      head(g, s.h, u); const R = s.rows, nc = R[0].length, x0 = 60, w = 840, c0 = s.c0 || (nc > 2 ? 0.24 : 0.4), cw = i => i === 0 ? w * c0 : w * (1 - c0) / (nc - 1), rh = Math.min(64, 340 / R.length), r = reveal(R.length, u, 0.7);
      R.forEach((row, ri) => { const a = r(ri), y = 118 + ri * rh; if (a <= 0) return; let x = x0; g.save(); g.globalAlpha = a; g.fillStyle = ri === 0 ? 'rgba(78,163,255,.18)' : ri % 2 ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.0)'; g.fillRect(x0, y, w, rh - 4); g.restore();
        row.forEach((c, ci) => { text(g, c, x + 12, y + 6, { px: Math.min(s.px || 19, rh * 0.36), a, wt: ri === 0 || ci === 0 ? 500 : 400, col: ri === 0 ? COL.gold : COL.ink, max: cw(ci) - 20, lh: Math.min(s.px || 19, rh * 0.36) * 1.2 }); x += cw(ci); }); });
    },
    q(g, s, u) {
      if (!s.phase) {
        text(g, `YOUR TURN · QUESTION ${s.qi}${s.m ? ` · ${s.m} mark${s.m > 1 ? 's' : ''}` : ''}`, 80, 70, { px: 16, wt: 600, col: COL.pink });
        card(g, 60, 104, 840, 250, COL.pink, 1, 'rgba(255,122,182,.07)'); text(g, s.q, 90, 128, { px: 29, max: 780, lh: 40 }); ring(g, u, s.d, COL.pink); return;
      }
      text(g, `QUESTION ${s.qi} · ANSWER AND EXPLANATION`, 80, 70, { px: 16, wt: 600, col: COL.green });
      // shrink everything together until question + answer + every WHY line fits on screen
      const W8 = s.w && s.w.length ? s.w : [], hasW = W8.length > 0;
      const hgt = (str, px, lh) => { g.save(); g.font = `400 ${px}px Jost, sans-serif`; const n = wrap(g, str, 800).length; g.restore(); return n * lh; };
      let k = 1;
      for (const t of [1, 0.92, 0.85, 0.78, 0.72, 0.66, 0.6]) {
        k = t; const qp = 19 * t, ap = (hasW ? 23 : 26) * t, wp = 20 * t;
        let need = 102 + hgt(s.q, qp, qp * 1.26) + 14 + 32 * t + hgt(s.a, ap, ap * 1.35) + 16;
        if (hasW) need += 24 * t + W8.reduce((acc, l) => acc + hgt('• ' + l, wp, wp * 1.3) + 6 * t, 0);
        if (need <= H - 18) break;
      }
      const qp = 19 * k, ap = (hasW ? 23 : 26) * k, wp = 20 * k;
      let y = text(g, s.q, 84, 102, { px: qp, max: 800, lh: qp * 1.26, col: COL.dim }) + 14;
      card(g, 60, y - 6, 840, 4, COL.line, 0.5);
      text(g, 'ANSWER', 84, y + 10 * k, { px: 15 * Math.max(k, 0.8), wt: 600, col: COL.gold, a: sg(u, 0, 0.08) });
      y = text(g, s.a, 84, y + 32 * k, { px: ap, max: 800, lh: ap * 1.35, a: sg(u, 0, 0.1) }) + 16;
      if (hasW) {
        const a0 = sg(u, 0.25, 0.35); text(g, 'WHY', 84, y, { px: 15 * Math.max(k, 0.8), wt: 600, col: COL.green, a: a0 }); y += 24 * k;
        const r = reveal(W8.length, u, 0.55); W8.forEach((l, i) => { y = text(g, '• ' + l, 84, y, { px: wp, max: 800, lh: wp * 1.3, a: Math.min(a0, r(i)) }) + 6 * k; });
      }
    },
    xq(g, s, u) {
      if (!s.phase) {
        text(g, `EXTENDED QUESTION ${s.xi} · ${s.tot} MARKS · exam style`, 80, 56, { px: 16, wt: 600, col: COL.gold });
        let y = text(g, s.ctx, 80, 88, { px: 21, max: 800, lh: 28 }) + 12;
        s.parts.forEach((p, i) => { y = text(g, `(${'abcdefgh'[i]})  ${p.q}  [${p.m || 1}]`, 80, y, { px: 20, max: 790, lh: 26, a: sg(u, 0.02 + i * 0.04, 0.08 + i * 0.04) }) + 8; });
        ring(g, u, s.d, COL.gold, 880, 470, 24); return;
      }
      const p = s.part;
      text(g, `EXTENDED QUESTION ${s.xi} · PART (${'abcdefgh'[s.pi]}) · ${p.m || 1} MARK${(p.m || 1) > 1 ? 'S' : ''}`, 80, 56, { px: 16, wt: 600, col: COL.gold });
      let y = text(g, p.q, 80, 86, { px: 19, max: 800, lh: 24, col: COL.dim }) + 14;
      text(g, 'MARK SCHEME', 80, y, { px: 15, wt: 600, col: COL.gold }); y += 24;
      const r = reveal(p.a.length, u, 0.45);
      p.a.forEach((l, i) => { const a = r(i); text(g, '✓', 82, y, { px: 20, col: COL.green, a, wt: 600 }); y = text(g, l, 110, y, { px: 21, max: 770, lh: 27, a }) + 6; });
      if (p.w.length) { y += 8; const a0 = sg(u, 0.5, 0.6); text(g, 'WHY', 80, y, { px: 15, wt: 600, col: COL.green, a: a0 }); y += 24; p.w.forEach(l => { y = text(g, '• ' + l, 80, y, { px: 19, max: 800, lh: 25, a: a0 }) + 5; }); }
    },
    tip(g, s, u) {
      const warn = s.warn, col = warn ? COL.red : COL.green;
      text(g, warn ? 'COMMON MISTAKE' : 'EXAM TIP', 80, 70, { px: 16, wt: 600, col, a: sg(u, 0, 0.08) });
      card(g, 60, 104, 840, 330, col, sg(u, 0, 0.1), warn ? 'rgba(255,122,122,.07)' : 'rgba(79,208,138,.07)');
      let y = text(g, s.h, 100, 136, { px: 32, wt: 400, a: sg(u, 0.03, 0.15), max: 760 });
      text(g, s.p, 100, y + 18, { px: 24, a: sg(u, 0.1, 0.25), max: 760, lh: 34 });
    },
    sum(g, s, u) {
      head(g, s.h || 'Checklist', u, COL.green); const r = reveal(s.p.length, u, 0.8); let y = 120; const PX = fitPx(g, s.p, s.px || 21, 1.3, 10, 120, 790);
      s.p.forEach((p, i) => { const a = r(i); if (a <= 0) return; text(g, '✓', 70, y, { px: 22, col: COL.green, a, wt: 600 }); y = text(g, p, 104, y, { px: PX, a, max: 790, lh: PX * 1.3 }) + 10; });
    },
    film(g, s, u, t, T) { const f = window.Films && Films._F[s.f]; if (!f) return; const sc = f.scenes[s.s]; try { sc[2](g, s.u0 != null ? s.u0 + (s.u1 - s.u0) * u : u, t, T); } catch (e) { } if (s.h) text(g, s.h, 30, 18, { px: 18, col: COL.dim }); },
    fx(g, s, u, t, T) { if (s.h) head(g, s.h, u); try { s.d2(g, u, t, T, K(), { text, card, COL, sg, cl, ez }); } catch (e) { } },
  };

  /* ---------- the voice: the same male British voice Lumen uses (the device's own en-GB voice, e.g. "Daniel"),
     so it costs nothing to download and works offline. Chosen by the same scoring as Lumen, with Daniel first. */
  const SS = (() => { try { return window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null; } catch (e) { return null; } })();
  let VOICE = null;
  function pickVoice() {
    if (!SS) return null; if (VOICE) return VOICE; let vs = []; try { vs = SS.getVoices() || []; } catch (e) { }
    const en = vs.filter(v => /^en([-_]|$)/i.test(v.lang || '')); if (!en.length) return null;
    const sc = v => { const n = v.name || ''; let k = 0; if (/daniel/i.test(n)) k += 12; if (/arthur|oliver|ryan|george|male/i.test(n) && !/female/i.test(n)) k += 5; if (v.localService) k += 6; if (/en[-_]GB/i.test(v.lang)) k += 3; else if (/en[-_](US|AU|IE|NZ)/i.test(v.lang)) k += 2; if (/premium|enhanced|natural|neural/i.test(n)) k += 4; if (/compact|novelty|whisper|bells|bubbles|cellos|zarvox|trinoids|jester|organ|bad news|good news|boing|albert|fred|junior|ralph|superstar|wobble/i.test(n)) k -= 8; return k; };
    en.sort((a, b) => sc(b) - sc(a)); VOICE = en[0]; return VOICE;
  }
  if (SS) try { SS.addEventListener('voiceschanged', () => { VOICE = null; }); } catch (e) { }
  const unlock = () => { if (!SS || unlock.done) return; unlock.done = true; try { const u = new SpeechSynthesisUtterance('.'); u.volume = 0; u.rate = 2; SS.speak(u); } catch (e) { } };   // iPad only lets speech start inside a tap
  const VOX = SS ? {
    speak: (s, r) => new Promise(ok => { try { SS.cancel(); const u = new SpeechSynthesisUtterance(s), v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = cl(r * 0.98, 0.5, 2); u.pitch = 1; u.onend = ok; u.onerror = ok; if (SS.paused) SS.resume(); SS.speak(u); } catch (e) { ok(); } }),
    stop: () => { try { SS.cancel(); } catch (e) { } },
    name: () => (pickVoice() || {}).name || 'device voice'
  } : null;
  const SAYFIX = [[/Eₐ/g, 'E A'], [/ΔH/g, 'delta H'], [/°C/g, ' degrees Celsius'], [/ K\b/g, ' kelvin'], [/cm³/g, ' centimetres cubed'], [/dm³/g, ' decimetres cubed'], [/m³/g, ' metres cubed'], [/→/g, ' gives '], [/⇌/g, ' is in equilibrium with '], [/×/g, ' times '], [/÷/g, ' divided by '], [/≈/g, ' about '], [/Mᵣ|Mr\b/g, 'M r'], [/Aᵣ/g, 'A r'], [/\(s\)/g, ''], [/\(l\)/g, ''], [/\(g\)/g, ''], [/\(aq\)/g, '']];
  const sayText = t => { let s = String(t); SAYFIX.forEach(r => { s = s.replace(r[0], r[1]); }); return window.Films && Films.say ? Films.say(s) : s; };
  // extra rules for the recorded voice, which reads symbols less kindly than a device voice
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': 'minus ' }, sup = e => e.replace(/./g, c => SUP[c] || c);
  const PRE = [[/[×x]\s?10\s?([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, e) => ' times ten to the ' + sup(e) + ' '], [/mol dm⁻³/g, 'moles per decimetre cubed'], [/kJ mol⁻¹/g, 'kilojoules per mole'], [/J K⁻¹ mol⁻¹/g, 'joules per kelvin per mole'], [/g mol⁻¹/g, 'grams per mole'], [/mol⁻¹/g, 'per mole'], [/s⁻¹/g, 'per second'], [/dm⁻³/g, 'per decimetre cubed'],
    [/\bkJ\b/g, 'kilojoules'], [/\bmol\b/g, 'moles'], [/ K\b(?![₀-₉\d(])/g, ' kelvin'], [/ K₂/g, ' K₂']];
  const EL = new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pt Au Hg Tl Pb Bi Po At Rn Fr Ra U'.split(' '));
  const NOTF = new Set(['WHY', 'NO', 'ON', 'IN', 'I', 'A', 'BY', 'SO', 'OF', 'IS', 'AS', 'HE', 'BE', 'AT', 'NOW', 'CAN', 'CUP', 'SIN', 'CONC', 'PH', 'NB', 'BUN']);
  const formula = w => { if (NOTF.has(w) || !/^(?:[A-Z][a-z]?\d*)+$/.test(w) || !/\d|[A-Z].*[A-Z]/.test(w)) return w; const parts = w.match(/[A-Z][a-z]?|\d+/g); if (!parts.every(x => /\d/.test(x) || EL.has(x))) return w; return parts.map(x => /\d/.test(x) ? x : x.toUpperCase().split('').join(' ')).join(' '); };
  const POST = [[/[₀-₉]/g, m => String(m.charCodeAt(0) - 8320)], [/ₙ/g, 'n'], [/₊/g, ' plus '], [/ₓ/g, 'x'], [/ᵧ/g, 'y'], [/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, m => ' ' + sup(m) + ' '], [/−\s?(?=\d)/g, ' minus '], [/−/g, ' minus '], [/[’′]/g, "'"], [/[\[\]]/g, ' '],
    [/·/g, ' dot '], [/≡/g, ' triple bond '], [/≥/g, ' greater than or equal to '], [/≤/g, ' less than or equal to '], [/ < /g, ' is less than '], [/ > /g, ' is greater than '], [/</g, ' less than '], [/>/g, ' greater than '], [/~/g, ' about '], [/∝/g, ' is proportional to '], [/Σ/g, ' the sum of '], [/[δΔ]/g, ' delta '],
    [/√/g, ' the square root of '], [/⦵|°(?!C)/g, ' standard '], [/…/g, '...'], [/←/g, ' from '], [/¾/g, ' three quarters '], [/¼/g, ' a quarter '], [/½/g, ' a half '], [/±/g, ' plus or minus '], [/\^/g, ' to the power '], [/A\*/g, 'A star'], [/\*/g, ''], [/_/g, ' '],
    [/(\d)\s?%/g, '$1 percent'], [/%/g, ' percent'], [/ = /g, ' equals '], [/=/g, ' equals '], [/\b(kilojoules|moles|grams|joules|centimetres cubed|decimetres cubed|seconds|metres)\s?\/\s?/g, '$1 per '], [/\//g, ', '], [/\be\.g\./g, 'for example'], [/\bi\.e\./g, 'that is'],
    [/[A-Za-z0-9]+/g, formula], [/\s+([.,;:!?])/g, '$1'], [/\s{2,}/g, ' ']];
  const speakText = t => { let s = String(t); PRE.forEach(r => { s = s.replace(r[0], r[1]); }); s = sayText(s); POST.forEach(r => { s = s.replace(r[0], r[1]); }); return s.trim(); };
  // the recording belongs to this exact script: a hash of every scene's spoken words and shortest length
  const cueList = v => v.scenes.map(s => [speakText(s.n), s.m0]);
  const sig = v => { let h = 0x811c9dc5; const str = JSON.stringify(cueList(v)); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
  async function withAudio(id, v) {
    if (v.audio !== undefined) return v; v.audio = null;
    try {
      const r = await fetch(`audio/vl/${id}.json`, { cache: 'no-cache' }); if (!r.ok) return v;
      const j = await r.json(), h = sig(v); if (j.sig !== h || !Array.isArray(j.d) || j.d.length !== v.scenes.length) return v;
      let at = 0; v.scenes.forEach((s, i) => { s.d = j.d[i] / 1000; s.t0 = at; at += s.d; }); v.chapters.forEach(c => { c.t0 = v.scenes[c.at].t0; }); v.dur = at;
      v.audio = `https://junyi-chai.github.io/fresh-media/subjects/chemistry/audio/vl/${id}.mp3?h=${h}`;   /* MP3 narration lives in the fresh-media repo (keeps Fresh under the GitHub Pages 1 GB limit) */
    } catch (e) { }
    return v;
  }

  /* ---------- the player ---------- */
  let stopActive = null;
  function player(root, v, id) {
    const S = v.scenes, KEY = 'qvl.pos.' + id;
    root.innerHTML = `<div class="vl-player film"><div class="film-stage"><canvas width="${W}" height="${H}" role="img" aria-label="Video lesson: ${esc(v.title)}"></canvas><button type="button" class="film-big" aria-label="Play the video"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><div class="vl-flash" aria-hidden="true"><svg viewBox="0 0 24 24"></svg></div></div><div class="vl-cap" aria-hidden="true"><span></span></div>
      <div class="vl-bar"><div class="vl-track"><i class="vl-fill"></i>${v.chapters.map(c => `<b style="left:${c.t0 / v.dur * 100}%"></b>`).join('')}</div><input type="range" min="0" max="${v.dur}" step="0.1" value="0" aria-label="Position in the video"></div>
      <div class="film-ctl"><button type="button" class="film-pp" aria-label="Play">▶</button><button type="button" class="chip vl-sk" data-sk="-1" aria-label="Previous scene">⏮</button><button type="button" class="chip vl-sk" data-sk="1" aria-label="Next scene">⏭</button><span class="film-time">0:00 / ${mmss(v.dur)}</span><span class="vl-sp"></span><button type="button" class="chip film-rate">1×</button><button type="button" class="chip vl-cc" aria-pressed="true" title="Captions">CC</button><button type="button" class="chip vl-voice" aria-pressed="true" hidden>Voice: on</button><button type="button" class="chip vl-fs" aria-label="Full screen">⛶</button></div></div>`;
    const c = root.querySelector('canvas'), g = c.getContext('2d'), big = root.querySelector('.film-big'), pp = root.querySelector('.film-pp'), bar = root.querySelector('input[type=range]'), fill = root.querySelector('.vl-fill'), time = root.querySelector('.film-time'), rateB = root.querySelector('.film-rate'), voiceB = root.querySelector('.vl-voice');
    let T = Math.min(store.get(KEY, 0), v.dur - 1), playing = false, last = 0, raf = 0, dead = false, rate = 1, voice = null, speaking = false, spoken = -1, token = 0, spokeAt = 0, narr = store.get('qvl.voice', true), saveAt = 0;
    const flashEl = root.querySelector('.vl-flash');
    // captions: one short phrase at a time, timed across the spoken part of each scene
    const capEl = root.querySelector('.vl-cap'), capTx = capEl.firstChild, ccB = root.querySelector('.vl-cc');
    let cc = store.get('qvl.cc', true), capNow = null;
    const capOf = sc => {
      if (sc._cap) return sc._cap;
      const raw = String(sc.n || '').replace(/\s+/g, ' ').trim(), out = [];
      (raw.match(/[^.!?]+[.!?]*/g) || []).forEach(sen => {
        sen = sen.trim(); if (!sen) return;
        const w = sen.split(' ');
        if (w.length <= 13) { out.push(sen); return; }
        let cur = [];
        w.forEach((x, j) => { cur.push(x); const left = w.length - j - 1; if ((cur.length >= 8 && /[,;:]$/.test(x) && left > 3) || cur.length >= 12 && left > 3) { out.push(cur.join(' ')); cur = []; } });
        if (cur.length) out.push(cur.join(' '));
      });
      const words = raw ? raw.split(' ').length : 0, speak = Math.max(0.5, /^(q|calc|xq)$/.test(sc.k) ? Math.min(sc.d - 0.15, words / 3.15 + 0.2) : Math.min(sc.d - 0.3, words / 2.9 + 0.3));
      const tot = out.reduce((a, x) => a + x.length + 12, 0) || 1; let acc = 0.08;
      sc._cap = out.map(x => { const st = acc; acc += (x.length + 12) / tot * (speak - 0.08); return [st, acc, x]; });
      sc._capEnd = speak + 1.2; return sc._cap;
    };
    const caption = (sc, t) => {
      let txt = '';
      if (cc) { const L = capOf(sc); if (t <= sc._capEnd) { for (const q of L) { if (t >= q[0]) txt = q[2]; else break; } } }
      if (txt !== capNow) { capNow = txt; capTx.textContent = txt; capEl.classList.toggle('on', !!txt); }
    };
    const setCC = () => { ccB.setAttribute('aria-pressed', cc); ccB.classList.toggle('off', !cc); capEl.hidden = !cc; };
    setCC();
    ccB.addEventListener('click', () => { cc = !cc; store.set('qvl.cc', cc); setCC(); capNow = null; draw(); });
    // a quick play / pause icon in the middle of the picture, like any video player
    const flash = on => { if (!flashEl) return; flashEl.firstChild.innerHTML = on ? '<path d="M8 5v14l11-7z" fill="currentColor"/>' : '<path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/>'; flashEl.classList.remove('on'); void flashEl.offsetWidth; flashEl.classList.add('on'); };
    let au = null, kickAt = 0;
    // (re)start the recording at the picture's time; retried from tick() if the browser drops the play request
    const kick = () => { if (!au || !playing) return; try { au.playbackRate = rate; } catch (e) { } if (au.readyState > 0 && Math.abs(au.currentTime - T) > 0.3) { try { au.currentTime = T; } catch (e) { } } else if (au.readyState === 0 && T > 0.3) au.addEventListener('loadedmetadata', () => { if (au && Math.abs(au.currentTime - T) > 0.3) { try { au.currentTime = T; } catch (e) { } } }, { once: true }); try { const p = au.play(); if (p && p.catch) p.catch(err => { if (err && err.name === 'NotAllowedError' && playing) { set(false); big.hidden = false; } }); } catch (e) { } };   // the recorded narration: when there is one, its clock drives the picture
    if (v.audio) { au = new Audio(); au.preload = 'metadata'; au.src = v.audio; au.muted = !narr; au.addEventListener('error', () => { if (!au) return; const was = playing; au = null; if (was) { set(false); set(true); } }); au.addEventListener('ended', () => { if (playing) { T = v.dur; set(false); store.set(KEY, 0); draw(); } }); }
    const setVoice = () => { if (au) { voiceB.hidden = false; voiceB.textContent = 'Voice: ' + (narr ? 'on' : 'off'); voiceB.setAttribute('aria-pressed', narr); voiceB.title = 'Recorded narration'; return; } if (dead || !VOX) return; voice = VOX; voiceB.hidden = false; voiceB.textContent = 'Voice: ' + (narr ? 'on' : 'off'); voiceB.setAttribute('aria-pressed', narr); voiceB.title = 'Narration: ' + VOX.name(); };
    setVoice();
    const at = t => { let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } return lo; };
    const hush = () => { token++; speaking = false; spoken = -1; if (voice) voice.stop(); if (au) au.pause(); };
    const onChap = () => { const ch = S[at(T)].ch; root.dispatchEvent(new CustomEvent('vl-chapter', { detail: ch })); };
    let lastCh = -1;
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, Math.round(c.clientWidth * dpr)); if (c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } }
    function draw() {
      size(); const k = c.width / W; g.setTransform(k, 0, 0, k, 0, 0);
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#081a33'); bg.addColorStop(1, '#0d2b52'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      const vg = g.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 620); vg.addColorStop(0, 'rgba(90,150,255,.14)'); vg.addColorStop(1, 'rgba(0,0,0,.28)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
      const i = at(T), s = S[i], t = Math.min(s.d, T - s.t0), u = t / s.d;
      g.save(); try { (DRAW[s.k] || DRAW.pts)(g, s, u, t, T, v); } catch (e) { } g.restore();
      const fade = Math.min(1, t / 0.3, (s.d - t) / 0.25 + 0.001); if (fade < 1) { g.fillStyle = `rgba(9,30,58,${(1 - cl(fade)) * 0.8})`; g.fillRect(0, 0, W, H); }
      text(g, `${v.chapters[s.ch].t}`, 22, H - 34, { px: 14, col: 'rgba(234,242,255,.5)', wt: 500 });
      caption(s, t);
      if (s.ch !== lastCh) { lastCh = s.ch; onChap(); }
      bar.value = T; fill.style.width = (T / v.dur * 100) + '%'; time.textContent = `${mmss(T)} / ${mmss(v.dur)}`;
    }
    function tick(now) {
      if (dead || !playing) return; const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (au) { if (au.paused && !au.ended) { if (now - kickAt > 700) { kickAt = now; kick(); } } else if (!au.seeking) T = Math.min(v.dur, au.currentTime); if (T >= v.dur - 0.02) { T = v.dur; set(false); store.set(KEY, 0); draw(); return; } if (now - saveAt > 3000) { saveAt = now; store.set(KEY, T); } draw(); raf = requestAnimationFrame(tick); return; }
      const i = at(T), s = S[i], end = s.t0 + s.d;
      if (narr && voice && spoken !== i) { spoken = i; speaking = true; spokeAt = now; const my = ++token, done = () => { if (my === token) speaking = false; }; try { voice.speak(speakText(s.n), rate).then(done, done); } catch (e) { speaking = false; } }
      if (speaking && now - spokeAt > (s.d * 1.6 / rate + 4) * 1000) speaking = false;   // a voice that never reports the end must not freeze the video
      if (speaking && T + dt * rate >= end - 0.05) { T = end - 0.05; draw(); raf = requestAnimationFrame(tick); return; }   // the picture waits for the voice
      T += dt * rate; if (T >= v.dur) { T = v.dur; set(false); store.set(KEY, 0); draw(); return; }
      if (now - saveAt > 3000) { saveAt = now; store.set(KEY, T); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function set(on) { playing = on; if (on) { if (stopActive && stopActive !== stopMe) stopActive(); stopActive = stopMe; big.hidden = true; if (T >= v.dur - 0.05) T = 0; last = performance.now(); kickAt = last; cancelAnimationFrame(raf); kick(); raf = requestAnimationFrame(tick); } else { hush(); store.set(KEY, T); } pp.textContent = on ? '❚❚' : '▶'; pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); }
    function stopMe() { if (playing) set(false); }
    const seek = t => { T = cl(t, 0, v.dur - 0.01); hush(); if (au) { if (au.readyState > 0) { try { au.currentTime = T; } catch (e) { } } kickAt = performance.now(); kick(); } store.set(KEY, T); draw(); };
    big.addEventListener('click', () => { unlock(); set(true); }); pp.addEventListener('click', () => { unlock(); set(!playing); flash(playing); }); c.addEventListener('click', () => { unlock(); set(!playing); flash(playing); });
    bar.addEventListener('input', () => { seek(+bar.value); });
    root.querySelectorAll('.vl-sk').forEach(b => b.addEventListener('click', () => { const i = at(T), j = cl(i + +b.dataset.sk, 0, S.length - 1); seek(+b.dataset.sk < 0 && T - S[i].t0 > 2 ? S[i].t0 : S[j].t0); }));
    rateB.addEventListener('click', () => { rate = { 1: 1.25, 1.25: 1.5, 1.5: 2, 2: 0.75, 0.75: 1 }[rate]; rateB.textContent = rate + '×'; if (au) au.playbackRate = rate; if (speaking) { const keep = T; hush(); T = keep; } });
    voiceB.addEventListener('click', () => { narr = !narr; store.set('qvl.voice', narr); voiceB.textContent = 'Voice: ' + (narr ? 'on' : 'off'); voiceB.setAttribute('aria-pressed', narr); if (au) au.muted = !narr; else if (!narr) hush(); });
    root.querySelector('.vl-fs').addEventListener('click', () => { const el = root.querySelector('.vl-player'); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); });
    const onKey = e => { if (!root.isConnected || /input|textarea|select/i.test((e.target.tagName || ''))) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); set(!playing); flash(playing); } else if (e.key === 'ArrowRight') seek(T + 10); else if (e.key === 'ArrowLeft') seek(T - 10); };
    document.addEventListener('keydown', onKey);
    const onVis = () => { if (document.hidden && playing) set(false); }; document.addEventListener('visibilitychange', onVis);
    let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { if (!playing) draw(); }); ro.observe(c); }
    if (T > 5) { big.setAttribute('aria-label', 'Carry on from ' + mmss(T)); }
    draw();
    return { seek, at: () => T, stop: () => { dead = true; if (playing) hush(); if (au) { au.pause(); au.removeAttribute('src'); try { au.load(); } catch (e) { } au = null; } store.set(KEY, T); cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); if (ro) ro.disconnect(); } };
  }

  /* ---------- pages ---------- */
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#chemistry">Chemistry</a>${parts.map(p => `<span>${p[0] ? `<a href="${p[0]}">${esc(p[1])}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
  let current = null;
  function hub(view) {
    document.title = 'Video lessons · Quilio';
    const stages = G().IDX.stages, seen = store.get('qvl.seen', {});
    view.innerHTML = `<div class="page vl-hub">${crumbs([['', 'Video lessons']])}<header class="page-head"><p class="kicker">Watch · one long video for every topic</p><h1>Video lessons</h1><p>One long video for every topic. Each starts from the basics and goes all the way to A* depth: definitions to learn word for word, worked calculations, the mistakes examiners see most, and questions to pause and think about. Chapters let you jump straight to the part you need. The short films in each lecture are still there for quick revision.</p></header>
      ${stages.map(S => `<section class="ps-stage" style="--hue:var(--${S.id})"><h2>${esc(S.label)}</h2><div class="ps-topics">${S.topics.map(T => READY.includes(T.hash) ? `<a class="panel ps-topic vl-topic" href="#video/${T.hash}"><span class="ps-n">${T.n}</span><b>${esc(T.title)}</b><small>${seen[T.hash] ? 'Watched ' + Math.round(seen[T.hash] * 100) + '%' : 'Not started'}</small></a>` : `<div class="panel ps-topic vl-soon"><span class="ps-n">${T.n}</span><b>${esc(T.title)}</b><small>In production · <a href="#${T.hash}">short lectures</a></small></div>`).join('')}</div></section>`).join('')}</div>`;
  }
  async function lesson(view, T) {
    const S = T.stage; document.title = `${T.title} · Video lesson · Quilio`;
    view.innerHTML = `<div class="page vl-page" style="--hue:var(--${S.id})">${crumbs([['#videos', 'Video lessons'], ['#' + T.hash, `${S.label} · Topic ${T.n}`], ['', 'Video']])}<p class="cr-wait">Loading the video…</p></div>`;
    let v; try { v = await withAudio(T.hash, await load(T.hash)); } catch (e) { view.querySelector('.cr-wait').textContent = 'This video is not ready yet.'; return; }
    if (!view.querySelector('.vl-page')) return;
    const nxt = S.topics[S.topics.indexOf(T) + 1];
    view.querySelector('.vl-page').innerHTML = `${crumbs([['#videos', 'Video lessons'], ['#' + T.hash, `${S.label} · Topic ${T.n}`], ['', 'Video']])}
      <header class="page-head vl-head"><p class="kicker">${esc(S.label)} · Topic ${T.n} · video lesson</p><h1>${esc(v.title)}</h1><p>${esc(v.intro || '')}</p><p class="vl-meta">${mmss(v.dur)} · ${v.chapters.length} chapters · ${v.scenes.filter(s => s.k === 'q' && !s.phase).length} questions · ${v.scenes.filter(s => s.tryit).length} worked examples · ${v.scenes.filter(s => s.k === 'xq' && !s.phase).length} extended questions</p></header>
      <div class="vl-wrap"><div class="vl-main"></div><aside class="vl-side panel"><h4>Chapters</h4><ol>${v.chapters.map((c, i) => `<li><button type="button" data-ch="${i}"><span>${esc(c.t)}</span><small>${mmss(c.t0)}</small></button></li>`).join('')}</ol></aside></div>
      <nav class="lect-nav" aria-label="More">${`<a href="#${T.hash}"><small>Then read</small><b>The short lectures for this topic</b></a>`}${`<a href="#practice-sets/${T.hash}"><small>Then practise</small><b>Practice sets for ${esc(T.title)}</b></a>`}</nav>`;
    if (current) current.stop();
    const box = view.querySelector('.vl-main'); current = player(box, v, T.hash);
    const btns = [...view.querySelectorAll('.vl-side [data-ch]')];
    btns.forEach(b => b.addEventListener('click', () => { current.seek(v.chapters[+b.dataset.ch].t0); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    box.addEventListener('vl-chapter', e => { btns.forEach((b, i) => b.classList.toggle('is-on', i === e.detail)); const seen = store.get('qvl.seen', {}); seen[T.hash] = Math.max(seen[T.hash] || 0, (e.detail + 1) / v.chapters.length); store.set('qvl.seen', seen); });
  }
  function page(view, h) {
    if (current) { current.stop(); current = null; }
    const k = h.split('/')[1], T = k && G().IDX.stages.flatMap(S => S.topics).find(t => t.hash === k);
    if (h.startsWith('video/') && T && READY.includes(k)) return lesson(view, T);
    if (h.startsWith('video/')) { location.replace('#videos'); return; }
    hub(view);
  }
  window.addEventListener('hashchange', () => { if (current && !/^#video\//.test(location.hash)) { current.stop(); current = null; } });
  const banner = T => READY.includes(T.hash) ? `<a class="panel vl-banner" href="#video/${T.hash}"><span class="vl-play">▶</span><span><b>Watch the full video lesson</b><small>The whole topic from the basics up, with chapters</small></span></a>` : '';
  window.VL = { add, load, page, banner, has: id => READY.includes(id), ready: READY, _prepare: prepare, _cues: cueList, _sig: sig, _say: speakText };
})();
