const scoreCatalog='https://shop.abrsm.org/collections/exam-pieces';
const syllabusFinder='https://shop.abrsm.org/pages/syllabus-finder';
const scoreInstruments=['Violin','Cello','Flute','Saxophone','Guitar','Piano','Ensemble'];
const gradePaths={
 Violin:'https://www.abrsm.org/en-ai/instruments/bowed-strings/violin',
 Cello:'https://www.abrsm.org/sites/default/files/2023-10/Practical%20syllabus%20Bowed%20Strings%202024%20%283%20Cello%29%2020230901.pdf',
 Flute:'https://www.abrsm.org/en-gb/flute',
 Saxophone:'https://www.abrsm.org/en-my/saxophone',
 Guitar:'https://www.abrsm.org/en-my/guitar?resources_categories_filter=Publications',
 Piano:syllabusFinder
};
const publishedExamples=[
 ['Violin',1,'Moonrise','B. Shore','Violin Exam Pieces from 2024'],
 ['Violin',1,'An Coinneachan','Traditional Scottish · arr. Bullard','Violin Exam Pieces from 2024'],
 ['Violin',4,'Ragtime Annie','Traditional American · arr. Huws Jones','Violin Exam Pieces from 2024'],
 ['Violin',5,'Tango Habanera','Barbara Arens','Violin Exam Pieces from 2024'],
 ['Violin',5,'Moderato from Sonatine','Germaine Tailleferre','Violin Exam Pieces from 2024'],
 ['Violin',6,'Chanson de nuit, Op. 15 No. 1','Edward Elgar','Violin Exam Pieces from 2024'],
 ['Violin',6,'Romance','Dora Pejačević','Violin Exam Pieces from 2024'],
 ['Cello',1,'Skye Boat Song','Traditional Scottish · arr. Gritton','Cello Exam Pieces from 2024'],
 ['Cello',1,'Pitlochry','Christopher Norton','Cello Exam Pieces from 2024'],
 ['Cello',5,'Robots’ March','Gordon Jacob','Cello Exam Pieces from 2024'],
 ['Cello',5,'Waltz from The Sleeping Beauty','Pyotr Tchaikovsky · arr. Litten','Cello Exam Pieces from 2024'],
 ['Flute',2,'The Thistle Fairy','Lillie Harris','Flute Exam Pieces from 2026'],
 ['Flute',2,'El cóndor pasa','Daniel Alomía Robles · arr. Blackwell','Flute Exam Pieces from 2026'],
 ['Flute',2,'Study in Purple','Sarah Watts','Flute Exam Pieces from 2026'],
 ['Saxophone',1,'Straight to the Point','Mike Mower · E♭ alto or baritone','Saxophone Exam Pieces from 2026'],
 ['Guitar',5,'Andantino, Op. 73 No. 4','Mauro Giuliani','Guitar Exam Pieces from 2019']
];
const openScores=[
 ['Violin','60 Studies, Op. 45','Franz Wohlfahrt · solo violin','https://imslp.org/wiki/60%20Studies%20for%20the%20Violin%2C%20Op.45%20%28Wohlfahrt%2C%20Franz%29'],
 ['Cello','40 Melodic and Progressive Studies, Op. 31','Sebastian Lee · cello','https://imslp.org/wiki/40_Melodic_Progressive_Exercises_for_Cello%2C_Op.31_%28Lee%2C_Sebastian%29'],
 ['Flute','24 Études, Op. 33','Joachim Andersen · solo flute','https://imslp.org/wiki/24_Etudes_for_Flute%2C_Op.33_%28Andersen%2C_Joachim%29'],
 ['Saxophone','48 Studies, Op. 31','Franz Wilhelm Ferling · check the instrumentation for each edition','https://imslp.org/wiki/48_Famous_Studies_for_Oboe_or_Saxophone%2C_Op.31_%28Ferling%2C_Franz_Wilhelm%29'],
 ['Saxophone','Saxophone score index','Studies, solo pieces and music with piano','https://imslp.org/wiki/List_of_Compositions_Featuring_the_Saxophone'],
 ['Guitar','24 Progressive Lessons, Op. 31','Fernando Sor · solo guitar','https://imslp.org/wiki/24_Le%C3%A7ons_progressives%2C_Op.31_%28Sor%2C_Fernando%29'],
 ['Guitar','Études, Op. 60','Matteo Carcassi · solo guitar','https://imslp.org/wiki/Etudes%2C_Op.60_%28Carcassi%2C_Matteo%29'],
 ['Piano','25 Progressive Studies, Op. 100','Friedrich Burgmüller · solo piano','https://imslp.org/wiki/25%20%C3%89tudes%20faciles%20et%20progressives%2C%20Op.100%20%28Burgm%C3%BCller%2C%20Friedrich%29'],
 ['Ensemble','Duet in F major','Felice Giardini · violin and cello','https://imslp.org/wiki/Duet_for_Violin_and_Cello_in_F_major_%28Giardini%2C_Felice%29'],
 ['Ensemble','String Quartets, Op. 76','Joseph Haydn · two violins, viola and cello','https://imslp.org/wiki/String_Quartets%2C_Op.76_%28Haydn%2C_Joseph%29'],
 ['Ensemble','Mutopia string music catalogue','Open scores for groups in several combinations','https://sca.uwaterloo.ca/Mutopia/cgibin/make-table.cgi?Instrument=String'],
 ['Ensemble','Mutopia score catalogue','Includes flute, violin and guitar chamber music','https://www.mutopiaproject.org/browse.html']
];
function gradeLink(instrument,grade){
 const query=new URLSearchParams({'filter.p.m.custom.instruments':instrument,'filter.p.m.custom.grades':grade});
 return scoreCatalog+'?'+query;
}
function repertoirePage(){
 return exploreShell('repertoire','<section class="panel"><h2>Find your next piece</h2><p>ABRSM grades refer to the listed syllabus edition. Use them as a difficulty reference when choosing music for Cambridge, and check that the exact arrangement suits your performance and your group.</p>'+
 '<div class="row library-filters"><label>Instrument <select id="score-instrument"><option value="">All instruments</option>'+scoreInstruments.map(name=>'<option>'+name+'</option>').join('')+'</select></label>'+
 '<label>Grade <select id="score-grade"><option value="">Any grade</option>'+range(6).map(i=>'<option value="'+(i+1)+'">Grade '+(i+1)+'</option>').join('')+'</select></label>'+
 '<label>Find a piece <input type="search" id="score-query" placeholder="Title or composer"></label></div>'+
 '<div class="row library-tabs"><button data-library="graded" aria-pressed="true">Graded catalogue</button><button data-library="open" class="secondary" aria-pressed="false">Open scores</button><button data-library="shortlist" class="secondary" aria-pressed="false">My shortlist</button></div></section>'+
 '<div id="score-results"></div><details><summary>Plan your Cambridge performance</summary><p>Check duration, intended tempo and technical demands. For ensemble work, try a rehearsal at performance tempo and listen for balance, entries and interaction. Ask your teacher to confirm suitability and current Component 2 requirements.</p><p>'+sourceLinks(['cam','update'])+'</p></details>');
}
function setupRepertoire(){
 const root=document.querySelector('#score-results');
 const instrument=document.querySelector('#score-instrument');
 const grade=document.querySelector('#score-grade');
 const query=document.querySelector('#score-query');
 let shortlist=new Set();
 try{shortlist=new Set(JSON.parse(localStorage.getItem('score-room-repertoire'))||[]);}catch{}
 let mode='graded';
 const rows=[
  ...publishedExamples.map(([part,level,title,author,edition],i)=>({id:'p'+i,part,level,title,author,edition,url:gradeLink(part,level),source:'Publisher scores'})),
  ...openScores.map(([part,title,author,url],i)=>({id:'o'+i,part,title,author,url,source:'Open score collection'}))
 ];
 function card(item){
  const {id,part,level,title,author,edition,url,source}=item;
  return '<section class="panel score-card"><p class="eyebrow">'+part+' · '+(level?'ABRSM Grade '+level:'Grade varies')+'</p><h3>'+title+'</h3><p>'+author+'</p>'+
   (edition?'<p class="small muted">'+edition+'</p>':'')+'<div class="row">'+ext(url,source)+'<button class="secondary" data-shortlist="'+id+'" aria-pressed="'+shortlist.has(id)+'">'+(shortlist.has(id)?'Remove from shortlist':'Save to shortlist')+'</button></div></section>';
 }
 function draw(){
  grade.disabled=mode!=='graded'||instrument.value==='Ensemble';
  const level=grade.disabled?'':grade.value;
  const text=query.value.trim().toLowerCase();
  function match(item){
   return (!instrument.value||item.part===instrument.value)&&(!level||String(item.level)===level)&&(!text||[item.title,item.author,item.part].join(' ').toLowerCase().includes(text));
  }
  const items=rows.filter(item=>match(item)&&(mode==='shortlist'?shortlist.has(item.id):mode==='open'?!item.level:!!item.level));
  const pathways=scoreInstruments.filter(name=>!instrument.value||instrument.value===name);
  const browse=mode==='graded'&&!text?'<section class="panel"><h2>Browse by instrument and grade</h2><div class="score-paths">'+pathways.map(name=>name==='Ensemble'?'<div><h3>Ensemble</h3><p>Ensemble scores are listed by instrumentation in Open scores. Trinity’s graded certificate guidance can help you judge the group’s level.</p><p>'+ext('https://trinitycollege.com/qualifications/music/music-certificate-exams/groups','Trinity group repertoire guidance')+'</p></div>':
   '<div><h3>'+name+'</h3><div class="row">'+(level?[Number(level)]:range(6).map(i=>i+1)).map(g=>ext(gradeLink(name,g),'Grade '+g)).join('')+'</div><p class="small">'+ext(gradePaths[name],'ABRSM syllabus and repertoire')+'</p></div>').join('')+'</div><p class="small muted">Publisher listings may require purchase. If an edition is missing, check the syllabus for the named publication or arrangement.</p></section>':'';
  root.innerHTML=browse+(items.length?'<h2>'+(mode==='graded'?'Selected pieces':mode==='open'?'Free score sources':'Saved pieces')+'</h2><div class="score-grid">'+items.map(card).join('')+'</div>':browse?'':'<p>No scores match these filters.</p>')+
   (mode==='open'?'<p class="small muted">Open collections contain works at different levels. Check the licence and local public-domain status for the specific edition.</p>':'');
 }
 document.querySelector('.library-tabs').onclick=e=>{
  if(!e.target.dataset.library)return;
  mode=e.target.dataset.library;
  document.querySelectorAll('[data-library]').forEach(button=>{button.classList.toggle('secondary',button!==e.target);button.setAttribute('aria-pressed',String(button===e.target));});
  draw();
 };
 instrument.onchange=draw;grade.onchange=draw;query.oninput=draw;
 root.onclick=e=>{
  const button=e.target.closest('[data-shortlist]');
  if(!button)return;
  const id=button.dataset.shortlist;
  if(shortlist.has(id))shortlist.delete(id);else shortlist.add(id);
  try{localStorage.setItem('score-room-repertoire',JSON.stringify([...shortlist]));}catch{}
  if(mode==='shortlist')draw();
  else{button.setAttribute('aria-pressed',String(shortlist.has(id)));button.textContent=shortlist.has(id)?'Remove from shortlist':'Save to shortlist';}
 };
 draw();
}
