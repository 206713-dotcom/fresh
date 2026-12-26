// Fresh Showcase · the hologram: a build's island as a cloud of glowing dust over a projector. The mouse or a finger blows it away and it comes back.
// Four builds stand like this (DUST in showcase.js); from one to another the same dust moves over. Every speck knows its place in both, and the graphics
// card works out where it is on the way. Scrolling down blows it away, on the way to How we made it.
window.FreshScenes.dust = async (kit) => {
  const { T, F, L, I, ease, clamp } = kit, MANY = kit.small ? 26000 : kit.touch ? 42000 : 64000;
  const LIST = ['since-1958', 'celestial-atlas', 'krillion', 'practical'].map((id) => L.findIndex((b) => b.id === id)).filter((i) => i >= 0), n = LIST.length, now = () => Math.max(0, LIST.indexOf(kit.step().build));
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80), world = new T.Group(); scene.add(world);
  const ground = kit.ground('#071310', '#0f2f27', 'vec2 q=(v-spot)*vec2(a,1.);float l=length(q*vec2(1.,1.25));c+=vec3(.42,.52,.24)*.42*exp(-l*l*7.);c+=vec3(.9,.95,.6)*.1*exp(-abs(q.y+.27)*22.)*exp(-q.x*q.x*5.);c*=1.-.35*smoothstep(.4,1.2,l);'); scene.add(ground);

  /* an island as specks on its surface: more on what stands on it than on the ground, none on the rock below */
  const kept = [];
  async function specks(k) {
    const b = L[LIST[k]], m = F.make[b.isle](); m.tick(b.pose || 3.2); m.group.updateMatrixWorld(true);
    const tris = [], a = new T.Vector3(), e = new T.Vector3(), f = new T.Vector3(), x = new T.Vector3(); let sum = 0;
    const all = []; m.group.traverse((o) => { if (!o.isMesh || o.material.isShaderMaterial || !o.material.color) return; for (let q = o; q; q = q.parent) if (!q.visible) return; all.push(o); });
    for (const o of all) { const g = o.geometry, p = g.attributes.position, c = o.material.vertexColors && g.attributes.color, col = o.material.color, ix = g.index, N = ix ? ix.count : p.count;
      for (let i = 0; i < N; i += 3) { if (i % 900 === 0) await kit.rest(); const j = ix ? [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)] : [i, i + 1, i + 2]; a.fromBufferAttribute(p, j[0]).applyMatrix4(o.matrixWorld); e.fromBufferAttribute(p, j[1]).applyMatrix4(o.matrixWorld); f.fromBufferAttribute(p, j[2]).applyMatrix4(o.matrixWorld); if (Math.max(a.y, e.y, f.y) < -.03) continue;
        e.sub(a); f.sub(a); x.crossVectors(e, f); const flat = a.y < .03 && Math.abs(e.y) + Math.abs(f.y) < .02; if (flat && Math.hypot(a.x + (e.x + f.x) / 3, a.z + (e.z + f.z) / 3) > 2.2) continue; const w = x.length() * (flat ? .24 : 1); sum += w; x.normalize(); const lit = o.material.isMeshBasicMaterial ? 1.25 : .5 + .3 * Math.max(0, x.y) + .55 * Math.max(0, x.x * .5 + x.y * .45 + x.z * .74); tris.push([sum, a.x, a.y, a.z, e.x, e.y, e.z, f.x, f.y, f.z, ...[c ? c.getX(j[0]) * col.r : col.r, c ? c.getY(j[0]) * col.g : col.g, c ? c.getZ(j[0]) * col.b : col.b].map((v) => v * lit)]); } o.geometry.dispose(); o.material.dispose(); }
    const P = new Float32Array(MANY * 3), C = new Uint8Array(MANY * 4), rnd = F.seed(k * 71 + 5), order = new Uint32Array(MANY); for (let i = 0; i < MANY; i++) order[i] = i; for (let i = MANY - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), v = order[i]; order[i] = order[j]; order[j] = v; }
    let t = 0; for (let i = 0; i < MANY; i++) { if (i % 2000 === 0) await kit.rest(); const at = (i + rnd()) / MANY * sum; while (t < tris.length - 1 && tris[t][0] < at) t++; const q = tris[t]; let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const o = order[i], z = 1.28; P[o * 3] = (q[1] + q[4] * u + q[7] * v) * z; P[o * 3 + 1] = Math.max(0, q[2] + q[5] * u + q[8] * v) * z; P[o * 3 + 2] = (q[3] + q[6] * u + q[9] * v) * z; for (let h = 0; h < 3; h++) C[o * 4 + h] = clamp(q[10 + h]) * 255; }
    kept[k] = { P: new T.BufferAttribute(P, 3), C: new T.BufferAttribute(C, 4, true) };
  }
  const S = new Uint8Array(MANY * 4), rnd = F.seed(17); for (let i = 0; i < S.length; i++) S[i] = rnd() * 256;
  const TR = 8, u = { t: { value: 0 }, m: { value: 1 }, form: { value: 0 }, px: { value: 2 }, away: { value: 0 }, yaw: { value: 0 }, look: { value: new T.Vector3(0, 0, -1) }, trail: { value: Array.from({ length: TR }, () => new T.Vector4(0, 0, 0, 0)) }, wind: { value: Array.from({ length: TR }, () => new T.Vector3()) } };
  const geo = new T.BufferGeometry(); geo.setAttribute('s', new T.BufferAttribute(S, 4, true));
  const dust = new T.Points(geo, new T.ShaderMaterial({ uniforms: u, vertexShader: `
attribute vec3 b;attribute vec4 s,ca,cb;uniform float t,m,form,px,away,yaw;uniform vec3 look;uniform vec4 trail[${TR}];uniform vec3 wind[${TR}];varying vec3 vC;
vec3 turn(vec3 p,float a){float c=cos(a),q=sin(a);return vec3(p.x*c+p.z*q,p.y,p.z*c-p.x*q);}
vec3 flow(vec3 p){return vec3(sin(p.y*1.7+t*.9)+cos(p.z*2.3-t*.6),sin(p.z*1.9+t*.7)+cos(p.x*2.1+t*.5),sin(p.x*1.5-t*.8)+cos(p.y*2.6+t*.4))*.5;}
void main(){vec3 r=s.xyz*2.-1.;float w=smoothstep(s.x*.5,s.x*.5+.5,m),h=sin(w*3.1416);
vec3 p=mix(position,b,w);p=turn(p,h*(1.5+s.y*2.5));p.xz*=1.+h*(.35+s.z*.9);p.y+=h*(s.y-.35)*2.2;p+=flow(p*.7+s.xyz*3.)*h*.8;
float rise=step(.975,s.w);float up=fract(s.x+t*(.05+s.y*.07));p=mix(p,vec3(cos(s.z*6.283+t*.2)*(.6+2.*s.y),up*5.6,sin(s.z*6.283+t*.2)*(.6+2.*s.y)),rise*.999);
float f=smoothstep(s.z*.55,s.z*.55+.45,form);f=f*f*(3.-2.*f);vec3 q=vec3(r.x*11.,2.4+r.y*4.6,r.z*6.);q+=flow(q*.35)*1.6;q=turn(q,t*.06+(1.-f)*1.2);p=mix(q,p,f);
p=turn(p,yaw*f);p+=flow(p*3.+s.xyz*9.)*.018;
float gone=0.;vec3 push=vec3(0.);for(int i=0;i<${TR};i++){float k=trail[i].w;if(k<=0.)continue;k=pow(k,.45+1.7*s.z);vec3 d=p-trail[i].xyz;d-=look*dot(d,look);float e=exp(-dot(d,d)*1.15)*k;e*=.35+1.1*s.x;push+=normalize(d+r*.45)*e*1.25+wind[i]*e*(.5+s.y)+flow(p*1.3+s.xyz*4.)*e*1.1;gone=max(gone,e);}
if(away>0.){float e=smoothstep(s.y*.4,s.y*.4+.6,away);vec3 d=p-vec3(0.,2.,0.);push+=normalize(d+r*.8)*e*(1.2+3.6*s.x)+flow(p*.9+s.xyz*2.)*e*1.8;gone=max(gone,e*.8);}
p+=push;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
vec3 c=mix(ca.rgb,cb.rgb,w);float lum=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(.86,.95,.62)*(lum*.9+.12),.24)*1.36+.04;c=mix(c,vec3(.93,.97,.72),min(.6,h*.45+gone*.5));c*=.86+.22*step(.5,fract(p.y*5.5-t*.45));
c=mix(c,vec3(.45,.6,.36)*(.5+s.y),rise);c=mix(vec3(.55,.68,.42)*(.4+.9*s.x),c,f);vC=c;gl_PointSize=max(1.3,px*(.6+s.w*.8)*(1.+gone*.35)*14./-v.z);}`,
    fragmentShader: 'varying vec3 vC;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;gl_FragColor=vec4(vC,1.);}' })); dust.frustumCulled = false; dust.position.y = -2.15; world.add(dust);

  /* the projector: a dark plate with lit rings, and the light that comes out of it */
  const plate = F.part((k) => { k.cyl(3.25, 3.5, .32, '#17352c', 0, -.42, 0, { n: 40 }); k.cyl(2.95, 2.95, .06, '#0c1f1a', 0, -.12, 0, { n: 40 }); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; k.box(.16, .07, .3, i % 6 ? '#27503f' : '#f6bb83', Math.cos(a) * 3.36, -.14, Math.sin(a) * 3.36, { ry: -a + Math.PI / 2, glow: i % 6 ? 0 : 1 }); } k.ring(3.08, .035, '#e4eeb2', 0, -.07, 0, { rx: Math.PI / 2, n: 80, glow: 1 }); k.cyl(3.7, 3.9, .16, '#0f2620', 0, -.58, 0, { n: 40 }); }); plate.position.y = -2.15;
  const face = new T.Mesh(new T.CircleGeometry(2.95, 64), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u, vertexShader: 'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;uniform float t;void main(){float l=length(q),a=atan(q.y,q.x);float r=smoothstep(.06,.0,abs(fract(l*1.7-t*.22)-.5)-.02)*.4;float s=pow(fract(a/6.2832-t*.12),6.)*.5;float g=exp(-l*l*.32)*.9;gl_FragColor=vec4(vec3(.89,.94,.62)*(r+s+g+.08)*.55*smoothstep(2.95,2.7,l),1.);}' })); face.rotation.x = -Math.PI / 2; face.position.y = -2.2;
  const beam = new T.Mesh(new T.CylinderGeometry(3.5, 2.85, 5.6, 48, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: u, vertexShader: 'varying vec2 v;varying float e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 v;varying float e;uniform float t,form;void main(){float s=.6+.4*sin(v.x*150.+sin(v.x*40.)*3.+t*.6);gl_FragColor=vec4(vec3(.8,.9,.55)*pow(1.-v.y,1.7)*s*.17*smoothstep(0.,.5,e)*form,1.);}' })); beam.position.y = .62;
  world.add(plate, face, beam); scene.add(new T.HemisphereLight('#cfe6c4', '#0c1a16', .75)); const sun = new T.DirectionalLight('#ffd9b0', .6); sun.position.set(5, 6, 7); scene.add(sun);

  let a = 0, b = 0, m = 1, form = 0, busy = false, away = 0, yaw = .3, last = new T.Vector3(), drop = 0, lean = 0, tilt = 0; const at = new T.Vector3(), plane = new T.Plane(), dir = new T.Vector3(), nor = new T.Vector3();
  const wear = () => { const A = kept[a], B = kept[b]; geo.setAttribute('position', A.P); geo.setAttribute('ca', A.C); geo.setAttribute('b', B.P); geo.setAttribute('cb', B.C); };
  // each one's specks are worked out once, when its step is first opened
  const get = async (i) => { if (kept[i] || busy) return; busy = true; await specks(i); busy = false; };
  a = b = now(); await get(b); wear(); geo.boundingSphere = new T.Sphere(new T.Vector3(), 99);
  const meet = () => { camera.getWorldDirection(nor); plane.setFromNormalAndCoplanarPoint(nor, dir.set(0, 0, 0)); if (!kit.aim(camera).intersectPlane(plane, at)) return false; at.y += 2.15; return true; };          // where the pointer is in the figure
  return {
    scene, camera,
    size() { kit.fit(camera, 7.9, 7.6, 15, 0, 0); u.px.value = (kit.small ? 1.75 : 2) * kit.st.R.getPixelRatio() * clamp(kit.free.h / 620, .75, 1.5); },
    ready() { const i = now(); get(i); return !!kept[i]; },
    enter() { form = 0; m = 1; a = b = now(); wear(); },
    frame(p, t, dt) {
      u.t.value = t; form = Math.min(1, form + dt / 2.1); u.form.value = form; m = Math.min(1, m + dt / 1.5); u.m.value = m;
      const i = now(); if (m === 1 && i !== b) { if (kept[i]) { a = b; b = i; m = 0; wear(); u.m.value = 0; } else get(i); }
      const h = I.held, squeeze = h && !h.far && performance.now() - h.at > 260, gone = ease(.05, .6, p); away += ((squeeze ? 1 : gone) - away) * (1 - Math.exp(-dt * (squeeze || gone > away ? 5 : away > .5 ? 2.2 : 1.6))); u.away.value = away < .004 ? 0 : away;
      yaw += dt * .22; if (h && h.far) yaw += I.vx * dt * 5; u.yaw.value = yaw; plate.rotation.y = yaw * .35;
      lean += ((I.over ? I.x : 0) - lean) * Math.min(1, dt * 2.5); tilt += ((I.over ? I.y : 0) - tilt) * Math.min(1, dt * 2.5);
      camera.position.set(lean * 1.3, 2.2 + tilt * .7 - p * .5, 15); camera.lookAt(0, .1, 0); camera.updateMatrixWorld(); kit.spot(ground, camera, 0, .3, 0);
      // the pointer leaves a line of breaths behind it, and each fades by itself
      camera.getWorldDirection(nor); u.look.value.copy(nor); const tr = u.trail.value, wi = u.wind.value; for (const q of tr) q.w = Math.max(0, q.w - dt * .62);
      if (I.over && meet()) { const far = at.distanceTo(last); if (far > .32) { drop = (drop + 1) % TR; tr[drop].set(at.x, at.y, at.z, Math.min(1, .55 + far * .5)); wi[drop].copy(at).sub(last).clampLength(0, 1.3); last.copy(at); } else if (tr[drop].w < .5 && far < .32 && Math.hypot(at.x, at.y - 2) < 3.2) tr[drop].w = Math.max(tr[drop].w, .5); }
    },
    let(h, tap) { if (tap) away = 1; },
  };
};
