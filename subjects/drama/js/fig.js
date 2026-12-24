/* Fresh Drama: diagrams and simulations (DramaFig).
   A lesson places one with "!fig <id>" in its notes. The figures live in js/figs/<file>.js, one file per stage
   (el, pf, de, sc, dv, ex), and each is loaded only when a figure from it comes near the screen.
   A figure file calls DramaFig.def(id, { t: title, k: 'sim' | 'dia', c: caption (what it shows, what to try), h: height, draw(f) }).
   Ids start with the file's name (de-light, el-prox). A file must not touch the page when it is loaded (build.mjs reads the titles in Node), only inside draw.
   draw(f) gets a drawing kit on an SVG 640 units wide (f.W) and f.H high:
     shapes   f.g(a,p) f.path(d,a,p) f.line(x1,y1,x2,y2,a,p) f.rect(x,y,w,h,a,p) f.circle(x,y,r,a,p) f.poly(pts,a,p) f.text(x,y,s,a,p)
              (a: attributes, plus al: 'start'|'middle'|'end', cls: 'sm'|'lg'|'b'|'mute'|'w'; s may hold \n; p: parent group)
              f.arrow(x1,y1,x2,y2,a,p) f.arrowPath(d,a,p) f.smooth(pts, closed) gives a path through the points
     labels   f.label(x,y,text,{at:[lx,ly], al, d:'what it means'}): tap shows d under the figure; "Hide labels" turns them into a quiz
     controls f.slider({l,min,max,step,v,u,fmt,on}) f.choice({l,o:[..],v,on}) f.btn(text,on) f.steps([..],on) f.drag(el,{on,x,y,key})
     output   f.out(html) writes the live line under the figure
     people   f.room(floorY, stage letter) an empty stage; f.scene(g, k => k.man(x, {…})) draws people and set with the kit of js/scenes.js
     motion   f.loop(fn(t,dt)): runs only while the figure is on screen, with Pause; still for reduced motion until Play is pressed
     helpers  f.C (colours) f.clamp f.lerp f.fx(n,dp) f.rand(seed) f.clear(g) f.set(el,a) f.pt(evt) f.done(fn) (run on leaving)
   Text stays readable on phones: the kit makes it larger when the figure is drawn small (up to about 1.9 times, never under 12 px), so leave room, and it slides words back in when they would run off the edge. */
