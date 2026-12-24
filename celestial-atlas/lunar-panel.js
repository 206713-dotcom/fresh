import {hover, limits} from './lunar-model.js';

const phases = {
 capture: ['Lunar orbit', 'Acquiring the landing site'],
 approach: ['Powered approach', 'Descending toward the survey station'],
 final: ['Final descent', ''],
 landed: ['Touchdown', 'Drag to look around the landing site'],
 hard: ['Landing incomplete', 'Retry with auto-land guidance'],
 depart: ['Lifting off', 'Climbing back toward lunar orbit'],
};
const readings = [
 ['Altitude', 'm'], ['Vertical speed', 'm/s'], ['Sideways drift', 'm/s'], ['Pad distance', 'm'],
];

function drawRadar(canvas, moon) {
 const ctx = canvas.getContext('2d');
 const range = Math.max(24, moon.distance * 1.16);
 const scale = 140 / range;
 const x = 150 - moon.x * scale, y = 150 - moon.z * scale;
 ctx.clearRect(0, 0, 300, 300);
 ctx.save();
 ctx.beginPath();
 ctx.arc(150, 150, 140, 0, 2 * Math.PI);
 ctx.clip();
 ctx.translate(150,150);
 for(let i=0;i<36;i++){
  ctx.fillStyle=i%3?'#699ba9':'#cafbff';
  ctx.fillRect(-1,-140,i%3?2:3,i%3?5:10);
  ctx.rotate(Math.PI/18);
 }
 ctx.beginPath();
 ctx.arc(0,0,70,0,Math.PI*2);
 ctx.strokeStyle='#6dc6dc50';ctx.lineWidth=2;ctx.stroke();
 ctx.translate(-150,-150);
 ctx.beginPath();
 ctx.arc(150, 150, limits.offset * scale, 0, 2 * Math.PI);
 ctx.fillStyle = '#60ebbc15';
 ctx.fill();
 ctx.strokeStyle = '#7bf1cb';
 ctx.lineWidth = 2.5;
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(x, y);
 ctx.lineTo(x - 2 * moon.vx * scale, y - 2 * moon.vz * scale);
 ctx.strokeStyle = '#ffce83';
 ctx.lineWidth = 4;
 ctx.setLineDash([6, 5]);
 ctx.stroke();
 ctx.beginPath();
 ctx.setLineDash([]);
 ctx.arc(150,150,14,0,2*Math.PI);
 ctx.strokeStyle='#adf6ff';ctx.lineWidth=2;
 ctx.stroke();
 ctx.beginPath();
 ctx.arc(x, y, 9, 0, 2 * Math.PI);
 ctx.fillStyle = '#ffce83';
 ctx.shadowColor = '#ffb459';
 ctx.shadowBlur = 16;
 ctx.fill();
 ctx.restore();
}

function drawProfile(canvas, history) {
 const ctx = canvas.getContext('2d');
 const {width, height} = canvas;
 const start = history[0][0], duration = Math.max(20, history.at(-1)[0] - start);
 const ceiling = Math.max(15, ...history.map(point => point[1]));
 ctx.clearRect(0, 0, width, height);
 ctx.beginPath();
 let x, y;
 for (const [time, altitude] of history) {
  x = 6 + (width - 12) * (time - start) / duration;
  y = 6 + (height - 12) * (1 - altitude / ceiling);
  ctx.lineTo(x, y);
 }
 ctx.lineWidth = 4;
 ctx.strokeStyle = '#8ce3ff';
 ctx.stroke();
 ctx.lineTo(x, height);
 ctx.lineTo(6, height);
 ctx.fillStyle = '#62c9ff26';
 ctx.fill();
 ctx.beginPath();
 ctx.arc(x, y, 5, 0, Math.PI * 2);
 ctx.fillStyle = '#cafaff';
 ctx.fill();
}

