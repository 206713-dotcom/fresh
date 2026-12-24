/* ================================================================================================
   PAGES · Workshop 1: Sketch Studio, Projection Lab, Design lab
   ================================================================================================ */
const LABS = {};
const ORDER = [];
function page(name, title, blurb, group, fn) { LABS[name] = { name, title, blurb, group, fn }; ORDER.push(name); }

/* ---------------- SKETCH STUDIO ---------------- */
page('sketch', 'Sketch Studio', 'Draw ideas on isometric, oblique and square grids with boxes, cylinders, shapes, tone and labels.', 'Workshop', (ctx, arg) => {
  const ic = { pen: '<path d="M4 20 L8 19 L19 8 L16 5 L5 16 Z M14 7 L17 10"/>', line: '<line x1="4" y1="20" x2="20" y2="4"/>', arrow: '<path d="M4 20 L19 5 M11 5 L19 5 L19 13"/>', rect: '<rect x="4" y="6" width="16" height="12"/>', ellipse: '<ellipse cx="12" cy="12" rx="9" ry="6"/>', poly: '<path d="M12 3 L20 9 L17 19 L7 19 L4 9 Z"/>', box: '<path d="M12 3 L20 7.5 L20 16.5 L12 21 L4 16.5 L4 7.5 Z M4 7.5 L12 12 L20 7.5 M12 12 L12 21"/>', cyl: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6 L5 18 A7 3 0 0 0 19 18 L19 6"/>', text: '<path d="M5 5 L19 5 M12 5 L12 20"/>', eraser: '<path d="M4 16 L12 8 L19 15 L13 21 L7 21 Z M9 21 L20 21"/>' };
  const names = { pen: 'Pen', line: 'Line', arrow: 'Arrow', rect: 'Rect', ellipse: 'Ellipse', poly: 'Polygon', box: 'Box', cyl: 'Cylinder', text: 'Text', eraser: 'Eraser' };
  const cols = [['#0b2545', 'Navy'], ['#1f5fd1', 'Blue'], ['#d23a3a', 'Red'], ['#1c7c54', 'Green'], ['#e8742a', 'Orange'], ['#8a5a2b', 'Brown'], ['#6a3fd1', 'Purple'], ['#7a8696', 'Grey']];
  const R = ctx.root;
  R.innerHTML = `${H.head('Workshop · Communication', 'Sketch Studio', 'Draw design ideas on isometric, oblique or square grids. Use shapes, crated boxes and cylinders, add tone, then annotate. Works with a finger, stylus or mouse.')}${H.hacks('drawing')}
  <div class="dl-card dl-sketch">
   <div class="dl-toolbar" role="toolbar" aria-label="Drawing tools" data-sk="tools">${Object.keys(ic).map(k => `<button type="button" data-t="${k}" aria-pressed="${k === 'pen'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[k]}</svg>${names[k]}</button>`).join('')}</div>
   <div class="dl-toolbar dl-opts" data-sk="opts">
    <span class="dl-swatches" role="group" aria-label="Colour">${cols.map(([c, n], i) => `<button type="button" class="dl-sw8" data-c="${c}" style="--c:${c}" aria-label="${n}" aria-pressed="${i === 0}"></button>`).join('')}</span>
    <label>Line <select data-sk="w"><option value="1.2">Thin</option><option value="2.5" selected>Medium</option><option value="5">Thick</option></select></label>
    <label>Grid <select data-sk="grid"><option value="none">No grid</option><option value="square">Square</option><option value="iso" selected>Isometric</option><option value="oblique">Oblique</option></select></label>
    <label class="dl-check-i"><input type="checkbox" data-sk="snap"> Snap</label><label class="dl-check-i"><input type="checkbox" data-sk="tone" checked> Tone</label><label class="dl-check-i"><input type="checkbox" data-sk="fill"> Fill</label>
    <label>Depth <input type="range" data-sk="depth" min="20" max="200" value="70"></label>
    <label>Box <select data-sk="boxstyle"><option value="iso">Isometric</option><option value="obl">Oblique</option></select></label>
    <label>Sides <select data-sk="sides">${[3, 4, 5, 6, 8].map(n => `<option ${n === 6 ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>Label <input type="text" data-sk="txt" value="Acrylic 3 mm" maxlength="60"></label>
    <span class="dl-row dl-tight"><button type="button" class="dl-btn dl-ghost dl-sm" data-sk="undo">Undo</button><button type="button" class="dl-btn dl-ghost dl-sm" data-sk="redo">Redo</button><button type="button" class="dl-btn dl-ghost dl-sm" data-sk="clear">Clear</button><button type="button" class="dl-btn dl-sm" data-sk="save">Save image</button></span>
   </div>
   <div class="dl-sketch-stage" data-sk="stage"><canvas data-sk="grid-c" aria-hidden="true"></canvas><canvas data-sk="can" aria-label="Drawing area. Use the toolbar to pick a tool."></canvas></div>
  </div>
  <div class="dl-grid dl-g3">${H.note('<b>Box / Cylinder:</b> drag sideways for width and up or down for height. Depth uses the Depth slider. Turn on <b>Tone</b> for 3-tone rendering.')}${H.note('<b>Text:</b> type in the Label box, choose the Text tool, then tap where you want the annotation.')}${H.note('<b>Snap</b> locks shapes to the grid: great for accurate isometric crating. Undo with Ctrl+Z.')}</div>
  ${H.sec('tech', 'Drawing techniques', `<div class="dl-grid dl-g2">${[['iso', 'Isometric', 'Vertical lines stay vertical; horizontal edges at <b>30°</b>. All three axes drawn true length. Use an isometric grid or 30/60 set square. Good for showing 3D products clearly.'], ['obl', 'Oblique', 'Front face drawn as a true shape; receding lines at <b>45°</b>. <b>Cabinet oblique</b> uses half-length receding lines so it does not look stretched. Quick for objects with a detailed front (e.g. circles).'], ['p1', 'One-point perspective', 'All receding lines go to a single vanishing point (VP) on the horizon line. Good for interiors and front-facing objects.'], ['p2', 'Two-point perspective', 'Two VPs on the horizon. Most realistic view of a product\'s corner. Objects get smaller with distance.'], ['exploded', 'Exploded views', 'Parts drawn separated along the lines they move to assemble: shows how a product fits together (great for KD furniture and joints).'], ['section', 'Sectional views', 'An imaginary cut through the object shows inside detail. Cut surfaces are hatched at 45°; adjacent parts in opposite directions.']].map(([k, t, d]) => `<figure class="dl-card dl-fig"><div class="dl-diag">${scopeIds(DRAW_SVGS[k])}</div><figcaption><h3>${t}</h3><p>${d}</p></figcaption></figure>`).join('')}</div>
   ${H.tip('<b>Crating:</b> start by drawing a light box (crate) the size of the object, then "carve" the shape out of it. This keeps proportions correct. Try the Box tool above.')}`)}
  ${H.sec('ortho', 'Orthographic projection', `<div class="dl-grid dl-g2"><div class="dl-card"><div class="dl-diag">${scopeIds(DRAW_SVGS.ortho)}</div></div><div class="dl-card"><p><b>Third angle</b> (used by Cambridge in most questions): <b>plan above</b> the front elevation; the view from the <b>right</b> is drawn on the <b>right</b>.</p><p><b>First angle</b>: plan <b>below</b> the front elevation; the view from the left is drawn on the right.</p><p>Views line up with thin projection lines. Show the projection symbol. Scale written as e.g. 1:2 (half size), 2:1 (twice size).</p><a class="dl-btn dl-sm" href="${href('projection')}">Try it in the Projection Lab</a></div></div>`)}
  ${H.sec('lines', 'Line types and dimensioning', `<div class="dl-grid dl-g2"><div class="dl-card"><div class="dl-diag">${scopeIds(DRAW_SVGS.lines)}</div></div><div class="dl-card"><div class="dl-diag">${scopeIds(DRAW_SVGS.dims)}</div>${H.ul(['All dimensions in <b>mm</b>: do not write "mm" after every number.', 'Projection lines leave a small gap from the object; arrowheads touch them.', 'Numbers sit above the dimension line, read from the bottom or right.', '<b>Ø</b> = diameter, <b>R</b> = radius. Do not dimension the same feature twice.'])}</div></div>`)}
  ${H.sec('render', 'Rendering', `<div class="dl-grid dl-g2"><div class="dl-card"><div class="dl-diag">${scopeIds(DRAW_SVGS.render)}</div></div><div class="dl-card">${H.ul(['<b>Tone:</b> pick a light source: top faces lightest, faces away darkest (3 tones).', '<b>Thick and thin lines:</b> thick line where you can only see one surface (outer edges); thin where you see both surfaces.', '<b>Wood:</b> base colour + darker grain lines following the form; end grain shows rings.', '<b>Metal:</b> strong contrast, sharp white highlights, streaks along the form.', '<b>Acrylic / transparent:</b> show edges darker, diagonal white reflection lines, see-through detail.', 'Cylinders: lightest band a third of the way across, darkest at the edges.'])}</div></div>`)}
  ${H.sec('annotate', 'Annotation and modelling', H.card('', '<p><b>Annotate</b> sketches with notes explaining function, materials, sizes, construction, ergonomics and how they meet the specification, not just labels. Arrows should point at the feature.</p><p><b>Modelling</b> tests ideas before making: card, foam board, Styrofoam, MDF, polymorph, 3D prints and CAD models. Mock-ups test size and ergonomics with real users; CAD models can be rendered, tested (stress analysis) and sent directly to CAM.</p>'))}
  ${H.learn('sketch')}`;
  const q = s => R.querySelector(`[data-sk="${s}"]`);
  const st = { tool: 'pen', col: '#0b2545', w: 2.5, grid: 'iso', snap: false, tone: true, depth: 70, sides: 6, fill: false };
  let shapes = LS.get('sketch', []), redo = [], cur = null;
  const gc = q('grid-c'), cv = q('can'), stage = q('stage'); const ctx2 = cv.getContext('2d'), gctx = gc.getContext('2d'); const dpr = Math.min(2, window.devicePixelRatio || 1); let Wc = 0, Hc = 0;
  const GS = 26, C30 = Math.cos(Math.PI / 6), S30 = 0.5;
  const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === Wc && h === Hc)) return; Wc = w; Hc = h; [cv, gc].forEach(c => { c.width = Wc * dpr; c.height = Hc * dpr; }); ctx2.setTransform(dpr, 0, 0, dpr, 0, 0); gctx.setTransform(dpr, 0, 0, dpr, 0, 0); drawGrid(); redraw(); };
  const drawGrid = () => {
    gctx.clearRect(0, 0, Wc, Hc); gctx.fillStyle = '#fbfdff'; gctx.fillRect(0, 0, Wc, Hc); gctx.strokeStyle = '#d6e4f6'; gctx.lineWidth = 1; gctx.beginPath();
    if (st.grid === 'square' || st.grid === 'oblique') { for (let x = 0; x < Wc; x += GS) { gctx.moveTo(x + .5, 0); gctx.lineTo(x + .5, Hc); } for (let y = 0; y < Hc; y += GS) { gctx.moveTo(0, y + .5); gctx.lineTo(Wc, y + .5); } if (st.grid === 'oblique') { for (let k = -Hc; k < Wc; k += GS * 2) { gctx.moveTo(k, Hc); gctx.lineTo(k + Hc, 0); } } }
    if (st.grid === 'iso') { const dx = GS * C30; for (let x = 0; x < Wc; x += dx) { gctx.moveTo(x, 0); gctx.lineTo(x, Hc); } const t = Math.tan(Math.PI / 6); for (let c = -Wc * t; c < Hc + Wc * t; c += GS) { gctx.moveTo(0, c); gctx.lineTo(Wc, c + Wc * t); gctx.moveTo(0, c); gctx.lineTo(Wc, c - Wc * t); } }
    gctx.stroke();
  };
  const snap = p => { if (!st.snap || st.grid === 'none') return p; if (st.grid === 'iso') { const dx = GS * C30, dy = GS / 2; let m = Math.round(p.x / dx), n = Math.round(p.y / dy); if ((m + n) % 2 !== 0) { const n1 = n + 1, n2 = n - 1; n = Math.abs(p.y - n1 * dy) < Math.abs(p.y - n2 * dy) ? n1 : n2; } return { x: m * dx, y: n * dy }; } return { x: Math.round(p.x / GS) * GS, y: Math.round(p.y / GS) * GS }; };
  const shade = (hex, f) => { const c = E3.hex(hex); return `rgb(${c.map(v => Math.round(f > 1 ? v + (255 - v) * (f - 1) : v * f)).join(',')})`; };
  const poly = (pts, fill) => { ctx2.beginPath(); pts.forEach((p, i) => i ? ctx2.lineTo(p[0], p[1]) : ctx2.moveTo(p[0], p[1])); ctx2.closePath(); if (fill) { ctx2.fillStyle = fill; ctx2.fill(); } ctx2.stroke(); };
  const draw1 = s => {
    const c = ctx2; c.save(); c.strokeStyle = s.col; c.fillStyle = s.col; c.lineWidth = s.w; c.lineCap = 'round'; c.lineJoin = 'round';
    if (s.t === 'eraser') { c.globalCompositeOperation = 'destination-out'; c.lineWidth = s.w * 7; }
    if (s.t === 'pen' || s.t === 'eraser') { const p = s.pts; if (p.length < 2) { c.beginPath(); c.arc(p[0][0], p[0][1], c.lineWidth / 2, 0, 7); c.fill(); } else { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; c.quadraticCurveTo(p[i][0], p[i][1], mx, my); } c.lineTo(p[p.length - 1][0], p[p.length - 1][1]); c.stroke(); } }
    const [ax, ay] = s.a || [0, 0], [bx, by] = s.b || [0, 0];
    if (s.t === 'line' || s.t === 'arrow') { c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); if (s.t === 'arrow') { const an = Math.atan2(by - ay, bx - ax), L = 8 + s.w * 3; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - L * Math.cos(an - 0.45), by - L * Math.sin(an - 0.45)); c.lineTo(bx - L * Math.cos(an + 0.45), by - L * Math.sin(an + 0.45)); c.closePath(); c.fill(); } }
    if (s.t === 'rect') { c.beginPath(); c.rect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay)); if (s.fill) { c.fillStyle = shade(s.col, 1.75); c.fill(); } c.stroke(); }
    if (s.t === 'ellipse') { c.beginPath(); c.ellipse((ax + bx) / 2, (ay + by) / 2, Math.abs(bx - ax) / 2 || .1, Math.abs(by - ay) / 2 || .1, 0, 0, 7); if (s.fill) { c.fillStyle = shade(s.col, 1.75); c.fill(); } c.stroke(); }
    if (s.t === 'poly') { const r = Math.hypot(bx - ax, by - ay), a0 = Math.atan2(by - ay, bx - ax); const pts = Array.from({ length: s.n }, (_, i) => [ax + r * Math.cos(a0 + i * 2 * Math.PI / s.n), ay + r * Math.sin(a0 + i * 2 * Math.PI / s.n)]); poly(pts, s.fill ? shade(s.col, 1.75) : null); }
    if (s.t === 'box') {
      const x0 = Math.min(ax, bx), yb = Math.max(ay, by), dx = Math.abs(bx - ax), h = Math.abs(by - ay), D = s.d; const Tn = s.tone ? [shade(s.col, 1.85), shade(s.col, 1.55), shade(s.col, 1.2)] : ['#fff', '#fff', '#fff'];
      if (s.style === 'obl') { const ox = D / 2 * Math.SQRT1_2, oy = -D / 2 * Math.SQRT1_2; const A = [x0, yb], B2 = [x0 + dx, yb], Cc = [x0 + dx, yb - h], Dd = [x0, yb - h]; poly([Dd, Cc, [Cc[0] + ox, Cc[1] + oy], [Dd[0] + ox, Dd[1] + oy]], Tn[0]); poly([B2, Cc, [Cc[0] + ox, Cc[1] + oy], [B2[0] + ox, B2[1] + oy]], Tn[2]); poly([A, B2, Cc, Dd], Tn[1]); }
      else { const W2 = dx / C30; const rr = [C30, -S30], l = [-C30, -S30]; const P = (w, d, z) => [x0 + (D * C30) + rr[0] * w + l[0] * d, yb + rr[1] * w + l[1] * d - z]; poly([P(0, 0, h), P(W2, 0, h), P(W2, D, h), P(0, D, h)], Tn[0]); poly([P(0, 0, 0), P(0, D, 0), P(0, D, h), P(0, 0, h)], Tn[1]); poly([P(0, 0, 0), P(W2, 0, 0), P(W2, 0, h), P(0, 0, h)], Tn[2]); }
    }
    if (s.t === 'cyl') { const x0 = Math.min(ax, bx), yb = Math.max(ay, by), w = Math.abs(bx - ax), h = Math.abs(by - ay), rx = w / 2, ry = w / 2 * 0.58, cx = x0 + rx; if (s.tone) { const g = c.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, shade(s.col, 1.15)); g.addColorStop(0.32, shade(s.col, 1.9)); g.addColorStop(1, shade(s.col, 0.95)); c.fillStyle = g; } else c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x0, yb - h); c.lineTo(x0, yb); c.ellipse(cx, yb, rx || .1, ry || .1, 0, Math.PI, 0, true); c.lineTo(x0 + w, yb - h); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(cx, yb - h, rx || .1, ry || .1, 0, 0, 7); c.fillStyle = s.tone ? shade(s.col, 1.9) : '#fff'; c.fill(); c.stroke(); }
    if (s.t === 'text') { c.font = `600 ${s.size}px Geist, system-ui, sans-serif`; c.textBaseline = 'middle'; c.fillText(s.txt, ax, ay); }
    c.restore();
  };
  const redraw = () => { ctx2.clearRect(0, 0, Wc, Hc); shapes.forEach(draw1); if (cur) draw1(cur); };
  let rq = 0; const req = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; redraw(); }); };
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const save = () => { if (shapes.length < 400) LS.set('sketch', shapes); };
  let down = false;
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { } down = true; let p = pos(e);
    if (st.tool === 'pen' || st.tool === 'eraser') { cur = { t: st.tool, pts: [[p.x, p.y]], col: st.col, w: st.w }; req(); return; }
    p = snap(p);
    if (st.tool === 'text') { const t = q('txt').value.trim(); if (t) { shapes.push({ t: 'text', a: [p.x, p.y], txt: t, col: st.col, size: 12 + st.w * 2 }); redo = []; save(); req(); } down = false; return; }
    cur = { t: st.tool, a: [p.x, p.y], b: [p.x, p.y], col: st.col, w: st.w, d: st.depth, style: q('boxstyle').value, tone: st.tone, fill: st.fill, n: st.sides };
  });
  cv.addEventListener('pointermove', e => { if (!down || !cur) return; let p = pos(e); if (cur.pts) { const L = cur.pts[cur.pts.length - 1]; if (Math.hypot(p.x - L[0], p.y - L[1]) > 1.5) { cur.pts.push([p.x, p.y]); req(); } return; } p = snap(p); cur.b = [p.x, p.y]; req(); });
  const end = () => { if (!down) return; down = false; if (cur) { const tiny = cur.a && Math.hypot(cur.b[0] - cur.a[0], cur.b[1] - cur.a[1]) < 3; if (!tiny) { shapes.push(cur); redo = []; save(); } cur = null; req(); } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  const tools = q('tools'); tools.addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; st.tool = b.dataset.t; tools.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  q('opts').addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) { st.col = c.dataset.c; q('opts').querySelectorAll('.dl-sw8').forEach(x => x.setAttribute('aria-pressed', String(x === c))); } });
  q('w').onchange = e => st.w = +e.target.value; q('grid').onchange = e => { st.grid = e.target.value; drawGrid(); };
  q('snap').onchange = e => st.snap = e.target.checked; q('tone').onchange = e => st.tone = e.target.checked; q('fill').onchange = e => st.fill = e.target.checked;
  q('depth').oninput = e => st.depth = +e.target.value; q('sides').onchange = e => st.sides = +e.target.value;
  const undo = () => { if (shapes.length) { redo.push(shapes.pop()); save(); req(); } }, redoF = () => { if (redo.length) { shapes.push(redo.pop()); save(); req(); } };
  q('undo').onclick = undo; q('redo').onclick = redoF;
  q('clear').onclick = () => { if (!shapes.length) return; redo = shapes.slice().reverse(); shapes = []; save(); req(); toast('Cleared. Press Redo to bring it back.'); };
  q('save').onclick = () => {
    const t = document.createElement('canvas'); t.width = cv.width; t.height = cv.height; const x = t.getContext('2d'); x.drawImage(gc, 0, 0); x.drawImage(cv, 0, 0);
    const done = blob => { if (!blob) { toast('This browser cannot save the image'); return; } const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'blueprint-sketch.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
    try { t.toBlob(done, 'image/png'); } catch (e) { toast('This browser cannot save the image'); }
  };
  ctx.listen(R, 'keydown', e => { if (!(e.ctrlKey || e.metaKey) || e.target.matches('input,textarea')) return; const k = e.key.toLowerCase(); if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redoF(); } });
  const starter = () => { const k = Math.min(1, Wc / 720), cx = Wc * 0.1 + 60 * k, cy = Hc * 0.62; const K = v => v * k; shapes = [{ t: 'box', a: [cx, cy], b: [cx + K(150), cy - K(90)], col: '#1f5fd1', w: 2.5, d: K(90), style: 'iso', tone: true }, { t: 'cyl', a: [cx + K(300), cy], b: [cx + K(380), cy - K(120)], col: '#d23a3a', w: 2.5, tone: true }, { t: 'arrow', a: [cx + K(420), cy - K(190)], b: [cx + K(360), cy - K(140)], col: '#0b2545', w: 1.5 }, { t: 'text', a: [cx + K(300), cy - K(205)], txt: 'Acrylic tube Ø50', col: '#0b2545', size: Math.max(11, 15 * k) }, { t: 'text', a: [cx - K(40), cy + K(40) + 14], txt: 'Crated MDF base: now draw your own!', col: '#33507a', size: Math.max(11, 14 * k) }]; req(); };
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(resize); ro.observe(stage); ctx.on(() => ro.disconnect()); } else ctx.listen(window, 'resize', resize);
  ctx.on(() => { if (rq) cancelAnimationFrame(rq); });
  resize(); if (!shapes.length) starter();
  jumpTo(ctx, arg);
});

