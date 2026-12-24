import {COURSES,LESSONS,LESSON_MAP} from './learn-data.js';
import {buildScene,stageAt,STAGES} from './learn-scenes.js';
import {icon} from './planetarium.js';
import {equation} from './math-typesetting.js';
import {themeCosmic,V} from './cosmic-scene.js';
import * as M from './learn-math.js';
import {C} from './astronomy-math.js';

const STORE='celestial-atlas-learn';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const fixed=(x,n=0)=>x.toLocaleString('en',{minimumFractionDigits:n,maximumFractionDigits:n});
const sup=n=>String(n).replace(/./g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
export function standard(x,figures=2){
 if(!x)return '0';
 let e=Math.floor(Math.log10(Math.abs(x))),m=(x/10**e).toFixed(figures-1);
 if(Math.abs(m)>=10){e++;m=(m/10).toFixed(figures-1);}
 return m+' × 10'+sup(e);
}
// The bundled font has no full set of superscripts, so they are set as real ones.
const RAISED='⁰¹²³⁴⁵⁶⁷⁸⁹⁻',LOWERED='₀₁₂₃₄₅₆₇₈₉';
const rich=text=>String(text).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,run=>'<sup>'+[...run].map(c=>'0123456789−'[RAISED.indexOf(c)]).join('')+'</sup>').replace(/[₀-₉]+/g,run=>'<sub>'+[...run].map(c=>LOWERED.indexOf(c)).join('')+'</sub>');
const planetName=id=>M.PLANET_DATA.find(p=>p.id===id).name;
const OPTION_NAMES={sun:'Like the Sun',massive:'Much more massive',heaviest:'Heaviest of all'};
const formats={
 date:M.dateLabel,
 latitude:v=>Math.abs(v)+'°'+(v>0?' N':v<0?' S':''),
 days:v=>fixed(v,1)+' days',
 au:v=>fixed(v,2)+' AU',
 number:v=>fixed(v,2),
 times:v=>fixed(v,2)+'×',
 stage:(v,p)=>stageAt(p.mass,v)[1],
 years:v=>fixed(v),
 mly:v=>fixed(v)+' million ly',
 d:v=>fixed(v,2)+' d',
 suns:v=>fixed(v,2)+' × Sun',
 kelvin:v=>fixed(v)+' K',
 solar:v=>fixed(v,2)+' × Sun',
 mpc:v=>fixed(v)+' Mpc',
 h0:v=>fixed(v,1)+' km/s per Mpc',
};
// What the play button moves. Lessons without an entry have nothing to play.
const PLAY={
 seasons:{key:'day',rate:18,max:365,loop:true},
 moon:{key:'day',rate:2,max:29.5,loop:true},
 orbits:{clock:true},
 stars:{key:'stage',rate:.035,max:1},
 galaxies:{key:'years',rate:5000,max:60000},
 universe:{key:'scale',rate:.1,max:2},
};
const READOUTS={
 seasons(p){const s=M.season(p.day,p.latitude);return [['Daylight',fixed(s.daylight,1),'hours'],['Midday Sun',fixed(s.noonAltitude),'° high']];},
 moon(p){const m=M.moonPhase(p.day);return [['Phase',m.name,''],['Lit part we see',fixed(m.lit*100),'%']];},
 orbits(p){const o=M.circularOrbit(p.radius);return [['Period T',o.periodDays>700?fixed(o.periodDays/365.25,1):fixed(o.periodDays),o.periodDays>700?'years':'days'],[p.e?'Speed now':'Speed v',fixed(M.speedAt(p.radius,p.r||p.radius)/1000,1),'km/s'],['Sunlight takes',fixed(o.lightSeconds/60,1),'min']];},
 planets(p){const d=M.PLANET_DATA.find(x=>x.id===p.planet);return [['Distance',fixed(d.distance,d.distance<1000?1:0),'million km'],['Surface gravity',fixed(d.gravity,1),'N/kg'],['Density',fixed(d.density),'kg/m³']];},
 sun(p){return [['Inward pull','1.00','×'],['Outward push',fixed(p.power,2),'×'],['Result',Math.abs(p.power-1)<.015?'Stable':p.power<1?'Shrinks':'Expands','']];},
 stars(p){return [['Now',stageAt(p.mass,p.stage)[1],'']];},
 galaxies(p){return [['Light has gone',fixed(p.years),'light-years'],['In metres',p.years?standard(p.years*9.5e15):'0','m']];},
 universe(p){const r=M.redshift(p.distance*1e6*M.LIGHT_YEAR);return [['Moving away at',standard(r.speed),'m/s'],['Light stretched by',fixed(r.z*100,1),'%']];},
 candles(p){return [['Squares covered',fixed(p.distance**2,2),''],['Flux F',fixed(p.luminosity/p.distance**2,2),'× Sun at d']];},
 radii(p){const L=M.starLuminosity(p.radius*M.SUN_RADIUS,p.temperature);return [['Peak wavelength',fixed(M.peakWavelength(p.temperature)*1e9),'nm'],['Luminosity L',standard(L),'W']];},
 hubble(p){const h=M.hubbleSI(p.h0),r=M.redshift(p.mpc*M.PARSEC*1e6,h);return [['Speed v',standard(r.speed),'m/s'],['H₀',standard(h),'s⁻¹'],['Age 1/H₀',fixed(M.universeAgeYears(h)/1e9,1),'billion yr']];},
};

