// Fresh Showcase · Make: a big hand (cast.js) with an empty island turning on its fingertip, in front of the sun. It leans towards the mouse, and opens to let
// the island float when one of the answers is pointed at or the hand is tapped.
window.FreshScenes.hand = async (kit) => {
  if (!window.FreshCast) await kit.load(`scenes/cast.js?v=${kit.say.v}`);
  const { T, I } = kit, hand = await FreshCast.hand(kit), scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, .5, 80);
  const ground = kit.ground(...kit.say.scenes.find((s) => s.id === 'hand').ground, 'vec2 q=(v-spot)*vec2(a,1.);float l=length(q),w=fwidth(l);c+=.05*exp(-l*l*3.);c=mix(c,mix(vec3(.965,.735,.515),vec3(.99,.85,.67),clamp(q.y*1.4+.5,0.,1.)),(1.-smoothstep(rad,rad+w*1.5,l)));'); ground.u.rad = { value: .33 }; ground.material.fragmentShader = 'uniform float rad;' + ground.material.fragmentShader; const veil = kit.veil(ground); scene.add(ground, veil);
  scene.add(new T.HemisphereLight('#fffdf0', '#a9b67c', .84)); const sun = new T.DirectionalLight('#fff0d0', .55); sun.position.set(-6, 7, 7); scene.add(sun);
  let lx = 0, ly = 0, up = 0, hi = 0;
  return {
    scene, camera,
    size() { veil.size(); ground.u.rad.value = 3.15 * kit.fit(camera, 7.6, kit.free.tall ? 7.9 : 8.3, 22, 0, kit.free.tall ? .02 : .03) / kit.st.h; },
    enter() { scene.add(hand.group); hand.plan.color.set('#2a5f47'); up = 0; hi = 1.2; },
    tap() { hi = 1.8; return -1; },
    frame(p, t, dt) {
      up = Math.min(1, up + dt / 1.2); hi = Math.max(0, hi - dt); const rise = 1 - Math.pow(1 - up, 3); lx += ((I.over ? I.x - .3 : 0) - lx) * Math.min(1, dt * 3); ly += ((I.over ? I.y : 0) - ly) * Math.min(1, dt * 3);
      camera.position.set(0, .3, 22); camera.lookAt(0, .1, 0); camera.updateMatrixWorld(); kit.spot(ground, camera, .1, 1.15, -2);
      const s = 1.1; hand.group.scale.setScalar(s); hand.group.position.set(-.8, -3.2 - (1 - rise) * 7, 0); hand.group.rotation.set(.03 - ly * .08, -.2 + lx * .3 + Math.sin(t * .4) * .05, Math.sin(t * .6) * .035); hand.tick(t, dt, hi > 0 || kit.hint() ? 1 : 0);
    },
  };
};
