const main = document.querySelector('main');
const saved = readProgress();
let selections = {};
const chapterSets=new Map();
let audio;
let activeNotes = [];
let staffClef = 'treble';
let staffPosition = 0;
const clefs = {
 treble: {symbol:'𝄞', y:86, base:30, label:'G4 is on line 2'},
 bass: {symbol:'𝄢', y:82.4, base:18, label:'F3 is on line 4'},
 alto: {symbol:'𝄡', y:86.5, base:24, label:'C4 is on line 3'}
};
const letters = 'CDEFGAB';
const semitones = [0,2,4,5,7,9,11];
const range = n => Array.from({length:n},(_,i)=>i);
function readProgress(){
 try { return JSON.parse(localStorage.getItem('score-room-progress')) || {}; }
 catch { return {}; }
}
function saveProgress(){
 try { localStorage.setItem('score-room-progress', JSON.stringify(saved)); }
 catch { /* The current session still retains results. */ }
}
function htmlEscape(value){
 return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function sourceLinks(keys){
 return '<ul>'+keys.map(key=>{const [label,url]=sources[key];return '<li><a target="_blank" rel="noopener" href="'+url+'">'+label+'</a></li>';}).join('')+'</ul>';
}
function panel(title,body){
 return '<section class="panel"><h3>'+title+'</h3><p>'+body+'</p></section>';
}
function line(x1,y1,x2,y2){
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="currentColor" stroke-width="1.3"/>';
}
function note(x,y,accidental=''){
 const stemUp=y>=60;
 return (y>=96||y<=24?line(x-12,y,x+12,y):'')+
  (accidental?'<text x="'+(x-25)+'" y="'+(y+5)+'" font-size="20">'+accidental+'</text>':'')+
  '<ellipse cx="'+x+'" cy="'+y+'" rx="7.6" ry="5.1" transform="rotate(-17 '+x+' '+y+')" fill="currentColor"/>'+
  line(x+(stemUp?7:-7),y,x+(stemUp?7:-7),y+(stemUp?-28:28));
}
function staffSvg(name,positions,title,accidentals={},caption=''){
 const clef=clefs[name];
 return '<svg class="staff" viewBox="0 0 510 130" role="img" aria-label="'+htmlEscape(title)+'">'+
 range(5).map(i=>line(18,36+i*12,490,36+i*12)).join('')+
 '<text class="clef" x="23" y="'+clef.y+'" font-size="53" fill="currentColor">'+clef.symbol+'</text>'+
 positions.map((p,i)=>note(108+i*50,84-p*6,accidentals[i])).join('')+line(490,36,490,84)+
 (caption?'<text x="108" y="119" font-size="13" fill="currentColor">'+caption+'</text>':'')+'</svg>';
}
function playButton(key,label){
 return '<button type="button" data-play="'+key+'">▶ '+label+'</button>';
}
const demos={
 major:[[60],[62],[64],[65],[67],[69],[71],[72]],
 minor:[[60],[62],[63],[65],[67],[68],[70],[72]],
 perfect:[[43,55,59,62,65],[48,55,60,64]],
 imperfect:[[48,55,60,64],[43,55,59,62]],
 interrupted:[[43,55,59,62],[45,57,60,64]],
 simple:[[76],[64],[76],[64],[76],[64],[76],[64],[76],[64],[76],[64]],
 compound:[[76],[64],[64],[76],[64],[64],[76],[64],[64],[76],[64],[64]],
 clave32:[[76],[],[],[76],[],[],[76],[],[],[],[76],[],[76],[],[],[]],
 clave23:[[],[],[76],[],[76],[],[],[],[76],[],[],[76],[],[],[76],[]],
 exam:[[60],[62],[64],[60],[62],[64],[67],[62],[65],[67],[69],[65],[67],[69],[72],[67]]
};
const playbackSamples=new Map();
let playbackRequest=0;
function decodeSample(id){
 if(!playbackSamples.has(id)){
  const pending=fetch('https://junyi-chai.github.io/fresh-media/subjects/music/audio/sample-'+id+'.mp3').then(response=>{
   if(!response.ok)throw Error('Audio unavailable');
   return response.arrayBuffer();
  }).then(bytes=>audio.decodeAudioData(bytes)).catch(error=>{playbackSamples.delete(id);throw error;});
  playbackSamples.set(id,pending);
 }
 return playbackSamples.get(id);
}
function playDemo(key){
 const rhythm=['simple','compound','clave32','clave23'].includes(key);
 const pitches=demos[key];
 const spacing=({perfect:1.55,imperfect:1.55,interrupted:1.55,major:.72,minor:.72,exam:.57})[key]||.30;
 let frames;
 if(key==='exam')frames=[...pitches.slice(0,8),...pitches.slice(0,8),...pitches.slice(8),...pitches.slice(8)];
 else if(key==='major'||key==='minor')frames=[...pitches,[],...pitches.slice(0,-1).reverse()];
 else frames=Array.from({length:rhythm?4:3},()=>rhythm?pitches:[...pitches,[]]).flat();
 const sound=key.startsWith('clave')?'clave':rhythm?'woodblock':'piano';
 play(frames,spacing,sound);
}
async function play(frames,spacing,sound='piano',durations=[]){
 const Audio=window.AudioContext || window.webkitAudioContext;
 const status=document.querySelector('#audio-status');
 if(!Audio){if(status)status.textContent='Audio is unavailable in this browser.';return;}
 stopSound();
 const request=playbackRequest;
 const event=(value,i)=>typeof value==='number'?{midi:value,sound,units:durations[i]||1}:value;
 const percussion=name=>name==='clave'||name==='woodblock';
 const anchor=({midi,sound:name})=>Math.max(name==='piano'?36:48,Math.min(name==='piano'?84:72,Math.round(midi/12)*12));
 const sampleId=value=>percussion(value.sound)?value.sound:value.sound+'-'+anchor(value);
 try{
  audio ||= SR.context()||new Audio();
  const enable=audio.resume();
  const entries=await Promise.all([...new Set(frames.flat().map(value=>sampleId(event(value,0))))].map(async id=>[id,await decodeSample(id)]));
  await enable;
  if(request!==playbackRequest)return;
  const samples=new Map(entries);
  const start=audio.currentTime+.08;
  frames.forEach((frame,i)=>frame.forEach(value=>{
   const entry=event(value,i),{midi,sound:name,units}=entry;
   const source=audio.createBufferSource();
   const level=audio.createGain();
   source.buffer=samples.get(sampleId(entry));
   const rate=!percussion(name)?2**((midi-anchor(entry))/12):name==='woodblock'&&midi===76?1.36:1;
   source.playbackRate.value=rate;
   const time=start+i*spacing;
   const pitched=!percussion(name);
   const wanted=pitched?spacing*units:spacing*.93;
   const skip=SR.skip(source.buffer);
   const length=Math.min(wanted,(source.buffer.duration-skip)/rate);
   const strength=pitched?(i%8===0?1:i%4===0?.94:.86):1;
   const volume=(name==='woodblock'&&midi===76?.77:.60)*strength/Math.sqrt(frame.length);
   const attack=Math.min(pitched?.024:.004,length*.12);
   const release=Math.min(pitched?.15:.041,length*.31);
   level.gain.setValueAtTime(0,time);
   level.gain.linearRampToValueAtTime(volume,time+attack);
   level.gain.setValueAtTime(volume,time+length-release);
   level.gain.linearRampToValueAtTime(0,time+length);
   source.connect(level).connect(audio.destination);
   activeNotes.push(source);
   source.onended=()=>{
    activeNotes=activeNotes.filter(note=>note!==source);source.disconnect();level.disconnect();
    if(request===playbackRequest&&!activeNotes.length&&status)status.textContent='Example finished.';
   };
   source.start(time,skip);source.stop(time+length+.005);
  }));
  if(status)status.textContent='Playing example';
 }catch{if(request===playbackRequest&&status)status.textContent='Playback failed. Tap Play to try again.';}
}
function stopSound(){
 playbackRequest++;
 SR.stop();
 activeNotes.forEach(note=>{try{note.stop();}catch{}});
 activeNotes=[];
}
function staffWidget(){
 return '<section class="panel"><h3>Interactive staff</h3><label for="clef">Clef </label><select id="clef">'+Object.keys(clefs).map(key=>'<option value="'+key+'" '+(staffClef===key?'selected':'')+'>'+key[0].toUpperCase()+key.slice(1)+'</option>').join('')+'</select><div id="staff-example"></div><div class="row"><button class="secondary" data-step="-1">Lower note</button><button class="secondary" data-step="1">Higher note</button><button data-staff-play>▶ Play note</button></div></section>';
}
function updateStaff(){
 const target=document.querySelector('#staff-example');
 if(!target)return;
 const {base,label}=clefs[staffClef];
 const diatonic=base+staffPosition;
 const name=letters[diatonic%7]+Math.floor(diatonic/7);
 target.innerHTML=staffSvg(staffClef,[staffPosition],name+' in '+staffClef+' clef')+'<p aria-live="polite"><strong>'+name+'</strong> · '+label+'</p>';
 document.querySelector('[data-step="-1"]').disabled=staffPosition<=-2;
 document.querySelector('[data-step="1"]').disabled=staffPosition>=10;
}
function widget(key){
 if(key==='staff')return staffWidget();
 if(key==='scales')return '<section class="panel"><h3>Hear the third change</h3>'+staffSvg('treble',[-2,-1,0,1,2,3,4,5],'Ascending C major scale from middle C')+
  staffSvg('treble',[-2,-1,0,1,2,3,4,5],'Ascending C natural minor scale, with E flat, A flat and B flat',{2:'♭',5:'♭',6:'♭'})+
  '<div class="row">'+playButton('major','C major')+playButton('minor','C natural minor')+'</div></section>';
 if(key==='rhythm')return '<section class="panel"><h3>Hear the grouping</h3><p>Both demos use six quavers per bar. In 3/4 the high click marks groups of two. In 6/8 it marks groups of three.</p><div class="row">'+playButton('simple','3/4 · 2+2+2')+playButton('compound','6/8 · 3+3')+'</div></section>';
 if(key==='cadences')return '<section class="panel"><h3>Compare phrase endings in C</h3><p>Listen to the last chord. Does the phrase settle on C, pause on G, or land on A minor?</p><div class="row">'+playButton('perfect','Perfect · V7–I')+playButton('imperfect','Imperfect · I–V')+playButton('interrupted','Interrupted · V–vi')+'</div></section>';
 if(key==='dance')return '<section class="panel"><h3>Hear son clave</h3><p>Count two bars of 4/4. The browser plays a recorded clave strike on each stroke.</p><div class="row">'+playButton('clave32','3–2 clave')+playButton('clave23','2–3 clave')+'</div></section>';
 return '';
}
const groups=['Theory essentials','Areas of study'];
function cardList(query=''){
 const matches=lessons.filter(l=>[l.title,l.intro,l.group,...l.cards.flat()].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 return groups.map(group=>{
  const cards=matches.filter(l=>l.group===group);
  return cards.length?'<section class="group"><h3>'+group+'</h3><div class="grid">'+cards.map(l=>
   '<a class="card" href="#'+l.id+'"><span class="chip '+(saved[l.id]?'done':'')+'">'+(saved[l.id]?'Best score '+saved[l.id].best+'/'+l.practice.length:l.group==='Areas of study'?'Area '+(lessons.filter(item=>item.group===l.group).indexOf(l)+1):'Theory')+'</span><h3 style="font:700 1.35rem Georgia;text-transform:none;letter-spacing:normal;color:inherit">'+l.title+'</h3><p>'+l.intro.replace(/^Area \d · /,'')+'</p></a>'
  ).join('')+'</div></section>':'';
 }).join('')||'<p>No chapters match your search.</p>';
}
function heroArt(){
 return '<svg viewBox="0 0 500 330" aria-hidden="true"><g transform="rotate(-12 270 160)" color="#e2d3ff">'+range(5).map(i=>line(10,116+i*19,490,116+i*19)).join('')+
  '<g transform="translate(54 12) scale(1.6)" color="#e0f29e">'+note(50,89)+note(88,78)+note(126,65)+note(165,51)+note(205,70)+'</g></g><circle cx="389" cy="79" r="39" fill="none" stroke="#bc9fe4" opacity=".5"/><circle cx="389" cy="79" r="52" fill="none" stroke="#bc9fe4" opacity=".3"/></svg>';
}
function quickLinks(){
 const links=[
  ['instruments','Instrument gallery','Rotate instruments and hear their timbres'],
  ['eras','Period rooms','Hear Baroque, Classical and Romantic performances'],
  ['ensembles','Ensemble studio','Solo parts and compare acoustics'],
  ['mock','Exam-style listening','Practise using extracts and mark schemes'],
  ['review','Question Bank','Review marks and past answers'],
  ['repertoire','Sheet music library','Find solo and ensemble repertoire']
 ];
 return '<nav class="quick-links" aria-label="Popular study destinations">'+links.map(([id,title,description])=>
  '<a href="#'+id+'"><strong>'+title+' <span aria-hidden="true">↗</span></strong><small>'+description+'</small></a>').join('')+'</nav>';
}
function home(){
 return hubHome();
}
function quiz(l){
 return '<section class="quiz" id="chapter-quiz"><h2>Chapter questions</h2><div class="row"><button id="chapter-new" class="secondary">New question set</button><a class="button secondary" href="#quiz.'+l.id+'">Quiz room: '+((typeof BANK!=='undefined'&&BANK[l.id]||[]).length+l.practice.length)+' questions on this chapter</a><a href="#review">Review my answers</a></div>'+(chapterSets.get(l.id)||l.practice).map(([q,opts,,,extra],i)=>'<section class="panel"><p id="question-'+i+'"><strong>'+(i+1)+'. '+q+'</strong></p>'+(extra&&typeof xExtra==='function'?xExtra(extra):'')+'<div class="answers" role="group" aria-labelledby="question-'+i+'">'+opts.map((o,j)=>'<button type="button" data-question="'+i+'" data-option="'+j+'" aria-pressed="false">'+o+'</button>').join('')+'</div><div class="feedback" id="feedback-'+i+'" aria-live="polite"></div></section>').join('')+
 '<div class="row quiz-actions"><button id="finish">Save chapter score</button><button class="secondary" id="retry">Try again</button><span class="score" id="score" aria-live="polite">'+(saved[l.id]?'Personal best '+saved[l.id].best+'/'+l.practice.length:'')+'</span></div></section>';
}
function lessonPage(l){
 const index=lessons.indexOf(l);
 const area=AREAS[l.id];
 return '<div class="path"'+(area?' style="--c:'+area.color+'"':'')+'><aside class="sidenav" aria-label="Chapter list"><a href="#learn">All chapters</a>'+lessons.map(item=>'<a href="#'+item.id+'" '+(l===item?'aria-current="page"':'')+'>'+item.title+'</a>').join('')+'</aside><article class="lesson"><p class="eyebrow">'+(area?'Area of study '+area.n+' · '+area.years:l.group)+'</p><h1>'+l.title+'</h1><p class="lede">'+l.intro.replace(/^Area \d · /,'')+'</p>'+(area?'<p class="sr-focus"><span>Focus</span> '+area.focus+'</p>':'')+studyCards(l)+(typeof pathSection==='function'?pathSection(l):'')+(area?areaExtras(l):'')+widget(l.widget)+'<p id="audio-status" class="muted small" aria-live="polite"></p><details><summary>Sources &amp; wider listening</summary>'+sourceLinks(l.refs)+'</details>'+quiz(l)+'<div class="row quiz-actions">'+(index>0?'<a class="button secondary" href="#'+lessons[index-1].id+'">Previous chapter</a>':'')+(lessons[index+1]?'<a class="button" href="#'+lessons[index+1].id+'">Next chapter</a>':'<a class="button" href="#exam">Exam preparation</a>')+'</div></article></div>';
}
function lab(){
 return '<article class="inner"><p class="eyebrow">Play &amp; compare</p><h1>Listening lab</h1><p class="lede">Train one skill at a time with recorded piano and percussion sounds, then try it on a full performance.</p><div class="labgrid">'+['staff','scales','rhythm','cadences','dance'].map(widget).join('')+'<section class="panel"><h3>Real instruments &amp; performances</h3>'+sourceLinks(['orchestra','spring','handelAudio','mozartAudio','riverAudio','maqam'])+'</section></div><p id="audio-status" class="small muted" aria-live="polite"></p></article>';
}
function exam(){
 return '<article class="inner"><p class="eyebrow">Cambridge 0410 · 2026–2028</p><h1>Exam preparation</h1><p class="lede">Practise identifying what you hear, then explaining it with evidence.</p>'+
 '<p class="row"><a class="button" href="#mock">Try exam-style listening</a><a class="button secondary" href="#examcoach">Open the Paper 1 coach</a><a class="button secondary" href="#repertoire">Browse sheet music</a></p>'+
 panel('Paper 1 · Listening · 40%','About 1 hour 15 minutes, 70 marks. Answer all questions. Expect eight short extracts covering all seven areas of study. Seven extracts have multiple-choice and short-answer questions, and one has a descriptive question. Extracts are played three to five times. Follow any scores supplied. The focus works prepare you to recognise related repertoire in unfamiliar extracts.')+
 panel('Component 2 · Performing · 30%','50 marks. Submit a solo performance and a performance with others. Each part should last at least two minutes and together they should last no longer than ten. Each final piece recording must be one unedited take. Work with your teacher to pick music that demonstrates technique, accuracy, expression and ensemble awareness.')+
 panel('Component 3 · Composing · 30%','50 marks. Submit two contrasting compositions. Composition 1 needs a full staff score and recording. Composition 2 needs a recording and a brief you define for one of Areas 4–7, plus either a timed commentary using Cambridge’s template or suitable notation and a statement linking the piece to your brief. Check the current syllabus and update with your teacher before submission.')+
 '<section class="panel"><h3>Practice · Hear a sequence</h3><p>Listen twice. Describe what happens to the melodic idea in the second half and how you know. This is an original exercise.</p>'+playButton('exam','Play extract')+'<p id="audio-status" aria-live="polite"></p><label for="response">Your answer</label><textarea id="response" placeholder="Describe the change and give evidence."></textarea><details><summary>Show model answer</summary><p>An ascending sequence. The second half restates the same rhythmic and melodic pattern at a higher pitch level. The first group begins on C, and the second begins a perfect fourth higher on F. The contour and rhythm match.</p></details></section>'+
 '<section class="panel"><h3>Practise with Cambridge materials</h3><p>Use the current specimen paper with its insert and audio. Mark it afterwards and record whether each lost mark came from an unfamiliar term, a missed listening cue or a vague description.</p>'+sourceLinks(['papers','specimen','cam','update'])+'</section></article>';
}
// The Listening workshop (#aural) is loaded only when it is opened: aural.js and aural.css
let auralLoading=null;
function auralShell(){return '<div id="au-root" class="inner sr-page"><p class="small muted">Loading the Listening workshop…</p></div>';}
function auralSetup(part){
 auralLoading||=new Promise((ok,no)=>{
  const l=document.createElement('link');l.rel='stylesheet';l.href='aural.css?v=2';document.head.append(l);
  const s=document.createElement('script');s.src='aural.js?v=1';s.onload=ok;s.onerror=()=>{auralLoading=null;no();};document.head.append(s);
 });
 auralLoading.then(()=>{const r=document.querySelector('#au-root');if(r){AURAL.mount(r,part);stageHead('aural');}}).catch(()=>{const r=document.querySelector('#au-root');if(r)r.innerHTML='<p>The Listening workshop could not load. Check your connection, then <a href="#aural">try again</a>.</p>';});
}
// The worked examples inside each chapter's notes: examples.js, examples-data.js and examples.css, loaded with the first chapter
let examplesLoading=null;
function examplesSetup(id){
 const file=(tag,o)=>new Promise((ok,no)=>{const e=Object.assign(document.createElement(tag),o);e.onload=ok;e.onerror=no;document.head.append(e);});
 examplesLoading||=Promise.all([file('link',{rel:'stylesheet',href:'examples.css?v=1'}),file('script',{src:'examples-data.js?v=1'}),file('script',{src:'examples.js?v=1'})]);
 examplesLoading.then(()=>{if(location.hash.slice(1).split('.')[0]===id)EXK.mount(main,id);}).catch(()=>{examplesLoading=null;});
}
function render(){
 const full=location.hash.slice(1);
 if(full==='main'){main.focus();return;}
 if(/^a-level(\/|$)/.test(full))return; // ../a-level/embed.js shows these
 // a dot opens one part of a page: #ear.intervals, #glossary.cadence
 const [id,part]=full.split(/\.(.+)/);
 selections={};
 stopSound();
 if(typeof EXK!=='undefined')EXK.halt();
 stopExploration();
 simCleanup();
 const l=lessons.find(item=>item.id===id);
 const studioRoutes={
  'explore':[explorationHome],review:[reviewPage,setupReview],eras:[periodPage,setupPeriods],mock:[mockPage,setupMock],listening:[listeningPage,setupListening],aural:[auralShell,()=>auralSetup(part)],instruments:[instrumentPage,setupInstruments],ensembles:[ensemblePage,setupEnsembles],
  challenges:[challengePage,setupChallenges],examcoach:[examCoachPage,setupExamCoach],repertoire:[repertoirePage,setupRepertoire],
  ear:[earPage,setupEar],desk:[deskPage,setupDesk],timeline:[timelinePage,setupTimeline],world:[worldPage],glossary:[glossaryPage,setupGlossary],
  notation:[notationPage,setupNotation],quiz:[()=>quizPage(part),()=>setupQuiz(part)],forms:[formsPage,setupForms],composing:[composingPage],performing:[performingPage],technique:[techniquePage],sims:[simsPage],
  learn:[()=>sectionPage('learn')],areas:[()=>sectionPage('areas')],listen:[()=>sectionPage('listen')],create:[()=>sectionPage('create')]
 };
 if(SIMS[id])studioRoutes[id]=[SIMS[id].page,SIMS[id].setup];
 if(id==='ear'&&part&&DRILLS[part])ear.drill=part;
 const studio=Object.hasOwn(studioRoutes,id)?studioRoutes[id]:null;
 const sectionName=SECTIONS[id]?.name;
 document.title=(l?.title || sectionName || pageName(id) || explorePages[id]?.[0] || ({lab:'Listening lab',exam:'Exam',sources:'Sources'})[id] || 'IGCSE Music')+' · Score Room';
 const page=studio?studio[0]():l?lessonPage(l):id==='lab'?lab():id==='practice'?practicePage():id==='compose'?composePage():id==='exam'?sectionPage('exam')+exam():id==='sources'?'<article class="inner"><h1>Sources</h1><p>Cambridge defines the exam scope. The other references support the theory lessons, instrument guides and listening examples.</p>'+sourceLinks(Object.keys(sources))+'</article>':home();
 const trail=crumbs(id);
 main.innerHTML=trail?'<div class="trail">'+trail+'</div>'+page:page;
 main.classList.toggle('is-home',!id||id==='home');
 stageHead(id);
 navUpdate(id);
 if(l)examplesSetup(l.id);
 if(!id||id==='home')setupHub();
 updateStaff();
 studio?.[1]?.();
 if(id==='practice')setupPractice();
 if(id==='compose')setupComposition();
 if(id==='glossary'&&part){const q=document.querySelector('#gloss-search');if(q){q.value=part;q.dispatchEvent(new Event('input'));}}
 const clefSelect=document.querySelector('#clef');
 if(clefSelect)clefSelect.addEventListener('change',()=>{staffClef=clefSelect.value;staffPosition=0;updateStaff();});
 if(id)main.focus({preventScroll:true});
 const spot=part&&document.getElementById(({notation:'nt-',forms:'fm-'})[id]+part);
 if(spot)spot.scrollIntoView();else scrollTo(0,0);
}
main.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 const {play:demo,step,question,option,studyJump}=button.dataset;
 if(studyJump){document.getElementById(studyJump)?.focus();return;}
 if(demo)playDemo(demo);
 if(step){staffPosition+=Number(step);updateStaff();}
 if(button.hasAttribute('data-staff-play')){
  const diatonic=clefs[staffClef].base+staffPosition;
  play([[12*(Math.floor(diatonic/7)+1)+semitones[diatonic%7]]],2.5);
 }
 const l=lessons.find(item=>'#'+item.id===location.hash);
 if(!l)return;
 if(button.id==='chapter-new'){
  chapterSets.set(l.id,newChapterSet(l,chapterSets.get(l.id)||l.practice));
  selections={};
  document.querySelector('#chapter-quiz').outerHTML=quiz(l);
  document.querySelector('#chapter-new').focus();
  return;
 }
 const questions=chapterSets.get(l.id)||l.practice;
 if(question!==undefined){
  const [prompt,opts,correct,reason]=questions[Number(question)];
  if(Object.hasOwn(selections,question))return;
  selections[question]=Number(option);
  recordAttempt(l.title,prompt,opts[Number(option)],Number(correct===Number(option)),1,opts[correct]+". "+reason);
  button.closest('.answers').querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.querySelector('#feedback-'+question).textContent=(correct===Number(option)?'Correct. ':'Correct answer: '+opts[correct]+'. ')+reason;
 }
 if(button.id==='finish'){
  const score=document.querySelector('#score');
  if(Object.keys(selections).length!==l.practice.length){score.textContent='Answer every question to save a score.';return;}
  const total=questions.filter((q,i)=>q[2]===selections[i]).length;
  saved[l.id]={best:Math.max(saved[l.id]?.best||0,total)};
  saveProgress();
  score.textContent='Score '+total+'/'+l.practice.length+' · Best '+saved[l.id].best+'/'+l.practice.length;
 }
 if(button.id==='retry'){
  selections={};
  main.querySelectorAll('.feedback').forEach(item=>item.textContent='');
  main.querySelectorAll('[data-option]').forEach(item=>item.setAttribute('aria-pressed','false'));
  document.querySelector('#score').textContent='Answers cleared.';
  main.querySelector('[data-option]').focus();
 }
});
window.addEventListener('hashchange',render);
searchSetup();
render();
