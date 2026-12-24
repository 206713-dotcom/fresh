/* Fresh figures: the diagrams and simulations placed in lessons across the subject sites (asked for by Linze, December 2026).
   The kit began as Geography's (subjects/geography/js/fig.js), which keeps its own; this one is shared by every other site.
   A subject's figures are in figs/<subject>.js, loaded only when one comes near the screen. place.js puts them in the lessons.

   FreshFig.def(id, { t: title, k: 'sim' | 'dia', c: caption, h: height, at: [[lesson address, heading, options], …], draw(f) })
     Ids start with the subject's short code (hi-reichstag). A file must not touch the page when it is loaded, only inside draw.
     at: where it goes. The lesson's address (the part after #; longer addresses under it count too) and words from the heading it
         sits under. Options: sel (a CSS selector, in place of a heading; the figure goes after that element).
     h: the height of the SVG, which is 480 wide (f.W). Leave h out for a figure made of HTML: draw into f.box, with f.el(tag, class, html, parent).
   draw(f) gets:
     shapes   f.g(a,p) f.path(d,a,p) f.line(x1,y1,x2,y2,a,p) f.rect(x,y,w,h,a,p) f.circle(x,y,r,a,p) f.poly(pts,a,p) f.polyline f.text(x,y,s,a,p)
              (a: attributes, plus al: 'start'|'middle'|'end', cls: 'sm'|'lg'|'b'|'mute'|'w'; s may hold \n; p: parent group)
              f.arrow(x1,y1,x2,y2,a,p) f.arrowPath(d,a,p) f.smooth(pts, closed) f.tile(x,y,w,h,words,{fill,stroke,ink}) f.graph({…}) f.say(text, words)
     labels   f.label(x,y,text,{at:[lx,ly], al, d:'what it means'}): tap shows d under the figure; "Hide labels" turns them into a quiz
     controls f.slider({l,min,max,step,v,u,fmt,on}) f.choice({l,o:[..],v,on}) f.btn(text,on) f.steps([..],on) f.drag(el,{on,x,y,key})
     words    f.order({items: [{w, en, why}]}) tiles into a line, f.find({text: '… [[0:words]] …', qs: [{q, a, why}]}) tap the evidence, f.grow({q, parts: [[label, words, what it adds]]}) an answer
              built up, f.match({pairs: [[left, right, why]]}), f.sorter({g: [groups], items: [[card, group number, why]]}), f.cards({g, items, view}) the same with a drawing that answers and f.trace([lines of code], [[line, {variables}, output, what happens]]), for figures without h
     output   f.out(html) writes the line under the figure
     motion   f.loop(fn(t,dt)): runs only while the figure is on screen, with Pause; still for reduced motion until Play is pressed
     helpers  f.C (colours) f.clamp f.lerp f.fx(n,dp) f.rand(seed) f.clear(g) f.set(el,a) f.pt(evt) f.done(fn) (run on leaving)
   Text is about 13 px on every screen, so on a phone 480 units hold about 48 letters: keep words in the drawing few.
   After changing a figure run `node figs/build.mjs` and `node --test tests/figs.test.mjs`, and raise V in place.js. */
