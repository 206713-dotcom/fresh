import {blend} from './ascent.js';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const hover=45,limits={sink:2.5,drift:2,offset:15};
const maxAcceleration=3.6;
const gravity=maxAcceleration*hover/100;
export class LunarFlight{
 constructor(){this.reset();}
 reset(){
  this.surface=null;this.practice=false;
  this.downView=false;this.bank=0;this.nod=0;
  this.reason='';this.boosting=false;this.history=[];
  this.lookX=this.lookY=0;this.phase='off';this.time=0;this.h=0;this.power=0;this.auto=true;this.holding=false;
  this.x=this.z=this.vx=this.vz=this.vy=0;
 }
 get active(){return this.phase!=='off';}
 get local(){return this.active&&this.phase!=='capture';}
 get done(){return this.phase==='landed'||this.phase==='hard';}
 get distance(){return Math.hypot(this.x,this.z);}
 get drift(){return Math.hypot(this.vx,this.vz);}
 // Vertical distance needed to reach the safe contact speed at full thrust.
 get brakingDistance(){
  const sink=Math.max(0,-this.vy);
  return Math.max(0,sink**2-limits.sink**2)/(2*(maxAcceleration-gravity));
 }
 get thrust(){return this.boosting?100:this.power;}
 // Length taken up by the struts after the footpads touch. The damped
 // response depends on the speed at impact and settles under lunar weight.
 get compression(){
  if(this.phase==='depart')return this.departFrom.stroke*(1-blend(this.time,0,.45));
  if(!this.done||this.h>0)return 0;
  const t=this.time;
  const stroke=.11*(1-Math.exp(-12*t))+Math.min(4,Math.abs(this.vy))*t*Math.exp(-6*t);
  return Math.min(.34,stroke);
 }
 get contactForce(){
  // Normalised impact feedback for the camera and cabin audio.
  return this.done&&this.h===0?Math.min(1,Math.abs(this.vy)/limits.sink):0;
 }
 get fade(){
  if(this.phase==='capture')return blend(this.time,4.3,5);
  if(this.phase==='approach')return 1-blend(this.time,0,.65);
  if(this.phase==='depart')return blend(this.time,5,6);
  return 0;
 }
 start(pilot){
  this.reset();this.phase='capture';
  this.origin=pilot.position.clone().sub(pilot.target.p);
  pilot.manual();pilot.velocity.setScalar(0);pilot.speed=0;pilot.throttle=0;
  pilot.bank=pilot.yawRate=pilot.pitchRate=pilot.rollRate=0;pilot.boost=false;
 }
 final(){
  this.surface=null;
  this.practice=false;
  this.lookX=this.lookY=this.bank=this.nod=0;
  this.downView=false;
  Object.assign(this,{phase:'final',reason:'',holding:false,boosting:false,time:0,x:7,z:63,h:100,vy:-9,vx:-.7,vz:-6,auto:true,power:hover});
  this.history=[[0,this.h,this.vy]];
 }
 practiseContact(){
  this.final();
  Object.assign(this,{practice:true,auto:false,downView:true,h:15,vy:-.95,x:9.7,z:13.4,vx:-.55,vz:-1.35});
  this.history=[[0,this.h,this.vy]];
 }
 control(power=hover){
  if(this.phase!=='final')return;
  this.holding=false;this.auto=false;this.power=clamp(power,0,100);
 }
 holdAltitude(){
  if(this.phase!=='final')return;
  this.auto=false;
  this.holding=true;
 }
 depart(){
  if(this.surface?.active)return;
  this.surface=null;
  const stroke=this.compression;
  this.downView=false;
  this.phase='depart';this.time=0;this.boosting=false;
  this.departFrom={x:this.x,z:this.z,h:this.h,stroke};
 }
 // Local axes are metres east, up and back. Compressed transfer and flyover
 // lead into a metre-scale powered descent, with assisted lateral braking.
 step(dt,pilot,input={}){
  pilot.time+=dt;
  if(this.surface?.active){this.time+=dt;this.surface.move(dt,input);return;}
  if(this.phase!=='final')this.time+=dt;
  if(this.done){this.lookX-=(input.yaw||0)*dt;this.lookY=clamp(this.lookY+(input.pitch||0)*dt,-.95,1.4);}
  if(this.phase==='capture'){
   const k=blend(this.time,0,5),r=pilot.target.r;
   const offset=this.origin.clone().setLength(this.origin.length()*(1-k)+r*1.004*k);
   pilot.position.copy(pilot.target.p).add(offset);
   pilot.steerTo(offset.negate().normalize(),dt);
   if(this.time>=5){this.phase='approach';this.time=0;this.h=610;this.x=90;this.z=1220;}
  }else if(this.phase==='approach'){
   const f=1-clamp(this.time/8,0,1);
   this.h=100+72*f+438*f*f;this.z=63+48*f+1109*f*f;this.x=7+5.6*f+77.4*f*f;
   this.vy=-9-109.5*f;this.vz=-6-277.25*f;this.vx=-.7-19.35*f;this.power=72;
   if(this.time>=8)this.final();
  }else if(this.phase==='final'){
   const n=Math.max(1,Math.ceil(dt*80));
   for(let i=0;i<n&&!this.done;i++)this.fly(dt/n,input);
  }else if(this.phase==='depart'){
   const k=clamp(this.time/6,0,1);
   this.h=this.departFrom.h+820*k*k;this.vy=820*k/3;this.power=92;
   this.z=this.departFrom.z-750*k*k*k;this.x=this.departFrom.x;
   if(k>=1){
    pilot.position.copy(pilot.target.p).add(this.origin.clone().setLength(pilot.target.r*2.66));
    pilot.engage();this.reset();
   }
  }
 }
 fly(dt,{yaw=0,pitch=0,brake=false,boost=false}){
  if(dt<=0)return;
  this.time+=dt;
  if(yaw||pitch||brake||boost)this.auto=false;
  if(boost)this.holding=false;
  const arrestDescent=brake||this.holding;
  // The automatic controller tracks a braking curve, then settles gently.
  if(this.auto||arrestDescent){
   const align=this.distance>10||this.drift>2;
   const approach=Math.sqrt(Math.max(0,this.h-2)*1.25)+.7;
   const flare=.52+.165*this.h;
   const sink=Math.min(9,approach,flare+(approach-flare)*blend(this.h,3,11));
   const target=arrestDescent?0:align&&this.h<14?1.8:-sink;
   this.power=clamp(hover+(target-this.vy)*32,0,100);
  }
  this.boosting=boost&&!arrestDescent;
  const axis=(pos,vel,stick)=>{
   const goal=this.auto?clamp(-pos*.285,-8,8):clamp(stick,-1,1)*7;
   return vel+clamp((goal-vel)*1.6,-3.4,3.4)*dt;
  };
  const east=axis(this.x,this.vx,yaw),back=axis(this.z,this.vz,-pitch);
  // Ease into the lateral correction, then level again on a steady vector.
  const response=1-Math.exp(-dt*3.6);
  this.bank+=(-(east-this.vx)/dt*.034-this.bank)*response;
  this.nod+=((back-this.vz)/dt*.025-this.nod)*response;
  this.vx=east;this.vz=back;
  this.x+=this.vx*dt;this.z+=this.vz*dt;
  this.vy+=(this.thrust*maxAcceleration/100-gravity)*dt;this.h+=this.vy*dt;
  if(this.time-this.history.at(-1)[0]>=.25){
   this.history.push([this.time,Math.max(0,this.h),this.vy]);
   if(this.history.length>240)this.history.shift();
  }
  if(this.h<=0||this.distance>110||this.h>260){
   this.reason=this.distance>110||this.h>260?'Outside landing area':this.vy< -limits.sink?'Vertical speed too high':this.drift>limits.drift?'Too much sideways drift':this.distance>limits.offset?'Missed landing zone':'';
   this.phase=this.reason?'hard':'landed';this.h=Math.max(0,this.h);this.power=0;this.boosting=false;
   this.history.push([this.time,this.h,this.vy]);
   this.time=0;
  }
 }
}
