const mockExtracts=[
 {title:'Extract A',area:'Keyboard concerto writing',clip:'era-b',credit:'bachRecording',
 questions:[
  ['Identify the instrument heard throughout this extract.',1,['Harpsichord. It has a clear plucked attack and a relatively quick decay.'],['harpsichord']],
  ['Describe two features of the opening melodic or rhythmic writing.',2,['The music keeps a regular, quick pulse.','Short rhythmic or melodic figures recur.','There is quick movement in the upper register.']],
  ['Explain how one player can give the impression of contrasting musical forces. Refer to two specific features in your answer.',4,['Contrast fuller chords or a more layered texture with lighter passages.','Contrast fuller and thinner registers, or differences in intensity where audible.','Connect a specific combination of those features to the impression of a larger group answering a smaller one.','Identify the performance as solo keyboard and distinguish how the texture suggests a dialogue within the one instrument.']],
  ['Suggest a period and give two reasons from the music to support your answer.',3,['Baroque.','The bright, plucked harpsichord sound is a useful clue in this context.','The regular rhythmic drive or recurring short figures also support the identification.']]
 ]},
 {title:'Extract B',area:'Classical string writing',clip:'era-c',credit:'classicalRecording',
 questions:[
  ['Which instrumental family is most prominent?',1,['Strings. Listen for the sound of bowed notes.'],['strings','bowed strings','string family']],
  ['Describe the opening gesture. Refer to both melodic direction and articulation or rhythm.',3,['The first gesture rises using notes of a broken chord.','It has clearly separated attacks.','A sustained note contrasts with the shorter notes leading to it.']],
  ['Compare the opening with a contrasting phrase heard later. Give two differences and one feature that stays similar.',3,['An accented, strongly unified opening contrasts with lighter material.','Later melodic movement or note lengths differ from the opening arpeggio-like gesture.','The string timbre or clear regular pulse continues. Other accurate evidence from your chosen comparison can be accepted.']],
  ['Explain how the music creates clear musical sentences. Refer to at least two features and the effect of each.',4,['Motivic repetition sets up an expectation the listener can recognise.','Distinct phrase shapes help you hear where ideas begin and end.','Changes in articulation or intensity distinguish one idea from the next.','Cadential gestures punctuate the phrases and give a sense of arrival.']]
 ]},
 {title:'Extract C',area:'An orchestral programme',clip:'era-r',credit:'romanticRecording',
 questions:[
  ['Name the instrumental family carrying the broad river melody when it becomes prominent.',1,['Strings. Listen for violins in the orchestral melody.'],['strings','violins','violin','upper strings','string family']],
  ['Describe the difference between the broad tune and the faster notes around it. Give two observations.',2,['The tune has longer note values and a connected, singing shape.','The accompaniment has shorter, flowing notes that keep moving underneath it.']],
  ['Besides note length, explain two ways orchestration or texture help depict flowing water.',4,['More instrumental layers can suggest the increasing width or force of the river.','A broad string melody above continuously moving figures suggests two kinds of motion happening together.','Changes in register or colour help the listener follow the transition from smaller current to broader river.','Credit another specific audible observation linked to an appropriate effect.']],
  ['Describe how the composer presents the river over the course of the extract. Refer to melody, rhythm, timbre and texture in your answer.',6,['Describe how more active material and a broader melody contrast and interact.','Distinguish shorter accompaniment notes from the longer tune.','Identify at least one instrumental colour with evidence.','Explain how the texture fills or changes.','Link the observations to the sense of a moving river. A developed, connected description merits more credit than a list.']]
 ]},
 {title:'Extract D',area:'Small ensemble and solo traditions',clip:'sitar',credit:'sitarRecording',
 questions:[
  ['Identify the main plucked melody instrument from this historical recording.',1,['Sitar. The recording is of Imdad Khan performing rāga Sohini.'],['sitar','the sitar']],
  ['Describe two details of the melodic delivery, including a feature of articulation or pitch movement.',2,['Listen for clearly articulated plucked attacks with resonance after the attack.','Listen for ornamented movement or bent and connected pitches between clearer points of arrival.']],
  ['Explain why a list of pitches alone would give an incomplete description of rāga. Refer to the way melody is shaped.',3,['A rāga gives a framework for melodic movement.','Characteristic gestures or phrases help establish its identity.','Ornamentation and emphasis affect how those pitches function in performance.']],
  ['Compare the plucked sound in this excerpt with the harpsichord in Extract A. Give one similarity and two differences supported by evidence.',3,['Both have a clearly audible plucked attack.','The sitar can change pitch expressively after the attack.','The harpsichord provides separate keyboard pitches and can sound several together. Accept another correctly described and supported difference.']]
 ]}
];
const alternateMock=[
 [
  ['Does the sound suggest plucked strings, bowed strings, or pipes?',1,['Plucked strings. Each note has a distinct onset and decays after the pluck.'],['plucked','plucked strings']],
  ['Describe two audible features that keep this music moving forward.',2,['A clear pulse continues through the extract.','Groups of short notes or recurring figures sustain motion.']],
  ['Compare a fuller moment with a lighter moment. Explain two differences using musical terms.',4,['Choose two identifiable moments.','Compare texture or number of simultaneous notes.','Compare register, articulation or intensity.','Explain how the differences change the sense of weight.']]
 ],
 [
  ['Are the strings primarily bowed or plucked?',1,['Bowed (arco).'],['bowed','arco','bowed strings']],
  ['Explain two ways the ensemble makes the opening gesture sound unified.',4,['The attacks are closely aligned.','The parts support a shared contour or rhythm.','Firm articulation makes the entries clear.','Support each named feature with an audible observation.']],
  ['Explain how repetition and contrast make the extract easy to follow.',3,['Identify a recognizable repeated idea.','Describe a specific contrast such as lighter articulation or changed register.','Link these to the listener’s sense of musical direction.']]
 ],
 [
  ['Name one family heard in the extract.',1,['Strings or woodwind.'],['strings','woodwind','woodwinds','string','violins']],
  ['Compare the main melody and its accompaniment in terms of rhythm and function.',4,['The melody is broader and more sustained.','The accompaniment uses shorter notes.','The continuing accompaniment creates a sense of movement.','The longer tune gives the passage a clear focus.']],
  ['What makes this a good example of programme music? Give two musical details and link them to the scene.',4,['The music represents a river.','Fluid accompaniment suggests moving water.','The broader tune and developing texture can suggest a widening river.','Use concrete evidence from the extract for each link.']]
 ],
 [
  ['Is the main instrument played by plucking, bowing or blowing?',1,['Plucking.'],['plucked','pluck','plucking']],
  ['Describe a detail of the attack and a detail of the pitch movement.',2,['Distinct plucked onset.','Inflected or ornamented motion between pitches.']],
  ['Identify two differences between the sound of this recording and the string ensemble in Extract B.',4,['A featured plucked melody versus a group of bowed strings.','Flexible pitch inflection versus the coordinated melody of the ensemble.','Support each comparison with the specific sound heard.']]
 ]
];
let mockSet=0;
let activeMock=0;
const mockDrafts=new Map();
function mockPage(){
 return exploreShell('mock','<div class="exam-banner"><p class="eyebrow">Cambridge 0410 · Paper 1 skills</p><h2>Listening practice set</h2><p>Original exercises based on the listening and writing skills in the Cambridge specification. Read the whole extract’s questions before pressing play. Replay when needed and open the marking guide after you have tried each part.</p><div class="row"><a href="#examcoach">Official specimen and coach</a><a href="#practice">Short practice rounds</a></div></div>'+
 '<div class="row mock-tabs" aria-label="Choose extract">'+mockExtracts.map((extract,i)=>'<button class="secondary" data-extract="'+i+'" aria-pressed="'+(i===activeMock)+'">'+extract.title+'</button>').join('')+'</div><div class="row mock-set-controls"><button class="secondary" id="mock-new">New question set</button><a href="#review">Question Bank</a><span id="mock-set-title" class="muted small"></span></div><div id="mock-paper"></div>');
}
function setupMock(){
 const tabs=document.querySelector('.mock-tabs');
 const paper=document.querySelector('#mock-paper');
 function draw(){
  stopExploration();
  const original=mockExtracts[activeMock];
  const extract=mockSet?{...original,questions:alternateMock[activeMock]}:original;
  document.querySelector("#mock-set-title").textContent="Set "+(mockSet+1)+" of 2";
  const max=extract.questions.reduce((sum,q)=>sum+q[1],0);
  paper.innerHTML='<section class="panel mock-sheet"><div class="row mock-heading"><div><p class="eyebrow">'+extract.title+'</p><h2>'+extract.area+'</h2></div><strong>'+max+' marks</strong></div><button id="mock-play">▶ Play extract</button><div id="mock-audio" class="clip-player"></div><p id="mock-status" class="small muted" role="status"></p><details><summary>Recording credit</summary><p>'+listeningLink(extract.credit)+'</p></details>'+
   extract.questions.map(([question,marks,ideas,accepted],i)=>{
    const id='mock-'+mockSet+'-'+activeMock+'-'+i;
    return '<section class="mock-question"><div class="mock-prompt"><label for="'+id+'"><strong>'+String.fromCharCode(97+i)+'.</strong> '+question+'</label><span aria-label="'+marks+' marks">['+marks+']</span></div>'+
     (accepted?'<input id="'+id+'" type="text" class="mock-short" value="'+htmlEscape(mockDrafts.get(id)||'')+'" autocomplete="off"><button class="secondary" data-mark="'+i+'">Check answer</button><p class="feedback" id="result-'+i+'" role="status"></p>':'<p class="small muted">After writing, open the guide and award yourself a mark.</p><textarea id="'+id+'" rows="'+(marks>=4?5:3)+'">'+htmlEscape(mockDrafts.get(id)||'')+'</textarea>')+
     '<details><summary>'+ (accepted?'Reveal answer':'Open marking guide')+'</summary><ul>'+ideas.map(idea=>'<li>'+idea+'</li>').join('')+'</ul>'+
      (!accepted?'<label>My mark <select data-self="'+i+'"><option value="">Choose</option>'+range(marks+1).map(n=>'<option value="'+n+'">'+n+' / '+marks+'</option>').join('')+'</select></label>':'')+'</details></section>';
   }).join('')+'<p class="mock-total" id="mock-total" role="status">Mark each part to calculate your score.</p></section>';
  if(activeMock===2&&!mockSet){
   paper.querySelector('.mock-question:last-of-type details')?.insertAdjacentHTML('beforeend','<p><strong>Model response</strong> A flowing accompaniment continues in shorter notes while the strings bring out a longer, connected tune. The layering lets us hear the small, running motion underneath the broad melodic line. As the orchestra fills out, the change in weight and colour makes the river feel wider and more powerful.</p>');
  }
  const scores=new Map();
  function update(){paper.querySelector('#mock-total').textContent=scores.size===extract.questions.length?
   'Total '+[...scores.values()].reduce((sum,mark)=>sum+mark,0)+' / '+max+' marks.':scores.size+' / '+extract.questions.length+' parts marked.';}
  paper.querySelector('#mock-play').onclick=()=>playRoomAudio(extract.clip,paper.querySelector('#mock-status'),paper.querySelector('#mock-audio'),'Exam listening extract');
  paper.querySelectorAll('textarea, input[type="text"]').forEach(input=>input.oninput=()=>{
   mockDrafts.set(input.id,input.value);
   const part=Number(input.id.split('-').at(-1));
   if(!scores.delete(part))return;
   const feedback=paper.querySelector('#result-'+part);
   if(feedback)feedback.textContent='';
   const manual=paper.querySelector('[data-self="'+part+'"]');
   if(manual)manual.value='';
   update();
  });
  paper.querySelectorAll('[data-mark]').forEach(button=>button.onclick=()=>{
   const i=Number(button.dataset.mark);
   const originalAnswer=paper.querySelector('#mock-'+mockSet+'-'+activeMock+'-'+i).value.trim();
   const answer=originalAnswer.toLowerCase().replace(/[.!?]+$/,'');
   const feedback=paper.querySelector('#result-'+i);
   if(!answer){feedback.textContent='Write your answer first.';return;}
   const [,maxMark,ideas,accepted]=extract.questions[i];
   const score=accepted.includes(answer)?maxMark:0;
   scores.set(i,score);
   recordAttempt('Exam-style listening',extract.questions[i][0],originalAnswer,score,maxMark,ideas.join(' '));
   feedback.textContent=score?'Correct. '+ideas[0]:'Suggested answer: '+ideas[0]+' If your wording is equivalent, use the guide to compare it.';
   update();
  });
  paper.querySelectorAll('[data-self]').forEach(select=>select.onchange=()=>{
   if(select.value==='')scores.delete(Number(select.dataset.self));
   else{
    const i=Number(select.dataset.self),[question,maxMark,ideas]=extract.questions[i];
    const answer=paper.querySelector('#mock-'+mockSet+'-'+activeMock+'-'+i).value.trim();
    if(!answer){select.value='';paper.querySelector('#mock-total').textContent='Write an answer before recording your self-mark.';return;}
    scores.set(i,Number(select.value));
    recordAttempt('Exam-style listening',question,answer,Number(select.value),maxMark,ideas.join(' '),true);
   }
   update();
  });
 }
 document.querySelector("#mock-new").onclick=()=>{mockSet=1-mockSet;draw();};
 tabs.onclick=e=>{
  const button=e.target.closest('[data-extract]');
  if(!button)return;
  activeMock=Number(button.dataset.extract);
  tabs.querySelectorAll('button').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  draw();
 };
 draw();
}
