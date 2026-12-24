// Each scrub window spans one revolution of the innermost displayed moon.
// Keep continuous time for the slower moons when that window rolls over.
export function lunarClock(root,reduced){
 const el=document.createElement('div');
 el.className='lunar-control';
 el.innerHTML=`<button class="lunar-play" aria-label="Pause moons">Ⅱ</button>
 <div><small>Moon orbits</small><output></output></div>
 <select aria-label="Moon playback speed"><option value=".125">⅛ speed</option><option value=".5">½ speed</option><option value="1" selected>1× speed</option><option value="4">4× speed</option><option value="-1">Reverse</option></select>
 <div class="lunar-seek"><input aria-label="Moon orbital time" type="range" min="0" max="1" step=".0001"><span></span></div>
 <button class="lunar-restart" aria-label="Restart moon orbits" title="Restart moon orbits">↺</button>`;
 root.querySelector('.solar-clock').append(el);
 const [play,reset]=el.querySelectorAll('button'),seek=el.querySelector('input'),speed=el.querySelector('select'),out=el.querySelector('output');
 let running=false,system,start=0,period=1;
 function set(state){
  running=state;
  play.textContent=state?'Ⅱ':'▶';
  play.setAttribute('aria-label',state?'Pause moons':'Play moons');
 }
 function sync(reframe=true){
  const d=system.elapsed;
  if(reframe)start=Math.floor(d/period)*period;
  seek.value=(d-start)/period;
  const label=d.toFixed(2)+' days';
  if(label!==out.value)out.value=label;
  seek.setAttribute('aria-valuetext',label);
 }
 play.onclick=()=>set(!running);
 reset.onclick=()=>{system.seek(0);sync();};
 speed.onchange=()=>set(true);
 seek.oninput=()=>{set(false);system.seek(start+period*Number(seek.value));sync(false);};
 return {
  bind(rig){
   system=rig;root.classList.toggle('has-moons',!!rig);
   if(!rig)return;
   period=rig.entries[0].moon.periodDays;
   el.querySelector('span').textContent=rig.entries[0].moon.name+' orbit · '+period.toFixed(2)+' days';
   speed.value='1';set(!reduced.matches);sync();
  },
  tick(dt){
   if(!running)return 0;
   const delta=dt*Number(speed.value);
   system.update(delta);sync();return delta;
  }
 };
}
