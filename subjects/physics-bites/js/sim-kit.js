/* Physics Bites: the simulation kit. Every simulation registers itself with PB.sim(id, def) and is drawn by PB.mountSim(id, el).
   def = { title, try: 'one line telling the student what to do', build(kit) { ...; return { frame(dt, t) } } }
   The kit gives a canvas and simple controls. Animation runs only while the simulation is on screen and the tab is visible,
   and stops when the student leaves the page (PB.mountSim returns a stop function). */
(function () {
  const PB = (window.PB = window.PB || {});
  const defs = (PB.sims = PB.sims || {});
  PB.sim = (id, def) => { defs[id] = def; };

  /* Colours, one meaning each across every simulation: Twistor's night (the deep indigo of its pages, light for meaning).
     paper: graph boxes and panels drawn on the picture; onFill: text written on a coloured shape. */
  const C = PB.C = {
    bg: '#10132f', paper: '#171b47', ink: '#eef0ff', soft: '#a3a8d2', line: 'rgba(164, 172, 255, 0.32)', grid: 'rgba(164, 172, 255, 0.11)',
    blue: '#7fb4ff', orange: '#ffb86b', green: '#86e3b6', red: '#ff8f8a', purple: '#c49bff', yellow: '#ffd36b', teal: '#5fd6c8', onFill: '#0c0e26'
  };

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* opts (optional): { spec } for simulations built from a description (plot), { video: true } inside a video lesson */
  PB.mountSim = function (id, host, opts) {
    opts = opts || {};
    const def = defs[id];
    if (!def) { host.textContent = 'This simulation is missing.'; return () => {}; }
    host.innerHTML = '';
    const box = el('div', 'sim' + (opts.video ? ' in-video' : ''));
    const reg = []; // the controls, so a video can move them (stop.ctl)
    const stage = el('div', 'sim-stage');
    const cv = el('canvas');
    stage.appendChild(cv);
    const read = el('div', 'sim-read');
    const ctrls = el('div', 'sim-ctrls');
    box.append(stage, read, ctrls);
    host.appendChild(box);
    const ctx = cv.getContext('2d');
    let W = 600, H = 340, alive = true, visible = true, raf = 0, last = 0, T = 0, api = null, needDraw = true;

    const kit = {
      C, ctx,
      get w() { return W; }, get h() { return H; },
      /* aspect: height / width of the drawing (default 0.56) */
      aspect: 0.56,
      /* Text grows a little on narrow screens so labels stay readable; kit.text applies it */
      textScale: 1,
      /* A slider. Returns { get value, set(v) } */
      slider(label, min, max, step, value, fmt, onInput) {
        const row = el('label', 'sim-slider');
        const name = el('span', 'sim-sl-name', label);
        const out = el('span', 'sim-sl-val');
        const inp = el('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = value;
        const show = () => { out.textContent = fmt ? fmt(+inp.value) : inp.value; };
        inp.addEventListener('input', () => { show(); needDraw = true; onInput && onInput(+inp.value); });
        row.append(name, inp, out); ctrls.appendChild(row); show();
        reg.push({ kind: 'slider', name: label, inp });
        return { get value() { return +inp.value; }, set(v) { inp.value = v; show(); needDraw = true; } };
      },
      /* A choice between a few options, shown as a segmented button. Returns { get value, set(v) } */
      choice(options, value, onChange) {
        const row = el('div', 'sim-seg');
        let cur = value;
        const btns = options.map(([v, label]) => {
          const b = el('button', '', label); b.type = 'button';
          b.addEventListener('click', () => { set(v); onChange && onChange(v); });
          row.appendChild(b); return [v, b];
        });
        function set(v) { cur = v; btns.forEach(([k, b]) => b.classList.toggle('on', k === v)); needDraw = true; }
        set(value); ctrls.appendChild(row);
        reg.push({ kind: 'choice', btns });
        return { get value() { return cur; }, set };
      },
      /* A button. Returns the element (change its textContent if you like) */
      button(label, onClick, primary) {
        const b = el('button', 'sim-btn' + (primary ? ' primary' : ''), label); b.type = 'button';
        b.addEventListener('click', () => { needDraw = true; onClick(); });
        ctrls.appendChild(b); reg.push({ kind: 'button', b }); return b;
      },
      /* The line of numbers under the picture. Pass HTML. */
      readout(html) { if (read.innerHTML !== html) read.innerHTML = html; },
      /* Ask for one more frame when nothing is animating (after a drag, say) */
      redraw() { needDraw = true; },
      /* Pointer on the canvas, in drawing units: fn(type, x, y) with type 'down' | 'move' | 'up' */
      pointer(fn) {
        const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
        cv.style.touchAction = 'none';
        cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); fn('down', ...at(e)); needDraw = true; });
        cv.addEventListener('pointermove', (e) => { fn(e.buttons ? 'move' : 'hover', ...at(e)); needDraw = true; });
        cv.addEventListener('pointerup', (e) => { fn('up', ...at(e)); needDraw = true; });
      },
      /* Drawing helpers */
      clear(c) { ctx.fillStyle = c || C.bg; ctx.fillRect(0, 0, W, H); },
      line(x1, y1, x2, y2, c, w) { ctx.strokeStyle = c || C.ink; ctx.lineWidth = w || 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); },
      circle(x, y, r, fill, stroke, w) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 2; ctx.stroke(); } },
      rect(x, y, w, h, fill, stroke, lw) { if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.strokeRect(x, y, w, h); } },
      text(s, x, y, c, size, align, weight) { ctx.fillStyle = c || C.ink; ctx.font = `${weight || 500} ${(size || 14) * kit.textScale}px system-ui, -apple-system, "Segoe UI", sans-serif`; ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); },
      /* An arrow from (x1,y1) to (x2,y2); nothing drawn if it is shorter than 2 px */
      arrow(x1, y1, x2, y2, c, w) {
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 2) return;
        const hw = Math.min(10, L * 0.4), ux = dx / L, uy = dy / L;
        kit.line(x1, y1, x2 - ux * hw * 0.6, y2 - uy * hw * 0.6, c, w || 3);
        ctx.fillStyle = c || C.ink; ctx.beginPath(); ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - ux * hw - uy * hw * 0.55, y2 - uy * hw + ux * hw * 0.55); ctx.lineTo(x2 - ux * hw + uy * hw * 0.55, y2 - uy * hw - ux * hw * 0.55); ctx.closePath(); ctx.fill();
      },
      /* A small graph box. pts = [[x, y], ...] in data units; opts = { x0, x1, y0, y1, color, xl, yl } */
      graph(x, y, w, h, pts, o) {
        kit.rect(x, y, w, h, C.paper, C.line, 1);
        const X = (v) => x + (v - o.x0) / (o.x1 - o.x0) * w, Y = (v) => y + h - (v - o.y0) / (o.y1 - o.y0) * h;
        if (o.y0 < 0 && o.y1 > 0) kit.line(x, Y(0), x + w, Y(0), C.line, 1);
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        ctx.strokeStyle = o.color || C.blue; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
        pts.forEach(([a, b], i) => (i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b)))); ctx.stroke(); ctx.restore();
        if (o.yl) kit.text(o.yl, x + 6, y + 11, C.soft, 12);
        if (o.xl) kit.text(o.xl, x + w - 6, y + h - 10, C.soft, 12, 'right');
        return { X, Y };
      }
    };

    function size() {
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = 600; H = Math.round(W * kit.aspect);
      kit.textScale = r.width > 0 && r.width < 520 ? Math.min(1.35, 470 / r.width) : 1;
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.width * kit.aspect * dpr);
      cv.style.height = Math.round(r.width * kit.aspect) + 'px';
      const s = cv.width / W; ctx.setTransform(s, 0, 0, s, 0, 0);
      needDraw = true;
    }
    api = def.build(kit, opts.spec) || {};
    size();
    const ro = new ResizeObserver(size); ro.observe(stage);
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); });
    io.observe(stage);
    const vis = () => { if (!document.hidden) kick(); };
    document.addEventListener('visibilitychange', vis);

    function tick(now) {
      raf = 0;
      if (!alive || !visible || document.hidden) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; T += dt;
      const moving = api.frame ? api.frame(dt, T) !== false : false; // frame returns false when nothing moves
      needDraw = false;
      if (moving || needDraw) raf = requestAnimationFrame(tick); else last = 0;
    }
    function kick() { if (!raf && alive) raf = requestAnimationFrame(tick); }
    // controls ask for a redraw; poll cheaply for that while idle
    box.addEventListener('input', kick); box.addEventListener('click', kick); box.addEventListener('pointermove', kick); box.addEventListener('pointerdown', kick);
    kick();
    const stop = function () { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
    /* What a video uses to work the simulation while the narrator explains: controls are named by the start of their label
       (sliders), an option's value or label (choices) or the start of a button's current text. Each returns false if not found. */
    const norm = (x) => String(x).replace(/<[^>]+>/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    const fire = (inp, v) => { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); };
    stop.ctl = {
      set(name, v, secs) {
        const c = reg.find((c) => c.kind === 'slider' && norm(c.name).startsWith(norm(name))); if (!c) return false;
        const a = +c.inp.value, b = Math.max(+c.inp.min, Math.min(+c.inp.max, +v)), t0 = performance.now();
        if (!secs || a === b) { fire(c.inp, b); return true; }
        const f = (now) => { if (!alive) return; const u = Math.min(1, (now - t0) / (secs * 1000)), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); fire(c.inp, a + (b - a) * e); if (u < 1) requestAnimationFrame(f); };
        requestAnimationFrame(f); return true;
      },
      choose(v) { for (const c of reg) if (c.kind === 'choice') { const o = c.btns.find(([k, b]) => k === v || norm(b.textContent) === norm(v)); if (o) { o[1].click(); return true; } } return false; },
      press(label) { const c = reg.find((c) => c.kind === 'button' && norm(c.b.textContent).startsWith(norm(label))); if (!c) return false; c.b.click(); return true; },
      list: () => reg.map((c) => c.kind === 'slider' ? { kind: 'slider', name: norm(c.name), min: +c.inp.min, max: +c.inp.max, step: +c.inp.step, value: +c.inp.value }
        : c.kind === 'choice' ? { kind: 'choice', options: c.btns.map(([k, b]) => [k, norm(b.textContent)]) } : { kind: 'button', text: norm(c.b.textContent) }),
      read: () => read.textContent
    };
    return stop;
  };
})();
