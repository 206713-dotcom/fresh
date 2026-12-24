// Local coordinates match the descent camera. Heading zero looks north (-Z).
const {sin,cos,hypot,atan2,abs}=Math;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const approach=(v,target,step)=>v+clamp(target-v,-step,step);
export const parked={x:10-9*sin(.046*-36+1.4),z:-36,heading:.65};
export const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z);
export const bearing=(a,b)=>atan2(b.x-a.x,a.z-b.z);
export const wrap=a=>atan2(sin(a),cos(a));
const obstacles=[[-18,-82,18,-75],[17,-73,19,-71]];
for(const x of [-37,-26,26,37])obstacles.push([x-5.4,-62,x+5.4,-58]);
for(const x of [-20,21])obstacles.push([x-.24,-36.24,x+.24,-35.76]);
for(let i=0;i<12;i++){
 const x=15*sin(i*Math.PI/6),z=15*cos(i*Math.PI/6);
 obstacles.push([x-.28,z-.28,x+.28,z+.28]);
}
export class MoonWalk{
 constructor(lander,rocks=[]){
  this.lander={x:lander.x,z:lander.z};
  this.rover={...parked,steer:0,curve:0,wheels:[]};
  for(const x of [-1.26,1.26])for(const z of [-1.55,0,1.55])
   this.rover.wheels.push({x,z,yaw:0,spin:0});
  this.floor=()=>0;this.gait=0;this.landedAt=-1;this.air=null;
  this.braking=false;this.grade=0;this.acceleration=0;
  this.rocks=rocks;
  this.mode='aboard';this.steady=true;this.view='still';
  this.trip=0;this.stride=0;this.clock=0;
  this.speed=0;this.lift=0;this.vy=0;
  this.look=0;this.pitch=0;
  this.prints=[];this.nextPrint=0;this.serial=0;
 }
 get active(){return this.mode!=='aboard';}
 get driving(){return this.mode==='drive';}
 get nearRover(){return distance(this,this.rover)<4.8;}
 get nearShip(){return distance(this,this.lander)<6.6;}
 get canDrive(){return this.nearRover&&(!this.nearShip||distance(this,this.rover)<distance(this,this.lander));}
 get action(){
  if(!this.active)return 'Exit lander';
  if(this.driving)return abs(this.speed)>.05?'Stop rover':'Leave rover';
  if(this.air)return '';
  if(this.canDrive)return 'Drive rover';
  if(this.nearShip)return 'Board lander';
  return '';
 }
 blocked(x,z,r,ignoreRover=false){
  if(hypot(x,z)>460||hypot(x-this.lander.x,z-this.lander.z)<3.58+r)return true;
  if(!ignoreRover&&hypot(x-this.rover.x,z-this.rover.z)<2.15+r)return true;
  for(const [a,b,c,d] of obstacles){
   if(hypot(x-clamp(x,a,c),z-clamp(z,b,d))<r)return true;
  }
  for(const rock of this.rocks){
   if(abs(rock.x-x)<rock.r+r&&hypot(rock.x-x,rock.z-z)<rock.r+r)return true;
  }
  return false;
 }
 stepOut(from,angle,radius){
  for(let i=0;i<32;i++){
   const a=angle+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/16;
   const x=from.x+radius*sin(a),z=from.z-radius*cos(a);
   if(this.blocked(x,z,.36))continue;
   this.x=x;this.z=z;this.mode='walk';this.speed=0;this.look=this.pitch=0;
   this.heading=bearing(this,from===this.lander?this.rover:this.lander);
   if(from===this.lander)this.anchor=this.heading;
   this.stride=this.gait=0;this.braking=false;
   return true;
  }
  return false;
 }
 interact(){
  if(!this.active)return this.stepOut(this.lander,.58,5.75);
  if(this.driving){
   if(abs(this.speed)>.05){this.stopping=true;return false;}
   return this.stepOut(this.rover,this.heading-Math.PI/2,3.25);
  }
  if(this.air)return false;
  if(this.canDrive){
   this.mode='drive';this.look=this.pitch=this.speed=0;this.stopping=false;
   this.x=this.rover.x;this.z=this.rover.z;this.heading=this.rover.heading;
   this.nextPrint=this.trip+.18;
   return true;
  }
  if(this.nearShip){this.mode='aboard';this.speed=0;return true;}
  return false;
 }
 // Preserve the takeoff velocity even when the suit turns in midair.
 jump(){
  if(this.mode!=='walk'||this.air)return;
  this.air={y:this.floor(this.x,this.z),vx:this.speed*sin(this.heading),vz:-this.speed*cos(this.heading)};
  this.vy=1.48;
 }
 move(dt,input){
  const n=Math.ceil(dt*60);
  for(let i=0;i<n;i++)this.advance(dt/n,input);
 }
 stamp(car,side=0){
  const id=++this.serial;
  this.prints.push({id,x:this.x,z:this.z,heading:this.heading,car,side,
   time:this.clock,speed:this.speed,turn:this.rover.curve});
  if(this.prints.length>480)this.prints.shift();
 }
 drive(dt,turn,pedal,boost,brake){
  const r=this.rover;
  r.steer=approach(r.steer,turn*.49,dt*1.25);
  const stop=brake||this.stopping;
  const target=stop?0:pedal*(pedal<0?2.45:boost?6.25:4.6);
  const v=this.speed;
  // Sample the grade over the wheelbase. Resist motion on loose ground,
  // coast on level terrain, and allow a longer stopping distance downhill.
  const dx=sin(this.heading)*1.55,dz=-cos(this.heading)*1.55;
  const slope=(this.floor(this.x+dx,this.z+dz)-this.floor(this.x-dx,this.z-dz))/3.1;
  const grade=Math.atan(slope);
  this.grade=grade;
  const gravity=1.62*sin(grade);
  const resistance=Math.hypot(this.x,this.z)<15?.16:.31;
  const braking=stop||pedal*v<0;
  const torque=braking?1.52:pedal?1.24:resistance;
  if(!pedal&&!stop&&abs(v)<.06)this.speed=0;
  else this.speed=approach(v-gravity*dt,target,torque*dt);
  if(this.speed===0)this.stopping=false;
  this.acceleration=(this.speed-v)/dt;
  this.braking=braking&&abs(v)>.03;
  // Opposite front/rear steering. Limit lateral acceleration on regolith.
  const curve=Math.tan(r.steer)/1.55;
  const limit=1.03/Math.max(.1,this.speed*this.speed);
  r.curve=clamp(curve,-limit,limit);
  this.heading+=this.speed*r.curve*dt;
  if(pedal&&!this.looking&&!this.steady)this.look*=Math.exp(-dt*3.8);
 }
 advance(dt,{yaw=0,pitch=0,boost=false,brake=false}){
  this.clock+=dt;
  const car=this.driving;
  const turn=clamp(yaw,-1,1),pedal=clamp(pitch,-1,1);
  if(car)this.drive(dt,turn,pedal,boost,brake);
  else{
   this.heading+=turn*dt*(this.steady?.74:1.1);
   if(!this.air)this.speed=approach(this.speed,pedal*(boost?2.95:1.69),dt*(pedal?2.35:2.88));
   this.gait=approach(this.gait,this.air?0:Math.min(1,abs(this.speed)/1.25),dt*3.7);
  }
  const len=this.speed*dt,ox=this.x,oz=this.z;
  const x=ox+(this.air?this.air.vx*dt:sin(this.heading)*len);
  const z=oz+(this.air?this.air.vz*dt:-cos(this.heading)*len);
  this.limit=hypot(x,z)>=460;
  const radius=car?2.27:.34;
  this.obstructed=false;
  if(this.blocked(x,z,radius,car)){
   if(!car&&x!==ox&&!this.blocked(x,oz,radius))this.x=x;
   else if(!car&&z!==oz&&!this.blocked(ox,z,radius))this.z=z;
   else {
    this.speed=0;this.obstructed=abs(pedal)>.1;
    if(this.air)this.air.vx=this.air.vz=0;
   }
  }else{this.x=x;this.z=z;}
  const travelled=hypot(this.x-ox,this.z-oz);
  this.trip+=travelled;
  if(this.air){
   const a=this.air;
   a.y+=this.vy*dt-.81*dt*dt;
   this.vy-=1.62*dt;
   this.lift=Math.max(0,a.y-this.floor(this.x,this.z));
   if(this.lift===0){
    this.speed=a.vx*sin(this.heading)-a.vz*cos(this.heading);
    this.air=null;this.vy=0;this.landedAt=this.clock;
    this.stamp(false,1);this.stamp(false,-1);this.stride=0;
   }
   return;
  }
  if(car){
   const r=this.rover;
   Object.assign(r,{x:this.x,z:this.z,heading:this.heading});
   for(const wheel of r.wheels){
    // Velocity at each hub has a forward and a lateral component.
    const forward=1-wheel.x*r.curve,sideways=-wheel.z*r.curve;
    wheel.yaw=-atan2(sideways,forward);
    wheel.spin-=Math.sign(len)*travelled*hypot(forward,sideways)/.52;
   }
   if(this.trip>=this.nextPrint){
    this.stamp(true);
    this.nextPrint+=.27;
   }
  }else{
   const before=this.stride;
   this.stride+=Math.sign(len)*travelled*Math.PI/1.05;
   const step=Math.floor((this.stride+1.21)/Math.PI);
   if(step!==Math.floor((before+1.21)/Math.PI))this.stamp(false,step%2?-1:1);
  }
 }
}