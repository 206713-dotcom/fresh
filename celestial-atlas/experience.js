import {icon} from './planetarium.js';
import {LABS} from './motion-data.js';
import {COSMIC_SCALES,FUTURE_STAGES} from './cosmic-data.js';

const epochs=[
 [0,'Today','Our Sun'],[1e9,'1 billion yr','A brighter Sun'],[5e9,'5 billion yr','Core changes'],
 [7.4e9,'7.4 billion yr','Red giant'],[7999983000,'30,000 yr close-up','Nebula'],
 [8e9,'8 billion yr','White dwarf'],[20e9,'20 billion yr','Cooling star']
];
const futureCopy=[
 'Deep in the core, hydrogen fuses into helium. Follow the Sun through its next 100 billion years.',
 'As helium builds up in the core, the Sun brightens. Earth receives more energy and its oceans begin to warm.',
 'Hydrogen in the core runs low. Fusion moves into a shell around the shrinking core, and the outer layers expand.',
 'The Sun swells and cools at its surface. Mercury and Venus disappear inside it in this scenario.',
 'Stellar winds peel away the outer layers. Light from the exposed core makes the expanding gas glow.',
 'The hot, dense core is all that remains. This Earth-sized white dwarf shines with heat stored over billions of years.',
 'With no new energy from fusion, the remnant slowly fades. Surviving planets circle it in wider orbits.'
];
const scales=['Nearby stars','Milky Way','Local Group','Cosmic web','Observable universe'];
const labs=['Pulsar','Black hole','Aurora','Comet'];
const lensPaths={
 universe:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
 motion:'<path d="M3 7h5m5 0h8M3 17h10m5 0h3"/><circle cx="10" cy="7" r="2.5"/><circle cx="16" cy="17" r="2.5"/>',
 future:'<path d="M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15q-5-1-9 1-4-2-9-1zM12 6v14"/>'
};
const glyph=id=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">'+lensPaths[id]+'</svg>';
const $=(element,sel)=>element.querySelector(sel);
const seek=(root,what)=>$(root,what)?.click();
const content=(className,markup)=>{
 const n=document.createElement('div');n.className=className;n.innerHTML=markup;return n;
};
export function createExperience(app,camera,controls,canvas,chapters){
 const sections={};
 const focus=()=>app.classList.contains('focus');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let lastScene,offset='';
 const selectors={universe:'.cosmic-ui:not(.future-ui)',future:'.future-ui',motion:'.motion-ui'};
 // Chapters mount on their first visit, so each one is dressed when it appears.
 function attach(id){
  const selector=selectors[id];if(!selector||sections[id])return;
  const root=$(app,selector);
  const sim=chapters.get(id).chapter;
  root.classList.add('vista');
  const desk=$(root,'aside');
  const intro=content('vista-story',`
    <div class="planet-kicker"></div><h1></h1><p></p>
    <div class="live-data"></div>
    <div class="story-actions"><button class="open-notes">${glyph(id)}${id==='future'?'Field guide':id==='universe'?'Search & explore':'Lab controls'}</button>
      <button class="second-action"></button></div>
    <small class="scene-footnote"></small>`);
  root.append(intro);
  const close=content('close-row','<button aria-label="Close guide">&times;</button>');
  desk.prepend(close);
  const open=$(intro,'.open-notes');
  function guide(on){
   root.classList.toggle('notes-open',on);
   open.setAttribute('aria-expanded',String(on));
   if(on){desk.scrollTop=0;if(!reduced.matches)desk.animate([{transform:'translateX(-16px)',opacity:.16},{transform:'none',opacity:1}],{duration:240});}
  }
  open.onclick=()=>guide(!root.classList.contains('notes-open'));
  $(close,'button').onclick=()=>{guide(false);open.focus({preventScroll:true});};
  root.addEventListener('details',()=>guide(true));
  canvas.addEventListener('pointerdown',()=>guide(false));
  const second=$(intro,'.second-action');
  const stats=$(intro,'.live-data');
  const dock=content('vista-dock','<nav class="scene-strip" aria-label="Choose a view"></nav>');
  const strip=$(dock,'nav');
  const caption=$(intro,'.scene-footnote');
  const names=id==='future'?epochs.map(e=>e[2]):id==='motion'?labs:scales;
  strip.innerHTML=names.map((name,i)=>`<button class="scene-choice" data-pick="${i}">
    <i aria-hidden="true" class="thumb t${i}"></i><span>${name}<small>${id==='future'?epochs[i][1]:id==='universe'?COSMIC_SCALES[i].scale:['Beam geometry','Relativity','Magnetism','Orbital motion'][i]}</small></span></button>`).join('');
  root.append(dock);
  if(id==='future'){
   dock.prepend($(root,'.future-clock'));
   const compact=matchMedia('(max-width:760px)');
   const options=[...$(root,'#future-speed').options];
   const labels=options.map(o=>o.textContent);
   function playbackLabels(){
    options.forEach((o,i)=>{o.textContent=compact.matches?labels[i].split(' ')[0]:labels[i];o.title=labels[i];});
   }
   compact.addEventListener('change',playbackLabels);
   playbackLabels();
   const replay=document.createElement('button');
   replay.className='replay-wind';
   replay.innerHTML=icon('play')+'Replay nebula';
   replay.onclick=()=>{guide(false);sim.replayWind();};
   intro.append(replay);
   const dial=$(root,'.future-track');
   dial.insertAdjacentHTML('beforeend','<div class="era-rail" aria-hidden="true"><i></i></div>');
   stats.append($(root,'.future-readouts'));
   second.onclick=()=>sim.viewSystem(!root.classList.contains('wide-system'));
   caption.textContent='Illustrative timeline · time and size scales vary';
  }else if(id==='motion'){
   dock.prepend($(root,'.motion-clock'));
   stats.append($(root,'.motion-stats'));
   second.onclick=()=>{root.classList.toggle('labels-on');sim.updateGuides();};
   caption.textContent='Drag to orbit · scroll to zoom';
   const changeView=document.createElement('button');
   changeView.className='pan-control comet-lens';
   changeView.onclick=()=>sim.switchCamera();
   intro.append(changeView);
   function syncView(){
    changeView.innerHTML=icon('orbit')+(root.dataset.tracking==='true'?'Show full orbit':'Track nucleus');
   }
   new MutationObserver(syncView).observe(root,{attributes:true,attributeFilter:['data-tracking']});
   syncView();
  }else{
   second.onclick=()=>root.classList.toggle('labels-on');
   caption.textContent='Scroll out to travel farther · drag to orbit';
   const pan=document.createElement('button');
   pan.className='pan-control';
   pan.onclick=()=>sim.pan(root.dataset.pan!=='true');
   intro.append(pan);
   function syncPan(){
    const active=root.dataset.pan==='true';
    pan.innerHTML=icon(active?'pause':'play')+(active?'Pause camera':'Orbit camera');
    pan.setAttribute('aria-pressed',String(active));
   }
   new MutationObserver(syncPan).observe(root,{attributes:true,attributeFilter:['data-pan']});
   syncPan();
  }
  let key='',state='';
  new ResizeObserver(()=>{
   const b=strip.querySelector('[aria-pressed=true]');
   if(b && strip.clientWidth)strip.scrollLeft=b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2;
  }).observe(strip);
  strip.onclick=e=>{
   const b=e.target.closest('[data-pick]');if(!b)return;
   const i=+b.dataset.pick;
   guide(false);
   if(id==='future')sim.jump(epochs[i][0]);
   if(id==='universe')sim.setLevel(i);
   if(id==='motion')sim.select(LABS[i].id);
   refresh();
  };
  function refresh(){
   const wide=root.classList.contains('wide-system');
   const showLabels=root.classList.contains('labels-on');
   const index=id==='future'?Number(root.dataset.era||0):id==='motion'?
    LABS.findIndex(l=>l.id===$(root,'[data-lab][aria-pressed=true]')?.dataset.lab):
    +$(root,'[data-level][aria-current=step]')?.dataset.level;
   if(index<0||!Number.isFinite(index))return;
   const nebula=root.classList.contains('in-wind');
   const newState=showLabels+':'+wide+':'+nebula;
   const bar=$(root,'#motion-phase,#future-timeline');
   if(bar)bar.style.setProperty('--progress',(Number(bar.value)*100).toFixed(2)+'%');
   if(newState!==state){
    second.innerHTML=id==='future'?icon('orbit')+(wide?'Star view':'Orbit view'):(showLabels?'Hide labels':'Show labels');
    second.setAttribute('aria-pressed',String(id==='future'?wide:showLabels));
    state=newState;
   }
   const next=index+'-'+nebula+'-'+(nebula&&wide);
   if(key===next)return;
   key=next;
   if(id==='motion')root.classList.toggle('tracking-view',index===3);
   const label=id==='future'?FUTURE_STAGES[index].tag:id==='motion'?LABS[index].tag:('Beyond the Sun  /  0'+(index+1));
   $(intro,'.planet-kicker').textContent=label;
   $(intro,'h1').textContent=names[index];
   $(intro,'p').textContent=id==='future'?futureCopy[index]:id==='motion'?LABS[index].lead:COSMIC_SCALES[index].lead;
   if(id==='universe')stats.innerHTML='<div class="distance"><span>Reference span</span><strong>'+COSMIC_SCALES[index].scale+'</strong></div>';
   if(id==='future'){
     if(index===4&&!nebula)$(intro,'h1').textContent='Stellar winds';
     if(nebula){
       $(intro,'.planet-kicker').textContent='Planetary nebula';
       $(intro,'p').textContent=wide?'The planets that survive orbit farther out as the Sun loses mass. The expanding shell is drawn small so you can see both.':'Ultraviolet light from the exposed core makes the expanding gas glow. Drag to see the ring and two lobes from different angles.';
     }
     caption.textContent=nebula?'30,000 years in close-up. Shape and timing are illustrative.':'Illustrative timeline. Time and size scales vary.';
   }
   for(const b of strip.children){
    b.setAttribute('aria-pressed',String(+b.dataset.pick===index));
    if(+b.dataset.pick===index)strip.scrollTo({left:b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:reduced.matches?'instant':'smooth'});
   }
   if(!reduced.matches)intro.animate([{opacity:.72,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});
  }
  sections[id]={root,guide,refresh,dock};
 }
 document.addEventListener('keydown',e=>{
  const scene=sections[lastScene];if(!scene)return;
  if(e.key==='Escape')scene.guide(false);
  if(e.code==='Space'&&e.target===document.body){
   e.preventDefault();
   seek(scene.root,'#motion-play,#future-play');
  }
 });
 return {
  attach,
  switchTo(id){
    lastScene=id;offset='';camera.zoom=1;camera.updateProjectionMatrix();
    const scene=sections[id];
    if(scene){scene.guide(false);scene.refresh();}
    if(!reduced.matches)canvas.animate([{opacity:.25},{opacity:1}],{duration:470});
  },
  frame(id){
    const scene=sections[id];if(!scene)return;
    scene.refresh();
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const narrow=w<=760;
    const dock=scene.dock.offsetHeight;
    const clean=focus();
    const lab=id==='motion'?$(scene.root,'[data-lab][aria-pressed=true]')?.dataset.lab:'';
    const current=[w,h,dock,clean,id,lab].join('/');
    if(current===offset && camera.view?.enabled)return;
    offset=current;
    const x=clean||narrow?.5:.668;
    const y=clean?.50:narrow?(id==='universe'?.235:.21):.5*(h-dock)/h;
    const scale=clean?1:narrow?(id==='universe'?Math.min(.51,1.1*w/h):id==='motion'?Math.min(lab==='blackhole'?.54:.6,1.15*w/h):.53):
      id==='universe'?Math.min(1.07,.64*w/h):id==='motion'?Math.min(1.07,(lab==='blackhole'?.71:.84)*w/h):Math.min(1,.88*w/h);
    camera.setViewOffset(w,h,w*(.5-x),h*(.5-y),w,h);
    camera.zoom=scale;camera.updateProjectionMatrix();
  }
 };
}

