// The two demonstrations below draw only when visible.

// ---------------------------------------------------------------------------
// 10. Since 1958 feature band
// A live starfield, a real Moon and Earth drawn with WebGL from the app's own
// maps (with a probe on a tilted orbit), a clock that runs from 1958 to today,
// and a launch button that warps into the experience.
// ---------------------------------------------------------------------------
(() => {
  const band = document.querySelector('.s58');
  if (!band || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  const DPR = () => Math.min(window.devicePixelRatio || 1, 2);
  const TEX = 'since-1958/textures/';
  let visible = false;

  // ---------------------------------------------------------------- stars
  const sky = band.querySelector('.s58-sky');
  const sg = sky.getContext('2d');
  if (!sg) return;
  let stars = [], skyGrad = null;
  const sizeSky = () => {
    const r = band.getBoundingClientRect(), d = 1;           // the starfield is soft anyway: one canvas pixel per CSS pixel
    skyGrad = null;
    sky.width = Math.round(r.width * d);
    sky.height = Math.round(r.height * d);
    const n = Math.round(Math.min(480, r.width * r.height / 2600));
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    stars = Array.from({ length: n }, () => {
      const m = Math.pow(rnd(), 3.2);                         // most stars faint, a few bright
      const tint = rnd();
      return {
        x: rnd(), y: rnd(), z: 0.25 + rnd() * 0.75,
        r: (0.35 + m * 1.6) * d * 1.2, a: 0.25 + m * 0.75,
        c: tint < 0.12 ? '246,187,131' : tint < 0.25 ? '228,238,178' : '246,239,216',
        tw: rnd() * 6.28, sp: 0.6 + rnd() * 2.2,
      };
    });
  };
  const drawSky = (t, px, py) => {
    const W = sky.width, H = sky.height;
    sg.clearRect(0, 0, W, H);
    // a faint band of Milky Way across the top corner
    const mw = skyGrad || (skyGrad = sg.createLinearGradient(W * 0.1, 0, W * 0.75, H));
    if (!mw.done) {
    mw.addColorStop(0, 'rgba(246,239,216,0)');
    mw.addColorStop(0.45, 'rgba(228,238,178,0.035)');
    mw.addColorStop(0.55, 'rgba(246,187,131,0.03)');
    mw.addColorStop(1, 'rgba(246,239,216,0)');
    mw.done = true; }
    sg.fillStyle = mw;
    sg.fillRect(0, 0, W, H);
    for (const s of stars) {
      const x = ((s.x + px * 0.012 * s.z + t * 0.0016 * s.z) % 1 + 1) % 1 * W;
      const y = (s.y + py * 0.01 * s.z) * H;
      const a = s.a * (0.7 + 0.3 * Math.sin(t * s.sp + s.tw));
      sg.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
      sg.beginPath();
      sg.arc(x, y, s.r, 0, 6.2832);
      sg.fill();
      if (s.r > 1.8) {                                  // the brightest get a soft cross
        sg.fillStyle = `rgba(${s.c},${(a * 0.18).toFixed(3)})`;
        sg.fillRect(x - s.r * 5, y - 0.5, s.r * 10, 1);
        sg.fillRect(x - 0.5, y - s.r * 5, 1, s.r * 10);
      }
    }
  };

  // ---------------------------------------------------------------- Moon and Earth (WebGL)
  const art = band.querySelector('.s58-art');
  const globe = band.querySelector('.s58-globe');
  const fx = band.querySelector('.s58-fx');
  const fg = fx.getContext('2d');
  if (!fg) return;
  const textures = new Set();
  let gl = null, prog = null, buf = null, U = {};
  let texMoon = null, texEarth = null, texCloud = null, ready = 0, attempted = false;

  const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
  const FRAG = `
precision highp float;
uniform sampler2D uMap; uniform sampler2D uCloud;
uniform vec3 uC;        // centre x, y and radius, in device pixels
uniform float uRot, uTilt, uKind, uTime;
uniform vec3 uL;        // direction to the Sun, view space
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
void main(){
  vec2 d = (gl_FragCoord.xy - uC.xy) / uC.z;
  float r = length(d);
  float edge = 1.5 / uC.z;
  if (r > 1.0 - edge * 0.5) {
    if (uKind < 0.5 || r > 1.22) discard;
    // Earth's thin blue air, lit on the sunward limb
    vec3 n = normalize(vec3(d / r, 0.0));
    float lit = smoothstep(-0.35, 0.6, dot(n, uL));
    float g = exp(-(r - 1.0) * 26.0) * lit;
    vec3 c = vec3(0.32, 0.58, 1.0) * g * 0.9;
    gl_FragColor = vec4(c, g * 0.9);
    return;
  }
  vec3 n = vec3(d, sqrt(max(0.0, 1.0 - r * r)));
  float ct = cos(uTilt), st = sin(uTilt);
  vec3 q = vec3(n.x, ct * n.y - st * n.z, st * n.y + ct * n.z);
  float lon = atan(q.x, q.z) + uRot;
  float lat = asin(clamp(q.y, -1.0, 1.0));
  vec2 uv = vec2(0.5 + lon / 6.2831853, 0.5 + lat / 3.1415927);
  vec3 alb = lin(texture2D(uMap, uv).rgb);
  float mu = max(dot(n, uL), 0.0);
  vec3 col;
  if (uKind < 0.5) {
    // the Moon: Lommel-Seeliger, so the full disc stays bright to the edge
    float ls = mu > 0.0 ? 2.0 * mu / (mu + n.z + 1e-3) : 0.0;
    col = alb * mix(mu, ls, 0.75) * 1.35;
    col += alb * 0.012;                                   // a little earthshine on the night side
  } else {
    float cl = texture2D(uCloud, uv + vec2(uTime * 0.0006, 0.0)).r;
    vec3 base = mix(alb, vec3(0.92), cl * 0.85);
    float water = step(alb.b, alb.r * 0.9 + 0.02) < 0.5 ? 1.0 : 0.0;
    vec3 h = normalize(uL + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(n, h), 0.0), 60.0) * water * (1.0 - cl) * 0.5;
    col = base * mu * 1.25 + vec3(1.0, 0.95, 0.85) * spec;
    float rim = pow(1.0 - n.z, 3.0);
    col = mix(col, vec3(0.35, 0.6, 1.0) * smoothstep(-0.2, 0.5, dot(n, uL)), rim * 0.6);
  }
  col = col / (1.0 + col * 0.35);                         // gentle shoulder
  col = pow(col, vec3(1.0 / 2.2));
  float a = 1.0 - smoothstep(1.0 - edge, 1.0, r);
  gl_FragColor = vec4(col * a, a);
}`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error(log);
    }
    return s;
  };
  const release = () => {
    if (gl && !gl.isContextLost()) {
      if (prog) gl.deleteProgram(prog);
      if (buf) gl.deleteBuffer(buf);
      textures.forEach(t => gl.deleteTexture(t));
    }
    textures.clear();
    gl = prog = buf = null;
    ready = 0;
    art.classList.remove('has-gl');
  };
  const texture = (src, onload) => {
    const t = gl.createTexture();
    textures.add(t);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 40, 40, 255]));
    const upload = (img, flip) => {
      if (!textures.has(t)) return;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);                       // every map here is a power of two wide and high
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      onload && onload(t);
      if (visible && !playing && !document.hidden) frame(performance.now(), true);
    };
    // The JPEG is unpacked in the background (createImageBitmap) so scrolling never stalls on it.
    const plain = () => { const img = new Image(); img.decoding = 'async'; img.onload = () => upload(img, true); img.src = src; };
    if (typeof createImageBitmap === 'function') {
      fetch(src).then(r => r.blob()).then(b => createImageBitmap(b, { imageOrientation: 'flipY' })).then(bmp => {
        try { upload(bmp, false); } finally { bmp.close(); }
      }).catch(plain);
    } else plain();
    return t;
  };
  const setupGL = () => {
    if (attempted) return;
    attempted = true;
    gl = globe.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    try {
      prog = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
        const shader = compile(type, source);
        gl.attachShader(prog, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (e) {
      console.warn('Since 1958 globe:', e);
      release();
      return;
    }
    gl.useProgram(prog);
    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['uMap', 'uCloud', 'uC', 'uRot', 'uTilt', 'uKind', 'uTime', 'uL']) U[n] = gl.getUniformLocation(prog, n);
    gl.uniform1i(U.uMap, 0);
    gl.uniform1i(U.uCloud, 1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    texMoon = texture(TEX + 'moon.jpg', () => { ready |= 1; });
    texEarth = texture(TEX + 'earth_day.jpg', () => { ready |= 2; });
    texCloud = texture(TEX + 'earth_clouds.jpg');
  };
  const sizeArt = () => {
    const r = art.getBoundingClientRect(), d = Math.min(DPR(), 1.25);
    for (const c of [globe, fx]) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
    if (gl) gl.viewport(0, 0, globe.width, globe.height);
  };
  // Light from the upper left: a fat crescent on both worlds, like a NASA photo.
  const SUN = (() => { const v = [-0.78, 0.36, 0.52], l = Math.hypot(...v); return v.map(x => x / l); })();
  const drawBody = (kind, tex, cx, cy, R, rot, tilt, t) => {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texCloud || tex);
    gl.uniform3f(U.uC, cx, globe.height - cy, R);
    gl.uniform1f(U.uRot, rot);
    gl.uniform1f(U.uTilt, tilt);
    gl.uniform1f(U.uKind, kind);
    gl.uniform1f(U.uTime, t);
    gl.uniform3f(U.uL, SUN[0], SUN[1], SUN[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // The probe on its tilted orbit round the Moon, with a fading trail.
  const drawProbe = (t, mx, my, mR) => {
    const W = fx.width, H = fx.height;
    fg.clearRect(0, 0, W, H);
    const a = 1.32, inc = 1.18, node = -0.42;               // orbit radius (Moon radii), tilt, turn
    const P = th => {
      const x = Math.cos(th) * a, z = Math.sin(th) * a;
      const y = -z * Math.sin(inc), z2 = z * Math.cos(inc);
      const xr = x * Math.cos(node) - y * Math.sin(node), yr = x * Math.sin(node) + y * Math.cos(node);
      return [mx + xr * mR, my - yr * mR, z2];
    };
    const hidden = ([x, y, z]) => z < 0 && Math.hypot(x - mx, y - my) < mR * 1.01;
    const th0 = t * 0.55;
    // faint full orbit
    fg.lineWidth = Math.max(1, mR * 0.006);
    for (let i = 0; i < 160; i++) {
      const p = P((i / 160) * 6.2832), q = P(((i + 1) / 160) * 6.2832);
      if (hidden(p) || hidden(q)) continue;
      fg.strokeStyle = p[2] < 0 ? 'rgba(228,238,178,0.10)' : 'rgba(228,238,178,0.22)';
      fg.beginPath(); fg.moveTo(p[0], p[1]); fg.lineTo(q[0], q[1]); fg.stroke();
    }
    // trail
    fg.lineWidth = Math.max(1.5, mR * 0.014);
    for (let i = 0; i < 40; i++) {
      const p = P(th0 - i * 0.018), q = P(th0 - (i + 1) * 0.018);
      if (hidden(p) || hidden(q)) continue;
      fg.strokeStyle = `rgba(246,187,131,${(0.75 * (1 - i / 40)).toFixed(3)})`;
      fg.beginPath(); fg.moveTo(p[0], p[1]); fg.lineTo(q[0], q[1]); fg.stroke();
    }
    const p = P(th0);
    if (!hidden(p)) {
      const g = fg.createRadialGradient(p[0], p[1], 0, p[0], p[1], mR * 0.09);
      g.addColorStop(0, 'rgba(255,253,243,1)');
      g.addColorStop(0.25, 'rgba(246,187,131,0.65)');
      g.addColorStop(1, 'rgba(246,187,131,0)');
      fg.fillStyle = g;
      fg.beginPath(); fg.arc(p[0], p[1], mR * 0.09, 0, 6.2832); fg.fill();
    }
  };

  // ---------------------------------------------------------------- the 1958 → today clock
  const NOW = new Date().getUTCFullYear() + new Date().getUTCMonth() / 12;
  const EVENTS = [
    [1958.8, 'NASA is founded'],
    [1966.4, 'Surveyor 1 lands on the Moon'],
    [1969.55, 'Apollo 11 lands on the Moon'],
    [1971.58, 'First rover drive on the Moon'],
    [1972.95, 'Apollo 17, the last crew on the Moon'],
    [1976.55, 'Viking 1 lands on Mars'],
    [1977.7, 'Voyager 1 sets off'],
    [1990.3, 'Hubble reaches orbit'],
    [1997.5, 'Sojourner rolls onto Mars'],
    [2004.05, 'Spirit and Opportunity land on Mars'],
    [2012.6, 'Curiosity lands; Voyager 1 leaves the heliosphere'],
    [2018.9, 'InSight lands on Mars'],
    [2021.15, 'Perseverance and Ingenuity land on Mars'],
    [2021.98, 'James Webb launches'],
  ];
  const track = band.querySelector('.s58-track');
  const yearEl = band.querySelector('[data-s58-year]');
  const eventEl = band.querySelector('[data-s58-event]');
  const SPAN = NOW - 1958;
  const dots = EVENTS.map(([y]) => {
    const i = document.createElement('i');
    i.style.setProperty('--x', ((y - 1958) / SPAN).toFixed(4));
    track.append(i);
    return i;
  });
  let shownEvent = -2, shownYear = 0;
  const setClock = f => {
    band.style.setProperty('--s58-t', f.toFixed(4));
    const year = 1958 + f * SPAN;
    const date = Math.min(Math.floor(year), Math.floor(NOW));
    if (date !== shownYear) yearEl.textContent = shownYear = date;
    let k = -1;
    EVENTS.forEach(([y], i) => { if (y <= year) k = i; });
    if (k !== shownEvent) {
      shownEvent = k;
      dots.forEach((dot, i) => dot.classList.toggle('is-on', i <= k));
      eventEl.textContent = k < 0 ? '' : `${Math.floor(EVENTS[k][0])} · ${EVENTS[k][1]}`;
    }
  };
  const CLOCK_RUN = 11, CLOCK_HOLD = 3.5;

  // ---------------------------------------------------------------- loop
  const toggle = band.querySelector('[data-s58-play]');
  let playing = false, hasPlayed = false, elapsed = 0;
  let raf = 0, t0 = 0, px = 0, py = 0, tpx = 0, tpy = 0;
  // Hold the current picture while scrolling, then draw at the display's frame rate.
  let scrollingUntil = 0;
  addEventListener('scroll', () => { scrollingUntil = performance.now() + 180; }, { passive: true });
  function frame(now, once) {
    if (!visible || document.hidden) { raf = 0; return; }
    if (!once) raf = playing ? requestAnimationFrame(frame) : 0;
    if (!once && now < scrollingUntil) return;
    if (playing && !t0) t0 = now;
    const t = hasPlayed ? elapsed + (t0 ? (now - t0) / 1000 : 0) : 40;
    px += (tpx - px) * 0.06;
    py += (tpy - py) * 0.06;
    drawSky(t, px, py);
    // clock
    const cyc = t % (CLOCK_RUN + CLOCK_HOLD);
    const f = hasPlayed ? Math.min(1, cyc / CLOCK_RUN) : 1;
    setClock(f * f * (3 - 2 * f) * 0.2 + f * 0.8);
    if (!prog || !ready) return;
    const W = globe.width, H = globe.height;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    // Earth far behind on the upper left, the Moon close in front on the lower right
    const eR = W * 0.15, ex = W * (0.3 + px * 0.012), ey = H * (0.3 + py * 0.012);
    const mR = W * 0.3, mx = W * (0.6 - px * 0.02), my = H * (0.6 - py * 0.02);
    if (ready & 2) drawBody(1, texEarth, ex, ey, eR, 2.3 + t * 0.05, 0.25, t);
    if (ready & 1) drawBody(0, texMoon, mx, my, mR, -0.4 + t * 0.03, 0.12, t);
    drawProbe(t, mx, my, mR);
    art.classList.add('has-gl');
  }
  const start = () => { if (!raf && visible && !document.hidden && playing) raf = requestAnimationFrame(frame); };

  const resize = () => {
    if (!visible) return;
    sizeSky();
    sizeArt();
    if (!playing) frame(performance.now(), true);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (t0) elapsed += (performance.now() - t0) / 1000;
    t0 = 0;
  };
  const activate = () => {
    if (!visible || document.hidden) return;
    setupGL();
    resize();
    start();
  };
  const controller = new AbortController();
  const { signal } = controller;
  function setPlaying(next) {
    playing = next;
    if (playing) {
      hasPlayed = true;
      start();
    } else stop();
    toggle.textContent = playing ? 'Pause preview' : hasPlayed ? 'Resume preview' : 'Play preview';
    toggle.setAttribute('aria-label', toggle.textContent + ' of space history');
  }
  toggle.hidden = false;
  setPlaying(false);
  toggle.addEventListener('click', () => setPlaying(!playing), { signal });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) activate();
    else stop();
  });
  observer.observe(band);
  const ro = new ResizeObserver(resize);
  ro.observe(band);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (!playing && visible) frame(performance.now(), true);
    else start();
  }, { signal });
  reduce.addEventListener('change', () => {
    if (reduce.matches && playing) setPlaying(false);
  }, { signal });
  globe.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    release();
  }, { signal });
  globe.addEventListener('webglcontextrestored', () => {
    attempted = false;
    activate();
  }, { signal });
  addEventListener('pagehide', event => {
    if (event.persisted) return;
    stop();
    release();
    observer.disconnect();
    ro.disconnect();
    controller.abort();
  }, { signal });

  // Pointer parallax over the whole band.
  band.addEventListener('pointermove', e => {
    if (!playing || !fine.matches || reduce.matches) return;
    const r = band.getBoundingClientRect();
    tpx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    tpy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    band.style.setProperty('--s58-px', tpx.toFixed(3));
    band.style.setProperty('--s58-py', tpy.toFixed(3));
  }, { signal, passive: true });

  // ---------------------------------------------------------------- the warp
  let warp = null;
  const onLaunch = e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (reduce.matches) return;                               // plain navigation
    e.preventDefault();
    const href = e.currentTarget.href;
    let gone = false;
    const go = () => { if (!gone) { gone = true; location.href = href; } };
    warp = document.createElement('div');
    warp.className = 's58-warp';
    warp.innerHTML = '<canvas></canvas><p><small>Launching</small>Since 1958:<em>Beyond</em></p>';
    document.body.append(warp);
    const c = warp.querySelector('canvas'), g = c.getContext('2d'), d = DPR();
    c.width = innerWidth * d; c.height = innerHeight * d;
    const W = c.width, H = c.height, N = 520;
    const pts = Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random(), c: Math.random() }));
    const begin = performance.now();
    requestAnimationFrame(() => warp.classList.add('is-on'));
    const step = now => {
      if (!warp || gone) return;
      // (a frame's timestamp can be a little earlier than the click itself)
      const s = Math.max(0, (now - begin) / 1000);
      const speed = 0.15 + Math.pow(s, 2.2) * 2.6;
      g.fillStyle = 'rgba(3,8,6,0.35)';
      g.fillRect(0, 0, W, H);
      g.lineCap = 'round';
      for (const p of pts) {
        const z0 = p.z;
        p.z -= speed * 0.016;
        if (p.z <= 0.02) { p.x = (Math.random() - 0.5) * 2; p.y = (Math.random() - 0.5) * 2; p.z = 1; continue; }
        const k0 = 0.5 / z0, k1 = 0.5 / p.z;
        const x0 = W / 2 + p.x * k0 * W * 0.5, y0 = H / 2 + p.y * k0 * W * 0.5;
        const x1 = W / 2 + p.x * k1 * W * 0.5, y1 = H / 2 + p.y * k1 * W * 0.5;
        const a = Math.min(1, (1 - p.z) * 1.4);
        g.strokeStyle = p.c < 0.15 ? `rgba(246,187,131,${a})` : p.c < 0.3 ? `rgba(228,238,178,${a})` : `rgba(246,239,216,${a})`;
        g.lineWidth = (1 - p.z) * 2.6 * d;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      }
      if (s > 1.05) {                                          // the flash on arrival
        const k = Math.min(1, (s - 1.05) / 0.35);
        g.fillStyle = `rgba(246,239,216,${k * 0.9})`;
        g.fillRect(0, 0, W, H);
      }
      if (s > 1.45) go(); else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(go, 2200);                                       // in case frames are throttled
  };
  for (const el of document.querySelectorAll('[data-s58-launch], [data-space-warp]')) el.addEventListener('click', onLaunch);

  // coming back with the Back button: clear the warp
  addEventListener('pageshow', e => { if (e.persisted && warp) { warp.remove(); warp = null; } });
})();

