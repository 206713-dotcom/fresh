import {BODIES,BODY_MAP} from './astronomy-data.js';
import {COSMIC_OBJECTS,COSMIC_SCALES,FUTURE_STAGES} from './cosmic-data.js';
import {NEBULA_START,NEBULA_END} from './cosmic-math.js';
import {LABS} from './motion-data.js';
import {LESSONS} from './learn-data.js';
import {dayHours} from './world-renderer.js';

export function mountSearch(chapters,go){
 const dialog=document.createElement('dialog');
 dialog.className='atlas-search';
 dialog.setAttribute('aria-label','Search Celestial Atlas');
 dialog.innerHTML=`<header><input type="search" aria-label="Search the atlas" placeholder="Find a world, star, experiment or lesson…" autofocus autocomplete="off"><button aria-label="Close search">×</button></header><div class="atlas-list"></div>`;
 document.body.append(dialog);
 const input=dialog.querySelector('input'),list=dialog.querySelector('.atlas-list');
 const items=[];
 const add=(scene,name,category,run,image,alias='')=>items.push({scene,name,category,run,image,key:[name,alias,category].join(' ').toLowerCase()});
 add('solar','Solar System','Orbit map',c=>c.overview(true),'sun','comet asteroid belt planets trojans kuiper');
 for(const b of BODIES){
  const portrait=dayHours[b.id];
  add('solar',b.name,b.parent?'Moon of '+BODY_MAP[b.parent].name:'Solar System',c=>portrait?c.showGallery(b.id):c.selectBody(b.id),portrait?b.id:null,b.kind||'');
 }
 for(const b of BODIES.filter(o=>BODIES.some(m=>m.parent===o.id))){
  add('solar',b.name+' moons','Orbital playback',c=>{
   c.selectBody(b.id);
   document.querySelector('[data-solar-depth="moons"]').click();
  },dayHours[b.id]?b.id:null,'transit shadows satellites');
 }
 COSMIC_SCALES.forEach((s,i)=>add('universe',s.name,'Beyond the Sun',c=>c.setLevel(i)));
 COSMIC_OBJECTS.forEach(o=>add('universe',o.name,'Beyond the Sun',c=>c.select(o.id),null,o.kind));
 const epoch=(name,time)=>add('future',name,'Far Future',c=>{c.viewSystem(false);c.jump(time);});
 FUTURE_STAGES.forEach(o=>epoch(o.title,o.from));
 epoch('Planetary nebula',(NEBULA_START+NEBULA_END)/2);
 LABS.forEach(l=>add('motion',l.name,'Animation Lab',c=>c.select(l.id)));
 LESSONS.forEach(l=>add('learn',l.name,'Learn · '+(l.course==='igcse'?'IGCSE ':'A Level ')+l.ref,c=>c.select(l.id),null,'lesson notes quiz exam physics '+l.lead));
 function visit(item){
  dialog.close();
  if(document.getElementById('app').classList.contains('focus'))document.getElementById('focus-view').click();
  document.querySelector('.notes-open .close-row button')?.click();
  go(item.scene);item.run(chapters.get(item.scene).chapter);window.scrollTo(0,0);
 }
 function render(){
  const q=input.value.trim().toLowerCase();
  const match=items.filter(i=>q.split(/\s+/).every(word=>i.key.includes(word)));
  if(q)match.sort((a,b)=>Number(b.name.toLowerCase().startsWith(q))-Number(a.name.toLowerCase().startsWith(q)));
  list.replaceChildren();list.scrollTop=0;
  for(const item of match){
   const b=document.createElement('button');
   b.innerHTML=(item.image?'<img alt="" src="./assets/worlds/'+item.image+'-mini.png">':'<i aria-hidden="true">'+({solar:'◐',universe:'✦',future:'◷',motion:'▷',learn:'✎'})[item.scene]+'</i>')+'<span></span><small></small>';
   b.querySelector('span').textContent=item.name;b.querySelector('small').textContent=item.category;
   b.onclick=()=>visit(item);list.append(b);
  }
  if(!match.length)list.textContent='No matches. Try Jupiter, Andromeda or pulsar.';
 }
 function open(){input.value='';render();dialog.showModal();input.focus();}
 document.getElementById('atlas-find').onclick=open;
 dialog.querySelector('header button').onclick=()=>dialog.close();
 input.oninput=render;
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open)dialog.close();else open();return;}
  if(!dialog.open)return;
  if(e.key==='Escape')e.stopPropagation();
  if(e.key==='Enter'&&e.target===input){e.preventDefault();list.firstElementChild?.click();}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();
   if(e.target===input)list.firstElementChild?.focus();
   else if(e.key==='ArrowDown')e.target.nextElementSibling?.focus();
   else (e.target.previousElementSibling||input).focus();
  }
 },true);
}
