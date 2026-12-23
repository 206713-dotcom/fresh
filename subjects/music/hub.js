// Score Room's first page and its five section pages. The first page: you sit at the piano on stage (the hall and the curtain
// are drawn in art.js, a grand staff stands on the music desk, the keyboard plays), one button to start, where you stopped,
// and the six places of the bar. A section page is a list of blocks: a picture, a title, a sentence and its parts as links.
const ODE=[[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2]];
function hubKeyRange(){const w=innerWidth;return w<520?[60,76]:w<1000?[55,79]:w<1700?[43,84]:[41,88];}
const tick=on=>'<i class="tick'+(on?' on':'')+'"'+(on?' title="Opened"':' aria-hidden="true"')+'></i>';
// one block of a section page. rows: [address, name, done?]
function block({h,n='',title,kick='',lede='',rows=[],chip='',btn=''}){
 return '<section class="tb" style="--wall:'+SRART.wall(h)+'"><a class="tb-pic" href="#'+h+'" tabindex="-1" aria-hidden="true"><span class="set-pic">'+SRART.scene(h)+'</span></a><div class="tb-body">'+
  (kick?'<p class="kicker">'+kick+'</p>':'')+'<h2>'+(n?'<span class="n">'+n+'</span>':'')+'<a href="#'+h+'">'+title+'</a>'+(chip?'<em class="chip done">'+chip+'</em>':'')+'</h2>'+(lede?'<p>'+lede+'</p>':'')+
  (rows.length?'<ol class="tb-rows">'+rows.map(([a,t,on])=>'<li><a href="#'+a+'">'+(on===undefined?'':tick(on))+'<span>'+t+'</span></a></li>').join('')+'</ol>':'')+
  (btn?'<a class="button" href="#'+h+'">'+btn+'</a>':'')+'</div></section>';
}
const cards=list=>'<div class="cards">'+list.map(([h,t,d])=>'<a href="#'+h+'" style="--wall:'+SRART.wall(h)+'"><span class="set-pic">'+SRART.scene(h)+'</span><strong>'+t+'</strong><small>'+d+'</small></a>').join('')+'</div>';
function chapterBlock(l,n){
 const area=AREAS[l.id],seen=(place().seen||{})[l.id]||[];
 return block({h:l.id,n,title:l.title,kick:area?area.years:'',lede:(area?'<b>Focus</b> '+area.focus:l.intro),chip:saved[l.id]?'Best '+saved[l.id].best+'/'+l.practice.length:'',
  rows:l.cards.map((c,i)=>[l.id+'/'+(i+1),partName(c[0]),seen.includes(String(i+1))])});
}
const HOME_DOORS=[['learn','8 chapters'],['areas','7 areas, Baroque to film'],['listen','Practice papers and drills'],['create','Your two coursework parts'],['exam','How it works, quizzes'],['a-level','Lessons and practice']];
function hubHome(){
 const at=place().at,[cid,part]=String(at||'').split('/'),l=lessons.find(x=>x.id===cid);
 return '<section class="home-hero"><div class="hall-pic">'+SRART.hall()+'</div><div class="curt-pic">'+SRART.curtain()+'</div>'+
  '<div class="home-copy"><p class="eyebrow">Cambridge IGCSE and A Level Music</p><h1>Score Room</h1><p class="lede">Read the score, hear the detail and explain what makes music work.</p>'+
  '<div class="start-cta"><a class="btn" href="#learn">Start learning</a></div></div>'+
  '<div class="home-play"><div class="mdesk"><div id="hub-staff"></div></div><div class="fall"><p id="hub-read" aria-live="polite">Press any key to hear it and see it on the staff.</p><button type="button" class="sr-link" id="hub-tune">▶ Hear a tune</button></div><div id="hub-kb"></div></div></section>'+
 (l?'<a class="carry" href="#'+at+'"><span>Carry on where you stopped</span><strong>'+l.title+' <i>›</i> '+partTitle(l,part)+'</strong><b class="button">Continue</b></a>':'')+
 '<nav class="doors" aria-label="Sections">'+HOME_DOORS.map(([k,d])=>'<a href="#'+k+'" style="--wall:'+SRART.wall(k==='a-level'?'mock':k)+'"><span class="set-pic">'+SRART.scene(k==='a-level'?'mock':k)+'</span><b>'+(SECTIONS[k]?.name||'A Level')+'</b><i>'+d+'</i></a>').join('')+'</nav>'+
 '<p class="home-more"><a href="../key-notes/#music">Key notes: one card for each topic</a></p>';
}
function sectionPage(key){
 const s=SECTIONS[key],group=g=>lessons.filter(l=>l.group===g),more=(t,ids)=>'<h2 class="more">'+t+'</h2>'+cards(ids.map(id=>[id,...PAGES[id]]));
 let body='';
 if(key==='learn')body=group('Theory essentials').map((l,i)=>chapterBlock(l,i+1)).join('')+more('Tools for theory',['desk','notation','forms','glossary']);
 if(key==='areas')body=AREA_ORDER.map(id=>chapterBlock(lessons.find(l=>l.id===id),AREAS[id].n)).join('')+more('Hear the styles',['timeline','world','eras','ensembles']);
 if(key==='listen')body=block({h:'listening',title:'Listening practice',lede:'Paper 1 with real recordings, the exam’s number of hearings and a mark scheme. Sit all eight extracts, or one area.',btn:'Open'})+
  block({h:'aural',title:'Listening workshop',lede:'New music every time, with printed music and the exam’s question types.',rows:[['aural.x','A full exam-style extract'],...AURAL_DRILLS.map(([k,t])=>['aural.'+k,t])]})+
  block({h:'ear',title:'Ear gym',lede:'Short drills, one skill at a time, with an explanation after each answer.',rows:Object.entries(DRILLS).map(([k,d])=>['ear.'+k,d.name])})+
  block({h:'sims',title:'Simulations',lede:'See what you hear, and change it yourself.',rows:Object.entries(SIMS).map(([k,v])=>[k,v.name])})+
  more('Listening rooms',['instruments','lab','challenges','eras','ensembles']);
 if(key==='create')body=block({h:'composing',title:'Composing guide',kick:'Component 3 · 30%',lede:'From the brief to the final score, step by step.',rows:COMPOSE_STEPS.map((c,i)=>['composing.'+(i+1),c[0]])})+
  block({h:'compose',title:'Write your score',lede:'Write on a grand staff, add instruments and hear them play.',btn:'Open the score writer'})+
  block({h:'performing',title:'Performing guide',kick:'Component 2 · 30%',lede:'Choosing pieces, rehearsing and recording.',rows:PERFORM_STEPS.map((c,i)=>['performing.'+(i+1),c[0]])})+
  more('Tools',['repertoire','sim-chords','sim-beats','sim-form']);
 if(key==='exam')body=exam()+
  block({h:'listening',title:'Sit Paper 1',lede:'Eight extracts with real recordings, 75 minutes, 70 marks, marked at the end.',btn:'Open listening practice'})+
  block({h:'technique',title:'Exam technique',lede:'Command words, timing and model answers.',rows:TECHNIQUE.map((t,i)=>['technique.'+(i+1),t[0]])})+
  block({h:'quiz',title:'Quiz room',lede:'Hundreds of questions on every chapter, in rounds of ten.',btn:'Open the Quiz room'})+
  more('More practice',['aural','mock','examcoach','practice','review'])+examExtras();
 return '<article class="hub-page"><h1>'+s.name+'</h1><p class="lede">'+s.lede+'</p>'+body+'</article>';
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