(function (root) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', W = 640, DEFS = {};
  const C = {
    ink: '#2a1b31', ink2: '#54445b', ink3: '#75667b', line: 'rgba(42,27,49,.22)', faint: 'rgba(42,27,49,.08)', paper: '#fffcfd',
    floor: '#d9b98f', floor2: '#b98f62', wall: '#eadfeb', house: '#241a2b', house2: '#35273e', seat: '#a4465a', seat2: '#6f2f45',
    plum: '#6b2f86', rose: '#8a3a5c', amber: '#f0a63a', sun: '#f09a2e', teal: '#1f6f7a', leaf: '#4a6b2a', blue: '#3f6fb0', clay: '#a8501f',
    good: '#16935a', bad: '#cf4338', grey: '#a59aa9', coat: '#3f7a4f', skin: '#c98f6b'
  };
  const RM = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const V = '3';
  function def(id, spec) { if (DEFS[id] && typeof document !== 'undefined') console.warn('DramaFig: two figures called', id); spec.id = id; DEFS[id] = spec; }
  function fileOf(lesson) { return { e: 'el', p: 'pf', d: 'de', s: 'sc', v: 'dv', x: 'ex' }[lesson[0]] || ''; }
  if (typeof document === 'undefined') { root.DramaFig = { def, DEFS, fileOf, C }; return; }

  /* ---------- loading ---------- */
  const loaded = {};
  function load(file) {
    if (!loaded[file]) loaded[file] = new Promise(ok => { const el = document.createElement('script'); el.src = `js/figs/${file}.js?v=${V}`; el.onload = () => ok(true); el.onerror = () => { delete loaded[file]; ok(false); }; document.head.appendChild(el); });
    return loaded[file];
  }

  /* ---------- one ticker for every running animation ---------- */
  const running = new Set(); let raf = 0, last = 0;
  function tick(now) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; raf = 0;
    running.forEach(a => { if (a.on && a.seen && !document.hidden) { a.t += dt; try { a.fn(a.t, dt); } catch (e) { console.error('DramaFig loop', e); a.on = false; } } });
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
  function mount(holder) {
    const id = holder.dataset.fig, spec = DEFS[id];
    if (!spec) { holder.innerHTML = `<p class="gfig-miss">This diagram did not load.</p>`; return () => { }; }
    const H = spec.h || 360, n = ++uid, stops = [], labels = [];
    holder.classList.toggle('is-sim', spec.k === 'sim');
    holder.innerHTML = `<figcaption class="gfig-head"><span class="gfig-kind">${spec.k === 'sim' ? 'Tool' : 'Diagram'}</span><b>${esc(spec.t)}</b><span class="gfig-tools"></span></figcaption>
      <div class="gfig-stage"></div><div class="gfig-ctl"></div><p class="gfig-out" aria-live="polite"></p>${spec.c ? `<p class="gfig-cap">${spec.c}</p>` : ''}`;
    const stage = holder.querySelector('.gfig-stage'), ctl = holder.querySelector('.gfig-ctl'), outEl = holder.querySelector('.gfig-out'), tools = holder.querySelector('.gfig-tools');
    const svg = set(document.createElementNS(NS, 'svg'), { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': spec.t + (spec.c ? '. ' + spec.c.replace(/<[^>]+>/g, '') : '') });
    stage.appendChild(svg);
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
      W, H, C, svg, defs, set, clamp, lerp, fx, rand, smooth, esc, RM,
      g: (a, p) => mk('g', a, p),
      path: (d, a, p) => shape('path', { d }, a, p),
      line: (x1, y1, x2, y2, a, p) => shape('line', { x1, y1, x2, y2 }, a, p),
      rect: (x, y, w, h, a, p) => shape('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h) }, a, p),
      circle: (x, y, r, a, p) => shape('circle', { cx: x, cy: y, r }, a, p),
      poly: (pts, a, p) => shape('polygon', { points: pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ') }, a, p),
      polyline: (pts, a, p) => shape('polyline', { points: pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ') }, a, p),
      text(x, y, s, a, p) {
        const t = mk('text', Object.assign({ x, y }, a, { cls: a && a.cls ? 't ' + a.cls : 't' }), p);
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
      // people and sets drawn with the kit of js/scenes.js (window.DramaScene): f.room(floorY, stage letter), f.scene(group, k => k.man(x, {pose, y, …}))
      room(y, hue) { const g = mk('g'); if (root.DramaScene) g.innerHTML = root.DramaScene.room(W, H, y, hue); return g; },
      scene(g, fn) { if (root.DramaScene) g.innerHTML = root.DramaScene.part(fn); return g; },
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
      slider(o) {
        const fmt = o.fmt || (v => fx(v, (String(o.step || 1).split('.')[1] || '').length) + (o.u ? ' ' + o.u : ''));
        const w = document.createElement('label'); w.className = 'gfig-sl';
        w.innerHTML = `<span>${esc(o.l)} <b></b></span><input type="range" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.v}">`;
        ctl.appendChild(w);
        const inp = w.querySelector('input'), val = w.querySelector('b');
        const show = () => { val.textContent = fmt(+inp.value); };
        inp.addEventListener('input', () => { show(); outLocked = false; if (o.on) o.on(+inp.value); });
        show();
        return { get: () => +inp.value, set(v) { inp.value = v; show(); if (o.on) o.on(+inp.value); }, el: inp };
      },
      choice(o) {
        const w = document.createElement('div'); w.className = 'gfig-ch'; w.setAttribute('role', 'group'); if (o.l) w.setAttribute('aria-label', o.l);
        w.innerHTML = (o.l ? `<span>${esc(o.l)}</span>` : '') + o.o.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === (o.v || 0)}">${esc(x)}</button>`).join('');
        ctl.appendChild(w); let cur = o.v || 0;
        const pick = (i, quiet) => { cur = i; w.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i))); outLocked = false; if (o.on && !quiet) o.on(i); };
        w.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
        return { get: () => cur, set: (i) => pick(i), el: w };
      },
      btn(text, on) { const b = document.createElement('button'); b.type = 'button'; b.className = 'gfig-btn'; b.textContent = text; b.addEventListener('click', () => { outLocked = false; on(b); }); ctl.appendChild(b); return b; },
      steps(list, on) {
        const w = document.createElement('div'); w.className = 'gfig-steps';
        w.innerHTML = `<button type="button" data-d="-1" aria-label="Previous stage">‹</button><span class="gfig-dots">${list.map((x, i) => `<i data-i="${i}" title="${esc(typeof x === 'string' ? x : x[0])}"></i>`).join('')}</span><span class="gfig-sn"></span><button type="button" data-d="1" aria-label="Next stage">›</button>`;
        ctl.appendChild(w); let cur = 0;
        const go = i => {
          cur = clamp(i, 0, list.length - 1); outLocked = false;
          w.querySelectorAll('.gfig-dots i').forEach((d, k) => d.classList.toggle('on', k <= cur));
          w.querySelector('.gfig-sn').textContent = `Stage ${cur + 1} of ${list.length}`;
          w.querySelector('[data-d="-1"]').disabled = cur === 0; w.querySelector('[data-d="1"]').disabled = cur === list.length - 1;
          const item = list[cur]; f.out(typeof item === 'string' ? item : `<b>${esc(item[0])}</b> ${item[1]}`); if (on) on(cur);
        };
        w.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(cur + +b.dataset.d); const d = e.target.closest('.gfig-dots i'); if (d) go(+d.dataset.i); });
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
        const b = document.createElement('button'); b.type = 'button'; b.className = 'gfig-tool';
        const paint = () => { b.textContent = a.on ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', String(!a.on)); };
        b.addEventListener('click', () => { a.on = !a.on; paint(); wake(); }); tools.appendChild(b); paint();
        const io = new IntersectionObserver(es => { a.seen = es[es.length - 1].isIntersecting; if (a.seen) wake(); }, { threshold: 0.05 });
        io.observe(svg); stops.push(() => io.disconnect());
        try { fn(0, 0); } catch (e) { console.error('DramaFig loop', e); }
        return { play() { a.on = true; paint(); wake(); }, pause() { a.on = false; paint(); }, get on() { return a.on; }, reset() { a.t = 0; } };
      }
    };
    try { spec.draw(f); }
    catch (e) { console.error('DramaFig: ' + id, e); stops.forEach(s => { try { s(); } catch (x) { } }); holder.innerHTML = `<p class="gfig-miss">This diagram did not load.</p>`; return () => { }; }
    if (labels.length) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'gfig-tool'; b.textContent = 'Hide labels'; b.setAttribute('aria-pressed', 'false');
      b.title = 'Test yourself: the labels become question marks; tap one to see it';
      b.addEventListener('click', () => {
        const q = holder.classList.toggle('quiz'); b.textContent = q ? 'Show labels' : 'Hide labels'; b.setAttribute('aria-pressed', String(q)); outLocked = false;
        labels.forEach(L => { L.g.classList.remove('shown', 'is-on'); f.say(L.tx, q ? '?' : L.text); });
        f.out(q ? 'Name each part, then tap its question mark to check.' : '');
      });
      tools.insertBefore(b, tools.firstChild);
      if (!outEl.innerHTML && labels.some(L => L.d)) outEl.innerHTML = '<span class="gfig-hint">Tap a label to see what it means.</span>';
    }
    if (spec.k === 'sim') {
      const r = document.createElement('button'); r.type = 'button'; r.className = 'gfig-tool'; r.textContent = 'Reset';
      r.addEventListener('click', () => { stops.splice(0).forEach(s => { try { s(); } catch (x) { } }); holder.classList.remove('quiz'); const d = mount(holder); holder._stop = d; });
      tools.appendChild(r);
    }
    /* text stays at least 12 px on a phone, and no words run off the edge of the picture */
    const keepIn = () => {
      const b = svg.getBoundingClientRect(), s = b.width / W; if (!s) return;
      const T = [...svg.querySelectorAll('text')]; T.forEach(t => { if (t._dx) { t.style.translate = ''; t._dx = 0; } });
      T.map(t => { const r = t.getBoundingClientRect(); return !r.width || r.right < b.left || r.left > b.right || r.width > b.width ? 0 : r.left < b.left + 3 ? b.left + 4 - r.left : r.right > b.right - 3 ? b.right - 4 - r.right : 0; })
        .forEach((d, i) => { if (d) { T[i]._dx = d / s; T[i].style.translate = (d / s).toFixed(1) + 'px'; } });
    };
    const fit = () => { const w = svg.clientWidth || W, s = w / W; svg.style.setProperty('--k', clamp(12.1 / (14.5 * s), 1, 1.7).toFixed(3)); svg.style.setProperty('--ks', clamp(12.05 / (12.5 * s), 1, 1.95).toFixed(3)); keepIn(); };
    fit(); ctl.addEventListener('input', keepIn); ctl.addEventListener('click', keepIn);
    let ro = null; if (root.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(stage); stops.push(() => { ro.disconnect(); ctl.removeEventListener('input', keepIn); ctl.removeEventListener('click', keepIn); }); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (svg.isConnected) keepIn(); });
    const stop = () => { stops.splice(0).forEach(s => { try { s(); } catch (x) { } }); };
    return stop;
  }

  /* ---------- every figure on a page, each drawn when it comes near the screen ---------- */
  function mountAll(scope) {
    const hs = [...scope.querySelectorAll('.gfig[data-fig]')], live = [];
    if (!hs.length) return () => { };
    const go = h => {
      if (h._go) return; h._go = true;
      load(h.dataset.file).then(ok => {
        if (!h.isConnected) return;
        if (!ok) { h.innerHTML = '<p class="gfig-miss">This diagram did not load. Check your connection and open the page again.</p>'; return; }
        h._stop = mount(h); live.push(h);
      });
    };
    let io = null;
    if (root.IntersectionObserver) { io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); go(e.target); } }), { rootMargin: '700px 0px' }); hs.forEach(h => io.observe(h)); }
    else hs.forEach(go);
    return () => { if (io) io.disconnect(); live.forEach(h => { if (h._stop) h._stop(); }); };
  }

  root.DramaFig = { def, DEFS, fileOf, C, mountAll, load };
})(typeof window !== 'undefined' ? window : globalThis);
