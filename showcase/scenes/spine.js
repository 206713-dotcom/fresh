// Fresh Showcase · Study: a glass spine in flower (cast.js) with the study sites on curved glass panels round it, one of them in front. The step on the page says
// which sites are on it (`show`; on the first step a panel stands for a whole group). Pointing at one in the list turns its panel to the front, and when the list
// changes the whole thing whirls round once. A drag spins it, a tap opens the panel in front.
window.FreshScenes.spine = async (kit) => {
  if (!window.FreshCast) await kit.load(`scenes/cast.js?v=${kit.say.v}`);
  const { T, F, L, I, clamp, hash } = kit, sites = L.filter((b) => b.kind === 'Study sites'), list = [...sites, ...kit.say.groups.map((g) => ({ ...L.find((b) => b.id === g.pic), at: g.id, teaches: g.name }))], SLOTS = 16, W = 4.9, H = 3.5, R = 3.15, TURN = Math.PI * 2 / 2.62, UP = 2.05, TALL = 13;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80), world = new T.Group(); world.rotation.set(.1, 0, -.085, 'ZXY'); scene.add(world);
  const ground = kit.ground(...kit.say.scenes.find((s) => s.id === 'spine').ground, 'vec2 q=(v-spot)*vec2(a,1.);c+=vec3(.42,.6,.36)*.3*exp(-dot(q,q)*4.);'); scene.add(ground); const veil = kit.veil(ground); scene.add(veil);
  const plant = FreshCast.column(kit, TALL), u = plant.u; world.add(plant.group); await kit.rest();

  /* the panels. The sheet has the picture and the name; where it is empty there is glass */
  const cw = kit.small ? 384 : 560, ch = Math.round(cw * H / W), art = kit.sheet(list, cw, ch, 6, (g, b, w, h, img) => { const s = w / 512; g.clearRect(0, 0, w, h); g.save(); g.beginPath(); const x = 16 * s, y = 16 * s, ww = w - 32 * s, hh = h - 90 * s, r = 16 * s; g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + hh, r); g.arcTo(x + ww, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.clip(); kit.sky(g, b, w, h); if (img) kit.cover(g, img, x, y, ww, hh, .055); g.restore(); g.fillStyle = '#f6efd8'; let f = 46; do g.font = `700 ${f * s}px "Bodoni Moda", Georgia, serif`; while (g.measureText(b.teaches || b.name).width > w - 48 * s && --f > 18); g.textBaseline = 'middle'; g.fillText(b.teaches || b.name, 24 * s, h - 38 * s); });
  const sheet = new T.PlaneGeometry(1, 1, 18, 1), geo = new T.InstancedBufferGeometry(); geo.index = sheet.index; geo.setAttribute('position', sheet.attributes.position); geo.setAttribute('uv', sheet.attributes.uv); const at = new T.InstancedBufferAttribute(new Float32Array(SLOTS * 4), 4); at.setUsage(T.DynamicDrawUsage); geo.setAttribute('at', at);
  const panels = new T.Mesh(geo, new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { map: { value: art.tex }, t: u.t }, vertexShader: `
attribute vec4 at;varying vec2 vU;varying float vK,vH,vF;varying vec3 vN,vV;void main(){vU=uv;vK=at.z;vH=at.w;vF=smoothstep(3.7,2.3,abs(at.y));float r=${R}+.35*at.w,a=at.x+position.x*${W}*(1.+.06*at.w)/r;vec3 n=vec3(sin(a),0.,cos(a)),p=n*r;p.y=at.y+position.y*${H}*(1.+.06*at.w);vec4 v=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vV=-v.xyz;gl_Position=projectionMatrix*v;}`, fragmentShader: `
uniform sampler2D map;uniform float t;varying vec2 vU;varying float vK,vH,vF;varying vec3 vN,vV;void main(){vec2 q=abs(vU-.5)*vec2(${W},${H}),b=vec2(${W},${H})*.5-.2;float d=length(max(q-b,0.))-.2,al=clamp(.5-d/max(fwidth(d),.0005),0.,1.);if(al<=0.)discard;
float id=floor(vK+.5);vec2 g=vec2(mod(id,6.),floor(id/6.+.001)),e=vec2(vU.x,1.-vU.y)*vec2(.996,.995)+.002;vec4 m=texture2D(map,(g+e)/vec2(6.,${art.down}.));vec3 n=normalize(vN),v=normalize(vV);float c=dot(n,v);bool front=c>0.;float f=pow(1.-abs(c),2.2);
float gl=smoothstep(.1,.0,abs(fract(vU.x*.55+vU.y*.3+.18*vN.x)-.5)-.03)*.09;vec3 glass=mix(vec3(.035,.12,.1),vec3(.5,.72,.56),f*.7)+gl;vec3 k=front?mix(glass,m.rgb*(.72+.32*smoothstep(0.,.8,c)),m.a):glass*1.5;float o=front?mix(.8,1.,m.a):.2;
float edge=smoothstep(-.055,-.02,d);k=mix(k,mix(vec3(.72,.88,.7),vec3(.95,1.,.8),vH),edge*(front?.95:.3));o=mix(o,1.,edge*(front?.8:.25));gl_FragColor=vec4(k,o*al*vF);}` })); panels.frustumCulled = false; panels.renderOrder = 5; world.add(panels);

  let f = 0, start = 0, hot = null, lx = 0, ly = 0, inn = 0, show = [], turnNo = 0, to = null, last = null, wait = 0; const inv = new T.Matrix4(), o = new T.Vector3(), d = new T.Vector3(), slots = new Map(), where = (k) => [(k - f) * TURN, (f - k) * UP];
  // place k of the spiral holds the next site of the step
  const pick = (k) => show[((k % show.length) + show.length) % show.length], choose = () => { const s = kit.step().show || sites.map((b) => b.id); show = s.map((id) => list.findIndex((b) => (b.at || b.id) === id)); turnNo++; to = null; };
  // the panel a line of sight meets on the near side of the roll
  const hit = (ray) => { inv.copy(world.matrixWorld).invert(); o.copy(ray.origin).applyMatrix4(inv); d.copy(ray.direction).transformDirection(inv); const A = d.x * d.x + d.z * d.z, B = o.x * d.x + o.z * d.z, C = o.x * o.x + o.z * o.z - R * R, q = B * B - A * C; if (q < 0) return null; const s = (-B - Math.sqrt(q)) / A, x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s, a = Math.atan2(x, z); for (const [k, c] of slots) { const [b, h] = where(k), e = a - b, w = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(w) * R < W / 2 && Math.abs(y - h) < H / 2) return c; } return null; };
  return {
    scene, camera, panels,
    size() { const tall = kit.free.tall; kit.fit(camera, tall ? 7.2 : 7.4, tall ? 5.6 : 7.4, 17); veil.size(); },
    enter() { slots.clear(); choose(); f = 0; inn = 1; wait = 0; },
    step() { choose(); to = Math.round(f) + 4; while (to % show.length) to++; wait = 0; },          // on to the first answer of the new list
    press() { start = f; to = null; },
    let(h) { wait = -3; to = Math.round(f + (h.far ? clamp(-I.vx * 1.6, -4, 4) : 0)); },
    tap() { const c = hit(kit.aim(camera)); return c ? kit.say.go(list[c.id].at || list[c.id].id) : -1; },
    frame(p, t, dt) {
      const h = I.held; const hint = kit.hint(); if (hint !== last) { last = hint; if (hint && !h) { const i = show.findIndex((k) => (list[k].at || list[k].id) === hint), n = show.length; if (i >= 0) { let k = Math.round(f); while (((k % n) + n) % n !== i) k++; if (k - f > n / 2) k -= n; to = k; wait = 0; } } }
      // it stands still with one panel in front, and goes on to the next now and then
      if (h) f += (start - h.dx / kit.st.w * 4 - f) * (1 - Math.exp(-dt * 14)); else { if (to === null) to = Math.round(f); if (!hint && (wait += dt) > 4.4) { wait = 0; to++; } const go = (to - f) * (1 - Math.exp(-dt * 3.2)); f += Math.sign(go) * Math.min(Math.abs(go), dt * 9); } inn *= Math.exp(-dt * 1.5); u.t.value = t; u.run.value = f * UP * .5 + t * .07;
      lx += ((I.over ? I.x : 0) - lx) * Math.min(1, dt * 2.4); ly += ((I.over ? I.y : 0) - ly) * Math.min(1, dt * 2.4); camera.position.set(lx * 1.2, .5 + ly * .7, 17 + inn * 9); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); world.updateMatrixWorld(); kit.spot(ground, camera, 0, 0, 0);
      const lo = Math.ceil(f - 5.7), hi = Math.floor(f + 5.7); for (const k of slots.keys()) if (k < lo || k > hi) slots.delete(k);
      for (let k = lo; k <= hi; k++) { let c = slots.get(k); if (!c) slots.set(k, c = { k, id: pick(k), no: turnNo, glow: 0 }); const [a, y] = where(k); c.z = Math.cos(a); if (c.no !== turnNo && (c.z < -.2 || Math.abs(y) > 3.6)) { c.id = pick(k); c.no = turnNo; } }
      const ray = I.over && !h ? kit.aim(camera) : null; hot = ray ? hit(ray) : null; kit.tag(null); kit.st.R.domElement.style.cursor = hot ? 'pointer' : '';
      if (ray) { inv.copy(world.matrixWorld).invert(); o.copy(ray.origin).applyMatrix4(inv); d.copy(ray.direction).transformDirection(inv); const s = -(o.x * d.x + o.z * d.z) / (d.x * d.x + d.z * d.z); u.mouse.value.set(o.x + d.x * s, o.y + d.y * s, o.z + d.z * s); } else u.mouse.value.set(0, 99, 0);
      let n = 0; for (const c of [...slots.values()].sort((a, b) => a.z - b.z)) { const [a, y] = where(c.k); c.glow += ((c === hot ? 1 : 0) - c.glow) * Math.min(1, dt * 10); if (n < SLOTS) at.setXYZW(n++, a, y, c.id, c.glow); } geo.instanceCount = n; at.needsUpdate = true;
    },
  };
};
