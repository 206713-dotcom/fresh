// Score Room's home: you sit at the piano on stage. The hall and the curtain (art.js) are behind, a grand staff stands
// on the music desk and the keyboard along the bottom plays; then the sections, the seven areas, the exam, theory and tools.
const ODE=[[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2]];
function hubKeyRange(){const w=innerWidth;return w<520?[60,76]:w<1000?[55,79]:w<1700?[43,84]:[41,88];}
function sectionCount(k){
 if(k==='learn')return lessons.filter(l=>l.group==='Theory essentials').length+' chapters';
 if(k==='areas')return '7 areas';
 if(k==='listen')return Object.keys(DRILLS).length+AURAL_DRILLS.length+' drills · extracts';
 if(k==='create')return 'Compose · perform';
 return 'Paper 1 · 70 marks';
}
// the seven areas and the eight theory chapters as pictures, on the home page and on their own section pages
function areaCards(){
 return '<ol class="area-row">'+AREA_ORDER.map(id=>{const a=AREAS[id],l=lessons.find(x=>x.id===id);return '<li><a href="#'+id+'" style="--c:'+a.color+';--wall:'+SRART.wall(id)+'"><span class="set-pic">'+SRART.scene(id)+'</span><span class="n">'+a.n+'</span><strong>'+l.title+'</strong><small>'+a.years+'</small>'+(saved[id]?'<i class="chip done">'+saved[id].best+'/'+l.practice.length+'</i>':'')+'</a></li>';}).join('')+'</ol>';
}
function chapterCards(){
 return '<ol class="chapter-row">'+lessons.filter(l=>l.group==='Theory essentials').map((l,i)=>'<li><a href="#'+l.id+'" style="--wall:'+SRART.wall(l.id)+'"><span class="set-pic">'+SRART.scene(l.id)+'</span><span class="n">'+(i+1)+'</span><strong>'+l.title+'</strong><small>'+l.intro+'</small>'+(saved[l.id]?'<em class="chip done">'+saved[l.id].best+'/'+l.practice.length+'</em>':'')+'</a></li>').join('')+'</ol>';
}
function hubHome(){
 const done=lessons.filter(l=>saved[l.id]).length;
 const next=lessons.find(l=>!saved[l.id])??lessons[0];
 const door=['learn','areas','listen','create','exam'];
 return '<section class="home-hero"><div class="hall-pic">'+SRART.hall()+'</div><div class="curt-pic">'+SRART.curtain()+'</div>'+
  '<div class="home-copy"><p class="eyebrow">Cambridge IGCSE Music 0410</p><h1>Score Room</h1><p class="lede">Read the score, hear the detail and explain what makes music work. Everything here plays the moment you press it.</p>'+
  '<div class="start-cta"><a class="btn" href="#'+next.id+'">'+(done?'Continue: '+next.title:'Start learning')+'</a><a class="btn ghost" href="#quiz">Quiz yourself</a><a class="btn ghost" href="#ear">Train your ear</a><a class="btn ghost" href="#a-level">A Level</a></div></div>'+
  '<div class="home-play"><div class="mdesk"><div id="hub-staff"></div></div><div class="fall"><p id="hub-read" aria-live="polite">Press any key. Each one is a recorded piano note, shown on the grand staff.</p><button type="button" class="sr-link" id="hub-tune">▶ Hear a tune</button></div><div id="hub-kb"></div></div></section>'+
 '<nav class="stage-pick" aria-label="Sections">'+door.map(k=>'<a href="#'+k+'" style="--wall:'+SRART.wall(k)+'"><span class="set-pic">'+SRART.scene(k)+'</span><b>'+SECTIONS[k].name+'</b><i>'+sectionCount(k)+'</i></a>').join('')+'</nav>'+
 '<section class="home-block hb-areas"><div class="block-head"><h2>Seven areas of study</h2><a href="#areas">All areas</a></div>'+areaCards()+'</section>'+
 '<section class="home-block hb-exam"><div class="block-head"><h2>The exam at a glance</h2><a href="#exam">How it works</a></div><div class="weights">'+
  '<a href="#technique" style="flex:40;--hue:#26378f"><strong>40%</strong><span>Listening</span><small>Paper 1 · about 1 h 15 min · 70 marks · eight extracts from all seven areas</small></a>'+
  '<a href="#performing" style="flex:30;--hue:#0f5245"><strong>30%</strong><span>Performing</span><small>Coursework · 50 marks · a solo and an ensemble piece</small></a>'+
  '<a href="#composing" style="flex:30;--hue:#8a4312"><strong>30%</strong><span>Composing</span><small>Coursework · 50 marks · two contrasting pieces</small></a></div></section>'+
 '<section class="home-block hb-theory"><div class="block-head"><h2>Theory, step by step</h2><span class="small muted">'+done+' of '+lessons.length+' chapters practised</span></div>'+chapterCards()+'</section>'+
 '<section class="home-block hb-tools"><div class="tiles">'+[
   ['desk','Theory desk','Keyboard, staff, chords in any key and the circle of fifths.'],
   ['ear','Ear gym','Seven drills from intervals to texture, with explanations.'],
   ['aural','Listening workshop','New music every time, with Paper 1’s question types: rhythm, notes, cadences, keys, devices.'],
   ['exam','Exam','How Paper 1 works, exam technique and exam-style listening.']
  ].map(([h,t,d])=>'<a class="tile" href="#'+h+'" style="--wall:'+SRART.wall(h)+'"><span class="set-pic">'+SRART.scene(h)+'</span><div class="tile-body"><h2>'+t+'</h2><p>'+d+'</p></div></a>').join('')+'</div></section>';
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
