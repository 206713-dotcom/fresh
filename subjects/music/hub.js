// Score Room's first page and its five section pages. The first page: you sit at the piano on stage (the hall
// is drawn in hall.js, and the keyboard plays), one button to start or carry on, and the six places of the bar. A section page is a list of blocks: a picture, a title, a sentence and its parts as links.
const ODE=[[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2]];
function hubKeyRange(){const w=innerWidth;return w<520?[60,76]:w<1000?[55,79]:w<1700?[43,84]:[41,88];}
const tick=on=>'<i class="tick'+(on?' on':'')+'"'+(on?' title="Opened"':' aria-hidden="true"')+'></i>';
const roman=n=>['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][n]||n;
// one block of a section page, set like a concert programme: its stage, then its parts numbered as movements. rows: [address, name, done?]
function block({h,n='',title,kick='',lede='',rows=[],chip='',btn=''}){
 return '<section class="tb" style="--wall:'+SRART.wall(h)+'"><a class="tb-pic" href="#'+h+'" tabindex="-1" aria-hidden="true"><span class="set-pic">'+SRART.scene(h,'fit')+'</span></a><div class="tb-body">'+
  (kick?'<p class="kicker">'+kick+'</p>':'')+'<h2>'+(n?'<span class="n">'+n+'</span>':'')+'<a href="#'+h+'">'+title+'</a>'+(chip?'<em class="chip done">'+chip+'</em>':'')+'</h2>'+(lede?'<p>'+lede+'</p>':'')+
  (rows.length?'<ol class="tb-rows">'+rows.map(([a,t,on],i)=>'<li><a href="#'+a+'">'+(on?tick(on):'<em aria-hidden="true">'+roman(i+1)+'</em>')+'<span>'+t+'</span></a></li>').join('')+'</ol>':'')+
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
 return '<section class="wow mu-wow"><div class="wow-scene" aria-hidden="true">'+SRHALL.html()+'</div>'+
  '<div class="wow-copy"><p class="wow-label">Cambridge IGCSE and A Level Music</p><h1>Score Room</h1><p class="wow-line">Read the score, hear the detail and explain what makes music work.</p>'+
  '<a class="wow-go" href="#'+(l?at:'learn')+'"><span>'+(l?'<b>Carry on</b> <i>'+l.title+'</i>':'Start learning')+'</span></a>'+
  '<nav class="wow-pick" aria-label="Courses"><a href="#learn">Theory</a><a href="#areas">Areas of study</a><a href="#a-level">A Level</a></nav></div>'+
  '<div class="wow-keys"><div class="fall"><p id="hub-read" aria-live="polite">Press any key and watch where it lands.</p><button type="button" class="sr-link" id="hub-tune">▶ Hear a tune</button></div><div id="hub-kb"></div></div></section>'+
 '<nav class="doors" aria-label="Sections">'+HOME_DOORS.map(([k,d])=>'<a href="#'+k+'" style="--wall:'+SRART.wall(k==='a-level'?'mock':k)+'"><span class="set-pic">'+SRART.scene(k==='a-level'?'mock':k)+'</span><b>'+(SECTIONS[k]?.name||'A Level')+'</b><i>'+d+'</i></a>').join('')+'</nav>'+
 '<p class="home-more"><a href="../key-notes/#music">Key notes: one card for each topic</a></p>';
}
function sectionPage(key){
 const s=SECTIONS[key],group=g=>lessons.filter(l=>l.group===g),more=(t,ids)=>'<h2 class="more">'+t+'</h2>'+cards(ids.map(id=>[id,...PAGES[id]]));
 let body='';
 const programme=html=>'<div class="programme">'+html+'</div>';
 if(key==='learn')body=programme(group('Theory essentials').map((l,i)=>chapterBlock(l,i+1)).join(''))+more('Tools for theory',['desk','notation','forms','glossary']);
 if(key==='areas')body=programme(AREA_ORDER.map(id=>chapterBlock(lessons.find(l=>l.id===id),AREAS[id].n)).join(''))+more('Hear the styles',['timeline','world','eras','ensembles']);
 if(key==='listen')body=programme(block({h:'listening',title:'Listening practice',lede:'Paper 1 with real recordings, the exam’s number of hearings and a mark scheme. Sit all eight extracts, or one area.',btn:'Open'})+
  block({h:'aural',title:'Listening workshop',lede:'New music every time, with printed music and the exam’s question types.',rows:[['aural.x','A full exam-style extract'],...AURAL_DRILLS.map(([k,t])=>['aural.'+k,t])]})+
  block({h:'ear',title:'Ear gym',lede:'Short drills, one skill at a time, with an explanation after each answer.',rows:Object.entries(DRILLS).map(([k,d])=>['ear.'+k,d.name])})+
  block({h:'sims',title:'Simulations',lede:'See what you hear, and change it yourself.',rows:Object.entries(SIMS).map(([k,v])=>[k,v.name])}))+
  more('Listening rooms',['instruments','lab','challenges','eras','ensembles']);
 if(key==='create')body=programme(block({h:'composing',title:'Composing guide',kick:'Component 3 · 30%',lede:'From the brief to the final score, step by step.',rows:COMPOSE_STEPS.map((c,i)=>['composing.'+(i+1),c[0]])})+
  block({h:'compose',title:'Write your score',lede:'Write on a grand staff, add instruments and hear them play.',btn:'Open the score writer'})+
  block({h:'performing',title:'Performing guide',kick:'Component 2 · 30%',lede:'Choosing pieces, rehearsing and recording.',rows:PERFORM_STEPS.map((c,i)=>['performing.'+(i+1),c[0]])}))+
  more('Tools',['repertoire','sim-chords','sim-beats','sim-form']);
 if(key==='exam')body=exam()+
  programme(block({h:'listening',title:'Sit Paper 1',lede:'Eight extracts with real recordings, 75 minutes, 70 marks, marked at the end.',btn:'Open listening practice'})+
  block({h:'technique',title:'Exam technique',lede:'Command words, timing and model answers.',rows:TECHNIQUE.map((t,i)=>['technique.'+(i+1),t[0]])})+
  block({h:'quiz',title:'Quiz room',lede:'Hundreds of questions on every chapter, in rounds of ten.',btn:'Open the Quiz room'}))+
  more('More practice',['aural','mock','examcoach','practice','review'])+examExtras();
 return '<article class="hub-page"><h1>'+s.name+'</h1><p class="lede">'+s.lede+'</p>'+body+'</article>';
}
function setupHub(){
 const hall=document.querySelector('.mu-wow .wow-scene'),read=document.querySelector('#hub-read');
 if(!hall)return;
 let last=0;
 SRHALL.mount(hall);window.WOW?.find();
 const [from,to]=hubKeyRange();
 const kb=SR.keyboard(document.querySelector('#hub-kb'),{from,to,keysFor:matchMedia('(hover:hover)').matches&&innerWidth>700?SR.computerKeys(60):null,onPlay:m=>{
  SRHALL.play(m);
  const sp=SR.spell(m);read.innerHTML='<strong>'+sp.label+'</strong>'+(sp.acc?' or '+SR.spell(m,true).label:'')+(m===60?' · middle C':'')+(last?' · '+intervalName(last,m):'')+' · '+(m<60?'bass':'treble')+' staff';last=m;
 }});
 document.querySelector('#hub-tune').onclick=()=>{
  let t=0;last=0;
  SR.play(ODE.map(([m,d])=>{const e={t,midi:m,dur:d*.42,vol:.6,on:()=>{kb.light(m,true);setTimeout(()=>kb.light(m,false),d*380);SRHALL.play(m);}};t+=d*.42;return e;}),{onEnd:()=>{read.innerHTML='Beethoven, “Ode to Joy” from Symphony No. 9: mostly <strong>conjunct</strong> (stepwise) movement.';}});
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
