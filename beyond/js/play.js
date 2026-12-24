/* Fresh Beyond: Play. Machines to play with, each with goals to reach. This file is the engine and the Play page; the machines
   are in js/play/<file>.js and load only when one comes near the screen. js/play-list.js says which is where
   (written by scripts/build-beyond-play.mjs: run it after adding or changing a machine).

   Play.def('name', {
     title, line            the title, and one sentence that says what to do
     at: ['ofm-3-2']        older lectures that show it first (new lectures place theirs with "!lab name")
     say(S)                 one or two sentences under the picture, from the state S
     ctl: {                 controls; their values sit in S under the same name
       v: ['Speed', 0, 10, .1, 5, x => x + ' m/s']      a slider: label, min, max, step, start, how to show it
       m: [['earth', 'Earth'], ['moon', 'Moon']]        a choice (the first one is on)
       on: true | 'label'                               see tick: { name: ['label', start] } for a tick box
       '!fire': 'Fire'                                  a button: calls act(S, 'fire')
     }
     tick: { trail: ['Show the trail', true] }
     init(S)                called at the start and by Start again; put your own state in S
     change(S, key)         after a control was moved
     hold(S)                [[id, x, y], …] what can be dragged, in the units of paint; drag(S, id, x, y), drop(S, id)
     tap(S, x, y)           a tap or a stroke that misses everything in hold; stroke: 1 sends every point of a stroke too
     step(S, dt)            a machine that runs in time: dt in seconds. Return false when it has come to rest
     auto: 1                run at once when something is touched (otherwise act or change sets S.run = 1)
     paint(S, k, w, h)      draw. 440 to 800 units wide on any screen; k is the kit below
     goals: [['Hit the target', S => S.hit], …]        two or three; true once is enough
     ratio                  height over width (default .6)
   })
   Nothing moves until the student touches something, and nothing runs off the screen. */
