import * as T from 'three';
// Camera-space forward bulkhead. A separate depth pass keeps the window
// structure close to the eye without sacrificing planetary depth precision.
export function cabin(){
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(90,1,.05,6),frame=new T.Group();
 scene.add(frame);
 const steel=(color,roughness=.52)=>new T.MeshStandardMaterial({color,metalness:.6,roughness});
 const lamp=color=>new T.MeshBasicMaterial({color,toneMapped:false});
 const black=steel(0x10141c),alloy=steel(0x526173),edge=steel(0x93a0a9,.28),face=steel(0x273140);
 const aqua=lamp(0x90f5ff),amber=lamp(0xffad4f);
 const key=new T.DirectionalLight(0xffe2c1,4.5),fill=new T.DirectionalLight(0x90ceff,2.8);
 key.position.set(-4,7,3);fill.position.set(3,-3,2);
 const ambient=new T.HemisphereLight(0xb4d2f1,0x4e759f,1.7);
 const amberLight=new T.Color(0xff9654),moonlight=new T.Color(0x87aeff);
 scene.add(key,fill,ambient);
 function add(geom,mat,x,y,z,roll=0){
  const mesh=new T.Mesh(geom,mat);mesh.position.set(x,y,z);mesh.rotation.z=roll;frame.add(mesh);return mesh;
 }
 let oldAspect=0;
 function build(aspect){
  if(Math.abs(oldAspect-aspect)<.0001)return;
  oldAspect=aspect;eye.aspect=aspect;eye.updateProjectionMatrix();
  frame.children.forEach(x=>x.geometry.dispose());frame.clear();
  const unit=Math.min(1,aspect*.84);
  function strut(a,b,width,z,m,height=.012){
   const dx=(b[0]-a[0])*aspect,dy=b[1]-a[1];
   const angle=Math.atan2(dy,dx);
   const w=(Math.hypot(dx,dy)+width*.55*unit)*.5,h=width*.5*unit;
   const s=new T.Shape();
   s.moveTo(-w,-h);s.lineTo(w,-h);s.lineTo(w,h);s.lineTo(-w,h);s.closePath();
   const bevel=Math.min(.007*unit,h*.35);
   const geom=new T.ExtrudeGeometry(s,{depth:height,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel});
   const mesh=add(geom,m,(a[0]+b[0])*.5*aspect*z,(a[1]+b[1])*.5*z,-z-height,angle);
   mesh.scale.set(z,z,z);
  }
  for(const sign of [-1,1]){
   const path=[[.65,-.83],[.88,-.49],[.943,.19],[.785,.77],[.49,.965],[0,.997]].map(([x,y])=>[sign*x,y]);
   const sill=[sign*.36,-.933],centre=[0,-.933];
   for(const [a,b] of [[path[0],sill],[sill,centre]]){
    strut(a,b,.18,1.12,black);
    strut(a,b,.146,1.07,alloy);
    strut(a,b,.114,1.04,face);
    strut(a,b,.074,1.02,black);
    strut(a,b,.022,1,alloy);
   }
   strut([sign*.59,-.85],[sign*.475,-.89],.016,.95,aqua);
   for(let i=0;i<path.length-1;i++){
    const a=path[i],b=path[i+1];
    const seg=t=>[T.MathUtils.lerp(a[0],b[0],t),T.MathUtils.lerp(a[1],b[1],t)];
    strut(a,b,.163,1.1,black);
    strut(a,b,.133,1.05,alloy);
    strut(a,b,.115,1.018,face);
    strut(a,b,.064,.98,black);
    strut(seg(.12),seg(.88),.031,.956,alloy);
    if(i===2||i===1)strut(seg(.48),seg(.78),.009,.93,i===1?amber:aqua,.003);
    for(const t of [.075,.92]){
     const [x,y]=seg(t);
     const bolt=add(new T.CylinderGeometry(.013*unit,.013*unit,.009,6),edge,x*aspect*.92,y*.92,-.92);
     bolt.rotation.x=Math.PI/2;
     add(new T.CircleGeometry(.006*unit,6),black,x*aspect*.91,y*.91,-.91);
    }
   }
   // Recessed rubber seal, inner grip and overhead latches.
   for(let j=1;j<4;j++){
    const inset=([x,y])=>[x*.916,y*.903];
    strut(inset(path[j]),inset(path[j+1]),.019,1.125,black);
   }
   strut([sign*.837,-.32],[sign*.853,.02],.056,.9,black);
   strut([sign*.834,-.3],[sign*.85,.006],.033,.873,alloy);
   for(const y of [-.312,.015])strut([sign*.831,y],[sign*.9,y],.052,.87,face);
   strut([sign*.41,.932],[sign*.28,.949],.077,.94,black);
   strut([sign*.405,.931],[sign*.293,.946],.045,.89,alloy);
   strut(path[2],[sign*1.11,.36],.085,1.08,face);
   strut(path[3],[sign*1.1,.94],.135,1.09,black);
   strut(path[3],[sign*1.1,.94],.086,1.05,alloy);
   strut(path[3],[sign*1.1,.94],.047,1.0,face);
   strut(path[1],[sign*1.12,-.32],.168,1.06,face);
   strut(path[1],[sign*1.12,-.32],.085,1.0,black);
  }
 }
 return {scene,eye,update(aspect,ship){
  build(aspect);
  const ride=ship.ride?.active?ship.ride:null;
  const vib=ride?(matchMedia('(prefers-reduced-motion: reduce)').matches?0:.005*ride.shaking):ship.boost?.0032:.00024*ship.throttle;
  const t=ride?ride.clock:ship.time;
  const air=ride?Math.exp(-ride.h/16):0;
  const dusk=ride?.light==='sunset'?air:0,night=ride?.light==='night'?air:0;
  key.color.set(0xffe2c1).lerp(amberLight,dusk).lerp(moonlight,night);
  key.intensity=4.5+4*air-2*dusk-7.2*night;
  ambient.intensity=1.7-.55*dusk-1.2*night;
  frame.position.set(.011*ship.yawRate+vib*Math.sin(t*97),-.013*ship.pitchRate+vib*Math.sin(t*84),ship.boost?.017:0);
  frame.rotation.z=.013*ship.rollRate;
  if(ship.steady){frame.rotation.z=0;frame.position.set(0,0,0);}
  fill.intensity=2.6+ship.speed*.009+(ride?ride.shaking*5:0);
  fill.color.set(ride&&ride.shaking>.54?0xffaa53:0x90ceff);
 }};
}
