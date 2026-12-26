// Fresh Showcase · the spiral: the study sites on big curved glass panels, winding round a glass spine that flowers as it passes. It has no end: panels and
// bones go round and round past the screen, so there are never many. The step on the page says which sites are on it (`show`); when that changes the spiral
// whirls round once, and each panel changes its picture behind the spine, where nobody sees it. A drag spins it, a tap opens the panel.
window.FreshScenes.spine = async (kit) => {
  const { T, F, L, I, clamp, hash } = kit, list = L.filter((b) => b.kind === 'Study sites'), N = list.length, SLOTS = 16, W = 4.1, H = 2.95, R = 3.5, TURN = Math.PI * 2 / 4.35, UP = 1.32, TALL = 13;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80), world = new T.Group(); world.rotation.set(.1, 0, -.085, 'ZXY'); scene.add(world);
  const ground = kit.ground('#0c2620', '#1f5241', 'vec2 q=(v-spot)*vec2(a,1.);float s=q.x+q.y*.32;c+=vec3(.2,.3,.16)*(.5+.5*sin(s*9.+t*.12))*(.5+.5*sin(s*23.-t*.17))*.24*smoothstep(-.2,1.,v.y);c+=vec3(.5,.58,.34)*.34*exp(-dot(q,q)*6.);'); scene.add(ground);
  const SUN = 'vec3(-.42,.62,.66)', wave = 'vec2 way(float y){return vec2(sin(y*.62)*.24,cos(y*.5)*.2);}';

  /* the bones: glass, so only their edges shine */
  const bone = (() => { const k = F.kit(); k.lathe([[0, -.21], [.3, -.21], [.42, -.15], [.36, 0], [.42, .15], [.3, .21], [0, .21]], '#fff', 0, 0, 0, { n: 14 }); for (const a of [0, 2.2, -2.2]) { k.cyl(.05, .14, .52, '#fff', Math.sin(a) * .56, -.26, Math.cos(a) * .56, { n: 7, rx: Math.cos(a) * 1.35, rz: -Math.sin(a) * 1.35 }); k.ball(.1, '#fff', Math.sin(a) * .83, .06, Math.cos(a) * .83, { d: 1 }); } return k.done().children[0].geometry; })();
  const many = (g, count, fill, sizes) => { const m = new T.InstancedBufferGeometry(); for (const k of Object.keys(g.attributes)) m.setAttribute(k, g.attributes[k]); if (g.index) m.index = g.index; for (const [k, n] of Object.entries(sizes)) { const a = new Float32Array(count * n); for (let i = 0; i < count; i++) a.set(fill[k](i), i * n); m.setAttribute(k, new T.InstancedBufferAttribute(a, n)); } m.instanceCount = count; return m; };
  const u = { t: { value: 0 }, run: { value: 0 }, mouse: { value: new T.Vector3(0, 99, 0) } }, BONES = 22, FLOWERS = kit.small ? 72 : 104, LEAVES = kit.small ? 56 : 84;
  const spine = new T.Mesh(many(bone, BONES, { n: (i) => [i / BONES] }, { n: 1 }), new T.ShaderMaterial({ transparent: true, uniforms: u, vertexShader: `
attribute float n;uniform float t,run;varying vec3 vN,vV;varying float vY;${wave}
void main(){float y=mod(n*${TALL}.+run,${TALL}.)-${TALL / 2};float a=n*${BONES}.*.42+run*.0;vec3 p=position,m=normal;float c=cos(a),s=sin(a);p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)*1.12;m=vec3(m.x*c+m.z*s,m.y,m.z*c-m.x*s);p.y+=y;p.xz+=way(y-run);vY=y;vec4 v=modelViewMatrix*vec4(p,1.);vN=normalMatrix*m;vV=-v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
varying vec3 vN,vV;varying float vY;void main(){vec3 n=normalize(vN),v=normalize(vV);float f=pow(1.-abs(dot(n,v)),1.7),s=pow(max(0.,dot(n,normalize(v+${SUN}))),34.),s2=pow(max(0.,dot(n,normalize(v+vec3(.7,-.2,.5)))),14.);
vec3 k=mix(vec3(.16,.36,.29),vec3(.93,1.,.82),f)+vec3(1.,.97,.86)*s+vec3(.96,.72,.5)*s2*.35;gl_FragColor=vec4(k,.3+.62*f+s*.6);}` })); spine.frustumCulled = false; world.add(spine);

  /* the flowers: petals that open when they come up the screen, and wider near the mouse */
  const petal = (n, wide, dip) => { const p = [], uv = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), at = (r, w, z, b) => { p.push(c * r - s * w, s * r + c * w, z); uv.push(b, a); }, tri = (...q) => q.forEach((v) => at(...v)), A = [.1, 0, 0, 0], B = [.52, -wide, dip, .5], C = [.52, wide, dip, .5], M = [.55, 0, dip * .35, .55], E = [1, 0, dip * .8, 1], D = [.86, -wide * .72, dip * 1.3, .85], G = [.86, wide * .72, dip * 1.3, .85]; tri(A, B, M); tri(A, M, C); tri(B, D, M); tri(M, D, E); tri(M, E, G); tri(M, G, C); }
    const m = 7; for (let i = 0; i < m; i++) { const a = i / m * 6.2832, b = (i + 1) / m * 6.2832; p.push(0, 0, .2, Math.cos(a) * .17, Math.sin(a) * .17, .08, Math.cos(b) * .17, Math.sin(b) * .17, .08); uv.push(-1, 0, -1, 0, -1, 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); return g; };
  const TINT = ['#f6bb83', '#ee8f6b', '#f6efd8', '#e4eeb2', '#f2a08c', '#ffd9a8'].map((c) => new T.Color(c)), place = (i, all) => { const n = hash(i + .3), a = i * 2.399 + hash(i) * .7; const y = (i + hash(i + 40) * .8) / all; return [(y + Math.sin(y * 6.2832 * 5) * .028 + 1) % 1, a, .36 + n * .5, .34 + hash(i + 8) * .42]; };
  const bloom = { uniforms: u, side: T.DoubleSide, vertexShader: `
attribute vec4 n;attribute vec3 tint;uniform float t,run;uniform vec3 mouse;varying vec3 vC,vP;${wave}
void main(){float y=mod(n.x*${TALL}.+run,${TALL}.)-${TALL / 2};vec3 o=vec3(cos(n.y)*n.z,y,sin(n.y)*n.z);o.xz+=way(y-run);float near=exp(-dot(o-mouse,o-mouse)*.55),open=smoothstep(-5.6,-2.2,y+sin(n.y*9.)*.8)*(.78+.12*sin(t*.8+n.y*5.))+near*.35;
vec3 p=position;float b=max(uv.x,0.),l=length(p.xy);float up=(1.-open)*1.35*step(0.,uv.x);p=vec3(p.xy*mix(1.,cos(up),b),p.z+l*sin(up)*b);p*=n.w*(.35+.65*open)*(1.+near*.45);
float w=sin(t*1.1+n.y*7.)*.12;vec3 d=normalize(vec3(cos(n.y),.35+w,sin(n.y))),r=normalize(cross(vec3(0.,1.,0.),d)),q=cross(d,r);p=o+r*p.x+q*p.y+d*(p.z+.06);
vC=uv.x<0.?vec3(.98,.82,.42):mix(tint*.72,mix(tint,vec3(1.),.22),b);vec4 v=modelViewMatrix*vec4(p,1.);vP=v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
varying vec3 vC,vP;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.z<0.)n=-n;float l=max(0.,dot(n,normalize(${SUN})));gl_FragColor=vec4(vC*(.5+.62*l),1.);}` };
  const flowers = new T.Mesh(many(petal(6, .3, .16), FLOWERS, { n: (i) => place(i, FLOWERS), tint: (i) => TINT[Math.floor(hash(i + 3) * 6)].toArray() }, { n: 4, tint: 3 }), new T.ShaderMaterial(bloom));
  const leafs = new T.Mesh(many((() => { const g = petal(2, .26, .1), k = 36; const c = new T.BufferGeometry(); c.setAttribute('position', new T.BufferAttribute(g.attributes.position.array.slice(0, k * 3), 3)); c.setAttribute('uv', new T.BufferAttribute(g.attributes.uv.array.slice(0, k * 2), 2)); return c; })(), LEAVES, { n: (i) => { const q = place(i + 500, LEAVES); return [((i + .5) / LEAVES) % 1, q[1], q[2] * .8, .62 + q[3] * .5]; }, tint: (i) => new T.Color(['#5f9a63', '#3f7a55', '#86b06a'][i % 3]).toArray() }, { n: 4, tint: 3 }), flowers.material); flowers.frustumCulled = leafs.frustumCulled = false; world.add(leafs, flowers);

  /* the panels. The sheet has the picture and the name; where it is empty there is glass */
  const cw = kit.small ? 384 : 512, ch = Math.round(cw * H / W), art = kit.sheet(list, cw, ch, 5, (g, b, w, h, img) => { const s = w / 512; g.clearRect(0, 0, w, h); g.save(); g.beginPath(); const x = 16 * s, y = 16 * s, ww = w - 32 * s, hh = h - 90 * s, r = 16 * s; g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + hh, r); g.arcTo(x + ww, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.clip(); kit.sky(g, b, w, h); if (img) kit.cover(g, img, x, y, ww, hh, .055); g.restore(); g.fillStyle = '#f6efd8'; let f = 46; do g.font = `700 ${f * s}px "Bodoni Moda", Georgia, serif`; while (g.measureText(b.teaches || b.name).width > w - 48 * s && --f > 18); g.textBaseline = 'middle'; g.fillText(b.teaches || b.name, 24 * s, h - 38 * s); });
  const sheet = new T.PlaneGeometry(1, 1, 18, 1), geo = new T.InstancedBufferGeometry(); geo.index = sheet.index; geo.setAttribute('position', sheet.attributes.position); geo.setAttribute('uv', sheet.attributes.uv); const at = new T.InstancedBufferAttribute(new Float32Array(SLOTS * 4), 4); at.setUsage(T.DynamicDrawUsage); geo.setAttribute('at', at);
  const panels = new T.Mesh(geo, new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { map: { value: art.tex }, t: u.t }, vertexShader: `
attribute vec4 at;varying vec2 vU;varying float vK,vH,vF;varying vec3 vN,vV;void main(){vU=uv;vK=at.z;vH=at.w;float r=${R}+.35*at.w,a=at.x+position.x*${W}*(1.+.06*at.w)/r;vec3 n=vec3(sin(a),0.,cos(a)),p=n*r;p.y=at.y+position.y*${H}*(1.+.06*at.w);vec4 v=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vV=-v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
uniform sampler2D map;uniform float t;varying vec2 vU;varying float vK,vH;varying vec3 vN,vV;void main(){vec2 q=abs(vU-.5)*vec2(${W},${H}),b=vec2(${W},${H})*.5-.2;float d=length(max(q-b,0.))-.2,al=clamp(.5-d/max(fwidth(d),.0005),0.,1.);if(al<=0.)discard;
float id=floor(vK+.5);vec2 g=vec2(mod(id,5.),floor(id/5.+.001)),e=vec2(vU.x,1.-vU.y)*vec2(.996,.995)+.002;vec4 m=texture2D(map,(g+e)/vec2(5.,${art.down}.));vec3 n=normalize(vN),v=normalize(vV);float c=dot(n,v);bool front=c>0.;float f=pow(1.-abs(c),2.2);
float gl=smoothstep(.1,.0,abs(fract(vU.x*.55+vU.y*.3+.18*vN.x)-.5)-.03)*.09;vec3 glass=mix(vec3(.035,.12,.1),vec3(.5,.72,.56),f*.7)+gl;vec3 k=front?mix(glass,m.rgb*(.62+.42*smoothstep(0.,.8,c))*(1.+.12*vH),m.a):mix(glass*.8,m.rgb*.3+vec3(.02,.06,.05),m.a);float o=front?mix(.62,1.,m.a):mix(.4,.72,m.a);
float edge=smoothstep(-.055,-.02,d);k=mix(k,mix(vec3(.72,.88,.7),vec3(.95,1.,.8),vH),edge*(front?.95:.45));o=mix(o,1.,edge*.8);gl_FragColor=vec4(k,o*al);}` })); panels.frustumCulled = false; panels.renderOrder = 5; world.add(panels);

  const veil = kit.veil('#1a4738'); scene.add(veil);
  let f = 0, sv = 0, start = 0, hot = null, lx = 0, ly = 0, inn = 0, show = [], turnNo = 0; const inv = new T.Matrix4(), o = new T.Vector3(), d = new T.Vector3(), slots = new Map(), where = (k) => [(k - f) * TURN, (f - k) * UP];
  // place k of the spiral holds the next site of the step. (four of them would stand in columns, so every fourth place skips one)
  const pick = (k) => { const n = show.length, m = (v) => ((v % n) + n) % n; return show[m(k + (n === 4 ? Math.floor(k / 4) : 0))]; }, choose = () => { const s = kit.step().show || list.map((b) => b.id); show = s.map((id) => list.findIndex((b) => b.id === id)); turnNo++; };
  // the panel a line of sight meets on the near side of the roll
  const hit = (ray) => { inv.copy(world.matrixWorld).invert(); o.copy(ray.origin).applyMatrix4(inv); d.copy(ray.direction).transformDirection(inv); const A = d.x * d.x + d.z * d.z, B = o.x * d.x + o.z * d.z, C = o.x * o.x + o.z * o.z - R * R, q = B * B - A * C; if (q < 0) return null; const s = (-B - Math.sqrt(q)) / A, x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s, a = Math.atan2(x, z); for (const [k, c] of slots) { const [b, h] = where(k), e = a - b, w = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(w) * R < W / 2 && Math.abs(y - h) < H / 2) return c; } return null; };
  return {
    scene, camera,
    size() { const tall = kit.free.tall; kit.fit(camera, tall ? 8.2 : 8.9, tall ? 7.2 : 8, 17); veil.fit(); },
    enter() { slots.clear(); choose(); inn = 1; sv = 7; },
    step() { choose(); sv = 15; },
    press() { start = f; sv = 0; },
    let(h) { if (h.far) sv = clamp(-I.vx * 6, -14, 14); },
    tap() { const c = hit(kit.aim(camera)); return c ? L.indexOf(list[c.id]) : -1; },
    frame(p, t, dt) {
      const h = I.held; if (h) f += (start - h.dx / kit.st.w * 6 - f) * (1 - Math.exp(-dt * 14)); else { f += (sv + .3) * dt; sv *= Math.exp(-dt * 2.4); } inn *= Math.exp(-dt * 1.5); u.t.value = t; u.run.value = f * UP + t * .05;
      lx += ((I.over ? I.x : 0) - lx) * Math.min(1, dt * 2.4); ly += ((I.over ? I.y : 0) - ly) * Math.min(1, dt * 2.4); camera.position.set(lx * 1.2, .5 + ly * .7, 17 + inn * 9); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); world.updateMatrixWorld(); kit.spot(ground, camera, 0, 0, 0);
      const lo = Math.ceil(f - 5.7), hi = Math.floor(f + 5.7); for (const k of slots.keys()) if (k < lo || k > hi) slots.delete(k);
      for (let k = lo; k <= hi; k++) { let c = slots.get(k); if (!c) slots.set(k, c = { k, id: pick(k), no: turnNo, glow: 0 }); const [a, y] = where(k); c.z = Math.cos(a); if (c.no !== turnNo && (c.z < -.35 || Math.abs(y) > 5.6)) { c.id = pick(k); c.no = turnNo; } }
      const ray = I.over && !h ? kit.aim(camera) : null; hot = ray ? hit(ray) : null; kit.tag(hot ? list[hot.id].teaches || list[hot.id].name : null);
      if (ray) { inv.copy(world.matrixWorld).invert(); o.copy(ray.origin).applyMatrix4(inv); d.copy(ray.direction).transformDirection(inv); const s = -(o.x * d.x + o.z * d.z) / (d.x * d.x + d.z * d.z); u.mouse.value.set(o.x + d.x * s, o.y + d.y * s, o.z + d.z * s); } else u.mouse.value.set(0, 99, 0);
      let n = 0; for (const c of [...slots.values()].sort((a, b) => a.z - b.z)) { const [a, y] = where(c.k); c.glow += ((c === hot ? 1 : 0) - c.glow) * Math.min(1, dt * 10); if (n < SLOTS) at.setXYZW(n++, a, y, c.id, c.glow); } geo.instanceCount = n; at.needsUpdate = true;
    },
  };
};