(function () {
  'use strict';
  const DEF = {}, LOAD = {}, TAU = Math.PI * 2, STILL = matchMedia('(prefers-reduced-motion: reduce)').matches, V = '1';
  const C = { bg: '#0e221b', ink: '#f0f4e8', dim: '#9db5a4', gold: '#e8bd62', lime: '#e4eeb2', blue: '#8cc8ff', rose: '#f6a58a', green: '#9fe0b6', violet: '#c9b4ff', red: '#ee8a8e', deep: '#17352b', line: 'rgba(228,238,178,.16)' };
  const col = c => C[c] || c, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), store = { get(d) { try { return JSON.parse(localStorage.getItem('bx.play')) || d; } catch (e) { return d; } }, set(v) { try { localStorage.setItem('bx.play', JSON.stringify(v)); } catch (e) { } } };

  /* ---------- the drawing kit: every call returns k ---------- */
  function kit(g) {
    const k = {
      g, C, small: 0,
      a(v) { g.globalAlpha = v; return k; },
      line(x1, y1, x2, y2, c, w, dash) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); return k.pen(c, w, dash); },
      pen(c, w, dash) { g.strokeStyle = col(c || 'ink'); g.lineWidth = w || 2; g.lineCap = g.lineJoin = 'round'; if (dash) g.setLineDash(dash === 1 ? [5, 6] : dash); g.stroke(); if (dash) g.setLineDash([]); return k; },
      path(P, c, w, o) { if (!P.length) return k; o = o || {}; g.beginPath(); let up = 1; P.forEach(p => { if (!p || !isFinite(p[0]) || !isFinite(p[1])) { up = 1; return; } up ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]); up = 0; }); if (o.close) g.closePath(); if (o.fill) { g.fillStyle = col(o.fill); g.fill(); } return c ? k.pen(c, w, o.dash) : k; },
      dot(x, y, r, c, ring, w) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (c) { g.fillStyle = col(c); g.fill(); } return ring ? k.pen(ring, w || 2) : k; },
      arc(x, y, r, a, b, c, w) { g.beginPath(); g.arc(x, y, Math.max(0, r), a, b); return k.pen(c, w); },
      oval(x, y, rx, ry, c, ring, w, a) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a || 0, 0, TAU); if (c) { g.fillStyle = col(c); g.fill(); } return ring ? k.pen(ring, w || 2) : k; },
      box(x, y, w, h, c, ring, r, lw) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r == null ? 4 : r); else g.rect(x, y, w, h); if (c) { g.fillStyle = col(c); g.fill(); } return ring ? k.pen(ring, lw || 1.6) : k; },
      arrow(x1, y1, x2, y2, c, w) { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return k; w = w || 3; const a = Math.atan2(y2 - y1, x2 - x1), s = Math.min(6 + w * 2.4, L * .6); k.line(x1, y1, x2 - Math.cos(a) * s * .7, y2 - Math.sin(a) * s * .7, c, w); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - s * Math.cos(a - .42), y2 - s * Math.sin(a - .42)); g.lineTo(x2 - s * Math.cos(a + .42), y2 - s * Math.sin(a + .42)); g.closePath(); g.fillStyle = col(c || 'ink'); g.fill(); return k; },
      text(s, x, y, c, px, al, wt) { g.font = `${wt || 500} ${(px || 15) * (k.small ? 1.14 : 1)}px Jost, system-ui, sans-serif`; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillStyle = col(c || 'ink'); g.fillText(String(s).replace(/(^|[^\w])-(?=[\d.])/g, '$1−'), x, y); return k; },
      emoji(s, x, y, px) { g.font = `${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(s, x, y); return k; },
      knob(x, y, c) { g.save(); g.globalAlpha = .25; k.dot(x, y, 18, c || 'gold'); g.restore(); return k.dot(x, y, 8, c || 'gold', 'bg', 2); },
      // a graph: axes in a box, then plot(fn or points), at(x, y)
      graph(x, y, w, h, X, Y, o) {
        o = o || {}; const px = v => x + (v - X[0]) / (X[1] - X[0]) * w, py = v => y + h - (v - Y[0]) / (Y[1] - Y[0]) * h, G = { px, py, ux: v => X[0] + (v - x) / w * (X[1] - X[0]), uy: v => Y[0] + (y + h - v) / h * (Y[1] - Y[0]) };
        if (o.grid !== 0) { k.a(1); for (let i = 0; i <= (o.nx || 8); i++) k.line(x + w * i / (o.nx || 8), y, x + w * i / (o.nx || 8), y + h, 'line', 1); for (let i = 0; i <= (o.ny || 5); i++) k.line(x, y + h * i / (o.ny || 5), x + w, y + h * i / (o.ny || 5), 'line', 1); }
        const y0 = clamp(py(0), y, y + h), x0 = clamp(px(0), x, x + w); k.line(x, y0, x + w, y0, 'dim', 1.5); k.line(x0, y, x0, y + h, 'dim', 1.5);
        (o.xt || []).forEach(t => { const [v, s] = Array.isArray(t) ? t : [t, t]; k.text(s, px(v), y0 + 14, 'dim', 12.5); }); (o.yt || []).forEach(t => { const [v, s] = Array.isArray(t) ? t : [t, t]; k.text(s, x0 - 7, py(v), 'dim', 12.5, 'right'); });
        if (o.xl) k.text(o.xl, x + w, y0 + (o.xt ? 30 : 15), 'dim', 13, 'right'); if (o.yl) k.text(o.yl, x0 + 7, y + 6, 'dim', 13, 'left');
        G.plot = (f, c, lw, a, b, dash) => { const P = []; if (Array.isArray(f)) f.forEach(p => P.push(p && [px(p[0]), py(p[1])])); else { a = a == null ? X[0] : a; b = b == null ? X[1] : b; const n = 160; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n, v = f(u); P.push(isFinite(v) ? [px(u), clamp(py(v), y - 400, y + h + 400)] : null); } } g.save(); g.beginPath(); g.rect(x - 2, y - 2, w + 4, h + 4); g.clip(); k.path(P, c || 'gold', lw || 2.6, { dash }); g.restore(); return G; };
        G.under = (f, a, b, c) => { const P = [[px(a), y0]]; for (let i = 0; i <= 90; i++) { const u = a + (b - a) * i / 90; P.push([px(u), clamp(py(f(u)), y, y + h)]); } P.push([px(b), y0]); k.path(P, null, 0, { fill: c || 'rgba(232,189,98,.25)' }); return G; };
        G.dot = (u, v, c, r) => { k.dot(px(u), py(v), r || 6, c || 'gold'); return G; }; return G;
      },
      spring(x1, y1, x2, y2, c, n, r) { const P = [], L = Math.hypot(x2 - x1, y2 - y1) || 1, u = [(x2 - x1) / L, (y2 - y1) / L]; n = n || 9; for (let i = 0; i <= n * 8; i++) { const t = i / (n * 8), s = clamp(t * 1.16 - .08, 0, 1), q = t < .07 || t > .93 ? 0 : Math.sin(t * n * TAU) * (r || 10); P.push([x1 + u[0] * L * s - u[1] * q, y1 + u[1] * L * s + u[0] * q]); } return k.path(P, c || 'lime', 2.4); },
      bar(x, y, w, h, v, c, lab) { k.box(x, y, w, h, 'rgba(228,238,178,.1)', null, h / 2); if (v > 0) k.box(x, y, Math.max(h, w * clamp(v, 0, 1)), h, c || 'gold', null, h / 2); if (lab) k.text(lab, x, y - 11, 'dim', 13, 'left'); return k; },
      star(x, y, r, c) { const P = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; P.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } return k.path(P, null, 0, { close: 1, fill: c || 'gold' }); },
    };
    return k;
  }
  // chance that is the same every time for the same seed
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* ---------- one machine ---------- */
  const lab = n => { const l = (window.PLAY_LIST || []).find(x => x.n === n); return l; };
  const load = n => { if (DEF[n]) return Promise.resolve(); const l = lab(n); if (!l || !l.f) return Promise.reject(new Error('no machine ' + n)); return LOAD[l.f] || (LOAD[l.f] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = `js/play/${l.f}.js?v=${window.PLAY_V || V}`; s.onload = ok; s.onerror = () => { delete LOAD[l.f]; no(new Error('offline')); }; document.head.append(s); })); };
  function mount(el, name) {
    const l = lab(name) || {}; let off = null, dead = 0; el.className = 'lab play'; el.innerHTML = `<div class="lab-head"><span class="lab-tag">Play</span><h3>${esc(l.t || '')}</h3></div><div class="play-wait"><button type="button" class="btn small" hidden>Try again</button></div>`;
    const go = () => load(name).then(() => { if (!dead) off = build(el, name, DEF[name]); }).catch(e => { if (dead) return; console.warn('Beyond play', name, e); const b = el.querySelector('.play-wait button'); if (b) { b.hidden = false; b.onclick = () => { b.hidden = true; go(); }; } });
    let io = null; if (window.IntersectionObserver) { io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); io = null; go(); } }, { rootMargin: '700px 0px' }); io.observe(el); } else go();
    return () => { dead = 1; if (io) io.disconnect(); if (off) off(); };
  }
  function build(el, name, D) {
    const id = 'P' + Math.random().toString(36).slice(2, 7), ctl = Object.entries(D.ctl || {}), S = {}, done = (store.get({})[name] || []).slice(); let acts = '';
    const html = ctl.map(([k, c]) => {
      if (k[0] === '!') { acts += `<button type="button" class="btn small${acts ? ' ghost' : ''}" data-do="${k.slice(1)}">${c}</button>`; return ''; }
      if (Array.isArray(c[0])) { S[k] = c[0][0]; return `<div class="lab-fns" role="group" data-pick="${k}">${c.map((o, i) => `<button type="button" class="chip${i ? '' : ' is-on'}" data-i="${i}" aria-pressed="${!i}">${o[1]}</button>`).join('')}</div>`; }
      S[k] = c[4]; return `<label class="lab-sl" for="${id}${k}"><span>${c[0]} <b id="${id}${k}-v"></b></span><input id="${id}${k}" data-sl="${k}" type="range" min="${c[1]}" max="${c[2]}" step="${c[3]}" value="${c[4]}"></label>`;
    }).join('') + (D.tick ? `<div class="lab-tg">${Object.entries(D.tick).map(([k, t]) => { S[k] = !!t[1]; return `<label><input type="checkbox" data-tick="${k}"${t[1] ? ' checked' : ''}> ${t[0]}</label>`; }).join('')}</div>` : '');
    const goals = D.goals || [];
    el.innerHTML = `<div class="lab-head"><span class="lab-tag">Play</span><h3>${esc(D.title)}</h3></div><p class="play-line">${D.line}</p><div class="lab-body"><div class="lab-plot"><canvas tabindex="-1" role="img" aria-label="${esc(D.title)}. ${esc(D.line.replace(/<[^>]*>/g, ''))}"></canvas><p class="lab-read"></p></div>
      <div class="lab-ctl"><div class="play-acts">${acts}<button type="button" class="chip" data-do="again">Start again</button></div>${html}${goals.length ? `<div class="play-goals"><h4>Can you do it?</h4><ol>${goals.map((q, i) => `<li class="${done[i] ? 'is-done' : ''}"><i aria-hidden="true"></i><span>${q[0]}</span></li>`).join('')}</ol><p class="sr" aria-live="polite"></p></div>` : ''}</div></div>`;
    const $ = s => el.querySelector(s), cv = $('canvas'), g = cv.getContext('2d'), k = kit(g), read = $('.lab-read'); let w = 0, h = 0, s = 1, raf = 0, last = 0, seen = true, said = 0, words = '', who = null, stroke = 0, party = 0, bits = [];
    k.fonts = 1; if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => draw());
    const shown = () => ctl.forEach(([n, c]) => { const o = document.getElementById(id + n + '-v'); if (o) o.textContent = String(c[5] ? c[5](S[n], S) : S[n]).replace(/(^|[^\w])-(?=[\d.])/g, '$1−'); });
    function size() { const cw = cv.clientWidth || 600, d = Math.min(devicePixelRatio || 1, 2), ch = Math.round(cw * (cw < 520 ? D.tall || Math.max(.86, D.ratio || 0) : D.ratio || .6)); s = cw < 440 ? cw / 440 : cw > 800 ? cw / 800 : 1; w = cw / s; h = ch / s; k.small = cw < 520; if (cv.width !== Math.round(cw * d) || cv.height !== Math.round(ch * d)) { cv.width = Math.round(cw * d); cv.height = Math.round(ch * d); cv.style.height = ch + 'px'; } g.setTransform(d * s, 0, 0, d * s, 0, 0); }
    function check() { goals.forEach((q, i) => { if (done[i]) return; let ok = false; try { ok = q[1](S); } catch (e) { } if (!ok) return; done[i] = 1; const all = store.get({}); all[name] = goals.map((_, j) => done[j] ? 1 : 0); store.set(all); el.querySelectorAll('.play-goals li')[i].classList.add('is-done'); $('.play-goals .sr').textContent = 'Done: ' + q[0].replace(/<[^>]*>/g, ''); if (!STILL) { party = 1.1; const r = Math.random; for (let n = 0; n < 26; n++) bits.push([w / 2, h * .4, (r() - .5) * w * .9, -r() * h * .9, ['gold', 'lime', 'blue', 'rose'][n % 4], r() * 6]); } window.dispatchEvent(new CustomEvent('bx-goal', { detail: { name, i } })); }); }
    function frame(now) {
      raf = 0; if (!seen && last) { last = 0; return; } size(); const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
      if (S.run && D.step) { if (dt && D.step(S, dt) === false) S.run = 0; }
      g.globalAlpha = 1; g.fillStyle = C.bg; g.fillRect(0, 0, w, h); g.save(); D.paint(S, k, w, h); g.restore(); check();
      if (party > 0) { party -= dt || .016; bits.forEach(b => { b[0] += b[2] * (dt || .016); b[1] += b[3] * (dt || .016); b[3] += h * 1.8 * (dt || .016); g.globalAlpha = clamp(party, 0, 1); k.star(b[0], b[1], 7, b[4]); }); g.globalAlpha = 1; if (party <= 0) bits = []; }
      if (D.say && (!S.run || now - said > 160)) { said = now; const t = D.say(S) || ''; if (t !== words) { words = t; read.innerHTML = t; } }
      if (S.run || party > 0) { last = now; raf = requestAnimationFrame(frame); } else last = 0;
    }
    const draw = () => { if (!raf) raf = requestAnimationFrame(frame); }, wake = () => { if (D.auto) S.run = 1; draw(); };
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / s, (e.clientY - r.top) / s]; };
    const pick = (x, y, r) => { let b = null, d = r / s; (D.hold ? D.hold(S, w, h) : []).forEach(([n, X, Y, R]) => { const q = Math.hypot(X - x, Y - y) - (R || 0); if (q < d) { d = q; b = n; } }); return b; };
    cv.addEventListener('touchstart', e => { const t = e.touches[0]; if (t && (D.stroke || pick(...at(t), 30) != null)) e.preventDefault(); }, { passive: false });
    cv.addEventListener('pointerdown', e => { size(); const p = at(e); who = pick(...p, e.pointerType === 'mouse' ? 18 : 30); if (who != null) { D.drag && D.drag(S, who, p[0], p[1], w, h); } else if (D.tap) { D.tap(S, p[0], p[1], w, h, 1); stroke = D.stroke ? 1 : 0; } else return; if (who != null || stroke) try { cv.setPointerCapture(e.pointerId); } catch (er) { } shown(); wake(); });
    cv.addEventListener('pointermove', e => { const p = at(e); if (who != null) { D.drag && D.drag(S, who, p[0], p[1], w, h); shown(); wake(); } else if (stroke) { D.tap(S, p[0], p[1], w, h, 0); wake(); } else if (e.pointerType === 'mouse') cv.style.cursor = pick(...p, 18) != null ? 'grab' : D.tap ? D.stroke ? 'crosshair' : 'pointer' : 'default'; });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => cv.addEventListener(n, () => { if (who != null) { const x = who; who = null; D.drop && D.drop(S, x, w, h); wake(); } stroke = 0; }));
    el.addEventListener('input', e => { const n = e.target.dataset && e.target.dataset.sl; if (!n) return; S[n] = +e.target.value; D.change && D.change(S, n); shown(); wake(); });
    el.addEventListener('change', e => { const n = e.target.dataset && e.target.dataset.tick; if (!n) return; S[n] = e.target.checked; D.change && D.change(S, n); draw(); });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-do]'), o = e.target.closest('[data-pick] [data-i]');
      if (o) { const n = o.parentNode.dataset.pick; S[n] = D.ctl[n][+o.dataset.i][0]; o.parentNode.querySelectorAll('button').forEach(x => { x.classList.toggle('is-on', x === o); x.setAttribute('aria-pressed', x === o); }); D.change && D.change(S, n); shown(); wake(); }
      if (b) { if (b.dataset.do === 'again') again(); else { D.act && D.act(S, b.dataset.do); shown(); sync(); wake(); } }
    });
    const sync = () => ctl.forEach(([n, c]) => { const i = document.getElementById(id + n); if (i && +i.value !== S[n]) i.value = S[n]; });
    // Start again keeps the controls where the student left them
    function again() { S.run = 0; D.init && D.init(S, w, h); shown(); sync(); draw(); }
    const ro = window.ResizeObserver ? new ResizeObserver(draw) : null; if (ro) ro.observe(cv);
    const io = window.IntersectionObserver ? new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && S.run) draw(); }) : null; if (io) io.observe(cv);
    size(); S.set = (n, v) => { S[n] = v; sync(); shown(); }; again(); el.machine = { S, draw, D };
    return () => { cancelAnimationFrame(raf); raf = 1; ro && ro.disconnect(); io && io.disconnect(); };
  }

  /* ---------- the Play page: every machine on one wall ---------- */
  const total = () => (window.PLAY_LIST || []).filter(l => l.g).reduce((a, l) => a + l.g, 0), got = () => { const d = store.get({}); return (window.PLAY_LIST || []).reduce((a, l) => a + (l.g ? (d[l.n] || []).filter(Boolean).length : 0), 0); };
  function card(l) { const d = (store.get({})[l.n] || []).filter(Boolean).length, all = l.g && d >= l.g; return `<a class="play-card" href="#play/${l.n}"><img src="img/play/${l.n}.webp" width="480" height="300" loading="lazy" decoding="async" alt=""><span class="play-stars" aria-label="${l.g ? `${d} of ${l.g} goals` : ''}">${l.g ? Array.from({ length: l.g }, (_, i) => `<i class="${i < d ? 'on' : ''}">★</i>`).join('') : ''}</span><b>${esc(l.t)}</b><small>${esc(l.s)}</small></a>`; }
  // one machine for the day, the same for everyone
  const today = () => { const L = (window.PLAY_LIST || []).filter(l => l.g), n = Math.floor((Date.now() + 8 * 36e5) / 864e5); return L[(n * 37 + 11) % L.length]; };
  // a row of machines for other pages: a different choice each day
  function row(L, n) { const d = Math.floor(Date.now() / 864e5), M = L.filter(l => l.g), s = Math.max(1, Math.floor(M.length / n)), out = []; for (let i = 0; i < Math.min(n, M.length); i++) out.push(M[(d + i * s) % M.length]); return `<div class="play-row">${out.map(card).join('')}</div>`; }
  function page(view, h) {
    const GC = window.GC, L = window.PLAY_LIST || [], name = h.split('/')[1], l = lab(name), KIND = [...new Set(L.map(x => x.k))];
    if (l) {
      document.title = `${l.t} · Play · Fresh Beyond`; const i = L.indexOf(l), next = L[(i + 1) % L.length], from = (l.at || []).map(x => GC.BY[x]).filter(Boolean).slice(0, 3);
      view.innerHTML = `<div class="page play-one">${GC.crumbs([['#play', 'Play'], ['', l.t]])}<div class="lab-host"></div>${from.length ? `<p class="play-from">Want to know why? ${from.map(L => `<a href="#${L.id}">${esc(L.title)}</a>`).join(' · ')}</p>` : ''}<nav class="lect-nav" aria-label="Machines"><a href="#play"><small>All machines</small><b>Back to Play</b></a><a href="#play/${next.n}"><small>Next machine</small><b>${esc(next.t)}</b></a></nav></div>`;
      return window.Labs.mount(view.querySelector('.lab-host'), name, { arg: l.a || '', L: from[0] });
    }
    document.title = 'Play · Fresh Beyond'; const t = today();
    view.innerHTML = `<div class="page play-page"><header class="page-head"><p class="kicker">Play</p><h1>${L.length} machines to play with</h1><p>No reading first. Pick one, move things about, and try to reach its goals. You have <b>${got()}</b> of ${total()} stars.</p></header>
      ${t ? `<a class="play-today" href="#play/${t.n}"><img src="img/play/${t.n}.webp" width="480" height="300" alt=""><span><small>Today's machine</small><b>${esc(t.t)}</b><em>${esc(t.s)}</em><span class="btn small">Play ${GC.ARROW}</span></span></a>` : ''}
      <div class="lab-fns play-kinds" role="group" aria-label="Show"><button type="button" class="chip is-on" data-kind="">All</button>${KIND.map(x => `<button type="button" class="chip" data-kind="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      ${KIND.map(x => `<section class="play-sec" data-sec-kind="${esc(x)}"><h2>${esc(x)}</h2><div class="play-wall">${L.filter(y => y.k === x).map(card).join('')}</div></section>`).join('')}</div>`;
    view.querySelector('.play-kinds').addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (!b) return; view.querySelectorAll('[data-kind]').forEach(x => x.classList.toggle('is-on', x === b)); view.querySelectorAll('[data-sec-kind]').forEach(x => { x.hidden = !!b.dataset.kind && x.dataset.secKind !== b.dataset.kind; }); });
    return null;
  }
  window.Play = { row, kit, def(n, d) { DEF[n] = d; }, C, TAU, clamp, rng, STILL, mount, page, card, today, got, total, DEF };
  if (window.Labs) (window.PLAY_LIST || []).forEach(l => { if (l.f) Labs.add(l.n, el => mount(el, l.n)); });
})();
