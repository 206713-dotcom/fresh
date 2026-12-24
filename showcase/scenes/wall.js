// Fresh Showcase · the endless wall: every poster over and over, in a wall that goes on for ever in every direction and bulges a little like a lens.
// A mouse drags it any way; a finger that starts sideways does too, and one that goes up or down scrolls the page and the wall with it. A tap opens one.
window.FreshScenes.wall = async (kit) => {
  const { T, L, I, clamp } = kit, N = L.length, W = 2.4, H = 3, GAP = .2, SX = W + GAP, SY = H + GAP, D = 15, BEND = .021, MAX = 90;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80); scene.add(kit.ground('#070f0e', '#0d1c18'));
  const cw = kit.small ? 224 : 320, ch = cw * 1.25, art = kit.sheet(L, cw, ch, 8, (g, b, w, h, img) => { const s = w / 320; kit.sky(g, b, w, h); if (img) g.drawImage(img, 0, 0, w, h); g.fillStyle = '#f6efd8'; g.textBaseline = 'alphabetic'; const words = b.name.split(' '), lines = []; let f = 44; g.font = `700 ${f * s}px "Bodoni Moda", Georgia, serif`; while (Math.max(...words.map((x) => g.measureText(x).width)) > w - 40 * s) g.font = `700 ${--f * s}px "Bodoni Moda", Georgia, serif`; for (const x of words) { const l = lines[lines.length - 1]; if (l && g.measureText(l + ' ' + x).width < w - 40 * s) lines[lines.length - 1] = l + ' ' + x; else lines.push(x); } lines.forEach((l, i) => g.fillText(l, 20 * s, (24 + f * .78 + i * f * .98) * s)); }, kit.poster);
  const sheet = new T.PlaneGeometry(1, 1, 8, 8), geo = new T.InstancedBufferGeometry(); geo.index = sheet.index; geo.setAttribute('position', sheet.attributes.position); geo.setAttribute('uv', sheet.attributes.uv); const at = new T.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); at.setUsage(T.DynamicDrawUsage); geo.setAttribute('at', at);
  const u = { map: { value: art.tex }, v: { value: new T.Vector2() }, edge: { value: new T.Vector4() }, open: { value: 0 }, dim: { value: 0 } };
  const wall = new T.Mesh(geo, new T.ShaderMaterial({ alphaToCoverage: true, uniforms: u, vertexShader: `
attribute vec4 at;uniform vec2 v;varying vec2 vU;varying float vK,vH,vR;void main(){vU=uv;vK=at.z;vH=at.w;vec3 p=vec3(at.xy+position.xy*vec2(${W},${H})*(1.+.1*at.w),0.);float r=dot(p.xy,p.xy);vR=r;p.z=-r*${BEND}+at.w*.5-length(v)*r*.004;p.xy-=v*(1.-min(1.,r*.012))*.35;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`, fragmentShader: `
uniform sampler2D map;uniform vec4 edge;uniform float open,dim;varying vec2 vU;varying float vK,vH,vR;void main(){vec2 q=abs(vU-.5)*vec2(${W},${H}),b=vec2(${W},${H})*.5-.17;float d=length(max(q-b,0.))-.17,al=clamp(.5-d/max(fwidth(d),.0005),0.,1.);if(al<=0.)discard;
float id=floor(vK+.5);vec2 g=vec2(mod(id,8.),floor(id/8.+.001)),e=vec2(vU.x,1.-vU.y)*vec2(.994,.995)+.0025;vec3 k=texture2D(map,(g+e)/vec2(8.,${art.down}.)).rgb;k*=(1.-.45*smoothstep(12.,75.,vR))*(1.-dim*.55*(1.-vH));k=mix(k,vec3(.89,.93,.7),smoothstep(-.05,-.03,d)*vH);
float s=edge.w>.5?gl_FragCoord.y:gl_FragCoord.x,f=mix(smoothstep(edge.x,edge.y,s),1.,open);gl_FragColor=vec4(mix(vec3(.036,.072,.063),k,f),al);}` })); wall.frustumCulled = false; scene.add(wall);

  const mod = (a) => ((a % N) + N) % N, glow = new Map(); let ox = 0, oy = 0, vx = 0, vy = 0, from = null, k = 60, vw = 10, vh = 8, lastp = 0, hot = null, out = 0, lx = 0, ly = 0; const v = new T.Vector3();
  const which = (c, r) => mod(c * 13 + r * 5);
  const stag = (c) => (((c % 2) + 2) % 2 ? SY / 2 : 0), put = (c, r) => [c * SX - ox, r * SY - oy + stag(c)];
  const hit = (ray) => { let z = 0, x, y; for (let i = 0; i < 4; i++) { const s = (z - ray.origin.z) / ray.direction.z; x = ray.origin.x + ray.direction.x * s; y = ray.origin.y + ray.direction.y * s; z = -(x * x + y * y) * BEND; } const c = Math.round((x + ox) / SX), r = Math.round((y + oy - stag(c)) / SY), [a, b] = put(c, r); return Math.abs(x - a) < W / 2 && Math.abs(y - b) < H / 2 ? [c, r] : null; };
  const hero = document.getElementById('sky'), grab = (on) => hero.classList.toggle('is-grab', on); let timer = 0;
  return {
    scene, camera,
    size() { const w = kit.st.w, h = kit.st.h, r = kit.st.R.getPixelRatio(); vw = kit.free.tall ? (w < 500 ? 5.9 : 8.6) : Math.max(12.6, 7.6 * w / h); k = w / vw; vh = h / k; camera.aspect = w / h; camera.fov = 2 * Math.atan(vh / 2 / D) * 180 / Math.PI; camera.clearViewOffset(); camera.updateProjectionMatrix(); u.edge.value.set(...(kit.free.tall ? [(h - kit.free.y * .86) * r, (h - kit.free.y * 1.1 - 40) * r, 0, 1] : [kit.free.x * .9 * r, kit.free.x * 1.22 * r, 0, 0])); },
    enter(d) { vx = d * 1.5; vy = 0; grab(false); },
    press() { from = [ox, oy]; vx = vy = 0; }, turn(d) { vx += d * 7; },
    let(h) { from = null; if (h.far) { vx = clamp(-I.vx * vw, -26, 26); vy = clamp(-I.vy * vh, -26, 26); } clearTimeout(timer); timer = setTimeout(() => grab(false), 1100); },
    tap() { const t = hit(kit.aim(camera)); return t ? which(...t) : -1; },
    frame(p, t, dt) {
      const h = I.held, was = [ox, oy], run = (p - lastp) * 1.5 * vh; lastp = p; if (Math.abs(run) < vh) oy -= run;
      if (h && from) { if (h.far) { ox = from[0] - h.dx / k; oy = from[1] + h.dy / k; if (!hero.classList.contains('is-grab')) { clearTimeout(timer); grab(true); } } } else { ox += vx * dt; oy += vy * dt; vx *= Math.exp(-dt * 2.1); vy *= Math.exp(-dt * 2.1); if (!I.over) { ox += dt * .22; oy -= dt * .1; } }
      const g = Math.min(1, dt * 8), s = dt || 1; u.v.value.x += (clamp((ox - was[0]) / s, -30, 30) * .035 - u.v.value.x) * g; u.v.value.y += (clamp((oy - was[1]) / s, -30, 30) * .035 - u.v.value.y) * g;
      out += ((h && h.far ? 1 : hero.classList.contains('is-grab') ? 1 : 0) - out) * Math.min(1, dt * 5); u.open.value = out;
      lx += ((I.over ? I.x : 0) - lx) * Math.min(1, dt * 2); ly += ((I.over ? I.y : 0) - ly) * Math.min(1, dt * 2); camera.position.set(lx * .5, ly * .35, D); camera.lookAt(lx * .2, ly * .12, 0); camera.updateMatrixWorld();
      const clear = !kit.free.tall && (I.x + 1) / 2 * kit.st.w < kit.free.x * .9 && out < .5; hot = I.over && !h && !kit.touch && !clear ? hit(kit.aim(camera)) : null; kit.tag(null); document.getElementById('isles').style.cursor = hot ? 'pointer' : ''; u.dim.value += ((hot ? 1 : 0) - u.dim.value) * Math.min(1, dt * 7);
      const key = hot && hot.join(); if (key && !glow.has(key)) glow.set(key, 0); glow.forEach((a, q) => { const b = a + ((q === key ? 1 : 0) - a) * Math.min(1, dt * 11); if (b < .01 && q !== key) glow.delete(q); else glow.set(q, b); });
      const nx = Math.ceil(vw * .72 / SX) + 1, ny = Math.ceil(vh * .72 / SY) + 1, c0 = Math.round(ox / SX), r0 = Math.round(oy / SY); let n = 0;
      for (let c = c0 - nx; c <= c0 + nx; c++) for (let r = r0 - ny; r <= r0 + ny && n < MAX; r++) { const [x, y] = put(c, r); at.setXYZW(n++, x, y, which(c, r), glow.get(c + ',' + r) || 0); } geo.instanceCount = n; at.needsUpdate = true;
    },
  };
};