// Small pictures beside the 3D model. x is a 2D context, w and h are CSS pixels.
function axes(x,w,h,c,left,bottom){
 x.strokeStyle=c.line;x.lineWidth=1;x.beginPath();x.moveTo(30,8);x.lineTo(30,h-18);x.lineTo(w-6,h-18);x.stroke();
 x.fillStyle=c.muted;x.textAlign='center';x.fillText(bottom,30+(w-36)/2,h-4);
 x.save();x.translate(12,(h-18)/2+4);x.rotate(-Math.PI/2);x.fillText(left,0,0);x.restore();
}
function curve(x,w,h,c,fn,colour){
 x.strokeStyle=colour||c.gold;x.lineWidth=2;x.beginPath();
 for(let i=0;i<=120;i++){const f=i/120;x.lineTo(32+f*(w-40),h-20-fn(f)*(h-32));}x.stroke();
}
function marker(x,w,h,c,f,v){x.fillStyle=c.text;x.beginPath();x.arc(32+f*(w-40),h-20-v*(h-32),4.5,0,7);x.fill();}
function spectrum(x,w,h,c,z){
 const lines=[434,486,589,656],X=l=>(l-380)/(740-380)*w;
 [['On Earth',0],['From the galaxy',z]].forEach(([name,shift],i)=>{
  const top=i*(h/2)+15,tall=h/2-19,g=x.createLinearGradient(0,0,w,0);
  for(const [at,col] of [[0,'#4a2a9e'],[.17,'#2b58e8'],[.31,'#19b0d8'],[.42,'#2fbf4f'],[.56,'#f2e13c'],[.67,'#f58a27'],[.8,'#e2352a'],[1,'#7c1215']])g.addColorStop(at,col);
  x.fillStyle=g;x.beginPath();x.roundRect(0,top,w,tall,4);x.fill();
  x.fillStyle='#05070b';for(const l of lines){const at=X(l*(1+shift));if(at<w)x.fillRect(at-1.2,top,2.4,tall);}
  x.fillStyle=c.muted;x.textAlign='left';x.fillText(name,0,top-4);
 });
}
const INSETS={
 seasons(x,w,h,c,p){
  const {daylight}=M.season(p.day,p.latitude),top=h/2-9,from=(12-daylight/2)/24*w;
  x.fillStyle='#24334f';x.beginPath();x.roundRect(0,top,w,18,9);x.fill();
  x.save();x.beginPath();x.roundRect(0,top,w,18,9);x.clip();x.fillStyle='#f4cc78';x.fillRect(from,top,daylight/24*w,18);x.restore();
  x.fillStyle=c.muted;x.textAlign='left';x.fillText('Midnight',0,top+33);x.textAlign='center';x.fillText('Midday',w/2,top+33);x.textAlign='right';x.fillText('Midnight',w,top+33);
  x.textAlign='left';x.fillText('One day at this latitude',0,top-8);
 },
 moon(x,w,h,c,p){
  const r=h/2-6,cx=r+6,cy=h/2,{lit,day}=M.moonPhase(p.day),wax=day<M.SYNODIC/2;
  x.fillStyle='#202a38';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  x.save();x.translate(cx,cy);if(!wax)x.scale(-1,1);
  x.fillStyle='#e9e4d6';x.beginPath();x.arc(0,0,r,-Math.PI/2,Math.PI/2);
  x.ellipse(0,0,Math.abs(1-2*lit)*r,r,0,Math.PI/2,-Math.PI/2,lit<.5);x.fill();x.restore();
  x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle='#7f7c7836';
  for(const [a,b,s] of [[-.3,-.35,.28],[.2,-.3,.2],[.45,-.05,.17],[-.45,.05,.3],[-.1,.45,.15]]){x.beginPath();x.arc(cx+a*r,cy+b*r,s*r,0,7);x.fill();}x.restore();
  x.strokeStyle=c.line;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();
  x.fillStyle=c.muted;x.textAlign='left';x.fillText('What you see',cx+r+14,cy-3);x.fillText('from the Earth',cx+r+14,cy+13);
 },
 orbits(x,w,h,c,p){
  const top=50,at=r=>M.circularOrbit(r).speed/1000/top,f=(p.radius-.35)/4.9;
  axes(x,w,h,c,'speed','average distance from the Sun');curve(x,w,h,c,f=>Math.min(1,at(.35+f*4.9)));marker(x,w,h,c,f,at(p.radius));
 },
 sun(x,w,h,c,p){
  const bar=(y,v,col,name)=>{x.fillStyle=col;x.beginPath();x.roundRect(0,y,v*w/1.5,11,5);x.fill();x.fillStyle=c.muted;x.textAlign='left';x.fillText(name,0,y-5);};
  bar(18,1,'#79c8ff','Gravity, inwards');bar(h-20,p.power,'#f4cc78','Hot gas, outwards');
 },
 stars(x,w,h,c,p){
  const steps=STAGES[p.mass],now=steps.indexOf(stageAt(p.mass,p.stage));
  x.strokeStyle=c.line;x.lineWidth=2;x.beginPath();x.moveTo(8,h/2-6);x.lineTo(w-8,h/2-6);x.stroke();
  steps.forEach((s,i)=>{x.fillStyle=i<=now?c.gold:c.panel;x.strokeStyle=i<=now?c.gold:c.muted;x.lineWidth=1.5;x.beginPath();x.arc(8+(w-16)*i/(steps.length-1),h/2-6,i===now?8:5,0,7);x.fill();x.stroke();});
  x.fillStyle=c.muted;x.textAlign='center';x.fillText('Step '+(now+1)+' of '+steps.length,w/2,h/2+24);
 },
 universe(x,w,h,c,p){spectrum(x,w,h,c,M.redshift(p.distance*1e6*M.LIGHT_YEAR).z);},
 candles(x,w,h,c,p){axes(x,w,h,c,'flux F','distance d');const v=d=>p.luminosity/d**2/4;curve(x,w,h,c,f=>Math.min(1,v(1+2*f)));marker(x,w,h,c,(p.distance-1)/2,v(p.distance));},
 radii(x,w,h,c,p){
  const from=150e-9,to=1600e-9,l=f=>from+f*(to-from),peak=M.planck(M.peakWavelength(p.temperature),p.temperature);
  const X=n=>32+(n*1e-9-from)/(to-from)*(w-40),g=x.createLinearGradient(X(390),0,X(720),0);
  for(const [at,col] of [[0,'#5b35c9'],[.25,'#2f7de8'],[.45,'#34c267'],[.62,'#f0df45'],[.78,'#f08a2c'],[1,'#d53327']])g.addColorStop(at,col+'88');
  x.fillStyle=g;x.fillRect(X(390),12,X(720)-X(390),h-32);
  axes(x,w,h,c,'intensity','wavelength (visible part in colour)');curve(x,w,h,c,f=>M.planck(l(f),p.temperature)/peak*.94,c.text);
 },
 hubble(x,w,h,c,p){axes(x,w,h,c,'speed v','distance d');const top=80*900,v=d=>p.h0*d/top;curve(x,w,h,c,f=>v(900*f));marker(x,w,h,c,p.mpc/900,v(p.mpc));},
};

