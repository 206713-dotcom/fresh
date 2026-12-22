import {walkPanel} from './lunar-walk-panel.js';
import {LunarFlight} from './lunar-model.js';
import {landPanel} from './lunar-panel.js';
import {Ascent,duration} from './ascent.js';
import {Pilot} from './flight-model.js';
import {flightSpace} from './flight-space.js';
import {Vector3,Euler,MathUtils} from 'three';
const name=id=>id[0].toUpperCase()+id.slice(1);
const icons={
 photo:'<path d="M3 6h5l2-3h4l2 3h5v14H3z"/><circle cx="12" cy="13" r="4"/>',
 audio:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 5q7 7 0 14"/>',
 reset:'<path d="M4 11a8 8 0 1 1 3 7M4 5v6h6"/>',
 pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4l12 8-12 8z"/>',
 help:'<path d="M8 8a4 4 0 1 1 6.2 3.4Q12 13 12 15M12 18v1"/>'
};
const icon=id=>'<svg viewBox="0 0 24 24">'+icons[id]+'</svg>';
const btn=(k,title)=>'<button data-f="'+k+'" title="'+title+'" aria-label="'+title+'">'+icon(k)+'</button>';
function motor(){
 const ctx=new AudioContext(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
 filter.type='lowpass';filter.frequency.value=160;gain.gain.value=0;
 const data=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),a=data.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 const source=ctx.createBufferSource();source.loop=true;source.buffer=data;source.connect(filter);source.start();
 const hum=ctx.createOscillator(),low=ctx.createGain();low.gain.value=.054;hum.type='triangle';hum.connect(low).connect(filter);hum.start();
 filter.connect(gain).connect(ctx.destination);
 let lastBeep=0,prevHeight,prevPhase,stepNumber=0;
 // Interior radar tones and a short, structure-borne impulse on contact.
 function ping(frequency,end,level,duration,delay=0){
  const osc=ctx.createOscillator(),leveler=ctx.createGain(),start=ctx.currentTime+delay;
  osc.frequency.setValueAtTime(frequency,start);
  osc.frequency.exponentialRampToValueAtTime(end,start+duration);
  leveler.gain.setValueAtTime(.0001,start);
  leveler.gain.exponentialRampToValueAtTime(level,start+.008);
  leveler.gain.exponentialRampToValueAtTime(.0001,start+duration);
  osc.connect(leveler).connect(ctx.destination);
  osc.start(start);osc.stop(start+duration+.01);
 }
 const gates=[50,30,20,10,5,3,2,1];
 return (on,power,clock,moon)=>{
  if(moon){
   if(on&&prevPhase==='final'){
    if(moon.done&&moon.h===0){
     ping(126,33,.1+.14*moon.contactForce,.37);
     ping(86,46,.085,.24,.095);
     if(moon.phase==='landed'){
      ping(528,528,.055,.21,.23);
      ping(792,792,.055,.26,.38);
     }else ping(340,182,.065,.5,.25);
    }else if(moon.phase==='final'){
     const i=gates.findIndex(h=>prevHeight>h&&moon.h<=h);
     if(i>=0)ping(460+54*i,460+54*i,.046,.16);
    }
   }
   prevPhase=moon.phase;prevHeight=moon.h;
  }
  if(on&&clock!=null){
   const now=Math.ceil(-clock);
   if(now!==lastBeep&&now>=0&&now<=5){
    const tone=ctx.createOscillator(),fader=ctx.createGain(),t=ctx.currentTime;
    tone.type='sine';tone.frequency.value=now?620:950;
    fader.gain.setValueAtTime(.0001,t);fader.gain.exponentialRampToValueAtTime(.045,t+.012);
    fader.gain.exponentialRampToValueAtTime(.0001,t+(now?.16:.45));
    tone.connect(fader).connect(ctx.destination);tone.start();tone.stop(t+.48);
   }
   lastBeep=now;
  }
  if(on&&ctx.state==='suspended')ctx.resume();
  const t=ctx.currentTime;
  // Optional suit and chassis vibration. External dust and sky stay silent.
  const eva=moon?.surface;
  if(eva?.active){
   const car=eva.driving,speed=Math.abs(eva.speed);
   const step=eva.prints.at(-1);
   if(on&&!car&&step&&!step.car&&step.id!==stepNumber&&eva.clock-step.time<.16)
    ping(106,39,eva.clock-eva.landedAt<.16?.089:.034,.175);
   stepNumber=eva.serial;
   gain.gain.setTargetAtTime(on?(car?.009+.006*speed:.006):0,t,.1);
   hum.frequency.setTargetAtTime(car?68+29*speed:43,t,.085);
   filter.frequency.setTargetAtTime(car?168+speed*26:98,t,.08);
   return;
  }
  const idle=moon?.local ? .028 : .12;
  gain.gain.setTargetAtTime(on?idle+.36*power:0,t,.13);
  filter.frequency.setTargetAtTime(185+power*430,t,.17);
  hum.frequency.setTargetAtTime(44+power*31,t,.14);
 };
}
export function flightDeck(renderer,resize){
 const pilot=new Pilot(),ride=pilot.ride=new Ascent(),glass=document.createElement('dialog'),canvas=renderer.domElement;
 glass.className='flight-deck';glass.setAttribute('aria-label','Rocket cockpit');
 glass.innerHTML=`
 <div class="windshield" aria-label="Drag to steer"></div>
 <div class="launch-light" role="group" aria-label="Launch lighting" hidden>
  <button type="button" data-light="day" aria-pressed="false">Day</button>
  <button type="button" data-light="sunset" aria-pressed="true">Sunset</button>
  <button type="button" data-light="night" aria-pressed="false">Night</button>
 </div>
 <div class="deck-top"><button data-f="exit">Exit flight</button><div class="lens" role="group" aria-label="Camera"><button data-f="cabin" aria-pressed="true" title="Switch camera (C)">Cockpit</button><button data-f="outside" aria-pressed="false" title="Switch camera (C)">Exterior</button></div><div>
 ${btn('photo','Photo mode (F)')}${btn('audio','Flight and suit audio')}${btn('pause','Pause flight')}${btn('reset','Reset flight')}${btn('help','Flight controls')}</div></div>
 <div class="flight-hud">
 <div class="compass"><div></div><b></b></div>
 <div class="f-target"><i></i><span></span></div>
 <svg class="bore" viewBox="0 0 114 46"><path d="M2 23h31l6 6M112 23H81l-6 6M57 7v7"/><circle cx="57" cy="23" r="3"/></svg>
 <div class="steer-dot"></div><div class="flight-msg"></div><div class="speed-bar"><span></span><b></b></div></div>
 <button data-f="stage" hidden></button><div class="mission-strip"><span>MET</span> <b></b></div><div class="deck-rim"></div>
 <div class="flight-dash">
 <section class="subpanel pressure"><div class="dial"><i></i><b></b></div><small>ENGINE</small></section>
 <section class="drive"><div class="instrument"><label for="thrust">Throttle</label><output></output></div>
 <input type="range" id="thrust" min="0" max="100" value="0" step="1">
 <div class="drive-keys"><button data-f="brake">Brake</button><button data-f="boost">Boost</button></div></section>
 <section class="ball-panel"><div class="gyro"><div class="horizon"><i></i></div><span></span></div><small class="bank"></small></section>
 <section class="launch-unit"><div class="instrument"><label>Earth ascent</label><i></i></div><b class="count"></b><button data-f="launch">Launch</button></section>
 <section class="nav-unit"><div class="instrument"><label for="course">Destination</label><i></i></div>
 <select id="course">${pilot.worlds.map(b=>'<option value="'+b.id+'">'+name(b.id)+'</option>').join('')}</select>
 <button data-f="auto">Autopilot</button></section>
 <section class="subpanel sequence"><div><i></i> Guidance</div><div><i></i> Stage 1</div><div><i></i> Stage 2</div><div><i></i> Free flight</div></section>
 </div>
 <div class="photo-controls">
 <button data-f="return">Back to flight</button>
 <label>Zoom <input type="range" min="70" max="220" value="100" aria-label="Camera zoom"></label>
 <button data-f="save">Save PNG</button>
 </div><div class="photo-label">Photo mode · Drag to orbit</div>
 <div class="flight-help" hidden><button data-f="dismiss" aria-label="Close instructions">×</button>
 <h2>Flight controls</h2>
 <label class="steady-option"><input type="checkbox" checked> Steady flight camera</label>
 <p>Steady flight removes camera shake, automatic banking and speed zoom. It also slows turns. Press P to pause at any time.</p>
 <p>After a safe touchdown, choose <strong>Exit lander</strong>. Walk towards the blue rover. Press E nearby to climb in or step out. Return to the gold lander marker on foot to board again.</p>
 <p>W/S move forward and back, A/D turn. Shift moves faster. Space jumps on foot or brakes while driving. Allow extra stopping distance downhill. Still is a stationary overhead view. Stable follows your position without turning. C changes the view. In Follow and Helmet views, drag to look around.</p>
 <p><strong>Moon mission</strong> guides you from Earth to the lunar landing zone. <strong>Practise landing</strong> starts 100 m above the Moon with guidance on. Choose Take control to fly the final descent.</p>
 <p>In the lunar cockpit, click the live camera or press V to look down between the landing feet. ALT shows height above the pad. V/S shows vertical speed, negative when descending.</p>
 <p><strong>Fly last 15 m</strong> starts a manual descent at 0.95 m/s. Guide the crosshair towards the gold brackets. The cyan ring shows where you would drift in two seconds at your current sideways velocity. Release steering to slow the drift. At 45% thrust your vertical speed stays constant.</p>
 <p>The gold dot marks the pad. The dashed line shows where it will appear in two seconds at your current velocity. The green circle is the 15 m landing zone. Brake distance estimates how much altitude you need at full thrust to slow to 2.5 m/s.</p>
 <p>On final descent, drag or use WASD to move over the ground. Centre the radar dot. Slide thrust above 45% to slow a fall, below it to descend. Use Hold altitude or hold Space to brake. Auto land can take over. Land within 15 m of the centre, at up to 2.5 m/s down and 2 m/s sideways. After touchdown, drag to look around or lift off.</p>
 <p>Press Launch for a five-second countdown. Switch to Exterior to follow the rocket. Drag to look around. Adjust the ascent pace with the slider. Press J when prompted to release the first stage, or let guidance do it automatically. At 420 km you take control.</p>
 <p>In space, Exterior follows behind your spacecraft.</p>
 <p>Drag and hold the windshield to steer. Release to stop turning. Choose a world and press Autopilot for a guided approach and orbit.</p>
 <dl><dt>Camera</dt><dd>C</dd><dt>Photo mode</dt><dd>F to freeze and orbit</dd><dt>Separate stage</dt><dd>J when prompted</dd><dt>Steer</dt><dd>W A S D or arrow keys</dd><dt>Roll</dt><dd>Q / E</dd><dt>Throttle</dt><dd>+ / − or slider</dd><dt>Boost</dt><dd>Hold Shift</dd><dt>Brake</dt><dd>Space</dd><dt>Pause</dt><dd>P</dd><dt>Exit</dt><dd>Esc</dd></dl>
 <p>Manual input takes over from autopilot. Throttle sets cruise speed. A proximity assist keeps you above the surface.</p>
 <p class="flight-note">The launch site, lunar terrain and flight profile are illustrative. The approach compresses distance and time. Final descent uses lunar gravity with assisted steering. The timer shows compressed mission time. Arcade flight with compressed distances, fixed planet positions and assisted steering. The compass and horizon use the flight scene’s reference plane. Dust trails help show motion.</p></div>`;
 document.body.append(glass);
 const el=s=>glass.querySelector(s),button=k=>el('[data-f='+k+']'),screen=el('.windshield'),help=el('.flight-help'),throttle=el('#thrust'),course=el('#course');
 let space,paused=false,audio=false,sound=null,lastSound=0,pointer=null,boost=false,keys=new Set(),lastFrame=0;
 const clamp=MathUtils.clamp;
 let surfacePanel;
 const clear=()=>{surfacePanel?.release();keys.clear();boost=false;pointer=null;el('.steer-dot').style.display='none';};
 const setPause=v=>{
  paused=v;clear();button('pause').innerHTML=icon(v?'play':'pause');
  button('pause').title=v?'Resume flight':'Pause flight';button('pause').setAttribute('aria-label',button('pause').title);
  sound?.(audio&&!v&&help.hidden,0);
 };
 function toggleHelp(on){help.hidden=!on;clear();sound?.(audio&&!on&&!paused,0);}
 const moon=pilot.lunar=new LunarFlight();
 const stable=el('.steady-option input');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function steady(){
  pilot.steady=stable.checked||reduced.matches;
  if(moon.surface)moon.surface.steady=pilot.steady;
  if(reduced.matches)stable.checked=true;
  stable.disabled=reduced.matches;
 }
 stable.onchange=steady;reduced.addEventListener('change',steady);steady();
 const lighting=el('.launch-light');
 function launchLink(setting){
  const url=new URL(location.href);
  if(setting)url.searchParams.set('launch',setting);
  else url.searchParams.delete('launch');
  history.replaceState(history.state,'',url);
 }
 lighting.onclick=event=>{
  const option=event.target.closest('[data-light]');
  if(!option||ride.started||!ride.active)return;
  ride.light=option.dataset.light;
  launchLink(ride.light);
  for(const choice of lighting.children)choice.setAttribute('aria-pressed',String(choice===option));
  lastFrame=0;
 };
 let mission=false;
 const panel=landPanel(glass,pilot,(focus=true)=>{if(paused)setPause(false);if(focus)screen.focus();});
 surfacePanel=walkPanel(glass,pilot,clear,()=>{if(paused)setPause(false);screen.focus();},camera,setPause);
 function reset(){
  mission=false;moon.reset();panel.update(false);surfacePanel.update(false);
  clear();pilot.reset();ride.reset();course.value='moon';throttle.value=100;toggleHelp(false);setPause(false);
 }
 function toSpace(){
  clear();ride.handoff(pilot);if(mission)pilot.engage();screen.focus();setPause(false);
 }
 function ignite(){
  if(!ride.active)return;
  if(ride.started){setPause(!paused);return;}
  setPause(false);ride.launch();screen.focus();
 }
 button('launch').onclick=ignite;
 const nearMoon=()=>pilot.target.id==='moon'&&pilot.position.distanceTo(pilot.target.p)<pilot.target.r*2.75;
 function capture(){
  mission=false;clear();moon.start(pilot);screen.focus();
 }
 button('practice').onclick=()=>{
  if(!ride.active||ride.started)return;
  camera(false);
  toSpace();
  capture();
  moon.final();
 };
 button('moon').onclick=()=>{
  setPause(false);mission=true;
  if(ride.active){ignite();return;}
  if(nearMoon())capture();else pilot.engage();
  screen.focus();
 };
 function camera(outside){
  pilot.exterior=outside;
  glass.classList.toggle('exterior',outside);
  button('cabin').setAttribute('aria-pressed',String(!outside));
  button('outside').setAttribute('aria-pressed',String(outside));
  screen.focus();
 }
 button('cabin').onclick=()=>camera(false);
 button('outside').onclick=()=>camera(true);
 button('stage').onclick=()=>{
  if(!paused&&help.hidden&&ride.separate()){button('stage').hidden=true;screen.focus();}
 };
 const zoom=el('.photo-controls input');
 function photoMode(on){
  clear();
  if(on){
   pilot.photo={yaw:0,pitch:0,zoom:1,outside:!!pilot.exterior};
   zoom.value=100;camera(true);sound?.(false,0);
  }else if(pilot.photo){
   camera(pilot.photo.outside);pilot.photo=null;
  }
  glass.classList.toggle('taking-photo',on);
  lastFrame=0;
 }
 button('photo').onclick=()=>photoMode(true);
 button('return').onclick=()=>photoMode(false);
 zoom.oninput=()=>{pilot.photo.zoom=Number(zoom.value)/100;lastFrame=0;};
 button('save').onclick=()=>{
  // Export only the WebGL canvas, with no overlaid HTML controls.
  space.render(renderer,0);
  canvas.toBlob(blob=>{
   if(!blob){button('save').textContent='Try again';return;}
   const link=document.createElement('a');
   link.href=URL.createObjectURL(blob);link.download='atlas-flight-'+Date.now()+'.png';
   link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
   button('save').textContent='Save PNG';
  });
 };
 function open(){
  if(glass.open)return;
  space??=flightSpace(pilot);
  glass.prepend(canvas);glass.showModal();document.body.classList.add('piloting');
  reset();screen.focus();size();
 }
 function size(){if(glass.open)renderer.setSize(glass.clientWidth,glass.clientHeight,false);}
 window.addEventListener('resize',size);
 function exit(){
  if(!glass.open)return;
  photoMode(false);clear();sound?.(false,0);document.getElementById('viewport').append(canvas);
  glass.close();document.body.classList.remove('piloting');resize();
  launchLink(null);
 }
 document.querySelector('[data-map=flight]').onclick=()=>{open();launchLink(ride.light);};
 function openLaunch(setting){
  if(setting==='moon'||setting==='touchdown'||setting==='surface'){
   open();button('practice').click();
   if(setting==='touchdown')moon.practiseContact();
   if(setting==='surface'){
    // Use the same guidance and touchdown state as a normal landing.
    for(let i=0;i<500&&!moon.done;i++)moon.step(.1,pilot);
    if(moon.phase==='landed'){
     moon.time=2;surfacePanel.interact();
     if(!reduced.matches&&new URLSearchParams(location.search).get('view')==='stable')moon.surface.view='stable';}
   }
   setPause(true);
   return;
  }
  const option=Array.from(lighting.children).find(b=>b.dataset.light===setting);
  if(!option)return;
  open();
  option.click();
  camera(true);
 }
 window.addEventListener('hashchange',exit);
 glass.oncancel=e=>{e.preventDefault();if(pilot.photo)return photoMode(false);help.hidden?exit():toggleHelp(false);};
 window.addEventListener('blur',()=>{if(glass.open)setPause(true);});
 screen.tabIndex=-1;
 button('exit').onclick=exit;button('pause').onclick=()=>setPause(!paused);
 button('reset').onclick=reset;
 button('help').onclick=()=>toggleHelp(help.hidden);
 button('dismiss').onclick=()=>toggleHelp(false);
 button('audio').setAttribute('aria-pressed','false');
 button('audio').onclick=()=>{
  sound??=motor();audio=!audio;
  button('audio').setAttribute('aria-pressed',String(audio));sound(audio&&!paused&&help.hidden,0);
 };
 course.onchange=()=>{mission=false;pilot.manual();pilot.target=pilot.worlds.find(b=>b.id===course.value);screen.focus();};
 button('auto').onclick=()=>{clear();setPause(false);if(pilot.mode==='manual')pilot.engage();else pilot.manual();screen.focus();};
 throttle.oninput=()=>{if(ride.active){ride.power=Math.max(.12,Number(throttle.value)/100);return;}pilot.manual();pilot.throttle=Number(throttle.value)/100;};
 button('boost').onpointerdown=e=>{if(ride.active)return;boost=true;button('boost').setPointerCapture(e.pointerId);};
 button('boost').onlostpointercapture=()=>boost=false;
 button('boost').onclick=e=>{if(ride.active){toSpace();return;}if(e.detail===0){boost=true;setTimeout(()=>boost=false,1200);}};
 const brake=()=>{pilot.manual();pilot.throttle=0;pilot.velocity.multiplyScalar(.12);boost=false;};
 button('brake').onclick=()=>ride.active?(ride.started?reset():toggleHelp(true)):brake();
 screen.onpointerdown=e=>{
  if(pointer||!help.hidden)return;
  screen.focus();screen.setPointerCapture(e.pointerId);
  pointer={x:e.clientX,y:e.clientY,id:e.pointerId,dx:0,dy:0};
 };
 screen.onpointermove=e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  if(pilot.photo){
   pilot.photo.yaw-=(e.clientX-pointer.x)*.008;
   pilot.photo.pitch=clamp(pilot.photo.pitch+(e.clientY-pointer.y)*.006,-2,2);
   pointer.x=e.clientX;pointer.y=e.clientY;lastFrame=0;return;
  }
  if(moon.surface?.active){
   const w=moon.surface;
   if(w.view==='stable'||w.view==='still'||paused)return;
   const dx=clamp((e.clientX-pointer.x)*.002,-.038,.038);
   if(w.driving){w.looking=true;w.look=clamp(w.look+dx,-1.5,1.5);}
   else w.heading+=dx;
   w.pitch=clamp(w.pitch-(e.clientY-pointer.y)*.002,-.54,.52);
   pointer.x=e.clientX;pointer.y=e.clientY;return;
  }
  const p=pointer,scale=Math.min(125,glass.clientWidth*.21);
  p.dx=clamp((e.clientX-p.x)/scale,-1,1);p.dy=clamp((p.y-e.clientY)/scale,-1,1);
  Object.assign(el('.steer-dot').style,{display:'block',left:e.clientX+'px',top:e.clientY+'px'});
 };
 screen.onlostpointercapture=()=>{if(moon.surface)moon.surface.looking=false;pointer=null;el('.steer-dot').style.display='none';};
 screen.onwheel=e=>{e.preventDefault();if(moon.active&&!pilot.photo){if(moon.phase==='final')moon.control(moon.power-e.deltaY*.04);return;}if(pilot.photo){zoom.value=Number(zoom.value)-e.deltaY*.08;zoom.oninput();return;}if(ride.active){ride.power=clamp(ride.power-e.deltaY*.001,.12,1);return;}pilot.manual();pilot.throttle=clamp(pilot.throttle-e.deltaY*.001,0,1);};
 const bindings=['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','Space','ShiftLeft','ShiftRight','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Equal','Minus','KeyC','KeyF','KeyJ','KeyP'];
 window.addEventListener('keydown',e=>{
  if(!glass.open)return;
  if(e.ctrlKey||e.metaKey){if(e.code==='KeyK'){e.preventDefault();e.stopImmediatePropagation();}return;}
  if(!help.hidden)return;
  if(!pilot.photo&&moon.phase==='landed'&&e.code==='KeyE'){
   if(!e.repeat&&!paused)surfacePanel.interact();
   e.preventDefault();e.stopImmediatePropagation();return;
  }
  if(moon.surface?.active&&!pilot.photo){
   if(['KeyC','KeyV','Space'].includes(e.code)){
    if(e.code!=='Space'||!moon.surface.driving){
     if(!e.repeat){if(e.code!=='Space')surfacePanel.cycle();else if(!paused)moon.surface.jump();}
     e.preventDefault();e.stopImmediatePropagation();return;
    }
   }
  }
  if(e.code==='KeyV'&&moon.local&&!pilot.exterior&&!pilot.photo){
   if(!e.repeat)button('gear').click();
   e.preventDefault();return;
  }
  if(!bindings.includes(e.code))return;
  if(e.code==='Space'&&lighting.contains(e.target))return;
  if(e.target.matches('.moon-controls input')&&e.code.startsWith('Arrow'))return;
  if(e.target===course&&['Space','ArrowUp','ArrowDown'].includes(e.code)||e.target===throttle&&e.code.startsWith('Arrow'))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.code==='KeyF'&&!e.repeat){photoMode(!pilot.photo);return;}
  if(pilot.photo)return;
  if(e.code==='KeyC'&&!e.repeat)camera(!pilot.exterior);
  if(e.code==='KeyJ'&&!e.repeat)button('stage').click();
  if(e.code==='KeyP'&&!e.repeat)setPause(!paused);
  if(e.code==='Space'){if(ride.active){if(!e.repeat)ignite();return;}if(!moon.active)brake();}
  keys.add(e.code);
 },true);
 window.addEventListener('keyup',e=>keys.delete(e.code));
 const stick=(...codes)=>Number(codes.some(c=>keys.has(c)));
 function tick(dt){
  if(pilot.steady)dt=Math.min(dt,.065);
  const freeze=paused||!help.hidden||!!pilot.photo;
  if(!freeze){
   const change=stick('Equal')-stick('Minus');
   if(moon.active){if(change)moon.control(moon.power+change*dt*45);}
   else if(change&&ride.active)ride.power=clamp(ride.power+change*dt*.5,.12,1);
   else if(change){pilot.manual();pilot.throttle=clamp(pilot.throttle+change*dt*.48,0,1);}
   const input={yaw:stick('KeyD','ArrowRight')-stick('KeyA','ArrowLeft')+(pointer?.dx||0),
    pitch:stick('KeyW','ArrowUp')-stick('KeyS','ArrowDown')+(pointer?.dy||0),
    roll:stick('KeyE')-stick('KeyQ'),boost:boost||stick('ShiftLeft','ShiftRight'),brake:stick('Space')};
   if(moon.surface?.active){
    const touch=surfacePanel.input();
    input.yaw+=touch.yaw;input.pitch+=touch.pitch;input.brake||=touch.brake;
   }else if(pilot.steady&&moon.phase!=='final'){
    input.yaw*=.53;input.pitch*=.53;input.roll*=.46;
   }
   if(ride.active){
    ride.update(dt,input);
    if(ride.t>=duration)toSpace();
   }else if(moon.active){
    moon.step(dt,pilot,input);
   }else{
    pilot.step(dt,input);
    if(mission&&pilot.mode==='manual')mission=false;
    if(mission&&pilot.mode==='orbit')capture();
   }
  }
  if(freeze&&performance.now()-lastFrame<180)return;
  lastFrame=performance.now();
  space.render(renderer,freeze?0:dt);
  const s=pilot,c=space.camera;
  if(sound&&lastFrame-lastSound>100){sound(audio&&!freeze,moon.active?moon.thrust/100:ride.active?ride.thrust:Math.min(1,s.speed/105),ride.active&&ride.started?ride.t:null,moon);lastSound=lastFrame;}
  panel.update(paused,space.lunarTarget);
  surfacePanel.update(paused);
  lighting.hidden=!ride.active||ride.started||!!pilot.photo;
  const offer=!moon.active&&!mission&&(ride.active?!ride.started:s.target.id==='moon'&&(s.mode==='manual'||s.mode==='orbit'));
  el('.moon-options').hidden=!offer;
  button('practice').hidden=!ride.active;
  glass.classList.toggle('offer-moon',offer);
  button('moon').textContent=ride.active?'Moon mission':nearMoon()?'Land on Moon':'Fly to Moon';
  if(moon.active)return;
  const angle=new Euler().setFromQuaternion(c.quaternion,'YXZ'),deg=180/Math.PI;
  const heading=Math.round((360-angle.y*deg)%360)%360;
  el('.compass b').textContent=String(heading).padStart(3,'0')+'°';
  el('.compass div').style.backgroundPositionX=-heading*2+'px';
  el('.horizon').style.transform='rotate('+angle.z*deg+'deg) translateY('+(angle.x*21)+'%)';
  el('.bank').textContent='Pitch '+Math.round(angle.x*deg)+'°';
  const launching=ride.active;
  const staging=ride.canSeparate&&!freeze;
  button('stage').hidden=!staging;
  glass.classList.toggle('staging',staging);
  if(staging)button('stage').textContent='Separate stage  ·  J  /  Auto in '+Math.ceil((22.7-ride.t)/(.26+.74*ride.power))+' s';
  glass.classList.toggle('ascending',launching);
  const secs=launching&&ride.t<0?Math.ceil(-ride.t):Math.floor(launching?ride.t:duration+s.time);
  const counter='T'+(launching&&ride.t<0?'−':'+')+String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
  el('.mission-strip b').textContent=counter;
  const engine=launching?ride.thrust:s.mode!=='manual'?Math.min(1,s.speed/195):s.boost?1:s.throttle;
  el('.dial i').style.transform='rotate('+(-130+260*engine)+'deg)';
  el('.dial b').textContent=Math.round(100*engine)+'%';
  const lights=el('.sequence').children;
  [launching||s.mode!=='manual',launching&&ride.thrust>0&&ride.separationAge<0,launching&&ride.separationAge>.87&&ride.thrust>0,!launching].forEach((v,i)=>lights[i].classList.toggle('lit',v));
  el('label[for=thrust]').textContent=launching?'Ascent pace':'Throttle';
  button('brake').textContent=launching?(ride.started?'Abort':'Briefing'):'Brake';
  button('boost').textContent=launching?'Skip to space':'Boost';
  throttle.min=launching?12:0;
  if(launching){
   el('.f-target').hidden=true;
   button('boost').classList.remove('lit');
   el('.speed-bar b').textContent=ride.t<0?'PAD 01':'Ascent '+Math.floor(100*ride.t/duration)+'%';
   el('.speed-bar span').style.setProperty('--speed',Math.max(0,Math.round(ride.t/duration*100))+'%');
   el('.drive output').textContent=Math.round(ride.power*100)+'%';throttle.value=ride.power*100;
   el('.count').textContent=ride.started?(ride.t<0?'T−'+Math.ceil(-ride.t)+' s':ride.h<1?Math.round(ride.h*1000)+' m':ride.h.toFixed(1)+' km'):'Systems ready';
   button('launch').textContent=ride.started?(paused?'Resume ascent':'Pause ascent'):'Launch';
   el('.flight-msg').textContent=paused?'Flight paused':ride.started?(ride.t<0?ride.phase+'  ·  '+Math.ceil(-ride.t):ride.phase+(mission?' · Moon':'')):'On the pad  ·  Press Launch';
   return;
  }
  const d=s.target.p.clone().sub(s.position),inFront=d.clone().applyQuaternion(c.quaternion.clone().invert()).z<0;
  const pt=s.target.p.clone().project(c);
  const x=pt.x*(inFront?1:-1),y=pt.y*(inFront?1:-1);
  const factor=Math.max(1,Math.abs(x)/.68,Math.abs(y)/.525);
  const marker=el('.f-target');
  marker.style.left=(50+(inFront?50*x/factor:38*Math.sign(x||1)))+'%';
  marker.style.top=(50-50*y/factor)+'%';
  marker.classList.toggle('off',!inFront||factor>1);
  marker.hidden=s.mode==='orbit';
  el('.f-target span').textContent=name(s.target.id);
  const power=Math.round(s.throttle*100),auto=s.mode!=='manual';
  el('.speed-bar b').textContent='Speed '+Math.round(s.speed/2.45)+'%';
  el('.speed-bar span').style.setProperty('--speed',Math.min(100,s.speed/2.45)+'%');
  throttle.value=power;
  el('.drive output').textContent=auto?'AUTO':s.boost?'BOOST':power+'%';
  button('boost').classList.toggle('lit',!!s.boost);
  button('auto').textContent=auto?'Take control':'Autopilot';
  button('auto').setAttribute('aria-pressed',String(auto));
  el('.flight-msg').textContent=paused?'Flight paused':mission?'Moon transfer · Landing armed':s.limit>0?'Surface clearance assist':s.mode==='orbit'?'In orbit · '+name(s.target.id):auto?'Approaching '+name(s.target.id):s.boost?'Boost engaged':s.time<10&&s.speed<.1?'Drag to steer · Raise throttle to fly':'Near '+name(s.nearest.id);
 }
 return {tick,active:()=>glass.open,exit,openLaunch};
}
