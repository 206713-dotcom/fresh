import {Vector3,Quaternion,Matrix4,Euler,MathUtils} from './vendor/three.module.js';
const V=(...a)=>new Vector3(...a);
export const layout=[
 ['earth',42,0,0,0],['moon',11.45,44,17,-177],
 ['mars',27,375,11,-650],['jupiter',112,-540,140,-940],
 ['saturn',90,745,255,-1440],['uranus',55,-1250,-280,-1170],
 ['neptune',57,210,-105,-1970],['venus',41,-620,25,300],
 ['mercury',22,-1090,320,30],['sun',145,-2240,1070,590]
];
export function system(){
 return layout.map(([id,r,...p])=>({id,r,p:V(...p),safe:r*(id==='sun'?1.57:id==='earth'?1.032:1.084)}));
}
const clamp=MathUtils.clamp;
const UP=V(0,1,0);
const forward=V(0,0,-1);
const right=V(1,0,0);
const smooth=(dt,k)=>1-Math.exp(-dt*k);
export class Pilot{
 constructor(){
  this.worlds=system();
  this.reset();
 }
 reset(){
  this.position=V(0,47.5,0);
  this.rotation=new Quaternion().setFromEuler(new Euler(-.39,0,-.115,'YXZ'));
  this.velocity=V();this.speed=0;this.throttle=0;this.bank=0;
  this.target=this.worlds[1];this.mode='manual';this.time=0;
  this.nearest=this.worlds[0];this.limit=0;this.boost=false;
  this.pitchRate=0;this.yawRate=0;this.rollRate=0;
 }
 manual(){
  if(this.mode!=='manual'){this.throttle=0;this.mode='manual';}
 }
 steerTo(d,dt){
  const q=new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(V(),d,UP));
  this.rotation.rotateTowards(q,Math.min((this.steady?.5:1.18)*dt,this.rotation.angleTo(q)*smooth(dt,3)));
 }
 engage(){
  this.mode='approach';this.throttle=0;this.boost=false;this.bank=0;
  this.orbitUp=null;
 }
 // Add a lateral steering component if a nearer body occludes the course.
 course(){
  const dest=this.target,dir=dest.p.clone().sub(this.position),range=dir.length();dir.normalize();
  let first=range,obstacle;
  for(const b of this.worlds){
   if(b===dest)continue;
   const rel=b.p.clone().sub(this.position),ahead=rel.dot(dir);
   if(ahead<=0||ahead>=first)continue;
   const side=rel.clone().addScaledVector(dir,-ahead);
   if(side.length()>b.safe*1.22)continue;
   first=ahead;
   if(side.lengthSq()<.0001)side.copy(Math.abs(dir.y)<.9?UP:right).projectOnPlane(dir);
   obstacle=rel.addScaledVector(side.normalize(),-b.safe*1.4);
   if(ahead<1.6*b.safe)obstacle.addScaledVector(dir,-b.safe*.75);
  }
  return obstacle?obstacle.normalize():dir;
 }
 update(dt,input={}){
  this.time+=dt;this.limit=Math.max(0,this.limit-dt);
  const {yaw=0,pitch=0,roll=0,boost=false,brake=false}=input;
  if(yaw||pitch||roll||boost||brake)this.manual();
  const target=this.target;
  const rel=this.position.clone().sub(target.p);
  const range=rel.length(),hold=target.r*(target.id==='saturn'?4.8:2.66);
  this.boost=boost&&!brake;
  if(this.mode==='approach'&&range<=hold*1.015){
   this.mode='orbit';this.orbitUp=Math.abs(rel.y/range)>.96?right:UP;
   this.orbitRadius=range;
  }
  if(this.mode==='orbit'){
   const offset=rel.clone().applyAxisAngle(this.orbitUp,dt*.068);
   if(range<hold)offset.setLength(Math.min(hold,range+dt*target.r*.35));
   this.position.copy(target.p).add(offset);
   this.velocity.copy(offset).sub(rel).divideScalar(dt||1);
   this.steerTo(offset.negate(),dt);
  }else{
   const auto=this.mode==='approach';
   const k=smooth(dt,6);
   this.yawRate+=(-yaw*1.02-this.yawRate)*k;
   this.pitchRate+=(pitch*.88-this.pitchRate)*k;
   this.rollRate+=(-roll*1.1-this.rollRate)*k;
   this.bank+=(-yaw*.24-this.bank)*smooth(dt,3.7);
   let speed=0,dir;
   if(auto){
    dir=this.course();this.steerTo(dir,dt);
    const align=forward.clone().applyQuaternion(this.rotation).dot(dir);
    speed=clamp((range-hold)*.83,2,195)*clamp((align-.52)*2.4,0,1);
   }else{
    this.rotation.multiply(new Quaternion().setFromEuler(new Euler(this.pitchRate*dt,this.yawRate*dt,this.rollRate*dt,'YXZ'))).normalize();
    dir=forward.clone().applyQuaternion(this.rotation);
    if(brake)this.throttle=0;
    speed=this.boost?245:this.throttle*65;
   }
   this.velocity.lerp(dir.multiplyScalar(speed),smooth(dt,brake?5:auto?3.4:1.45));
   if(auto&&this.velocity.length()*dt>range-hold)this.velocity.setLength(Math.max(0,(range-hold)/dt));
   this.position.addScaledVector(this.velocity,dt);
  }
  let clearance=Infinity;
  for(const b of this.worlds){
   const normal=this.position.clone().sub(b.p),r=normal.length();
   if(r<b.safe){
    normal.normalize();
    this.position.copy(b.p).addScaledVector(normal,b.safe);
    this.velocity.addScaledVector(normal,-Math.min(0,this.velocity.dot(normal)));
    this.limit=1.25;
   }
   if(r-b.r<clearance){this.nearest=b;clearance=r-b.r;}
  }
  this.speed=this.velocity.length();
 }
 step(dt,input){
  const n=Math.max(1,Math.ceil(dt*90));
  for(let i=0;i<n;i++)this.update(dt/n,input);
 }
}