const AXES={
 distance:['Distance from the Sun','million km',true],period:['Orbital period','days',true],speed:['Orbital speed','km/s'],
 density:['Density','kg/m³'],temperature:['Surface temperature','°C'],gravity:['Surface gravity','N/kg'],
};
export function planetChart(xKey,yKey){
 const W=380,H=270,L=58,R=22,T=20,B=44,data=M.PLANET_DATA;
 const scale=(key,a,b)=>{
  const log=AXES[key][2],values=data.map(d=>d[key]);
  let ticks,lo,hi;
  if(log){lo=Math.floor(Math.log10(Math.min(...values)));hi=Math.ceil(Math.log10(Math.max(...values)));ticks=Array.from({length:hi-lo+1},(_,i)=>10**(lo+i));}
  else{const rough=(Math.max(...values)-Math.min(0,...values))/4,p=10**Math.floor(Math.log10(rough)),step=[1,2,5,10].find(s=>s*p>=rough)*p;
   lo=Math.floor(Math.min(0,...values)/step)*step;if(lo<0&&lo===Math.min(...values))lo-=step; // room for labels
hi=Math.ceil(Math.max(...values)/step)*step;ticks=[];for(let t=lo;t<=hi+step/2;t+=step)ticks.push(t);}
  return {ticks,at:v=>a+((log?Math.log10(v):v)-lo)/(hi-lo)*(b-a)};
 };
 const X=scale(xKey,L,W-R),Y=scale(yKey,H-B,T),name=k=>`${AXES[k][0]} (${AXES[k][1]})`;
 const grid=Y.ticks.map(t=>`<path class="grid" d="M${L},${Y.at(t)}H${W-R}"/><text x="${L-7}" y="${Y.at(t)+4}" text-anchor="end">${fixed(t)}</text>`).join('')+X.ticks.map(t=>`<text x="${X.at(t)}" y="${H-B+17}" text-anchor="middle">${fixed(t)}</text>`).join('');
 const used=data.map(d=>{const x=X.at(d[xKey]),y=Y.at(d[yKey]);return [x-6,y-6,x+6,y+6];});
 const marks=[...data].sort((a,b)=>b[xKey]-a[xKey]).map(d=>{
  const x=X.at(d[xKey]),y=Y.at(d[yKey]),w=d.name.length*6.2;let label='';
  for(const [dx,dy,anchor] of [[9,4,'start'],[0,19,'middle'],[0,-10,'middle'],[-9,4,'end'],[0,32,'middle']]){
   const left=anchor==='start'?x+dx:anchor==='end'?x+dx-w:x-w/2,box=[left,y+dy-10,left+w,y+dy+2];
   if(box[0]<L||box[2]>W||box[1]<0||box[3]>H-B||used.some(u=>box[0]<u[2]&&box[2]>u[0]&&box[1]<u[3]&&box[3]>u[1]))continue;
   used.push(box);label=`<text class="name" x="${x+dx}" y="${y+dy}" text-anchor="${anchor}">${d.name}</text>`;break;
  }
  const tip=`${d.name}: ${fixed(d[xKey],d[xKey]%1?1:0)} ${AXES[xKey][1]}, ${fixed(d[yKey],yKey==='speed'||d[yKey]%1?1:0)} ${AXES[yKey][1]}`;
  return `<g tabindex="0" role="img" aria-label="${tip}" data-tip="${tip}"><circle class="hit" cx="${x}" cy="${y}" r="14"/><circle class="dot" cx="${x}" cy="${y}" r="5"/>${label}</g>`;
 }).join('');
 const logs=[xKey,yKey].filter(k=>AXES[k][2]).length;
 return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${AXES[yKey][0]} against ${AXES[xKey][0]}">${grid}${marks}<text x="${L}" y="11">${name(yKey)}</text><text x="${(L+W-R)/2}" y="${H-6}" text-anchor="middle">${name(xKey)}</text></svg><p class="chart-read" aria-live="polite">${logs?'Equal steps on '+(logs===2?'both axes':'the '+(AXES[xKey][2]?'horizontal':'vertical')+' axis')+' mean ten times more.':'Point at a planet to read its values.'}</p>`;
}

