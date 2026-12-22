import {Euler} from './vendor/three.module.js';
// An accelerated, guided ride through a compressed solar system. The curve
// specifies altitude in kilometres versus playback seconds, not orbital mechanics.
export const profile=[[0,0],[1,.008],[3,.114],[5,.39],[7,1.12],[10,2.83],[13,6.8],[16,15],[20,32],[23,55],[25,73],[27.5,100],[31,161],[35,258],[40,420]];
export const duration=profile.at(-1)[0];
const clamp=(a,l=0,h=1)=>Math.min(h,Math.max(l,a));
export const blend=(x,a,b)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u);};
export function altitude(t){
 if(t<=0)return 0;
 if(t>=duration)return profile.at(-1)[1];
 const j=profile.findIndex(p=>p[0]>t),[l,a]=profile[j-1],[r,b]=profile[j];
 const [x,y]=profile[Math.max(0,j-2)],[z,w]=profile[Math.min(profile.length-1,j+1)];
 const k=(t-l)/(r-l);
 // Match adjacent slopes with a harmonic mean to prevent overshoot at liftoff.
 const aSlope=(b-a)/(r-l);
 const m=j===1?0:2*(r-l)/(1/aSlope+(l-x)/(a-y));
 const n=j===profile.length-1?b-a:2*(r-l)/(1/aSlope+(z-r)/(w-b));
 return a+(b-a)*k*k*(3-2*k)+k*(1-k)*((1-k)*m-k*n);
}
export class Ascent{
 constructor(){this.light='sunset';this.reset();}
 reset(){
  this.release=23.23;this.manualRelease=false;
  this.active=true;this.started=false;this.t=-5;this.clock=0;this.lookX=0;this.lookY=0;this.power=1;
 }
 launch(){if(this.active)this.started=true;}
 get canSeparate(){return this.active&&this.started&&!this.manualRelease&&this.t>=18&&this.t<22.7;}
 separate(){
  if(!this.canSeparate)return false;
  this.release=this.t+.53;this.manualRelease=true;
  return true;
 }
 get separationAge(){return this.t-this.release;}
 get h(){return altitude(this.t);}
 get phase(){
  const t=this.t;
  if(!this.started)return 'Launch ready';
  if(t<0)return t< -1.6?'Countdown':'Ignition';
  if(t<3.2)return 'Liftoff';
  if(t<7)return 'Tower clear';
  if(t<12)return 'Cloud layer';
  if(t<16)return 'Climbing';
  if(this.separationAge<-.43)return 'Stratosphere';
  if(this.separationAge<2.02)return 'Stage separation';
  if(t<27.5)return 'Upper stage';
  if(t<31)return '100 km crossed';
  if(t<32)return 'Leaving Earth';
  if(t<38)return 'Deploying solar panels';
  return 'Preparing free flight';
 }
 get thrust(){
  if(!this.active||!this.started)return 0;
  return blend(this.t,-1.75,-.1)*this.power*(1-blend(this.separationAge,-.53,-.13)*(1-blend(this.separationAge,.87,1.62)))*(1-blend(this.t,37,40));
 }
 get shaking(){
  return this.thrust*(.21+.79*(1-blend(this.t,1,10)))+.92*Math.exp(-Math.pow(this.separationAge*5,2));
 }
 get position(){return 42*(1+(.061+this.h)/6371);}
 get pitch(){return -.124-.226*blend(this.t,3,13)+.169*blend(this.t,16,23)-.51*blend(this.t,28,35)+.381*blend(this.t,36,40)+this.lookY*(1-blend(this.t,36,40));}
 get roll(){return -.11*blend(this.t,7,19)+.06*blend(this.t,20,28)-.065*blend(this.t,30,40);}
 get yaw(){return this.lookX*(1-blend(this.t,36,40));}
 update(dt,input){
  this.clock+=dt;
  this.lookX=clamp(this.lookX+input.yaw*dt*.7,-.9,.9);
  this.lookY=clamp(this.lookY+input.pitch*dt*.55,-.58,.55);
  if(!this.started)return;
  this.t+=dt*(this.t<0?1:.26+.74*this.power);
  if(this.t>=duration)this.t=duration;
 }
 handoff(pilot){
  this.active=false;this.t=duration;
  pilot.position.set(0,this.position,0);
  pilot.rotation.setFromEuler(new Euler(this.pitch,0,this.roll,'YXZ'));
  pilot.velocity.set(0,0,-2.4);pilot.time=0;pilot.speed=2.4;
 }
}
