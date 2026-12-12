const reviewKey='score-room-question-bank-v1';
function readAttempts(){
 try{const rows=JSON.parse(localStorage.getItem(reviewKey));return Array.isArray(rows)?rows:[];}catch{return [];}
}
function recordAttempt(section,question,answer,earned,max,feedback,self=false){
 if(!String(answer).trim())return;
 try{localStorage.setItem(reviewKey,JSON.stringify([{section,question,answer,earned,max,feedback,self,time:Date.now()},...readAttempts()].slice(0,500)));}catch{}
}
function reviewPage(){
 return exploreShell('review','<section class="review-overview" id="review-overview" aria-label="Practice summary"></section><section class="panel review-toolbar"><div class="row"><div><label for="review-search">Find a question</label><input id="review-search" type="search" placeholder="Search topics or questions"></div><div><label for="review-filter">Latest result</label><select id="review-filter"><option value="">All questions</option><option value="missed">Below full marks</option><option value="right">Full marks</option><option value="flagged">Bookmarked</option></select></div><div><label for="review-sort">Sort by</label><select id="review-sort"><option value="recent">Most recent</option><option value="score">Lowest score</option><option value="attempts">Most attempts</option></select></div></div></section><div id="review-attempts"></div>');
}
function setupReview(){
 const filter=document.querySelector('#review-filter'),search=document.querySelector('#review-search'),sort=document.querySelector('#review-sort');
 const root=document.querySelector('#review-attempts');
 const topics=new Map();
 const flagKey=reviewKey+'-bookmarks';
 let flagged=new Set();
 try{flagged=new Set(JSON.parse(localStorage.getItem(flagKey))||[]);}catch{}
 const rows=readAttempts();
 for(const record of rows){
  const key=JSON.stringify([record.section,record.question]);
  if(!topics.has(key))topics.set(key,[]);
  topics.get(key).push(record);
 }
 const cards=Array.from(topics,([key,history])=>{
  const latest=history[0];
  const best=history.reduce((a,b)=>a.earned/a.max>=b.earned/b.max?a:b);
  return {key,history,latest,best};
 });
 const missed=cards.filter(({latest})=>latest.earned<latest.max).length;
 document.querySelector('#review-overview').innerHTML=[
  [cards.length,'Questions practised'],[missed,'Below full marks'],[cards.length-missed,'At full marks'],[rows.length,'Total attempts']
 ].map(([n,label])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join('');
 function draw(){
  const query=search.value.trim().toLowerCase();
  const filtered=cards.filter(({latest:r,key})=>(!filter.value||
   (filter.value==='flagged'?flagged.has(key):filter.value==='right'?r.earned===r.max:r.earned<r.max))&&
   (r.section+' '+r.question).toLowerCase().includes(query));
  if(sort.value==='score')filtered.sort((a,b)=>a.latest.earned/a.latest.max-b.latest.earned/b.latest.max);
  if(sort.value==='attempts')filtered.sort((a,b)=>b.history.length-a.history.length);
  root.innerHTML='<p class="small muted" role="status">'+filtered.length+' of '+cards.length+' questions · Saved in this browser</p>'+
   (filtered.map(({key,history,latest:r,best})=>{
    const i=cards.findIndex(card=>card.key===key);
    const lesson=lessons.find(l=>l.title===r.section);
    const route=lesson?.id||({'Exam-style listening':'mock','Paper 1 coach':'examcoach','Listening challenge':'challenges'})[r.section]||'practice';
    return '<article class="review-card"><header class="review-heading"><div><p class="eyebrow">'+htmlEscape(r.section)+'</p><h2>'+htmlEscape(r.question)+'</h2></div><button class="secondary" type="button" data-bookmark="'+i+'" aria-pressed="'+flagged.has(key)+'">'+(flagged.has(key)?'★ Bookmarked':'☆ Bookmark')+'</button></header>'+
     '<p class="row review-marks"><span class="chip '+(r.earned===r.max?'done':'')+'">Latest '+r.earned+'/'+r.max+'</span><span class="chip">Best '+best.earned+'/'+best.max+'</span><span>'+history.length+' '+(history.length===1?'attempt':'attempts')+'</span><a href="#'+route+'">Return to practice →</a></p>'+
     '<details><summary>Review answers and feedback</summary>'+history.map((attempt,j)=>'<section class="review-history"><p class="small muted"><strong>'+(j===0?'Latest attempt':'Earlier attempt')+' · '+attempt.earned+'/'+attempt.max+'</strong> · '+new Date(attempt.time).toLocaleDateString()+(attempt.self?' · Self-marked':'')+'</p><h3>Your answer</h3><p class="review-answer">'+htmlEscape(attempt.answer)+'</p><h3>Feedback and marking guidance</h3><p class="review-answer">'+htmlEscape(attempt.feedback)+'</p></section>').join('')+'</details></article>';
   }).join('')||'<section class="panel"><p>'+(rows.length?'No questions match those filters.':'Your answers will appear here as you practise.')+'</p><a href="#practice">Go to practice</a> · <a href="#mock">Try exam-style listening</a></section>');
 }
 root.onclick=e=>{
  const button=e.target.closest('[data-bookmark]');
  if(!button)return;
  const key=cards[Number(button.dataset.bookmark)].key;
  if(flagged.has(key))flagged.delete(key);else flagged.add(key);
  try{localStorage.setItem(flagKey,JSON.stringify([...flagged]));}catch{}
  if(filter.value==='flagged'){draw();filter.focus();return;}
  button.setAttribute('aria-pressed',String(flagged.has(key)));
  button.textContent=flagged.has(key)?'★ Bookmarked':'☆ Bookmark';
 };
 filter.onchange=draw;sort.onchange=draw;search.oninput=draw;draw();
}
const alternateQuestions={
melody:`Which scale has the pattern T T S T T T S?|Major|Natural minor|Chromatic|The major scale has semitones between notes 3–4 and 7–8.
What is a short, catchy phrase that makes a pop song memorable?|Hook|Countermelody|Fanfare|A hook is the catchy idea, usually in the chorus.
Which interval is half a semitone, found in maqām?|Quarter-tone|Tone|Augmented second|A quarter-tone lies between the keys of a piano.`,
rhythm:`How many quavers fit into a dotted minim?|Six|Four|Eight|A minim contains four quavers, and the dot adds two more.
How many main beats are normally felt in 9/8?|Three|Nine|Two|9/8 normally groups nine quavers into three dotted-crotchet beats.
In Hindustani music, what is the first and strongest beat of the tāla called?|Sam|Khālī|Gat|Improvised passages aim to land on sam.`,
harmony:`In C major, which chords make a perfect cadence?|G major then C major|C major then G major|G major then A minor|A perfect cadence moves from V to I.
A phrase in G major ends on D major. Which cadence can this be?|Imperfect|Perfect|Interrupted|D is the dominant of G, and an imperfect cadence ends on the dominant.
What is the relative minor of D major?|B minor|D minor|G minor|D major and B minor share two sharps.`,
texture:`One melody is accompanied by chords. Which texture best describes it?|Homophonic|Monophonic|Heterophonic|The parts work together as melody plus accompaniment.
Two groups take turns, answering each other. What is this texture?|Antiphonal|Unison|Polyphonic|Antiphonal music alternates between groups.
What is a continually repeated rhythmic or melodic pattern called?|Ostinato|Cadence|Exposition|An ostinato persists through a passage.`,
expression:`What does a crescendo ask for?|Gradually louder|Gradually quieter|Suddenly loud|Crescendo means growing louder.
Which marking asks for short, detached notes?|Staccato|Legato|Slur|Staccato is shown by a dot over or under the note.
A trill alternates the written note with which note?|The note above|The note below|The octave above|A trill is a rapid alternation with the upper neighbour.`,
sound:`A string player plucks instead of bowing. What marking requests this?|Pizzicato|Arco|Legato|Pizzicato tells a player to pluck the string.
Which instrument of the orquesta típica is a square button accordion?|Bandoneón|Qānūn|Erhu|The bandoneón gives tango its sound.
Which instrument is a two-string bowed fiddle in silk and bamboo music?|Erhu|Pipa|Dizi|The erhu is bowed. The pipa is plucked and the dizi is a flute.`,
form:`Which plan is ternary form?|ABA|AB|ABACA|Ternary form has a contrasting middle section and a return.
In EDM, what is the moment when the full beat and bass suddenly return?|Drop|Breakdown|Build up|The drop is the climax after the build up.
Which Hindustani section is slow and free, with no tabla?|Ālāp|Gat|Jhālā|The ālāp explores the rāga before any pulse or tabla.`,
staff:`Which clef places middle C on the centre line?|Alto clef|Treble clef|Bass clef|The alto clef centres its C clef on the third line.
What is the interval from C to F?|Perfect fourth|Major third|Perfect fifth|C, D, E, F spans four letter names and five semitones.
A B♭ clarinet reads written G. What concert pitch sounds?|F|A|G|A B♭ clarinet sounds a major second below its written pitch.`,
baroque:`In a concerto grosso, what is the small group of soloists called?|Concertino|Ripieno|Ritornello|Concertino names the smaller solo group.
What is the recurring section between contrasting episodes called?|Ritornello|Development|Coda|The ritornello is a recognizable returning section.
What is the role of basso continuo?|Provide a bass line and harmonic support|Play only the main melody|Replace the soloist in every episode|The bass and chordal realization provide a harmonic foundation.`,
classical:`Which notes show an Alberti pattern on a C major triad?|C–G–E–G|C–E–G–E|G–E–C–E|Alberti bass typically uses low–high–middle–high.
What typically happens in the recapitulation of sonata form?|Principal material returns and the tonal contrast is resolved|All themes appear for the first time|The accompaniment is always removed|The recapitulation brings back material in the home-key framework.
Which instruments form a typical string quartet?|Two violins, viola and cello|Violin, viola, cello and double bass|Two violins and two cellos|The standard line-up has two violin parts, a viola part and a cello part.`,
romantic:`What term describes instrumental music that evokes a story or scene?|Programme music|Continuo|Absolute metre|Programme music has an extra-musical subject.
Which is the most useful evidence for describing a growing orchestral texture?|More instrumental layers enter|The composer lived in the nineteenth century|The title is printed above the score|An increase in independent or doubled layers is audible evidence.
Which describes increasingly loud sound?|Crescendo|Rallentando|Diminuendo|Crescendo means gradually louder.`,
words:`Several notes are sung on one syllable. Which term fits?|Melismatic|Syllabic|Strophic|A melisma extends a syllable across multiple notes.
What does strophic form describe?|The same music is used for successive verses|One note per syllable|Music changes continuously with no verse repetition|Strophic refers to repeated verse music.
A melody rises on the word “climb”. What device could this illustrate?|Word-painting|Syncopation|Pedal|The musical motion mirrors the meaning of the word.`,
dance:`Which instrument is strongly associated with tango?|Bandoneón|Tabla|Erhu|The bandoneón is characteristic of many tango ensembles.
In 2–3 son clave, which bar has more strikes?|The second|The first|Neither|The numbers name the order of the two- and three-stroke bars.
What studio process adds a newly recorded part to existing tracks?|Overdubbing|Pizzicato|Modulation|Overdubbing layers a new recording over previously recorded material.`,
ensemble:`Which instrument commonly supplies a drone in Hindustani music?|Tanpura|Tabla|Bansuri|Repeated plucked open strings provide a tonal reference.
What does tāla describe?|A recurring rhythmic cycle|The tuning of a string quartet|An orchestral instrument family|Tāla organizes rhythm into cycles.
In Jiangnan sizhu, what does “bamboo” refer to?|Wind instruments|Bow strings|Metal percussion|Bamboo refers to the materials associated with its winds.`,
screen:`What is a recurring theme associated with a character called?|Leitmotif|Ritornello|Anacrusis|A leitmotif is tied to an idea, character or object.
Characters hear music playing from a radio in the scene. Which term fits?|Diegetic music|Non-diegetic underscore|Contrapuntal texture|The radio music has a source within the story world.
A game adds more instrumental parts as danger increases. Which technique is this?|Vertical layering|Horizontal resequencing|Word-painting|Vertical layering adds or removes simultaneous musical layers.`
};
function chapterAlternates(id){
 return alternateQuestions[id].split('\n').map(row=>{
  const [question,right,wrong1,wrong2,reason]=row.split('|');
  return [question,[right,wrong1,wrong2],0,reason];
 });
}
function newChapterSet(lesson,previous){
 const pool=[...lesson.practice,...chapterAlternates(lesson.id),...(typeof BANK!=='undefined'&&BANK[lesson.id]||[])];
 const excluded=new Set(previous?.map(q=>q[0]));
 const available=pool.filter(q=>!excluded.has(q[0]));
 return shuffle(available).slice(0,3).map(([question,options,right,reason,extra])=>{
  const mixed=shuffle(options);
  return [question,mixed,mixed.indexOf(options[right]),reason,extra];
 });
}