function load(){try{const s=JSON.parse(localStorage.getItem(STORE));return s&&typeof s==='object'&&!Array.isArray(s)?s:{};}catch{return {};}}
const passed=r=>Boolean(r&&r.best>=4);
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

export function createLearn({group,camera,controls,canvas,flyTo}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const scenes=new Map(),params={};
 for(const l of LESSONS)params[l.id]=Object.fromEntries(l.controls.map(c=>[c.key,c.value]));
 let progress=load(),lesson=LESSONS[0],model,active=false,running=false,clock=0,tab='notes',quiz,offset='',stamp=0;

 const ui=document.createElement('div');ui.className='learn-ui vista';ui.hidden=true;
 ui.innerHTML=`<div class="learn-labels" aria-hidden="true"></div>
 <div class="map-views learn-courses" role="group" aria-label="Course">${COURSES.map(c=>`<button data-course="${c.id}" title="${c.full}">${c.name}</button>`).join('')}</div>
 <section class="vista-story">
  <div class="planet-kicker"></div><h1></h1><p></p>
  <div class="live-data"><div class="motion-stats"></div><canvas class="learn-inset" aria-hidden="true"></canvas></div>
  <div class="story-actions"><button class="open-notes" aria-expanded="false">${icon('layers')}Read the lesson</button><button data-open="quiz">Check yourself</button></div>
  <small class="scene-footnote"></small></section>
 <aside class="motion-desk learn-desk" aria-label="Lesson"><div class="close-row"><button aria-label="Close lesson">&times;</button></div>
  <div class="motion-desk-top"></div>
  <div class="motion-tabs" role="tablist" aria-label="Lesson parts">${[['notes','Notes'],['quiz','Quiz'],['exam','Exam']].map(([id,n])=>`<button role="tab" id="learn-tab-${id}" aria-controls="learn-panel" data-tab="${id}">${n}</button>`).join('')}</div>
  <div id="learn-panel" role="tabpanel"></div></aside>
 <div class="vista-dock"><div class="learn-controls"></div><nav class="scene-strip" aria-label="Choose a lesson"></nav></div>`;
 document.getElementById('exploration-page').append(ui);
 const $=s=>ui.querySelector(s),desk=$('aside'),panel=$('#learn-panel'),strip=$('.scene-strip'),labelBox=$('.learn-labels'),inset=$('.learn-inset');
 const openButton=$('.open-notes');
 const values=()=>params[lesson.id];
 const inCourse=()=>LESSONS.filter(l=>l.course===lesson.course);

 function save(id,result){
  progress={...load()};
  const old=progress[id]||{};
  progress[id]={...old,...result,best:Math.max(old.best||0,result.best||0)};
  try{localStorage.setItem(STORE,JSON.stringify(progress));}catch{}
  renderStrip();
 }
 function renderStrip(){
  const list=inCourse(),done=list.filter(l=>passed(progress[l.id])).length;
  strip.innerHTML=list.map((l,i)=>`<button class="scene-choice" data-lesson="${l.id}" aria-pressed="${l===lesson}"><i class="learn-number${passed(progress[l.id])?' done':''}" aria-hidden="true">${passed(progress[l.id])?'✓':i+1}</i><span>${l.name}<small>${l.ref}${passed(progress[l.id])?' · done':''}</small></span></button>`).join('');
  $('.planet-kicker').textContent='Lesson '+(list.indexOf(lesson)+1)+' of '+list.length+(done?' · '+done+' done':'');
  centre(true);
 }
 function centre(instant=false){const b=strip.querySelector('[aria-pressed=true]');if(b)strip.scrollTo({left:b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:instant||reduced.matches?'instant':'smooth'});}
 function renderControls(){
  const p=values(),play=PLAY[lesson.id];
  $('.learn-controls').innerHTML=(play?`<button class="learn-play" aria-label="Play">${icon('play')}</button>`:'')+lesson.controls.map(c=>c.options?
   `<label class="learn-control pick"><span>${c.label}</span><select data-key="${c.key}">${c.options.map(o=>`<option value="${o}">${OPTION_NAMES[o]&&lesson.id==='stars'?OPTION_NAMES[o]:planetName(o)}</option>`).join('')}</select></label>`:
   `<label class="learn-control"><span>${c.label}<output></output></span><input type="range" data-key="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}"></label>`).join('');
  for(const s of $('.learn-controls').querySelectorAll('select'))s.value=p[s.dataset.key];
  syncControls();setRunning(running);
 }
 function syncControls(){
  const p=values();
  for(const input of $('.learn-controls').querySelectorAll('input')){
   const c=lesson.controls.find(k=>k.key===input.dataset.key),text=formats[c.format](p[c.key],p);
   if(document.activeElement!==input||running)input.value=p[c.key];
   input.style.setProperty('--progress',(p[c.key]-c.min)/(c.max-c.min)*100+'%');
   input.setAttribute('aria-valuetext',text);
   const out=input.previousElementSibling.querySelector('output');if(out.textContent!==text)out.textContent=text;
  }
 }
 function setRunning(on){
  running=on&&Boolean(PLAY[lesson.id]);
  const b=$('.learn-play');if(!b)return;
  b.innerHTML=icon(running?'pause':'play');b.setAttribute('aria-label',running?'Pause':'Play');
 }
 function readouts(){
  const html=READOUTS[lesson.id](values()).map(([n,v,u])=>`<div><span>${rich(n)}</span><strong>${rich(v)}<small>${rich(u)}</small></strong></div>`).join('');
  const box=$('.motion-stats');if(box.dataset.html!==html){box.innerHTML=html;box.dataset.html=html;}
  const draw=INSETS[lesson.id];inset.hidden=!draw;if(!draw)return;
  const w=inset.clientWidth,h=inset.clientHeight;if(!w||!h)return;
  const ratio=Math.min(devicePixelRatio||1,2),css=getComputedStyle(ui),x=inset.getContext('2d');
  if(inset.width!==Math.round(w*ratio)||inset.height!==Math.round(h*ratio)){inset.width=Math.round(w*ratio);inset.height=Math.round(h*ratio);}
  x.setTransform(ratio,0,0,ratio,0,0);x.clearRect(0,0,w,h);x.font='500 12px "DM Sans", system-ui, sans-serif';
  const colours=Object.fromEntries(['text','muted','gold','line','panel'].map(k=>[k,css.getPropertyValue('--'+k).trim()]));
  draw(x,w,h,colours,values());
 }
 function notes(){
  return lesson.notes.map(n=>`<section class="learn-note${n.warn?' warn':''}"><h3>${n.h}${n.sup?'<abbr title="Supplement: Extended papers only">Extended</abbr>':''}</h3>${(n.p||[]).map(t=>`<p>${rich(t)}</p>`).join('')}${n.tex?equation(n.tex):''}${(n.after||[]).map(t=>`<p>${rich(t)}</p>`).join('')}${n.data?'<div class="planet-data"></div>':''}</section>`).join('')+
  `<section class="learn-note try"><h3>Try this</h3><p>${rich(lesson.tryit)}</p></section>
  <div class="learn-next"><button class="primary" data-tab-go="quiz">Check yourself</button>${lesson.see.map(([n,h])=>`<a href="${h}">${n}</a>`).join('')}</div>
  ${lesson.note?`<p class="learn-small">${rich(lesson.note)}</p>`:''}`;
 }
 function dataTool(){
  const host=panel.querySelector('.planet-data');if(!host)return;
  const pick=(id,v,label)=>`<label>${label}<select data-axis="${id}">${Object.entries(AXES).map(([k,a])=>`<option value="${k}"${k===v?' selected':''}>${a[0]}</option>`).join('')}</select></label>`;
  host.innerHTML=`<div class="axis-picks">${pick('y','temperature','Plot')}${pick('x','distance','against')}</div><figure></figure><details><summary>See the table</summary><div class="data-scroll"><table><thead><tr><th>Planet</th>${Object.values(AXES).map(a=>`<th>${a[0]}<small>${a[1]}</small></th>`).join('')}</tr></thead><tbody>${M.PLANET_DATA.map(d=>`<tr><th>${d.name}</th>${Object.keys(AXES).map(k=>`<td>${fixed(d[k],['speed','gravity'].includes(k)||d[k]%1?1:0)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="learn-small">Rounded from the NASA Planetary Fact Sheet. For the giants, “surface” means the level where the pressure equals that at the Earth’s surface.</p></details>`;
  const figure=host.querySelector('figure'),axis=k=>host.querySelector(`[data-axis=${k}]`).value;
  const draw=()=>{figure.innerHTML=planetChart(axis('x'),axis('y'));};
  host.onchange=draw;draw();
  const read=e=>{const g=e.target.closest?.('[data-tip]');if(g)figure.querySelector('.chart-read').textContent=g.dataset.tip;};
  figure.addEventListener('pointerover',read);figure.addEventListener('focusin',read);
 }
 function startQuiz(){quiz={at:0,right:0,answered:null,items:shuffle(lesson.quiz).map(q=>({...q,options:shuffle(q.o)}))};renderQuiz();}
 function renderQuiz(){
  const n=quiz.items.length,q=quiz.items[quiz.at];
  if(!q){
   const ok=quiz.right>=4,list=inCourse(),next=list[list.indexOf(lesson)+1];
   panel.innerHTML=`<div class="quiz-end"><strong>${quiz.right} / ${n}</strong><h3>${ok?'Lesson done':'Nearly there'}</h3><p>${ok?'That is enough to tick this lesson off.':'Get 4 or more to tick this lesson off. Read the notes again, then have another go.'}</p><div class="learn-next">${ok?'':'<button class="primary" data-quiz="again">Try again</button><button data-tab-go="notes">Back to the notes</button>'}${ok?'<button class="primary" data-tab-go="exam">Try an exam question</button>':''}${ok&&next?`<button data-lesson="${next.id}">Next lesson: ${next.name}</button>`:''}</div></div>`;
   return;
  }
  const done=quiz.answered!==null;
  panel.innerHTML=`<div class="quiz-count">Question ${quiz.at+1} of ${n}<span>${quiz.right} right</span></div><h3 class="quiz-q">${rich(q.q)}</h3><div class="quiz-options">${q.options.map((o,i)=>{const state=!done?'':o===q.o[0]?' right':i===quiz.answered?' wrong':'';return `<button data-answer="${i}"${done?' disabled':''} class="${state}"><span>${rich(o)}</span>${state?`<b>${state===' right'?'✓':'✗'}<i class="sr-only">${state===' right'?'Correct answer':'Your answer, wrong'}</i></b>`:''}</button>`;}).join('')}</div><div aria-live="polite">${done?`<p class="quiz-why"><strong>${q.options[quiz.answered]===q.o[0]?'Yes.':'Not quite.'}</strong> ${rich(q.why)}</p>`:''}</div>${done?`<button class="learn-primary" data-quiz="next">${quiz.at+1===n?'See your score':'Next question'}</button>`:''}`;
  if(done)panel.querySelector('[data-quiz]').focus({preventScroll:true});
 }
 function renderExam(){
  const e=lesson.exam;let k=0;
  panel.innerHTML=`<p class="learn-small">Written for the atlas in the style of a Cambridge paper. Answer on paper or in the boxes, then mark it yourself.</p>${e.parts.map((p,i)=>`<section class="exam-part"><h3>(${'abcd'[i]}) ${rich(p.q)}<span>[${p.points.length}]</span></h3><textarea rows="3" aria-label="Your answer to part ${'abcd'[i]}"></textarea></section>`).join('')}<button class="learn-primary" data-exam="show">Show the mark scheme</button><section class="exam-marks" hidden><h3>Mark scheme</h3><p>Tick each point that your answer makes.</p>${e.parts.map((p,i)=>`<h4>(${'abcd'[i]})</h4>${p.points.map(t=>`<label><input type="checkbox" data-point="${k++}"><span>${rich(t)}</span></label>`).join('')}`).join('')}<p class="exam-total" aria-live="polite">0 / ${e.marks}</p></section>`;
 }
 function show(next){
  tab=next;
  ui.querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===tab;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
  panel.setAttribute('aria-labelledby','learn-tab-'+tab);
  if(tab==='notes'){panel.innerHTML=notes();dataTool();}
  if(tab==='quiz')startQuiz();
  if(tab==='exam')renderExam();
  desk.scrollTop=0;
 }
 function guide(on,part){
  ui.classList.toggle('notes-open',on);openButton.setAttribute('aria-expanded',String(on));
  if(on){show(part||tab);if(!reduced.matches)desk.animate([{transform:'translateX(-16px)',opacity:.16},{transform:'none',opacity:1}],{duration:240});}
 }
 function setLabels(){
  labelBox.replaceChildren(...model.labels.map(([text])=>{const s=document.createElement('span');s.textContent=text;return s;}));
 }
 function select(id){
  if(!LESSON_MAP[id])return;
  const fresh=lesson.id!==id||!model;lesson=LESSON_MAP[id];
  if(!scenes.has(lesson.id)){scenes.set(lesson.id,buildScene(lesson.scene,group));if(document.documentElement.dataset.theme==='light')theme();}
  for(const s of scenes.values())s.root.visible=false;
  model=scenes.get(lesson.id);model.root.visible=true;
  ui.dataset.lesson=lesson.id;
  ui.querySelectorAll('[data-course]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.course===lesson.course)));
  $('h1').textContent=lesson.name;$('.vista-story>p').textContent=lesson.lead;
  $('.scene-footnote').innerHTML=rich(lesson.note||'Drag to look around · scroll to zoom');
  $('.motion-desk-top').textContent=lesson.name;
  renderStrip();setLabels();renderControls();
  if(ui.classList.contains('notes-open'))show('notes');else tab='notes';
  if(active){reset();if(fresh)setRunning(!reduced.matches&&!['stars','universe','galaxies'].includes(lesson.id));}
  offset='';model.update(values(),clock,camera);readouts();
  if(fresh&&!reduced.matches)$('.vista-story').animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320});
 }
 function reset(){
  controls.minDistance=140;controls.maxDistance=1400;controls.maxPolarAngle=Math.PI*.95;controls.autoRotate=false;
  flyTo(model.camera.clone(),V(),true);
 }
 // The same framing as the Animation Lab: model on the right, or above the text on phones.
 function frame(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const clean=document.getElementById('app').classList.contains('focus'),narrow=w<=760,dock=$('.vista-dock').offsetHeight;
  const key=[w,h,clean,dock,lesson.id].join('/');if(key===offset&&camera.view?.enabled)return;offset=key;
  const x=clean||narrow?.5:.69,y=clean?.5:narrow?.2:.5*(h-dock)/h;
  const wide=['planets','candles'].includes(lesson.id)||narrow&&['moon','orbits'].includes(lesson.id)?.84:1;
  camera.setViewOffset(w,h,w*(.5-x),h*(.5-y),w,h);
  camera.zoom=wide*(clean?1:narrow?Math.min(.5,1.02*w/h):Math.min(1.05,.8*w/h));camera.updateProjectionMatrix();
 }
 function placeLabels(){
  const w=canvas.clientWidth,h=canvas.clientHeight,spans=labelBox.children,used=[],left=w>760?w*.36:0,bottom=h-$('.vista-dock').offsetHeight-14;
  model.labels.forEach(([,where],i)=>{
   const p=where().clone().project(camera),x=(p.x*.5+.5)*w,y=(-p.y*.5+.5)*h,half=spans[i].offsetWidth/2||30;
   const ok=p.z<1&&x-half>left&&x+half<w-6&&y>(w>760?16:62)&&y<bottom&&!used.some(([a,b])=>Math.abs(a-x)<half+34&&Math.abs(b-y)<18);
   spans[i].style.visibility=ok?'visible':'hidden';
   if(ok){used.push([x,y]);spans[i].style.transform=`translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;}
  });
 }
 const inks=new WeakMap();
 function theme(){
  const light=document.documentElement.dataset.theme==='light';
  themeCosmic(group);
  // Solid stars and planets keep their colours on the light page.
  group.traverse(o=>{
   const m=o.material;if(!m)return;
   if(m.uniforms?.atlasLight&&!m.transparent)m.uniforms.atlasLight.value=0;
   if(m.uniforms?.night)m.uniforms.night.value=light?.3:.11;
   if(m.isLineBasicMaterial||m.isMeshBasicMaterial&&!m.transparent&&m.color.getHex()){
    if(!inks.has(m))inks.set(m,m.color.clone());
    m.color.copy(inks.get(m)).multiplyScalar(light?.33:1);
   }
  });
 }

 ui.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.course){select(LESSONS.find(l=>l.course===d.course&&!passed(progress[l.id]))?.id||LESSONS.find(l=>l.course===d.course).id);return;}
  if(d.lesson){select(d.lesson);if(b.closest('.scene-strip')){guide(false);strip.querySelector('[aria-pressed=true]').focus({preventScroll:true});}return;}
  if(b===openButton)return guide(!ui.classList.contains('notes-open'),'notes');
  if(d.open)return guide(true,d.open);
  if(b.closest('.close-row')){guide(false);openButton.focus({preventScroll:true});return;}
  if(d.tab||d.tabGo)return show(d.tab||d.tabGo);
  if(b.classList.contains('learn-play')){
   const play=PLAY[lesson.id],p=values();
   if(!running&&play.key&&!play.loop&&p[play.key]>=play.max)p[play.key]=lesson.controls.find(c=>c.key===play.key).min;
   return setRunning(!running);
  }
  if(d.answer!==undefined){const q=quiz.items[quiz.at];quiz.answered=+d.answer;if(q.options[quiz.answered]===q.o[0])quiz.right++;return renderQuiz();}
  if(d.quiz==='again')return startQuiz();
  if(d.quiz==='next'){quiz.at++;quiz.answered=null;if(quiz.at===quiz.items.length)save(lesson.id,{best:quiz.right});renderQuiz();desk.scrollTop=0;return;}
  if(d.exam){const s=panel.querySelector('.exam-marks');s.hidden=false;b.hidden=true;s.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});}
 });
 ui.addEventListener('input',e=>{
  const key=e.target.dataset.key;
  if(key){
   const p=values();p[key]=e.target.type==='range'?+e.target.value:e.target.value;
   if(PLAY[lesson.id]?.key===key)setRunning(false);
   if(lesson.id==='stars'&&key==='mass')p.stage=Math.min(p.stage,.36);
   syncControls();model.update(p,clock,camera);readouts();
  }
  if(e.target.dataset.point!==undefined){
   const n=panel.querySelectorAll('[data-point]:checked').length;panel.querySelector('.exam-total').textContent=n+' / '+lesson.exam.marks;
   save(lesson.id,{exam:n});
  }
 });
 $('.motion-tabs').addEventListener('keydown',e=>{
  const step={ArrowRight:1,ArrowLeft:-1}[e.key];if(!step)return;e.preventDefault();
  const tabs=[...ui.querySelectorAll('[data-tab]')],to=tabs[(tabs.findIndex(t=>t.dataset.tab===tab)+step+tabs.length)%tabs.length];
  show(to.dataset.tab);to.focus();
 });
 canvas.addEventListener('pointerdown',()=>{if(active&&canvas.clientWidth<=760)guide(false);});
 document.addEventListener('keydown',e=>{
  if(!active)return;
  if(e.key==='Escape')guide(false);
  if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('.learn-play')?.click();}
 });
 document.addEventListener('themechange',()=>{theme();if(active)readouts();});
 new ResizeObserver(()=>{if(active){centre(true);readouts();}}).observe(strip);
 lesson=LESSONS.find(l=>l.course==='igcse'&&!passed(progress[l.id]))||LESSONS[0];
 select(lesson.id);theme();
 return {
  setActive(on){active=on;ui.hidden=!on;if(on){guide(false);reset();centre(true);offset='';setRunning(!reduced.matches&&!['stars','universe','galaxies'].includes(lesson.id));readouts();}else setRunning(false);},
  pause(){setRunning(false);},reset,select,
  update(dt){
   if(!active)return;
   const play=PLAY[lesson.id],p=values();
   if(!reduced.matches||running){if(lesson.id!=='orbits'||running)clock+=dt;}
   if(running&&play.key){
    p[play.key]+=dt*play.rate;
    if(p[play.key]>=play.max){if(play.loop)p[play.key]-=play.max;else{p[play.key]=play.max;setRunning(false);}}
   }
   model.update(p,clock,camera);if(model.read)Object.assign(p,model.read());
   frame();placeLabels();
   stamp+=dt;if(stamp>.09){stamp=0;if(running){syncControls();readouts();}}
  },
  read:()=>({lesson:lesson.id,playing:running,parameters:{...values()},progress}),
 };
}
