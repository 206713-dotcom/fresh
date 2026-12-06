// Score Room's opening: a staff is ruled across a dark stage, a phrase lands on it note by note
// (each one plucks the lines like strings), a light plays it through, and the name appears.
// About four seconds. Once per visit, only at the front door, never for people who ask for less motion,
// and any click, tap or key skips it. Nothing here touches the site's own scripts.
(() => {
  const KEY = 'fresh.intro.music';
  const front = !location.hash || location.hash === '#home';
  let seen = true;
  try { seen = sessionStorage.getItem(KEY) === '1'; } catch { /* no storage: skip the opening */ }
  if (!front || seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { sessionStorage.setItem(KEY, '1'); } catch { return; }

  const root = document.documentElement;
  root.classList.add('mu-intro'); // look.css covers the page in the stage colour until the layer is up

  const STEPS = [-4, -2, 0, -1, 1, 3, 2, 4]; // E G B A C E D F: staff steps from the middle line
  const FIRST = 0.95, EACH = 0.17;            // when the notes land
  const SWEEP = 2.5, SWEEP_LEN = 0.75;        // the light that plays them
  const WORD = 2.95, END = 4.3;
  const LIME = '#e0f29e', LILAC = '#cdbcf0';
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const out = (v) => 1 - Math.pow(1 - clamp(v), 3);

  function start() {
    const layer = document.createElement('div');
    layer.className = 'mu-intro-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = '<canvas></canvas><div class="mu-intro-word"><b>Score Room</b><span>IGCSE Music</span></div><div class="mu-intro-skip">Tap to skip</div>';
    document.body.appendChild(layer);
    const canvas = layer.firstChild, word = canvas.nextSibling;
    const ctx = canvas.getContext('2d');
    if (!ctx) { root.classList.remove('mu-intro'); layer.remove(); return; }

    let W = 0, H = 0, dpr = 1, clef = false, raf = 0, t0 = 0, done = false;
    function size() {
      W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    size();
    addEventListener('resize', size);
    if (document.fonts && document.fonts.load) {
      document.fonts.load('48px ScoreClefs', '\u{1D11E}').then((f) => { clef = f.length > 0; }).catch(() => {});
    }

    function draw(t) {
      const width = Math.min(W * 0.86, 780), x0 = (W - width) / 2;
      const gap = Math.max(11, Math.min(20, width / 34));
      const mid = H * 0.5 - gap * 3.6;
      const left = x0 + gap * 5.2, pitch = (width - gap * 7) / (STEPS.length - 1);
      const notes = STEPS.map((s, i) => ({ x: left + i * pitch, y: mid - s * gap / 2, at: FIRST + i * EACH, s }));
      const sweep = clamp((t - SWEEP) / SWEEP_LEN), head = x0 - 60 + (width + 120) * sweep;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#191326';
      ctx.fillRect(0, 0, W, H);
      // the spotlight comes up
      const glow = ctx.createRadialGradient(W / 2, mid, 0, W / 2, mid, Math.max(W, H) * 0.62);
      glow.addColorStop(0, `rgba(111,83,184,${0.5 * out(t / 1.5)})`);
      glow.addColorStop(1, 'rgba(111,83,184,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // five lines, ruled left to right; every landing note sets them trembling
      ctx.lineWidth = 1.4; ctx.strokeStyle = LILAC; ctx.globalAlpha = 0.8;
      for (let i = 0; i < 5; i++) {
        const y = mid + (i - 2) * gap, end = x0 + width * out((t - i * 0.07) / 0.9);
        ctx.beginPath();
        for (let x = x0; x <= end; x += 8) {
          let dy = 0;
          for (const n of notes) {
            const age = t - n.at;
            if (age <= 0 || age > 1.4) continue;
            const near = (x - n.x) / (gap * 5);
            dy += gap * 0.3 * Math.exp(-age * 3.6) * Math.cos(age * 24 + i * 0.9) * Math.exp(-near * near);
          }
          if (x === x0) ctx.moveTo(x, y + dy); else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (clef) {
        ctx.globalAlpha = out((t - 0.45) / 0.6);
        ctx.fillStyle = '#fff';
        ctx.font = `${gap * 4.42}px ScoreClefs`;
        ctx.fillText('\u{1D11E}', x0 + gap * 0.45, mid + gap * 2.17);
        ctx.globalAlpha = 1;
      }

      // the light that plays the phrase
      if (sweep > 0 && sweep < 1) {
        const band = ctx.createLinearGradient(head - 90, 0, head + 20, 0);
        band.addColorStop(0, 'rgba(224,242,158,0)');
        band.addColorStop(0.85, 'rgba(224,242,158,0.26)');
        band.addColorStop(1, 'rgba(224,242,158,0)');
        ctx.fillStyle = band;
        ctx.fillRect(head - 90, mid - gap * 4.4, 110, gap * 8.8);
      }

      for (const n of notes) {
        const age = t - n.at;
        if (age <= 0) continue;
        const land = out(age / 0.3), y = n.y - (1 - land) * gap * 3.2;
        const lit = clamp((head - n.x) / 40 + 0.5) * (sweep > 0 ? 1 : 0);
        // the ring a landing note sends out, and again when the light reaches it
        const ring = age < 0.7 ? age / 0.7 : -1;
        if (ring >= 0) {
          ctx.strokeStyle = LIME; ctx.globalAlpha = 0.5 * (1 - ring); ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(n.x, n.y, gap * (0.8 + ring * 2.2), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.globalAlpha = land;
        ctx.fillStyle = ctx.strokeStyle = lit > 0.5 ? LIME : '#fff';
        if (lit > 0.5) { ctx.shadowColor = 'rgba(224,242,158,0.75)'; ctx.shadowBlur = gap * 0.9; }
        ctx.save();
        ctx.translate(n.x, y); ctx.rotate(-0.33);
        ctx.beginPath(); ctx.ellipse(0, 0, gap * 0.64, gap * 0.45, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.shadowBlur = 0;
        const up = n.s < 0, sx = n.x + (up ? 1 : -1) * gap * 0.58;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx, y + (up ? -1 : 1) * gap * 3.2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    function finish() {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      clearTimeout(guard);
      removeEventListener('resize', size);
      removeEventListener('keydown', finish, true);
      root.classList.remove('mu-intro');
      layer.classList.add('out');
      setTimeout(() => layer.remove(), 600);
    }
    function frame(now) {
      if (done) return;
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;
      draw(t);
      if (t >= WORD) word.classList.add('in');
      if (t >= END) finish(); else raf = requestAnimationFrame(frame);
    }
    const guard = setTimeout(finish, 6500); // a hidden tab pauses the frames: never leave the page covered
    layer.addEventListener('pointerdown', finish);
    addEventListener('keydown', finish, true);
    raf = requestAnimationFrame(frame);
  }

  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