/* ---------------- PROJECTION LAB ---------------- */
page('projection', 'Projection Lab', 'Stack cubes on a plan grid, turn the 3D model, and see its third- and first-angle views.', 'Workshop', (ctx, arg) => {
  const N = 4; let Hm = [[2, 2, 0, 0], [2, 2, 0, 0], [2, 2, 1, 1], [2, 2, 1, 1]]; let ang = '3';
  const PRE = { L: [[2, 2, 0, 0], [2, 2, 0, 0], [2, 2, 1, 1], [2, 2, 1, 1]], step: [[3, 3, 3, 3], [2, 2, 2, 2], [1, 1, 1, 1], [0, 0, 0, 0]], T: [[0, 0, 0, 0], [2, 2, 2, 2], [0, 2, 2, 0], [0, 2, 2, 0]], arch: [[1, 3, 3, 1], [1, 3, 3, 1], [0, 1, 1, 0], [0, 1, 1, 0]] };
  const R = ctx.root;
  R.innerHTML = `${H.head('Workshop · Orthographic', 'Projection Lab', 'Tap the plan grid to stack cubes. The 3D model and its orthographic views update instantly. Switch between third and first angle to see how the layout changes, then test yourself.')}
  <div class="dl-grid dl-g2 dl-start">
   ${H.lab('1 · Build the model', 'tap a cell: height 0 → 4', `
    <div class="dl-pj-top"><div><p class="dl-small dl-muted">Plan grid: back at the top, front at the bottom</p><div class="dl-hmap" data-pj="map" role="grid" aria-label="Plan grid"></div></div>
    <div class="dl-chips" role="group" aria-label="Ready-made models">${[['L', 'L-block'], ['step', 'Steps'], ['T', 'T-block'], ['arch', 'Bridge'], ['rand', 'Random'], ['clear', 'Clear']].map(([k, l]) => `<button type="button" class="dl-chip" data-pre="${k}">${l}</button>`).join('')}</div></div>
    <div class="dl-stage dl-stage3d dl-pj-stage" data-pj="host"><div class="dl-stage-msg">Loading the 3D model…</div></div>
    <div class="dl-row dl-between"><span class="dl-small dl-muted">Drag to rotate · pinch or scroll to zoom · arrow keys work too</span><button type="button" class="dl-btn dl-ghost dl-sm" data-pj="iso">Reset to isometric</button></div>`)}
   ${H.lab('2 · Orthographic views', '', `${H.seg('Projection', [['3', 'Third angle'], ['1', 'First angle']], '3', 'data-pj="ang"')}<div data-pj="views" class="dl-pj-views"></div><div class="dl-small" data-pj="note"></div>
    <div class="dl-pj-quiz"><div class="dl-row dl-between"><b>Test yourself</b><button type="button" class="dl-btn dl-warm dl-sm" data-pj="quiz">Quiz me on this model</button></div><div data-pj="qbox" aria-live="polite"></div></div>`)}
  </div>
  ${H.tip('Exam check: in <b>third angle</b> the plan goes <b>above</b> the front view and what you see from the right goes on the right. In <b>first angle</b> the plan goes <b>below</b> and the view from the left is drawn on the right. The views themselves do not change: only their positions.')}
  ${H.learn('projection')}`;
  const q = s => R.querySelector(`[data-pj="${s}"]`);
  const mapEl = q('map'), host = q('host');
  const S_ = (segs, title) => `<figure class="dl-cell"><figcaption>${title}</figcaption><svg viewBox="-0.4 -0.4 4.8 4.8" role="img" aria-label="${esc(title)}">${Array.from({ length: 5 }, (_, i) => `<line x1="${i}" y1="0" x2="${i}" y2="4" stroke="#dbe7f6" stroke-width=".03"/><line x1="0" y1="${i}" x2="4" y2="${i}" stroke="#dbe7f6" stroke-width=".03"/>`).join('')}${segs.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0b2545" stroke-width=".085" stroke-linecap="round"/>`).join('')}</svg></figure>`;
  const edgesFromGrid = get => { const s = []; for (let u = 0; u <= N; u++) for (let y = 0; y < 4; y++) { const a = u > 0 ? get(u - 1, y) : null, b = u < N ? get(u, y) : null; if (a !== b) s.push([u, 4 - y, u, 4 - y - 1]); } for (let u = 0; u < N; u++) for (let y = 0; y <= 4; y++) { const a = y > 0 ? get(u, y - 1) : null, b = y < 4 ? get(u, y) : null; if (a !== b) s.push([u, 4 - y, u + 1, 4 - y]); } return s; };
  const allViews = () => {
    const front = edgesFromGrid((x, y) => { let d = null; for (let r = N - 1; r >= 0; r--) if (Hm[r][x] > y) { d = r; break; } return d; });
    const right = edgesFromGrid((u, y) => { const r = N - 1 - u; let d = null; for (let c = N - 1; c >= 0; c--) if (Hm[r][c] > y) { d = c; break; } return d; });
    const left = edgesFromGrid((u, y) => { const r = u; let d = null; for (let c = 0; c < N; c++) if (Hm[r][c] > y) { d = c; break; } return d; });
    const plan = []; const hv = (r, c) => (r < 0 || c < 0 || r >= N || c >= N) ? 0 : Hm[r][c];
    for (let r = 0; r < N; r++) for (let c = 0; c <= N; c++) if (hv(r, c - 1) !== hv(r, c)) plan.push([c, r, c, r + 1]);
    for (let r = 0; r <= N; r++) for (let c = 0; c < N; c++) if (hv(r - 1, c) !== hv(r, c)) plan.push([c, r, c + 1, r]);
    return { front, right, left, plan };
  };
  const sym3 = `<figure class="dl-cell"><figcaption>Third angle symbol</figcaption><svg viewBox="0 0 100 60" aria-hidden="true"><g stroke="#0b2545" stroke-width="2" fill="none"><circle cx="24" cy="30" r="16"/><circle cx="24" cy="30" r="7"/><path d="M52 23 L88 14 L88 46 L52 37 Z"/><line x1="2" y1="30" x2="96" y2="30" stroke-width="1" stroke-dasharray="8 3 2 3"/></g></svg></figure>`;
  const sym1 = `<figure class="dl-cell"><figcaption>First angle symbol</figcaption><svg viewBox="0 0 100 60" aria-hidden="true"><g stroke="#0b2545" stroke-width="2" fill="none"><path d="M10 23 L46 14 L46 46 L10 37 Z"/><circle cx="74" cy="30" r="16"/><circle cx="74" cy="30" r="7"/><line x1="2" y1="30" x2="96" y2="30" stroke-width="1" stroke-dasharray="8 3 2 3"/></g></svg></figure>`;
  const views = () => {
    const v = allViews();
    if (ang === '3') { q('views').innerHTML = `<div class="dl-ortho">${S_(v.plan, 'PLAN (from above)')}${sym3}${S_(v.front, 'FRONT ELEVATION')}${S_(v.right, 'END VIEW (from right)')}</div>`; q('note').innerHTML = '<p>Third angle: plan <b>above</b>, view from the right on the <b>right</b>.</p>'; }
    else { q('views').innerHTML = `<div class="dl-ortho">${S_(v.front, 'FRONT ELEVATION')}${S_(v.left, 'END VIEW (from left)')}${S_(v.plan, 'PLAN (from above)')}${sym1}</div>`; q('note').innerHTML = '<p>First angle: plan <b>below</b>, view from the left drawn on the <b>right</b>.</p>'; }
  };
  const map = () => { mapEl.innerHTML = Hm.map((row, r) => `<div role="row">${row.map((h, c) => `<button type="button" role="gridcell" data-r="${r}" data-c="${c}" style="--h:${h}" aria-label="Row ${r + 1} from the back, column ${c + 1}: ${h} cube${h === 1 ? '' : 's'}">${h || ''}</button>`).join('')}</div>`).join(''); };
  /* 3D: cubes as real meshes */
  let V = null, cubes = null, cubeGeo = null, cubeMat = null, edgeGeo = null, edgeMat = null;
  const build3D = () => { if (!V || !cubes) return; while (cubes.children.length) cubes.remove(cubes.children[0]); for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (let k = 0; k < Hm[r][c]; k++) { const m = new THREE.Mesh(cubeGeo, cubeMat); m.position.set(c + 0.5, k + 0.5, r + 0.5); m.castShadow = true; m.receiveShadow = true; m.add(new THREE.LineSegments(edgeGeo, edgeMat)); cubes.add(m); } V.dirty(); };
  const all = () => { map(); views(); build3D(); q('qbox').innerHTML = ''; };
  mapEl.addEventListener('click', e => { const b = e.target.closest('button[data-r]'); if (!b) return; const r = +b.dataset.r, c = +b.dataset.c; Hm[r][c] = (Hm[r][c] + 1) % 5; all(); const nb = mapEl.querySelector(`[data-r="${r}"][data-c="${c}"]`); if (nb) nb.focus(); });
  mapEl.addEventListener('keydown', e => { const b = e.target.closest('button[data-r]'); if (!b) return; let r = +b.dataset.r, c = +b.dataset.c; const k = e.key; if (k === 'ArrowUp') r--; else if (k === 'ArrowDown') r++; else if (k === 'ArrowLeft') c--; else if (k === 'ArrowRight') c++; else return; e.preventDefault(); r = clamp(r, 0, N - 1); c = clamp(c, 0, N - 1); const nb = mapEl.querySelector(`[data-r="${r}"][data-c="${c}"]`); if (nb) nb.focus(); });
  R.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => { const p = b.dataset.pre; if (p === 'clear') Hm = Hm.map(r => r.map(() => 0)); else if (p === 'rand') Hm = Hm.map(r => r.map(() => Math.random() < .3 ? 0 : 1 + Math.floor(Math.random() * 3))); else Hm = PRE[p].map(r => r.slice()); all(); });
  wireChoice(q('ang'), v => { ang = v; views(); });
  q('iso').onclick = () => { if (V) V.refit(); };
  /* quiz: which drawing is the named view? */
  q('quiz').onclick = () => {
    const v = allViews(); const opts = [['plan', 'the PLAN (from above)'], ['front', 'the FRONT ELEVATION'], ['right', 'the END VIEW from the right'], ['left', 'the END VIEW from the left']].map(([k, l]) => ({ k, l, svg: S_(v[k], '') }));
    const uniq = []; opts.forEach(o => { if (!uniq.some(u => u.svg === o.svg)) uniq.push(o); });
    if (uniq.length < 3) { q('qbox').innerHTML = '<p class="dl-small dl-muted">These views all look the same. Build a less symmetrical model first (try Steps or Random).</p>'; return; }
    const ask = rnd(uniq), choices = shuffle(uniq).slice(0, 4);
    q('qbox').innerHTML = `<p>Which drawing is <b>${ask.l}</b>?</p><div class="dl-ortho dl-ortho-q">${choices.map((o, i) => `<button type="button" class="dl-cellbtn" data-k="${o.k}" aria-label="Option ${String.fromCharCode(65 + i)}">${o.svg.replace('<figcaption></figcaption>', `<figcaption>Option ${String.fromCharCode(65 + i)}</figcaption>`)}</button>`).join('')}</div><p class="dl-res" data-pj="qres"></p>`;
    q('qbox').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const ok = b.dataset.k === ask.k; q('qbox').querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (x.dataset.k === ask.k) x.classList.add('dl-right'); else if (x === b) x.classList.add('dl-wrong'); }); const res = q('qres'); res.className = 'dl-res ' + (ok ? 'dl-ok' : 'dl-no'); res.textContent = ok ? 'Correct. ' + (ask.k === 'plan' ? 'The plan is the view from directly above.' : 'Picture yourself standing on that side of the model.') : 'Not quite: the correct drawing is outlined in green.'; });
  };
  all();
  ctx.whenNear(host, () => loadThree().then(() => {
    if (!ctx.alive) return;
    V = View3D(host, { label: 'Block model', ground: true });
    if (!V) return; ctx.on(() => V.dispose());
    cubeGeo = new THREE.BoxGeometry(1, 1, 1); edgeGeo = new THREE.EdgesGeometry(cubeGeo); cubeMat = new THREE.MeshStandardMaterial({ color: '#9fbcf2', roughness: .55, metalness: 0 }); edgeMat = new THREE.LineBasicMaterial({ color: '#0b2545' });
    V.load({ az: 0.78, el: 0.615, bounds: new THREE.Box3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(4, 4, 4)), build(K) {
      cubes = new THREE.Group(); const grid = new THREE.GridHelper(4, 4, 0x7fa6dc, 0xb9d0ee); grid.position.set(2, 0.005, 2);
      const f = new THREE.Object3D(); f.position.set(2, 0, 4.3); const rr = new THREE.Object3D(); rr.position.set(4.3, 0, 2);
      const root = K.g(cubes, grid, f, rr); K.lab(f, 'FRONT'); K.lab(rr, 'RIGHT'); return { root };
    } }, 'Your model');
    ctx.on(() => { cubeGeo.dispose(); edgeGeo.dispose(); cubeMat.dispose(); edgeMat.dispose(); });
    build3D();
  }).catch(() => { host.innerHTML = '<div class="dl-callout dl-warn"><p>The 3D model could not load. The plan grid and the views still work.</p></div>'; }), '200px');
  jumpTo(ctx, arg);
});

/* ---------------- DESIGN LAB ---------------- */
page('design', 'Design lab', 'The design process, a specification checker, percentiles, scale of production, recycling symbols and control systems.', 'Workshop', (ctx, arg) => {
  const R = ctx.root;
  const BINS = [['o', 'One-off'], ['b', 'Batch'], ['m', 'Mass']];
  R.innerHTML = `${H.head('Workshop · Product design', 'Design lab', 'Common content for every candidate: it is examined in Paper 1, drives your coursework, and appears in Paper 3 Section B questions.')}${H.hacks('design')}
  ${H.toc([['cycle', 'Design process'], ['spec', 'Specification builder'], ['research', 'Research'], ['aes', 'Function and aesthetics'], ['anthro', 'Anthropometrics'], ['scale', 'Scale of production'], ['society', 'Society'], ['sust', 'Sustainability'], ['recycle', 'Recycling symbols'], ['control', 'Control systems'], ['p1', 'Paper 1 tips']])}
  ${H.sec('cycle', 'The design process', `<div class="dl-grid dl-g2 dl-center-items"><div class="dl-card dl-cyclecard"><svg viewBox="0 0 400 400" data-ds="cyc" role="group" aria-label="Design process cycle"></svg></div>
   <div class="dl-card"><p class="dl-kicker" data-ds="cycn"></p><h3 data-ds="cyct"></h3><p data-ds="cycd" aria-live="polite"></p><div class="dl-row"><button type="button" class="dl-btn dl-ghost dl-sm" data-ds="prev">Previous stage</button><button type="button" class="dl-btn dl-sm" data-ds="next">Next stage</button></div><p class="dl-small dl-muted">Designing is <b>iterative</b>: you loop back and improve at every stage.</p></div></div>
   ${H.key('<b>Design brief</b>: a short statement of the problem and the product needed. <b>Specification</b>: a detailed list of measurable criteria the design must meet.')}`)}
  ${H.sec('spec', 'Specification builder (ACCESS FM)', H.lab('Build a specification', 'type points, then check them', `<label class="dl-field"><span>Product</span><input type="text" data-ds="prod" value="Desk tidy for a student"></label><div class="dl-grid dl-g2" data-ds="fields">${SPEC_F.map(([k, t, p]) => `<label class="dl-field"><span>${t}</span><textarea data-k="${k}" rows="2" placeholder="${esc(p)}"></textarea></label>`).join('')}</div>
   <div class="dl-row"><button type="button" class="dl-btn" data-ds="check">Check my specification</button><button type="button" class="dl-btn dl-ghost" data-ds="copy">Copy as list</button><button type="button" class="dl-btn dl-ghost" data-ds="ex">Fill an example</button></div><div data-ds="out" aria-live="polite"></div>`) + H.tip('A good spec point is <b>specific and testable</b>: "The desk tidy must not be larger than 200 × 150 × 120 mm so it fits on a small desk." Always add a reason.'))}
  ${H.sec('research', 'Research methods', `<div class="dl-grid dl-g2">${H.card('Primary (you collect it)', H.ul(['Questionnaires and surveys (sampling)', 'Interviews with users / experts', 'Observing people using products', 'Measuring users and spaces; testing materials', 'Disassembling / analysing existing products']))}${H.card('Secondary (someone else collected it)', H.ul(['Websites, online stores, reviews', 'Books, magazines, catalogues', 'Anthropometric data tables', 'Standards and regulations (e.g. toy safety)']))}</div><p><b>Analysing an existing product</b>: use ACCESS FM: Aesthetics, Cost, Customer, Environment, Safety, Size, Function, Materials (and Manufacture). Present data as bar/pie charts, tables or flow charts.</p>`)}
  ${H.sec('aes', 'Function and aesthetics', `<p>Function = how well the product does its job. Aesthetics = how it looks and feels. The syllabus elements of aesthetics:</p>${H.minis([['Line', 'straight, curved, thick/thin: leads the eye'], ['Shape', '2D outline: geometric or organic'], ['Form', '3D shape and volume'], ['Proportion', 'size of parts relative to each other (e.g. golden ratio)'], ['Space', 'gaps and negative space around parts'], ['Colour', 'warm/cool, contrast, harmony, brand, mood'], ['Texture', 'how the surface looks and feels: smooth, grained, matt']], 4)}`)}
  ${H.sec('anthro', 'Anthropometrics and ergonomics', `${H.key('<b>Anthropometrics</b> = measurements of the human body. <b>Ergonomics</b> = designing products to be comfortable, efficient and safe for people to use, using anthropometric data.')}<p>Designers usually design for the <b>5th to 95th percentile</b>: 90% of the population. A 95th percentile measurement means 95% of people are that size or smaller.</p>${H.lab('Which percentile?', 'choose for each design situation', `<div data-ds="pct">${PCT_Q.map((p, i) => `<div class="dl-qrow"><b>${p[0]}</b><div class="dl-chips" role="group" aria-label="${esc(p[0])}">${['5', '50', '95', '5 to 95'].map(o => `<button type="button" class="dl-chip" data-i="${i}" data-o="${o}">${o === '5 to 95' ? '5th–95th range' : o + 'th'}</button>`).join('')}</div><p class="dl-small" data-pcr="${i}" aria-live="polite"></p></div>`).join('')}</div><p class="dl-small dl-muted" data-ds="pcts"></p>`)}`)}
  ${H.sec('scale', 'Scale of production', `${H.table(['', 'One-off', 'Batch', 'Mass'], [['Quantity', 'One (or a few)', 'Set number of identical items', 'Very large numbers, continuous run'], ['Labour', 'Highly skilled craftspeople', 'Semi-skilled; workers/machines switch between batches', 'Low-skilled, specialised tasks; automation and robots'], ['Production aids', 'Few: hand tools, CNC for prototypes', 'Jigs, templates, moulds, formers', 'Dedicated machines, production lines, expensive moulds'], ['Cost per item', 'High', 'Medium', 'Low (high set-up cost)'], ['Examples', 'Wedding dress, prototype, bespoke kitchen, bridge', 'Bread, furniture ranges, limited edition trainers', 'Cars, phones, LEGO, drinks bottles']], 'Scale of production')}
   ${H.lab('Sort the products', 'tap an item, then tap a box', `<div class="dl-chips" data-ds="items" role="group" aria-label="Products to sort"></div><div class="dl-grid dl-g3" data-ds="bins"></div><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-ds="scheck">Check</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ds="sreset">Reset</button><span class="dl-res" data-ds="sres" aria-live="polite"></span></div>`)}`)}
  ${H.sec('society', 'Design and technology in society', `<div class="dl-grid dl-g3">${H.card('Social effects', '<p>Products change how we live and work: smartphones, automation replacing jobs, inclusive design for elderly/disabled users, cultural acceptability.</p>')}${H.card('Environmental effects', '<p>Use of finite resources, energy in manufacture and transport, pollution, waste and landfill, deforestation.</p>')}${H.card('Economic effects', '<p>Jobs and industries created or lost, global manufacturing, cheaper mass-produced goods, cost of disposal.</p>')}</div><p><b>Designers</b> create ideas and solutions; <b>artisans/craftspeople</b> make high-quality products by hand with specialist skills; <b>technologists/engineers</b> develop the technical systems, materials and manufacturing methods. Designers must consider a range of human needs: physical, safety, social, cultural and aesthetic.</p>`)}
  ${H.sec('sust', 'Environment and sustainability', `<div class="dl-grid dl-g2">${H.card('Finite (non-renewable) energy', '<p>Fossil fuels (coal, oil, natural gas) and nuclear (uranium). Will run out; fossil fuels release CO₂.</p>')}${H.card('Renewable ("almost infinite")', '<p>Solar, wind, hydroelectric, tidal, wave, geothermal, biomass. Products can conserve energy: insulation, LED lighting, efficient motors, standby switches, solar chargers.</p>')}</div><h3>The 6 Rs</h3>${H.minis([['Reduce', 'Use less material and energy; make products lighter and more efficient.'], ['Reuse', 'Use a product again for the same or a new purpose.'], ['Recycle', 'Reprocess the material into new products (thermoplastics, metals, paper).'], ['Rethink', 'Design differently: is there a better way to meet the need?'], ['Refuse', 'Do not accept unsustainable products/packaging.'], ['Repair', 'Design products that can be mended: easy disassembly, standard parts.']], 3)}
   ${H.ul(['<b>Sustainable materials:</b> FSC-certified timber, recycled plastics (rPET), materials that biodegrade, local sourcing.', '<b>Design for disassembly:</b> use KD fittings/screws instead of glue, label plastics, standard parts that can be reused.', '<b>Limited lifetime:</b> some products wear out or become obsolete (planned obsolescence): designers should consider the full life cycle.'])}`)}
  ${H.sec('recycle', 'Recycling symbols', `<div class="dl-grid dl-g5 dl-syms" data-ds="ric">${RIC.map((r, i) => `<button type="button" class="dl-sym" data-r="${i}" aria-pressed="false">${scopeIds(ricSvg(r[0], r[1]))}<span>${r[0]} · ${r[1]}</span></button>`).join('')}${RIC_OTH.map((o, i) => `<button type="button" class="dl-sym" data-o="${i}" aria-pressed="false">${scopeIds(o[3])}<span>${o[1]}</span></button>`).join('')}</div><div class="dl-card" data-ds="ricinfo" aria-live="polite"><p class="dl-muted">Tap a symbol.</p></div>`)}
  ${H.sec('control', 'Control systems', H.card('', `<div class="dl-diag">${scopeIds(`<svg viewBox="0 0 640 170" role="img" aria-label="Input, process, output with feedback loop"><defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#0b2545"/></marker><marker id="ah2" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e8742a"/></marker></defs>
   <rect x="20" y="40" width="150" height="60" rx="10" fill="#e3eefc" stroke="#1f5fd1" stroke-width="2"/><text x="95" y="68" text-anchor="middle" font-weight="700" font-size="18" fill="#0b2545">INPUT</text><text x="95" y="88" text-anchor="middle" font-size="12" fill="#33507a">sensor, switch</text>
   <rect x="245" y="40" width="150" height="60" rx="10" fill="#e3eefc" stroke="#1f5fd1" stroke-width="2"/><text x="320" y="68" text-anchor="middle" font-weight="700" font-size="18" fill="#0b2545">PROCESS</text><text x="320" y="88" text-anchor="middle" font-size="12" fill="#33507a">controller / mechanism</text>
   <rect x="470" y="40" width="150" height="60" rx="10" fill="#e3eefc" stroke="#1f5fd1" stroke-width="2"/><text x="545" y="68" text-anchor="middle" font-weight="700" font-size="18" fill="#0b2545">OUTPUT</text><text x="545" y="88" text-anchor="middle" font-size="12" fill="#33507a">motor, lamp, heater</text>
   <path d="M170 70 L240 70 M395 70 L465 70" stroke="#0b2545" stroke-width="3" marker-end="url(#ah)"/><path d="M545 100 L545 145 L95 145 L95 105" stroke="#e8742a" stroke-width="3" fill="none" stroke-dasharray="7 5" marker-end="url(#ah2)"/><text x="320" y="162" text-anchor="middle" font-size="13" fill="#b4531a" font-weight="700">FEEDBACK (closed loop)</text></svg>`)}</div>
   <p><b>Open loop:</b> no feedback: a toaster timer runs whether the bread is done or not. <b>Closed loop:</b> feedback adjusts the output: a thermostat measures temperature and switches the heater on/off. Example: street light: input LDR, process transistor/IC, output lamp.</p>`))}
  ${H.sec('p1', 'Paper 1: how to score well', H.card('', H.ul(['You answer <b>one</b> of three questions on A3 sheets in 1 h 15 min. Choose the context you can design for best.', 'Typical parts: <b>specification points</b> (other than those given) → <b>a range of ideas</b> (usually three, clearly different) → <b>evaluation</b> of ideas → <b>development</b> of one idea (materials, construction details, joints, fixings, dimensions) → a <b>detailed final solution</b>/making details. Check the mark allocation on the paper and spend time to match it.', 'Ideas must be genuinely <b>different</b>: different mechanisms, forms or materials, not the same idea in three colours.', '<b>Annotate</b> every sketch: function, materials, sizes, how it is made and joined.', 'Use colour/tone to show form and materials but do not waste time on decoration.', 'Bring the right equipment: pencils, fine liners, colour pencils, ruler, eraser, compass (check the Cambridge FAQ).'])))}
  ${H.learn('design')}`;
  const q = s => R.querySelector(`[data-ds="${s}"]`);
  /* cycle */
  const svg = q('cyc'); let g = ''; const Rr = 145, cx = 200, cy = 200; let cur = 0;
  g += `<circle cx="200" cy="200" r="${Rr}" fill="none" stroke="#d6e4f6" stroke-width="16"/><circle cx="200" cy="200" r="${Rr}" fill="none" stroke="#a9c6ea" stroke-width="1.5" stroke-dasharray="4 6"/>`;
  STAGES.forEach((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / STAGES.length; const x = cx + Rr * Math.cos(a), y = cy + Rr * Math.sin(a); g += `<g class="dl-st" data-i="${i}" tabindex="0" role="button" aria-label="Stage ${i + 1}: ${esc(s[0])}"><circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="#1f5fd1" stroke-width="2.5"/><text x="${x}" y="${y - 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#1f5fd1">${i + 1}</text>${s[0].split(/ (?!&)/).map((w, j, arr) => `<text x="${x}" y="${y + 10 + j * 12 - (arr.length - 1) * 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0b2545">${w}</text>`).join('')}</g>`; });
  g += `<text x="200" y="196" text-anchor="middle" font-weight="800" font-size="22" fill="#0b2545">Design</text><text x="200" y="220" text-anchor="middle" font-weight="800" font-size="22" fill="#0b2545">process</text>`;
  svg.innerHTML = g;
  const sel = i => { cur = (i + STAGES.length) % STAGES.length; svg.querySelectorAll('.dl-st').forEach(e => e.classList.toggle('dl-on', +e.dataset.i === cur)); q('cycn').textContent = `Stage ${cur + 1} of ${STAGES.length}`; q('cyct').textContent = STAGES[cur][0]; q('cycd').textContent = STAGES[cur][1]; };
  svg.addEventListener('click', e => { const s = e.target.closest('.dl-st'); if (s) sel(+s.dataset.i); });
  svg.addEventListener('keydown', e => { const s = e.target.closest('.dl-st'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel(+s.dataset.i); } });
  q('prev').onclick = () => sel(cur - 1); q('next').onclick = () => sel(cur + 1); sel(0);
  /* spec builder (saved as you type) */
  const fields = [...q('fields').querySelectorAll('textarea')]; const saved = LS.get('spec', null);
  if (saved) { q('prod').value = saved.prod || q('prod').value; fields.forEach((t, i) => t.value = (saved.v || [])[i] || ''); }
  const keep = () => LS.set('spec', { prod: q('prod').value, v: fields.map(t => t.value) });
  q('fields').addEventListener('input', keep); q('prod').addEventListener('input', keep);
  const vals = () => fields.map((t, i) => [SPEC_F[i][1], t.value.trim()]).filter(x => x[1]);
  q('ex').onclick = () => { fields.forEach((t, i) => t.value = SPEC_EX[i]); keep(); };
  q('check').onclick = () => {
    const v = vals(); if (!v.length) { q('out').innerHTML = '<p class="dl-res dl-no">Write at least one point first.</p>'; return; }
    const vague = /\b(nice|good|cheap|easy|small|big|large|strong|pretty|cool|attractive|safe|light)\b/i; let good = 0;
    q('out').innerHTML = `<h4>${esc(q('prod').value || 'Product')}: specification</h4><ol class="dl-specout">${v.map(([cat, t]) => { const iss = []; if (!/\d/.test(t)) iss.push('add a number/measurement'); if (vague.test(t) && !/\d/.test(t)) iss.push('vague word: "' + t.match(vague)[0] + '"'); if (!/\bmust|should|will\b/i.test(t)) iss.push('start with "must…"'); if (!/(so|because|to )/i.test(t)) iss.push('add a reason ("so that…")'); if (!iss.length) good++; return `<li><b>${cat}:</b> ${esc(t)} ${iss.length ? `<span class="dl-pill dl-pill-no">${iss.join(' · ')}</span>` : '<span class="dl-pill dl-pill-ok">measurable</span>'}</li>`; }).join('')}</ol><p class="dl-small dl-muted">${good} of ${v.length} points are measurable with a reason.</p>`;
  };
  q('copy').onclick = () => copyText(`${q('prod').value} – specification\n` + vals().map(([c, t], i) => `${i + 1}. ${t}`).join('\n'));
  /* percentiles */
  let pcOk = 0; const pcDone = new Set();
  q('pct').addEventListener('click', e => { const b = e.target.closest('.dl-chip'); if (!b) return; const i = +b.dataset.i, p = PCT_Q[i]; const ok = b.dataset.o === p[1]; if (!pcDone.has(i)) { pcDone.add(i); if (ok) pcOk++; } b.parentElement.querySelectorAll('.dl-chip').forEach(x => { x.classList.toggle('dl-right', x.dataset.o === p[1] && ok); x.classList.toggle('dl-wrong', x === b && !ok); }); R.querySelector(`[data-pcr="${i}"]`).innerHTML = `<span class="dl-res ${ok ? 'dl-ok' : 'dl-no'}">${ok ? 'Correct.' : 'Not quite.'}</span> ${p[2]}`; q('pcts').textContent = `First tries: ${pcOk} correct out of ${pcDone.size}.`; });
  /* sorter */
  let pick = null; const place = {};
  const drawS = () => {
    q('items').innerHTML = SORT_ITEMS.map((it, i) => place[i] ? '' : `<button type="button" class="dl-chip" data-i="${i}" aria-pressed="${pick === i}">${it[0]}</button>`).join('') || '<span class="dl-muted dl-small">All placed: press Check.</span>';
    q('bins').innerHTML = BINS.map(([k, t]) => `<div class="dl-bin" data-b="${k}"><button type="button" class="dl-bin-h" data-b="${k}">${t}${pick !== null ? ' <span class="dl-small">(place here)</span>' : ''}</button><div class="dl-chips">${SORT_ITEMS.map((it, i) => place[i] === k ? `<button type="button" class="dl-chip" data-p="${i}" title="Tap to take it back">${it[0]}</button>` : '').join('')}</div></div>`).join('');
  };
  q('items').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; pick = +b.dataset.i; drawS(); const f = q('bins').querySelector('.dl-bin-h'); if (f) f.focus(); };
  q('bins').onclick = e => { const p = e.target.closest('[data-p]'); if (p) { delete place[p.dataset.p]; drawS(); return; } const bin = e.target.closest('[data-b]'); if (bin && pick !== null) { place[pick] = bin.dataset.b; pick = null; drawS(); const f = q('items').querySelector('[data-i]'); if (f) f.focus(); } };
  q('scheck').onclick = () => { let ok = 0; q('bins').querySelectorAll('[data-p]').forEach(b => { const i = +b.dataset.p; const r = SORT_ITEMS[i][1] === place[i]; b.classList.add(r ? 'dl-right' : 'dl-wrong'); if (r) ok++; }); const res = q('sres'); res.className = 'dl-res ' + (ok === SORT_ITEMS.length ? 'dl-ok' : 'dl-no'); res.textContent = `${ok} / ${SORT_ITEMS.length} correct${ok === SORT_ITEMS.length ? ': brilliant!' : '. Red ones are in the wrong box.'}`; };
  q('sreset').onclick = () => { for (const k in place) delete place[k]; pick = null; q('sres').textContent = ''; drawS(); };
  drawS();
  /* recycling */
  q('ric').onclick = e => { const s = e.target.closest('.dl-sym'); if (!s) return; q('ric').querySelectorAll('.dl-sym').forEach(x => x.setAttribute('aria-pressed', String(x === s)));
    if (s.dataset.r !== undefined) { const r = RIC[s.dataset.r]; q('ricinfo').innerHTML = `<h3>${r[0]}: ${r[1]}</h3><p><b>Products:</b> ${r[2]}</p><p><b>Recycling:</b> ${r[3]}</p><p class="dl-small dl-muted">This is the Resin Identification Code: it tells you which plastic it is, not that it will be recycled.</p>`; }
    else { const o = RIC_OTH[s.dataset.o]; q('ricinfo').innerHTML = `<h3>${o[1]}</h3><p>${o[2]}</p>`; } };
  jumpTo(ctx, arg);
});
