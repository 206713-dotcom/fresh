// Fresh Showcase · zero gravity: the builds that aren't study sites, as bendy panels adrift round an astronaut. The mouse pushes them, a drag throws one,
// a tap opens it, and the switch turns the gravity back on: everything drops, the astronaut too.
window.FreshScenes.float = async (kit) => {
  const { T, F, L, I, clamp, hash } = kit, list = L.filter((b) => b.kind !== 'Study sites'), N = list.length, W = 2.55, H = 1.8, FLOOR = -3.6;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80);
  const ground = kit.ground('#e3dfc6', '#f8f2de', 'vec2 q=(v-spot)*vec2(a,1.);c+=vec3(.05,.045,.035)*exp(-dot(q,q)*5.);c=mix(c,vec3(.965,.78,.6),.3*exp(-dot(q-vec2(.42,.3),q-vec2(.42,.3))*7.));c=mix(c,vec3(.78,.87,.62),.34*exp(-dot(q-vec2(-.42,-.3),q-vec2(-.42,-.3))*6.));'); scene.add(ground);

  /* the astronaut: each part turns about its joint */
  const SUIT = '#fffaf0', TRIM = '#e8795a', DARK = '#203e32', LIME = '#cfe08a', part = (f, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.add(F.part(f)); return g; };
  const man = new T.Group(), body = new T.Group(); man.add(body); scene.add(man);
  body.add(part((k) => {
    k.ball(.66, SUIT, 0, .28, 0, { d: 2, sy: .92, sz: .8 }); k.ball(.58, SUIT, 0, -.32, 0, { d: 2, sy: .8, sz: .82 }); k.ring(.555, .07, DARK, 0, -.18, 0, { rx: Math.PI / 2, n: 22 }); k.ring(.4, .1, TRIM, 0, .82, 0, { rx: Math.PI / 2, n: 22 });
    k.box(.62, .4, .2, DARK, 0, .1, .47); k.box(.16, .1, .06, LIME, -.17, .32, .56, { glow: 1 }); k.box(.16, .1, .06, '#f6bb83', .05, .32, .56, { glow: 1 }); k.cyl(.055, .055, .06, TRIM, .21, .2, .6, { rx: Math.PI / 2, n: 10 }); k.box(.34, .05, .06, '#f6efd8', -.08, .19, .56, { glow: 1 });
    k.box(1.02, 1.2, .5, DARK, 0, -.38, -.72); k.box(.86, .16, .54, LIME, 0, .5, -.72); k.box(.86, .1, .54, TRIM, 0, -.2, -.72); for (const x of [-.3, .3]) { k.cyl(.13, .17, .2, '#39463f', x, -.58, -.72, { n: 10 }); k.cyl(.15, .15, .9, SUIT, x * 2, -.22, -.72, { n: 10 }); k.ball(.15, SUIT, x * 2, .68, -.72, { d: 1 }); }
    k.ring(.3, .045, '#cfd3c8', .42, .02, .3, { rx: 1.2, ry: .5, arc: 3.6, n: 16 });
  }));
  const head = part((k) => { k.ball(.62, SUIT, 0, .52, 0, { d: 3 }); k.ring(.5, .07, SUIT, 0, .5, .28, { n: 26, sy: .84 }); for (const x of [-.62, .62]) { k.cyl(.17, .17, .12, TRIM, x, .46, 0, { rz: Math.PI / 2, n: 14 }); } k.cyl(.018, .018, .36, DARK, .62, .6, 0, { n: 5 }); k.ball(.06, LIME, .62, .99, 0, { d: 1, glow: 1 }); }, 0, .84, 0); body.add(head);
  const visor = new T.Mesh(new T.SphereGeometry(.52, 24, 16), new T.MeshPhongMaterial({ color: '#17392f', specular: '#ffe9c4', shininess: 60, emissive: '#0d2a22' })); visor.scale.set(.98, .84, .8); visor.position.set(0, .5, .33); head.add(visor);
  const glint = new T.Mesh(new T.RingGeometry(.3, .36, 20, 1, 1.9, 1.05), new T.MeshBasicMaterial({ color: '#f4fbe0' })); glint.position.set(0, .48, .76); head.add(glint);
  const limb = (x, y, r, l1, l2, end) => { const a = part((k) => { k.ball(r * 1.18, SUIT, 0, 0, 0, { d: 1 }); k.cyl(r * .95, r, l1, SUIT, 0, -l1, 0, { n: 12 }); k.cyl(r * 1.07, r * 1.07, .08, TRIM, 0, -l1 * .55, 0, { n: 12 }); }, x, y, 0), b = part((k) => { k.ball(r * 1.04, SUIT, 0, 0, 0, { d: 1 }); k.cyl(r * .82, r * .94, l2, SUIT, 0, -l2, 0, { n: 12 }); k.cyl(r * 1.02, r * 1.02, .1, DARK, 0, -l2, 0, { n: 12 }); end(k, -l2); }, 0, -l1, 0); a.add(b); body.add(a); return [a, b]; };
  const hand = (s) => (k, y) => { k.ball(.2, TRIM, 0, y - .14, 0, { d: 2, sy: 1.1, sz: .8 }); k.cyl(.06, .075, .24, TRIM, s * .15, y - .22, .05, { rz: s * -.9, n: 8 }); for (let i = 0; i < 3; i++) k.cyl(.05, .062, .2, TRIM, -.09 + i * .09, y - .42, .02, { n: 7 }); };
  const boot = (k, y) => { k.ball(.25, DARK, 0, y - .1, .06, { d: 2, sz: 1.35, sy: .8 }); k.box(.44, .1, .68, TRIM, 0, y - .32, .08); };
  const arm = [limb(-.72, .5, .2, .62, .56, hand(1)), limb(.72, .5, .2, .62, .56, hand(-1))], leg = [limb(-.29, -.62, .25, .66, .66, boot), limb(.29, -.62, .25, .66, .66, boot)];
  scene.add(new T.HemisphereLight('#fffdf2', '#c9bfa0', .82)); const sun = new T.DirectionalLight('#fff0d4', .5); sun.position.set(-4, 8, 7); scene.add(sun);
  // how it holds itself: [adrift, sitting on the floor]. Each joint is [x, z] turns, elbows and knees one turn
  const POSE = { a0: [[-.5, -1.25], [.1, -.55]], b0: [-.75, -.35], a1: [[-.95, 1.5], [.25, .5]], b1: [-.95, -.3], l0: [[-.75, -.2], [-1.5, -.24]], k0: [1.15, .25], l1: [[.15, .22], [-1.38, .3]], k1: [.75, .1], tilt: [-.12, -.22], nod: [-.08, .32] };

  /* the panels: one sheet of pictures, one mesh */
  const cw = kit.small ? 384 : 512, ch = Math.round(cw * H / W), art = kit.sheet(list, cw, ch, 4, (g, b, w, h, img) => { kit.sky(g, b, w, h); const s = w / 512; if (img) kit.cover(g, img, 0, 0, w, h - 64 * s, b.id === 'yours' || b.shot === false ? 0 : .05); g.fillStyle = b.sky[2]; g.fillRect(0, h - 66 * s, w, 66 * s); g.fillStyle = '#f6efd8'; let f = 38; do g.font = `700 ${f * s}px "Bodoni Moda", Georgia, serif`; while (g.measureText(b.name).width > w - 40 * s && --f > 18); g.textBaseline = 'middle'; g.fillText(b.name, 22 * s, h - 32 * s); });
  const geo = new T.InstancedBufferGeometry(), flat = new T.PlaneGeometry(1, 1, 16, 10), A = (n) => { const a = new T.InstancedBufferAttribute(new Float32Array(N * n), n); a.setUsage(T.DynamicDrawUsage); return a; }; geo.index = flat.index; geo.setAttribute('position', flat.attributes.position); geo.setAttribute('uv', flat.attributes.uv);
  const at = A(4), quat = A(4), bend = A(4); geo.setAttribute('at', at); geo.setAttribute('quat', quat); geo.setAttribute('bend', bend); geo.instanceCount = N;
  const cards = new T.Mesh(geo, new T.ShaderMaterial({ side: T.DoubleSide, alphaToCoverage: true, uniforms: { map: { value: art.tex }, sun: { value: sun.position.clone().normalize() } }, vertexShader: `
attribute vec4 at,quat,bend;varying vec2 vU;varying vec3 vN,vP;varying float vK,vH;vec3 rot(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void main(){vU=uv;vK=at.w;vH=bend.z;vec3 p=position*vec3(${W},${H},1.)*(1.+.07*bend.z);float x=p.x,y=p.y;vec2 b=bend.xy;p.z=b.x*x*x*.5+b.y*y*y*.5;vec3 n=normalize(vec3(-b.x*x,-b.y*y,1.));p=rot(p,quat)+at.xyz;vN=normalize(normalMatrix*rot(n,quat));vec4 v=modelViewMatrix*vec4(p,1.);vP=v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
uniform sampler2D map;uniform vec3 sun;varying vec2 vU;varying vec3 vN,vP;varying float vK,vH;
void main(){vec2 q=abs(vU-.5)*vec2(${W},${H}),b=vec2(${W},${H})*.5-.17;float d=length(max(q-b,0.))-.17,al=clamp(.5-d/max(fwidth(d),.0005),0.,1.);if(al<=0.)discard;float id=floor(vK+.5);vec3 n=normalize(vN);bool front=gl_FrontFacing;if(!front)n=-n;
vec3 k;if(front){vec2 g=vec2(mod(id,4.),floor(id/4.+.001)),e=vec2(vU.x,1.-vU.y)*.99+.005;k=texture2D(map,(g+e)/vec2(4.,${art.down}.)).rgb;}else k=vec3(.13,.25,.2)+.05*step(.5,fract((vU.x+vU.y*.7)*9.));
vec3 s=normalize((viewMatrix*vec4(sun,0.)).xyz),e=normalize(-vP);float l=max(0.,dot(n,s)),sp=pow(max(0.,dot(n,normalize(s+e))),26.);k*=.78+.34*l;k+=vec3(1.,.96,.86)*(sp*.28+pow(1.-abs(dot(n,e)),3.)*.35);k=mix(k,vec3(1.,.985,.93),smoothstep(-.05,-.035,d)*(front?.95:.3));gl_FragColor=vec4(k,al);}` })); cards.frustumCulled = false; scene.add(cards);
  // a soft shadow under each, and one under the astronaut
  const sg = new T.InstancedBufferGeometry(); sg.index = flat.index; sg.setAttribute('position', flat.attributes.position); const under = new T.InstancedBufferAttribute(new Float32Array((N + 1) * 4), 4); under.setUsage(T.DynamicDrawUsage); sg.setAttribute('at', under); sg.instanceCount = N + 1;
  const shade = new T.Mesh(sg, new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: `attribute vec4 at;varying vec2 q;varying float k;void main(){q=position.xy*2.;k=at.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(at.x+position.x*at.z,${FLOOR},at.y-position.y*at.z*.8,1.);}`, fragmentShader: 'varying vec2 q;varying float k;void main(){float l=dot(q,q);if(l>1.)discard;l=1.-l;gl_FragColor=vec4(.17,.22,.16,l*l*k);}' })); shade.frustumCulled = false; shade.renderOrder = -5; scene.add(shade);

  const P = list.map((b, i) => ({ i, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, bx: .1, by: 0, hot: 0, down: 0 })), me = { y: 0, vy: 0, spin: 0, turn: 0, g: 0 };
  let heavy = false, camx = 0, camy = 0, held = null, hot = -1, lastp = 0; const q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), o = new T.Vector3(), d = new T.Vector3(), nor = new T.Vector3();
  // where panel i drifts to, and where it comes to rest on the floor
  const home = (i, t, p) => { const a = i / N * Math.PI * 2 + t * .075 + p * 1.7 + .5, c = Math.cos(a), tall = kit.free.tall, r = (tall ? 2.35 : 3.15) + .3 * hash(i); return [c * r, Math.sin(a) * (tall ? 3.3 : 2.75) + Math.sin(t * .6 + i * 1.7) * .16, Math.abs(c) * 2.6 - 1.7 + hash(i + 7) * .5]; };          // a wreath: in front at the sides, behind above and below
  const REST = [[-3.3, 1, .35], [-3.5, -1.7, .25], [-2.25, -.5, .22], [-1.05, -2.2, .06], [1.05, -2.2, -.06], [2.25, -.5, -.22], [3.5, -1.7, -.25], [3.3, 1, -.35]], rest = (i) => { const r = REST[i % 8], k = (i < 8 ? 1 : .8) * (kit.free.tall ? .84 : 1); return [r[0] * k, r[1] - (i < 8 ? 0 : .9), r[2]]; };
  const hit = (ray, c) => { q.setFromEuler(e.set(c.rx, c.ry, c.rz)).invert(); o.set(ray.origin.x - c.x, ray.origin.y - c.y, ray.origin.z - c.z).applyQuaternion(q); d.copy(ray.direction).applyQuaternion(q); if (Math.abs(d.z) < 1e-4) return 0; const s = -o.z / d.z, x = o.x + d.x * s, y = o.y + d.y * s; return s > 0 && Math.abs(x) < W / 2 && Math.abs(y) < H / 2 ? s : 0; };
  const under_ = (ray) => { let best = -1, near = 1e9; P.forEach((c) => { const s = hit(ray, c); if (s && s < near) { near = s; best = c.i; } }); return best; };
  const mix = (a, b, k) => a + (b - a) * k;
  function pose(t, g) { const f = (k, i, j) => mix(POSE[k][0][j], POSE[k][1][j], g), w = 1 - g; for (let i = 0; i < 2; i++) { arm[i][0].rotation.set(f('a' + i, i, 0) + Math.sin(t * .8 + i * 2) * .16 * w, 0, f('a' + i, i, 1) + Math.sin(t * .65 + i) * .14 * w); arm[i][1].rotation.x = mix(...POSE['b' + i], g) + Math.sin(t * .9 + i) * .14 * w; leg[i][0].rotation.set(f('l' + i, i, 0) + Math.sin(t * .7 + i * 2.6) * .15 * w, 0, f('l' + i, i, 1)); leg[i][1].rotation.x = mix(...POSE['k' + i], g) + Math.sin(t * .75 + i * 2) * .15 * w; } head.rotation.set(mix(...POSE.nod, g) - camy * .25, clamp(camx * .55 - man.rotation.y * .5, -.7, .7), Math.sin(t * .5) * .05); body.rotation.x = mix(...POSE.tilt, g) + Math.sin(t * .45) * .1 * w; }
  const reset = (far) => P.forEach((c, i) => { const h = home(i, kit.st.time, 0); Object.assign(c, { x: h[0] * far, y: h[1] * far, z: h[2] * far, vx: 0, vy: 0, vz: 0, wx: hash(i) * 3, wy: hash(i + 9) * 4 - 2, wz: hash(i + 5) * 2 - 1 }); }); reset(3);
  return {
    scene, camera,
    size() { kit.fit(camera, kit.free.tall ? 8.1 : 9.5, kit.free.tall ? 9 : 8.6, 17); },
    enter() { reset(3.2); heavy = false; me.y = 6; me.vy = -2; me.g = 0; const s = document.getElementById('gravity'); if (s) s.setAttribute('aria-checked', 'true'); },
    pull() { heavy = !heavy; if (!heavy) { me.vy = 3.6; me.turn = .9; P.forEach((c, i) => { c.vy = 3 + hash(i + 2) * 3; c.wx += hash(i) * 3 - 1.5; c.wz += hash(i + 4) * 2 - 1; }); } return heavy; },
    press() { const i = under_(kit.aim(camera)); if (i >= 0) { const c = P[i]; held = { c, d: v.set(c.x, c.y, c.z).sub(camera.position).dot(camera.getWorldDirection(nor)) }; } },
    let() { held = null; },
    tap() { const ray = kit.aim(camera), i = under_(ray); if (i >= 0) return L.indexOf(list[i]); v.copy(man.position).sub(ray.origin); const s = v.dot(ray.direction); if (v.lengthSq() - s * s < 2.6) { me.spin = 7; if (heavy) me.vy = 5; } return -1; },
    frame(p, t, dt) {
      dt = Math.min(dt, 1 / 24); camx += ((I.over ? I.x : 0) - camx) * Math.min(1, dt * 2.4); camy += ((I.over ? I.y : 0) - camy) * Math.min(1, dt * 2.4);
      const yaw = (p - .5) * .5 + camx * .13; camera.position.set(Math.sin(yaw) * 17, .9 + camy * .6 + (heavy ? .7 : 0), Math.cos(yaw) * 17); camera.lookAt(0, -.05, 0); camera.updateMatrixWorld(); kit.spot(ground, camera, 0, 0, 0);
      const ray = kit.aim(camera); hot = I.over && !held && !heavy ? under_(ray) : I.over && !held ? under_(ray) : -1; const rush = Math.hypot(I.vx, I.vy), scroll = dt ? (p - lastp) / dt : 0; lastp = p;
      P.forEach((c, i) => {
        const mine = held && held.c === c, h = home(i, t, p); let ax, ay, az, tx, ty, tz;
        if (mine) { const s = held.d / ray.direction.dot(camera.getWorldDirection(nor)); v.copy(ray.origin).addScaledVector(ray.direction, s); c.vx += ((v.x - c.x) * 90 - c.vx * 16) * dt; c.vy += ((v.y - c.y) * 90 - c.vy * 16) * dt; c.vz -= c.vz * dt * 6; ax = ay = az = 0; tx = clamp(-c.vy * .05, -.5, .5); ty = clamp(c.vx * .06, -.7, .7) + yaw; tz = clamp(-c.vx * .02, -.3, .3); }
        else if (heavy) { const r = rest(i), on = c.down > 0; ax = on ? (r[0] - c.x) * 7 - c.vx * 4 : 0; az = on ? (r[1] - c.z) * 7 - c.vz * 4 : (r[1] - c.z) * 1.4; ay = -17; tx = -.34 - (i % 3) * .06; ty = r[2] + yaw; tz = (hash(i + 3) - .5) * .12; }
        else { ax = (h[0] - c.x) * 1.9 - c.vx * 1.25; ay = (h[1] - c.y) * 1.9 - c.vy * 1.25; az = (h[2] - c.z) * 1.9 - c.vz * 1.25; tx = Math.sin(t * .5 + i * 2) * .24; ty = clamp(-h[0] * .13, -.42, .42) + Math.sin(t * .4 + i) * .2 + yaw; tz = Math.sin(t * .33 + i * 3) * .16; }
        // the mouse pushes what it passes, harder when it is quick
        if (I.over && !mine && !heavy) { v.set(c.x, c.y, c.z).sub(ray.origin); const s = v.dot(ray.direction); v.addScaledVector(ray.direction, -s); const l = v.length(); if (l < 2.1) { const f = (1 - l / 2.1) * Math.min(26, 1.2 + rush * 22); ax += v.x / (l + .2) * f + I.vx * f * .4; ay += v.y / (l + .2) * f + I.vy * f * .4; az -= f * .6; c.wy += v.x * f * .06 * dt * 20; c.wx -= v.y * f * .06 * dt * 20; } }
        c.vx += ax * dt; c.vy += ay * dt; c.vz += az * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
        const spring = heavy && !c.down ? 2 : mine ? 40 : 6.5, damp = heavy && !c.down ? .8 : mine ? 9 : 2.6; c.wx += ((tx - c.rx) * spring - c.wx * damp) * dt; c.wy += ((ty - c.ry) * spring - c.wy * damp) * dt; c.wz += ((tz - c.rz) * spring - c.wz * damp) * dt; c.rx += c.wx * dt; c.ry += c.wy * dt; c.rz += c.wz * dt;
        const low = FLOOR + H / 2 * Math.abs(Math.cos(c.rx)) * .98 + .03; if (c.y < low && !mine) { if (heavy || c.vy < 0) { if (c.vy < -1.4) { c.wz += (hash(i + t) - .5) * 1.6; c.by = Math.min(.5, -c.vy * .05); } c.y = low; c.vy *= -.34; if (Math.abs(c.vy) < .5) c.vy = 0; c.down = 1; } } else if (!heavy) c.down = 0;
        // they bend with the air they move through
        const bx = clamp(.12 + Math.sin(t * .8 + i) * .05 + (Math.abs(c.vx) + Math.abs(c.vz)) * .035 + Math.abs(c.wy) * .05, -.1, .5) * (heavy && c.down ? .3 : 1), by = clamp(Math.abs(c.vy) * .05, 0, .45); c.bx += (bx - c.bx) * Math.min(1, dt * 7); c.by += (by - c.by) * Math.min(1, dt * 7); c.hot += ((hot === i || mine ? 1 : 0) - c.hot) * Math.min(1, dt * 10);
        at.setXYZW(i, c.x, c.y, c.z, i); q.setFromEuler(e.set(c.rx, c.ry, c.rz)); quat.setXYZW(i, q.x, q.y, q.z, q.w); bend.setXYZW(i, c.bx, c.by, c.hot, 0); const up = clamp(1 - (c.y - FLOOR - .9) / 6); under.setXYZW(i, c.x, c.z, 3.4 + (1 - up) * 1.6, .05 + .26 * up * up);
      });
      at.needsUpdate = quat.needsUpdate = bend.needsUpdate = under.needsUpdate = true;
      const seat = FLOOR + 1.02; if (heavy) { me.vy -= 17 * dt; me.y += me.vy * dt; if (me.y < seat) { me.y = seat; me.vy = me.vy < -3 ? -me.vy * .24 : 0; } } else { me.vy += ((Math.sin(t * .55) * .22 - .1 - me.y) * 2 - me.vy * 1.5) * dt; me.y += me.vy * dt; }
      const down = heavy ? clamp((seat + 1.6 - me.y) / 1.5) : 0; me.g += (down - me.g) * Math.min(1, dt * (heavy ? 9 : 2.4)); me.spin *= Math.exp(-dt * 1.1); me.turn += ((heavy ? 0 : Math.sin(t * .31) * .16) - me.turn) * Math.min(1, dt * 1.6);
      man.position.set(0, me.y, heavy ? -.4 * me.g : 0); man.rotation.y = (man.rotation.y + me.spin * dt) + (Math.round((man.rotation.y - .1) / 6.2832) * 6.2832 + .1 + (1 - me.g) * Math.sin(t * .27) * .3 - man.rotation.y) * Math.min(1, dt * (Math.abs(me.spin) > 1 ? 0 : 1.6)); man.rotation.z = me.turn; pose(t, me.g); const mu = clamp(1 - (me.y - seat) / 6); under.setXYZW(N, 0, man.position.z + .2, 4.6 + (1 - mu) * 2, .06 + .26 * mu * mu);
      kit.tag(hot >= 0 ? list[hot].name : null);
    },
  };
};
