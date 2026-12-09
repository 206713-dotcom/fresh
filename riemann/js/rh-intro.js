// The opening film: the history before the hypothesis and the life of Bernhard Riemann, in twelve short scenes drawn
// live on a canvas, framed like cinema (wide bars, film grain, slow camera moves, candlelight). The two portraits are
// public-domain pictures (Riemann, photograph of 1863; Gauss, painting by C. A. Jensen, 1840) in riemann/img/.
// Every number shown is computed here from the real mathematics (rh-math.js). It plays only when the student presses
// play, rests when paused, hidden or scrolled away, and is narrated by riemann/audio/intro.json + intro.mp3 when the
// recording matches its captions (.riemann-narration, `render.mjs --intro`).
(function () {
  'use strict';
  const R = window.RH;
  const W = 1280, H = 720, BAR = 84, PT = BAR, PB = H - BAR;   // the picture sits between the bars
  const SCRIPT_SRC = document.currentScript && document.currentScript.src;
  const SANS = 'Jost, system-ui, sans-serif', SERIF = "'Source Serif 4', Georgia, serif";
  const C = { bg: '#050605', ink: '#f1e9d8', cream: '#eadfc6', paper: '#dccdaa', sepia: '#a48a63', dim: '#9a917f',
    gold: '#f3c77a', amber: '#f0a35e', ember: '#d0662d', lime: '#dcef9f', sky: '#8ec5ff', inkDark: '#2a1c10' };
  const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- small tools ----------
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const seg = (u, a, b) => clamp((u - a) / (b - a));
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const sm = (x) => x * x * (3 - 2 * x);
  const lerp = (a, b, f) => a + (b - a) * f;
  const fmt = (n, d = 0) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const HAS_LS = (() => { try { return 'letterSpacing' in document.createElement('canvas').getContext('2d'); } catch (e) { return false; } })();
  function setFont(g, o) { g.font = (o.italic ? 'italic ' : '') + (o.w || 400) + ' ' + (o.size || 20) + 'px ' + (o.serif ? SERIF : SANS); }
  function txt(g, s, x, y, o) {
    o = o || {};
    const a = o.alpha == null ? 1 : clamp(o.alpha);
    if (a <= 0.003) return;
    setFont(g, o);
    g.fillStyle = o.color || C.ink;
    g.textAlign = o.align || 'left';
    g.textBaseline = o.base || 'alphabetic';
    if (HAS_LS) g.letterSpacing = (o.ls || 0) + 'px';
    g.globalAlpha = a;
    g.fillText(s, x, y);
    g.globalAlpha = 1;
    if (HAS_LS) g.letterSpacing = '0px';
  }
  function measure(g, s, o) { setFont(g, o); if (HAS_LS) g.letterSpacing = (o.ls || 0) + 'px'; const w = g.measureText(s).width; if (HAS_LS) g.letterSpacing = '0px'; return w; }
  // text typed out a letter at a time
  function typed(g, s, x, y, o, p) { const n = Math.floor(s.length * clamp(p) + 0.0001); if (n > 0) txt(g, s.slice(0, n), x, y, o); return n; }
  // text written by a pen: revealed left to right behind a soft edge; returns where the pen is
  function inked(g, s, x, y, o, p) {
    p = clamp(p); if (p <= 0) return null;
    const w = measure(g, s, o), al = o.align || 'left', x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    const size = o.size || 20, edge = x0 + w * p;
    g.save(); g.beginPath(); g.rect(x0 - 4, y - size * 1.3, edge - x0 + 4, size * 1.8); g.clip();
    txt(g, s, x, y, o); g.restore();
    return p < 1 ? [edge, y - size * 0.25] : null;
  }
  function line(g, x0, y0, x1, y1, col, w, a, dash) {
    g.strokeStyle = col; g.lineWidth = w || 1; g.globalAlpha = a == null ? 1 : clamp(a);
    if (dash) g.setLineDash(dash);
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  }
  function dot(g, x, y, r, col, a) { g.fillStyle = col; g.globalAlpha = a == null ? 1 : clamp(a); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; }
  function ring(g, x, y, r, col, w, a) { g.strokeStyle = col; g.lineWidth = w || 1.5; g.globalAlpha = a == null ? 1 : clamp(a); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.globalAlpha = 1; }
  function poly(g, pts, col, w, a, close) {
    if (pts.length < 4) return;
    g.strokeStyle = col; g.lineWidth = w || 1.5; g.globalAlpha = a == null ? 1 : clamp(a); g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    if (close) g.closePath(); g.stroke(); g.globalAlpha = 1;
  }
  function vgrad(g, x, y, w, h, stops) {
    const gr = g.createLinearGradient(0, y, 0, y + h); stops.forEach(([o, c]) => gr.addColorStop(o, c));
    g.fillStyle = gr; g.fillRect(x, y, w, h);
  }
  // a pool of warm light (added on top, so it lights what is under it)
  function glow(g, x, y, r, rgb, a) {
    if (a <= 0) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(0.35, `rgba(${rgb},${a * 0.45})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  }
  // a small caption card: year, name, line
  function card(g, x, y, year, name, sub, a, o) {
    o = o || {};
    if (a <= 0) return;
    const dy = (1 - a) * 10;
    txt(g, year, x, y + dy, { size: o.ys || 30, w: 600, color: o.yc || C.gold, alpha: a, ls: 1 });
    if (name) txt(g, name, x, y + 40 + dy, { size: o.ns || 28, serif: true, color: C.ink, alpha: a });
    if (sub) txt(g, sub, x, y + 74 + dy, { size: o.ss || 20, serif: true, italic: true, color: C.dim, alpha: a });
  }
  // a candle: body, wick and a flame that breathes
  function candle(g, x, base, h, t, s) {
    s = s || 1;
    const top = base - h * s, fl = Math.sin(t * 9.1) * 0.5 + Math.sin(t * 13.7 + 1) * 0.35 + Math.sin(t * 3.3) * 0.4;
    const fh = (34 + fl * 3) * s, sway = Math.sin(t * 2.1) * 1.6 * s + fl * 0.6;
    glow(g, x + sway, top - fh * 0.45, 560 * s, '255,170,90', 0.2 + fl * 0.012);
    // holder
    g.fillStyle = '#3a2a1b'; g.beginPath(); g.ellipse(x, base + 4 * s, 46 * s, 10 * s, 0, 0, 7); g.fill();
    g.fillStyle = '#5b4229'; g.beginPath(); g.ellipse(x, base, 40 * s, 8 * s, 0, 0, 7); g.fill();
    // body, lit from the flame side
    const gb = g.createLinearGradient(x - 16 * s, 0, x + 16 * s, 0);
    gb.addColorStop(0, '#9c8c6e'); gb.addColorStop(0.45, '#efe4ca'); gb.addColorStop(1, '#8a7a5d');
    g.fillStyle = gb; g.fillRect(x - 15 * s, top, 30 * s, h * s);
    g.fillStyle = '#f6edd6'; g.beginPath(); g.ellipse(x, top, 15 * s, 4 * s, 0, 0, 7); g.fill();
    line(g, x, top, x + sway * 0.2, top - 9 * s, '#1a120a', 2 * s);
    // flame
    const fx = x + sway, fy = top - 8 * s;
    const gf = g.createRadialGradient(fx, fy - fh * 0.32, 1, fx, fy - fh * 0.32, fh * 0.75);
    gf.addColorStop(0, '#fffbe8'); gf.addColorStop(0.35, '#ffd98a'); gf.addColorStop(0.75, '#f08a3a'); gf.addColorStop(1, 'rgba(240,120,40,0)');
    g.fillStyle = gf; g.beginPath();
    g.moveTo(fx, fy - fh);
    g.bezierCurveTo(fx + 9 * s, fy - fh * 0.55, fx + 8 * s, fy - 2 * s, fx, fy);
    g.bezierCurveTo(fx - 8 * s, fy - 2 * s, fx - 9 * s, fy - fh * 0.55, fx, fy - fh);
    g.fill();
    return [fx, fy - fh * 0.4];
  }
  // dust in the light
  function motes(g, t, n, x, y, w, h, seed, a) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const px = r(), py = r(), sp = 0.004 + r() * 0.01, ph = r() * 6.28, sz = 0.6 + r() * 1.3;
      const xx = x + ((px + Math.sin(t * 0.3 + ph) * 0.03) % 1) * w, yy = y + (((py - t * sp) % 1) + 1) % 1 * h;
      dot(g, xx, yy, sz, '#ffe2b0', a * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + ph))));
    }
  }
  // handwriting seen from a distance: cursive-looking strokes, made once per line
  const HAND = new Map();
  function hand(seed, w, xh) {
    const key = seed + ':' + w + ':' + xh;
    if (HAND.has(key)) return HAND.get(key);
    const r = rng(seed), pts = [], lifts = [0];
    let x = 0;
    while (x < w - 10) {
      const n = 2 + Math.floor(r() * 6);
      for (let k = 0; k < n && x < w; k++) {
        const kind = r(), lw = 6 + r() * 4.5, A = kind < 0.2 ? xh * 2 : kind < 0.3 ? -xh * 0.95 : xh * (0.85 + r() * 0.3);
        const loops = kind < 0.2 ? 1 : 0;
        for (let s = 0; s <= 8; s++) {
          const tt = s / 8, yy = -A * Math.sin(Math.PI * tt);
          pts.push(x + lw * tt - 0.3 * yy - (loops ? 2.6 * Math.sin(2 * Math.PI * tt) : 0), yy + (r() - 0.5) * 0.6);
        }
        x += lw;
      }
      x += 7 + r() * 7;
      lifts.push(pts.length / 2);
    }
    const out = { pts: Float32Array.from(pts), lifts, n: pts.length / 2 };
    HAND.set(key, out);
    return out;
  }
  function drawHand(g, hd, x, y, p, col, lw, a) {
    const m = Math.floor(hd.n * clamp(p)); if (m < 2) return null;
    g.strokeStyle = col; g.lineWidth = lw || 1.1; g.globalAlpha = a == null ? 0.85 : a; g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath();
    let li = 1;
    for (let i = 0; i < m; i++) {
      const px = x + hd.pts[2 * i], py = y + hd.pts[2 * i + 1];
      if (i === 0 || (li < hd.lifts.length && i === hd.lifts[li])) { g.moveTo(px, py); if (i) li++; } else g.lineTo(px, py);
    }
    g.stroke(); g.globalAlpha = 1;
    return p < 1 ? [x + hd.pts[2 * (m - 1)], y + hd.pts[2 * (m - 1) + 1]] : null;
  }
  // a quill whose nib rests at (x, y)
  function quill(g, x, y, a, lift) {
    if (a <= 0) return;
    lift = lift || 0;
    g.save(); g.globalAlpha = clamp(a); g.translate(x, y - lift); g.rotate(-0.75);
    g.fillStyle = '#e9e0cc'; g.beginPath();
    g.moveTo(0, 0); g.bezierCurveTo(30, -14, 120, -22, 210, -8); g.bezierCurveTo(140, 6, 50, 10, 0, 0); g.fill();
    g.strokeStyle = '#8f8065'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(2, 0); g.quadraticCurveTo(110, -6, 208, -8); g.stroke();
    g.strokeStyle = '#b8ab90'; g.lineWidth = 0.6;
    for (let i = 3; i < 20; i++) { const u = i * 10; g.beginPath(); g.moveTo(u, -1 - u * 0.02); g.lineTo(u + 8, -12 + Math.abs(u - 110) * 0.05); g.stroke(); }
    g.restore();
  }
  // a sheet of paper (rotated about its centre)
  function sheet(g, cx, cy, w, h, rot, a, warm) {
    g.save(); g.translate(cx, cy); g.rotate(rot || 0); g.globalAlpha = a == null ? 1 : a;
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
    const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
    gr.addColorStop(0, warm ? '#b3a07c' : '#a99a7c'); gr.addColorStop(1, warm ? '#eadbb9' : '#ddd1b6');
    g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = 'rgba(80,60,35,0.35)'; g.lineWidth = 1; g.strokeRect(-w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1);
    g.restore();
  }

  // ---------- pictures: two public-domain portraits, toned once to sit in the film's light ----------
  const IMG = {};
  let imgAsked = false;
  function loadImgs() {
    if (imgAsked) return; imgAsked = true;
    pic('riemann', '../img/riemann-1863.jpg', toneRiemann);
    pic('gauss', '../img/gauss-1840.jpg', toneGauss);
  }
  function pic(k, p, fx) {
    const im = new Image(); im.decoding = 'async';
    im.onload = () => { try { IMG[k] = fx(im); } catch (e) { IMG[k] = im; } if (onImg) onImg(); };
    im.src = new URL(p, SCRIPT_SRC || location.href).href;
  }
  let onImg = null;
  function tone(im, f) {
    const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), p = d.data, w = c.width, h = c.height;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = 4 * (j * w + i); f(p, k, i / w, j / h); }
    x.putImageData(d, 0, 0); return c;
  }
  // the photograph as an old print: ink to warm paper, its edges fading into the dark
  function toneRiemann(im) {
    return tone(im, (p, k, u, v) => {
      let l = p[k] / 255; l = sm(clamp((l - 0.04) / 0.92));
      p[k] = lerp(16, 236, l); p[k + 1] = lerp(12, 222, l); p[k + 2] = lerp(9, 192, l);
      const dx = (u - 0.5) / 0.5, dy = (v - 0.46) / 0.56, d = Math.sqrt(dx * dx + dy * dy);
      p[k + 3] = 255 * (1 - sm(clamp((d - 0.62) / 0.36))) * (1 - 0.55 * l * sm(clamp((d - 0.45) / 0.4)));
    });
  }
  // the painting, warmed and faded at its edges
  function toneGauss(im) {
    return tone(im, (p, k, u, v) => {
      const r = p[k], gg = p[k + 1], b = p[k + 2], l = 0.3 * r + 0.59 * gg + 0.11 * b;
      p[k] = Math.min(255, lerp(l, r, 0.75) * 1.05); p[k + 1] = lerp(l, gg, 0.75) * 0.98; p[k + 2] = lerp(l, b, 0.7) * 0.86;
      const dx = (u - 0.5) / 0.5, dy = (v - 0.42) / 0.62, d = Math.sqrt(dx * dx + dy * dy);
      p[k + 3] = 255 * (1 - sm(clamp((d - 0.6) / 0.38)));
    });
  }
  function portrait(g, key, cx, cy, h, a, zoom) {
    const im = IMG[key]; if (!im || a <= 0) return;
    const z = zoom || 1, hh = h * z, ww = hh * im.width / im.height;
    g.globalAlpha = clamp(a); g.drawImage(im, cx - ww / 2, cy - hh / 2, ww, hh); g.globalAlpha = 1;
  }

  // ---------- 3D wire drawings ----------
  function proj(x, y, z, cam) {
    const ca = Math.cos(cam.yaw), sa = Math.sin(cam.yaw), cb = Math.cos(cam.pitch), sb = Math.sin(cam.pitch);
    const x1 = x * ca - y * sa, y1 = x * sa + y * ca;          // turn about the vertical (z) axis
    const y2 = y1 * cb - z * sb, z2 = y1 * sb + z * cb;         // tilt towards the viewer
    const d = cam.dist + y2;
    return [cam.cx + cam.f * x1 / d, cam.cy - cam.f * z2 / d, d];
  }

  // ---------- numbers (worked out once, when first needed) ----------
  let D = null;
  function data() {
    if (D) return D;
    const primes = R.sieve(40000);
    const zeros = R.zeros(80);
    const pp = [];
    for (const p of primes) { if (p > 60) break; for (let q = p; q <= 60; q *= p) pp.push([q, Math.log(p)]); }
    pp.sort((a, b) => a[0] - b[0]);
    const chil = [];
    for (let k = 0, j = 0; k < 20; k++) { let c = 0; while (j < primes.length && primes[j] <= (k + 1) * 1000) { c++; j++; } chil.push(c); }
    return (D = { primes, zeros, pp, chil });
  }
  // the Sacks spiral of the primes, drawn once: n at radius √n, angle 2π√n
  let SPIRAL = null;
  function spiral() {
    if (SPIRAL) return SPIRAL;
    const d = data(), S = 1100, c = document.createElement('canvas'); c.width = c.height = S;
    const x = c.getContext('2d'), k = (S / 2 - 8) / Math.sqrt(40000);
    for (const p of d.primes) {
      const r = Math.sqrt(p), a = 2 * Math.PI * r, f = 1 - r / 260;
      x.fillStyle = `rgba(255,${Math.round(214 + 30 * f)},${Math.round(150 + 80 * f)},${0.55 + 0.45 * f})`;
      x.beginPath(); x.arc(S / 2 + k * r * Math.cos(a), S / 2 + k * r * Math.sin(a), 1.25 + f * 0.8, 0, 7); x.fill();
    }
    return (SPIRAL = c);
  }
  // the map: coast, rivers and towns (longitude, latitude)
  const GEO = {
    coast: [[6.9, 53.35], [7.2, 53.32], [7.05, 53.6], [7.6, 53.72], [8.05, 53.68], [8.15, 53.5], [8.3, 53.42], [8.5, 53.55], [8.55, 53.7], [8.7, 53.88], [9.0, 53.87], [9.2, 53.88], [8.9, 54.05], [8.85, 54.25], [8.6, 54.35], [8.85, 54.6], [8.6, 54.9]],
    baltic: [[9.9, 54.85], [10.2, 54.45], [10.85, 54.35], [11.1, 54.1], [10.85, 53.97], [11.1, 53.95], [11.45, 53.92], [12.1, 54.18], [12.6, 54.42], [13.1, 54.3], [13.4, 54.15], [13.8, 54.1], [14.2, 53.92]],
    elbe: [[12.65, 51.87], [12.25, 51.85], [11.95, 51.88], [11.63, 52.13], [11.78, 52.5], [11.85, 52.62], [11.75, 52.98], [11.45, 53.1], [11.15, 53.15], [10.95, 53.16], [10.56, 53.37], [10.2, 53.45], [9.99, 53.53], [9.6, 53.6], [9.25, 53.78], [8.85, 53.88]],
    weser: [[9.65, 51.42], [9.45, 51.7], [9.36, 52.1], [8.92, 52.29], [9.2, 52.64], [8.8, 53.08], [8.5, 53.35], [8.55, 53.55]],
    towns: { Breselenz: [11.03, 53.05], Hanover: [9.73, 52.37], 'Lüneburg': [10.41, 53.25], 'Göttingen': [9.93, 51.54], Berlin: [13.4, 52.52], Hamburg: [10.0, 53.55] }
  };
  const MAPK = 205, mx = (lon) => 640 + (lon - 10.9) * MAPK * 0.61, my = (lat) => 372 - (lat - 52.62) * MAPK;
  // three ridges of mountains over a lake, made once
  let RIDGES = null;
  function ridges() {
    if (RIDGES) return RIDGES;
    const r = rng(1866), out = [];
    for (let k = 0; k < 3; k++) {
      const ph = [r() * 6, r() * 6, r() * 6, r() * 6], pts = [];
      for (let x = -20; x <= 1300; x += 8) {
        const u = x / 1280;
        let y = Math.sin(u * 5 + ph[0]) * 0.5 + Math.sin(u * 11 + ph[1]) * 0.25 + Math.sin(u * 23 + ph[2]) * 0.12 + Math.sin(u * 51 + ph[3]) * 0.05;
        pts.push(x, 400 - (90 - k * 28) - y * (60 - k * 14) - k * 0);
      }
      out.push(pts);
    }
    return (RIDGES = out);
  }

  // ---------- scenes ----------
  // draw(g, t, S): t is the time in the scene in its silent timing; S.c[i] is when caption i starts.
  const B = (S, t, i, len, off) => eo(seg(t, S.c[i] + (off || 0), S.c[i] + (off || 0) + (len || 1.6)));
  const SCENES = [
    { title: 'Göttingen, 1859', place: 'GÖTTINGEN · KINGDOM OF HANOVER · 1859',
      caps: ['Göttingen, in the Kingdom of Hanover. Autumn, 1859.',
        'A shy professor of thirty-three has just been elected to the Berlin Academy, and custom says he should send them a paper in return.',
        'He chooses a question as old as mathematics: how many prime numbers are there below a given size?',
        'The paper is eight pages long. It is the only one he ever writes about numbers.',
        'And in it, almost in passing, is a sentence that mathematicians will chase for the next 167 years.'],
      draw(g, t, S) {
        const u = t / S.dur;
        const z = 1 + 0.2 * ease(u), cx = lerp(660, 690, ease(u)), cy = lerp(372, 488, ease(u));
        g.save(); g.translate(640, 360); g.scale(z, z); g.translate(-cx, -cy);
        // the room
        vgrad(g, -200, -200, 1700, 1200, [[0, '#0d0a07'], [1, '#060403']]);
        // a window on the town at night: St Johannis' two towers among the roofs
        const wx = 150, wy = 120, ww = 290, wh = 250;
        vgrad(g, wx, wy, ww, wh, [[0, '#081022'], [0.7, '#152039'], [1, '#26304a']]);
        const r = rng(7);
        for (let i = 0; i < 46; i++) dot(g, wx + r() * ww, wy + r() * wh * 0.7, 0.6 + r() * 0.9, '#dfe6ff', 0.35 + 0.4 * Math.abs(Math.sin(t * (0.4 + r()) + i)));
        dot(g, wx + 222, wy + 52, 15, '#efe8cf', 0.9); dot(g, wx + 229, wy + 47, 14, '#111a30', 1);
        g.fillStyle = '#05070c'; g.beginPath(); g.moveTo(wx, wy + wh);
        const roofs = [[0, 200], [30, 182], [60, 200], [72, 190], [96, 172], [120, 192], [128, 186], [132, 92], [137, 70], [142, 92], [146, 186], [160, 186], [164, 98], [169, 76], [174, 98], [178, 186], [196, 186], [214, 168], [236, 190], [250, 178], [270, 196], [290, 186]];
        for (const [x, y] of roofs) g.lineTo(wx + x, wy + y);
        g.lineTo(wx + ww, wy + wh); g.closePath(); g.fill();
        for (const [x, y] of [[44, 212], [100, 205], [205, 214], [258, 222]]) dot(g, wx + x, wy + y, 2, '#f0b060', 0.5 + 0.2 * Math.sin(t * 2 + x));
        g.strokeStyle = '#1c140d'; g.lineWidth = 14; g.strokeRect(wx, wy, ww, wh);
        g.lineWidth = 7; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh * 0.45); g.lineTo(wx + ww, wy + wh * 0.45); g.stroke();
        // the desk
        vgrad(g, -200, 440, 1700, 600, [[0, '#2c1b0e'], [0.3, '#1d1209'], [1, '#0a0604']]);
        line(g, -200, 440, 1500, 440, '#5a3d24', 2, 0.7);
        // the pages: eight sheets under the one being written
        const pages = 1 + Math.floor(7 * B(S, t, 3, 2.2));
        for (let k = pages - 1; k >= 1; k--) sheet(g, 660 - k * 9, 545 - k * 4, 400, 270, -0.05 - k * 0.012, 0.95, false);
        sheet(g, 660, 545, 400, 270, -0.035, 1, true);
        // ink on the top sheet
        g.save(); g.translate(660, 545); g.rotate(-0.035);
        let pen = null;
        const pT = seg(t, S.c[0] + 1.2, S.c[2] + 0.5);
        const o1 = { size: 19, serif: true, italic: true, color: C.inkDark, align: 'center' };
        pen = inked(g, 'Ueber die Anzahl der Primzahlen', 0, -96, o1, pT * 1.9) || pen;
        pen = inked(g, 'unter einer gegebenen Grösse.', 0, -70, o1, pT * 1.9 - 0.9) || pen;
        txt(g, 'Von B. Riemann.', 0, -46, { size: 12, serif: true, italic: true, color: '#4a3826', align: 'center', alpha: seg(t, S.c[2], S.c[2] + 1) });
        const pL = seg(t, S.c[2] + 0.6, S.c[4] + 2.5), NL = 7;
        for (let k = 0; k < NL; k++) {
          const hd = hand(100 + k, k === NL - 1 ? 190 : 330, 4.2);
          const q = pL * NL - k;
          const at = drawHand(g, hd, -168, -14 + k * 21, q, '#3a2817', 1.05, 0.8);
          if (at) pen = at;
        }
        // the sentence
        const hl = B(S, t, 4, 2.4, 1.2);
        if (hl > 0) { line(g, -168, -14 + 5 * 21 + 5, -168 + 330 * hl, -14 + 5 * 21 + 5, '#b07a2a', 1.6, 0.9); }
        // the quill follows the pen, and rests when it stops
        const writing = !!pen;
        if (!pen) pen = [178, 120];
        quill(g, pen[0], pen[1], seg(t, S.c[0] + 0.6, S.c[0] + 1.6), writing ? 0 : 6);
        g.restore();
        // the candle that lights it all
        candle(g, 1000, 452, 132, t, 1);
        motes(g, t, 26, 760, 150, 480, 320, 3, 0.55);
        g.restore();
        // eight pages
        const ep = B(S, t, 3, 1.2) * (1 - B(S, t, 4, 1.2));
        txt(g, '8', 170, 390, { size: 150, serif: true, color: C.gold, alpha: ep * 0.95, align: 'center' });
        txt(g, 'PAGES', 170, 428, { size: 15, w: 500, color: C.cream, alpha: ep, align: 'center', ls: 8 });
        const yr = B(S, t, 4, 2, 1.6);
        txt(g, '1859  →  2026', 170, 410, { size: 28, w: 300, color: C.cream, alpha: yr * (1 - seg(t, S.dur - 1.6, S.dur - 0.6)), align: 'center', ls: 3 });
        txt(g, '167 YEARS', 170, 444, { size: 13, w: 500, color: C.gold, alpha: yr * (1 - seg(t, S.dur - 1.6, S.dur - 0.6)), align: 'center', ls: 6 });
      } },

    { title: 'Bernhard Riemann', hold: 3.2,
      caps: ['This is the story of that sentence, and of the man who wrote it.'],
      draw(g, t, S) {
        const fin = seg(t, 0.2, 3.2);
        // the portrait, slowly coming closer
        portrait(g, 'riemann', 905, 372, 560, sm(fin) * 0.95, 1 + 0.06 * (t / S.dur));
        // a band of light crossing it once
        const sw = seg(t, 1.2, 4.6);
        if (sw > 0 && sw < 1) {
          const x = lerp(560, 1260, sw), gr = g.createLinearGradient(x - 160, 0, x + 160, 0);
          gr.addColorStop(0, 'rgba(255,220,160,0)'); gr.addColorStop(0.5, 'rgba(255,220,160,0.09)'); gr.addColorStop(1, 'rgba(255,220,160,0)');
          g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(0, PT, W, PB - PT); g.restore();
        }
        const a1 = eo(seg(t, 0.6, 2.2)), a2 = eo(seg(t, 1.6, 3.4)), a3 = eo(seg(t, 2.6, 4.2));
        txt(g, 'GEORG FRIEDRICH BERNHARD', 120, 268, { size: 17, w: 500, color: C.gold, ls: lerp(14, 6, a1), alpha: a1 });
        txt(g, 'Riemann', 112, 372, { size: 118, serif: true, color: C.ink, ls: lerp(18, 0, ease(a1)), alpha: a1 });
        line(g, 122, 402, 122 + 420 * ease(a2), 402, C.gold, 1.4, 0.9);
        txt(g, '1826 – 1866', 122, 446, { size: 26, serif: true, italic: true, color: C.cream, alpha: a2 });
        txt(g, 'THE MAN BEHIND THE HYPOTHESIS', 122, 492, { size: 14, w: 500, color: C.dim, ls: 5, alpha: a3 });
      } },

    { title: 'An old question', place: 'FROM EUCLID TO GAUSS',
      caps: ['The primes had puzzled people for more than two thousand years.',
        'Around 300 BC, Euclid proved that they never run out.',
        'In 1737, Leonhard Euler found the primes hidden inside an infinite sum over all the whole numbers.',
        'In the 1790s, a teenage Carl Friedrich Gauss counted the primes in tables, a thousand numbers at a time, and guessed how thinly they spread.',
        'Near a number x, about one number in every log x is prime. He could not prove it, and neither could anyone else.'],
      draw(g, t, S) {
        const d = data(), sp = spiral();
        // the primes as a spiral of stars: n at radius √n and angle 2π√n
        const grow = ease(seg(t, 0.2, S.c[3])), Rmax = 330, rr = Math.max(6, Rmax * Math.sqrt(Math.max(grow, 0.0004)));
        const dim = 1 - 0.65 * B(S, t, 3, 2);
        g.save(); g.translate(880, 368); g.rotate(-t * 0.018);
        g.beginPath(); g.arc(0, 0, rr, 0, 7); g.clip();
        g.globalAlpha = dim; g.drawImage(sp, -Rmax, -Rmax, 2 * Rmax, 2 * Rmax); g.globalAlpha = 1;
        g.restore();
        glow(g, 880, 368, 360, '255,200,130', 0.05 * dim);
        txt(g, 'each point a prime, n placed at radius √n', 880, 600, { size: 13, w: 400, color: C.dim, align: 'center', alpha: dim * seg(t, 2, 4) * (1 - B(S, t, 3, 1)), ls: 1 });
        // Gauss looks on
        portrait(g, 'gauss', 900, 372, 520, B(S, t, 3, 2.4) * 0.92, 1 + 0.05 * seg(t, S.c[3], S.dur));
        // the cards, one after another
        const X = 110, Y = 262;
        const a0 = B(S, t, 0, 1.4) * (1 - B(S, t, 1, 0.8));
        txt(g, '2  3  5  7  11  13  17  19  23  29  31  37  41  43 …', X, Y + 20, { size: 24, serif: true, color: C.cream, alpha: a0 });
        txt(g, 'the primes', X, Y + 60, { size: 18, serif: true, italic: true, color: C.dim, alpha: a0 });
        const a1 = B(S, t, 1, 1.2) * (1 - B(S, t, 2, 0.8));
        card(g, X, Y, 'c. 300 BC', 'Euclid', 'The primes never run out.', a1);
        const a2 = B(S, t, 2, 1.2) * (1 - B(S, t, 3, 0.8));
        card(g, X, Y, '1737', 'Leonhard Euler', 'The golden key:', a2);
        txt(g, '1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + …', X, Y + 126, { size: 24, serif: true, color: C.ink, alpha: a2 });
        txt(g, '= ∏ 1 / (1 − p⁻ˢ)', X + 20, Y + 164, { size: 24, serif: true, color: C.gold, alpha: a2 * seg(t, S.c[2] + 2, S.c[2] + 3.4) });
        txt(g, 'one factor for every prime p', X + 20, Y + 192, { size: 15, serif: true, italic: true, color: C.dim, alpha: a2 * seg(t, S.c[2] + 2.6, S.c[2] + 4) });
        const a3 = B(S, t, 3, 1.2);
        card(g, X, Y - 40, '1792', 'Carl Friedrich Gauss, aged 15', 'counting primes, a thousand at a time', B(S, t, 3, 1.2, 0.8), { ns: 24, ss: 18 });
        // his "chiliads": how many primes in each block of a thousand
        const bx = X, by = Y + 196, bh = 0.42;
        for (let k = 0; k < 20; k++) {
          const f = seg(t, S.c[3] + 1.6 + k * 0.12, S.c[3] + 2.2 + k * 0.12);
          if (f <= 0) continue;
          g.globalAlpha = a3 * f; g.fillStyle = k ? C.sepia : C.gold;
          g.fillRect(bx + k * 21, by - d.chil[k] * bh * f, 14, d.chil[k] * bh * f); g.globalAlpha = 1;
        }
        txt(g, 'primes in each block of 1,000: ' + d.chil.slice(0, 4).join(', ') + ' …', bx, by + 24, { size: 14, color: C.dim, alpha: a3 * seg(t, S.c[3] + 2.6, S.c[3] + 3.6) });
        const a4 = B(S, t, 4, 1.4);
        txt(g, 'π(x) ≈ x / ln x', bx, by + 76, { size: 34, serif: true, italic: true, color: C.gold, alpha: a4 });
        txt(g, 'a guess, not a proof', bx, by + 108, { size: 16, w: 500, color: C.dim, alpha: B(S, t, 4, 1.2, 3), ls: 3 });
      } },

    { title: 'A pastor’s son', place: 'BRESELENZ · KINGDOM OF HANOVER · 1826',
      caps: ['Georg Friedrich Bernhard Riemann was born on 17 September 1826 in Breselenz, a village in the Kingdom of Hanover.',
        'His father was the village pastor. Bernhard was the second of six children, in a poor family where illness came often.',
        'He was painfully shy, and stayed shy all his life. But from the start, he loved to calculate.',
        'His father taught him at home. At fourteen he was sent away to school, first in Hanover, then in Lüneburg.'],
      draw(g, t, S) {
        const T = GEO.towns, br = T.Breselenz;
        const pull = ease(seg(t, S.c[0] + 2.4, S.c[3] + 1.4));
        const z = lerp(2.6, 1, pull), fx = lerp(mx(br[0]), 640, pull), fy = lerp(my(br[1]), 372, pull);
        g.save(); g.translate(640, 372); g.scale(z, z); g.translate(-fx, -fy);
        vgrad(g, -400, -300, 2100, 1400, [[0, '#0b0d0a'], [1, '#080907']]);
        // a graticule
        for (let lon = 6; lon <= 15; lon++) line(g, mx(lon), my(55), mx(lon), my(50.5), '#ffffff', 1 / z, 0.045);
        for (let lat = 51; lat <= 55; lat++) {
          line(g, mx(5), my(lat), mx(16), my(lat), '#ffffff', 1 / z, 0.045);
          txt(g, lat + '°N', mx(6.1), my(lat) - 5, { size: 11 / z, color: C.dim, alpha: 0.5 * pull });
        }
        // a fine dot screen over the land, and the states of 1826
        g.fillStyle = '#c9b48a'; g.globalAlpha = 0.07;
        for (let lo = 6.2; lo < 15.4; lo += 0.16) for (let la = 50.8; la < 54.3; la += 0.1) {
          const coastLat = lo < 9.3 ? 53.6 : lo < 10.9 ? 53.95 - (lo - 9.3) * 0.01 : 53.95 + (lo - 10.9) * 0.08;
          if (la <= coastLat) g.fillRect(mx(lo), my(la), 1.4 / z, 1.4 / z);
        }
        g.globalAlpha = 1;
        txt(g, 'KINGDOM OF HANOVER', mx(9.0), my(52.85), { size: 13 / z, w: 500, color: C.sepia, alpha: 0.55 * pull, ls: 6 / z });
        txt(g, 'PRUSSIA', mx(12.7), my(52.0), { size: 13 / z, w: 500, color: C.sepia, alpha: 0.4 * pull, ls: 6 / z });
        const P = (arr) => arr.flatMap(([a, b]) => [mx(a), my(b)]);
        poly(g, P(GEO.coast), '#c9b48a', 1.6 / z, 0.5); poly(g, P(GEO.baltic), '#c9b48a', 1.6 / z, 0.5);
        poly(g, P(GEO.elbe), '#7fa7c9', 1.8 / z, 0.6); poly(g, P(GEO.weser), '#7fa7c9', 1.4 / z, 0.45);
        txt(g, 'Elbe', mx(11.5), my(53.25), { size: 16 / z, serif: true, italic: true, color: '#9fc0dc', alpha: 0.7 });
        txt(g, 'Weser', mx(8.95), my(52.55), { size: 14 / z, serif: true, italic: true, color: '#9fc0dc', alpha: 0.5 * pull });
        txt(g, 'North Sea', mx(7.3), my(54.15), { size: 16 / z, serif: true, italic: true, color: C.dim, alpha: 0.6 * pull });
        txt(g, 'Baltic Sea', mx(11.6), my(54.55), { size: 16 / z, serif: true, italic: true, color: C.dim, alpha: 0.6 * pull });
        // towns
        const later = { 'Göttingen': 1, Berlin: 1, Hamburg: 1 };
        for (const [n, [lo, la]] of Object.entries(T)) {
          if (n === 'Breselenz') continue;
          const a = (later[n] ? 0.4 : 0.8) * pull;
          dot(g, mx(lo), my(la), 3 / z, C.cream, a);
          txt(g, n, mx(lo) + 8 / z, my(la) + 5 / z, { size: 15 / z, serif: true, color: C.cream, alpha: a });
        }
        // Breselenz, where it starts
        const bx = mx(br[0]), by = my(br[1]), pa = seg(t, 0.4, 2.2);
        if (pa > 0 && pa < 1) ring(g, bx, by, (4 + 40 * eo(pa)) / z, C.gold, 1.4 / z, 1 - pa);
        dot(g, bx, by, 4.5 / z, C.gold, seg(t, 0.3, 1));
        txt(g, 'Breselenz', bx + 10 / z, by - 8 / z, { size: 18 / z, serif: true, color: C.gold, alpha: seg(t, 0.8, 2) });
        // to school: Hanover, then Lüneburg
        const legs = [[br, T.Hanover, '1840'], [T.Hanover, T['Lüneburg'], '1842']];
        legs.forEach(([a, b, yr], i) => {
          const f = ease(seg(t, S.c[3] + 1.4 + i * 2.6, S.c[3] + 3.4 + i * 2.6));
          if (f <= 0) return;
          const x0 = mx(a[0]), y0 = my(a[1]), x1 = mx(b[0]), y1 = my(b[1]);
          const qx = (x0 + x1) / 2, qy = Math.min(y0, y1) - 50;
          g.strokeStyle = C.gold; g.lineWidth = 2 / z; g.globalAlpha = 0.9; g.setLineDash([6 / z, 5 / z]);
          g.beginPath(); g.moveTo(x0, y0);
          for (let s = 1; s <= 30 * f; s++) { const u = s / 30, xx = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * qx + u * u * x1, yy = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * qy + u * u * y1; g.lineTo(xx, yy); }
          g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
          if (f > 0.95) { dot(g, x1, y1, 4 / z, C.gold); txt(g, yr, x1 + 8 / z, y1 + 22 / z, { size: 14 / z, w: 600, color: C.gold }); }
        });
        g.restore();
        // the date of birth
        const a0 = B(S, t, 0, 1.6, 1) * (1 - B(S, t, 1, 1));
        txt(g, '17 September 1826', 110, 560, { size: 34, serif: true, italic: true, color: C.cream, alpha: a0 });
        // six children
        const a1 = B(S, t, 1, 1.2) * (1 - B(S, t, 2, 1));
        for (let k = 0; k < 6; k++) {
          const f = seg(t, S.c[1] + 1.6 + k * 0.25, S.c[1] + 2.2 + k * 0.25);
          dot(g, 120 + k * 34, 540, k === 1 ? 9 : 6, k === 1 ? C.gold : C.cream, a1 * f * (k === 1 ? 1 : 0.55));
        }
        txt(g, 'the second of six', 108, 580, { size: 18, serif: true, italic: true, color: C.dim, alpha: a1 * seg(t, S.c[1] + 3.4, S.c[1] + 4.4) });
        // sums, as a boy might write them
        const a2 = B(S, t, 2, 1.4) * (1 - B(S, t, 3, 1));
        const sums = ['12 × 12 = 144', '17 × 23 = 391', '1 + 2 + … + 100 = 5050', '2¹⁰ = 1024'];
        sums.forEach((s, k) => txt(g, s, 110, 470 + k * 34, { size: 22, serif: true, italic: true, color: C.cream, alpha: a2 * seg(t, S.c[2] + 0.8 + k * 0.7, S.c[2] + 1.6 + k * 0.7) * 0.85 }));
      } },

    { title: 'Nine hundred pages', place: 'JOHANNEUM · LÜNEBURG · 1840s',
      caps: ['At the Johanneum school in Lüneburg, the headmaster, Schmalfuss, noticed the boy, and lent him books from his own library.',
        'One of them was Legendre’s Theory of Numbers: about nine hundred pages.',
        'Six days later Riemann gave it back. “That is a wonderful book,” he is said to have told him. “I know it by heart.”',
        'In it was Legendre’s own guess for how many primes lie below x. Riemann would come back to that question in 1859.'],
      draw(g, t, S) {
        vgrad(g, 0, 0, W, H, [[0, '#0a0806'], [1, '#050403']]);
        const lc = candle(g, 140, 560, 150, t, 0.9);
        const z = 1 + 0.08 * ease(t / S.dur);
        g.save(); g.translate(660, 390); g.scale(z, z);
        const open = ease(seg(t, S.c[1], S.c[1] + 1.8));
        const BW = 330, BH = 410;
        // shadow and the pages' block
        g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(-BW * (open) - 6 + 10, -BH / 2 + 14, BW * (1 + open) + 12, BH);
        if (open > 0) {
          // left and right pages
          const lg = g.createLinearGradient(-BW, 0, 0, 0); lg.addColorStop(0, '#cdbd98'); lg.addColorStop(0.92, '#e6d8b6'); lg.addColorStop(1, '#a8966f');
          g.fillStyle = lg; g.globalAlpha = open; g.fillRect(-BW, -BH / 2, BW, BH); g.globalAlpha = 1;
        }
        const rg = g.createLinearGradient(0, 0, BW, 0); rg.addColorStop(0, '#a8966f'); rg.addColorStop(0.08, '#e9dcbc'); rg.addColorStop(1, '#d6c6a1');
        g.fillStyle = rg; g.fillRect(0, -BH / 2, BW, BH);
        // printed lines, as text seen across a desk
        const printed = (x0, seed, a, skip) => {
          const r = rng(seed);
          for (let k = 0; k < 22; k++) { if (skip && k >= skip[0] && k <= skip[1]) continue; const w = k % 7 === 6 ? 120 + r() * 80 : 250 + r() * 20; g.globalAlpha = a * 0.5; g.fillStyle = '#5a4934'; g.fillRect(x0, -BH / 2 + 50 + k * 15, w, 2.4); }
          g.globalAlpha = 1;
        };
        const flipping = seg(t, S.c[2] - 0.4, S.c[3] + 0.2);
        const leaf = (flipping > 0 && flipping < 1) ? Math.floor(flipping * 54) : -1;
        if (open > 0.6 && t < S.c[2] - 0.4) {
          txt(g, 'THÉORIE', BW / 2, -90, { size: 24, serif: true, w: 600, color: '#3a2a18', align: 'center', ls: 3 });
          txt(g, 'DES NOMBRES', BW / 2, -56, { size: 24, serif: true, w: 600, color: '#3a2a18', align: 'center', ls: 3 });
          txt(g, 'par A.-M. Legendre', BW / 2, 0, { size: 16, serif: true, italic: true, color: '#4a3826', align: 'center' });
          line(g, BW / 2 - 40, 30, BW / 2 + 40, 30, '#6a5236', 1);
          printed(-BW + 36, 11, open);
        } else if (open > 0.6) {
          printed(-BW + 36, 20 + (leaf < 0 ? 99 : leaf), 1);
          printed(36, 40 + (leaf < 0 ? 99 : leaf), 1, t > S.c[3] ? [9, 17] : null);
        }
        // a leaf turning over
        if (leaf >= 0) {
          const f = (flipping * 54) % 1, ang = Math.PI * ease(f), xw = Math.cos(ang) * BW, lift = Math.sin(ang) * 46;
          const sh = 0.55 + 0.45 * Math.abs(Math.cos(ang));
          g.fillStyle = `rgb(${Math.round(230 * sh)},${Math.round(218 * sh)},${Math.round(186 * sh)})`;
          g.beginPath(); g.moveTo(0, -BH / 2); g.quadraticCurveTo(xw * 0.55, -BH / 2 - lift, xw, -BH / 2 - lift * 0.4);
          g.lineTo(xw, BH / 2 - lift * 0.4); g.quadraticCurveTo(xw * 0.55, BH / 2 - lift, 0, BH / 2); g.closePath(); g.fill();
        }
        // Legendre's formula, found on the page
        const fa = B(S, t, 3, 1.6, 0.6);
        if (fa > 0) {
          txt(g, 'x', 165, 8, { size: 26, serif: true, italic: true, color: '#2a1c10', align: 'center', alpha: fa });
          line(g, 70, 18, 260, 18, '#2a1c10', 1.4, fa);
          txt(g, 'log x − 1,08366', 165, 48, { size: 24, serif: true, italic: true, color: '#2a1c10', align: 'center', alpha: fa });
          line(g, 60, 64, 60 + 210 * B(S, t, 3, 1.6, 2.2), 64, '#b07a2a', 1.8, 0.9);
          txt(g, 'the number of primes up to x, as Legendre guessed it (1808)', 165, 92, { size: 11, serif: true, italic: true, color: '#5a4228', align: 'center', alpha: B(S, t, 3, 1.4, 3) });
        }
        if (open < 1) {
          // the cover, swinging open
          const cw = BW * Math.cos(open * Math.PI);
          const cg = g.createLinearGradient(0, 0, Math.abs(cw), 0); cg.addColorStop(0, '#3b2414'); cg.addColorStop(1, '#5a3820');
          g.fillStyle = cg; g.fillRect(Math.min(0, cw), -BH / 2, Math.abs(cw), BH);
          if (cw > 40) {
            g.strokeStyle = '#c9a45a'; g.lineWidth = 1.2; g.globalAlpha = 0.7; g.strokeRect(18, -BH / 2 + 18, cw - 36, BH - 36); g.globalAlpha = 1;
            txt(g, 'LEGENDRE', cw / 2, -30, { size: 20 * Math.min(1, cw / BW), serif: true, w: 600, color: '#d8b46a', align: 'center', ls: 3 });
            txt(g, 'Théorie des nombres', cw / 2, 6, { size: 16 * Math.min(1, cw / BW), serif: true, italic: true, color: '#d8b46a', align: 'center' });
          }
        }
        g.restore();
        glow(g, lc[0], lc[1], 900, '255,170,90', 0.06);
        motes(g, t, 18, 80, 200, 600, 380, 5, 0.5);
        // six days
        const da = B(S, t, 2, 1, -0.2) * (1 - B(S, t, 3, 1.2));
        if (da > 0) {
          const day = 1 + Math.min(5, Math.floor(seg(t, S.c[2], S.c[3] - 0.6) * 6));
          txt(g, 'DAY', 1120, 238, { size: 15, w: 500, color: C.dim, align: 'center', alpha: da, ls: 6 });
          txt(g, String(day), 1120, 320, { size: 84, serif: true, color: C.gold, align: 'center', alpha: da });
          for (let k = 0; k < 6; k++) line(g, 1084 + k * 14, 350, 1084 + k * 14, 376, k < day ? C.gold : '#ffffff', 2, da * (k < day ? 0.9 : 0.15));
        }
      } },

    { title: 'Gauss’s Göttingen', place: 'GÖTTINGEN · BERLIN · 1846–1851',
      caps: ['In 1846 he went to the University of Göttingen to study theology, as his father hoped.',
        'But he went to the mathematics lectures instead, and wrote home to ask if he could change. His father agreed.',
        'Göttingen was the university of Carl Friedrich Gauss, the greatest mathematician alive.',
        'Riemann spent two years in Berlin, learning from Jacobi, Dirichlet, Steiner and Eisenstein, then came back to write his doctorate under Gauss.',
        'It turned functions of a complex variable into surfaces. Gauss praised its “gloriously fertile originality”.'],
      draw(g, t, S) {
        vgrad(g, 0, 0, W, H, [[0, '#090a08'], [1, '#050505']]);
        // a letter home
        const la = B(S, t, 0, 1.4) * (1 - B(S, t, 2, 0.8));
        if (la > 0) {
          g.save(); g.globalAlpha = la;
          sheet(g, 760, 380, 420, 380, 0.03, 1, true);
          g.save(); g.translate(760, 380); g.rotate(0.03);
          inked(g, 'Lieber Vater,', -170, -128, { size: 24, serif: true, italic: true, color: C.inkDark }, seg(t, S.c[1], S.c[1] + 1.4));
          for (let k = 0; k < 9; k++) drawHand(g, hand(300 + k, k === 8 ? 150 : 320, 4.4), -170, -88 + k * 24, seg(t, S.c[1] + 1.2, S.c[2] - 0.2) * 9 - k, '#3a2817', 1.1, 0.8);
          g.restore(); g.restore();
          card(g, 110, 300, '1846', 'Göttingen', 'enrolled to study theology', B(S, t, 0, 1.4, 0.4) * (1 - B(S, t, 2, 1.2)));
          txt(g, '→ mathematics', 110, 420, { size: 26, serif: true, italic: true, color: C.gold, alpha: B(S, t, 1, 1.4, 2.6) * (1 - B(S, t, 2, 1.2)) });
        }
        // Gauss
        const ga = B(S, t, 2, 2, 0.5) * (1 - B(S, t, 4, 1.4));
        portrait(g, 'gauss', 360, 372, 560, ga * 0.95, 1 + 0.06 * seg(t, S.c[2], S.c[4]));
        card(g, 700, 300, '1777 – 1855', 'Carl Friedrich Gauss', 'Princeps mathematicorum', B(S, t, 2, 1.6, 1.2) * (1 - B(S, t, 3, 1)), { yc: C.dim, ys: 20 });
        // Berlin
        const ba = B(S, t, 3, 1.2) * (1 - B(S, t, 4, 1.2));
        txt(g, 'BERLIN · 1847–1849', 700, 228, { size: 16, w: 500, color: C.gold, alpha: ba, ls: 5 });
        [['Carl Gustav Jacobi', 'elliptic functions'], ['Peter Gustav Lejeune Dirichlet', 'analysis and number theory'], ['Jakob Steiner', 'geometry'], ['Gotthold Eisenstein', 'number theory']].forEach(([n, s], k) => {
          const f = B(S, t, 3, 1, 1 + k * 0.7) * (1 - B(S, t, 4, 1.2));
          txt(g, n, 700, 284 + k * 62, { size: 26, serif: true, color: C.ink, alpha: f });
          txt(g, s, 700, 308 + k * 62, { size: 15, serif: true, italic: true, color: C.dim, alpha: f });
        });
        // the doctorate, and a Riemann surface: the two sheets of √z
        const ta = B(S, t, 4, 1.6);
        if (ta > 0) {
          const cam = { yaw: 0.6 + t * 0.12, pitch: 0.62, dist: 5.2, f: 540, cx: 930, cy: 372 };
          const N = 22, M = 64;
          g.lineWidth = 1;
          for (let i = 1; i <= N; i += 3) {       // circles of the surface
            const r = i / N; let first = true; g.beginPath();
            for (let j = 0; j <= M * 2; j++) {
              const th = j / M * 2 * Math.PI, p = proj(r * Math.cos(th) * 1.5, r * Math.sin(th) * 1.5, Math.sqrt(r) * Math.cos(th / 2) * 1.1, cam);
              if (first) { g.moveTo(p[0], p[1]); first = false; } else g.lineTo(p[0], p[1]);
            }
            g.strokeStyle = C.gold; g.globalAlpha = ta * 0.55; g.stroke();
          }
          for (let j = 0; j < M * 2; j += 4) {     // rays
            const th = j / M * 2 * Math.PI; g.beginPath();
            for (let i = 0; i <= N; i++) { const r = i / N, p = proj(r * Math.cos(th) * 1.5, r * Math.sin(th) * 1.5, Math.sqrt(r) * Math.cos(th / 2) * 1.1, cam); if (!i) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); }
            g.strokeStyle = C.cream; g.globalAlpha = ta * 0.28; g.stroke();
          }
          g.globalAlpha = 1;
          txt(g, 'the surface of √z: two sheets, one for each sign', 930, 600, { size: 13, color: C.dim, align: 'center', alpha: ta * 0.9, ls: 1 });
          txt(g, '1851 · DOCTORATE UNDER GAUSS', 110, 232, { size: 15, w: 500, color: C.gold, alpha: ta, ls: 5 });
          const o = { size: 22, serif: true, italic: true, color: C.cream };
          const p = seg(t, S.c[4] + 0.6, S.c[4] + 4);
          inked(g, 'Grundlagen für eine allgemeine Theorie', 110, 286, o, p * 3);
          inked(g, 'der Functionen einer veränderlichen', 110, 318, o, p * 3 - 1);
          inked(g, 'complexen Grösse', 110, 350, o, p * 3 - 2);
          line(g, 110, 392, 110 + 200 * B(S, t, 4, 1.4, 4), 392, C.gold, 1, 0.7);
          txt(g, '“eine herrlich produktive Originalität”', 110, 438, { size: 22, serif: true, italic: true, color: C.gold, alpha: B(S, t, 4, 1.6, 4.4) });
          txt(g, '“a gloriously fertile originality”  — Gauss', 110, 470, { size: 16, serif: true, color: C.dim, alpha: B(S, t, 4, 1.6, 5.2) });
        }
      } },

    { title: 'Curved space', place: 'GÖTTINGEN · 10 JUNE 1854',
      caps: ['To teach at Göttingen he had to give a trial lecture. He offered three topics. Gauss chose the third, the one Riemann had prepared least.',
        'On 10 June 1854, Riemann spoke on the hypotheses that lie at the foundations of geometry.',
        'He imagined spaces with any number of dimensions, that could curve, with their curvature measured from inside.',
        'Gauss, then seventy-seven, spoke of it afterwards with rare excitement.',
        'Sixty years later it became the language of Einstein’s theory of gravity, general relativity.'],
      draw(g, t, S) {
        vgrad(g, 0, 0, W, H, [[0, '#06080b'], [1, '#040506']]);
        // three topics
        const ta = B(S, t, 0, 1.2) * (1 - B(S, t, 1, 1.2));
        ['I', 'II', 'III'].forEach((n, k) => {
          const x = 440 + k * 200, pick = k === 2 ? B(S, t, 0, 1.2, 4.2) : 0;
          g.globalAlpha = ta * (k === 2 ? 1 : 1 - 0.6 * B(S, t, 0, 1.2, 4.2));
          g.strokeStyle = k === 2 ? `rgba(243,199,122,${0.3 + 0.7 * pick})` : '#ffffff33'; g.lineWidth = 1.4;
          g.beginPath(); g.roundRect(x - 70, 250, 140, 180, 10); g.stroke(); g.globalAlpha = 1;
          txt(g, n, x, 360, { size: 60, serif: true, color: k === 2 ? C.gold : C.cream, align: 'center', alpha: ta * (k === 2 ? 1 : 1 - 0.6 * pick) });
        });
        txt(g, 'GAUSS CHOOSES', 840, 470, { size: 14, w: 500, color: C.gold, align: 'center', alpha: ta * B(S, t, 0, 1.2, 4.6), ls: 5 });
        // the lecture's title
        const la = B(S, t, 1, 1.2) * (1 - B(S, t, 2, 1.4));
        const o = { size: 40, serif: true, italic: true, color: C.cream, align: 'center' };
        inked(g, 'Über die Hypothesen, welche', 640, 330, o, seg(t, S.c[1] + 0.4, S.c[1] + 4) * 2);
        inked(g, 'der Geometrie zu Grunde liegen', 640, 384, o, seg(t, S.c[1] + 0.4, S.c[1] + 4) * 2 - 1);
        if (la < 1 && t > S.c[2]) { g.fillStyle = C.bg; g.globalAlpha = 1 - la; g.fillRect(0, 280, W, 130); g.globalAlpha = 1; }
        txt(g, 'On the hypotheses which lie at the foundations of geometry', 640, 438, { size: 18, color: C.dim, align: 'center', alpha: la * seg(t, S.c[1] + 3, S.c[1] + 4.4) });
        // a sheet of space, bending
        const sa = B(S, t, 2, 2);
        if (sa > 0) {
          const bend = ease(seg(t, S.c[2] + 1, S.c[3] + 1)), cam = { yaw: 0.5 + t * 0.06, pitch: 1.12, dist: 7, f: 760, cx: 640, cy: 390 };
          const N = 26, L = 3.2, hgt = (x, y) => -1.5 * bend * Math.exp(-(x * x + y * y) / 1.1);
          g.lineWidth = 1;
          for (let k = 0; k <= N; k++) {
            const a = -L + 2 * L * k / N;
            for (const dir of [0, 1]) {
              g.beginPath();
              for (let j = 0; j <= 60; j++) {
                const b = -L + 2 * L * j / 60, x = dir ? a : b, y = dir ? b : a, p = proj(x, y, hgt(x, y), cam);
                if (!j) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]);
              }
              g.strokeStyle = k === N / 2 ? C.gold : '#9fc0dc'; g.globalAlpha = sa * (k === N / 2 ? 0.75 : 0.32); g.stroke();
            }
          }
          g.globalAlpha = 1;
          // a planet held in orbit by the curve (from the fifth caption)
          const ea = B(S, t, 4, 2);
          if (ea > 0) {
            const p0 = proj(0, 0, hgt(0, 0) + 0.25, cam);
            dot(g, p0[0], p0[1], 12, C.amber, ea); glow(g, p0[0], p0[1], 80, '255,170,90', 0.3 * ea);
            const an = t * 1.1, rx = 1.35, p1 = proj(rx * Math.cos(an), rx * Math.sin(an), hgt(rx * Math.cos(an), rx * Math.sin(an)) + 0.1, cam);
            dot(g, p1[0], p1[1], 5, C.sky, ea);
          }
          txt(g, 'flat', 1090, 260, { size: 16, w: 500, color: C.dim, alpha: sa * (1 - bend), ls: 4 });
          txt(g, 'curved', 1090, 260, { size: 16, w: 500, color: C.gold, alpha: sa * bend, ls: 4 });
        }
        const ga = B(S, t, 3, 1.4) * (1 - B(S, t, 4, 1));
        txt(g, 'Gauss, 77', 110, 556, { size: 28, serif: true, italic: true, color: C.cream, alpha: ga });
        txt(g, '“in the greatest astonishment”', 110, 590, { size: 18, serif: true, color: C.dim, alpha: ga * seg(t, S.c[3] + 1.2, S.c[3] + 2.4) });
        const ea = B(S, t, 4, 1.6, 1);
        txt(g, '1915 · EINSTEIN', 110, 556, { size: 16, w: 500, color: C.gold, alpha: ea, ls: 5 });
        txt(g, 'gravity is the curvature of spacetime', 110, 590, { size: 20, serif: true, italic: true, color: C.cream, alpha: ea });
      } },

    { title: 'Eight pages', place: 'BERLIN ACADEMY · NOVEMBER 1859',
      caps: ['Gauss died in 1855. His chair passed to Dirichlet, and when Dirichlet died in 1859, to Riemann.',
        'In his paper Riemann took Euler’s sum and let s be a complex number. He called the result zeta.',
        'From it he built an exact formula for the primes: a smooth curve, plus one wave for each place where zeta is zero.',
        'Add more and more waves, and the curve climbs the staircase of the primes, step by step.',
        'And then, about those zeros, he wrote one sentence.'],
      draw(g, t, S) {
        vgrad(g, 0, 0, W, H, [[0, '#07090a'], [1, '#040505']]);
        // the chair passes on
        const ca = B(S, t, 0, 1.2) * (1 - B(S, t, 1, 1.2));
        const names = [['Gauss', '† 1855'], ['Dirichlet', '† 1859'], ['Riemann', 'professor, 1859']];
        names.forEach(([n, s], k) => {
          const f = B(S, t, 0, 1.2, 0.4 + k * 1.6) * (1 - B(S, t, 1, 1.2)), x = 300 + k * 340;
          txt(g, n, x, 370, { size: 44, serif: true, color: k === 2 ? C.gold : C.cream, align: 'center', alpha: f });
          txt(g, s, x, 410, { size: 17, serif: true, italic: true, color: C.dim, align: 'center', alpha: f });
          if (k) line(g, x - 260, 356, x - 260 + 180 * B(S, t, 0, 1, k * 1.6), 356, C.gold, 1.2, ca * 0.7);
        });
        // zeta, as Riemann wrote it
        const za = B(S, t, 1, 1.4) * (1 - B(S, t, 2, 0.9));
        if (za > 0) {
          g.globalAlpha = za; sheet(g, 640, 372, 640, 300, -0.01, 1, true); g.globalAlpha = 1;
          const o = { size: 34, serif: true, italic: true, color: C.inkDark, align: 'center', alpha: za };
          inked(g, 'ζ(s) = 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + …', 640, 350, o, seg(t, S.c[1] + 0.6, S.c[1] + 3.4));
          inked(g, 's = σ + it,   a complex number', 640, 410, Object.assign({}, o, { size: 24, color: '#5a4228' }), seg(t, S.c[1] + 3, S.c[1] + 5));
        }
        // the explicit formula: ψ(x) from the zeros
        const ea = B(S, t, 2, 1.6, 1);
        if (ea > 0) {
          const d = data();
          const x0 = 150, x1 = 1130, y0 = 590, y1 = 150, X = (x) => x0 + (x - 1) / 59 * (x1 - x0), Y = (v) => y0 + v / 62 * (y1 - y0);
          line(g, x0, y0, x1, y0, '#ffffff', 1, ea * 0.3); line(g, x0, y0, x0, y1, '#ffffff', 1, ea * 0.3);
          for (let v = 10; v <= 60; v += 10) { txt(g, String(v), X(v), y0 + 22, { size: 13, color: C.dim, align: 'center', alpha: ea }); }
          txt(g, 'x', x1, y0 - 10, { size: 16, serif: true, italic: true, color: C.dim, align: 'right', alpha: ea });
          // the staircase of the primes (weighted: ψ(x))
          const st = [X(1), Y(0)]; let s = 0;
          for (const [q, w] of d.pp) { st.push(X(q), Y(s)); s += w; st.push(X(q), Y(s)); }
          st.push(X(60), Y(s));
          poly(g, st, C.cream, 1.6, ea * 0.55);
          // the smooth part, then the waves
          const K = Math.round(Math.pow(seg(t, S.c[2] + 3, S.c[4] + 0.5), 1.6) * 80);
          const pts = [];
          for (let i = 0; i <= 500; i++) { const x = 1.5 + i / 500 * 58.5; pts.push(X(x), Y(R.psiExplicit(x, d.zeros, K))); }
          poly(g, pts, C.gold, 2.2, ea);
          txt(g, K === 0 ? 'the smooth curve' : K + (K === 1 ? ' wave' : ' waves') + ' from ' + K + (K === 1 ? ' zero' : ' zeros'), x0 + 20, y1 + 10, { size: 22, serif: true, italic: true, color: C.gold, alpha: ea * (1 - B(S, t, 4, 1)) });
          txt(g, 'ψ(x): the primes, counted with weights', x0 + 20, y1 + 40, { size: 15, color: C.dim, alpha: ea * (1 - B(S, t, 4, 1)) });
          const fade = B(S, t, 4, 1.4);
          if (fade > 0) { g.fillStyle = C.bg; g.globalAlpha = fade * 0.85; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
        }
        txt(g, '„… sehr wahrscheinlich …“', 640, 380, { size: 40, serif: true, italic: true, color: C.cream, align: 'center', alpha: B(S, t, 4, 1.4, 1.4) });
      } },

    { title: 'Very probable', place: 'MONATSBERICHTE DER BERLINER AKADEMIE · 1859',
      caps: ['“Es ist sehr wahrscheinlich, dass alle Wurzeln reell sind.” It is very probable that all the roots are real.',
        'In today’s words: every non-trivial zero of zeta lies on a single line, the line where the real part is one half.',
        '“One would of course like a rigorous proof of this,” he went on. “I have put the search for it aside for now, after some fleeting, vain attempts.”',
        'That aside became the most famous unsolved problem in mathematics.'],
      draw(g, t, S) {
        const d = data();
        vgrad(g, 0, 0, W, H, [[0, '#060707'], [1, '#030303']]);
        // the sentence, typed out
        const qa = 1 - B(S, t, 1, 1.4);
        const o = { size: 38, serif: true, italic: true, color: C.cream, align: 'center', alpha: qa };
        const p = seg(t, S.c[0] + 0.3, S.c[0] + 4.4);
        typed(g, '„Es ist sehr wahrscheinlich,', 640, 318, o, p * 2);
        typed(g, 'dass alle Wurzeln reell sind.“', 640, 370, o, p * 2 - 1);
        txt(g, 'It is very probable that all the roots are real.', 640, 430, { size: 19, color: C.dim, align: 'center', alpha: qa * seg(t, S.c[0] + 4.6, S.c[0] + 6) });
        // the critical line, and the zeros rising up it
        const la = B(S, t, 1, 2);
        if (la > 0) {
          const cx = 640, half = 120, rise = (t - S.c[1]) * 2.6, ky = 15;
          g.globalAlpha = la * 0.06; g.fillStyle = C.lime; g.fillRect(cx - half, PT, 2 * half, PB - PT); g.globalAlpha = 1;
          line(g, cx - half, PT, cx - half, PB, '#ffffff', 1, la * 0.25, [5, 6]); line(g, cx + half, PT, cx + half, PB, '#ffffff', 1, la * 0.25, [5, 6]);
          line(g, cx, PT, cx, PB, C.gold, 1.6, la * 0.85);
          for (const zz of d.zeros) {
            const y = PB + 10 - (rise - (zz - 14)) * ky;
            if (y < PT - 10) continue; if (y > PB + 10) break;
            const f = clamp((PB - 20 - y) / 70) * clamp((y - PT) / 70);
            dot(g, cx, y, 4, '#fff', la * f); ring(g, cx, y, 8, C.gold, 1, la * f * 0.4);
            if (la > 0.5) txt(g, '½ + ' + zz.toFixed(3) + 'i', cx + 18, y + 5, { size: 14, color: C.dim, alpha: la * f * 0.8 });
          }
          txt(g, 'Re(s) = ½', cx, PB - 8, { size: 16, serif: true, italic: true, color: C.gold, align: 'center', alpha: la });
          txt(g, '0', cx - half, PB - 8, { size: 14, color: C.dim, align: 'center', alpha: la * 0.8 });
          txt(g, '1', cx + half, PB - 8, { size: 14, color: C.dim, align: 'center', alpha: la * 0.8 });
        }
        // the rest of the paragraph
        const ra = B(S, t, 2, 1.4) * (1 - B(S, t, 3, 1.2, 1));
        const ro = { size: 21, serif: true, italic: true, color: C.cream, alpha: ra };
        const q = seg(t, S.c[2] + 0.2, S.c[3]);
        typed(g, '„Hiervon wäre allerdings ein strenger', 90, 250, ro, q * 5);
        typed(g, 'Beweis zu wünschen; ich habe indess die', 90, 282, ro, q * 5 - 1);
        typed(g, 'Aufsuchung desselben nach einigen', 90, 314, ro, q * 5 - 2);
        typed(g, 'flüchtigen vergeblichen Versuchen', 90, 346, ro, q * 5 - 3);
        typed(g, 'vorläufig bei Seite gelassen …“', 90, 378, ro, q * 5 - 4);
        txt(g, '— B. Riemann, 1859', 90, 420, { size: 15, w: 500, color: C.dim, alpha: ra * seg(q, 0.95, 1), ls: 2 });
        const fa = B(S, t, 3, 1.8, 0.6);
        txt(g, 'THE RIEMANN HYPOTHESIS', 1050, 360, { size: 18, w: 500, color: C.gold, align: 'center', alpha: fa, ls: lerp(14, 6, fa) });
        txt(g, '1859 –', 1050, 396, { size: 20, serif: true, italic: true, color: C.dim, align: 'center', alpha: fa });
      } },

    { title: 'Lake Maggiore', place: 'SELASCA · LAKE MAGGIORE · 1866',
      caps: ['In 1862 Riemann married Elise Koch. That autumn he fell ill, with what became tuberculosis.',
        'Again and again he went south to Italy, for the warm air. His daughter, Ida, was born in Pisa in 1863.',
        'He kept working. But on 20 July 1866, at Selasca on Lake Maggiore, he died. He was thirty-nine.',
        'His gravestone at Biganzolo says: “For those who love God, all things must work together for the best.”'],
      draw(g, t, S) {
        const u = t / S.dur, night = ease(seg(u, 0.1, 0.75));
        // dusk to night
        const top = `rgb(${Math.round(lerp(40, 8, night))},${Math.round(lerp(34, 12, night))},${Math.round(lerp(70, 30, night))})`;
        const mid = `rgb(${Math.round(lerp(150, 30, night))},${Math.round(lerp(90, 30, night))},${Math.round(lerp(80, 55, night))})`;
        const low = `rgb(${Math.round(lerp(236, 70, night))},${Math.round(lerp(160, 52, night))},${Math.round(lerp(96, 60, night))})`;
        vgrad(g, 0, 0, W, 410, [[0, top], [0.62, mid], [1, low]]);
        // stars come out
        const r = rng(4);
        for (let i = 0; i < 90; i++) { const x = r() * W, y = PT + r() * 240, s = r(); dot(g, x, y, 0.5 + s, '#eef0ff', night * (0.2 + 0.6 * s) * (0.75 + 0.25 * Math.sin(t * (0.5 + s) + i))); }
        // the sun going down behind the mountains
        const sy = lerp(330, 430, ease(seg(u, 0, 0.6)));
        dot(g, 820, sy, 30, '#ffd9a0', 1 - night * 0.9); glow(g, 820, sy, 300, '255,170,100', 0.25 * (1 - night));
        // mountains, far to near
        const rd = ridges(), cols = [[96, 86, 112], [58, 52, 74], [24, 22, 32]];
        rd.forEach((pts, k) => {
          const c = cols[k], f = 1 - night * 0.6;
          g.fillStyle = `rgb(${Math.round(c[0] * f)},${Math.round(c[1] * f)},${Math.round(c[2] * f)})`;
          g.beginPath(); g.moveTo(-20, 420);
          const dx = (k + 1) * t * 0.8;
          for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i] - dx * 0.0, pts[i + 1] + 10);
          g.lineTo(1300, 420); g.closePath(); g.fill();
        });
        // the lake, with the sky in it
        vgrad(g, 0, 418, W, PB - 418 + 2, [[0, low], [0.25, mid], [1, '#06070c']]);
        g.fillStyle = 'rgba(5,6,10,0.35)'; g.fillRect(0, 418, W, PB - 418);
        for (let i = 0; i < 26; i++) {
          const y = 424 + i * i * 0.32, w = 120 - i * 2.5 + 24 * Math.sin(t * 0.8 + i * 1.7), a = (1 - night * 0.8) * (0.5 - i * 0.016);
          if (a > 0) line(g, 820 - w + 10 * Math.sin(t * 0.6 + i), y, 820 + w + 10 * Math.sin(t * 0.6 + i), y, '#ffd9a0', 1.4, a);
          line(g, 100 + ((i * 97) % 1000), y, 160 + ((i * 97) % 1000), y, '#c8c8ff', 1, night * 0.12);
        }
        // the moon later, and its path on the water
        const ma = seg(u, 0.55, 0.85);
        if (ma > 0) {
          dot(g, 330, 190, 18, '#efeadb', ma * 0.95);
          for (let i = 0; i < 18; i++) { const y = 430 + i * i * 0.6, w = 22 + i * 2 + 8 * Math.sin(t + i); line(g, 330 - w, y, 330 + w, y, '#efeadb', 1.2, ma * (0.4 - i * 0.02)); }
        }
        // the years, one after another
        const items = [['1862', 'marries Elise Koch'], ['1863', 'daughter Ida born in Pisa'], ['1866', 'dies at Selasca, aged 39']];
        const off = B(S, t, 3, 1.2);
        items.forEach(([y, s], k) => {
          const f = B(S, t, k, 1.4, 0.6) * (1 - off);
          txt(g, y, 110, 470 + k * 44, { size: 22, w: 600, color: C.gold, alpha: f });
          txt(g, s, 182, 470 + k * 44, { size: 21, serif: true, color: C.cream, alpha: f });
        });
        // the gravestone
        const ga = B(S, t, 3, 2.4);
        if (ga > 0) {
          g.fillStyle = 'rgba(0,0,0,0.55)'; g.globalAlpha = ga; g.fillRect(0, PT, W, PB - PT); g.globalAlpha = 1;
          const sx = 640, sy2 = 600, w = 400, h = 440;
          g.save(); g.globalAlpha = ga;
          const sg = g.createLinearGradient(sx - w / 2, 0, sx + w / 2, 0); sg.addColorStop(0, '#5f5a50'); sg.addColorStop(0.5, '#8c8574'); sg.addColorStop(1, '#4b463d');
          g.fillStyle = sg; g.beginPath(); g.moveTo(sx - w / 2, sy2); g.lineTo(sx - w / 2, sy2 - h + 70); g.quadraticCurveTo(sx, sy2 - h - 30, sx + w / 2, sy2 - h + 70); g.lineTo(sx + w / 2, sy2); g.closePath(); g.fill();
          g.restore();
          const lines = [['HIER RUHET IN GOTT', 15], ['GEORG FRIEDRICH', 19], ['BERNHARD RIEMANN', 22], ['PROFESSOR ZU GÖTTINGEN', 13], ['GEB. IN BRESELENZ 17. SEPT. 1826', 12], ['GEST. IN SELASCA 20. JULI 1866', 12], ['', 8], ['DENEN DIE GOTT LIEBEN', 15], ['MÜSSEN ALLE DINGE', 15], ['ZUM BESTEN DIENEN', 15]];
          let y = 262;
          lines.forEach(([s, sz], k) => {
            const f = ga * seg(t, S.c[3] + 1 + k * 0.35, S.c[3] + 2 + k * 0.35);
            if (s) { txt(g, s, sx + 1, y + 1, { size: sz, serif: true, w: 600, color: '#2a2620', align: 'center', alpha: f, ls: 2 }); txt(g, s, sx, y, { size: sz, serif: true, w: 600, color: '#d8d0bc', align: 'center', alpha: f * 0.9, ls: 2 }); }
            y += sz + 14;
          });
        }
      } },

    { title: 'What he left', place: 'GÖTTINGEN UNIVERSITY LIBRARY · 1932',
      caps: ['After his death, some of his papers were destroyed before his friends could save them. The rest went to the library at Göttingen.',
        'In 1932 Carl Ludwig Siegel worked through those pages of rough calculation.',
        'He found that Riemann had worked out the first zeros by hand, the first one near 14.13, with a formula he never published.',
        'It is now called the Riemann–Siegel formula. Computers still use it to check the zeros: trillions of them, all on the line.'],
      draw(g, t, S) {
        const d = data();
        vgrad(g, 0, 0, W, H, [[0, '#0a0806'], [1, '#050403']]);
        // pages lost to fire
        const fa = 1 - B(S, t, 1, 1.4);
        if (fa > 0) {
          const burn = ease(seg(t, S.c[0] + 1.6, S.c[0] + 9));
          [[470, 380, -0.08, 0], [640, 370, 0.02, 0.3], [810, 385, 0.09, 0.6]].forEach(([x, y, rot, dl], k) => {
            const b = clamp((burn - dl * 0.4) / 0.7);
            const lost = k !== 1;     // the middle one is kept
            g.save(); g.globalAlpha = fa; g.translate(x, y); g.rotate(rot);
            if (lost && b > 0) { g.beginPath(); g.rect(-110, -150, 220, 300 - 300 * b); g.clip(); }
            sheet(g, 0, 0, 220, 300, 0, 1, true);
            for (let j = 0; j < 9; j++) drawHand(g, hand(500 + k * 20 + j, 170, 3.4), -90, -110 + j * 24, 1, '#3a2817', 1, 0.7);
            g.restore();
            if (lost && b > 0 && b < 1) {
              const ey = y + 150 - 300 * b;
              g.save(); g.globalAlpha = fa; g.translate(x, y); g.rotate(rot);
              const e = g.createLinearGradient(0, 150 - 300 * b - 8, 0, 150 - 300 * b + 2);
              e.addColorStop(0, 'rgba(255,190,90,0)'); e.addColorStop(0.6, 'rgba(255,140,40,0.95)'); e.addColorStop(1, 'rgba(60,20,5,0.9)');
              g.fillStyle = e; g.fillRect(-112, 150 - 300 * b - 8, 224, 10);
              g.restore();
              glow(g, x, ey, 120, '255,140,60', 0.18 * fa);
              const r = rng(k * 31 + Math.floor(t * 8));
              for (let i = 0; i < 6; i++) dot(g, x - 100 + r() * 200, ey - r() * 80, 1 + r() * 1.2, '#ffb060', fa * r());
            }
          });
          txt(g, 'NACHLASS RIEMANN', 640, 600, { size: 14, w: 500, color: C.dim, align: 'center', alpha: fa * B(S, t, 0, 1.4, 5), ls: 6 });
        }
        // a page of calculation: the real values of Hardy's Z(t) near the first zero
        const ca = B(S, t, 1, 1.4, 1) * (1 - B(S, t, 3, 1.2));
        if (ca > 0) {
          g.globalAlpha = ca; sheet(g, 360, 380, 400, 420, -0.02, 1, true); g.globalAlpha = 1;
          g.save(); g.translate(360, 380); g.rotate(-0.02);
          const rows = [];
          for (let k = 0; k <= 8; k++) { const tt = 13.9 + k * 0.05; rows.push([tt.toFixed(2), R.Z(tt)]); }
          txt(g, 't', -120, -150, { size: 20, serif: true, italic: true, color: C.inkDark, alpha: ca });
          txt(g, 'Z(t)', 40, -150, { size: 20, serif: true, italic: true, color: C.inkDark, alpha: ca });
          line(g, -140, -140, 140, -140, '#5a4228', 1, ca * 0.7);
          rows.forEach(([a, v], k) => {
            const f = ca * seg(t, S.c[1] + 1 + k * 0.45, S.c[1] + 1.5 + k * 0.45);
            txt(g, a, -120, -110 + k * 30, { size: 19, serif: true, italic: true, color: '#3a2817', alpha: f });
            txt(g, (v < 0 ? '−' : '+') + Math.abs(v).toFixed(4), 40, -110 + k * 30, { size: 19, serif: true, italic: true, color: v < 0 ? '#8a3a1a' : '#3a2817', alpha: f });
          });
          g.restore();
          // the graph: where Z changes sign, ζ is zero
          const ga = B(S, t, 2, 1.6);
          const x0 = 640, x1 = 1170, yc = 380, X = (v) => x0 + (v - 5) / 27 * (x1 - x0);
          line(g, x0, yc, x1, yc, '#ffffff', 1, ga * 0.3);
          const pts = [], m = Math.round(240 * ease(seg(t, S.c[2], S.c[2] + 4)));
          for (let i = 0; i <= m; i++) { const tt = 5 + i / 240 * 27; pts.push(X(tt), yc - R.Z(tt) * 55); }
          poly(g, pts, C.gold, 2, ga);
          d.zeros.slice(0, 3).forEach((zz, k) => {
            const f = ga * seg(t, S.c[2] + 1.4 + k * 0.9, S.c[2] + 2.2 + k * 0.9);
            dot(g, X(zz), yc, 4.5, '#fff', f);
            txt(g, zz.toFixed(2), X(zz), yc + (k % 2 ? -18 : 30), { size: 14, color: k ? C.dim : C.gold, align: 'center', alpha: f });
            if (!k) ring(g, X(zz), yc, 14, C.gold, 1.4, f * 0.8);
          });
          txt(g, 'Z(t) changes sign at each zero on the line', x0, 220, { size: 15, color: C.dim, alpha: ga });
        }
        // trillions of zeros
        const za = B(S, t, 3, 1.4, 0.4);
        if (za > 0) {
          const e = seg(t, S.c[3] + 1, S.dur - 1.2), n = Math.pow(10, 1 + 12 * ease(e));
          txt(g, 'RIEMANN–SIEGEL', 640, 230, { size: 15, w: 500, color: C.gold, align: 'center', alpha: za, ls: 6 });
          txt(g, fmt(Math.round(n)), 640, 350, { size: 72, w: 300, color: C.ink, align: 'center', alpha: za });
          txt(g, 'zeros checked by computer: every one on the line', 640, 392, { size: 19, serif: true, italic: true, color: C.dim, align: 'center', alpha: za });
          for (let i = 0; i < 70; i++) {
            const y = PB - ((i * 37 + t * 140) % 220);
            dot(g, 640, y, 1.6, C.gold, za * 0.6 * clamp((y - (PB - 220)) / 60));
          }
        }
      } },

    { title: 'After him', hold: 3.5,
      caps: ['His name is now everywhere: Riemann surfaces, Riemannian geometry, the Riemann integral, the Riemann sphere.',
        'In 1900 Hilbert put the hypothesis on his list of the great problems for the new century. In 2000 it was given a prize of a million dollars.',
        'In November 2026, 167 years after those eight pages, a proof was announced.',
        'To see why one sentence mattered so much, start where Riemann did: with counting the primes.'],
      draw(g, t, S) {
        vgrad(g, 0, 0, W, H, [[0, '#060707'], [1, '#030303']]);
        const pa = B(S, t, 0, 2.4) * (1 - B(S, t, 2, 1.6));
        portrait(g, 'riemann', 640, 372, 470, pa * 0.55, 1 + 0.04 * (t / S.dur));
        const terms = ['Riemann surfaces', 'Riemannian geometry', 'the Riemann integral', 'the Riemann sphere', 'Cauchy–Riemann equations', 'Riemann–Roch theorem', 'Riemann mapping theorem', 'the zeta function'];
        const ta = 1 - B(S, t, 1, 1.4);
        terms.forEach((s, k) => {
          const ang = -Math.PI / 2 + (k + 0.5) / terms.length * 2 * Math.PI, x = 640 + Math.cos(ang) * 430, y = 372 + Math.sin(ang) * 200;
          const f = ta * seg(t, S.c[0] + 0.6 + k * 0.55, S.c[0] + 1.4 + k * 0.55);
          txt(g, s, x, y + 6, { size: 21, serif: true, italic: true, color: k === 7 ? C.gold : C.cream, align: 'center', alpha: f * 0.92 });
        });
        // the years since 1859
        const la = B(S, t, 1, 1.4) * (1 - B(S, t, 3, 1.4));
        if (la > 0) {
          const X = (y) => 160 + (y - 1859) / (2026 - 1859) * 960, yl = 520;
          line(g, X(1859), yl, X(1859) + (X(2026) - X(1859)) * ease(seg(t, S.c[1], S.c[2] + 1.5)), yl, '#ffffff', 1.2, la * 0.4);
          const ev = [[1859, 'Riemann', S.c[1]], [1900, 'Hilbert’s list', S.c[1] + 1.2], [2000, '$1,000,000', S.c[1] + 4.6], [2026, 'a proof', S.c[2] + 0.8]];
          ev.forEach(([y, s, at], k) => {
            const f = la * seg(t, at, at + 1);
            dot(g, X(y), yl, k === 3 ? 6 : 4, k === 3 ? C.lime : C.gold, f);
            txt(g, String(y), X(y), yl - 22, { size: 22, w: 600, color: k === 3 ? C.lime : C.gold, align: 'center', alpha: f });
            txt(g, s, X(y), yl + 34, { size: 17, serif: true, italic: true, color: C.cream, align: 'center', alpha: f });
          });
          const big = B(S, t, 2, 1.6, 0.6);
          txt(g, '167 years', 640, 330, { size: 64, serif: true, color: C.ink, align: 'center', alpha: la * big });
        }
        // the end title
        const ea = B(S, t, 3, 2, 0.4), eb = B(S, t, 3, 2, 2);
        txt(g, 'The Riemann', 640, 318, { size: 72, serif: true, color: C.ink, align: 'center', alpha: ea, ls: lerp(10, 0, ea) });
        txt(g, 'Hypothesis', 640, 396, { size: 72, serif: true, italic: true, color: C.lime, align: 'center', alpha: ea, ls: lerp(10, 0, ea) });
        line(g, 640 - 180 * eb, 432, 640 + 180 * eb, 432, C.gold, 1.2, 0.8);
        txt(g, 'Every non-trivial zero of ζ(s) has real part ½.', 640, 474, { size: 20, serif: true, italic: true, color: C.cream, align: 'center', alpha: eb });
      } }
  ];

  // ---------- timing ----------
  // the drawings follow these silent times (c0, dur0); the narration, when it loads, sets c and dur, and each caption's
  // stretch is mapped onto its silent one so every picture stays with its words
  function capDur(s) { return Math.max(3, Math.min(9, 1.2 + s.split(/\s+/).length * 0.37)); }
  for (const sc of SCENES) {
    sc.c0 = []; let t = 0.6;
    for (const c of sc.caps) { sc.c0.push(t); t += capDur(c); }
    sc.dur0 = t + 1 + (sc.hold || 0); sc.capT = sc.c0; sc.dur = sc.dur0;
  }
  let TOTAL = 0;
  function layout() { TOTAL = 0; for (const sc of SCENES) { sc.start = TOTAL; TOTAL += sc.dur; } }
  layout();
  function design(sc, lt) {
    if (sc.capT === sc.c0) return lt;
    const a = [0, ...sc.capT, sc.dur], b = [0, ...sc.c0, sc.dur0];
    let k = 0; while (k < a.length - 2 && lt >= a[k + 1]) k++;
    return b[k] + clamp((lt - a[k]) / (a[k + 1] - a[k])) * (b[k + 1] - b[k]);
  }
  function sig() {
    const s = SCENES.map((sc) => sc.caps.join('\n')).join('\n\n'); let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  // each scene draws in its silent time; S.c and S.dur are the silent caption starts and length
  function drawScene(g, sc, lt) { sc.draw(g, design(sc, lt), { c: sc.c0, dur: sc.dur0 }); }

  // ---------- the film look: grain, vignette, bars ----------
  let GRAIN = null, VIG = null;
  function look() {
    if (GRAIN) return;
    GRAIN = [];
    for (let k = 0; k < 4; k++) {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d'), im = x.createImageData(128, 128);
      for (let i = 0; i < 128 * 128; i++) { const v = Math.random() * 255 | 0; im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = v; im.data[4 * i + 3] = 255; }
      x.putImageData(im, 0, 0); GRAIN.push(c);
    }
    VIG = document.createElement('canvas'); VIG.width = 320; VIG.height = 180;
    const v = VIG.getContext('2d'), gr = v.createRadialGradient(160, 90, 40, 160, 90, 190);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0.7)');
    v.fillStyle = gr; v.fillRect(0, 0, 320, 180);
  }


  // ---------- the score: an original piece made live in the browser (Web Audio; no music file) ----------
  // Each scene has its own chords, spread evenly over the scene, a soft string pad, a low bass and a few piano notes
  // on its beat. It follows the film's clock, so seeking, pausing and the narration's timing all stay in step.
  const MUSIC = [
    { ch: ['Dm', 'Bbadd9', 'F', 'Csus'], beat: 2.6, p: 0.35 },   // Göttingen at night
    { ch: ['Dm9'], beat: 2.2, p: 0.5 },                           // the title
    { ch: ['F', 'C', 'Dm', 'Bb'], beat: 1.6, p: 0.5 },            // the old question
    { ch: ['G', 'Em', 'C', 'D'], beat: 1.8, p: 0.5 },             // a pastor's son
    { ch: ['G', 'D', 'Em', 'C'], beat: 1.2, p: 0.6 },             // nine hundred pages
    { ch: ['Bb', 'F', 'Gm', 'Eb'], beat: 2, p: 0.45 },            // Gauss's Göttingen
    { ch: ['Am', 'F', 'C', 'Gsus'], beat: 2.2, p: 0.4 },          // curved space
    { ch: ['Dm', 'Bb', 'F', 'C'], beat: 1.3, p: 0.55 },           // eight pages
    { ch: ['Dm9', 'BbM7'], beat: 3, p: 0.3 },                     // very probable
    { ch: ['Am', 'F', 'C', 'E'], beat: 2.4, p: 0.4 },             // Lake Maggiore
    { ch: ['Cm', 'Ab', 'Eb', 'Bb'], beat: 2, p: 0.4 },            // what he left
    { ch: ['Bm', 'G', 'D', 'A', 'Dadd9'], beat: 1.6, p: 0.5 }     // after him
  ];
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const IV = { '': [0, 4, 7], m: [0, 3, 7], m9: [0, 3, 7, 14], M7: [0, 4, 7, 11], sus: [0, 2, 7], add9: [0, 4, 7, 14] };
  function chordOf(name) {
    const m = /^([A-G])(b|#)?(.*)$/.exec(name), pc = (PC[m[1]] + (m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0) + 12) % 12, iv = IV[m[3]] || IV[''];
    const base = 53 + ((pc - 5 + 12) % 12);   // pad notes from F3 up
    return { bass: 36 + pc, pad: iv.map((i) => base + i), top: iv.map((i) => base + 12 + i) };
  }
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const hash = (a, b) => { const x = Math.sin(a * 91.37 + b * 12.9898) * 43758.5453; return x - Math.floor(x); };
  function makeScore() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC(), out = ctx.createGain(), comp = ctx.createDynamicsCompressor(), rev = ctx.createConvolver(), wet = ctx.createGain();
    out.gain.value = 0; wet.gain.value = 0.55;
    // a hall: three seconds of fading noise
    const n = Math.round(ctx.sampleRate * 3.2), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    rev.buffer = ir;
    out.connect(comp); rev.connect(wet); wet.connect(comp); comp.connect(ctx.destination);
    const live = new Set();
    function voice(when, len, rel, build) {
      const g = ctx.createGain(), nodes = build(g);
      const v = { g, nodes, end: when + len + rel };
      live.add(v);
      nodes.forEach((o) => { o.start(when); o.stop(when + len + rel + 0.1); });
      nodes[0].onended = () => live.delete(v);
      return v;
    }
    // a chord: string pad (three slightly detuned saws per note, softened) and a bass
    function chord(when, len, name, last) {
      const c = chordOf(name), rel = last ? 6 : 2.6, att = Math.min(2.4, len * 0.4);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 0.4;
      f.connect(out); f.connect(rev);
      voice(when, len, rel, (g) => {
        g.connect(f);
        g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.045, when + att);
        g.gain.setValueAtTime(0.045, when + len); g.gain.linearRampToValueAtTime(0, when + len + rel);
        const os = [];
        for (const m of c.pad) for (const dt of [-7, 0, 6]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = dt; o.connect(g); os.push(o); }
        return os;
      });
      voice(when, len, rel, (g) => {
        g.connect(out);
        g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.11, when + att);
        g.gain.setValueAtTime(0.11, when + len); g.gain.linearRampToValueAtTime(0, when + len + rel);
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(c.bass); o.connect(g); return [o];
      });
    }
    // a piano-like note: a quick strike that rings away into the hall
    function note(when, m, vel) {
      const g2 = ctx.createGain(); g2.gain.value = 0.35;
      voice(when, 0, 3.2, (g) => {
        g.connect(out); g.connect(rev);
        g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.085 * vel, when + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, when + 3.2);
        const a = ctx.createOscillator(), b = ctx.createOscillator(), c = ctx.createOscillator();
        a.type = 'triangle'; a.frequency.value = mtof(m);
        b.type = 'sine'; b.frequency.value = mtof(m) * 2; b.connect(g2); g2.connect(g);
        c.type = 'sine'; c.frequency.value = mtof(m) * 1.002; a.connect(g); c.connect(g);
        return [a, b, c];
      });
    }
    function hush(fade) {
      const now = ctx.currentTime;
      for (const v of live) { try { v.g.gain.cancelScheduledValues(now); v.g.gain.setValueAtTime(v.g.gain.value, now); v.g.gain.linearRampToValueAtTime(0, now + fade); v.nodes.forEach((o) => o.stop(now + fade + 0.05)); } catch (e) { /* already ended */ } }
      live.clear();
    }
    function level(v, fade) { const now = ctx.currentTime; out.gain.cancelScheduledValues(now); out.gain.setValueAtTime(out.gain.value, now); out.gain.linearRampToValueAtTime(v, now + (fade || 0.6)); wet.gain.cancelScheduledValues(now); wet.gain.setValueAtTime(wet.gain.value, now); wet.gain.linearRampToValueAtTime(v * 0.55 / 0.6, now + (fade || 0.6)); }
    return { ctx, chord, note, hush, level };
  }

  // ---------- the player ----------
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

  function init(root) {
    if (!root) return;
    const stage = root.querySelector('.film-stage'), cv = stage.querySelector('canvas'), g = cv.getContext('2d');
    const chap = root.querySelector('.film-chap'), big = root.querySelector('.film-big'), next = root.querySelector('.film-next');
    const cap = root.querySelector('.film-cap'), playB = root.querySelector('[data-play]'), timeEl = root.querySelector('.film-time');
    const track = root.querySelector('.film-track'), fill = root.querySelector('.film-fill'), knob = root.querySelector('.film-knob');
    const ccB = root.querySelector('[data-cc]'), fullB = root.querySelector('[data-full]'), list = root.querySelector('.film-chapters');
    const sndB = root.querySelector('[data-sound]'), musB = root.querySelector('[data-music]');
    // the music: made when play is first pressed (browsers allow sound only after a tap)
    let sc = null, mT = -1, music = true;
    try { music = localStorage.getItem('rh-intro-music') !== 'off'; } catch (e) { /* private mode */ }
    function musicUI() { if (!musB) return; musB.setAttribute('aria-pressed', String(music)); musB.setAttribute('aria-label', music ? 'Music on' : 'Music off'); musB.classList.toggle('off', !music); }
    musicUI();
    // music under the voice is quieter than music under captions alone
    const musicLevel = () => (music ? (voiceOn() ? 0.28 : 0.5) : 0);
    function musicStart() {
      if (!music) return;
      if (!sc) { try { sc = makeScore(); } catch (e) { sc = null; } if (!sc) { if (musB) musB.hidden = true; return; } }
      if (sc.ctx.state !== 'running') sc.ctx.resume().catch(() => {});
      mT = -1; sc.level(musicLevel(), 1.2);
    }
    function musicStop(fade) { if (!sc) return; sc.level(0, fade || 0.5); sc.hush((fade || 0.5) + 0.2); mT = -1; }
    // schedule what falls in the next quarter of a second of film time
    function musicTick() {
      if (!sc || !music || !playing) return;
      const ahead = 0.3, now = sc.ctx.currentTime, at = (ft) => now + Math.max(0, ft - T);
      if (mT < 0 || T < mT - 0.8 || T > mT + 1.2) {       // a jump: start the chord under the new moment
        sc.hush(0.4);
        const i = sceneAt(T), S = SCENES[i], M = MUSIC[i], L = S.dur / M.ch.length, k = Math.min(M.ch.length - 1, Math.floor((T - S.start) / L));
        const left = S.start + (k + 1) * L - T;
        sc.chord(now + 0.05, Math.max(0.5, left), M.ch[k], i === SCENES.length - 1 && k === M.ch.length - 1);
        mT = T;
      }
      const a = mT, b = T + ahead;
      if (b <= a) return;
      for (let i = 0; i < SCENES.length; i++) {
        const S = SCENES[i], M = MUSIC[i], e = S.start + S.dur;
        if (e <= a || S.start >= b) continue;
        const L = S.dur / M.ch.length;
        for (let k = 0; k < M.ch.length; k++) {
          const tk = S.start + k * L;
          if (tk >= a && tk < b) sc.chord(at(tk), L, M.ch[k], i === SCENES.length - 1 && k === M.ch.length - 1);
        }
        for (let j = 1; S.start + j * M.beat < e - 1.2; j++) {
          const tb = S.start + j * M.beat;
          if (tb < a || tb >= b) continue;
          if (hash(i + 1, j) > M.p) continue;
          const k = Math.min(M.ch.length - 1, Math.floor((tb - S.start) / L)), c = chordOf(M.ch[k]);
          const r = hash(j, i + 7), m = c.top[Math.floor(r * c.top.length)] + (r > 0.8 ? 12 : 0);
          sc.note(at(tb), m, 0.6 + 0.4 * hash(j * 3, i));
        }
      }
      mT = b;
    }
    if (musB) musB.addEventListener('click', () => {
      music = !music; musicUI();
      try { localStorage.setItem('rh-intro-music', music ? 'on' : 'off'); } catch (e) { /* private mode */ }
      if (music && playing) musicStart(); else musicStop(0.6);
    });
    let T = 0, started = false, playing = false, last = 0, raf = 0, cur = -1, capIdx = -1, scale = 1, gi = 0, gf = 0;
    const ticks = [];
    SCENES.forEach((sc, i) => {
      if (i) { const tk = document.createElement('span'); tk.className = 'film-tick'; track.appendChild(tk); ticks.push(tk); }
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.innerHTML = '<i>' + String(i + 1).padStart(2, '0') + '</i><span></span><small></small>';
      b.querySelector('span').textContent = sc.title;
      b.addEventListener('click', () => { seek(SCENES[i].start + 0.01); if (!playing) play(); });
      li.appendChild(b); list.appendChild(li);
    });
    const chapBtns = list.querySelectorAll('button');
    function marks() {
      ticks.forEach((tk, j) => { tk.style.left = (SCENES[j + 1].start / TOTAL * 100) + '%'; });
      chapBtns.forEach((b, j) => { b.querySelector('small').textContent = mmss(SCENES[j].start); });
      big.querySelector('small').textContent = mmss(TOTAL) + ' · ' + SCENES.length + ' scenes · ' + (au ? 'narrated, with music' : 'with music and captions');
      timeEl.textContent = mmss(T) + ' / ' + mmss(TOTAL);
      track.setAttribute('aria-valuemax', Math.round(TOTAL));
    }

    // ---------- the narration (Kokoro, af_heart), used only if it was made from these captions ----------
    const MEDIA = 'https://junyi-chai.github.io/fresh-media/riemann/audio/intro.mp3';
    let au = null, wait = 0, sound = true;
    try { sound = localStorage.getItem('rh-film-sound') !== 'off'; } catch (e) { /* private mode */ }
    function soundUI() { sndB.textContent = sound ? '🔊' : '🔇'; sndB.setAttribute('aria-pressed', String(sound)); sndB.setAttribute('aria-label', sound ? 'Sound on' : 'Sound off'); }
    const voiceOn = () => au && sound;
    function voicePlay() { if (!voiceOn() || !playing) return; if (Math.abs(au.currentTime - T) > 0.25) au.currentTime = T; wait = 0; au.play().catch(() => {}); }
    fetch(new URL('../audio/intro.json', SCRIPT_SRC || location.href)).then((r) => (r.ok ? r.json() : null)).then((n) => {
      if (!n || n.sig !== sig() || !n.d || n.d.length !== SCENES.length || n.c.some((c, i) => c.length !== SCENES[i].caps.length)) return;
      const i = sceneAt(T), frac = (T - SCENES[i].start) / SCENES[i].dur;
      SCENES.forEach((sc, j) => { sc.dur = n.d[j]; sc.capT = n.c[j]; });
      layout(); T = Math.min(TOTAL - 0.001, SCENES[i].start + frac * SCENES[i].dur);
      au = new Audio(); au.preload = 'none'; au.src = MEDIA;
      au.addEventListener('error', () => { au = null; sndB.hidden = true; marks(); });
      sndB.hidden = false; soundUI(); marks(); render(); voicePlay();
    }).catch(() => {});
    sndB.addEventListener('click', () => {
      sound = !sound; soundUI();
      try { localStorage.setItem('rh-film-sound', sound ? 'on' : 'off'); } catch (e) { /* private mode */ }
      if (sound) voicePlay(); else if (au) au.pause();
      if (sc && playing && music) sc.level(musicLevel(), 0.8);
    });
    marks();

    function size() {
      const r = stage.getBoundingClientRect();
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (r.width * dpr > 2200) dpr = 2200 / r.width;
      cv.width = Math.max(320, Math.round(r.width * dpr)); cv.height = Math.round(cv.width * 9 / 16);
      scale = cv.width / W;
      render();
    }
    function sceneAt(t) { for (let i = SCENES.length - 1; i >= 0; i--) if (t >= SCENES[i].start) return i; return 0; }
    function finish(i, sc, lt) {
      // fades: up from black at the start of each scene, down to black at its end
      const fin = Math.min(lt / 0.8, (sc.dur - lt) / 0.8);
      if (fin < 1) { g.fillStyle = '#000'; g.globalAlpha = 1 - clamp(fin); g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
      // vignette, grain (new grain twelve times a second), bars
      g.drawImage(VIG, 0, 0, W, H);
      if (playing && !REDUCED && (gf += 1) % 5 === 0) gi = (gi + 1) % GRAIN.length;
      const pat = g.createPattern(GRAIN[gi], 'repeat');
      g.save(); g.translate((gi * 37) % 128, (gi * 71) % 128); g.globalAlpha = 0.045; g.fillStyle = pat; g.fillRect(-128, -128, W + 256, H + 256); g.restore();
      g.fillStyle = '#000'; g.fillRect(0, 0, W, PT); g.fillRect(0, PB, W, H - PB);
      // where and when, typed into the lower bar
      if (sc.place) {
        const a = seg(lt, 0.6, 1.2) * (1 - seg(lt, 8, 9.5));
        typed(g, sc.place, 64, PB + 48, { size: 15, w: 500, color: C.gold, alpha: a * 0.85, ls: 4 }, seg(lt, 0.7, 0.7 + sc.place.length * 0.045));
      }
      txt(g, String(i + 1).padStart(2, '0') + ' / ' + SCENES.length, W - 64, PB + 48, { size: 13, w: 500, color: C.dim, align: 'right', alpha: 0.5, ls: 3 });
    }
    function render() {
      look();
      if (!started) { poster(); return; }
      const i = sceneAt(T), sc = SCENES[i], lt = T - sc.start;
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
      try { drawScene(g, sc, lt); } catch (e) { console.error(e); }
      g.setTransform(scale, 0, 0, scale, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      finish(i, sc, lt);
      if (i !== cur) {
        cur = i;
        chap.innerHTML = '<b>' + String(i + 1).padStart(2, '0') + '</b>';
        chap.appendChild(document.createTextNode(sc.title));
        chapBtns.forEach((b, j) => b.classList.toggle('on', j === i));
        capIdx = -1;
      }
      let ci = -1; for (let j = 0; j < sc.capT.length; j++) if (lt >= sc.capT[j]) ci = j;
      if (ci !== capIdx) { capIdx = ci; cap.textContent = ci >= 0 ? sc.caps[ci] : ' '; }
      const f = T / TOTAL * 100;
      fill.style.width = f + '%'; knob.style.left = f + '%';
      timeEl.textContent = mmss(T) + ' / ' + mmss(TOTAL);
      track.setAttribute('aria-valuenow', Math.round(T)); track.setAttribute('aria-valuetext', mmss(T) + ', ' + sc.title);
    }
    // before the first play: the title card
    function poster() {
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
      try { SCENES[1].draw(g, 6, { c: SCENES[1].c0, dur: SCENES[1].dur0 }); } catch (e) { /* plain poster */ }
      g.drawImage(VIG, 0, 0, W, H);
      g.fillStyle = '#000'; g.fillRect(0, 0, W, PT); g.fillRect(0, PB, W, H - PB);
      cap.textContent = 'Press play: the story behind the hypothesis, and the man who wrote it.';
    }
    function loop(now) {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (voiceOn() && !au.paused && au.readyState >= 3) { const a = au.currentTime; if (Math.abs(a - T - dt) < 0.4) T = a; else { T += dt; au.currentTime = T; } wait = 0; }
      else if (voiceOn() && !au.paused && !au.ended && (wait += dt) < 6) { /* hold for the voice */ }
      else T += dt;
      if (T >= TOTAL) { T = TOTAL - 0.001; pause(); render(); if (next) next.hidden = false; return; }
      render();
      musicTick();
      raf = requestAnimationFrame(loop);
    }
    function play() {
      if (playing) return;
      if (T >= TOTAL - 0.01) T = 0;
      data(); loadImgs(); started = true;
      playing = true; big.hidden = true; if (next) next.hidden = true;
      playB.textContent = '❚❚'; playB.setAttribute('aria-label', 'Pause');
      if (au && au.preload === 'none') au.preload = 'auto';
      voicePlay(); musicStart();
      last = performance.now(); raf = requestAnimationFrame(loop);
    }
    function pause() {
      playing = false; cancelAnimationFrame(raf);
      if (au) au.pause();
      musicStop(T >= TOTAL - 0.01 ? 4 : 0.5);
      playB.textContent = '▶'; playB.setAttribute('aria-label', 'Play');
    }
    function seek(t) { T = clamp(t, 0, TOTAL - 0.001); data(); loadImgs(); started = true; big.hidden = true; if (next) next.hidden = true; render(); if (au && playing) { au.currentTime = T; wait = 0; } }
    big.addEventListener('click', play);
    playB.addEventListener('click', () => (playing ? pause() : play()));
    if (next) next.querySelector('[data-again]').addEventListener('click', () => { T = 0; play(); });
    ccB.addEventListener('click', () => { const on = ccB.getAttribute('aria-pressed') !== 'true'; ccB.setAttribute('aria-pressed', String(on)); cap.classList.toggle('off', !on); });
    fullB.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => setTimeout(size, 50));
    let drag = false;
    const at = (e) => { const r = track.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width) * TOTAL; };
    track.addEventListener('pointerdown', (e) => { drag = true; track.setPointerCapture(e.pointerId); seek(at(e)); });
    track.addEventListener('pointermove', (e) => { if (drag) seek(at(e)); });
    track.addEventListener('pointerup', () => { drag = false; });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { seek(T + 5); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { seek(T - 5); e.preventDefault(); }
    });
    root.addEventListener('keydown', (e) => {
      if ((e.key === ' ' || e.key === 'k') && e.target.tagName !== 'BUTTON') { e.preventDefault(); playing ? pause() : play(); }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { for (const e of es) if (!e.isIntersecting && playing && !document.fullscreenElement) pause(); }, { threshold: 0.15 }).observe(stage);
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(stage); else window.addEventListener('resize', size);
    onImg = () => { if (!playing) render(); };
    // the title card needs the portrait: fetch it a little after the page settles
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
    idle(() => loadImgs());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!playing) render(); });
    size();
    players.push({ seek, play, pause });
  }
  const players = [];

  window.RHIntro = { init, scenes: SCENES, total: () => TOTAL, sig, players, music: { MUSIC, makeScore, chordOf, hash } };
  if (typeof document !== 'undefined' && document.addEventListener) {
    const go = () => init(document.querySelector('.film-intro'));
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})();
