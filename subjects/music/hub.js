// Score Room's home: a keyboard you can play under a live staff, the exam at a glance,
// the seven areas of study, the tools and the theory chapters.
const ODE=[[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2]];
const TOOLS=[
 ['ear','Ear gym','Seven drills: intervals, chords, cadences, metre, instruments, texture and scales.','M4 14v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z'],
 ['desk','Theory desk','Keyboard and staff, a note-naming game, chords in any key and the circle of fifths.','M3 5h18v14H3zM8 5v9M13 5v9M18 5v9M6.5 5v5M10.5 5v5M15.5 5v5'],
 ['timeline','Periods','Medieval to film music: what each period sounds like, in order.','M3 12h18M6 8v8M12 6v12M18 9v6'],
 ['world','World traditions','Rāga, tāla, maqām, sizhu and clave, with recordings and demos.','M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],
 ['glossary','Glossary','Every key term by element, many with an example you can hear.','M5 4h11l3 3v13H5zM9 9h7M9 13h7M9 17h4'],
 ['lab','Listening lab','The interactive staff, scales, metre, cadences and clave side by side.','M4 18V8M8 18V5M12 18v-7M16 18V7M20 18v-4']
];
function hubKeyRange(){const w=Math.min(innerWidth,1200);return w<520?[60,76]:w<900?[55,79]:[48,84];}
function chapterList(q=''){
 q=q.trim().toLowerCase();
 const hit=l=>!q||[l.title,l.intro,...l.cards.flat()].join(' ').toLowerCase().includes(q);
 const theory=lessons.filter(l=>l.group==='Theory essentials'&&hit(l));
 const areas=lessons.filter(l=>l.group==='Areas of study'&&hit(l));
 if(!theory.length&&!areas.length)return '<p class="muted">No chapters match “'+SR.esc(q)+'”. Try a term such as cadence or ritornello.</p>';
 return (theory.length?'<ol class="sr-chapters">'+theory.map(l=>'<li><a href="#'+l.id+'"><span class="n">'+(lessons.indexOf(l)+1)+'</span><strong>'+l.title+'</strong><small>'+l.intro+'</small>'+(saved[l.id]?'<em class="chip done">'+saved[l.id].best+'/'+l.practice.length+'</em>':'')+'</a></li>').join('')+'</ol>':'')+
  (areas.length&&q?'<ol class="sr-chapters">'+areas.map(l=>'<li><a href="#'+l.id+'" style="--c:'+AREAS[l.id].color+'"><span class="n">'+AREAS[l.id].n+'</span><strong>'+l.title+'</strong><small>'+l.intro.replace(/^Area \d · /,'')+'</small></a></li>').join('')+'</ol>':'');
}
function hubHome(){
 const done=lessons.filter(l=>saved[l.id]).length;
 const next=lessons.find(l=>!saved[l.id])??lessons[0];
 return '<section class="sr-hero"><div class="sr-hero-copy"><p class="sr-kicker">Cambridge IGCSE Music 0410</p><h1>Score Room</h1><p>Read the score, hear the detail and explain what makes music work. Start by playing: every key below is a recorded piano note.</p>'+
  '<div class="row"><a class="button sr-cta" href="#'+next.id+'">'+(done?'Continue: '+next.title:'Start with staff notation')+'</a><a class="button sr-ghost" href="#ear">Train your ear</a></div></div>'+
  '<div class="sr-hero-staff"><div id="hub-staff"></div><p id="hub-read" aria-live="polite">Play a key, or <button type="button" class="sr-link" id="hub-tune">hear a tune</button>.</p></div>'+
  '<div class="sr-hero-kb" id="hub-kb"></div></section>'+
 '<section class="sr-block"><div class="sr-head"><h2>The exam at a glance</h2><a href="#exam">Exam prep</a></div><div class="sr-weights">'+
  '<a href="#exam" style="flex:40"><strong>40%</strong><span>Listening</span><small>Paper 1 · about 1 h 15 min · 70 marks · eight extracts from all seven areas</small></a>'+
  '<a href="#repertoire" style="flex:30"><strong>30%</strong><span>Performing</span><small>Coursework · 50 marks · a solo and an ensemble piece</small></a>'+
  '<a href="#compose" style="flex:30"><strong>30%</strong><span>Composing</span><small>Coursework · 50 marks · two contrasting pieces</small></a></div></section>'+
 '<section class="sr-block"><div class="sr-head"><h2>Seven areas of study</h2><a href="#timeline">See the periods in order</a></div><div class="sr-areas">'+
  AREA_ORDER.map(id=>{const a=AREAS[id],l=lessons.find(x=>x.id===id);return '<a href="#'+id+'" style="--c:'+a.color+'"><span class="n">'+a.n+'</span><strong>'+l.title+'</strong><small>'+a.years+'</small><em>'+a.focus+'</em>'+(saved[id]?'<i class="chip done">'+saved[id].best+'/'+l.practice.length+'</i>':'')+'</a>';}).join('')+'</div></section>'+
 '<section class="sr-block"><div class="sr-head"><h2>Tools to practise with</h2></div><div class="sr-tools">'+
  TOOLS.map(([id,t,d,p])=>'<a href="#'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg><strong>'+t+'</strong><small>'+d+'</small></a>').join('')+'</div></section>'+
 '<section class="sr-block" id="chapter-list"><div class="sr-head"><h2>Theory, step by step</h2><span class="small muted">'+done+' of '+lessons.length+' chapters practised</span><input type="search" id="search" aria-label="Search chapters" placeholder="Search every chapter"></div><div id="chapters">'+chapterList()+'</div></section>'+
 '<section class="sr-block"><div class="sr-head"><h2>Rooms to explore</h2><a href="#explore">All rooms</a></div><div class="sr-rooms">'+
  roomCards.map(([id,,meta])=>'<a href="#'+id+'"><strong>'+explorePages[id][0]+'</strong><small>'+meta+'</small></a>').join('')+'</div></section>';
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
 const kb=SR.keyboard(document.querySelector('#hub-kb'),{from,to,keysFor:innerWidth>700?SR.computerKeys(60):null,onPlay:m=>{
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
