// Fresh Showcase · the front page: three doors, Play, Study and Make, and one big thing that grows out of each (cast.js). The doors are drawn here, exactly where
// index.html has its three links, so that what stands in them can reach out over the top edge. The one that is pointed at comes to life.
window.FreshScenes.front = async (kit) => {
  if (!window.FreshCast) await kit.load(`scenes/cast.js?v=${kit.say.v}`);
  const { T, F, st, I, ease, clamp } = kit, $ = (id) => document.getElementById(id), D = 60, H = 20, scene = new T.Scene(), camera = new T.PerspectiveCamera(2 * Math.atan(H / 2 / D) * 180 / Math.PI, 1, 5, 120); camera.position.z = D;
  const man = FreshCast.astronaut(kit); await kit.rest(); const col = FreshCast.column(kit, 7, .95); await kit.rest(); const hand = await FreshCast.hand(kit);
  // the book that the spine grows out of
  const book = F.part((k) => { for (const s of [-1, 1]) { k.box(1.75, .1, 2.3, '#e8795a', s * .86, 0, 0, { rz: s * .13 }); for (let i = 0; i < 4; i++) k.box(1.62 - i * .05, .07, 2.12, i % 2 ? '#efe6c8' : '#fbf5e2', s * (.82 - i * .012), .1 + i * .07, 0, { rz: s * (.13 + i * .035) }); for (let i = 0; i < 5; i++) k.box(1.1, .012, .06, '#b9b08f', s * .9, .44, -.7 + i * .32, { rz: s * .24 }); } }); book.rotation.x = .42; book.position.y = -3.35; const plant = new T.Group(); plant.add(col.group, book);
  // tall, wide: how big each one is; up: how far its middle is above its foot
  const DOORS = [
    { id: 'play', low: '#f2ae74', high: '#fcd9ae', at: man.group, tall: 5.1, wide: 3.3, up: 2.5 },
    { id: 'study', low: '#23594a', high: '#3f8c6e', at: plant, tall: 7, wide: 3.7, up: 3.6 },
    { id: 'make', low: '#d3e092', high: '#f1f7cd', at: hand.group, tall: 7.2, wide: 4.7, up: .95 },
  ].map((d, i) => ({ ...d, i, hold: new T.Group(), hot: 0, x: 0, y: 0, s: 1, foot: 0, box: new T.Vector4(), c0: new T.Color(d.low), c1: new T.Color(d.high) }));
  scene.add(new T.HemisphereLight('#fffdf2', '#b9ae8c', .84)); const sun = new T.DirectionalLight('#fff0d4', .52); sun.position.set(-4, 8, 9); scene.add(sun);

  /* the ground with the three doors, and in front of each thing the same picture once more, from the line where it comes out */
  const u = { res: { value: new T.Vector2(1, 1) }, door: { value: DOORS.map((d) => d.box) }, c0: { value: DOORS.map((d) => d.c0) }, c1: { value: DOORS.map((d) => d.c1) }, hot: { value: [0, 0, 0] }, rad: { value: 34 } }, look = kit.say.scenes[0].ground.map((c) => { const v = new T.Color(c); return `vec3(${v.r.toFixed(4)},${v.g.toFixed(4)},${v.b.toFixed(4)})`; });
  const BASE = `uniform vec2 res;uniform vec4 door[3];uniform vec3 c0[3],c1[3];uniform float hot[3],rad;varying vec2 v;${kit.NOISE}
float box(vec2 p,vec4 b){vec2 q=abs(p-b.xy)-b.zw+rad;return length(max(q,0.))+min(max(q.x,q.y),0.)-rad;}
vec3 base(vec2 p){vec3 c=mix(${look[0]},${look[1]},smoothstep(0.,1.,v.y));for(int i=0;i<3;i++){vec4 b=door[i];float d=box(p,b);c*=1.-.3*exp(-max(d,0.)*.045)*step(0.,d)*smoothstep(b.y-b.w,b.y+b.w,p.y);float a=clamp(.5-d,0.,1.);if(a>0.){vec2 q=(p-b.xy)/b.zw;vec3 k=mix(c1[i],c0[i],smoothstep(-1.,1.,q.y));vec2 g=(p-b.xy+vec2(0.,b.w*.25))/max(b.z,b.w*.7);k+=(c1[i]*.35+.06)*exp(-dot(g,g)*2.6)*(.55+.6*hot[i]);c=mix(c,k,a);}}return c;}`, VERT = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', quad = (body, order, o = {}) => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, vertexShader: VERT, fragmentShader: BASE + body, uniforms: { ...u, ...o } })); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  quad('void main(){vec2 p=vec2(v.x,1.-v.y)*res;gl_FragColor=vec4(base(p)+grain(),1.);}', -10);
  for (const d of DOORS) {
    d.line = { value: new T.Vector4() }; quad('uniform vec4 line;void main(){vec2 p=vec2(v.x,1.-v.y)*res;if(p.y<line.x||p.x<line.z||p.x>line.w)discard;gl_FragColor=vec4(base(p)+grain(),smoothstep(line.x,line.y,p.y));}', 10 * d.i + 8, { line: d.line });
    d.hold.add(d.at); scene.add(d.hold);
  }
  // everything is drawn from the first door to the last, so that each thing stays behind its own line and in front of the door above
  const dress = () => { for (const d of DOORS) d.hold.traverse((m) => { if (!m.isMesh) return; m.renderOrder = 10 * d.i + (m.material.fragmentShader && m.material.fragmentShader.includes('.3+.62*f') ? 1 : 0); m.material.transparent = true; }); };

  let born = 0, lx = 0, ly = 0, px = 1, bands = false;
  return {
    scene, camera, own: true, doors: DOORS,          // doors: for pages.mjs, which draws their still pictures
    enter() { DOORS[2].hold.add(hand.group); hand.plan.color.set('#e4eeb2'); hand.group.position.set(0, 0, 0); hand.group.rotation.set(0, 0, 0); hand.group.scale.setScalar(1); dress(); born = 0; },
    size(w, h) {
      const a0 = $('sky').getBoundingClientRect(), links = [...document.querySelectorAll('.sc-door a')]; if (links.length < 3) return; px = H / h; camera.aspect = w / h; camera.updateProjectionMatrix(); u.res.value.set(w, h);
      bands = links[1].getBoundingClientRect().top > links[0].getBoundingClientRect().top + 20; u.rad.value = parseFloat(getComputedStyle(links[0]).borderTopLeftRadius) || 34;
      links.forEach((a, i) => {
        const r = a.getBoundingClientRect(), d = DOORS[i], x = r.left - a0.left, y = r.top - a0.top, words = a.querySelector('span').getBoundingClientRect(); d.rect = [x + r.width / 2, y + r.height / 2, r.width / 2, r.height / 2]; d.z = i * 9;
        // in a column the thing stands above the words; in a band it stands beside them and goes on below the edge
        const top = y - (bands ? 13 : Math.min(58, r.height * .13)), foot = bands ? y + r.height : words.top - a0.top - 4, tall = foot - top, k = bands ? Math.min(tall / d.tall * (i ? 1.12 : 1.3), r.width * .4 / d.wide) : Math.min(tall / d.tall, r.width * 1.02 / d.wide);
        d.px = bands ? x + r.width - Math.max(r.width * .24, 84) : x + r.width / 2; d.py = bands ? top + d.tall * k : top + (tall + d.tall * k) / 2; d.k = k; d.line.value.set(foot - (bands ? 1 : 34), foot + (bands ? 0 : 6), d.px - d.wide * k, d.px + d.wide * k); d.w = w; d.h = h;
      });
    },
    tap() { return -1; },
    frame(p, t, dt) {
      if (!DOORS[0].rect) return; born += dt || 9; lx += ((I.over ? I.x : 0) - lx) * Math.min(1, dt * 3); ly += ((I.over ? I.y : 0) - ly) * Math.min(1, dt * 3);
      // what is pointed at moves; and every few seconds one of them does it by itself, to say hello
      const want = kit.hint(), turn = Math.floor((born - 1.1) / 3.4), self = !want && born > 1.1 && (born - 1.1) % 3.4 < 1.9 && (turn < 3 || turn % 4 === 3) ? (turn < 3 ? turn : Math.floor(turn / 4) % 3) : -1;
      for (const d of DOORS) {
        d.hot += ((want === d.id ? 1 : 0) - d.hot) * Math.min(1, dt * 9); const on = Math.max(want === d.id ? 1 : 0, self === d.i ? 1 : 0), e = clamp((born - .1 - d.i * .13) / .95), rise = 1 - Math.pow(1 - e, 3) * Math.cos(e * 4.2), lift = -7 * d.hot, near = (D - d.z) / D, S = d.k * px * near;
        d.box.set(d.rect[0], d.rect[1] + lift, d.rect[2], d.rect[3]); u.hot.value[d.i] = d.hot; d.line.value.y = d.line.value.x + (bands ? 1 : 40);
        const s = S * (1 + .06 * d.hot), X = (d.px - d.w / 2) * px * near, foot = (d.h / 2 - d.py - lift) * px * near - (1 - rise) * d.tall * S * 1.05; d.hold.position.set(X, foot + d.up * s, d.z); d.hold.scale.setScalar(s);
        const seen = clamp(lx - (d.px / d.w * 2 - 1), -1, 1);
        if (d.i === 0) { man.tick(t, dt, on, [seen, ly]); man.group.rotation.set(0, -.22 + seen * .35 + Math.sin(t * .4) * .1, .05 + Math.sin(t * .5) * .04); }
        else if (d.i === 1) { col.u.t.value = t; col.u.run.value += dt * (.16 + on * 1.5); col.group.rotation.y += dt * (.12 + on * .9); book.rotation.y = seen * .2; plant.rotation.y = seen * .2; col.u.mouse.value.set(0, on ? 0 : 99, on ? .5 : 0); }
        else { hand.tick(t, dt, on); hand.group.rotation.set(.04 - ly * .05, -.16 + seen * .3, Math.sin(t * .6) * .03); }
      }
    },
  };
};
