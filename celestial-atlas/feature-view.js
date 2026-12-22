import * as T from 'three';
const vec=(...p)=>new T.Vector3(...p),tau=2*Math.PI;
const cyan=0x87ebff,amber=0xffcf80;
// Geometry lives in the equatorial frame, except for the sunlight boundary.
export function featureView(globe,body,focus,flyTo,canvas,controls){
 const group=new T.Group();
 globe.model.add(group);
 const moving=[];
 const flatten=globe.ball.scale.y;
 function clear(){
  group.traverse(n=>{n.geometry?.dispose();n.material?.dispose();});
  group.clear();moving.length=0;
  globe.reveal(true);globe.setSun(48);
 }
 function path(points,color=cyan,alpha=.82){
  const line=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color,transparent:true,opacity:alpha,depthWrite:false}));
  line.renderOrder=4;group.add(line);return line;
 }
 function trace(r,y,speed,color,tilt=null){
  const at=t=>vec(r*Math.cos(t),y,-r*Math.sin(t));
  const line=path(Array.from({length:193},(_,k)=>at(k*tau/192)),color,.48);
  if(tilt)line.quaternion.copy(tilt);
  if(!speed)return;
  const bead=new T.Mesh(new T.SphereGeometry(r>60?1.22:.7,16,12),new T.MeshBasicMaterial({color}));
  line.add(bead);
  let t=.8+y*.3;
  const movement=dt=>{t+=dt*speed;bead.position.copy(at(t));};
  movement(0);moving.push(movement);
 }
 function latitude(a,s,color){
  const angle=a*Math.PI/180;
  trace(42.55*Math.cos(angle),42.55*flatten*Math.sin(angle),s,color);
 }
 function show(mode,animate=true){
  clear();
  let eye=vec(-.44,.3,1),distance=158;
  const local=(x,y,z)=>vec(x,y,z).applyQuaternion(globe.model.quaternion);
  if(mode==='bare'){globe.reveal(false);eye.set(-.68,.06,1);distance=143;}
  if(mode==='axis'){
   path([vec(0,-70,0),vec(0,70,0)],amber);
   for(const s of [-1,1]){
    const tip=new T.Mesh(new T.ConeGeometry(1.8,5,20),new T.MeshBasicMaterial({color:amber}));
    tip.position.y=70*s;tip.rotation.x=s<0?Math.PI:0;group.add(tip);
   }
   latitude(0,.65,cyan);distance=body.id==='uranus'?259:206;
   eye.set(-.08,.16,1);
  }
  if(mode==='polar'||mode==='hex'){
   eye=local(-.12,1,.18);distance=body.id==='saturn'?231:160;
   if(mode==='hex'){
    const vertices=Array.from({length:7},(_,k)=>vec(10.2*Math.cos(k*tau/6),42*flatten,-10.2*Math.sin(k*tau/6)));
    path(vertices,amber);
   }else latitude(73,.29,cyan);
  }
  if(mode==='jets'){
   for(const i of [-2,-1,0,1,2])latitude(i*13,(i%2?-.5:.7)*(body.id==='venus'?-1:1),i%2?amber:cyan);
   eye=local(-.35,.13,1);distance=body.id==='saturn'?196:155;
  }
  if(mode==='ring'){
   const pair={saturn:[1.39,2.21],uranus:[1.79,2.01],neptune:[2.15,2.54],jupiter:[1.66,1.8]}[body.id];
   pair.forEach((r,i)=>trace(42*r,.25,.94/Math.pow(r,1.5),i?cyan:amber));
   eye=local(-.33,.52,1);distance=body.id==='neptune'?331:295;
  }
  if(mode==='dusk'){
   globe.setSun(77);
   const normal=globe.sun.value.clone().applyQuaternion(globe.model.quaternion.clone().invert());
   trace(42.4,0,0,amber,new T.Quaternion().setFromUnitVectors(vec(0,1,0),normal));
   eye.set(.1,.14,1);distance=148;
  }
  if(mode==='surface'&&body.id==='sun')distance=180;
  if(mode==='loops'){eye.set(-1,.1,.2);distance=142;}
  if(mode==='halo'){
   distance=182;eye.set(.48,.15,1);
   const shell=new T.Mesh(new T.SphereGeometry(42,96,64),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,
    uniforms:{tint:{value:new T.Color(body.id==='sun'?0xffa24a:0x7edfff)}},
    vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader:'uniform vec3 tint;varying vec3 n,v;void main(){float a=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(tint,.58*pow(a,3.));}'}));
   const f=body.id==='sun'?1.36:1.12;shell.scale.set(f,f*flatten,f);group.add(shell);
  }
  if(animate){
   const w=canvas.clientWidth;
   const space=w<=760?w:w-document.querySelector('.solar-desk').offsetWidth-(w<1050?228:304);
   const fit=Math.max(1,(w<=760?1.05:.91)*canvas.clientHeight/Math.max(235,space));
   if(mode==='ring')distance*=1.08;
   if(mode==='hex')distance=289;
   flyTo(focus.position.clone().addScaledVector(eye.normalize(),distance*fit),focus.position);
   controls.autoRotate=false;
  }
 }
 return {clear,show,tick(dt){moving.forEach(f=>f(dt));}};
}
