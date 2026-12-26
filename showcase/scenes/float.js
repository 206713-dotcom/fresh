// Fresh Showcase · Play: an astronaut (cast.js) adrift with a game controller, in front of one big bendy screen. The screen shows the game that is pointed at in
// the list, or one after the other. A tap on it opens that game, and a tap on the astronaut makes them somersault.
window.FreshScenes.float = async (kit) => {
  if (!window.FreshCast) await kit.load(`scenes/cast.js?v=${kit.say.v}`);
  const { T, L, I, clamp, ease } = kit, list = L.filter((b) => b.kind && b.kind !== 'Study sites'), N = list.length, W = 6.7, H = 4.2;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80), g0 = kit.say.scenes.find((s) => s.id === 'float').ground;
  const ground = kit.ground(...g0, 'vec2 q=(v-spot)*vec2(a,1.);c+=vec3(.1,.11,.12)*exp(-dot(q,q)*3.2);'); scene.add(ground);
  scene.add(new T.HemisphereLight('#fffdf2', '#c9b48c', .84)); const sun = new T.DirectionalLight('#fff0d4', .5); sun.position.set(-4, 8, 7); scene.add(sun);
  const man = FreshCast.astronaut(kit), hold = new T.Group(); hold.add(man.group); scene.add(hold);

  /* the screen: one bent sheet that turns once round to change its picture */
  const cw = kit.small ? 512 : 800, ch = Math.round(cw * H / W), art = kit.sheet(list, cw, ch, 3, (g, b, w, h, img) => { kit.sky(g, b, w, h); if (img) kit.cover(g, img, 0, 0, w, h, b.shot === false ? 0 : .055); });
  const u = { map: { value: art.tex }, id: { value: 0 }, bend: { value: .02 }, hot: { value: 0 }, sun: { value: sun.position.clone().normalize() } }, screen = new T.Mesh(new T.PlaneGeometry(W, H, 28, 1), new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, uniforms: u, vertexShader: 'uniform float bend;varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec3 p=position;p.z=bend*p.x*p.x;vN=normalMatrix*normalize(vec3(-2.*bend*p.x,0.,1.));vec4 q=modelViewMatrix*vec4(p,1.);vP=q.xyz;gl_Position=projectionMatrix*q;}', fragmentShader: `
uniform sampler2D map;uniform float id,hot;uniform vec3 sun;varying vec2 vU;varying vec3 vN,vP;void main(){vec2 q=abs(vU-.5)*vec2(${W.toFixed(2)},${H.toFixed(2)}),b=vec2(${W.toFixed(2)},${H.toFixed(2)})*.5-.34;float d=length(max(q-b,0.))-.34,al=clamp(.5-d/max(fwidth(d),.0005),0.,1.);if(al<=0.)discard;vec3 n=normalize(vN);bool front=gl_FrontFacing;if(!front)n=-n;
vec3 k=vec3(.125,.243,.196);if(front){vec2 e=clamp((vec2(vU.x,1.-vU.y)-.5)*1.035+.5,.003,.997);k=texture2D(map,(vec2(mod(id,3.),floor(id/3.+.001))+e)/vec2(3.,${art.down}.)).rgb;}
vec3 s=normalize((viewMatrix*vec4(sun,0.)).xyz),e=normalize(-vP);k*=.9+.16*max(0.,dot(n,s));k+=vec3(1.,.97,.88)*pow(max(0.,dot(n,normalize(s+e))),40.)*.12;k=mix(k,vec3(1.,.985,.94),smoothstep(-.105,-.09,d));gl_FragColor=vec4(k,al);}` })); scene.add(screen);
  // a soft shadow under the two
  const shade = new T.Mesh(new T.PlaneGeometry(10, 1.5), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;void main(){float l=max(0.,1.-dot(q,q));gl_FragColor=vec4(.42,.22,.08,l*l*.3);}' })); shade.renderOrder = -5; scene.add(shade);

  let id = 0, next = 0, turn = 1, since = 0, up = 0, lx = 0, ly = 0, tall = false, hi = 0; const v = new T.Vector3(), ray = new T.Raycaster(), at = { sx: 0, sy: 0, mx: 0, my: 0, ms: 1 };
  const go = (k) => { if (k === next) return; next = k; since = 0; if (turn >= .5) turn = 0; }, on = () => { ray.ray.copy(kit.aim(camera)); v.copy(hold.position).sub(ray.ray.origin); const s = v.dot(ray.ray.direction), near = v.lengthSq() - s * s < 2.1 * at.ms * at.ms; return near ? 'man' : ray.intersectObject(screen).length ? 'screen' : ''; };
  return {
    scene, camera,
    size() { tall = kit.free.tall; Object.assign(at, tall ? { sx: -1.05, sy: .15, mx: 3.2, my: -.35, ms: .84 } : { sx: -.35, sy: .95, mx: 1.7, my: -2.15, ms: .92 }); kit.fit(camera, tall ? 9.6 : 7.7, tall ? 5.4 : 8.6, 19); shade.position.set(tall ? .4 : .2, tall ? -2.55 : -4.5, 0); },
    enter() { up = 0; since = -1; hi = 2.6; },
    tap() { const k = on(); if (k === 'man') { man.spin(); hi = 1.6; } return k === 'screen' ? L.indexOf(list[next]) : -1; },
    frame(p, t, dt) {
      up = Math.min(1, up + dt / 1.1); const e = 1 - Math.pow(1 - up, 3), hint = kit.hint(), h = hint ? list.findIndex((b) => b.id === hint) : -1; lx += ((I.over ? I.x : 0) - lx) * Math.min(1, dt * 2.6); ly += ((I.over ? I.y : 0) - ly) * Math.min(1, dt * 2.6);
      if (h >= 0) go(h); else if (h < 0 && (since += dt) > 4.2) go((next + 1) % N);
      turn = Math.min(1, turn + dt / .62); if (turn >= .5) id = next; else if (turn === 0) id = id; const s = turn * turn * (3 - 2 * turn), spin = turn < 1 ? (s < .5 ? s * Math.PI : (s - 1) * Math.PI) : 0; u.id.value = id; u.bend.value = .022 + .05 * Math.sin(turn * Math.PI);
      const over = I.over && !kit.touch ? on() : ''; kit.tag(over === 'screen' ? list[next].name : null); u.hot.value += ((over === 'screen' ? 1 : 0) - u.hot.value) * Math.min(1, dt * 9); hi = Math.max(0, hi - dt);
      camera.position.set(lx * 1, .2 + ly * .5, 19); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); kit.spot(ground, camera, 0, .4, 0);
      screen.position.set(at.sx, at.sy + Math.sin(t * .6) * .09 - (1 - e) * 1.2, -1); screen.rotation.set(-.03 + Math.sin(t * .43) * .02, -.1 + lx * .07 + spin + (1 - e) * .7, .025 + Math.sin(t * .37) * .012); screen.scale.setScalar((.8 + .2 * e) * (1 + .02 * u.hot.value));
      hold.position.set(at.mx, at.my + (1 - e) * 5 + Math.sin(t * .55) * .1, 1.6); hold.scale.setScalar(at.ms); hold.rotation.set(0, -.42 + lx * .2, .09 + Math.sin(t * .4) * .06); man.tick(t, dt, hi > 0 || over === 'man' ? 1 : 0, [clamp(lx + (tall ? -.4 : -.5), -1, 1), ly]);
    },
  };
};
