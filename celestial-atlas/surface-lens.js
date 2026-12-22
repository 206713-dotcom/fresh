import * as T from 'three';
import {surfaceUV,wrap,coords,targets,route,toUV,elevation,terrainScale,sights,terrain,gapAt} from './lens-math.js';
import {lensSurface} from './lens-material.js';
import {debris,plasma,limb} from './lens-effects.js';

const vec=(...p)=>new T.Vector3(...p);
const clamp=T.MathUtils.clamp;
const tau=Math.PI*2;
const giants=['jupiter','saturn','uranus','neptune'];
const rings={jupiter:[1.66,1.8],saturn:[1.23,2.31],neptune:[2.15,2.3,2.54],uranus:[1.68,1.79,1.89,1.95,2.01]};
export function surfaceLens({camera,controls,group,canvas,flyTo}){
 const app=document.getElementById('app'),page=document.getElementById('exploration-page');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const panel=document.createElement('section');
 panel.className='lens-view';panel.hidden=true;
 panel.innerHTML=`<div class="lens-top"><button data-lens="back"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>Back to globe</button>
 <div class="lens-telemetry"><span class="lens-address"></span><span class="lens-alt"></span></div>
 <div class="lens-actions"><button data-lens="tour"><svg viewBox="0 0 24 24"><path d="m3 10 18-7-7 18-3-8zM11 13 21 3"/></svg><span>Flyover</span></button><button data-lens="play"></button></div></div>
 <div class="lens-target" aria-hidden="true"></div>
 <button data-lens="relief" hidden></button>
 <div class="lens-caption"><span class="lens-eyebrow"></span><h2 aria-live="polite"></h2><div class="lens-note"></div><div class="lens-places"></div></div>
 <div class="lens-dock"><button data-lens="view"></button><button data-lens="layer"></button>
 <button data-lens="light" aria-expanded="false">Sunlight</button>
 <div class="lens-light" hidden><label for="solar-angle">Sun height <output></output></label>
 <input id="solar-angle" type="range" min="-16" max="90" step="1" value="37">
 <div><span>Twilight</span><span>Overhead</span></div></div>
 <div class="lens-scale"><button data-lens="minus" aria-label="Zoom out">−</button><input aria-label="Close-up zoom" type="range" min="0" max="100"><button data-lens="plus" aria-label="Zoom in">+</button></div>
 <button data-lens="info" aria-label="About the model" aria-expanded="false">i</button></div>
 <div class="lens-info" hidden></div>`;
 page.append(panel);
 const get=s=>panel.querySelector(s),btn=k=>get('[data-lens='+k+']'),range=get('.lens-scale input'),sun=get('#solar-angle');
 const cast=new T.Raycaster();
 let scene=null,current,point,zoom,distance,pitch,angle,drift,cameraTime,elapsed,paused,shown,ring,saved,state,effects,gridLoaded;
 let gaps=null;
 const ground=()=>gridLoaded&&!(current==='venus'&&shown);
 const touches=new Map();let pinch=0;
 const active=()=>!!scene;
 const beacon=document.createElement('button');
 beacon.className='world-beacon';beacon.hidden=true;page.append(beacon);
 let beaconPick;
 let pinned=false,trip=null,tour=null,tap=null,natural=false,gridStrength=0,lastLabel='';
 const reticle=get('.lens-target'),note=get('.lens-note'),alt=get('.lens-alt');
 const sphere=new T.Sphere(vec(0,0,-42),42);
 beacon.onpointerdown=()=>{pinned=true;};
 for(const evt of ['pointercancel','pointerup','blur','pointerleave'])beacon.addEventListener(evt,()=>{pinned=false;});
 beacon.onclick=()=>{
  if(!beaconPick)return;
  const {globe,body,place,u,v}=beaconPick;
  open(globe,body,{uv:[u,v]});
  placesButton(place)?.click();
 };
 const placesButton=name=>Array.from(panel.querySelectorAll('[data-stop]')).find(b=>b.dataset.stop===name);
 function mark(globe,body){
  if(pinned&&body===beaconPick?.body&&!scene)return;
  if(!body||!globe||scene||app.classList.contains('focus')||app.dataset.scene!=='solar'){beacon.hidden=true;return;}
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const turn=globe.ball.material.uniforms.turn.value;
  camera.updateMatrixWorld();globe.model.updateWorldMatrix(true,true);
  const center=globe.ball.getWorldPosition(vec());
  const viewing=camera.position.clone().sub(center);
  for(const [place,lat,lon] of targets[body.id]){
   const u=lon/360+.5,v=lat/180+.5,a=tau*(u+turn),b=lat*Math.PI/180;
   const pos=globe.ball.localToWorld(vec(-Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)).multiplyScalar(42));
   const normal=pos.clone().sub(center);
   if(normal.dot(viewing)<normal.lengthSq()+8*viewing.length())continue;
   pos.project(camera);
   const x=w*(.5+.5*pos.x),y=h*(.5-.5*pos.y);
   if(x<18||y<36||x>w-28||y>h*.78||pos.z>1)continue;
   if(w>760&&(x<w*.4||x>w-115))continue;
   if(w<=760&&(y>h*.39||x>w-60||x<44))continue;
   beacon.hidden=false;
   if(beacon.textContent!==place)beacon.textContent=place;
   beacon.classList.toggle('west',x>(w<=760?w*.5:w-236));
   beacon.style.left=x+'px';beacon.style.top=y+'px';
   beaconPick={globe,body,place,u,v};
   return;
  }
  beacon.hidden=true;
 }
 function pick(event,globe){
  camera.updateMatrixWorld();globe.model.updateWorldMatrix(true,true);
  const rect=canvas.getBoundingClientRect();
  cast.setFromCamera(new T.Vector2(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height),camera);
  for(const hit of cast.intersectObjects(globe.belt.visible?[globe.ball,globe.belt]:[globe.ball],false)){
   if(hit.object===globe.ball)return {uv:surfaceUV(hit.uv,globe.ball.material.uniforms.turn.value)};
   const id=globe.ball.userData.body;
   const r=globe.belt.worldToLocal(hit.point.clone()).length()/42;
   if(id==='saturn'?r>=1.22&&r<=2.32:rings[id]?.some(x=>Math.abs(x-r)<.04))return {radius:r};
  }
 }
 function updatePlay(){btn('play').textContent=paused?'Play motion':'Pause motion';}
 function mode(){
  btn('view').textContent=pitch>0?'Overhead':'Angle view';
  btn('layer').hidden=!!ring||!['venus','earth',...giants].includes(current);
  btn('light').hidden=!!ring||current==='sun';
  btn('layer').textContent=giants.includes(current)?(shown?'Hide wisps':'Show wisps'):current==='venus'?(shown?'See terrain':'Clouds'):(shown?'Hide clouds':'Show clouds');
  state.veil.value=shown?1:0;
  updateRelief();address();
  if(current==='venus')get('.lens-eyebrow').textContent=shown?'Venus  /  Cloud deck':gridLoaded?'Venus  /  Terrain · USGS Magellan':'Venus  /  Surface study';

 }
 function address(){
  alt.hidden=!ground();
  if(ground()){
   if(gapAt(gaps,point)){alt.textContent='Map gap · interpolated';return;}
   const m=elevation(gridLoaded,point,current);
   alt.textContent=current==='earth'&&m<1?'Sea level or below':'≈ '+(Math.round(m/100)/10).toFixed(1)+' km elevation';
  }
  get('.lens-address').textContent=ring?ring.toFixed(2)+' planetary radii':coords(...point);
 }
 function title(label){
  lastLabel=label;
  get('h2').textContent=label;
  note.textContent=ring?'Drag to change your view of the ring plane.':'Tap a spot to move closer or drag to explore.';
  if(giants.includes(current)&&!ring)note.textContent=shown?'Two moving cloud layers · Tap to explore.':'Lower cloud deck · Tap to explore.';
  if(trip)note.textContent='Flying to '+label+'…';
  if(tour){
   const index=(tour.first+tour.step)%targets[current].length;
   note.textContent=(tour.step+1)+' / '+targets[current].length+'   '+(trip?'Approaching '+label:sights[current][index]);
  }
  panel.classList.toggle('in-flight',!!trip);
  for(const b of panel.querySelectorAll('[data-stop]'))b.setAttribute('aria-pressed',String(b.textContent===label));
 }
 function open(globe,body,hit){
  if(scene||!hit)return;
  pinned=false;beacon.hidden=true;current=body.id;ring=hit.radius;
  const src=globe.ball.material.uniforms;
  point=hit.uv||[.5,.5];
  saved={pos:camera.position.clone(),target:controls.target.clone(),near:camera.near,view:camera.view?.enabled?{...camera.view}:null,scroll:window.scrollY,zoom:camera.zoom,focus:document.activeElement};
  flyTo(saved.pos,saved.target,true);
  controls.enabled=false;camera.clearViewOffset();camera.zoom=1;camera.near=.12;camera.updateProjectionMatrix();
  group.visible=false;scene=new T.Group();group.parent.add(scene);
  panel.hidden=false;app.classList.add('looking');window.scrollTo(0,0);
  btn('back').focus({preventScroll:true});get('.lens-info').hidden=true;btn('info').setAttribute('aria-expanded','false');
  zoom=ring?9:current==='sun'?8:src.kind.value>=5?19:13;distance=reduced.matches?zoom:98;
  pitch=ring?1.29:current==='sun'?1.16:1.04;angle=reduced.matches?pitch:0;elapsed=0;cameraTime=0;paused=reduced.matches;drift=0;
  shown=giants.includes(current)||src.veil.value>.5;gridLoaded=false;gaps=null;trip=tour=tap=null;natural=false;gridStrength=0;
  reticle.hidden=!!ring;btn('tour').hidden=!!ring;btn('relief').hidden=true;updateTour();
  sun.value=37;sun.oninput();showLight(false);
  state={frame:{value:new T.Matrix3()},relief:{value:0},time:{value:0},veil:{value:1},sunAngle:{value:.64}};
  const own=scene;
  effects=null;
  if(ring)effects=debris(scene,ring,globe);
  else{
   scene.add(lensSurface(globe,current,state,(ok,mask)=>{if(scene!==own)return;gridLoaded=ok;gaps=mask;credit();mode();}));
   limb(scene,current);
   if(current==='sun')effects=plasma(scene);
  }
  const name=ring?'Ring plane':current==='sun'?'Photosphere':src.kind.value>=5?'Cloud tops':'Regional view';
  function credit(){
   get('.lens-eyebrow').textContent=body.name+'  /  '+(gridLoaded?'Terrain · '+terrain[current].source:ring?'Particle model':current==='sun'?'Plasma model':src.kind.value>=5?'Atmosphere model':'Surface study');
   const source=gridLoaded?terrain[current].url:body.source;
   get('.lens-info').innerHTML='<strong>'+body.name+' in close-up</strong><p>Drag to explore. Scroll or pinch to zoom. Switch the viewing angle to see the profile.</p><p>'+(ring?'The radius comes from the point you chose. Sizes, spacing and particle motion are illustrative.':gridLoaded?'The crosshair samples a 4,096 × 2,048 height grid. Heights are approximate. '+terrain[current].note+' Toggle relief to switch between true proportions and exaggerated terrain. Sun height sets the local lighting at the crosshair. Lighting and motion are illustrative.':giants.includes(current)?'The lower cloud deck and higher wisps move at different speeds. Toggle the upper clouds to see their shadows. Jet speeds, heights and storm locations are illustrative. This is a weather model, not a live observation.':'Relief, motion and lighting are illustrative. Coordinates describe the texture.')+'</p><a href="'+source+'" target="_blank" rel="noopener">'+(gridLoaded?terrain[current].source:'NASA · '+body.name)+'</a>';
  }
  credit();
  const places=get('.lens-places');places.replaceChildren();
  if(!ring)targets[current].forEach(([place,lat,lon])=>{
   const b=document.createElement('button');b.dataset.stop=place;b.textContent=place;
   b.onclick=()=>{stopTour();visit([place,lat,lon]);};
   places.append(b);
  });
  title(name);mode();updatePlay();address();adjust(zoom);update(0);
 }
 function close(){
  if(!scene)return;
  scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose();});
  scene.removeFromParent();scene=null;touches.clear();pinch=0;trip=tour=tap=null;gridLoaded=false;
  group.visible=true;panel.hidden=true;app.classList.remove('looking');
  controls.enabled=true;camera.near=saved.near;camera.zoom=saved.zoom;
  if(saved.view){const v=saved.view;camera.setViewOffset(v.fullWidth,v.fullHeight,v.offsetX,v.offsetY,v.width,v.height);}
  camera.updateProjectionMatrix();
  flyTo(saved.pos,saved.target,true);canvas.style.cursor='';
  window.scrollTo(0,saved.scroll);saved.focus?.focus?.({preventScroll:true});
 }
 function adjust(val){zoom=clamp(val,5,38);range.value=100*Math.log(38/zoom)/Math.log(38/5);}
 function updateTour(){
  btn('tour').setAttribute('aria-pressed',String(!!tour));
  get('[data-lens=tour] span').textContent=tour?'End tour':'Flyover';
  panel.classList.toggle('touring',!!tour);
 }
 function stopTour(){
  tour=null;trip=null;updateTour();
  if(lastLabel)title(lastLabel);
 }
 function interrupt(){
  if(!tour&&!trip)return;
  const moving=!!trip;
  stopTour();adjust(distance);pitch=angle;mode();
  if(moving)title('Regional view');
 }
 function updateRelief(){
  btn('relief').hidden=!ground();
  if(!gridLoaded)return;
  btn('relief').textContent=natural?'True scale':'Relief ×'+Number((1/terrainScale(current)).toFixed(1));
  btn('relief').title=natural?'Exaggerate terrain':'Use true proportions';
  btn('relief').setAttribute('aria-pressed',String(natural));
 }
 function height(uv){
  const m=elevation(gridLoaded,uv,current);
  const {step,lift}=terrain[current];return m*lift/(255*step)*state.relief.value;
 }
 function inspect(event){
  const r=canvas.getBoundingClientRect();
  cast.setFromCamera(new T.Vector2(2*(event.clientX-r.left)/r.width-1,1-2*(event.clientY-r.top)/r.height),camera);
  // Intersect the sphere in lens coordinates, then refine against the displaced surface.
  const p=vec();
  let next;
  sphere.radius=42;
  for(let k=0;k<(ground()?5:1);k++){
   if(!cast.ray.intersectSphere(sphere,p))break;
   next=toUV(p.sub(sphere.center).normalize().applyMatrix3(state.frame.value).toArray());
   if(ground())sphere.radius=42+height(next);
  }
  if(!next)return;
  interrupt();
  go(next,'Regional view',zoom*.62,pitch);
 }
 function go(next,label,dest,tilt){
  const path=route(point,next);
  adjust(dest);pitch=tilt;
  if(reduced.matches||paused||path.radians<.0001){
   trip=null;point=next;
   if(reduced.matches||paused){distance=zoom;angle=pitch;}
  }else{
   trip={path,start:distance,tilt:angle,time:0,duration:Math.min(4.6,.72+2.35*Math.sqrt(path.radians))*(tour?1:.71)};
  }
  mode();title(label);address();
 }
 function visit([name,lat,lon]){
  const storm=name==='Great Red Spot'||name==='North hexagon'||name==='Dark vortex';
  if(current==='earth')shown=false;
  if(current==='venus')shown=name==='South vortex';
  const polar=name==='South vortex'||name==='South pole';
  const dest=polar?(canvas.clientWidth<760?37:27):storm?(canvas.clientWidth<760?37:26):current==='sun'?8:
   current==='earth'?({'Himalayas':10,'Andes':12,'Japan':14,'Nile Delta':8}[name]||12):
   current==='mars'?({'Olympus Mons':9,'Valles Marineris':11,'Hellas Basin':18,'North cap':14}[name]||12):
   current==='mercury'?(name==='Caloris Basin'?23:name==='Southern craters'?13:8):current==='venus'?(shown?16:10):16;
  go([wrap(.5+lon/360),.5+lat/180],name,dest,(storm||polar)?.2:current==='sun'?1.16:terrain[current]?1.04:.98);
 }
 function advance(dt,ease){
  if(paused||touches.size)return;
  if(trip){
   const f=trip;
   f.time+=dt;
   const t=clamp(f.time/f.duration,0,1),u=t*t*(3-2*t);
   const arch=Math.sin(Math.PI*u),lift=Math.min(1,f.path.radians*1.6);
   distance=T.MathUtils.lerp(f.start,zoom,u)+arch*Math.min(82,58*f.path.radians);
   angle=T.MathUtils.lerp(f.tilt,pitch,u)*(1-arch*lift*.91);
   point=f.path.at(u);address();
   if(t>=1){trip=null;title(lastLabel);}
  }else if(tour){
   tour.wait+=dt;
   distance+=(zoom*(1-.18*Math.min(1,tour.wait/7))-distance)*ease;
   angle+=(pitch-angle)*ease;
   if(tour.wait>=7){
    if(tour.step===targets[current].length-1){stopTour();return;}
    tour.step++;tour.wait=0;
    visit(targets[current][(tour.first+tour.step)%targets[current].length]);
   }
  }
  if(tour)get('[data-lens=tour]').style.setProperty('--progress',(trip?0:100*tour.wait/7)+'%');
 }
 btn('tour').onclick=()=>{
  if(tour){interrupt();return;}
  paused=false;updatePlay();
  const first=Math.max(0,targets[current].findIndex(([name])=>lastLabel===name));
  tour={step:0,wait:0,first};updateTour();visit(targets[current][first]);
 };
 btn('relief').onclick=()=>{natural=!natural;updateRelief();};
 function update(dt){
  if(!scene)return;
  const ease=reduced.matches?1:1-Math.exp(-dt*6);
  if(trip||tour)advance(dt,ease);
  else {distance+=(zoom-distance)*ease;angle+=(pitch-angle)*ease;}
  cameraTime+=dt;
  if(!paused&&!touches.size){elapsed+=dt;drift+=dt*(tour?.33:.13);}
  state.time.value=elapsed;
  state.sunAngle.value+=(Number(sun.value)*Math.PI/180-state.sunAngle.value)*ease;
  gridStrength+=((natural?terrainScale(current):1)-gridStrength)*ease;
  state.relief.value=gridLoaded?gridStrength:Math.min(1,cameraTime*2);
  const az=point[0]*tau,lat=(point[1]-.5)*Math.PI,s=Math.sin(az),c=Math.cos(az),b=Math.cos(lat),a=Math.sin(lat);
  state.frame.value.set(s,c*a,-c*b,0,b,a,c,-s*a,s*b);
  const shift=.54*Math.sin(drift)*Math.sin(angle);
  const z=ground()?height(point):0;
  controls.target.set(0,0,z);
  camera.position.set(distance*Math.sin(angle)*Math.sin(shift),-distance*Math.sin(angle)*Math.cos(shift),z+distance*Math.cos(angle));
  camera.up.set(0,1,0);camera.lookAt(controls.target);camera.updateMatrixWorld();
  effects?.(elapsed);
 }
 function pan(dx,dy){
  interrupt();
  if(ring){pitch=clamp(pitch+dy*.006,0,1.45);drift+=dx*.021;return;}
  const perPixel=zoom*.003/Math.max(150,canvas.clientHeight);
  point[0]=wrap(point[0]-dx*perPixel/Math.max(.15,Math.cos((point[1]-.5)*Math.PI)));
  point[1]=clamp(point[1]+dy*perPixel*2,.001,.999);
  title('Regional view');address();
 }
 canvas.addEventListener('pointerdown',e=>{
  if(!scene)return;
  if(e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY]);
  tap=touches.size===1&&!ring?[e.clientX,e.clientY]:null;
  if(touches.size>1)interrupt();
 });
 canvas.addEventListener('pointermove',e=>{
  const prev=touches.get(e.pointerId);if(!scene||!prev)return;
  if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<5)return;
  tap=null;touches.set(e.pointerId,[e.clientX,e.clientY]);
  if(touches.size===2){
   const [a,b]=touches.values(),gap=Math.hypot(a[0]-b[0],a[1]-b[1]);
   if(gap>0&&pinch>0)adjust(zoom*pinch/gap);pinch=gap;
  }else pan(e.clientX-prev[0],e.clientY-prev[1]);
 });
 for(const key of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(key,e=>{
  if(scene&&key==='pointerup'&&tap&&touches.has(e.pointerId))inspect(e);
  tap=null;touches.delete(e.pointerId);pinch=0;
 });
 canvas.addEventListener('wheel',e=>{if(!scene)return;e.preventDefault();interrupt();adjust(zoom*Math.exp(e.deltaY*.0012));},{passive:false});
 btn('back').onclick=close;
 btn('play').onclick=()=>{paused=!paused;updatePlay();};
 btn('view').onclick=()=>{interrupt();pitch=pitch>0?0:ring?1.29:1.16;mode();};
 btn('layer').onclick=()=>{shown=!shown;mode();if(current==='venus'&&tour)interrupt();title(lastLabel);};
 function showLight(open){
  get('.lens-light').hidden=!open;
  btn('light').setAttribute('aria-expanded',String(open));
 }
 btn('light').onclick=()=>{
  get('.lens-info').hidden=true;btn('info').setAttribute('aria-expanded','false');
  showLight(get('.lens-light').hidden);
 };
 sun.oninput=()=>{get('.lens-light output').textContent=sun.value+'°';};
 btn('info').onclick=()=>{showLight(false);const info=get('.lens-info');info.hidden=!info.hidden;btn('info').setAttribute('aria-expanded',String(!info.hidden));};
 range.oninput=()=>{const v=range.value;interrupt();adjust(38*Math.pow(5/38,v/100));};
 btn('minus').onclick=()=>{interrupt();adjust(zoom*1.3);};
 btn('plus').onclick=()=>{interrupt();adjust(zoom/1.3);};
 document.addEventListener('keydown',e=>{
  if(!scene||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
  if(e.key==='Escape'){e.stopPropagation();if(!get('.lens-light').hidden){showLight(false);btn('light').focus();}else close();}
  else if(e.target!==range&&e.target!==sun&&e.key.startsWith('Arrow')){e.preventDefault();pan(({ArrowLeft:35,ArrowRight:-35})[e.key]||0,({ArrowUp:35,ArrowDown:-35})[e.key]||0);}
  else if(e.code==='Space'&&e.target===document.body){e.stopPropagation();e.preventDefault();btn('play').click();}
 },true);
 return {open,close,active,update,pick,mark};
}