// ---------------------------------------------------------------------------
// Beyond card: a live board. A curve draws itself, a tangent slides along it,
// then a Riemann sum under it doubles from 4 to 64 strips and settles into the
// exact area. Canvas 2D, about 12 seconds a loop, only while on screen; one still
// frame with "reduce motion".
// ---------------------------------------------------------------------------
(() => {
  const canvas = document.querySelector('[data-bb-canvas]');
  if (!canvas || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
  const g = canvas.getContext('2d');
  if (!g) return;
  const stepEl = document.querySelector('[data-bb-step]');
  const readEl = document.querySelector('[data-bb-read]');
  const valEl = document.querySelector('[data-bb-val]');
  const toggle = document.querySelector('[data-bb-play]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const f = x => 1.35 + 0.75 * Math.sin(1.15 * x - 0.4) + 0.16 * x;
  const df = x => 0.75 * 1.15 * Math.cos(1.15 * x - 0.4) + 0.16;
  const X0 = 0, X1 = 6.2, Y0 = 0, Y1 = 3.4, A = 0.7, B = 5.5;
  let exact = 0;
  for (let i = 0, n = 2000, h = (B - A) / n; i < n; i++) exact += f(A + (i + 0.5) * h) * h;

  const C = { lime: '#dcef9f', gold: '#f3c77a', peach: '#f6bb83', axis: 'rgba(233,241,236,.28)', text: 'rgba(233,241,236,.7)' };
  let W = 0, H = 0, dpr = 1, pad = { l: 34, r: 18, t: 18, b: 30 };
  const sx = x => pad.l + (x - X0) / (X1 - X0) * (W - pad.l - pad.r);
  const sy = y => H - pad.b - (y - Y0) / (Y1 - Y0) * (H - pad.t - pad.b);
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  const seg = (t, a, b) => ease((t - a) / (b - a));

  function size() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    pad = W < 420 ? { l: 26, r: 12, t: 14, b: 24 } : { l: 34, r: 18, t: 18, b: 30 };
  }

  function curve(upto, width, colour, glow) {
    g.save();
    g.beginPath();
    const end = X0 + (X1 - X0) * upto;
    for (let x = X0, first = true; x <= end + 1e-9; x += (X1 - X0) / 240, first = false) first ? g.moveTo(sx(x), sy(f(x))) : g.lineTo(sx(x), sy(f(x)));
    g.lineWidth = width; g.strokeStyle = colour; g.lineCap = 'round'; g.lineJoin = 'round';
    if (glow) { g.shadowColor = colour; g.shadowBlur = 14; }
    g.stroke();
    g.restore();
  }

  function axes(alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.strokeStyle = C.axis; g.lineWidth = 1;
    g.beginPath(); g.moveTo(sx(X0), sy(0)); g.lineTo(sx(X1), sy(0)); g.moveTo(sx(X0), sy(0)); g.lineTo(sx(X0), sy(Y1)); g.stroke();
    g.fillStyle = C.text; g.font = 'italic 13px Georgia, serif';
    g.fillText('x', sx(X1) - 10, sy(0) + 18);
    g.fillText('y', sx(X0) - 16, sy(Y1) + 10);
    g.restore();
  }

  function marks(alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.strokeStyle = 'rgba(243,199,122,.55)'; g.setLineDash([4, 5]); g.lineWidth = 1;
    for (const x of [A, B]) { g.beginPath(); g.moveTo(sx(x), sy(0)); g.lineTo(sx(x), sy(f(x))); g.stroke(); }
    g.setLineDash([]);
    g.fillStyle = C.gold; g.font = 'italic 13px Georgia, serif';
    g.fillText('a', sx(A) - 4, sy(0) + 18); g.fillText('b', sx(B) - 4, sy(0) + 18);
    g.restore();
  }

  function riemann(n, alpha) {
    const h = (B - A) / n;
    let sum = 0;
    g.save();
    g.globalAlpha = alpha;
    for (let i = 0; i < n; i++) {
      const x = A + i * h, y = f(x + h / 2);
      sum += y * h;
      const L = sx(x), R = sx(x + h), T = sy(y), Bt = sy(0);
      const grad = g.createLinearGradient(0, T, 0, Bt);
      grad.addColorStop(0, 'rgba(243,199,122,.42)'); grad.addColorStop(1, 'rgba(243,199,122,.08)');
      g.fillStyle = grad; g.fillRect(L, T, R - L, Bt - T);
      if (n <= 32) { g.strokeStyle = 'rgba(243,199,122,.75)'; g.lineWidth = 1; g.strokeRect(L + .5, T + .5, R - L - 1, Bt - T - 1); }
    }
    g.restore();
    return sum;
  }

  function area(alpha) {
    g.save();
    g.globalAlpha = alpha;
    g.beginPath(); g.moveTo(sx(A), sy(0));
    for (let x = A; x <= B + 1e-9; x += (B - A) / 160) g.lineTo(sx(x), sy(f(x)));
    g.lineTo(sx(B), sy(0)); g.closePath();
    const grad = g.createLinearGradient(0, sy(Y1), 0, sy(0));
    grad.addColorStop(0, 'rgba(220,239,159,.5)'); grad.addColorStop(1, 'rgba(220,239,159,.06)');
    g.fillStyle = grad; g.fill();
    g.restore();
  }

  function tangent(x, alpha) {
    const y = f(x), m = df(x), d = 1.05;
    g.save();
    g.globalAlpha = alpha;
    g.strokeStyle = C.peach; g.lineWidth = 2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(sx(x - d), sy(y - m * d)); g.lineTo(sx(x + d), sy(y + m * d)); g.stroke();
    g.fillStyle = C.peach; g.shadowColor = C.peach; g.shadowBlur = 12;
    g.beginPath(); g.arc(sx(x), sy(y), 5, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  let lastStep = '', lastRead = '', lastVal = '';
  function label(step, read, val) {
    if (stepEl && step !== lastStep) stepEl.textContent = lastStep = step;
    if (readEl && read !== lastRead) readEl.textContent = lastRead = read;
    if (valEl && val !== lastVal) valEl.textContent = lastVal = val;
  }

  const LOOP = 12.5;
  function draw(t) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const fadeOut = 1 - seg(t, LOOP - 0.6, LOOP);
    axes(seg(t, 0, 0.5) * fadeOut);
    if (t < 1.8) {
      curve(seg(t, 0.2, 1.8), 2.6, C.lime, true);
      label('The area under a curve', 'y = f(x)', '');
      return;
    }
    // tangent phase
    if (t < 4.6) {
      curve(1, 2.6, C.lime, true);
      const x = A + (B - A) * seg(t, 1.9, 4.5);
      tangent(x, seg(t, 1.8, 2.1) * (1 - seg(t, 4.3, 4.6)));
      label('Step 1: the derivative', 'slope of the tangent, f′(x)', df(x).toFixed(2));
      return;
    }
    // Riemann sums: 4, 8, 16, 32, 64 strips
    const stages = [4, 8, 16, 32, 64], s0 = 4.8, each = 1.1;
    const k = Math.min(stages.length - 1, Math.floor(Math.max(0, t - s0) / each));
    const settle = seg(t, s0 + stages.length * each, s0 + stages.length * each + 0.8);
    marks(seg(t, 4.6, 5) * fadeOut);
    let sum = 0;
    if (settle < 1) sum = riemann(stages[k], seg(t, 4.7, 5) * (1 - settle) * fadeOut);
    area(settle * fadeOut);
    curve(1, 2.6, C.lime, true);
    if (settle < 1) label('Step 2: the integral', `Riemann sum, n = ${stages[k]}`, sum.toFixed(3));
    else label('Step 2: the integral', 'exact area = ∫ f(x) dx from a to b', exact.toFixed(3));
  }

  let start = 0, elapsed = 0, raf = 0, visible = false, playing = false, hasPlayed = false;
  function frame(now) {
    raf = 0;
    if (!visible || document.hidden || !playing) return;
    if (!start) start = now;
    draw((elapsed + (now - start) / 1000) % LOOP);
    go();
  }
  function go() { if (visible && !document.hidden && !raf && playing) raf = requestAnimationFrame(frame); }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (start) elapsed = (elapsed + (performance.now() - start) / 1000) % LOOP;
    start = 0;
  }
  function refresh() {
    if (!visible || document.hidden) return;
    size();
    if (!playing) draw(hasPlayed ? elapsed : LOOP - 1.2);
    else go();
  }

  const controller = new AbortController();
  const { signal } = controller;
  function setPlaying(next) {
    playing = next;
    if (playing) {
      hasPlayed = true;
      go();
    } else stop();
    toggle.textContent = playing ? 'Pause preview' : hasPlayed ? 'Resume preview' : 'Play preview';
    toggle.setAttribute('aria-label', toggle.textContent + ' of Calculus 1');
  }
  toggle.hidden = false;
  setPlaying(false);
  toggle.addEventListener('click', () => setPlaying(!playing), { signal });
  const resize = new ResizeObserver(refresh);
  resize.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) refresh();
    else stop();
  }, { threshold: 0.12 });
  intersection.observe(canvas);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else refresh();
  }, { signal });
  still.addEventListener('change', () => { if (still.matches && playing) setPlaying(false); }, { signal });
  addEventListener('pagehide', event => {
    if (event.persisted) return;
    stop();
    intersection.disconnect();
    resize.disconnect();
    controller.abort();
  }, { signal });
})();
