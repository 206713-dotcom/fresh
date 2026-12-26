// Fresh Showcase · the three things that stand for Play, Study and Make: an astronaut with a game controller, a glass spine in flower that grows out of a book,
// and a big hand with an empty island on its fingertip. The front page shows all three on its doors, and each stands alone on its own page (float.js, spine.js, hand.js).
//   FreshCast.astronaut(kit)                -> { group, tick(t, dt, wave), spin() }     about 5 high, 0 in the middle of the body
//   FreshCast.column(kit, tall, thick)      -> { group, u }                             `tall` high, 0 in the middle; u.run moves it upwards, u.t is the time
//   await FreshCast.hand(kit)               -> { group, plan, tick(t, dt, wave) }       plan: the lines of the house not built yet; wrist at 0, fingertip at about 4.4; the island turns on it
// The hand is worked out only once and lent to whichever scene is on the screen, because that takes a moment.
window.FreshCast = (() => {
  const T = window.THREE, F = window.FreshIsle, mix = (a, b, k) => a + (b - a) * k;
  function astronaut(kit) {
    const { clamp } = kit;
    const SUIT = '#fffaf0', TRIM = '#e8795a', DARK = '#203e32', LIME = '#cfe08a', part = (f, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.add(F.part(f)); return g; };
    const man = new T.Group(), body = new T.Group(); man.add(body);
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
    // the game controller, in both hands until he waves
    const pad = part((k) => { k.box(.62, .34, .16, DARK, 0, -.17, 0); for (const x of [-.36, .36]) { k.ball(.24, DARK, x, -.06, 0, { d: 2, sz: .55 }); k.ball(.15, DARK, x * 1.16, -.26, .02, { d: 1, sz: .7 }); } k.box(.22, .07, .05, LIME, -.34, -.03, .12, { glow: 1 }); k.box(.07, .22, .05, LIME, -.34, -.105, .12, { glow: 1 }); for (const [x, y, c] of [[.34, .06, TRIM], [.34, -.12, '#f6bb83'], [.25, -.03, LIME], [.43, -.03, '#7cc3cf']]) k.ball(.05, c, x, y, .13, { d: 1, glow: 1 }); k.box(.12, .04, .04, '#f6efd8', 0, .02, .08, { glow: 1 }); }, 0, -.16, 1.12); body.add(pad);
    let turn = 0, up = 0; const PLAY = [[-.62, .42, -.12], -1.02], HI = [[-.35, 0, 2.5], -.5];
    return {
      group: man, spin() { turn += Math.PI * 2; },
      tick(t, dt, wave = 0, look = [0, 0]) {
        up += (wave - up) * Math.min(1, dt * 6 || 1); const go = turn * (1 - Math.exp(-dt * 3.4)); turn -= go; body.rotation.y += go; if (turn < .004) { body.rotation.y = 0; turn = 0; }
        for (const i of [0, 1]) { const s = i ? -1 : 1, k = i ? up : 0, press = Math.sin(t * 7 + i * 2) * .03 * (1 - k); arm[i][0].rotation.set(mix(PLAY[0][0] + press, HI[0][0], k), mix(PLAY[0][1] * s, 0, k), mix(PLAY[0][2] * s, HI[0][2] + Math.sin(t * 7) * .22, k)); arm[i][1].rotation.x = mix(PLAY[1] - press, HI[1], k); }
        leg[0][0].rotation.set(-.8 + Math.sin(t * .7) * .13, 0, -.16); leg[0][1].rotation.x = 1.2 + Math.sin(t * .75) * .13; leg[1][0].rotation.set(-.1 + Math.sin(t * .7 + 2.6) * .13, 0, .18); leg[1][1].rotation.x = .8 + Math.sin(t * .75 + 2) * .13;
        pad.rotation.set(-.5 + Math.sin(t * 1.3) * .05, 0, Math.sin(t * 1.7) * .08); head.rotation.set((.16 + Math.sin(t * .6) * .04) * (1 - up) - look[1] * .3, clamp(look[0] * .6, -.7, .7), Math.sin(t * .5) * .05); body.rotation.x = -.06 + Math.sin(t * .45) * .05; body.position.y = Math.sin(t * .8) * .12;
      },
    };
  }
  function column(kit, tall, thick = 1) {
    const { hash } = kit, world = new T.Group(), TALL = tall.toFixed(2), END = (tall / 2).toFixed(2);
    // both ends of it are small, so that it can begin and stop anywhere
    const ends = `float ends(float y){return smoothstep(-${END},-${END}+.9,y)*(1.-smoothstep(${END}-.9,${END},y));}`;
    const SUN = 'vec3(-.42,.62,.66)', wave = 'vec2 way(float y){return vec2(sin(y*.62)*.24,cos(y*.5)*.2);}';
    /* the bones: glass, so only their edges shine */
    const bone = (() => { const k = F.kit(); k.lathe([[0, -.21], [.3, -.21], [.42, -.15], [.36, 0], [.42, .15], [.3, .21], [0, .21]], '#fff', 0, 0, 0, { n: 14 }); for (const a of [0, 2.2, -2.2]) { k.cyl(.05, .14, .52, '#fff', Math.sin(a) * .56, -.26, Math.cos(a) * .56, { n: 7, rx: Math.cos(a) * 1.35, rz: -Math.sin(a) * 1.35 }); k.ball(.1, '#fff', Math.sin(a) * .83, .06, Math.cos(a) * .83, { d: 1 }); } return k.done().children[0].geometry; })();
    const many = (g, count, fill, sizes) => { const m = new T.InstancedBufferGeometry(); for (const k of Object.keys(g.attributes)) m.setAttribute(k, g.attributes[k]); if (g.index) m.index = g.index; for (const [k, n] of Object.entries(sizes)) { const a = new Float32Array(count * n); for (let i = 0; i < count; i++) a.set(fill[k](i), i * n); m.setAttribute(k, new T.InstancedBufferAttribute(a, n)); } m.instanceCount = count; return m; };
    const u = { t: { value: 0 }, run: { value: 0 }, mouse: { value: new T.Vector3(0, 99, 0) } }, BONES = Math.round(tall * 1.7), FLOWERS = Math.round(tall * (kit.small ? 5.6 : 8) * thick), LEAVES = Math.round(tall * (kit.small ? 4.4 : 6.4) * thick);
    const spine = new T.Mesh(many(bone, BONES, { n: (i) => [i / BONES] }, { n: 1 }), new T.ShaderMaterial({ transparent: true, uniforms: u, vertexShader: `
  attribute float n;uniform float t,run;varying vec3 vN,vV;varying float vY;${wave}${ends}
  void main(){float y=mod(n*${TALL}+run,${TALL})-${END};float a=n*${BONES}.*.42+run*.0;vec3 p=position,m=normal;float c=cos(a),s=sin(a);p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)*1.12;m=vec3(m.x*c+m.z*s,m.y,m.z*c-m.x*s);p*=ends(y);p.y+=y;p.xz+=way(y-run);vY=y;vec4 v=modelViewMatrix*vec4(p,1.);vN=normalMatrix*m;vV=-v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
  varying vec3 vN,vV;varying float vY;void main(){vec3 n=normalize(vN),v=normalize(vV);float f=pow(1.-abs(dot(n,v)),1.7),s=pow(max(0.,dot(n,normalize(v+${SUN}))),34.),s2=pow(max(0.,dot(n,normalize(v+vec3(.7,-.2,.5)))),14.);
  vec3 k=mix(vec3(.16,.36,.29),vec3(.93,1.,.82),f)+vec3(1.,.97,.86)*s+vec3(.96,.72,.5)*s2*.35;gl_FragColor=vec4(k,.3+.62*f+s*.6);}` })); spine.frustumCulled = false; world.add(spine);

    /* the flowers: petals that open when they come up the screen, and wider near the mouse */
    const petal = (n, wide, dip) => { const p = [], uv = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), at = (r, w, z, b) => { p.push(c * r - s * w, s * r + c * w, z); uv.push(b, a); }, tri = (...q) => q.forEach((v) => at(...v)), A = [.1, 0, 0, 0], B = [.52, -wide, dip, .5], C = [.52, wide, dip, .5], M = [.55, 0, dip * .35, .55], E = [1, 0, dip * .8, 1], D = [.86, -wide * .72, dip * 1.3, .85], G = [.86, wide * .72, dip * 1.3, .85]; tri(A, B, M); tri(A, M, C); tri(B, D, M); tri(M, D, E); tri(M, E, G); tri(M, G, C); }
      const m = 7; for (let i = 0; i < m; i++) { const a = i / m * 6.2832, b = (i + 1) / m * 6.2832; p.push(0, 0, .2, Math.cos(a) * .17, Math.sin(a) * .17, .08, Math.cos(b) * .17, Math.sin(b) * .17, .08); uv.push(-1, 0, -1, 0, -1, 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); return g; };
    const TINT = ['#f6bb83', '#ee8f6b', '#f6efd8', '#e4eeb2', '#f2a08c', '#ffd9a8'].map((c) => new T.Color(c)), place = (i, all) => { const n = hash(i + .3), a = i * 2.399 + hash(i) * .7; const y = (i + hash(i + 40) * .8) / all; return [(y + Math.sin(y * 6.2832 * 5) * .028 + 1) % 1, a, .36 + n * .5, .34 + hash(i + 8) * .42]; };
    const bloom = { uniforms: u, side: T.DoubleSide, vertexShader: `
  attribute vec4 n;attribute vec3 tint;uniform float t,run;uniform vec3 mouse;varying vec3 vC,vP;${wave}${ends}
  void main(){float y=mod(n.x*${TALL}+run,${TALL})-${END};vec3 o=vec3(cos(n.y)*n.z,y,sin(n.y)*n.z);o.xz+=way(y-run);float near=exp(-dot(o-mouse,o-mouse)*.55),open=smoothstep(-${END},-${END}*.4,y+sin(n.y*9.)*.8)*(.78+.12*sin(t*.8+n.y*5.))+near*.35;
  vec3 p=position;float b=max(uv.x,0.),l=length(p.xy);float up=(1.-open)*1.35*step(0.,uv.x);p=vec3(p.xy*mix(1.,cos(up),b),p.z+l*sin(up)*b);p*=n.w*ends(y)*(.35+.65*open)*(1.+near*.45);
  float w=sin(t*1.1+n.y*7.)*.12;vec3 d=normalize(vec3(cos(n.y),.35+w,sin(n.y))),r=normalize(cross(vec3(0.,1.,0.),d)),q=cross(d,r);p=o+r*p.x+q*p.y+d*(p.z+.06);
  vC=uv.x<0.?vec3(.98,.82,.42):mix(tint*.72,mix(tint,vec3(1.),.22),b);vec4 v=modelViewMatrix*vec4(p,1.);vP=v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
  varying vec3 vC,vP;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.z<0.)n=-n;float l=max(0.,dot(n,normalize(${SUN})));gl_FragColor=vec4(vC*(.5+.62*l),1.);}` };
    const flowers = new T.Mesh(many(petal(6, .3, .16), FLOWERS, { n: (i) => place(i, FLOWERS), tint: (i) => TINT[Math.floor(hash(i + 3) * 6)].toArray() }, { n: 4, tint: 3 }), new T.ShaderMaterial(bloom));
    const leafs = new T.Mesh(many((() => { const g = petal(2, .26, .1), k = 36; const c = new T.BufferGeometry(); c.setAttribute('position', new T.BufferAttribute(g.attributes.position.array.slice(0, k * 3), 3)); c.setAttribute('uv', new T.BufferAttribute(g.attributes.uv.array.slice(0, k * 2), 2)); return c; })(), LEAVES, { n: (i) => { const q = place(i + 500, LEAVES); return [((i + .5) / LEAVES) % 1, q[1], q[2] * .8, .62 + q[3] * .5]; }, tint: (i) => new T.Color(['#5f9a63', '#3f7a55', '#86b06a'][i % 3]).toArray() }, { n: 4, tint: 3 }), flowers.material); flowers.frustumCulled = leafs.frustumCulled = false; world.add(leafs, flowers);
    return { group: world, u, wave };
  }
  let once = null; const hand = (kit) => once || (once = grow(kit));
  async function grow(kit) {
    const { clamp } = kit;
    /* the hand, palm forward, thumb on the right: rounded cones for the fingers melted into a palm. [from, to, thick, thin] */
    const V = (x, y, z) => new T.Vector3(x, y, z), FING = [[.735, 2.0, .02, [.92, .6, .46], .24, -.17], [.25, 2.16, 0, [1.04, .68, .5], .25, -.05], [-.245, 2.08, 0, [.96, .64, .48], .238, .08], [-.7, 1.8, .01, [.74, .47, .4], .205, .25]];      // index, middle, ring, little: root, bones, thickness, lean
    const J = [V(0, 0, 0)], bones = [{ up: -1, a: V(0, .3, 0), b: V(0, 1.6, 0) }], cones = [];          // J: where each joint is; bones[i] turns about J[i]
    FING.forEach(([x, y, z, len, r, lean]) => { const d = V(-Math.sin(lean), Math.cos(lean), .06).normalize(); let p = V(x, y, z), up = 0; len.forEach((l, k) => { const q = p.clone().addScaledVector(d, l), n = bones.length; J.push(p.clone()); bones.push({ up, a: p.clone(), b: q.clone(), f: cones.length }); up = n; const r0 = r * [1, .93, .84][k], r1 = r * [.9, .82, .7][k]; cones.push({ a: p.clone(), b: q.clone(), r0, r1, n, k }); p = q; }); });
    const TH = [V(.56, .5, .16), V(1.13, 1.06, .4), V(1.5, 1.62, .46), V(1.74, 2.1, .4)]; [0, 1, 2].forEach((k) => { const n = bones.length; J.push(TH[k].clone()); bones.push({ up: k ? n - 1 : 0, a: TH[k], b: TH[k + 1] }); cones.push({ a: TH[k], b: TH[k + 1], r0: [.4, .3, .27][k], r1: [.31, .27, .2][k], n, k, thumb: true }); });
    const smin = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * .25; }, cone = (x, y, z, c) => { const { a, b } = c, bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z, px = x - a.x, py = y - a.y, pz = z - a.z, h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)); c.h = h; return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - (c.r0 + (c.r1 - c.r0) * h + (c.k ? .02 * Math.exp(-h * h * 60) : 0)); };
    const box = (x, y, z) => { const t = clamp((y - .2) / 1.7), hx = .5 + .24 * t, qx = Math.max(0, Math.abs(x) - hx), qy = Math.max(0, Math.abs(y - 1.05) - .72), qz = Math.max(0, Math.abs(z) - .06); return Math.hypot(qx, qy, qz) - .3; }, ball = (x, y, z, a, b, c, r, s = 1) => Math.hypot(x - a, (y - b) * s, z - c) - r;
    const palm = (x, y, z) => { let d = box(x, y, z); d = smin(d, ball(x, y, z, .48, .72, .2, .4, .8), .3); d = smin(d, ball(x, y, z, -.52, .66, .13, .35, .7), .3); const w = Math.hypot(x / 1.3, z) - (.4 + .05 * clamp(-y)); d = smin(d, Math.max(w, y - .5), .35); for (let i = 0; i < 3; i++) d = smin(d, ball(x, y, z, .46 - i * .46, 1.86 - Math.abs(i - .7) * .06, .15, .19), .16); return -smin(-d, ball(x, y, z, -.02, 1.22, .72, .36), .22); };
    const field = (x, y, z) => { const p = palm(x, y, z); let d = p; for (let f = 0; f < 5; f++) { let g = 9; for (let k = 0; k < 3; k++) g = smin(g, cone(x, y, z, cones[f * 3 + k]), .07); d = Math.min(d, smin(p, g, f === 4 ? .26 : .15)); } return d; };          // fingers melt into the palm, never into each other
    // the surface of the field as a net: one point in each cell that it passes through, joined to its neighbours
    async function net(lo, hi, s) {
      const nx = Math.ceil((hi.x - lo.x) / s) + 1, ny = Math.ceil((hi.y - lo.y) / s) + 1, nz = Math.ceil((hi.z - lo.z) / s) + 1, v = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), at = (i, j, k) => (k * ny + j) * nx + i, P = [], Q = [];
      for (let k = 0; k < nz; k++) { for (let j = 0; j < ny; j++) { for (let i = 0; i < nx; i++) { const d = v[at(i, j, k)] = field(lo.x + i * s, lo.y + j * s, lo.z + k * s); for (let far = Math.floor(Math.abs(d) / s / 1.25) - 1; far > 0 && i < nx - 1; far--) v[at(++i, j, k)] = d; } if (j % 8 === 7) await kit.rest(); } }          // far from the surface only the side matters, so those points are not worked out
      for (let k = 0; k < nz - 1; k++) { await kit.rest(); for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const side = v[at(i, j, k)] < 0; if (side === v[at(i + 1, j, k)] < 0 && side === v[at(i, j + 1, k)] < 0 && side === v[at(i, j, k + 1)] < 0 && side === v[at(i + 1, j + 1, k)] < 0 && side === v[at(i + 1, j, k + 1)] < 0 && side === v[at(i, j + 1, k + 1)] < 0 && side === v[at(i + 1, j + 1, k + 1)] < 0) continue; let x = 0, y = 0, z = 0, n = 0; for (let e = 0; e < 12; e++) { const ax = e >> 2, o = e & 3, a = [0, 0, 0], b = [0, 0, 0]; a[(ax + 1) % 3] = b[(ax + 1) % 3] = o & 1; a[(ax + 2) % 3] = b[(ax + 2) % 3] = o >> 1; b[ax] = 1; const p = v[at(i + a[0], j + a[1], k + a[2])], q = v[at(i + b[0], j + b[1], k + b[2])]; if (p < 0 === q < 0) continue; const h = p / (p - q); x += a[0] + (b[0] - a[0]) * h; y += a[1] + (b[1] - a[1]) * h; z += a[2] + (b[2] - a[2]) * h; n++; } if (!n) continue; id[at(i, j, k)] = P.length / 3; P.push(lo.x + (i + x / n) * s, lo.y + (j + y / n) * s, lo.z + (k + z / n) * s); } }
      const quad = (a, b, c, d, f) => { if (f) Q.push(a, b, c, a, c, d); else Q.push(a, c, b, a, d, c); };
      for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = v[at(i, j, k)] < 0; if (a !== v[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], a); if (a !== v[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], a); if (a !== v[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], a); }
      return [new Float32Array(P), Q];
    }
    const [P, Q] = await net(V(-1.6, -1.5, -.75), V(2.2, 4.75, 1.05), kit.small ? .085 : .068), n = P.length / 3, NO = new Float32Array(n * 3), AO = new Float32Array(n), SI = new Float32Array(n * 4), SW = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], e = .02, g = V(field(x + e, y, z) - field(x - e, y, z), field(x, y + e, z) - field(x, y - e, z), field(x, y, z + e) - field(x, y, z - e)).normalize(); NO.set([g.x, g.y, g.z], i * 3); AO[i] = clamp(.5 * field(x + g.x * .14, y + g.y * .14, z + g.z * .14) / .14 + .5 * field(x + g.x * .4, y + g.y * .4, z + g.z * .4) / .4);
      // which bones move it: its own finger's, and the palm's near the root
      let f = 0, near = 9; for (let k = 0; k < 15; k++) { const d = cone(x, y, z, cones[k]); if (d < near) { near = d; f = Math.floor(k / 3); } } const w = [[0, palm(x, y, z) + (f === 4 ? .05 : .03)]]; for (let k = 0; k < 3; k++) w.push([cones[f * 3 + k].n, cone(x, y, z, cones[f * 3 + k])]); let sum = 0; for (const q of w) sum += q[1] = Math.exp(-Math.max(-.05, q[1]) * 26); w.forEach((q, k) => { SI[i * 4 + k] = q[0]; SW[i * 4 + k] = q[1] / sum; }); if (i % 60 === 59) await kit.rest();
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('normal', new T.BufferAttribute(NO, 3)); geo.setAttribute('ao', new T.BufferAttribute(AO, 1)); geo.setAttribute('si', new T.BufferAttribute(SI, 4)); geo.setAttribute('sw', new T.BufferAttribute(SW, 4)); geo.setIndex(Q);
    const B = bones.map(() => new T.Matrix4()), hand = new T.Group(), skin = new T.Mesh(geo, new T.ShaderMaterial({ uniforms: { B: { value: B } }, vertexShader: `
  attribute float ao;attribute vec4 si,sw;uniform mat4 B[${bones.length}];varying vec3 vN,vP;varying float vA;void main(){mat4 m=B[int(si.x+.5)]*sw.x+B[int(si.y+.5)]*sw.y+B[int(si.z+.5)]*sw.z+B[int(si.w+.5)]*sw.w;vec4 v=modelViewMatrix*(m*vec4(position,1.));vN=normalMatrix*(mat3(m)*normal);vP=v.xyz;vA=ao;gl_Position=projectionMatrix*v;}`, fragmentShader: `
  varying vec3 vN,vP;varying float vA;void main(){vec3 n=normalize(vN),e=normalize(-vP),l=normalize(vec3(-.55,.62,.62));float d=dot(n,l),w=clamp(d*.55+.45,0.,1.),a=mix(.42,1.,smoothstep(0.,.95,vA)),f=pow(1.-max(0.,dot(n,e)),2.6);
  vec3 k=mix(vec3(.045,.13,.115),vec3(.2,.43,.33),smoothstep(.12,.72,w));k=mix(k,vec3(.42,.63,.42),smoothstep(.66,1.,w)*.75);k*=a;k+=vec3(.98,.74,.5)*max(0.,dot(n,normalize(vec3(.85,-.25,.2))))*.3*a;k+=vec3(.92,.98,.72)*(pow(max(0.,dot(n,normalize(l+e))),30.)*.2+f*.4*a);gl_FragColor=vec4(k,1.);}` })); skin.frustumCulled = false; hand.add(skin);
    const cuff = F.part((k) => { k.cyl(.86, 1.02, 4.6, '#203e32', 0, -5.3, 0, { n: 18 }); k.cyl(.8, .84, .62, '#fbf5e2', 0, -1.18, 0, { n: 18 }); k.cyl(.87, .87, .16, '#ee8f6b', 0, -1.02, 0, { n: 18 }); k.cyl(.06, .06, .05, '#f2c14e', .3, -.8, .78, { rx: Math.PI / 2, n: 10 }); }); cuff.scale.z = .82; hand.add(cuff);

    /* how it is held: curl of each finger's three joints, how far they spread, and the thumb. fist, open, point, soft */
    const POSE = { open: [[.05, .1, .08], [.03, .08, .06], [.06, .1, .08], [.1, .14, .1], .4, [0, -.05, 0]], soft: [[.22, .42, .28], [.32, .5, .32], [.4, .56, .36], [.46, .6, .4], -.25, [.18, .22, .2]], point: [[-.05, .06, .05], [1.28, 1.62, .95], [1.36, 1.62, .95], [1.4, 1.55, .9], -.7, [.55, .55, .5]], fist: [[1.38, 1.6, .95], [1.4, 1.64, .95], [1.42, 1.62, .95], [1.42, 1.55, .9], -.8, [.75, .7, .75]] };
    const now = JSON.parse(JSON.stringify(POSE.soft)), M = new T.Matrix4(), R = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), W = bones.map(() => new T.Matrix4()), thumbAxis = V(-.62, .5, .35).cross(V(-.7, .1, .72)).normalize(), one = V(1, 1, 1), zero = V(0, 0, 0);
    const lean = FING.map((f) => f[5]);
    function bend(t) {                                      // from the pose to the bones
      W[0].identity(); let b = 1; for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++, b++) { const j = J[b]; e.set(now[f][k], 0, k ? 0 : lean[f] * now[4]); q.setFromEuler(e); M.makeTranslation(j.x, j.y, j.z).multiply(R.makeRotationFromQuaternion(q)).multiply(R.makeTranslation(-j.x, -j.y, -j.z)); W[b].multiplyMatrices(W[bones[b].up], M); }
      for (let k = 0; k < 3; k++, b++) { const j = J[b]; q.setFromAxisAngle(thumbAxis, now[5][k]); M.makeTranslation(j.x, j.y, j.z).multiply(R.makeRotationFromQuaternion(q)).multiply(R.makeTranslation(-j.x, -j.y, -j.z)); W[b].multiplyMatrices(W[bones[b].up], M); } B.forEach((m, i) => m.copy(W[i]));
    }

    /* the empty island on its fingertip. `wave` 0: it turns there like a ball; 1: the hand opens and it floats */
    const isle = F.make.yours(), tip = V(0, 0, 0), goal = JSON.parse(JSON.stringify(POSE.open)), S = .44; hand.add(isle.group); isle.group.scale.setScalar(S); let open = 0, plan = null; isle.group.traverse((m) => { if (m.isLineSegments) plan = m.material; });
    return {
      group: hand, plan,
      tick(t, dt, wave = 0) {
        open += (wave - open) * Math.min(1, dt * 6 || 1); const w = 1 - open;
        for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) goal[f][k] = POSE.point[f][k] * w * (f ? .86 + Math.sin(t * 1.1 - f) * .05 : 1) + (POSE.open[f][k] + Math.max(0, Math.sin(t * 4 - f * .75)) * .3) * open;
        goal[4] = POSE.point[4] * w + POSE.open[4] * open; for (let k = 0; k < 3; k++) goal[5][k] = -.12 * w + POSE.open[5][k] * open;
        const k = dt ? 1 - Math.exp(-dt * 10) : 1; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) now[i][j] += (goal[i][j] - now[i][j]) * k; now[4] += (goal[4] - now[4]) * k; for (let j = 0; j < 3; j++) now[5][j] += (goal[5][j] - now[5][j]) * k; bend(t);
        tip.copy(bones[3].b).applyMatrix4(W[3]); isle.group.position.set(tip.x * w + .05, Math.max(tip.y, 4.3) + 1.16 + open * .35 + Math.sin(t * 1.4) * .04 * (1 + open * 2), tip.z * w); isle.group.rotation.set(.24, t * .55, 0, 'XYZ'); isle.tick(t);
      },
    };
  }
  return { astronaut, column, hand };
})();
