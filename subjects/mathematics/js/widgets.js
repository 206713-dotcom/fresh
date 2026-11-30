/* Fresh Mathematics: live figures. Widgets.add(name, fn, [title, group], [lecture ids]) registers one; each fills one .fig element.
   Also Plot: small drawn graphs and diagrams inside the notes (the !plot line of a lecture file). */
(function () {
  'use strict';
  const TAU = Math.PI * 2, kills = new Set(); let uid = 0;
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const INK = '#13372b', INK2 = '#3c5f53', INK3 = '#66877a', BLUE = '#259a76', SUN = '#f09a2e', LINE = 'rgba(19,55,43,.14)';
  const fmt = (x, d) => (+x).toFixed(d === undefined ? 2 : d);
  const sig = (x, n) => { if (!isFinite(x)) return '–'; if (x === 0) return '0'; const s = Number(x).toPrecision(n || 3); return /e/.test(s) ? s.replace(/e\+?(-?\d+)/, ' × 10^$1') : String(+s === Math.round(+s) && Math.abs(+s) >= 100 ? Math.round(+s) : s); };
  function cv(canvas, h) { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(260, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  // runs step(dt, t) every frame while the canvas is on screen; with reduced motion it draws once and again on poke()
  function loop(canvas, step) {
    let on = false, raf = 0, last = 0, dead = false; const still = reduce();
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    let io = null;
    if (still || !window.IntersectionObserver) { if (still) setTimeout(() => { if (!dead) step(0.016, 0); }, 0); else { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } }
    else { io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } }); io.observe(canvas); }
    const kill = () => { dead = true; on = false; cancelAnimationFrame(raf); if (io) io.disconnect(); }; kills.add(kill);
    return { kill, poke: () => { if (still) step(0.016, performance.now() / 1000); } };
  }
  function frame(root, title, note) { root.className = 'fig'; root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`; return root.querySelector('.fig-body'); }
  const id = p => `w${++uid}-${p}`;
  function seg(el, cb) { el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; [...el.children].forEach(c => c.classList.toggle('is-on', c === b)); cb(b.dataset.v); }); }
  function ball(g, x, y, r, fill, stroke) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.2; g.stroke(); } }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  const W = {}, NAMES = {}, MAP = {};
  window.Widgets = {
    has: lid => !!MAP[lid], list: lid => MAP[lid] || [], get count() { return Object.keys(W).length; },
    add(name, fn, meta, lids) { if (fn) W[name] = fn; if (meta) NAMES[name] = meta; (lids || []).forEach(l => { const m = MAP[l] || (MAP[l] = []); if (!m.includes(name)) m.push(name); }); },
    kit: { cv, loop, frame, id, seg, ball, rr, fmt, sig, reduce, TAU, INK, INK2, INK3, BLUE, SUN, LINE },
    all: () => Object.keys(NAMES).filter(k => W[k]).map(k => ({ name: k, title: NAMES[k][0], group: NAMES[k][1], lectures: Object.keys(MAP).filter(l => MAP[l].includes(k)) })),
    mount(name, el, opts) { try { W[name](el, opts); } catch (e) { el.remove(); if (window.console) console.error('figure ' + name, e); } },
    clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); },
  };
})();

/* Plot: a graph or a diagram from one line of text, drawn as SVG.
   "caption | win -4 4 -2 10 | f x^2 | f 2x+1 dash | pt 1 1 A | seg 0 0 3 4 | poly 0 0 4 0 4 3 fill | circle 0 0 2 |
    arc 0 0 1 0 90 | lab 2 -0.4 4 cm | vline 2 | hline 3 | dseg … | arrow x1 y1 x2 y2 | ang ax ay bx by cx cy text |
    right ax ay bx by cx cy | bar x w h | noaxes | grid | square | h 260"
   Units are graph units. With noaxes it is a plain diagram. Colours cycle blue, orange, teal, purple; add "ink" for dark. */
(function () {
  'use strict';
  const COL = ['#259a76', '#e8730c', '#1673dc', '#7a46d8', '#c0356f'], INK = '#13372b', esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nice = span => { const raw = span / 8, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  const fnum = v => { const r = Math.round(v * 1e6) / 1e6; return String(r).replace('-', '−'); };
  function svg(spec) {
    const parts = String(spec).split('|').map(x => x.trim()).filter(Boolean); if (!parts.length) return '';
    let cap = '', win = [-5, 5, -5, 5], axes = true, grid = true, square = false, H = 0, xl = 'x', yl = 'y'; const items = [];
    parts.forEach((p, i) => {
      const k = p.split(/\s+/)[0], rest = p.slice(k.length).trim();
      if (k === 'win') win = rest.split(/\s+/).map(Number); else if (k === 'noaxes') { axes = false; grid = false; square = true; } else if (k === 'grid') grid = true; else if (k === 'nogrid') grid = false; else if (k === 'square') square = true; else if (k === 'h') H = +rest; else if (k === 'xl') xl = rest; else if (k === 'yl') yl = rest;
      else if (['f', 'pt', 'opt', 'seg', 'dseg', 'arrow', 'poly', 'circle', 'arc', 'lab', 'vline', 'hline', 'ang', 'right', 'bar', 'path', 'tick'].includes(k)) items.push([k, rest]);
      else if (i === 0) cap = p;
    });
    const [x0, x1, y0, y1] = win, W = 520, padL = axes ? 34 : 10, padR = 12, padT = 12, padB = axes ? 26 : 10;
    let ih = H ? H - padT - padB : 300 - padT - padB; const iw = W - padL - padR;
    if (H) square = false;
    if (square) ih = Math.round(iw * (y1 - y0) / (x1 - x0)); if (ih > 460) ih = 460; if (ih < 60) ih = 60;
    let sxk = iw / (x1 - x0), syk = ih / (y1 - y0), offx = 0;
    if (square && Math.abs(sxk - syk) > 1e-9) { const k = Math.min(sxk, syk); offx = (iw - k * (x1 - x0)) / 2; sxk = syk = k; }
    const X = x => padL + offx + (x - x0) * sxk, Y = y => padT + (y1 - y) * syk, Ht = padT + ih + padB, r1 = v => Math.round(v * 10) / 10;
    let g = '', top = '', ci = 0;
    if (grid || axes) {
      const dx = nice(x1 - x0), dy = nice(y1 - y0);
      for (let v = Math.ceil(x0 / dx) * dx; v <= x1 + 1e-9; v += dx) { const x = r1(X(v)); if (grid) g += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ih}" class="pg"/>`; if (axes && Math.abs(v) > 1e-9) top += `<text x="${x}" y="${Math.min(padT + ih + 16, Math.max(padT + 12, r1(Y(0)) + 15))}" class="pn" text-anchor="middle">${fnum(v)}</text>`; }
      for (let v = Math.ceil(y0 / dy) * dy; v <= y1 + 1e-9; v += dy) { const y = r1(Y(v)); if (grid) g += `<line x1="${padL + offx}" y1="${y}" x2="${padL + offx + sxk * (x1 - x0)}" y2="${y}" class="pg"/>`; if (axes && Math.abs(v) > 1e-9) top += `<text x="${Math.max(padL - 5, Math.min(W - 14, r1(X(0)) - 6))}" y="${y + 4}" class="pn" text-anchor="end">${fnum(v)}</text>`; }
    }
    if (axes) {
      const ax = Math.max(padT, Math.min(padT + ih, Y(0))), ay = Math.max(padL, Math.min(padL + iw, X(0)));
      g += `<line x1="${padL}" y1="${r1(ax)}" x2="${padL + iw}" y2="${r1(ax)}" class="pa"/><line x1="${r1(ay)}" y1="${padT}" x2="${r1(ay)}" y2="${padT + ih}" class="pa"/><text x="${padL + iw - 2}" y="${r1(ax) - 7}" class="${xl.length > 1 ? 'pt' : 'pl'}" text-anchor="end">${esc(xl)}</text><text x="${r1(ay) + 7}" y="${padT + 11}" class="${yl.length > 1 ? 'pt' : 'pl'}">${esc(yl)}</text>`;
      if (x0 < 0 && x1 > 0 && y0 < 0 && y1 > 0) top += `<text x="${r1(X(0)) - 6}" y="${r1(Y(0)) + 15}" class="pn" text-anchor="end">0</text>`;
    }
    const style = rest => { const t = rest.split(/\s+/); let col = null, dash = false, fill = false, solid = false, words = []; t.forEach(w => { if (w === 'dash') dash = true; else if (w === 'solid') solid = true; else if (w === 'fill') fill = true; else if (w === 'ink') col = INK; else if (/^c[0-4]$/.test(w)) col = COL[+w[1]]; else words.push(w); }); return { col, dash, fill, solid, words }; };
    const nums = (w, n) => w.slice(0, n).map(Number);
    for (const [k, rest] of items) {
      const st = style(rest), w = st.words, col = st.col || (k === 'f' || k === 'poly' || k === 'circle' || k === 'bar' || k === 'path' ? COL[ci++ % COL.length] : INK), da = st.dash ? ' stroke-dasharray="6 5"' : '';
      if (k === 'f') {
        // "f x^2 from -2 to 3": the part of the curve between two x values
        let a = x0, b = x1, ex = w.join(' '); const m = /^(.*?)\s+from\s+(\S+)\s+to\s+(\S+)$/.exec(ex); if (m) { ex = m[1]; a = +m[2]; b = +m[3]; }
        const f = window.MX && MX.compile(ex); if (!f) continue; let d = '', pen = false, py = 0; const n = 260;
        for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; let y; try { y = f({ x }); } catch (e) { y = NaN; } const ok = isFinite(y) && y > y0 - (y1 - y0) * 2 && y < y1 + (y1 - y0) * 2 && !(pen && Math.abs(y - py) > (y1 - y0) * 1.5); if (ok) { d += (pen ? 'L' : 'M') + r1(X(x)) + ' ' + r1(Y(y)); pen = true; py = y; } else pen = false; }
        g += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"${da} clip-path="url(#pc)"/>`;
      } else if (k === 'path') { const v = w.map(Number); let d = ''; for (let i = 0; i + 1 < v.length; i += 2) d += (i ? 'L' : 'M') + r1(X(v[i])) + ' ' + r1(Y(v[i + 1])); g += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round"${da}/>`;
      } else if (k === 'seg' || k === 'dseg' || k === 'arrow') { const [a, b, c, d] = nums(w, 4); g += `<line x1="${r1(X(a))}" y1="${r1(Y(b))}" x2="${r1(X(c))}" y2="${r1(Y(d))}" stroke="${st.col || INK}" stroke-width="2"${k === 'dseg' || st.dash ? ' stroke-dasharray="6 5"' : ''}${k === 'arrow' ? ' marker-end="url(#pah)"' : ''} stroke-linecap="round"/>`; if (w[4]) { const mx = (X(a) + X(c)) / 2, my = (Y(b) + Y(d)) / 2, L = Math.hypot(X(c) - X(a), Y(d) - Y(b)) || 1, nx = -(Y(d) - Y(b)) / L, ny = (X(c) - X(a)) / L; top += `<text x="${r1(mx + nx * 13)}" y="${r1(my + ny * 13 + 4)}" class="pt" text-anchor="middle">${esc(w.slice(4).join(' '))}</text>`; }
      } else if (k === 'vline') { g += `<line x1="${r1(X(+w[0]))}" y1="${padT}" x2="${r1(X(+w[0]))}" y2="${padT + ih}" stroke="${st.col || '#66877a'}" stroke-width="${st.solid ? 2.2 : 1.6}"${st.solid ? '' : ' stroke-dasharray="6 5"'}/>`;
      } else if (k === 'hline') { g += `<line x1="${padL}" y1="${r1(Y(+w[0]))}" x2="${padL + iw}" y2="${r1(Y(+w[0]))}" stroke="${st.col || '#66877a'}" stroke-width="${st.solid ? 2.2 : 1.6}"${st.solid ? '' : ' stroke-dasharray="6 5"'}/>`;
      } else if (k === 'poly') { const v = w.map(Number).filter(x => !isNaN(x)); let pts = ''; for (let i = 0; i + 1 < v.length; i += 2) pts += r1(X(v[i])) + ',' + r1(Y(v[i + 1])) + ' '; g += `<polygon points="${pts.trim()}" fill="${st.fill ? col : 'none'}" fill-opacity=".14" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"${da}/>`;
      } else if (k === 'bar') { const [x, bw, bh] = nums(w, 3); g += `<rect x="${r1(X(x))}" y="${r1(Y(Math.max(0, bh)))}" width="${r1(bw * sxk)}" height="${r1(Math.abs(bh) * syk)}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="1.8"/>`; ci--; 
      } else if (k === 'circle') { const [a, b, r] = nums(w, 3); g += `<ellipse cx="${r1(X(a))}" cy="${r1(Y(b))}" rx="${r1(r * sxk)}" ry="${r1(r * syk)}" fill="${st.fill ? col : 'none'}" fill-opacity=".12" stroke="${col}" stroke-width="2.2"${da}/>`;
      } else if (k === 'arc') { const [a, b, r, t0, t1] = nums(w, 5), A = t0 * Math.PI / 180, B = t1 * Math.PI / 180, big = Math.abs(t1 - t0) > 180 ? 1 : 0; g += `<path d="M${r1(X(a + r * Math.cos(A)))} ${r1(Y(b + r * Math.sin(A)))}A${r1(r * sxk)} ${r1(r * syk)} 0 ${big} ${t1 > t0 ? 0 : 1} ${r1(X(a + r * Math.cos(B)))} ${r1(Y(b + r * Math.sin(B)))}" fill="none" stroke="${st.col || COL[1]}" stroke-width="2"${da}/>`;
      } else if (k === 'ang' || k === 'right') { // the angle at B between BA and BC
        const [ax, ay, bx, by, cx, cy] = nums(w, 6), u = [X(ax) - X(bx), Y(ay) - Y(by)], v = [X(cx) - X(bx), Y(cy) - Y(by)], lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1, R = k === 'right' ? 13 : 24, px = X(bx), py = Y(by), u1 = [u[0] / lu, u[1] / lu], v1 = [v[0] / lv, v[1] / lv];
        if (k === 'right') g += `<path d="M${r1(px + u1[0] * R)} ${r1(py + u1[1] * R)}L${r1(px + (u1[0] + v1[0]) * R)} ${r1(py + (u1[1] + v1[1]) * R)}L${r1(px + v1[0] * R)} ${r1(py + v1[1] * R)}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
        else { const cross = u1[0] * v1[1] - u1[1] * v1[0]; g += `<path d="M${r1(px + u1[0] * R)} ${r1(py + u1[1] * R)}A${R} ${R} 0 0 ${cross > 0 ? 1 : 0} ${r1(px + v1[0] * R)} ${r1(py + v1[1] * R)}" fill="none" stroke="${COL[1]}" stroke-width="2"/>`; const bl = Math.hypot(u1[0] + v1[0], u1[1] + v1[1]) || 1, t = w.slice(6).join(' '); if (t) top += `<text x="${r1(px + (u1[0] + v1[0]) / bl * (R + 15))}" y="${r1(py + (u1[1] + v1[1]) / bl * (R + 15) + 4)}" class="pt po" text-anchor="middle">${esc(t)}</text>`; }
      } else if (k === 'pt' || k === 'opt') { const [a, b] = nums(w, 2); top += `<circle cx="${r1(X(a))}" cy="${r1(Y(b))}" r="4.4" fill="${k === 'opt' ? '#fff' : (st.col || INK)}" stroke="${st.col || INK}" stroke-width="2"/>`; if (w[2]) top += `<text x="${r1(X(a)) + 8}" y="${r1(Y(b)) - 8}" class="pt">${esc(w.slice(2).join(' '))}</text>`;
      } else if (k === 'lab') { const [a, b] = nums(w, 2); top += `<text x="${r1(X(a))}" y="${r1(Y(b)) + 4}" class="pt${st.col ? '' : ''}" text-anchor="middle"${st.col ? ` fill="${st.col}"` : ''}>${esc(w.slice(2).join(' '))}</text>`;
      } else if (k === 'tick') { const [a, b] = nums(w, 2); top += `<line x1="${r1(X(a))}" y1="${r1(Y(b)) - 5}" x2="${r1(X(a))}" y2="${r1(Y(b)) + 5}" stroke="${INK}" stroke-width="1.6"/>`; if (w[2]) top += `<text x="${r1(X(a))}" y="${r1(Y(b)) + 20}" class="pn" text-anchor="middle">${esc(w.slice(2).join(' '))}</text>`; }
    }
    const uid = 'pc' + (svg.n = (svg.n || 0) + 1);
    return `<figure class="plot"><svg viewBox="0 0 ${W} ${Ht}" role="img" aria-label="${esc(cap || 'Diagram')}"><defs><clipPath id="${uid}"><rect x="${padL}" y="${padT}" width="${iw}" height="${ih}"/></clipPath><marker id="pah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 9 5 0 9z" fill="${INK}"/></marker></defs>${g.replace(/url\(#pc\)/g, `url(#${uid})`)}${top}</svg>${cap ? `<figcaption>${window.GC ? GC.inline(cap) : esc(cap)}</figcaption>` : ''}</figure>`;
  }
  window.Plot = { svg };
})();
