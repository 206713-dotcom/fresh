// Score Room's home, laid out like Quilio's: the title and the five sections on the left,
// a keyboard and grand staff you can play on the right, then the main tools, the exam and the seven areas.
const ODE=[[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2]];
const HUE={learn:'#3f51d6',areas:'#c0405e',listen:'#219a7f',create:'#d07a14',exam:'#7a4fc4'};
function hubKeyRange(){const w=Math.min(innerWidth,1200);return w<520?[60,76]:w<1000?[55,79]:[48,79];}
function sectionCount(k){
 if(k==='learn')return lessons.filter(l=>l.group==='Theory essentials').length+' chapters';
 if(k==='areas')return '7 areas';
 if(k==='listen')return Object.keys(DRILLS).length+AURAL_DRILLS.length+' drills · extracts';
 if(k==='create')return 'Compose · perform';
 return 'Paper 1 · 70 marks';
}
const TILE_ART={
 desk:'<g>'+Array.from({length:10},(_,i)=>'<rect x="'+(20+i*26)+'" y="40" width="24" height="100" rx="3" fill="#fff" stroke="rgba(19,32,74,.25)"/>').join('')+[1,2,4,5,6,8,9].map(i=>'<rect x="'+(20+i*26-8)+'" y="40" width="15" height="60" rx="2" fill="#13204a"/>').join('')+'<rect x="72" y="40" width="24" height="100" rx="3" fill="#ffd27a"/><rect x="124" y="40" width="24" height="100" rx="3" fill="#ffd27a"/><rect x="176" y="40" width="24" height="100" rx="3" fill="#ffd27a"/></g>',
 ear:'<g fill="none" stroke="#219a7f" stroke-width="4" stroke-linecap="round">'+[0,1,2,3].map(i=>'<path d="M'+(150+i*22)+' '+(50-i*4)+'q'+(30+i*8)+' '+(40+i*4)+' 0 '+(80+i*8)+'" opacity="'+(1-i*.2)+'"/>').join('')+'</g><circle cx="110" cy="90" r="26" fill="#219a7f"/><path d="M104 78v24l18-12z" fill="#fff"/>',
 sims:'<path d="M10 90q20-60 40 0t40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#3f51d6" stroke-width="4"/><path d="M10 90q10-30 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#c0405e" stroke-width="3" opacity=".6"/>',
 aural:'<g stroke="rgba(19,32,74,.55)" stroke-width="1.6">'+[0,1,2,3,4].map(i=>'<path d="M18 '+(58+i*14)+'h264"/>').join('')+'<path d="M100 58v56M190 58v56M282 58v56"/></g><g fill="#13204a">'+[[40,107],[62,100],[124,93],[146,86],[210,93],[250,100]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="5" transform="rotate(-18 '+x+' '+y+')"/><path d="M'+(x+6)+' '+y+'v-34" stroke="#13204a" stroke-width="2"/>').join('')+'</g><rect x="156" y="44" width="28" height="84" rx="7" fill="#fff6df" stroke="#d0880c" stroke-width="2" stroke-dasharray="5 4"/><text x="170" y="94" text-anchor="middle" font-size="22" fill="#d0880c" font-family="Jost,sans-serif">?</text><circle cx="236" cy="150" r="20" fill="#219a7f"/><path d="M231 140v20l15-10z" fill="#fff"/>',
 exam:'<rect x="70" y="24" width="150" height="130" rx="10" fill="#fff" stroke="rgba(19,32,74,.2)"/><g stroke="rgba(19,32,74,.3)" stroke-width="5" stroke-linecap="round"><path d="M92 56h90M92 80h70M92 104h84M92 128h50"/></g><circle cx="214" cy="140" r="26" fill="#7a4fc4"/><path d="M202 140l8 8 15-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'
};
function hubHome(){
 const done=lessons.filter(l=>saved[l.id]).length;
 const next=lessons.find(l=>!saved[l.id])??lessons[0];
 return '<section class="home-hero"><div class="home-copy"><p class="eyebrow">Cambridge IGCSE Music 0410</p><h1>Score Room</h1><p class="lede">Read the score, hear the detail and explain what makes music work. Everything here plays the moment you press it.</p>'+
  '<nav class="stage-pick" aria-label="Sections">'+Object.entries(SECTIONS).map(([k,s])=>'<a href="#'+k+'" style="--hue:'+HUE[k]+'"><b>'+s.name+'</b><i>'+sectionCount(k)+'</i></a>').join('')+'</nav>'+
  '<div class="start-cta"><a class="btn" href="#'+next.id+'">'+(done?'Continue: '+next.title:'Start learning')+'</a><a class="btn ghost" href="#quiz">Quiz yourself</a><a class="btn ghost" href="#ear">Train your ear</a></div></div>'+
  '<div class="home-play panel"><div class="play-head"><p class="kicker">Try it</p><button type="button" class="sr-link" id="hub-tune">▶ Hear a tune</button></div><div id="hub-staff"></div><p id="hub-read" aria-live="polite">Press any key. Each one is a recorded piano note, shown on the grand staff.</p><div id="hub-kb"></div></div></section>'+
 '<section class="home-block"><div class="tiles">'+[
   ['desk','Theory desk','Keyboard, staff, chords in any key and the circle of fifths.','Learn','desk'],
   ['ear','Ear gym','Seven drills from intervals to texture, with explanations.','Listen','ear'],
   ['aural','Listening workshop','New music every time, with Paper 1’s question types: rhythm, notes, cadences, keys, devices.','Listen','aural'],
   ['exam','Exam','How Paper 1 works, exam technique and exam-style listening.','Exam','exam']
  ].map(([h,t,d,k,a])=>'<a class="tile" href="#'+h+'"><div class="tile-art"><svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+TILE_ART[a]+'</svg></div><div class="tile-body"><small>'+k+'</small><h2>'+t+'</h2><p>'+d+'</p><span class="go">Open →</span></div></a>').join('')+'</div></section>'+
 '<section class="home-block"><div class="block-head"><h2>The exam at a glance</h2><a href="#exam">How it works</a></div><div class="weights">'+
  '<a href="#technique" style="flex:40;--hue:#3f51d6"><strong>40%</strong><span>Listening</span><small>Paper 1 · about 1 h 15 min · 70 marks · eight extracts from all seven areas</small></a>'+
  '<a href="#performing" style="flex:30;--hue:#219a7f"><strong>30%</strong><span>Performing</span><small>Coursework · 50 marks · a solo and an ensemble piece</small></a>'+
  '<a href="#composing" style="flex:30;--hue:#d07a14"><strong>30%</strong><span>Composing</span><small>Coursework · 50 marks · two contrasting pieces</small></a></div></section>'+
 '<section class="home-block"><div class="block-head"><h2>Seven areas of study</h2><a href="#areas">All areas</a></div><ol class="area-row">'+
  AREA_ORDER.map(id=>{const a=AREAS[id],l=lessons.find(x=>x.id===id);return '<li><a href="#'+id+'" style="--c:'+a.color+'"><span class="n">'+a.n+'</span><strong>'+l.title+'</strong><small>'+a.years+'</small>'+(saved[id]?'<i class="chip done">'+saved[id].best+'/'+l.practice.length+'</i>':'')+'</a></li>';}).join('')+'</ol></section>'+
 '<section class="home-block"><div class="block-head"><h2>Theory, step by step</h2><span class="small muted">'+done+' of '+lessons.length+' chapters practised</span></div><ol class="chapter-row">'+
  lessons.filter(l=>l.group==='Theory essentials').map((l,i)=>'<li><a href="#'+l.id+'"><span class="n">'+(i+1)+'</span><strong>'+l.title+'</strong><small>'+l.intro+'</small>'+(saved[l.id]?'<em class="chip done">'+saved[l.id].best+'/'+l.practice.length+'</em>':'')+'</a></li>').join('')+'</ol></section>';
}
function setupHub(){
 const staffEl=document.querySelector('#hub-staff'),read=document.querySelector('#hub-read');
 if(!staffEl)return;
 let recent=[];
 // a grand staff: notes from middle C up on the treble staff, the rest on the bass staff
 const draw=()=>{
  const part=up=>recent.map(m=>({midi:m,skip:up?m<60:m>=60}));
  staffEl.innerHTML=SR.staff({clef:'treble',notes:part(true),width:520,gap:9,highlight:recent.length-1,slots:7})+SR.staff({clef:'bass',notes:part(false),width:520,gap:9,highlight:recent.length-1,slots:7});
 };
 const [from,to]=hubKeyRange();
 const kb=SR.keyboard(document.querySelector('#hub-kb'),{from,to,keysFor:matchMedia('(hover:hover)').matches&&innerWidth>700?SR.computerKeys(60):null,onPlay:m=>{
  recent=[...recent,m].slice(-7);draw();
  const sp=SR.spell(m);read.innerHTML='<strong>'+sp.label+'</strong>'+(sp.acc?' or '+SR.spell(m,true).label:'')+(m===60?' · middle C':'')+(recent.length>1?' · '+intervalName(recent[recent.length-2],m):'')+' · '+(m<60?'bass':'treble')+' staff';
 }});
 draw();
 document.querySelector('#hub-tune').onclick=()=>{
  recent=[];let t=0;
  SR.play(ODE.map(([m,d])=>{const e={t,midi:m,dur:d*.42,vol:.6,on:()=>{kb.light(m,true);setTimeout(()=>kb.light(m,false),d*380);recent=[...recent,m].slice(-7);draw();}};t+=d*.42;return e;}),{onEnd:()=>{read.innerHTML='Beethoven, “Ode to Joy” from Symphony No. 9: mostly <strong>conjunct</strong> (stepwise) movement.';}});
  read.textContent='Listen, and watch the keys.';
 };
 const map=SR.computerKeys(60),inv=Object.fromEntries(Object.entries(map).map(([m,k])=>[k.toLowerCase(),+m]));
 if(window.__srKey)removeEventListener('keydown',window.__srKey);
 const onKey=window.__srKey=e=>{if(location.hash&&location.hash!=='#home')return;if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const m=inv[e.key.toLowerCase()];if(m!=null&&m>=from&&m<=to)kb.press(m);};
 addEventListener('keydown',onKey);
}
function intervalName(a,b){
 const d=Math.abs(b-a);if(!d)return 'the same note';
 if(d>12)return 'more than an octave '+(b>a?'up':'down');
 const n=['','minor 2nd','major 2nd','minor 3rd','major 3rd','perfect 4th','tritone','perfect 5th','minor 6th','major 6th','minor 7th','major 7th','octave'][d];
 return (b>a?'up':'down')+(d===12?' an ':' a ')+n;
}