(function (root) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', W = 480, DEFS = {};
  const C = {
    ink: '#1d2530', ink2: '#465261', ink3: '#6d7885', line: '#c9d0d8', faint: '#eceff3', paper: '#ffffff', soft: '#f5f7fa',
    blue: '#2f6fc4', blueL: '#dce9f9', red: '#c8443a', redL: '#f9e0dd', green: '#2c8a57', greenL: '#dbf0e4', gold: '#c98a12', goldL: '#fbeecb',
    violet: '#7356c4', violetL: '#e8e1f8', teal: '#1f8490', tealL: '#d6eef0', orange: '#d9702b', orangeL: '#fce5d6', grey: '#98a2ad', greyL: '#e3e7ec', brown: '#8a6440'
  };
  const RM = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const SUBJ = {   // the subjects, their names and accent colours
    history: ['History', '#8a4b22'], sociology: ['Sociology', '#2f7d4f'], english: ['English Language', '#8c3f5d'], literature: ['English Literature', '#7a4a9c'], mandarin: ['Mandarin', '#c03a2b'],
    ielts: ['IELTS', '#0f6f73'], cs: ['Computer Science', '#1f5fae'], python: ['Python', '#2b62c9'], sat: ['SAT', '#2d5bb8'], coordsci: ['Coordinated Science', '#1c7c6c'], pe: ['PE', '#3f6b45'],
    music: ['Music', '#8a5a14'], dtg: ['DT Graphics', '#2459d6'], dt: ['Design & Technology', '#1f6fd1'], business: ['Business', '#2f7a55'], biology: ['Biology', '#2f7d4f']
  };
  function def(id, spec) { if (DEFS[id] && typeof document !== 'undefined') console.warn('FreshFig: two figures called', id); spec.id = id; DEFS[id] = spec; }
  if (typeof document === 'undefined') { root.FreshFig = { def, DEFS, SUBJ, C }; return; }

  /* ---------- loading: the figures of one subject (figs/<subject>.js), next to this file ---------- */
  const HERE = new URL('.', document.currentScript.src), V = new URL(document.currentScript.src).searchParams.get('v') || '1';
  const loaded = {};
  function load(file) {
    if (!loaded[file]) loaded[file] = new Promise(ok => { const el = document.createElement('script'); el.src = new URL(`${file}.js?v=${V}`, HERE).href; el.onload = () => ok(true); el.onerror = () => { delete loaded[file]; el.remove(); ok(false); }; document.head.appendChild(el); });
    return loaded[file];
  }

  /* ---------- one ticker for every running animation ---------- */
  const running = new Set(); let raf = 0, last = 0;
  function tick(now) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; raf = 0;
    running.forEach(a => { if (a.on && a.seen && !document.hidden) { a.t += dt; try { a.fn(a.t, dt); } catch (e) { console.error('FreshFig loop', e); a.on = false; } } });
    if ([...running].some(a => a.on && a.seen)) raf = requestAnimationFrame(tick); else last = 0;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  document.addEventListener('visibilitychange', () => { last = 0; if (!document.hidden) wake(); });

  /* ---------- small things ---------- */
  function set(e, a) {
    for (const k in a) {
      const v = a[k]; if (k === 'al') { e.setAttribute('text-anchor', v); continue; }
      if (k === 'cls') { e.setAttribute('class', v); continue; }
      if (k === 'text') { e.textContent = v; continue; }
      if (v == null || v === false) e.removeAttribute(k); else e.setAttribute(k, v);
    }
    return e;
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  function fx(n, dp) { if (!isFinite(n)) return '–'; const s = (+n).toFixed(dp || 0), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.').replace('-', '−'); }
  function rand(seed) { let a = (seed || 1) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function smooth(P, closed) {
    if (!P.length) return '';
    if (P.length < 3) return 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    const n = P.length, at = i => closed ? P[(i + n) % n] : P[clamp(i, 0, n - 1)];
    let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let uid = 0;

  /* ---------- mounting one figure ---------- */
  function mount(host) {
    const id = host.dataset.fig, spec = DEFS[id];
    // a shadow root keeps each site's own styles out of the figure, so it looks the same everywhere
    const sh = host.shadowRoot || host.attachShadow({ mode: 'open' });
    sh.innerHTML = `<link rel="stylesheet" href="${new URL('fig.css?v=' + V, HERE).href}"><figure class="ffg"></figure>`;
    const holder = sh.querySelector('figure');
    if (!spec) { holder.innerHTML = '<p class="ffg-miss">This diagram did not load.</p>'; return () => { }; }
    const H = spec.h || 0, n = ++uid, stops = [], labels = [];
    if (SUBJ[spec.s]) { holder.style.setProperty('--accent', `var(--fresh-fig-accent, ${SUBJ[spec.s][1]})`); holder.style.setProperty('--tint', `var(--fresh-fig-tint, ${SUBJ[spec.s][1]}1c)`); }
    if (spec.s === 'mandarin') holder.style.setProperty('--font', "system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans', sans-serif");   // Jost draws the pinyin letters ā ī ō wrongly
    holder.classList.toggle('is-sim', spec.k === 'sim');
    holder.innerHTML = `<figcaption class="ffg-head"><span class="ffg-kind">${spec.k === 'sim' ? 'Try it' : 'Diagram'}</span><b>${esc(spec.t)}</b><span class="ffg-tools"></span></figcaption>
      <div class="ffg-stage"></div><div class="ffg-ctl"></div><p class="ffg-out" aria-live="polite"></p>${spec.c ? `<p class="ffg-cap">${spec.c}</p>` : ''}`;
    const stage = holder.querySelector('.ffg-stage'), ctl = holder.querySelector('.ffg-ctl'), outEl = holder.querySelector('.ffg-out'), tools = holder.querySelector('.ffg-tools');
    const svg = set(document.createElementNS(NS, 'svg'), { viewBox: `0 0 ${W} ${H || 10}`, role: spec.k === 'sim' ? 'group' : 'img', 'aria-label': spec.t + (spec.c ? '. ' + spec.c.replace(/<[^>]+>/g, '') : '') });
    if (H) stage.appendChild(svg);
    const box = document.createElement('div'); box.className = 'ffg-html'; if (!H) { stage.classList.add('is-html'); stage.appendChild(box); }
    const defs = set(document.createElementNS(NS, 'defs'), {}); svg.appendChild(defs);
    const marks = {};
    function marker(col) {
      if (marks[col]) return marks[col];
      const mid = `ga${n}-${Object.keys(marks).length}`;
      const m = set(document.createElementNS(NS, 'marker'), { id: mid, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' });
      m.setAttribute('markerWidth', 11); m.setAttribute('markerHeight', 11);
      const p = document.createElementNS(NS, 'path'); set(p, { d: 'M1 1.2 9 5 1 8.8z', fill: col }); m.appendChild(p); defs.appendChild(m);
      return (marks[col] = `url(#${mid})`);
    }
    const mk = (tag, a, p) => { const e = document.createElementNS(NS, tag); if (a) set(e, a); (p || svg).appendChild(e); return e; };
    const base = { stroke: C.ink, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    const shape = (tag, geo, a, p) => mk(tag, Object.assign({}, base, a ? {} : {}, geo, a), p);
    let outLocked = false;
    const f = {
      W, H, C, svg, defs, box, stage, ctl, set, clamp, lerp, fx, rand, smooth, esc, RM,
      g: (a, p) => mk('g', a, p),
      path: (d, a, p) => shape('path', { d }, a, p),
      line: (x1, y1, x2, y2, a, p) => shape('line', { x1, y1, x2, y2 }, a, p),
      rect: (x, y, w, h, a, p) => shape('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h) }, a, p),
      circle: (x, y, r, a, p) => shape('circle', { cx: x, cy: y, r }, a, p),
      poly: (pts, a, p) => shape('polygon', { points: pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ') }, a, p),
      polyline: (pts, a, p) => shape('polyline', { points: pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ') }, a, p),
      text(x, y, s, a, p) {
        const t = mk('text', Object.assign({ x, y, cls: 't' }, a, a && a.cls ? { cls: 't ' + a.cls } : {}), p);
        if (a && a.fill) t.style.fill = a.fill;   // the page's text colour would otherwise win over the attribute
        f.say(t, s); return t;
      },
      say(t, s) {   // change a text's words (keeps its lines)
        const lines = String(s).split('\n'); t.textContent = '';
        if (lines.length === 1) { t.textContent = lines[0]; return t; }
        const x = t.getAttribute('x');
        lines.forEach((L, i) => { const sp = document.createElementNS(NS, 'tspan'); set(sp, { x, dy: i ? '1.15em' : 0 }); sp.textContent = L; t.appendChild(sp); });
        return t;
      },
      arrow(x1, y1, x2, y2, a, p) { const col = (a && a.stroke) || C.ink; return shape('line', { x1, y1, x2, y2, 'marker-end': marker(col) }, a, p); },
      arrowPath(d, a, p) { const col = (a && a.stroke) || C.ink; return shape('path', { d, 'marker-end': marker(col) }, a, p); },
      marker,
      /* a graph: axes with labels, then g.X(v) g.Y(v) turn values into places and g.line(points) draws a curve */
      graph(o, p) {
        const g = mk('g', {}, p), { x, y, w, h, x0 = 0, x1, y0 = 0, y1 } = o;
        const X = v => x + (v - x0) / (x1 - x0) * w, Y = v => y + h - (v - y0) / (y1 - y0) * h;
        (o.yt || []).forEach(v => { shape('line', { x1: x, x2: x + w, y1: Y(v), y2: Y(v) }, { stroke: C.faint, 'stroke-width': 1 }, g); f.text(x - 6, Y(v) + 4.5, o.yf ? o.yf(v) : fx(v), { al: 'end', cls: 'sm mute' }, g); });
        (o.xt || []).forEach(v => f.text(X(v), y + h + 18, o.xf ? o.xf(v) : String(v), { al: 'middle', cls: 'sm mute' }, g));
        shape('path', { d: `M${x} ${y}V${y + h}H${x + w}` }, { stroke: C.ink2 }, g);
        if (o.yl) f.text(x - (o.lx || 0), y - 15, o.yl, { cls: 'sm b' }, g);
        if (o.xl) f.text(x + w, y + h + 37, o.xl, { cls: 'sm b', al: 'end' }, g);
        const path = pts => pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('');
        return { g, X, Y, path, line: (pts, a, q) => shape('path', { d: path(pts) }, Object.assign({ 'stroke-width': 2.6 }, a), q || g) };
      },
      /* a rounded box with words in the middle (\n for a new line); returns {g, r, t} */
      tile(x, y, w, h, s, a, p) {
        a = a || {}; const g = mk('g', {}, p), r = shape('rect', { x, y, width: w, height: h, rx: a.rx == null ? 10 : a.rx }, { fill: a.fill || C.soft, stroke: a.stroke || C.line, 'stroke-width': a.sw || 1.4 }, g);
        const n = String(s).split('\n').length, t = f.text(x + w / 2, y + h / 2 + 5 - (n - 1) * 8.6, s, { al: 'middle', cls: a.cls || 'in', fill: a.ink }, g);
        return { g, r, t, say(v) { const m = String(v).split('\n').length; t.setAttribute('y', y + h / 2 + 5 - (m - 1) * 8.6); f.say(t, v); } };
      },
      el(tag, cls, html, p) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (p || box).appendChild(e); return e; },
      clear(g) { while (g.firstChild) g.removeChild(g.firstChild); return g; },
      pt(e) { const m = svg.getScreenCTM(); if (!m) return [0, 0]; const P = svg.createSVGPoint(); P.x = e.clientX; P.y = e.clientY; const q = P.matrixTransform(m.inverse()); return [q.x, q.y]; },
      out(html) { if (!outLocked) outEl.innerHTML = html || ''; },
      done(fn) { stops.push(fn); },
      label(x, y, text, o) {
        o = o || {}; const at = o.at || [x, y], al = o.al || (at[0] < x ? 'end' : at[0] > x ? 'start' : 'middle');
        const g = mk('g', { cls: 'gl' + (o.d ? ' has-d' : '') });
        if (at[0] !== x || at[1] !== y) {
          const dx = at[0] - x, dy = at[1] - y, len = Math.hypot(dx, dy) || 1, gap = 6;
          mk('line', { x1: x, y1: y, x2: at[0] - dx / len * gap, y2: at[1] - dy / len * gap, stroke: o.col || C.ink2, 'stroke-width': 1, 'stroke-dasharray': o.dash ? '3 3' : null }, g);
        }
        if (o.dot !== false) mk('circle', { cx: x, cy: y, r: 3, fill: o.col || C.ink, stroke: C.paper, 'stroke-width': 1.2 }, g);
        const tx = mk('text', { x: at[0], y: at[1] + (al === 'middle' ? (at[1] < y ? -4 : 14) : 4.5), al, cls: 't gl-t' + (o.cls ? ' ' + o.cls : '') }, g);
        f.say(tx, text);
        const L = { g, tx, text, d: o.d || '' }; labels.push(L);
        const show = () => {
          if (holder.classList.contains('quiz') && !g.classList.contains('shown')) { g.classList.add('shown'); f.say(tx, text); }
          outLocked = false; f.out(`<b>${esc(text.replace(/\n/g, ' '))}</b>${L.d ? ': ' + L.d : ''}`); outLocked = !!L.d;
          labels.forEach(l => l.g.classList.toggle('is-on', l === L));
        };
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', text.replace(/\n/g, ' '));
        g.addEventListener('click', show); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
        return g;
      },
      /* sort cards into groups: groups [name, …], items [[words, group number, why], …] */
      sorter(o) {
        let i = 0, right = 0; const q = f.el('div'), row = f.el('div', 'row gap'), done = f.el('div', 'two gap');
        const G = o.g.map((g, k) => { const d = f.el('div', 'card', `<b>${esc(g)}</b><div></div>`, done); d.hidden = true; return d.lastChild; });
        const B = o.g.map((g, k) => { const b = f.el('button', 'chip', esc(g), row); b.type = 'button'; b.addEventListener('click', () => pick(k)); return b; });
        const show = () => { const it = o.items[i]; q.innerHTML = it ? `<div class="lbl">Card ${i + 1} of ${o.items.length}</div><div class="${o.cls || 'big'}">${it[0]}</div>` : `<div class="big">${right} of ${o.items.length} first time.</div>`; row.style.display = it ? '' : 'none'; B.forEach(b => b.classList.remove('no')); fresh = true; };
        let fresh = true;
        function pick(k) { const it = o.items[i]; if (!it) return; if (k !== it[1]) { fresh = false; B[k].classList.add('no'); f.out(`<b>Not ${esc(o.g[k])}.</b> ${o.hint || 'Think again.'}`); return; } if (fresh) right++; G[k].parentNode.hidden = false; G[k].insertAdjacentHTML('beforeend', `<div class="dim">${it[0]}</div>`); f.out(`<b>Yes, ${esc(o.g[k])}.</b> ${it[2]}`); i++; show(); }
        show();
      },
      /* a sorter with a picture: view(box, item, done) draws the card, and again once it is answered. g and items as in sorter, and each item may hold more for the picture */
      cards(o) {
        let i = 0, right = 0, fresh = true, end = false; const n = f.el('div', 'lbl'), pic = f.el('div'), row = f.el('div', 'row gap');
        const B = o.g.map((g, k) => { const b = f.el('button', 'chip', g, row); b.type = 'button'; b.addEventListener('click', () => pick(k)); return b; });
        const nx = f.btn('Next card', () => { i++; end = i >= o.items.length; if (end) { i = 0; right = 0; } show(); });
        const show = () => { fresh = true; n.textContent = `Card ${i + 1} of ${o.items.length}`; o.view(pic, o.items[i], false, i); B.forEach(b => { b.className = 'chip'; b.disabled = false; }); nx.hidden = true; f.out(o.ask || ''); };
        function pick(k) {
          const it = o.items[i], g = b => b.replace(/<[^>]+>/g, '').trim(); if (k !== it[1]) { fresh = false; B[k].classList.add('no'); f.out(`<b>Not “${g(o.g[k])}”.</b> ${o.hint || 'Think again.'}`); return; }
          if (fresh) right++; B.forEach((b, j) => { b.className = 'chip' + (j === k ? ' ok' : ''); b.disabled = true; }); o.view(pic, it, true, i); const last = i === o.items.length - 1;
          f.out(`<b>Yes: ${g(o.g[k])}.</b> ${it[2]}${last ? ` <b>${right} of ${o.items.length} first time.</b>` : ''}`); nx.textContent = last ? 'Start again' : 'Next card'; nx.hidden = false;
        }
        show();
      },
      /* put tiles in order: items [{w: [tiles in the right order], en: 'what it should say', why, alt: [other right orders]}, …]; o.zh for Chinese, o.join between tiles */
      order(o) {
        let i = 0, got = []; const q = f.el('div'), line = f.el('div', 'row line gap'), bank = f.el('div', 'row gap'), join = o.join == null ? (o.zh ? '' : ' ') : o.join, z = o.zh ? ' zh' : '';
        const go = f.btn('Check', check), nx = f.btn('Next one', () => { i = (i + 1) % o.items.length; start(); });
        f.btn('Start again', start);
        function start() {
          got = []; const it = o.items[i], r = f.rand(i * 7 + it.w.length + 3), n = it.w.map((w, k) => k);
          for (let a = n.length - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1)); [n[a], n[b]] = [n[b], n[a]]; } if (n.every((v, k) => v === k)) n.reverse();
          q.innerHTML = `<div class="lbl">${o.items.length > 1 ? `${i + 1} of ${o.items.length}. ` : ''}${o.ask || 'Tap the tiles in order'}</div>${it.en ? `<div class="big">${it.en}</div>` : ''}`; nx.hidden = o.items.length < 2;
          bank.innerHTML = ''; n.forEach(k => { const b = f.el('button', 'chip' + z, esc(it.w[k]), bank); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', () => { got.push(k); b.hidden = true; paint(); if (got.length === it.w.length) check(); }); }); paint(); f.out('<span class="ffg-hint">Tap a tile in the line to take it back.</span>');
        }
        function paint() { line.innerHTML = got.length ? '' : '<span class="dim">Your line</span>'; got.forEach((k, at) => { const b = f.el('button', 'chip' + z, esc(o.items[i].w[k]), line); b.type = 'button'; b.addEventListener('click', () => { got.splice(at, 1); bank.querySelector(`[data-k="${k}"]`).hidden = false; paint(); }); }); go.disabled = got.length < o.items[i].w.length; }
        function check() {
          const it = o.items[i], me = got.map(k => it.w[k]), ways = [it.w, ...(it.alt || [])], hit = ways.find(w => w.join('|') === me.join('|')), best = ways.map(w => me.findIndex((x, k) => x !== w[k])).sort((a, b) => b - a)[0];
          [...line.children].forEach((b, k) => b.classList.add(hit || k < best ? 'ok' : 'no')); f.out(hit ? `<b>Yes.</b> ${it.why}` : `<b>Right as far as the green tiles.</b> ${it.hint || o.hint || 'Tap the first red tile to take it back.'}`);
        }
        start();
      },
      /* tap the words that answer a question: text with [[n:words]] marked, qs [{q, a: number or [numbers], why, no: {n: 'why not'}}, …] */
      find(o) {
        let i = 0; const q = f.el('div'), t = f.el('div', 'card gap ' + (o.cls || ''), o.text.replace(/\[\[(\d+):([^\]]*)\]\]/g, '<span role="button" tabindex="0" class="hit" data-n="$1">$2</span>'));
        const H = [...t.querySelectorAll('.hit')], nx = f.btn('Next question', () => { i = (i + 1) % o.qs.length; show(); });
        const ok = n => [].concat(o.qs[i].a).includes(n);
        function show() { H.forEach(h => h.classList.remove('ok', 'no')); q.innerHTML = `<div class="lbl">${o.qs.length > 1 ? `${i + 1} of ${o.qs.length}. ` : ''}Tap the words in the text</div><div class="big">${o.qs[i].q}</div>`; nx.hidden = o.qs.length < 2; f.out(''); }
        t.addEventListener('click', e => { const h = e.target.closest('.hit'); if (!h) return; const n = +h.dataset.n, Q = o.qs[i]; H.forEach(x => x.classList.remove('no')); if (ok(n)) { h.classList.add('ok'); f.out(`<b>Yes.</b> ${Q.why}`); } else { h.classList.add('no'); f.out(`<b>Not that part.</b> ${(Q.no || {})[n] || o.hint || 'Read the question again, then look for words that mean the same.'}`); } });
        t.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.hit')) { e.preventDefault(); e.target.click(); } });
        show();
      },
      /* an answer built a sentence at a time: parts [[label, words, what it adds], …]; o.q is the question, o.cls the look of the words */
      grow(o) {
        if (o.q) f.el('div', 'big', o.q); const box = f.el('div', 'card gap ' + (o.cls || ''));
        return f.steps(o.parts.map(x => [x[0] + '.', x[2]]), i => { box.innerHTML = o.parts.slice(0, i + 1).map((x, k) => o.tag ? `<span class="part p${k % 4}${k === i ? ' on' : ''}"><small>${x[0]}</small>${x[1]}</span>` : k === i ? `<mark>${x[1]}</mark>` : x[1]).join(o.join == null ? ' ' : o.join); if (o.on) o.on(i); });
      },
      /* pair the cards: pairs [[left, right, why], …] */
      match(o) {
        const n = o.pairs.length, top = f.el('div', 'pairs'), L = f.el('div', '', '', top), R = f.el('div', '', '', top), r = f.rand(n + (o.seed || 5)), m = o.pairs.map((x, k) => k); let on = null, done = 0;
        for (let go = 0; go < 60 && m.some((v, k) => v === k); go++) for (let a = n - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1)); [m[a], m[b]] = [m[b], m[a]]; }
        const mk1 = (k, side, p) => { const b = f.el('button', 'chip' + (o.zh && (o.zh === 3 || o.zh === side) ? ' zh' : ''), o.pairs[k][side - 1], p); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', () => side === 1 ? pick(b) : join(b)); return b; };
        const A = o.pairs.map((x, k) => mk1(k, 1, L)), B = m.map(k => mk1(k, 2, R));
        function pick(b) { if (b.classList.contains('ok')) return; A.forEach(x => x.classList.remove('on')); B.forEach(x => x.classList.remove('no')); b.classList.add('on'); on = b; f.out('Now tap its partner.'); }
        function join(b) { if (b.classList.contains('ok')) return; if (!on) { f.out('Tap a card on the left first.'); return; } B.forEach(x => x.classList.remove('no')); if (on.dataset.k === b.dataset.k) { on.classList.remove('on'); on.classList.add('ok'); b.classList.add('ok'); const w = o.pairs[+b.dataset.k][2]; on = null; done++; if (o.on) o.on(+b.dataset.k); f.out(`<b>Yes.</b> ${w}${done === n ? ' <b>All matched.</b>' : ''}`); } else { b.classList.add('no'); f.out(`<b>Not that one.</b> ${o.hint || 'Try another.'}`); } }
        f.out(o.ask || 'Tap a card on the left, then its partner on the right.');
      },
      /* run a program a line at a time: lines ['code', …], steps [[line number from 1, {name: value}, output so far, what happens], …] */
      trace(lines, steps) {
        const top = f.el('div', 'two'), pre = f.el('pre', '', lines.map(l => `<span>${esc(l) || ' '}</span>`).join(''), top), side = f.el('div', '', '', top), L = [...pre.children];
        return f.steps(steps.map(s => s[3]), i => {
          const [n, v, out] = steps[i]; L.forEach((l, k) => l.classList.toggle('on', k === n - 1)); const old = i ? steps[i - 1][1] : {};
          side.innerHTML = `<div class="lbl">Variables</div><table><tbody>${Object.keys(v).map(k => `<tr><th>${esc(k)}</th><td class="${old[k] !== v[k] ? 'on' : ''}">${esc(v[k])}</td></tr>`).join('') || '<tr><td class="dim">none yet</td></tr>'}</tbody></table><div class="lbl gap">Output</div><pre><span>${esc(out || ' ').replace(/\n/g, '</span><span>')}</span></pre>`;
        });
      },
      slider(o) {
        const fmt = o.fmt || (v => fx(v, (String(o.step || 1).split('.')[1] || '').length) + (o.u ? ('%°'.includes(o.u) ? '' : ' ') + o.u : ''));
        const w = document.createElement('label'); w.className = 'ffg-sl';
        w.innerHTML = `<span>${esc(o.l)} <b></b></span><input type="range" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.v}">`;
        ctl.appendChild(w);
        const inp = w.querySelector('input'), val = w.querySelector('b');
        const show = () => { val.textContent = fmt(+inp.value); };
        inp.addEventListener('input', () => { show(); outLocked = false; if (o.on) o.on(+inp.value); });
        show();
        return { get: () => +inp.value, set(v) { inp.value = v; show(); if (o.on) o.on(+inp.value); }, el: inp };
      },
      choice(o) {
        const w = document.createElement('div'); w.className = 'ffg-ch'; w.setAttribute('role', 'group'); if (o.l) w.setAttribute('aria-label', o.l);
        w.innerHTML = (o.l ? `<span>${esc(o.l)}</span>` : '') + o.o.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === (o.v || 0)}">${esc(x)}</button>`).join('');
        ctl.appendChild(w); let cur = o.v || 0;
        const pick = (i, quiet) => { cur = i; w.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i))); outLocked = false; if (o.on && !quiet) o.on(i); };
        w.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
        return { get: () => cur, set: (i) => pick(i), el: w };
      },
      btn(text, on) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ffg-btn'; b.textContent = text; b.addEventListener('click', () => { outLocked = false; on(b); }); ctl.appendChild(b); return b; },
      steps(list, on) {
        const w = document.createElement('div'); w.className = 'ffg-steps';
        w.innerHTML = `<button type="button" data-d="-1" aria-label="Previous stage">‹</button><span class="ffg-dots">${list.map((x, i) => `<i data-i="${i}" title="${esc(typeof x === 'string' ? x : x[0])}"></i>`).join('')}</span><span class="ffg-sn"></span><button type="button" data-d="1" aria-label="Next stage">›</button>`;
        ctl.appendChild(w); let cur = 0;
        const go = i => {
          cur = clamp(i, 0, list.length - 1); outLocked = false;
          w.querySelectorAll('.ffg-dots i').forEach((d, k) => d.classList.toggle('on', k <= cur));
          w.querySelector('.ffg-sn').textContent = `Stage ${cur + 1} of ${list.length}`;
          w.querySelector('[data-d="-1"]').disabled = cur === 0; w.querySelector('[data-d="1"]').disabled = cur === list.length - 1;
          const item = list[cur]; f.out(typeof item === 'string' ? item : `<b>${esc(item[0])}</b> ${item[1]}`); if (on) on(cur);
        };
        w.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(cur + +b.dataset.d); const d = e.target.closest('.ffg-dots i'); if (d) go(+d.dataset.i); });
        setTimeout(() => go(0), 0);
        return { go, get: () => cur };
      },
      drag(el, o) {
        el.classList.add('gdrag'); el.setAttribute('tabindex', '0'); el.setAttribute('role', 'slider'); if (o.label) el.setAttribute('aria-label', o.label);
        let down = false;
        const move = e => { if (!down) return; e.preventDefault(); const p = f.pt(e); outLocked = false; o.on(p[0], p[1]); };
        const up = () => { down = false; holder.classList.remove('dragging'); };
        el.addEventListener('pointerdown', e => { down = true; holder.classList.add('dragging'); try { el.setPointerCapture(e.pointerId); } catch (x) { } move(e); });
        el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
        el.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (k && o.key) { e.preventDefault(); outLocked = false; o.key(k[0], k[1]); } });
        return el;
      },
      loop(fn) {
        const a = { fn, t: 0, on: !RM, seen: false };
        running.add(a); stops.push(() => running.delete(a));
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ffg-tool';
        const paint = () => { b.textContent = a.on ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', String(!a.on)); };
        b.addEventListener('click', () => { a.on = !a.on; paint(); wake(); }); tools.appendChild(b); paint();
        const io = new IntersectionObserver(es => { a.seen = es[es.length - 1].isIntersecting; if (a.seen) wake(); }, { threshold: 0.05 });
        io.observe(svg); stops.push(() => io.disconnect());
        try { fn(0, 0); } catch (e) { console.error('FreshFig loop', e); }
        return { play() { a.on = true; paint(); wake(); }, pause() { a.on = false; paint(); }, get on() { return a.on; }, reset() { a.t = 0; } };
      }
    };
    try { spec.draw(f); }
    catch (e) { console.error('FreshFig: ' + id, e); stops.forEach(s => { try { s(); } catch (x) { } }); holder.innerHTML = `<p class="ffg-miss">This diagram did not load.</p>`; return () => { }; }
    if (labels.length) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ffg-tool'; b.textContent = 'Hide labels'; b.setAttribute('aria-pressed', 'false');
      b.title = 'Test yourself: the labels become question marks; tap one to see it';
      b.addEventListener('click', () => {
        const q = holder.classList.toggle('quiz'); b.textContent = q ? 'Show labels' : 'Hide labels'; b.setAttribute('aria-pressed', String(q)); outLocked = false;
        labels.forEach(L => { L.g.classList.remove('shown', 'is-on'); f.say(L.tx, q ? '?' : L.text); });
        f.out(q ? 'Name each part, then tap its question mark to check.' : '');
      });
      tools.insertBefore(b, tools.firstChild);
      if (!outEl.innerHTML && labels.some(L => L.d)) outEl.innerHTML = '<span class="ffg-hint">Tap a label to see what it means.</span>';
    }
    if (spec.k === 'sim') {
      const r = document.createElement('button'); r.type = 'button'; r.className = 'ffg-tool'; r.textContent = 'Reset';
      r.addEventListener('click', () => { stops.splice(0).forEach(s => { try { s(); } catch (x) { } }); host._stop = mount(host); });
      tools.appendChild(r);
    }
    /* text is about 13 px on every screen, and small text never under 12: the figure's own text size changes the other way as it is drawn larger or smaller */
    const old = spec.s === 'history';   // History's figures are laid out for the smaller size
    const fit = () => { const w = svg.clientWidth || W, s = w / W, k = clamp((13.4 + Math.max(0, w - 480) * .012) / (14.5 * s), .7, old ? 1.28 : 1.34); svg.style.setProperty('--k', k.toFixed(3)); svg.style.setProperty('--ki', (old ? 16 : clamp(12.1 / s, 16, 20)).toFixed(1) + 'px'); svg.style.setProperty('--ks', (old ? k : clamp(12.1 / (13.2 * s), k, 1.5)).toFixed(3)); };
    fit(); let ro = null; if (root.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(stage); stops.push(() => ro.disconnect()); }
    const stop = () => { stops.splice(0).forEach(s => { try { s(); } catch (x) { } }); };
    return stop;
  }

  /* ---------- one figure: drawn when it comes near the screen ---------- */
  /* on a dark screen (Literature and English have one) the figure is turned dark too: is the page behind it dark? Asked again when the theme changes, and once more after its colours have faded over */
  let ink1 = null;
  function behind(host) {
    if (!ink1) { const c = document.createElement('canvas'); c.width = c.height = 1; ink1 = c.getContext('2d', { willReadFrequently: true }); }   // reads any way of writing a colour
    for (let e = host.parentElement; e; e = e.parentElement) {
      ink1.clearRect(0, 0, 1, 1); ink1.fillStyle = getComputedStyle(e).backgroundColor; ink1.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ink1.getImageData(0, 0, 1, 1).data; if (a > 150) return r * .3 + g * .59 + b * .11 < 90;
    }
    return false;
  }
  const hosts = new Set(); let lights = 0;
  const light = () => { lights = 0; hosts.forEach(h => { if (h.isConnected) h.classList.toggle('is-dark', behind(h)); else hosts.delete(h); }); };
  new MutationObserver(() => { if (!lights) { lights = setTimeout(light, 300); setTimeout(light, 1500); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });

  function put(host, subject) {   // host: an empty element with data-fig; returns a function that stops it
    let io = null, dead = false;
    const go = () => load(subject).then(ok => { if (dead || !host.isConnected) return; if (!ok) { host.remove(); return; } host.style.minHeight = ''; if (DEFS[host.dataset.fig]) DEFS[host.dataset.fig].s = subject; host._stop = mount(host); hosts.add(host); light(); });
    if (root.IntersectionObserver) { io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '700px 0px' }); io.observe(host); } else go();
    return () => { dead = true; if (io) io.disconnect(); if (host._stop) host._stop(); };
  }

  root.FreshFig = { def, DEFS, SUBJ, C, put, load };
})(typeof window !== 'undefined' ? window : globalThis);
