import * as T from 'three';
import {planetMap} from './planetarium.js';
import {createGlobe} from './world-renderer.js';
import {WORLDS} from './astronomy-data.js';
import {launchView} from './launch-sky.js';
import {makeOrbiter} from './orbiter.js';
import {lunarView} from './lunar-view.js';
import {cabin} from './canopy.js';

const V=(...v)=>new T.Vector3(...v);
export function flightSpace(pilot){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.14,56000),cockpit=cabin(),launch=launchView();
 scene.background=new T.Color(0x01030a);
 const starMap=planetMap('stars_milky_way');
 const sky=new T.Mesh(new T.SphereGeometry(25000,80,48),new T.MeshBasicMaterial({
  map:starMap,side:T.BackSide,color:0x8fa1c4,depthWrite:false,toneMapped:false
 }));
 sky.rotation.set(.4,1.07,-.77);sky.renderOrder=-3;scene.add(sky);
 let ship,surface,lunarTarget,insideFov=61;
 let seed=468;
 const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const points=[];
 for(let i=0;i<7600;i++){
  const z=rand()*2-1,r=Math.sqrt(1-z*z),a=rand()*6.283;
  points.push(21000*r*Math.sin(a),21000*r*Math.cos(a),21000*z);
 }
 const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)),
  new T.PointsMaterial({color:0xd2eaff,size:1.4,sizeAttenuation:false,transparent:true,opacity:.62,depthWrite:false}));
 scene.add(stars);
 const sun=pilot.worlds.find(b=>b.id==='sun');
 const bodies=pilot.worlds.map(b=>{
  if(b.id==='moon'){
   const model=new T.Mesh(new T.SphereGeometry(b.r,128,80),new T.MeshStandardMaterial({map:planetMap('moon'),roughness:.97}));
   model.position.copy(b.p);scene.add(model);
   return {id:b.id,model};
  }
  const globe=createGlobe(planetMap,false,b.id);
  globe.select(WORLDS.find(x=>x.id===b.id));
  globe.model.position.copy(b.p);
  globe.model.scale.setScalar(b.r/42);
  globe.ball.material.uniforms.worldScale.value=b.r/42;
  globe.sun.value.subVectors(sun.p,b.p).normalize();
  if(b.id==='earth')globe.ball.material.uniforms.turn.value=-.38;
  scene.add(globe.model);
  return globe;
 });
 const sunlight=new T.DirectionalLight(0xfff0db,3.3);
 sunlight.position.copy(sun.p);scene.add(sunlight,new T.AmbientLight(0x8fa9d9,.33));
 const tex=document.createElement('canvas');tex.width=tex.height=256;
 const ctx=tex.getContext('2d'),g=ctx.createRadialGradient(128,128,0,128,128,128);
 for(const [x,c] of [[0,'#fffdeb'],[.12,'#fffbcde6'],[.19,'#ffbd658c'],[.37,'#ff873a36'],[1,'#fc741300']])g.addColorStop(x,c);
 ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
 const glare=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 glare.position.copy(sun.p);glare.scale.setScalar(1350);scene.add(glare);
 // Faint nearby reference particles show relative velocity, even against a distant sky.
 const dust=Array.from({length:730},()=>V(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(154));
 const data=new T.BufferAttribute(new Float32Array(dust.length*6),3).setUsage(T.DynamicDrawUsage);
 const streaks=new T.LineSegments(new T.BufferGeometry().setAttribute('position',data),
  new T.LineBasicMaterial({transparent:true,opacity:0,color:0xc2e7ff,depthWrite:false,blending:T.AdditiveBlending}));
 streaks.frustumCulled=false;scene.add(streaks);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function render(renderer,dt){
  const s=pilot,t=s.time,canvas=renderer.domElement;
  const ride=s.ride?.active?s.ride:null;
  const aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight);
  lunarTarget=null;
  const stable=s.steady||reduce.matches;
  if(s.lunar?.active){
   if(s.lunar.local){
    surface??=lunarView();
    lunarTarget=surface.render(renderer,s,aspect);
    if(!s.exterior&&!s.lunar.surface?.active){
     cockpit.update(aspect,s);renderer.autoClear=false;renderer.clearDepth();
     renderer.render(cockpit.scene,cockpit.eye);renderer.autoClear=true;
     surface.monitor(renderer,s);
    }
    return;
   }
  }
  camera.aspect=aspect;
  const fov=(aspect<.85?76:60)+(stable?0:Math.min(s.speed/12,16));
  insideFov+=(fov-insideFov)*(1-Math.exp(-5*dt));camera.fov=insideFov;
  if(ride){
   camera.position.set(0,ride.position,0);
   camera.rotation.set(ride.pitch,ride.yaw,stable?0:ride.roll,'YXZ');
   if(!stable){
    camera.rotateX(.0037*ride.shaking*Math.sin(ride.clock*64));
    camera.rotateZ(.0027*ride.shaking*Math.sin(ride.clock*78));
   }
  }else{camera.position.copy(s.position);camera.quaternion.copy(s.rotation);if(!stable)camera.rotateZ(s.bank);}
  if(!stable&&s.boost)camera.rotateX(.0017*Math.sin(t*76));
  if(s.exterior){
   ship??=makeOrbiter();
   ship.update(s,aspect,stable);
   camera.fov=ship.eye.fov;camera.quaternion.copy(ship.eye.quaternion);
  }
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();sky.position.copy(camera.position);stars.position.copy(camera.position);
  bodies.forEach((b,i)=>{
   const planet=s.worlds[i];
   // Restore the compressed navigation scene only as the guided ride ends.
   const reveal=ride?T.MathUtils.smoothstep(ride.t,35.5,40):1;
   if(planet.id!=='earth'){
    const factor=planet.id==='moon'?.065+.935*reveal:Math.max(.001,reveal);
    b.model.visible=factor>.002;
    if(b.spin){
     const size=factor*planet.r/42;
     b.model.scale.setScalar(size);b.ball.material.uniforms.worldScale.value=size;
    }else b.model.scale.setScalar(factor);
   }
   if(b.spin)b.spin(dt*(ride?.06:.39));else b.model.rotation.y=t*.017;
  });
  glare.visible=!ride||ride.t>39.7;
  if(!stable){
   const span=.006+Math.min(.022,s.speed*.00012);
   dust.forEach((p,i)=>{
    const a=T.MathUtils.euclideanModulo(p.x-s.position.x+77,154)-77+s.position.x;
    const b=T.MathUtils.euclideanModulo(p.y-s.position.y+77,154)-77+s.position.y;
    const c=T.MathUtils.euclideanModulo(p.z-s.position.z+77,154)-77+s.position.z;
    data.setXYZ(2*i,a,b,c);data.setXYZ(i*2+1,a+s.velocity.x*span,b+s.velocity.y*span,c+s.velocity.z*span);
   });
   streaks.visible=true;data.needsUpdate=true;streaks.material.opacity=Math.min(.43,s.speed*.0042);
  }else streaks.visible=false;
  const layer=s.exterior?ship:cockpit;
  if(!s.exterior)cockpit.update(aspect,s);
  if(!ride||ride.h>12)renderer.render(scene,camera);else renderer.clear();
  renderer.autoClear=false;
  // The pad and exterior vehicle share a projection, so the gantry can
  // occlude the ship when the camera orbits behind it.
  const padVisible=ride&&launch(renderer,camera,ride,s.exterior?ship.eye:null);
  if(!s.exterior||!padVisible)renderer.clearDepth();
  renderer.render(layer.scene,layer.eye);renderer.autoClear=true;
 }
 return {render,camera,get lunarTarget(){return lunarTarget;}};
}
