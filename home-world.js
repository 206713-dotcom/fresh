// Fresh homepage opening: the Fresh cube lands on a hill under the northern lights, opens, and an object for every subject
// flies out and circles it. Drag to spin them, tap one to go to its subject, tap the cube to do it all again.
// The words, the buttons and every link are ordinary HTML (index.html): this is only the picture behind them.
//   home-things.js   the objects            community/isle.js   the builder they are made with
// Runs only with WebGL, and not for reduced motion or low graphics mode: those keep the still page with the CSS cube
// (home-opening.js), which also takes over if anything here fails. three.js loads after the page has been drawn.
// It sleeps off screen and in a hidden tab, and lowers its own sharpness when frames are slow.
(() => {
  const root = document.documentElement, opening = document.querySelector('.fresh-home .opening'), canvas = opening?.querySelector('.world'), tag = opening?.querySelector('.world-tag');
  if (!opening || !canvas || !tag) return;
  const can = () => { try { return !!document.createElement('canvas').getContext('webgl'); } catch { return false; } };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('is-lite') || !can()) return;
  root.classList.add('has-world');
  let dead = false;
  const giveUp = () => { if (dead) return; dead = true; root.classList.remove('has-world'); canvas.remove(); tag.hidden = true; opening.classList.remove('mascot-out'); if (window.FreshRoll) window.FreshRoll.peek = false; dispatchEvent(new Event('fresh-world-off')); };
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const begin = async () => {
    try { await load('practical/vendor/three.min.js'); await load('community/isle.js?v=2'); await load('home-things.js?v=1'); build(); } catch (e) { console.warn('Fresh homepage picture:', e); giveUp(); }
  };
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin, { once: true });

  function build() {
    const T = window.THREE, PI = Math.PI, TAU = PI * 2, touch = matchMedia('(pointer: coarse)').matches, festive = root.classList.contains('is-festive');
    const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    let dpr = Math.min(devicePixelRatio || 1, touch ? 1.6 : 1.75);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .5, 160), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (p) => p * p * (3 - 2 * p), out = (p) => 1 - (1 - p) ** 3, back = (p) => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
    const rnd = window.FreshIsle.seed(19), tick = { value: 0 }, glow = { value: 0 };
    scene.fog = new T.Fog('#1b4437', 24, 74);

    // ---------- the sky: Fresh's night with slow curtains of light. Painted small, a few times a second, then stretched
    const wash = new T.WebGLRenderTarget(8, 8, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false }), small = new T.Scene(), eye = new T.Camera(), asp = { value: 1 }, hor = { value: .3 };
    const VERT = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}', flat = { vertexShader: VERT, depthTest: false, depthWrite: false, fog: false };
    const lights = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ ...flat, uniforms: { t: tick, a: asp, h: hor, g: glow }, fragmentShader: `varying vec2 u;uniform float t,a,h,g;
      float band(vec2 p,float k,float s){float y=.5+.13*sin(p.x*1.7+k*2.1+t*.09*s)+.06*sin(p.x*4.1-k+t*.13);float d=p.y-y;float ray=.62+.38*sin(p.x*(21.+k*5.)+sin(p.x*7.+t*.21)*2.6+t*.35*s);return smoothstep(-.035,.02,d)*exp(-max(d,0.)*(5.2-k*.7))*ray;}
      void main(){vec2 p=vec2((u.x-.5)*a,(u.y-h)/(1.-h));vec3 c=mix(vec3(.128,.325,.262),vec3(.055,.135,.112),smoothstep(-.05,.95,p.y));
        float e=smoothstep(-.02,.25,p.y);c+=vec3(.36,.66,.42)*band(p,0.,1.)*.5*e;c+=vec3(.68,.78,.42)*band(p+vec2(.9,.1),1.,-1.)*.34*e;c+=vec3(.74,.45,.3)*band(p*vec2(.8,1.)+vec2(2.3,-.1),2.,.7)*.2*e;
        c+=vec3(.62,.72,.4)*g*.3*exp(-length(vec2(p.x*.9,p.y-.02))*2.6);gl_FragColor=vec4(c,1.);}` })); lights.frustumCulled = false; small.add(lights);
    const sky = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ ...flat, uniforms: { wash: { value: wash.texture }, t: tick, a: asp, h: hor }, fragmentShader: `varying vec2 u;uniform sampler2D wash;uniform float t,a,h;float r(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      void main(){vec3 c=texture2D(wash,u).rgb;vec2 q=vec2(u.x*a,u.y)*26.,i=floor(q);float n=r(i);if(n>.72){vec2 d=fract(q)-vec2(r(i+3.),r(i+7.))*.7-.15;float s=.03+.05*r(i+9.);c+=vec3(.95,.97,.84)*smoothstep(s,0.,length(d))*(.5+.5*sin(t*(.5+n)+n*50.))*smoothstep(h,h+.3,u.y)*.85;}c+=(r(u*991.)-.5)*.012;gl_FragColor=vec4(c,1.);}` })); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

    // ---------- the hill, its trees (snow on them at Christmas) and the light
    scene.add(new T.HemisphereLight('#e3f1e4', '#5c6f62', .74)); const key = new T.DirectionalLight('#fff1d6', .58); key.position.set(5, 9, 11); scene.add(key);
    const lamp = new T.PointLight('#e9f3a6', 0, 24, 1.6); lamp.position.set(0, 5.2, 0); scene.add(lamp);
    const HILL = 46, ground = new T.SphereGeometry(HILL, 90, 60, 0, TAU, 0, .95).toNonIndexed(), gp = ground.attributes.position, gc = new Float32Array(gp.count * 3), tone = new T.Color(), lift = (x, z) => { const d = Math.hypot(x, z); return smooth(d, 7, 16) * (Math.sin(x * .55 + 1) * .5 + Math.cos(z * .5 + x * .22) * .55); };
    function smooth(v, a, b) { const p = clamp((v - a) / (b - a)); return p * p * (3 - 2 * p); }
    for (let i = 0; i < gp.count; i++) gp.setY(i, gp.getY(i) - HILL + lift(gp.getX(i), gp.getZ(i)));
    for (let i = 0; i < gp.count; i += 3) { tone.set(festive ? '#b4cfc3' : '#3f7a58').offsetHSL(0, 0, (rnd() - .5) * (festive ? .035 : .05)); for (let j = 0; j < 3; j++) tone.toArray(gc, (i + j) * 3); }
    ground.setAttribute('color', new T.BufferAttribute(gc, 3)); ground.computeVertexNormals(); scene.add(new T.Mesh(ground, new T.MeshLambertMaterial({ vertexColors: true })));
    { const k = window.FreshIsle.kit(), top = (r, h, y, c) => { k.cone(r, h, c, 0, y, 0, { n: 7 }); if (festive) k.cone(r * .72, h * .62, '#eef5ec', 0, y + h * .42, 0, { n: 7 }); };
      k.cyl(.13, .18, .6, '#7c5638', 0, 0, 0, { n: 5 }); top(.95, 1.4, .4, '#2f6b4d'); top(.74, 1.2, 1.15, '#3a7a57'); top(.5, 1, 1.85, '#478a62');
      const part = k.done().children[0], n = 150, m = new T.InstancedMesh(part.geometry, part.material, n), M = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0); let i = 0;
      while (i < n) { const a = rnd() * TAU, d = 11.5 + rnd() ** 1.4 * 24, x = Math.cos(a) * d * 1.25, z = Math.sin(a) * d - 3; if (z > 3) continue; const s = .75 + rnd() * .95, y = Math.sqrt(Math.max(0, HILL * HILL - x * x - z * z)) - HILL + lift(x, z) - .15; m.setMatrixAt(i++, M.compose(new T.Vector3(x, y, z), q.setFromAxisAngle(up, rnd() * TAU), new T.Vector3(s, s * (.9 + rnd() * .35), s))); }
      m.frustumCulled = false; scene.add(m); }

    // ---------- the Fresh cube: four walls with the logo, a glowing floor and four flaps
    const face = document.createElement('canvas'); face.width = face.height = 512; { const x = face.getContext('2d'), g = x.createLinearGradient(0, 0, 300, 512); g.addColorStop(0, '#34624f'); g.addColorStop(1, '#203e32'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#e4eeb255'; x.lineWidth = 10; x.strokeRect(5, 5, 502, 502); x.scale(8, 8);
      for (const p of opening.querySelectorAll('#roll-logo path')) { x.fillStyle = p.getAttribute('fill'); x.fill(new Path2D(p.getAttribute('d'))); } }
    const logo = new T.CanvasTexture(face); logo.anisotropy = 4;
    const cube = new T.Group(), body = new T.Group(), S = 3.1, wall = .12, plain = new T.MeshLambertMaterial({ color: '#2c5545' }), inside = new T.MeshLambertMaterial({ color: '#7fa06a', emissive: '#a9c26a', emissiveIntensity: .55 }), front = new T.MeshLambertMaterial({ map: logo }), flapOut = new T.MeshLambertMaterial({ color: '#47785f' });
    cube.add(body); scene.add(cube);
    const flaps = []; for (let i = 0; i < 4; i++) { const side = new T.Group(); side.rotation.y = i * PI / 2; const w = new T.Mesh(new T.BoxGeometry(S - (i % 2) * wall * 2, S, wall), [plain, plain, flapOut, plain, front, inside]); w.position.set(0, S / 2, S / 2 - wall / 2); side.add(w); const hinge = new T.Group(); hinge.position.set(0, S, S / 2 - .02); const f = new T.Mesh(new T.BoxGeometry(S - .06, .07, S / 2 - .03), [flapOut, flapOut, flapOut, inside, flapOut, flapOut]); f.position.set(0, .04 + (i % 2) * .012, -S / 4); hinge.add(f); side.add(hinge); body.add(side); flaps.push(hinge); }
    const floor = new T.Mesh(new T.PlaneGeometry(S - .1, S - .1), new T.MeshBasicMaterial({ color: '#f3f8c4', fog: false })); floor.rotation.x = -PI / 2; floor.position.y = 1.9; body.add(floor);
    const add = { transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false };
    const beam = new T.Mesh(new T.CylinderGeometry(3.7, 1.35, 8.5, 36, 1, true), new T.ShaderMaterial({ ...add, side: T.DoubleSide, uniforms: { t: tick, g: glow }, vertexShader: 'varying vec2 u;varying float e;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);e=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 u;varying float e;uniform float t,g;void main(){float r=.75+.25*sin(u.x*38.+t*.6)*sin(u.x*17.-t*.4);gl_FragColor=vec4(vec3(.9,.96,.6)*r*g*pow(1.-u.y,1.7)*pow(e,1.6)*.42,1.);}' })); beam.position.y = S + 4.1; cube.add(beam);
    const shade = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float k;void main(){gl_FragColor=vec4(.03,.11,.08,k*smoothstep(.5,.16,length(u)));}' })); shade.rotation.x = -PI / 2; shade.position.y = .04; shade.scale.setScalar(S * 2.1); scene.add(shade);
    const DUST = touch ? 70 : 120, dust = new T.BufferGeometry(), dp = new Float32Array(DUST * 3); for (let i = 0; i < DUST * 3; i++) dp[i] = rnd(); dust.setAttribute('position', new T.BufferAttribute(dp, 3));
    const px = { value: 1 }, motes = new T.Points(dust, new T.ShaderMaterial({ ...add, uniforms: { t: tick, g: glow, px }, vertexShader: 'uniform float t,g,px;varying float o;void main(){float p=fract(position.x+t*(.045+.05*position.y)),a=position.z*6.283+p*2.4+t*.1,r=.5+p*(1.6+position.y*5.);vec4 q=modelViewMatrix*vec4(cos(a)*r,2.6+p*8.,sin(a)*r,1.);o=g*smoothstep(0.,.12,p)*(1.-p);gl_PointSize=px*(1.2+position.y*2.)*22./-q.z;gl_Position=projectionMatrix*q;}', fragmentShader: 'varying float o;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.95,.98,.68)*o*smoothstep(.5,.05,d),1.);}' })); motes.frustumCulled = false; scene.add(motes);

    // ---------- the subjects: read from the cards under the picture, the student's own first (home-me.js puts them there)
    const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const items = [...document.querySelectorAll('.fresh-home .grid .card')].map((card) => { const name = card.querySelector('h3').textContent.trim(), g = window.FreshThings.make(slug(name)); return g && { name, href: card.querySelector('a').getAttribute('href'), g, x: 0, y: 0, r: 0, z: 0, grow: 0, late: rnd() }; }).filter(Boolean);
    items.forEach((it) => { it.g.visible = false; it.g.traverse((m) => { if (m.material) m.material.fog = false; }); scene.add(it.g); });
    [plain, inside, front, flapOut].forEach((m) => { m.fog = false; });
    let rings = [], high = false;
    function seats() {
      high = W / H < .8; const n = items.length, plan = high ? [[.36, 3.9, 1.0, .72, 1], [.34, 3.7, 3.35, .68, -.8], [.3, 3.3, 5.6, .62, 1.15]] : [[.56, 8.7, 1.5, 1.02, 1], [.44, 6.1, 4.15, .84, -.8]];
      let at = 0; rings = plan.map(([part, r, y, s, v], i) => { const count = i === plan.length - 1 ? n - at : Math.round(n * part), ring = { r, y, s, v }; for (let j = 0; j < count; j++) Object.assign(items[at + j], { ring, a: PI / 2 + j / count * TAU + i * .3 }); at += count; return ring; });
    }

    // ---------- moving
    let half = 60, footY = 9e3, clock = 0, start = 0, gather = -1, turn = 0, speed = .3, hover = -1, picked = -1, pickedAt = 0, drag = null, zoom = null, met = false, shown = -1;
    const v = new T.Vector3(), OPEN = 1.25, REST = .085;
    function pose(dt) {
      const t = clock - start; let fall = 0, sq = 1, hop = 0, shakeZ = 0, open = 0;
      if (t < .55) fall = (1 - (t / .55) ** 2) * 13; else if (t < 1) { const p = (t - .55) / .45; sq = 1 - Math.sin(p * PI * 2) * .13 * (1 - p); hop = Math.abs(Math.sin(p * PI * 2)) * .35 * (1 - p) * (p > .5 ? 1 : 0); }
      if (t > .95 && t < OPEN + .15) shakeZ = Math.sin(t * 58) * .05 * smooth(t, .95, 1.15);
      open = clamp((t - OPEN) / .4); let g = open;
      if (gather >= 0) { const p = clock - gather; open = 1 - smooth(p, .5, .7); g = open; if (p > .78) { gather = -1; start = clock - .56; items.forEach((it) => { it.late = rnd(); }); } }
      glow.value += (g - glow.value) * Math.min(1, dt * 7); lamp.intensity = glow.value * .7; inside.emissiveIntensity = .15 + glow.value * .5; floor.material.color.setRGB(.35 + .62 * glow.value, .45 + .53 * glow.value, .25 + .52 * glow.value);
      const lid = open > 0 && open < 1 && gather < 0 ? back(open) : open; flaps.forEach((f, i) => { f.rotation.x = lid * (2.3 + (i % 2) * .16) + (open >= 1 ? Math.sin(clock * 1.3 + i) * .025 : 0); });
      cube.position.y = fall + hop + (t > OPEN && t < OPEN + .5 ? Math.sin((t - OPEN) / .5 * PI) * .35 : 0); cube.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); cube.rotation.set(0, -.5 + (t < .55 ? (1 - t / .55) * -2.6 : 0) + mouse.x * .14, shakeZ); cube.scale.multiplyScalar(high ? .74 : 1); beam.scale.setScalar(1); shade.material.uniforms.k.value = .62 * clamp(1 - fall / 10); shade.scale.setScalar(S * 2.1 * (high ? .74 : 1) * (1 + fall * .06));
      if (!drag) { const want = hover >= 0 || picked >= 0 ? 0 : REST; speed += (want - speed) * Math.min(1, dt * 1.9); } turn += speed * dt;
      let best = -1, near = -9;
      items.forEach((it, i) => {
        const a = it.a + turn * it.ring.v, wait = OPEN + .08 + it.late * .55; let p = clamp((t - wait) / .95); if (gather >= 0) p = 1 - ease(clamp((clock - gather - it.late * .15) / .42));
        const q = gather >= 0 ? p : out(p), up = Math.sin(clamp(p) * PI) * (high ? 2.2 : 3.4), R2 = it.ring.r;
        it.g.visible = p > 0; it.grow += ((i === hover || i === picked ? 1 : 0) - it.grow) * Math.min(1, dt * 10);
        it.g.position.set(Math.cos(a) * R2 * q, 1.8 + (it.ring.y + Math.sin(clock * .9 + i * 1.7) * .14 - 1.8) * q + up, Math.sin(a) * R2 * q * (high ? .9 : .82)); it.g.scale.setScalar(it.ring.s * (gather >= 0 ? p : clamp(back(p), 0, 1.2)) * (1 + it.grow * .32) + .0001);
        it.g.rotation.set(Math.sin(clock * .7 + i) * .07, Math.sin(clock * .5 + i * 2.1) * .42 + (1 - q) * 6 - Math.cos(a) * .25, Math.sin(clock * .8 + i * 1.3) * .06);
        if (it.ring === rings[high ? 1 : 0] && Math.sin(a) > near && p === 1) { near = Math.sin(a); best = i; }
      });
      if (zoom) { const it = items[zoom.i], p = ease(clamp((clock - zoom.at) / .42)); v.copy(cam.position).lerp(it.g.position, .24 + .5 * (1 - p)); it.g.position.lerp(v, p); it.g.rotation.y *= 1 - p; }
      // the camera: comes in as the cube lands, leans a little to the mouse, rises as the page scrolls away
      const go = out(clamp(t / 1.9 + (met ? 1 : 0))), sc = clamp(scrollY / H), d = base * (.78 + .22 * go), up = tilt + sc * .32 + mouse.y * .03, side = mouse.x * .07;
      cam.position.set(Math.sin(side) * Math.cos(up) * d, aimY + Math.sin(up) * d, Math.cos(side) * Math.cos(up) * d); cam.lookAt(0, aimY, 0); if (t > 1.9) met = true;
      label(zoom ? -1 : hover >= 0 ? hover : picked >= 0 ? picked : t > 2.9 && gather < 0 ? best : -1);
    }
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    function place(it) { v.copy(it.g.position).project(cam); it.x = (v.x + 1) / 2 * W; it.y = (1 - v.y) / 2 * H; it.z = v.z; v.copy(it.g.position); const d = v.distanceTo(cam.position); it.r = it.g.scale.x / (d * Math.tan(cam.fov * PI / 360)) * H / 2; }
    function label(i) {
      if (i < 0) { if (shown >= 0) { shown = -1; tag.classList.remove('on'); } return; }
      const it = items[i]; cam.updateMatrixWorld(); place(it); const sure = i === hover || i === picked;
      if (shown !== i) { shown = i; tag.href = it.href; tag.firstElementChild.textContent = it.name; tag.classList.add('on'); half = tag.offsetWidth / 2; } if (tag.classList.contains('sure') !== sure) { tag.classList.toggle('sure', sure); half = tag.offsetWidth / 2; }
      tag.style.transform = `translate(${clamp(it.x, half + 8, W - half - 8).toFixed(1)}px, ${Math.min(it.y + it.r * 1.1, footY - 44).toFixed(1)}px) translateX(-50%)`;
    }
    
    // ---------- size: the picture sits between the headline and the buttons, whatever the screen
    let W = 1, H = 1, base = 20, tilt = .27, aimY = 2.4;
    function fit() {
      const box = opening.getBoundingClientRect(); if (!box.width) return; W = box.width; H = box.height;
      const top = opening.querySelector('h1').getBoundingClientRect().bottom - box.top, foot = opening.querySelector('.opening-foot').getBoundingClientRect().top - box.top, free = Math.max(200, foot - top); footY = foot;
      seats(); R.setPixelRatio(dpr); R.setSize(W, H, false); wash.setSize(Math.ceil(W / 4), Math.ceil(H / 4)); cam.aspect = asp.value = W / H; px.value = dpr;
      const tan = Math.tan(cam.fov * PI / 360), wide = high ? 4.9 : 9.4, tall = high ? 4.5 : 4; aimY = high ? 3 : 1.95; tilt = high ? .2 : .29;
      base = Math.max(wide / (tan * cam.aspect), tall / (tan * free / H)) + (high ? 1.5 : 3); const mid = (top + foot) / 2; cam.setViewOffset(W, H, 0, H / 2 - mid, W, H); scene.fog.near = base * 1.02; scene.fog.far = base * 1.02 + 46; hor.value = 1 - clamp((mid - H * (high ? .13 : .1)) / H, .2, .9); draw();
    }

    const FR = window.FreshRoll = window.FreshRoll || {}; let popped = false;
    // the mascot (home-mascot.js) looks out of the cube once it has opened. It is the page's own element, laid over the picture
    function mascot() {
      if (gather >= 0 || clock - start < OPEN + .45) { if (popped) { popped = false; opening.classList.remove('mascot-out'); } return; }
      cam.updateMatrixWorld(); const k = high ? .74 : 1, a = v.set(0, S * k, 0).project(cam), y = (1 - a.y) / 2 * H, x = (a.x + 1) / 2 * W, b = v.set(0, 0, 0).project(cam), size = Math.abs((1 - b.y) / 2 * H - y) * .82;
      Object.assign(FR, { stage: opening, peek: true, size, left: 0, top: 0, along: () => [x - size / 2, y] }); FR.paint?.(0, [x, y], size, true); if (!popped) { popped = true; opening.classList.add('mascot-out'); }
    }

    // ---------- the loop
    let raf = 0, last = 0, n = 0, slow = 16, seen = true;
    const paint = () => { R.setRenderTarget(wash); R.render(small, eye); R.setRenderTarget(null); };
    function draw() { pose(0); paint(); R.render(scene, cam); }
    function loop(now) {
      raf = requestAnimationFrame(loop); const gap = now - last; if (gap < 12) return; last = now; const dt = Math.min(.05, gap / 1000); clock += dt; tick.value = clock; n++;
      mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06; pose(dt); mascot(); if (n % 4 === 0) paint(); R.render(scene, cam);
      if (n > 40) { slow = slow * .95 + Math.min(gap, 100) * .05; if (n % 45 === 0 && slow > 22 && dpr > .8) { dpr = Math.max(.8, dpr * .8); R.setPixelRatio(dpr); R.setSize(W, H, false); px.value = dpr; slow = 16; } }
    }
    const ask = () => { const on = seen && !document.hidden && !dead; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } };
    new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; ask(); }).observe(opening); document.addEventListener('visibilitychange', ask);
    addEventListener('pageshow', () => { zoom = null; picked = hover = -1; });
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; giveUp(); });

    // ---------- hands: drag spins, a tap picks, the cube starts again
    const at = (e) => { const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = -1, z = 9; cam.updateMatrixWorld(); items.forEach((it, i) => { if (!it.g.visible) return; place(it); if (Math.hypot(it.x - x, it.y - y) < Math.max(it.r * 1.05, 24) && it.z < z) { z = it.z; best = i; } }); if (best >= 0) return best; v.set(0, S * (high ? .37 : .5), 0).project(cam); return Math.hypot((v.x + 1) / 2 * W - x, (1 - v.y) / 2 * H - y) < W * (high ? .16 : .08) + 14 ? -2 : -1; };
    const visit = (i) => { if (zoom) return; zoom = { i, at: clock }; setTimeout(() => { location.href = items[i].href; }, 400); };
    canvas.addEventListener('pointerdown', (e) => { if (e.button) return; drag = { x: e.clientX, y: e.clientY, last: e.clientX, far: 0, t: performance.now() }; });
    addEventListener('pointermove', (e) => {
      if (drag) { const dx = e.clientX - drag.last, now = performance.now(); drag.last = e.clientX; drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); if (drag.far > 7) { const k = -dx / (high ? W * .32 : W * .36); turn += k; speed = clamp(k / Math.max(.012, (now - drag.t) / 1000), -5, 5); picked = -1; } drag.t = now; return; }
      if (e.pointerType !== 'mouse' || !seen) return; mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; const i = e.target === canvas ? at(e) : e.target.closest?.('.world-tag') ? hover : -1; hover = i >= 0 ? i : -1; canvas.style.cursor = i === -1 ? '' : 'pointer';
    }, { passive: true });
    addEventListener('pointerup', (e) => { if (!drag) return; const d = drag; drag = null; if (performance.now() - d.t > 90) speed = REST; if (d.far > 7) return; const i = e.pointerType === 'mouse' && hover >= 0 ? hover : at(e); if (i === -2) { if (gather < 0 && clock - start > 2.6) { gather = clock; picked = hover = -1; } } else if (i >= 0) { if (e.pointerType === 'mouse' || picked === i) visit(i); else { picked = i; pickedAt = clock; } } else picked = -1; });
    addEventListener('pointercancel', () => { drag = null; });
    new ResizeObserver(fit).observe(opening); document.fonts?.ready.then(fit); fit();
    tick.value = 4; paint(); canvas.classList.add('on'); ask();
    window.FreshWorld = { get items() { return items; }, jump(s) { cancelAnimationFrame(raf); raf = 0; for (let i = 0; i < s * 30; i++) { clock += 1 / 30; tick.value = clock; pose(1 / 30); } mascot(); paint(); R.render(scene, cam); }, info: R.info };
  }
})();
