(() => {
  const root = document.documentElement;
  const pending = 'data-edition-opening-pending';
  try {
    initialize();
  } finally {
    // Reveal the course only after the dialog has drawn its first frame.
    root.removeAttribute(pending);
  }

  function initialize() {
    const { edition, editionEntrance } = document.body.dataset;
    const setting = document.querySelector('[data-edition-opening]');
    if (!setting) return;

    const key = 'fresh.' + edition + '.opening-disabled';
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    try {
      setting.checked = localStorage.getItem(key) !== '1';
    } catch {
      // Use the default if storage is unavailable.
    }

    setting.addEventListener('change', () => {
      try {
        localStorage.setItem(key, setting.checked ? '0' : '1');
      } catch {
        // The setting still applies to this document.
      }
    });
    window.addEventListener('storage', event => {
      if (event.key === key) setting.checked = event.newValue !== '1';
    });

    if (!root.hasAttribute(pending) || editionEntrance === undefined || !setting.checked || motion.matches ||
        typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

    const films = {
      literature: { name: 'Literature in English', draw: book, target: [142, -15] },
      language: { name: 'First Language English', draw: manuscript, target: [0, 2] },
      pe: { name: 'Physical Education', draw: track, target: [4, 6] },
    };
    const film = films[edition];
    if (film) play(film, motion, readPalette());
  }

  function readPalette() {
    const styles = getComputedStyle(document.body);
    const color = (token) => styles.getPropertyValue('--gallery-' + token).trim();
    return {
      bg: color('bg'), card: color('card'), deep: color('deep'), inset: color('inset'),
      ink: color('ink'), muted: color('muted'), wash: color('wash'), line: color('line'),
      accent: color('accent'), action: color('action'), gold: color('gold'), night: color('night'),
    };
  }

  function play({ name, draw, target }, motion, palette) {
    const dialog = document.createElement('dialog');
    dialog.className = 'edition-film';
    dialog.setAttribute('aria-label', name + ' opening animation');
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const skip = document.createElement('button');
    skip.className = 'edition-film-skip';
    skip.type = 'button';
    skip.autofocus = true;
    skip.textContent = 'Skip intro';

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const duration = 4250;
    let frame;
    let width;
    let height;
    let ratio;
    let closed = false;
    const started = performance.now();
    dialog.append(canvas, skip);
    document.body.append(dialog);

    function resize() {
      const size = dialog.getBoundingClientRect();
      width = size.width;
      height = size.height;
      ratio = Math.min(devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }

    function render(now) {
      const time = clamp((now - started) / duration);
      if (time >= 1) return close();
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);
      const fit = Math.min(width / 820, height / 550);
      const portrait = width / height < .9;
      const zoom = fit * (portrait ? 1.27 : 1) * (1 + .31 * time + 6.1 * time ** 4);
      ctx.scale(zoom, zoom);
      ctx.translate(-target[0] * time, -target[1] * time);
      draw(ctx, time, palette);
      ctx.restore();
      const wash = smooth(.78, .97, time);
      ctx.fillStyle = palette.bg;
      ctx.globalAlpha = wash;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      dialog.style.opacity = 1 - smooth(.82, 1, time);
      if (time > .84) skip.style.opacity = 1 - smooth(.84, .94, time);
      frame = requestAnimationFrame(render);
    }

    function close() {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('hashchange', close);
      window.removeEventListener('pagehide', close);
      motion.removeEventListener('change', close);
      if (dialog.open) dialog.close();
      dialog.remove();
    }

    dialog.addEventListener('click', close);
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      close();
    });
    window.addEventListener('resize', resize);
    window.addEventListener('hashchange', close);
    window.addEventListener('pagehide', close);
    motion.addEventListener('change', close);
    const timer = setTimeout(close, duration + 90);
    try {
      dialog.showModal();
      resize();
      render(started);
    } catch {
      close();
    }
  }

  function clamp(number) {
    return Math.max(0, Math.min(1, number));
  }

  function smooth(from, to, time) {
    const p = clamp((time - from) / (to - from));
    return p * p * (3 - 2 * p);
  }

  function gradient(ctx, x1, y1, x2, y2, stops) {
    const paint = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([stop, color]) => paint.addColorStop(stop, color));
    return paint;
  }

  function box(ctx, x, y, width, height, radius, color) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function line(ctx, x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function desk(ctx, center, edge) {
    const light = ctx.createRadialGradient(-110, -140, 25, 0, 0, 670);
    light.addColorStop(0, center);
    light.addColorStop(1, edge);
    ctx.fillStyle = light;
    ctx.fillRect(-1500, -1000, 3000, 2000);
  }

  function title(ctx, lines, x, y, size, gap, color) {
    ctx.textAlign = 'center';
    ctx.fillStyle = color;
    ctx.font = 'bold ' + size + 'px Georgia, serif';
    lines.forEach((text, index) => ctx.fillText(text, x, y + gap * index));
  }

  function book(ctx, time, p) {
    desk(ctx, p.wash, p.bg);
    ctx.rotate(-.13 + .14 * time);
    ctx.fillStyle = '#1b121ba0';
    ctx.beginPath();
    ctx.ellipse(4, 77, 322, 147, 0, 0, Math.PI * 2);
    ctx.fill();
    box(ctx, -282, -165, 565, 341, 14, p.action);
    box(ctx, -274, -159, 548, 329, 12, p.accent);

    for (let i = 0; i < 6; i++) {
      box(ctx, -271, -157 + i * 2, 542, 318, 9, i % 2 ? p.line : p.inset);
    }
    const paper = gradient(ctx, -270, 0, 270, 0, [
      [0, p.inset], [.45, p.card], [.5, p.deep], [.55, p.card], [1, p.inset],
    ]);
    box(ctx, -271, -159, 542, 318, 8, paper);
    for (let y = -88; y < 112; y += 13) {
      const shift = Math.cos(y * .13) * 20;
      line(ctx, -240, y, -44 + shift, y + 1, p.line);
    }
    line(ctx, 37, -91, 237, -91, p.accent);
    title(ctx, ['Literature', 'in English'], 142, -23, 37, 39, p.ink);
    title(ctx, ['0475'], 142, 70, 16, 20, p.muted);
    line(ctx, 37, 93, 237, 93, p.accent);

    const flip = smooth(.04, .67, time);
    const spread = Math.cos(flip * Math.PI) * 268;
    const lift = Math.sin(flip * Math.PI) * 110;
    const sheet = gradient(ctx, Math.min(0, spread), 0, Math.max(1, spread), -lift, [
      [0, p.deep], [.24, p.inset], [.64, p.card], [1, p.inset],
    ]);
    ctx.beginPath();
    ctx.moveTo(0, -157);
    ctx.bezierCurveTo(spread * .32, -163 - lift, spread * .78, -158 - lift, spread, -156 - lift * .5);
    ctx.lineTo(spread, 153 - lift * .57);
    ctx.bezierCurveTo(spread * .75, 149 - lift, spread * .28, 155 - lift, 0, 158);
    ctx.closePath();
    ctx.fillStyle = sheet;
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let y = -95; y < 135; y += 13) {
      ctx.beginPath();
      ctx.moveTo(spread * .14, y - lift * .34);
      ctx.quadraticCurveTo(spread * .49, y - lift * .73, spread * .86, y - lift * .49);
      ctx.strokeStyle = p.line;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function manuscript(ctx, time, p) {
    desk(ctx, p.wash, p.bg);
    ctx.rotate(.10 - .09 * time);
    box(ctx, -252, -176, 510, 373, 6, p.night);
    box(ctx, -240, -183, 480, 365, 4, p.deep);
    box(ctx, -249, -180, 482, 361, 4, gradient(ctx, -240, -185, 215, 185, [[0, p.card], [1, p.inset]]));
    line(ctx, -186, -145, -186, 147, p.accent);
    line(ctx, -204, -113, 188, -113, p.muted);
    for (let y = 3; y < 137; y += 17) {
      line(ctx, -155, y, 157 + 23 * Math.sin(y * .18), y, p.line, 1.5);
    }
    title(ctx, ['First Language English'], 2, -63, 35, 35, p.ink);
    title(ctx, ['0500'], 2, -29, 17, 20, p.muted);

    const write = smooth(.065, .62, time);
    const penX = -128 + 260 * write;
    const penY = -43 + 7 * Math.sin(write * Math.PI);
    ctx.beginPath();
    ctx.moveTo(-128, -42);
    ctx.quadraticCurveTo(-128 + 125 * write, -29, penX, penY);
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2.7;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.save();
    ctx.translate(penX + 148 * smooth(.64, 1, time), penY - 31 * smooth(.64, 1, time));
    ctx.rotate(-.89 + .19 * time);
    line(ctx, 3, 9, 190, 9, '#17262f4d', 10);
    box(ctx, 15, -8, 197, 16, 7, gradient(ctx, 0, -8, 0, 8, [[0, p.night], [.4, p.muted], [1, p.night]]));
    box(ctx, 35, -8, 8, 16, 1, p.gold);
    box(ctx, 157, -12, 45, 3, 1.5, p.gold);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(19, -7);
    ctx.lineTo(19, 7);
    ctx.closePath();
    ctx.fillStyle = p.gold;
    ctx.fill();
    line(ctx, 0, 0, 11, 0, '#263435');
    ctx.restore();
  }

  function track(ctx, time, p) {
    desk(ctx, p.wash, p.bg);
    ctx.rotate(-.28 + .27 * time);
    ctx.translate(-110 * (1 - time), 15);
    box(ctx, -600, -191, 1180, 382, 190, p.deep);
    box(ctx, -597, -188, 1174, 376, 188, gradient(ctx, 0, -190, 0, 190, [[0, p.accent], [.52, p.action], [1, p.night]]));
    for (let inset = 27; inset <= 135; inset += 27) {
      ctx.beginPath();
      ctx.roundRect(-597 + inset, -188 + inset, 1174 - inset * 2, 376 - inset * 2, 188 - inset);
      ctx.strokeStyle = p.card;
      ctx.lineWidth = 1.65;
      ctx.stroke();
    }
    box(ctx, -460, -51, 900, 102, 51, p.accent);
    box(ctx, -449, -44, 878, 88, 44, p.night);
    line(ctx, 136, 52, 136, 188, p.card, 4);
    line(ctx, 132, 52, 132, 188, p.gold, 1);
    ctx.font = '700 13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillStyle = p.card;
    for (let lane = 1; lane <= 5; lane++) ctx.fillText(lane, 117, 45 + lane * 27);
    title(ctx, ['Physical Education'], 0, 1, 33, 33, p.card);
    title(ctx, ['AQA 8582'], 0, 25, 15, 20, p.gold);

    const runnerX = -345 + time * 604;
    const stride = Math.sin(time * 41);
    const reverse = Math.sin(time * 41 + Math.PI);
    ctx.save();
    ctx.translate(runnerX, 120);
    ctx.fillStyle = '#3424276d';
    ctx.beginPath();
    ctx.ellipse(-2, 8, 18, 6, .23, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineCap = 'round';
    line(ctx, -5, 1, -10 + stride * 9, -7, '#242d35', 3.1);
    line(ctx, -10 + stride * 9, -7, -15 + stride * 13, -5, '#e3d9bd', 2.4);
    line(ctx, -5, 2, -10 + reverse * 9, 11, '#242d35', 3.1);
    line(ctx, -10 + reverse * 9, 11, -15 + reverse * 13, 13, '#e3d9bd', 2.4);
    line(ctx, 3, -3, 5 - stride * 8, -9, '#a5674c', 2.8);
    line(ctx, 3, 4, 4 + stride * 8, 8, '#a5674c', 2.8);
    box(ctx, -6, -4, 14, 9, 3, p.gold);
    ctx.beginPath();
    ctx.arc(10, 0, 3.7, 0, Math.PI * 2);
    ctx.fillStyle = '#744531';
    ctx.fill();
    ctx.restore();
  }
})();
