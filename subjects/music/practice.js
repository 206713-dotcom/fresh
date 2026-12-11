const extraQuestions = [
 ['theory','What is the sounding pitch of written G4 on horn in F?',['C4','D4','G4','C5'],0,'Horn in F sounds a perfect fifth below written pitch. G4 down a perfect fifth is C4.'],
 ['theory','A score has four sharps. The phrase settles on C♯, preceded by B♯. Which key fits?',['E major','F♯ minor','C♯ minor','A major'],2,'E major and C♯ minor share four sharps. C♯ is the tonic here, and B♯ is the raised leading note.'],
 ['theory','How much space is left in 4/4 after a dotted minim and a quaver?',['One quaver','One crotchet','Two crotchets','One minim'],0,'A bar has eight quavers. A dotted minim lasts six quavers, so adding one quaver leaves one.'],
 ['listening','Listen for the final chord. Which cadence do you hear?',['Perfect','Interrupted','Imperfect'],1,'In this example G major moves to A minor in C major (V–vi). The expected tonic is replaced by vi.','interrupted'],
 ['listening','Which metre matches the higher accents?',['3/4, three groups of two quavers','6/8, two groups of three quavers','5/8, two plus three quavers'],1,'The high click returns every three quavers. Six quavers therefore feel like two dotted-crotchet beats.','compound'],
 ['listening','Listen to both bars. Which son clave direction is played?',['3–2','2–3','3–3'],1,'The first bar has two strokes and the second has three.','clave23'],
 ['listening','Which group of beats best describes the woodblock accents?',['Two groups of three quavers','Three groups of two quavers','One group of five quavers'],1,'The higher hit marks the beginning of each pair. Three pairs form a 3/4 bar.','simple'],
 ['listening','One bar has three clave strikes and one has two. Which order is played?',['2–3','3–3','3–2'],2,'Three strikes are heard in the first bar, then two in the second.','clave32'],
 ['listening','The chord progression closes firmly on C. Which cadence fits?', ['Imperfect','Perfect','Interrupted'],1,'G7 moves to C major, V7–I. The dominant resolves to the tonic.','perfect'],
 ['areas','An ensemble repeats a full-group passage between solo violin episodes. What is the passage called?',['Ripieno','Ritornello','Recapitulation'],1,'Ritornello names the recurring musical passage. Ripieno refers to the larger group of players.'],
 ['areas','A song uses the same music for each stanza, with one note per syllable. Which pair fits?',['Through-composed and melismatic','Strophic and melismatic','Strophic and syllabic'],2,'Strophic describes a repeating stanza structure. Syllabic describes how notes are assigned to syllables.'],
 ['areas','Which change best suggests a drop after an EDM build-up?',['A prominent beat and bass enter','A singer repeats a verse quietly','A recorded sound is reused once'],0,'The drop is the arrival of a prominent beat, bass or full texture after a build-up.']
];
const terms = [
 ['theory','Anacrusis','An upbeat or pickup before the first full bar.'],
 ['theory','Hemiola','A regrouping that can make two groups of three feel like three groups of two.'],
 ['theory','Suspension','A pitch held from the previous chord, causing dissonance before resolving, usually down by step.'],
 ['theory','Relative minor','The minor key sharing a major key’s signature, with its tonic a minor third lower.'],
 ['theory','Dominant pedal','A sustained or repeated fifth scale degree while the harmony changes around it.'],
 ['theory','Acciaccatura','A very short grace note in common modern practice.'],
 ['theory','Alberti bass','A broken-chord accompaniment typically ordered low–high–middle–high.'],
 ['theory','Imperfect cadence','A phrase ending on the dominant chord, for example I–V.'],
 ['areas','Concertino','The small group of soloists contrasted with the larger ensemble in a concerto grosso.'],
 ['areas','Continuo','A supporting bass line with realised chordal harmony, common in Baroque music.'],
 ['areas','Ritornello','A recurring section that alternates with contrasting episodes.'],
 ['areas','Recapitulation','The return of the principal material in sonata form, generally resolving the exposition’s main key contrast.'],
 ['areas','Programme music','Music associated with a story, scene or other extra-musical idea.'],
 ['areas','Melisma','Several notes sung on one syllable.'],
 ['areas','Heterophony','Simultaneous versions of the same basic melody.'],
 ['areas','Tāla','A recurring rhythmic cycle in Indian classical music.'],
 ['areas','Maqām','A melodic framework in Arabic music with characteristic pitches and patterns of movement.'],
 ['areas','Leitmotif','A recurring musical idea associated with a character, object, place or concept.'],
 ['areas','Overdubbing','Recording a new part over previously recorded material.'],
 ['areas','Vertical layering','Adding or removing simultaneous musical layers in response to a change such as gameplay state.']
];
const practiceModes = {quiz:'Questions',match:'Match terms',cards:'Flashcards'};
let practiceMode='quiz';
let practiceTopic='all';
function shuffle(items){
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [copy[i],copy[j]]=[copy[j],copy[i]];
 }
 return copy;
}
function practicePage(){
 return '<article class="inner"><p class="eyebrow">Active recall</p><h1>Practice</h1><p class="lede">Mix topics for revision, or choose one area to work on.</p><div class="row practice-controls">'+
 Object.entries(practiceModes).map(([key,label])=>'<button class="secondary" data-mode="'+key+'" aria-pressed="false">'+label+'</button>').join('')+
 '<label for="practice-topic">Topic</label><select id="practice-topic"></select><button class="secondary" id="practice-new">New set</button><a href="#review">Question Bank</a></div><section id="practice-content"></section><details><summary>Where the questions come from</summary><p>These are original practice questions based on the syllabus and the theory covered in the chapters.</p>'+sourceLinks(['cam','theory','papers'])+'</details></article>';
}
function setupPractice(){
 const root=document.querySelector('#practice-content');
 const topic=document.querySelector('#practice-topic');
 let items,index,score,revealed,definitions;
 const previousQuestions=new Map();
 function draw(){
  const [,,question,choices,answer,reason,demo]=practiceMode==='quiz'?items[index]:[];
  if(practiceMode==='quiz'){
   root.innerHTML='<div class="panel"><p class="eyebrow">Question '+(index+1)+' of '+items.length+'</p><h2 tabindex="-1">'+question+'</h2>'+
    (demo?'<p>'+playButton(demo,'Play example')+'</p><p id="audio-status" class="small muted" aria-live="polite"></p>':'')+
    '<div class="answers" role="group" aria-label="Answer choices">'+choices.map((choice,i)=>'<button data-choice="'+i+'" aria-pressed="false">'+choice+'</button>').join('')+'</div>'+
    '<p class="feedback" id="practice-feedback" aria-live="polite"></p><div class="row"><button data-advance disabled>'+ (index+1===items.length?'See result':'Next question')+'</button></div></div>';
   return;
  }
  if(practiceMode==='match'){
   root.innerHTML='<form class="panel" id="matching"><h2>Match each term to its definition</h2><p>Use every definition once.</p>'+
    items.map(([,term],i)=>'<div class="match-row"><label for="match-'+i+'">'+term+'</label><select id="match-'+i+'" required><option value="">Choose a definition</option>'+
    definitions.map(([position,definition])=>'<option value="'+position+'">'+definition+'</option>').join('')+'</select><p id="match-feedback-'+i+'" class="small"></p></div>').join('')+
    '<div class="row"><button type="submit">Check matches</button><button type="button" class="secondary" data-new>New set</button></div><p id="match-score" aria-live="polite"></p></form>';
   return;
  }
  const [,term,definition]=items[index];
  root.innerHTML='<div class="panel"><p class="eyebrow">Card '+(index+1)+' of '+items.length+'</p><div class="flashcard" aria-live="polite"><h2>'+term+'</h2><p id="flash-definition">'+(revealed?definition:'Say the meaning to yourself before revealing it.')+'</p></div><div class="row"><button data-flip>'+ (revealed?'Hide definition':'Reveal definition')+'</button><button class="secondary" data-card="-1" '+(index===0?'disabled':'')+'>Previous</button><button class="secondary" data-card="1" '+(index+1===items.length?'disabled':'')+'>Next card</button><button class="secondary" data-new>Shuffle</button></div></div>';
 }
 function start(){
  stopSound();
  index=0;score=0;revealed=false;
  const bank=practiceMode==='quiz'
   ? [...extraQuestions.map(([group,...question])=>[group,'',...question]),...lessons.flatMap(l=>[...l.practice,...chapterAlternates(l.id)].map(q=>[l.group==='Theory essentials'?'theory':'areas',l.title,...q]))]
   : terms;
  items=shuffle(bank.filter(([group])=>practiceTopic==='all'||group===practiceTopic));
  if(practiceMode==='quiz'){
   const limit=practiceTopic==='listening'?3:8;
   const previous=previousQuestions.get(practiceTopic)||new Set();
   const fresh=items.filter(item=>!previous.has(item[2]));
   const repeat=items.filter(item=>previous.has(item[2]));
   items=[...fresh,...repeat].slice(0,limit);
   previousQuestions.set(practiceTopic,new Set(items.map(item=>item[2])));
  }
  if(practiceMode==='match'){
   items=items.slice(0,4);
   definitions=shuffle(items.map((item,i)=>[i,item[2]]));
  }
  draw();
 }
 function updateMode(){
  document.querySelectorAll('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===practiceMode)));
  if(practiceMode!=='quiz'&&practiceTopic==='listening')practiceTopic='all';
  topic.innerHTML='<option value="all">Mixed topics</option><option value="theory">Theory essentials</option><option value="areas">Areas of study</option>'+
   (practiceMode==='quiz'?'<option value="listening">Listening questions</option>':'');
  topic.value=practiceTopic;
  start();
 }
 document.querySelector('.practice-controls').addEventListener('click',event=>{
  if(!event.target.dataset.mode)return;
  practiceMode=event.target.dataset.mode;
  updateMode();
 });
 document.querySelector("#practice-new").onclick=start;
 topic.addEventListener('change',()=>{practiceTopic=topic.value;start();});
 root.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.hasAttribute('data-choice')){
   if(revealed)return;
   revealed=true;
   const [,topicName,prompt,choices,correct,reason]=items[index];
   const right=correct===Number(button.dataset.choice);
   score+=Number(right);
   recordAttempt(topicName||"Practice",prompt,choices[Number(button.dataset.choice)],Number(right),1,choices[correct]+". "+reason);
   button.setAttribute('aria-pressed','true');
   root.querySelector('#practice-feedback').textContent=(right?'Correct. ':'Correct answer: '+choices[correct]+'. ')+reason;
   root.querySelector('[data-advance]').disabled=false;
  }else if(button.hasAttribute('data-advance')){
   stopSound();
   index++;revealed=false;
   if(index<items.length)draw();
   else root.innerHTML='<div class="panel"><h2 tabindex="-1">Score '+score+' / '+items.length+'</h2><button data-new>Start another round</button></div>';
   root.querySelector('h2').focus();
  }else if(button.hasAttribute('data-new')){
   start();
   const heading=root.querySelector('h2');
   heading.tabIndex=-1;
   heading.focus();
  }else if(button.hasAttribute('data-card')||button.hasAttribute('data-flip')){
   if(button.hasAttribute('data-card')){
    index+=Number(button.dataset.card);
    revealed=false;
   }else revealed=!revealed;
   draw();
   root.querySelector('[data-flip]').focus();
  }
 });
 root.addEventListener('submit',event=>{
  if(event.target.id!=='matching')return;
  event.preventDefault();
  let correct=0;
  items.forEach((item,i)=>{
   const matched=root.querySelector('#match-'+i).value===String(i);
   correct+=Number(matched);
   recordAttempt("Matching terms",item[1],items[Number(root.querySelector("#match-"+i).value)][2],Number(matched),1,item[2]);
   root.querySelector('#match-feedback-'+i).textContent=matched?'Correct.':'Correct match: '+item[2];
  });
  root.querySelector('#match-score').textContent=correct+' of '+items.length+' matched correctly.';
 });
 updateMode();
}
