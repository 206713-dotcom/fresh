/* Fresh Mathematics: visual effects for the Games. One full-screen canvas for particles (sparks, confetti, fire, damage numbers),
   screen shake and flashes, plus animated scenes: the Dragon (Boss Battle), the Climber (Equation Ladder) and the Warp tunnel (Sprint). */
(function () {
  'use strict';
  const still = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cv = null, g = null, W = 0, H = 0, dpr = 1, parts = [], texts = [], raf = 0;
  function ensure() {
    if (cv && cv.isConnected) return;
    cv = document.createElement('canvas'); cv.className = 'fx-layer'; document.body.appendChild(cv); g = cv.getContext('2d');
    const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
  }
  function loop() {
    raf = 0; if (!g) return; g.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.life > 0); texts = texts.filter(t => t.life > 0);
    for (const p of parts) {
      p.vx *= p.drag; p.vy = p.vy * p.drag + p.grav; p.x += p.vx; p.y += p.vy; p.life -= 1; p.rot += p.vr;
      const a = Math.max(0, p.life / p.max);
      g.save(); g.globalAlpha = a; g.translate(p.x, p.y); g.rotate(p.rot);
      if (p.kind === 'conf') { g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
      else { g.globalCompositeOperation = 'lighter'; const r = p.s * (p.kind === 'fire' ? 0.6 + a : 1); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, p.c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }
      g.restore();
    }
    for (const t of texts) { t.y += t.vy; t.vy *= 0.95; t.life--; const a = Math.min(1, t.life / 25); g.save(); g.globalAlpha = a; g.font = `700 ${t.size}px Jost, system-ui, sans-serif`; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = 'rgba(0,0,0,.55)'; g.strokeText(t.s, t.x, t.y); g.fillStyle = t.c; g.fillText(t.s, t.x, t.y); g.restore(); }
    if (parts.length || texts.length) raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const centre = el => { if (!el) return [innerWidth / 2, innerHeight / 2]; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const FX = {
    burst(el, opt) { if (still()) return; ensure(); opt = opt || {}; const [x, y] = Array.isArray(el) ? el : centre(el), n = opt.n || 46, cols = opt.colors || ['#7dffc4', '#ffd84a', '#5cc8ff', '#ff7ab6', '#ffffff'];
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = (opt.speed || 7) * (0.35 + Math.random()); parts.push({ kind: opt.kind || (i % 3 ? 'spark' : 'conf'), x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (opt.up || 2), grav: opt.grav === undefined ? 0.18 : opt.grav, drag: 0.97, s: 4 + Math.random() * (opt.size || 7), c: cols[i % cols.length], life: 40 + Math.random() * 30, max: 70, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3 }); }
      kick(); },
    fire(from, to, opt) { if (still()) return; ensure(); opt = opt || {}; const [x0, y0] = Array.isArray(from) ? from : centre(from), [x1, y1] = Array.isArray(to) ? to : centre(to), n = opt.n || 90;
      for (let i = 0; i < n; i++) { const k = Math.random(), sp = 9 + Math.random() * 8, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, delay = i * 0.6;
        parts.push({ kind: 'fire', x: x0 - dx / L * delay * 2, y: y0 - dy / L * delay * 2, vx: dx / L * sp + (Math.random() - 0.5) * 3, vy: dy / L * sp + (Math.random() - 0.5) * 3, grav: -0.04, drag: 0.985, s: 14 + k * 26, c: opt.color || ['rgba(255,240,180,1)', 'rgba(255,170,40,1)', 'rgba(255,80,20,1)', 'rgba(255,40,10,.9)'][i % 4], life: L / sp + 10 + Math.random() * 12, max: L / sp + 22, rot: 0, vr: 0 }); }
      kick(); },
    bolt(from, to, color) { if (still()) return; ensure(); const [x0, y0] = Array.isArray(from) ? from : centre(from), [x1, y1] = Array.isArray(to) ? to : centre(to);
      for (let i = 0; i < 40; i++) { const k = i / 40; parts.push({ kind: 'spark', x: x0 + (x1 - x0) * k + (Math.random() - 0.5) * 10, y: y0 + (y1 - y0) * k + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, grav: 0, drag: 0.9, s: 10 + Math.random() * 12, c: color || 'rgba(140,230,255,1)', life: 14 + k * 16, max: 30, rot: 0, vr: 0 }); }
      kick(); },
    text(s, el, opt) { ensure(); opt = opt || {}; const [x, y] = Array.isArray(el) ? el : centre(el); texts.push({ s, x: x + (Math.random() - 0.5) * 30, y, vy: -(opt.rise || 3), life: opt.life || 60, size: opt.size || 34, c: opt.color || '#ffd84a' }); kick(); },
    shake(el, power) { if (still() || !el) return; el.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${-power || -8}px, 3px)` }, { transform: `translate(${power || 8}px, -3px)` }, { transform: `translate(${-(power || 8) / 2}px, 2px)` }, { transform: 'translate(0,0)' }], { duration: 380, easing: 'ease-out' }); },
    flash(el, color) { if (!el) return; const f = document.createElement('div'); f.className = 'fx-flash'; f.style.background = color || 'rgba(255,60,40,.35)'; el.appendChild(f); setTimeout(() => f.remove(), 450); },
    pop(el) { if (!el || still()) return; el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,1.6,.5,1)' }); },
    clear() { parts = []; texts = []; if (g) g.clearRect(0, 0, W, H); }
  };

  /* ---------- the Dragon: a procedurally drawn, breathing, wing-flapping dragon on a canvas ---------- */
  function Dragon(canvas, look) {
    const c = canvas.getContext('2d'); let w = 0, h = 0, t = 0, hurt = 0, rage = 0, dead = 0, breath = 0, run = true; look = look || {};
    const body = look.body || ['#1d6b4f', '#0b3527'], belly = look.belly || '#e8c66a', eye = look.eye || '#ffdb3a', wing = look.wing || ['#2b8a66', '#0d3f2e'];
    const size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; canvas.width = w * d; canvas.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); };
    size(); const ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(canvas);
    const embers = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), v: 0.001 + Math.random() * 0.003, s: 1 + Math.random() * 2.5 }));
    function wingShape(side, flap) {
      c.save(); c.scale(side, 1); c.rotate(-0.25 - flap * 0.55);
      const gr = c.createLinearGradient(0, 0, 230, -120); gr.addColorStop(0, wing[0]); gr.addColorStop(1, wing[1]); c.fillStyle = gr; c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(70, -150, 230, -150); c.lineTo(205, -110); c.quadraticCurveTo(190, -60, 215, -30); c.quadraticCurveTo(160, -40, 150, 5); c.quadraticCurveTo(110, -15, 95, 30); c.quadraticCurveTo(60, 5, 0, 30); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(230, -150); c.moveTo(0, 0); c.lineTo(215, -30); c.moveTo(0, 0); c.lineTo(150, 5); c.moveTo(0, 0); c.lineTo(95, 30); c.stroke(); c.restore();
    }
    function draw() {
      if (!run) return; requestAnimationFrame(draw); if (!w) return; t += 1 / 60;
      c.clearRect(0, 0, w, h);
      // the cave: a dark glow and drifting embers
      const bg = c.createRadialGradient(w / 2, h * 0.55, 10, w / 2, h * 0.55, Math.max(w, h) * 0.75); bg.addColorStop(0, rage > 0 ? '#5a1a0c' : '#2a1d3a'); bg.addColorStop(1, '#07060d'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
      for (const e of embers) { e.y -= e.v; if (e.y < -0.05) { e.y = 1.05; e.x = Math.random(); } c.fillStyle = `rgba(255,${120 + e.s * 40 | 0},40,${0.35 + 0.3 * Math.sin(t * 3 + e.x * 20)})`; c.beginPath(); c.arc(e.x * w, e.y * h, e.s, 0, 7); c.fill(); }
      const k = Math.min(w / 620, h / 360) * (dead ? Math.max(0.2, 1 - dead * 0.4) : 1), cx = w / 2, cy = h * 0.58 + Math.sin(t * 1.6) * 6 + dead * 60;
      const flap = (Math.sin(t * (rage > 0 ? 7 : 3.2)) + 1) / 2;
      c.save(); c.translate(cx + (hurt > 0 ? (Math.random() - 0.5) * 14 : 0), cy); c.scale(k, k); c.globalAlpha = dead ? Math.max(0, 1 - dead) : 1;
      if (hurt > 0) c.filter = 'brightness(2.2) saturate(0.4)';
      // wings behind
      c.save(); c.translate(-40, -40); wingShape(-1, flap); c.restore(); c.save(); c.translate(40, -40); wingShape(1, flap); c.restore();
      // tail
      c.strokeStyle = body[1]; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(90, 110, 170 + Math.sin(t * 2) * 20, 60, 200, 110 + Math.sin(t * 2.4) * 15); c.stroke();
      c.fillStyle = body[1]; c.beginPath(); const tx = 200, ty = 110 + Math.sin(t * 2.4) * 15; c.moveTo(tx, ty - 14); c.lineTo(tx + 34, ty + 4); c.lineTo(tx, ty + 16); c.fill();
      // body
      const bgr = c.createRadialGradient(-20, -20, 10, 0, 0, 120); bgr.addColorStop(0, body[0]); bgr.addColorStop(1, body[1]); c.fillStyle = bgr;
      c.beginPath(); c.ellipse(0, 10, 85, 70, 0, 0, 7); c.fill();
      c.fillStyle = belly; c.globalAlpha *= 0.9; c.beginPath(); c.ellipse(0, 30, 48, 48, 0, 0, 7); c.fill(); c.globalAlpha = dead ? Math.max(0, 1 - dead) : 1;
      c.strokeStyle = 'rgba(120,80,20,.35)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, 30 + i * 2, 40 - i * 9, 0.3, Math.PI - 0.3); c.stroke(); }
      // legs
      c.fillStyle = body[1]; [[-55, 60], [55, 60]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 24, 30, 0, 0, 7); c.fill(); c.fillStyle = '#f2efe4'; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + i * 10 - 4, y + 26); c.lineTo(x + i * 10, y + 40); c.lineTo(x + i * 10 + 4, y + 26); c.fill(); } c.fillStyle = body[1]; });
      // neck and head (the head bobs; it rears back when it breathes fire)
      const hb = breath > 0 ? -18 * Math.sin(Math.min(1, breath) * Math.PI) : 0, hx = Math.sin(t * 1.3) * 8, hy = -95 + Math.sin(t * 1.6 + 1) * 5 + hb;
      c.strokeStyle = body[0]; c.lineWidth = 40; c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(hx * 0.5, -60, hx, hy + 20); c.stroke();
      c.save(); c.translate(hx, hy);
      // horns
      c.fillStyle = '#efe3c2'; [[-1], [1]].forEach(([s]) => { c.beginPath(); c.moveTo(s * 22, -18); c.quadraticCurveTo(s * 48, -60, s * 30, -78); c.quadraticCurveTo(s * 34, -46, s * 10, -22); c.fill(); });
      const hgr = c.createLinearGradient(0, -40, 0, 40); hgr.addColorStop(0, body[0]); hgr.addColorStop(1, body[1]); c.fillStyle = hgr;
      c.beginPath(); c.moveTo(-38, -10); c.quadraticCurveTo(-40, -42, 0, -44); c.quadraticCurveTo(40, -42, 38, -10); c.quadraticCurveTo(34, 30, 14, 44); c.lineTo(-14, 44); c.quadraticCurveTo(-34, 30, -38, -10); c.fill();
      // eyes with glow
      [[-17], [17]].forEach(([x]) => { c.save(); c.shadowColor = rage > 0 ? '#ff3b1f' : eye; c.shadowBlur = 18; c.fillStyle = rage > 0 ? '#ff5a2a' : eye; c.beginPath(); c.ellipse(x, -12, 9, 6, x < 0 ? 0.35 : -0.35, 0, 7); c.fill(); c.restore(); c.fillStyle = '#111'; c.beginPath(); c.ellipse(x, -12, 2.2, 5.5, 0, 0, 7); c.fill(); });
      // nostrils and mouth (open while breathing fire)
      c.fillStyle = '#081a12'; c.beginPath(); c.arc(-7, 24, 3, 0, 7); c.arc(7, 24, 3, 0, 7); c.fill();
      const mo = breath > 0 ? Math.sin(Math.min(1, breath) * Math.PI) * 16 : 2; c.fillStyle = '#3a0a06'; c.beginPath(); c.ellipse(0, 36, 18, mo, 0, 0, Math.PI); c.fill();
      if (breath > 0) { c.save(); c.shadowColor = '#ffb020'; c.shadowBlur = 30; c.fillStyle = 'rgba(255,190,60,.9)'; c.beginPath(); c.ellipse(0, 38, 12, mo * 0.6, 0, 0, Math.PI); c.fill(); c.restore(); }
      c.restore(); c.restore();
      if (hurt > 0) hurt -= 1 / 60; if (rage > 0) rage -= 1 / 60; if (breath > 0) breath += 1 / 40; if (breath > 1.2) breath = 0; if (dead > 0 && dead < 1.2) dead += 1 / 90;
    }
    requestAnimationFrame(draw);
    return {
      hurt() { hurt = 0.35; }, roar() { rage = 1.2; breath = 0.01; },
      mouth() { const r = canvas.getBoundingClientRect(), k = Math.min(w / 620, h / 360); return [r.left + w / 2 + Math.sin(t * 1.3) * 8 * k, r.top + h * 0.58 + (-95 + 36) * k]; },
      die() { dead = 0.01; }, stop() { run = false; if (ro) ro.disconnect(); }
    };
  }

  /* ---------- the Climber: a glowing ladder into the night with a little climber ---------- */
  function Climber(canvas) {
    const c = canvas.getContext('2d'); let w = 0, h = 0, t = 0, rung = 0, shown = 0, fall = 0, run = true;
    const size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; canvas.width = w * d; canvas.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); };
    size(); const stars = Array.from({ length: 70 }, () => [Math.random(), Math.random() * 3, Math.random() * 1.5 + 0.3]);
    function draw() {
      if (!run) return; requestAnimationFrame(draw); if (!w) { size(); return; } t += 1 / 60; shown += (rung - shown) * 0.08; if (fall > 0) fall -= 0.02;
      const cam = shown * 34; c.clearRect(0, 0, w, h);
      const sky = c.createLinearGradient(0, 0, 0, h); const up = Math.min(1, shown / 18); sky.addColorStop(0, `hsl(${230 - up * 30},55%,${10 + up * 4}%)`); sky.addColorStop(1, `hsl(${160 - up * 60},45%,${22 - up * 8}%)`); c.fillStyle = sky; c.fillRect(0, 0, w, h);
      for (const s of stars) { const y = ((s[1] * h + cam * 0.3) % (h * 3)) - h; c.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * Math.sin(t * 2 + s[0] * 30)})`; c.fillRect(s[0] * w, y, s[2], s[2]); }
      const lx = w / 2 - 30, rx = w / 2 + 30, base = h - 30 + cam;
      c.save(); c.shadowColor = '#7dffc4'; c.shadowBlur = 14; c.strokeStyle = '#a8ffd9'; c.lineWidth = 4; c.beginPath(); c.moveTo(lx, base); c.lineTo(lx, -10); c.moveTo(rx, base); c.lineTo(rx, -10); c.stroke();
      for (let i = 0; i < 40; i++) { const y = base - i * 34; if (y < -20 || y > h + 20) continue; c.strokeStyle = i < rung ? '#ffd84a' : '#a8ffd9'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, y); c.lineTo(rx, y); c.stroke(); if (i % 3 === 0 && i) { c.shadowBlur = 0; c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '500 12px Jost, sans-serif'; c.fillText(String(i), rx + 12, y + 4); c.shadowBlur = 14; } }
      c.restore();
      // the climber
      const py = base - shown * 34 - 22 + (fall > 0 ? Math.sin(fall * 20) * 6 : 0), sw = Math.sin(t * 8) * (Math.abs(rung - shown) > 0.05 ? 1 : 0.2);
      c.save(); c.translate(w / 2, py); c.fillStyle = '#ffb648'; c.beginPath(); c.arc(0, -26, 9, 0, 7); c.fill(); c.strokeStyle = '#ffe0a8'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -17); c.lineTo(0, 6); c.moveTo(0, -10); c.lineTo(-24, -20 + sw * 8); c.moveTo(0, -10); c.lineTo(24, -20 - sw * 8); c.moveTo(0, 6); c.lineTo(-22, 22 - sw * 6); c.moveTo(0, 6); c.lineTo(22, 22 + sw * 6); c.stroke(); c.restore();
    }
    requestAnimationFrame(draw);
    return { set(r) { rung = r; }, slip() { fall = 1; }, stop() { run = false; } };
  }

  window.ArcadeFX = Object.assign(FX, { Dragon, Climber });
})();
