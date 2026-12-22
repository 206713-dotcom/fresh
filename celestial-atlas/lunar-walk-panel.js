import {MoonWalk, distance, bearing, wrap} from './lunar-walk.js';

const compass=(canvas,w)=>{
 const c=canvas.getContext('2d'),range=Math.max(46,distance(w,w.lander)*1.19,distance(w,w.rover)*1.19);
 const a=w.view==='still'?0:w.view==='stable'?w.anchor:w.heading+w.look;
 c.clearRect(0,0,240,240);c.save();c.translate(120,120);
 c.strokeStyle='#99e6ff42';c.lineWidth=2;
 for(const r of [50,104]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();}
 for(let i=0;i<36;i++){c.fillStyle=i%3?'#76bbce':'#c1eaff';c.fillRect(-1,-104,2,i%3?4:9);c.rotate(Math.PI/18);}
 c.rotate(-a);
 for(const [p,color] of [[w.lander,'#ffd18d'],[w.rover,'#82efff']]){
  if(w.driving&&p===w.rover)continue;
  c.fillStyle=color;c.save();c.translate((p.x-w.x)*102/range,(p.z-w.z)*102/range);
  if(p===w.lander)c.rotate(Math.PI/4);
  c.fillRect(-7,-7,14,14);c.restore();
 }
 c.rotate(w.heading);c.beginPath();c.moveTo(0,-18);c.lineTo(12,13);c.lineTo(0,8);c.lineTo(-12,13);c.closePath();
 c.fillStyle='white';c.fill();c.restore();
};
export function walkPanel(glass,pilot,clear,ready,camera,setPause){
 const m=pilot.lunar,find=s=>glass.querySelector(s);
 find('.moon-heading').insertAdjacentHTML('beforeend','<button data-f="eva" hidden>Exit lander</button>');
 glass.insertAdjacentHTML('beforeend',`
 <section class="eva" hidden aria-label="Moon surface controls">
  <div class="eva-cams" role="group" aria-label="Surface camera">
   <button data-view="still" title="Stationary overhead view">Still</button>
   <button data-view="stable" title="Fixed direction, no camera turns">Stable</button>
   <button data-view="follow">Follow</button>
   <button data-view="first">Helmet</button>
  </div>
  <span class="eva-you" hidden></span>
  <div class="eva-pin" hidden><span></span></div>
  <div class="eva-nav">
   <canvas width="240" height="240" aria-label="Rover in blue and lander in gold"></canvas>
   <div><small></small><strong></strong><span></span></div>
  </div>
  <div class="eva-action">
   <button data-use></button><div></div>
  </div>
  <div class="eva-touch">
   <button data-turn="-1" aria-label="Turn left">↶</button>
   <button data-move="1" aria-label="Move forward">↑</button>
   <button data-turn="1" aria-label="Turn right">↷</button>
   <button data-move="-1" aria-label="Reverse">↓</button>
  </div>
  <div class="eva-tools"><button data-aim>Face rover</button><button data-boot>Jump</button></div>
 </section>`);
 const panel=find('.eva'),use=find('[data-use]'),aim=find('[data-aim]'),boot=find('[data-boot]');
 const exit=find('[data-f=eva]'),pin=find('.eva-pin'),nav=find('.eva-nav'),cams=[...panel.querySelectorAll('[data-view]')];
 const touch=new Map();
 const input=()=>[...touch.values()].reduce((a,b)=>({yaw:a.yaw+b.yaw,pitch:a.pitch+b.pitch,brake:a.brake||b.brake}),{yaw:0,pitch:0,brake:false});
 const release=()=>{touch.clear();if(m.surface)m.surface.looking=false;};
 function interact(){
  if(m.phase!=='landed'||pilot.photo)return;
  if(!m.surface){
   m.surface=new MoonWalk(m,m.rocks);
   if(!pilot.steady)m.surface.view='stable';
  }
  const w=m.surface;
  w.steady=pilot.steady;
  if(!w.interact())return;
  clear();release();ready();
  if(!w.active){m.downView=false;m.lookX=m.lookY=0;camera(false);}
 }
 exit.onclick=interact;
 use.onclick=()=>{if(use.textContent==='Resume'){setPause(false);ready();}else interact();};
 function select(view){
  const w=m.surface;
  w.view=view;w.look=0;w.pitch=0;
  if(view==='stable')w.anchor=w.heading;
  find('.windshield').focus();
 }
 for(const button of cams)button.onclick=()=>select(button.dataset.view);
 function cycle(){const views=['still','stable','follow','first'];select(views[(views.indexOf(m.surface.view)+1)%views.length]);}
 aim.onclick=()=>{
  const w=m.surface;
  if(w.driving){w.look=0;w.pitch=0;return;}
  const target=aim.textContent==='Face rover'?w.rover:w.lander;
  w.heading=bearing(w,target);w.look=0;
  // Face the destination without swinging the fixed camera.
 };
 for(const b of [...panel.querySelectorAll('.eva-touch button'),boot]){
  b.onpointerdown=e=>{
   if(use.textContent==='Resume')return;
   if(b===boot&&!m.surface.driving){m.surface.jump();return;}
   b.setPointerCapture(e.pointerId);b.classList.add('lit');
   touch.set(e.pointerId,{yaw:+(b.dataset.turn||0),pitch:+(b.dataset.move||0),brake:b===boot});
  };
  b.onlostpointercapture=e=>{touch.delete(e.pointerId);b.classList.remove('lit');};
 }
 const set=(el,val)=>{if(el.textContent!==val)el.textContent=val;};
 function update(paused){
  const w=m.surface,active=!!w?.active;
  exit.hidden=m.phase!=='landed'||active;
  glass.classList.toggle('exploring',active);
  panel.hidden=!active||!!pilot.photo;
  if(panel.hidden)return;
  const car=w.driving,home=distance(w,w.lander),rover=distance(w,w.rover);
  const focus=car?w.lander:w.rover;
  const delta=wrap(bearing(w,focus)-w.heading);
  const status=Math.abs(delta)<.12?'Ahead':(delta>0?'Right ':'Left ')+Math.round(Math.abs(delta)*180/Math.PI)+'°';
  const here=find('.eva-you');
  here.hidden=w.view!=='still'||!w.pointer;
  if(!here.hidden){
   here.style.left=(50+50*w.pointer.x)+'%';here.style.top=(50-50*w.pointer.y)+'%';
   here.style.transform='translate(-50%,-50%) rotate('+w.heading+'rad)';
  }
  set(cams[3],car?'Driver':'Helmet');
  for(const b of cams)b.setAttribute('aria-pressed',String(w.view===b.dataset.view));
  set(nav.querySelector('small'),car?'Rover 01':'Moonwalk');
  set(nav.querySelector('strong'),Math.abs(w.speed).toFixed(1)+' m/s');
  set(nav.querySelector('span'),'◆ Lander  '+home.toFixed(0)+' m');
  compass(nav.querySelector('canvas'),w);
  const g=w.guide;
  pin.hidden=(paused&&w.view!=='still')||!g?.visible||Math.abs(g.x)>.78||g.y>.6||g.y<-.48||distance(w,focus)<5;
  pin.classList.toggle('overhead',w.view==='still');
  if(!pin.hidden){
   pin.style.left=(50+50*g.x)+'%';pin.style.top=(50-50*g.y)+'%';
   set(pin.firstElementChild,(car?'Lander':'Rover')+'  ·  '+Math.round(distance(w,focus))+' m');
  }
  aim.hidden=car&&(w.view==='still'||w.view==='stable'||Math.abs(w.look)<.03);
  set(aim,car?'Look ahead':rover<5||(!w.nearShip&&Math.abs(delta)<.1)?'Face lander':'Face rover');
  set(boot,car?'Brake':'Jump');
  const action=paused?'Resume':w.action;
  use.hidden=!action;set(use,action);
  const desktop=car?'W S  Drive   ·   A D  Steer   ·   Space  Brake':'W S  Walk   ·   A D  Turn   ·   Space  Jump';
  const hint=paused?'Surface paused':w.limit?'Survey boundary · Turn back':w.obstructed?'Path blocked · Reverse or turn':w.braking?'Braking · '+Math.ceil(w.speed*w.speed/(2*Math.max(.1,1.52+1.62*Math.sin(w.grade)*Math.sign(w.speed))))+' m to stop':w.clock<7&&glass.clientWidth>900?desktop:
   (car?'Lander':'Rover')+'  '+Math.round(distance(w,focus))+' m  ·  '+status;
  set(find('.eva-action div'),hint);
 }
 return {update,input,release,cycle,interact};
}
