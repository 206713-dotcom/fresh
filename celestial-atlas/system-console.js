import {icon} from './planetarium.js';
import {daysFromDate,dateFromDays} from './astronomy-math.js';

export function systemConsole(root,config){
 const el=document.createElement('div');el.className='map-chrome';
 const opts=[['names','Object names'],['orbits','Orbit paths'],['trails','Planet trails'],['rocks','Main asteroid belt'],['ice','Kuiper belt'],['trojans','Jupiter Trojans'],['comet','Example comet']];
 el.innerHTML=`<section class="map-id"><div class="planet-kicker">Orbital atlas</div><h1>Solar System</h1>
 <div class="map-views">${[['wide','System'],['inner','Inner planets'],['top','Top view']].map(([v,t])=>'<button data-pov="'+v+'" aria-pressed="'+(v==='wide')+'">'+t+'</button>').join('')}</div></section>
 <div class="map-tools">
 <button data-map="layers" aria-expanded="false" title="Map layers">${icon('layers')}<span>Layers</span></button>
 <button data-map="in" aria-label="Zoom in">${icon('zoomIn')}</button>
 <button data-map="out" aria-label="Zoom out">${icon('zoomOut')}</button>
 <button data-map="reset" aria-label="Reset camera">${icon('reset')}</button>
 </div>
 <section class="map-options" hidden>
 <header>Map layers<button aria-label="Close map layers" data-map="layers">×</button></header>
 ${opts.map(([k,t])=>'<label>'+t+'<input checked type="checkbox" value="'+k+'"></label>').join('')}
 <p>Planet positions use approximate JPL orbits. Sizes are enlarged and distances are compressed. The belts, Trojan swarms and comet are examples.</p>
 <button data-map="science">Model and sources</button></section>
 <button class="map-close" aria-label="Close model guide" data-map="science">×</button>
 <div class="travel-modes"><button class="to-planet" data-map="planet">${icon('orbit')}Planet viewer</button>
 <button data-map="flight"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M6 13C9 6 14 3 21 3c0 7-4 13-10 15zM8 10l-4 1-2 4 5-1m7 2-1 4-4 2 1-5M6 18l-3 3"/><circle cx="15" cy="9" r="2"/></svg>Fly a rocket</button></div>
 <div class="map-hint">Drag to orbit &nbsp; · &nbsp; Scroll to zoom</div>`;
 root.append(el);
 const clock=root.querySelector('.solar-clock');
 const line=document.createElement('div');line.className='map-timeline';
 line.innerHTML=`<div><button data-map="reverse" aria-label="Reverse time" aria-pressed="false" title="Reverse time"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 12l9-7v14zm9 0 9-7v14z"/></svg></button>
 <button data-map="now">Today</button></div><div class="map-scrub"><input type="range" min="${daysFromDate('2000-01-01')}" max="${daysFromDate('2049-12-31')}" step=".1" aria-label="Simulation date"/>
 <span>2000</span><span>2010</span><span>2020</span><span>2030</span><span>2040</span><span>2050</span></div>`;
 clock.insertBefore(line,clock.querySelector('.solar-scale-note'));
 const slider=line.querySelector('input'),options=el.querySelector('section.map-options');
 slider.oninput=()=>config.date(+slider.value);
 const menu=on=>{options.hidden=!on;el.querySelector('[data-map=layers]').setAttribute('aria-expanded',String(on));};
 function close(){menu(false);root.classList.remove('map-guide');}
 function view(name){
  el.querySelectorAll('[data-pov]').forEach(b=>b.setAttribute('aria-pressed',String(name===b.dataset.pov)));
  config.view(name);
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const k=b.dataset.map;
  if(b.dataset.pov)view(b.dataset.pov);
  if(k==='layers'){root.classList.remove('map-guide');menu(options.hidden);}
  if(k==='science'){menu(false);root.classList.toggle('map-guide');}
  if(k==='planet'){close();config.planet();}
  if(k==='in'||k==='out')config.zoom(k==='in'?.72:1/.72);
  if(k==='now')config.date(daysFromDate(new Date().toISOString().slice(0,10)));
  if(k==='reverse'){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));config.reverse(on);}
  if(k==='reset')view('wide');
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 options.onchange=e=>config.layer(e.target.value,e.target.checked);
 config.canvas.addEventListener('pointerdown',close);
 return {close,mark(name){el.querySelectorAll('[data-pov]').forEach(b=>b.setAttribute('aria-pressed',String(name===b.dataset.pov)));},
 tick(days){slider.value=days;slider.setAttribute('aria-valuetext',dateFromDays(days));slider.style.setProperty('--pct',100*(days-slider.min)/(slider.max-slider.min)+'%');}};
}