export function landPanel(glass, pilot, ready) {
 const moon = pilot.lunar;
 glass.insertAdjacentHTML('beforeend',`
 <div class="moon-options" hidden>
  <button type="button" data-f="moon" class="moon-go">Moon mission</button>
  <button type="button" data-f="practice">Practise landing</button>
 </div>
 <div class="lunar-fade" aria-hidden="true"></div>
 <section class="moon-hud" aria-label="Lunar flight instruments">
  <header class="moon-heading">
   <p class="moon-destination">Earth <i></i> Moon</p>
   <h2 aria-live="polite"></h2>
   <p class="moon-mode"></p>
   <button type="button" data-f="resumeMoon" hidden>Resume descent</button>
   <button type="button" data-f="lastMetres" hidden>Fly last 15 m</button>
  </header>
  <svg class="pad-guide" aria-hidden="true">
   <line stroke-dasharray="4 5" stroke-width="2"/>
   <circle r="7" fill="none" stroke-width="2"/>
   <g stroke="#ffcf7b" stroke-width="2.5" fill="none">
    <path d="M-7 -16h-9v9 M7 -16h9v9 M-7 16h-9v-9 M7 16h9v-9"/>
    <circle r="2" fill="#ffcf7b"/>
   </g>
  </svg>
  <div class="lander-glass" aria-hidden="true">
   <div class="landing-tape alt-tape"><small>ALT · m</small><b></b><i></i></div>
   <svg viewBox="0 0 120 32" fill="none" stroke="currentColor" stroke-width="1.7">
    <path d="M0 10H36L50 22 M70 22L84 10H120 M60 0v7"/><circle cx="60" cy="15" r="3"/>
   </svg>
   <div class="landing-tape rate-tape"><small>V/S · m/s</small><b></b><i></i></div>
  </div>
  <div class="moon-marker" aria-hidden="true" hidden><span>Landing zone</span></div>
  <div class="moon-bottom">
  <div class="moon-radar">
   <span>Landing radar</span>
   <canvas class="moon-sight" width="300" height="300" aria-label="Pad position and two-second drift prediction"></canvas>
   <small>Centre the gold dot</small>
   <div class="moon-braking">Brake distance <strong></strong></div>
  </div>
  <div class="moon-instruments">
  <dl class="moon-readings" aria-label="Landing telemetry">
   ${readings.map(([label, unit]) => '<div><dt>'+label+'</dt><dd><b></b><small>'+unit+'</small></dd></div>').join('')}
  </dl>
  <div class="moon-profile">
   <div>Descent <span></span></div>
   <canvas width="340" height="96" aria-label="Altitude over time during final descent"></canvas>
  </div>
  </div>
  <div class="moon-board">
   <div class="contact-row"><span>Radar</span><span>Engine</span><span>Contact</span></div>
   <p class="moon-note"></p>
   <div class="moon-board-row">
    <section class="moon-controls">
     <label for="lunar-thrust">Landing thrust</label> <output for="lunar-thrust"></output>
     <input id="lunar-thrust" type="range" min="0" max="100" value="45" step="1">
     <div class="thrust-scale"><span>0%</span><span>45% hover</span><span>100%</span></div>
    </section>
    <section class="moon-keys" aria-label="Lunar controls">
     <button type="button" data-f="assist">Take control</button>
     <button type="button" data-f="stabilise">Hold altitude</button>
     <button type="button" data-f="orbit">Return to orbit</button>
    </section>
   </div>
  </div>
  <button type="button" class="gear-screen" data-f="gear" aria-label="Switch between forward and landing gear cameras" aria-pressed="false" title="Swap camera views (V)">
   <span class="gear-feed"></span>
   <span class="gear-label">Gear cam</span>
   <svg viewBox="0 0 24 24"><path d="M4 10V4h6M14 4h6v6M4 14v6h6m4 0h6v-6"/></svg>
  </button>
  </div>
 </section>`);

 const el = selector => glass.querySelector(selector);
 const btn = id => el('[data-f=' + id + ']');
 const slider = el('#lunar-thrust');
 const heading = el('.moon-heading h2');
 const mode = el('.moon-mode');
 const note = el('.moon-note');
 const telemetry = el('.moon-instruments');
 const values = telemetry.querySelectorAll('dd b');
 const profile = el('.moon-profile');
 const chart = profile.querySelector('canvas');
 let lastSample;
 const marker = el('.moon-marker');
 const radar = el('.moon-radar');
 const sight = el('.moon-sight');
 const braking = el('.moon-braking');
 const assist = btn('assist'), hold = btn('stabilise'), orbit = btn('orbit');
 const gear=btn('gear'),label=el('.gear-label');
 const resume=btn('resumeMoon');
 const lastMetres=btn('lastMetres');
 const guide=el('.pad-guide'),[line,ring,box]=guide.children;
 lastMetres.onclick=()=>{
  if(pilot.exterior)btn('cabin').click();
  moon.practiseContact();ready();
 };
 resume.onclick=()=>ready();
 const annunciators=el('.contact-row').children;
 const tapes=glass.querySelectorAll('.landing-tape');
 pilot.landingScreen=el('.gear-feed');
 gear.onclick=()=>{
  if(!moon.local||pilot.exterior)return;
  moon.downView=!moon.downView;
  el('.windshield').focus();
 };

 slider.oninput = () => { ready(false); moon.control(Number(slider.value)); };
 assist.onclick = () => {
  ready();
  if (moon.phase==='hard' && moon.practice) moon.practiseContact();
  else if (moon.done || moon.phase === 'approach') moon.final();
  else if (moon.auto) moon.control(moon.power);
  else { moon.holding = false; moon.auto = true; }
 };
 hold.onclick = () => {
  ready();
  if (moon.holding) moon.control(hover);
  else moon.holdAltitude();
 };
 orbit.onclick = () => { ready(); moon.depart(); };

 function update(paused, target) {
  const active = moon.active;
  glass.classList.toggle('on-moon', active);
  if (!active||moon.surface?.active) return;
  const phase = moon.phase, final = phase === 'final';
  const capture = phase === 'capture', leaving = phase === 'depart';
  const [title, instruction] = phases[phase];
  glass.dataset.lunarPhase = phase;
  glass.classList.toggle('lunar-seat',moon.local&&!pilot.exterior);
  glass.classList.toggle('downward',moon.downView&&!pilot.exterior);
  gear.hidden=!moon.local||pilot.exterior;
  gear.setAttribute('aria-pressed',String(moon.downView));
  label.textContent=moon.downView?'Forward':'Gear cam';
  annunciators[0].classList.toggle('live',moon.local);
  annunciators[1].classList.toggle('live',moon.thrust>0);
  annunciators[2].classList.toggle('live',moon.done&&moon.h===0);
  el('.lunar-fade').style.opacity = moon.fade;
  const status = paused ? (final&&moon.time===0?(moon.practice?'Manual landing':'Moon landing'):'Paused') : title;
  lastMetres.hidden=!(phase==='landed'||(final&&paused&&moon.time===0&&!moon.practice));
  resume.hidden=!paused||!final;
  if(!resume.hidden)resume.textContent=moon.time===0?'Begin descent':'Resume descent';
  if (heading.textContent !== status) heading.textContent = status;
  mode.textContent = moon.done ? (moon.reason || 'Lunar survey station') : final
   ? (moon.auto ? 'Auto-land guidance' : moon.holding ? 'Altitude hold' : 'Manual control') : 'Flight guidance';
  el('.moon-controls').hidden = !final;
  telemetry.hidden = capture;
  radar.hidden = !final;
  const h = moon.h;
  guide.style.display=final&&moon.downView&&!pilot.exterior&&target?.pad?'block':'none';
  if(guide.style.display==='block'){
   const w=glass.clientWidth,b=glass.clientHeight,px=(target.pad.x+1)*w/2,py=(1-target.pad.y)*b/2;
   const dx=(1+target.drift.x)*w/2,dy=(1-target.drift.y)*b/2;
   box.setAttribute('transform','translate('+px+' '+py+')');
   line.setAttribute('x1',w/2);line.setAttribute('y1',b*.42);
   line.setAttribute('x2',dx);line.setAttribute('y2',dy);
   ring.setAttribute('cx',dx);ring.setAttribute('cy',dy);
   ring.style.display=moon.drift<.1?'none':'';
  }
  const numbers = [h >= 10 ? Math.round(h) : h.toFixed(1), moon.vy.toFixed(1), moon.drift.toFixed(1), moon.distance.toFixed(1)];
  const unsafe = [false, moon.vy < -limits.sink, moon.drift > limits.drift, moon.distance > limits.offset];
  if(!pilot.exterior&&moon.local){
   for(let i=0;i<2;i++){
    const rate=i===1,reading=rate?moon.vy:h;
    const tape=tapes[i];
    tape.querySelector('b').textContent=numbers[i];
    tape.style.setProperty('--shift',((reading*(rate?24:6))%48)+'px');
    tape.classList.toggle('caution',rate&&unsafe[i]&&h<18);
   }
  }
  values.forEach((value, index) => {
   value.textContent = numbers[index];
   value.closest('div').classList.toggle('unsafe', unsafe[index] && (h < 18 || moon.done));
  });
  if (Number(slider.value) !== Math.round(moon.power)) slider.value = moon.power;
  el('.moon-controls output').textContent = Math.round(moon.thrust) + '%';
  assist.hidden = capture || leaving;
  assist.textContent = moon.done ? (phase==='hard'&&moon.practice?'Retry 15 m':'Retry landing') : final ? moon.auto ? 'Take control' : 'Auto land' : 'Skip to final';
  hold.hidden = !final;
  hold.setAttribute('aria-pressed', String(moon.holding));
  hold.textContent = moon.holding ? 'Release hold' : 'Hold altitude';
  orbit.hidden = capture || leaving;
  orbit.textContent = phase === 'landed' ? 'Lift off' : 'Return to orbit';

  profile.hidden = !final && !moon.done;
  if (!profile.hidden && lastSample !== moon.history.at(-1)) {
   lastSample = moon.history.at(-1);
   drawProfile(chart, moon.history);
   profile.querySelector('span').textContent = lastSample[0].toFixed(1) + ' s';
  }
  const brakeNow = moon.brakingDistance > 0 && h < moon.brakingDistance + Math.max(3, -moon.vy);
  if(final&&!paused&&h<21){
   const cue=brakeNow?'Brake now':unsafe[3]?'Align with pad':unsafe[2]?'Reduce drift':unsafe[1]?'Slowing descent':'Ready for contact';
   mode.textContent=moon.holding?'Altitude hold':cue;
   if(!moon.auto&&!brakeNow&&moon.distance>2.5){
    const forward=moon.z>0?'Forward':'Back';
    const across=moon.x>0?'left':'right';
    const direction=Math.abs(moon.x)<2?forward:Math.abs(moon.z)<2?across:forward+' '+across;
    mode.textContent=moon.drift>limits.drift&&moon.distance<5?'Ease off steering':direction+' · '+moon.distance.toFixed(1)+' m';
   }
  }
  if (final) {
   drawRadar(sight, moon);
   braking.querySelector('strong').textContent = moon.brakingDistance.toFixed(1) + ' m';
   braking.classList.toggle('urgent', brakeNow);
  }
  marker.hidden = !target?.visible || (phase !== 'approach' && !final);
  if (!marker.hidden) {
   marker.style.setProperty('--x', target.x + '%');
   marker.style.setProperty('--y', target.y + '%');
  }

  let tip = instruction;
  if (final) {
   tip = moon.auto ? 'Take control to fly the landing yourself' : 'Drag or use WASD to line up with the pad';
   if (h < 21) tip = 'Landing limits · 2.5 m/s down · 2 m/s sideways';
   if (moon.holding) tip = 'Altitude hold engaged. Steer towards the pad or adjust thrust to descend.';
   else if (!moon.auto && brakeNow) tip = 'Brake now. Raise thrust or hold Space.';
  }
  if (moon.done) {
   const failed = unsafe.findIndex(Boolean);
   if (failed > 0 && h === 0) {
    const tolerances = ['', limits.sink+' m/s down', limits.drift+' m/s', limits.offset+' m'];
    tip = readings[failed][0] + ' exceeded the limit of ' + tolerances[failed] + '.';
   } else if (phase === 'landed' && pilot.exterior) tip = 'Use photo mode to orbit the lander';
  }
  telemetry.classList.toggle('recorded', moon.done);
  if(moon.local&&!pilot.exterior){
   if(moon.phase==='landed')tip=moon.downView?'Select Forward to look around':'Engine off · Drag to look around';
   else if(final){
    if(brakeNow&&!moon.auto)tip='Raise thrust or hold Space to brake';
    else if(moon.holding)tip='Holding altitude · Drag to steer';
    else if(moon.auto)tip=moon.downView?'Gold marks pad centre · Cyan shows drift in 2 s':'Auto land · Select the camera to swap views';
    else if(moon.distance<2.5)tip='Release steering · Land below 2.5 m/s';
    else tip=moon.downView?'Steer toward the gold target · WASD or drag':'Drag to steer · Hold Space to brake';
   }
  }
  if(phase==='landed')tip='Exit the lander to walk or drive the rover';
  note.textContent = tip;
 }
 return {update};
}
