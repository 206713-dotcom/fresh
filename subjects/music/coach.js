const clipQuestions=[
 ['era-b','Baroque','Bach’s Italian Concerto, BWV 971, opens with bright plucked harpsichord sound and energetic repeated figures. Listen for alternation between fuller and lighter writing on the solo harpsichord.','bachRecording'],
 ['era-c','Classical','Mozart’s Eine kleine Nachtmusik opens with a clear, unified string gesture, then moves into contrasting phrases with strong cadential articulation. Name the actual contrast you hear.','classicalRecording'],
 ['era-r','Romantic','Smetana’s Vltava uses a broad, flowing melody and changing orchestral layers to depict the river. Describe a musical clue as well as the programme connection.','romanticRecording'],
 ['mix-z','Chinese sizhu','The upper lines trace a related contour with rhythmic variants, illustrating heterophony. The flute and plucked-string combination points toward silk and bamboo.','china'],
 ['mix-i','Hindustani','A plucked melody is supported by a recurring drone and a drum layer. In an actual performance you can describe the tāla only if you hear the cycle.','india'],
 ['mix-a','Arab takht','The plucked and blown melodic roles and the light frame-drum role sketch a takht grouping. The model uses simplified pitches and rhythm.','arab'],
 ['mix-t','Tango','The reedy bellows-style lead, violin and marked bass give clues to a tango ensemble. The simulated reed sound approximates a bandoneón.','band']
];
const timbreQuestions=[
 ['harpsichord',['Piano','Pipe organ','Harpsichord'],'Listen for the bright, plucked attack and quick decay. An organ tone can be sustained by continuing the airflow.'],
 ['violin',['Trumpet','Violin','Classical guitar'],'Listen to the sustained bowed notes and compare their attacks and releases with a plucked guitar.'],
 ['triangle',['Timpani','Triangle','Cymbals'],'Listen for the narrow, high metallic ring rather than a broad wash or a low pitched drum sound.'],
 ['cello',['Cello','Flute','Harpsichord'],'A sustained low string tone with bow-like attack points to the cello among these choices.'],
 ['flute',['Flute','Trumpet','Classical guitar'],'Listen for the relatively smooth, airy sustained tone and the lack of a brassy or plucked attack.'],
 ['oboe',['Oboe','Cello','Triangle'],'The oboe has a focused reed tone. Learn its real colour and articulation in the instrument demonstration.'],
 ['trumpet',['Clarinet','Classical guitar','Trumpet'],'The bright, projecting brass tone is the strongest clue.'],
 ['timpani',['Triangle','Timpani','Violin'],'A low drum resonance has a discernible pitch in this example.'],
 ['guitar',['Classical guitar','Saxophone','Trombone'],'Listen for the pluck followed by the sound dying away.'],
 ['sax',['Flute','Alto saxophone','Triangle'],'The single-reed saxophone sustains a reedy tone with quite a different attack from the other choices.']
];
function challengePage(){
 return exploreShell('challenges','<div class="row gallery-controls"><label for="challenge-mode">Challenge</label><select id="challenge-mode"><option value="timbre">Mystery instrument</option><option value="era">Which era?</option><option value="style">Which tradition?</option><option value="recordings">Real recording close listening</option></select><button id="challenge-new" class="secondary">New question set</button><a href="#review">Question Bank</a></div><section id="challenge-content"></section>');
}
const authenticQuestions=[
 ['spring','Listen to the first bird episode in the guide. Which feature best supports the programme?',['Trills and quick violin figures','A brass chorale','A steady drum-machine loop'],0,'Quick flourishes and trills imitate bird calls. Compare with the returning orchestral ritornello.'],
 ['mozart','Find the Mozart performance and listen from the beginning of the movement. Which describes the opening plan?',['Two fast dances','A slow introduction before the faster main section','A free tabla solo'],1,'The Largo introduction precedes the Allegro moderato. Listen for how the piano and winds take turns.'],
 ['river','Listen from the beginning of the performance. What do the opening woodwind figures depict?',['The river’s sources','A village wedding dance','The rapids'],0,'The rippling figures evoke two springs, before the broad river theme emerges.'],
 ['china','Listen to the first sizhu recording. Which texture should you listen for?',['A single unaccompanied melody','Separate ornaments around a shared tune','A brass chorale'],1,'Sizhu musicians can decorate the same underlying melody concurrently, producing heterophony.'],
 ['india','In the Smithsonian Folkways recording of Desh, which instrument supplies a drone?',['Tabla','Sitar','Tanpura'],2,'The tanpura supplies the drone while sitar carries the melody and tabla provides rhythmic accompaniment.']
];
function setupChallenges(){
 const mode=document.querySelector('#challenge-mode');
 const root=document.querySelector('#challenge-content');
 let deck,index,score,answered;
 function current(){
  if(mode.value==='timbre'){
   const [id,choices,reason]=deck[index];
   return [id,'Which instrument do you hear?',choices,choices.indexOf(instruments[id][0]),reason,instruments[id][4]];
  }
  if(mode.value==='recordings'){
   const [link,question,choices,right,reason]=deck[index];
   return ['',question,choices,right,reason,link];
  }
  const [id,answer,reason,link]=deck[index];
  const choices=mode.value==='era'?['Baroque','Classical','Romantic']:['Chinese sizhu','Hindustani','Arab takht','Tango'];
  return [id,mode.value==='era'?'Which era does this recording come from?':'Which tradition does this study clip model?',choices,choices.indexOf(answer),reason,link];
 }
 function draw(){
  if(index===deck.length){
   root.innerHTML='<div class="panel challenge-panel"><h2 tabindex="-1">Score '+score+' / '+deck.length+'</h2><button data-restart>Try a shuffled round</button></div>';return;
  }
  const [id,question,choices,,,link]=current();
  root.innerHTML='<div class="panel challenge-panel"><p class="eyebrow">'+(index+1)+' / '+deck.length+' · '+(id?(mode.value==='era'?'Real recording':'Listening clip'):'Real recording')+'</p><h2 tabindex="-1">'+question+'</h2>'+
   (id?'<button id="mystery-play">▶ Play clip</button><p id="mystery-status" role="status" class="small muted"></p><div class="clip-player"></div>':'<p>'+listeningLink(link)+'</p>')+
   '<div class="answers" aria-label="Choose an answer">'+choices.map((choice,i)=>'<button data-answer="'+i+'" aria-pressed="false">'+choice+'</button>').join('')+'</div>'+
   (mode.value==='timbre'?'':'<label for="listening-evidence">What did you hear? Mention a specific musical feature.</label><textarea id="listening-evidence" placeholder="For example, describe an instrument, rhythmic pattern or texture."></textarea>')+
   '<div id="mystery-feedback" class="feedback" aria-live="polite"></div><button data-next disabled>'+(index+1===deck.length?'See score':'Next clip')+'</button></div>';
  if(id)root.querySelector('#mystery-play').onclick=()=>playRoomAudio(id,root.querySelector('#mystery-status'),root.querySelector('.clip-player'),'Mystery recording');
 }
 function start(){
  stopExploration();index=0;score=0;answered=false;
  deck=shuffle(({timbre:timbreQuestions,era:clipQuestions.slice(0,3),style:clipQuestions.slice(3),recordings:authenticQuestions})[mode.value]);
  draw();
 }
 mode.onchange=start;
 document.querySelector("#challenge-new").onclick=start;
 root.onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  if(button.hasAttribute('data-answer')&&!answered){
   answered=true;
   const [clip,prompt,choices,right,reason,link]=current();
   const correct=Number(button.dataset.answer)===right;
   const evidence=root.querySelector('#listening-evidence')?.value.trim();
   recordAttempt('Listening challenge',prompt+(clip?' · '+choices[right]:''),choices[Number(button.dataset.answer)]+(evidence?' — '+evidence:''),Number(correct),1,choices[right]+'. '+reason);
   score+=Number(correct);button.setAttribute('aria-pressed','true');
   root.querySelector('#mystery-feedback').innerHTML='<strong>'+(correct?'Correct.':'Correct answer: '+choices[right]+'.')+'</strong> '+reason+'<p class="small">'+listeningLink(link)+'</p>';
   root.querySelector('[data-next]').disabled=false;
  }
  if(button.hasAttribute('data-restart'))start();
  if(button.hasAttribute('data-next')){stopExploration();index++;answered=false;draw();root.querySelector('h2').focus();}
 };
 start();
}
const camAudio='https://learning.cambridgeinternational.org/classroom/course/section.php?id=43547';
const camMark='https://www.cambridgeinternational.org/Images/696474-2026-specimen-paper-1-mark-scheme.pdf';
const coachQuestions=[
 ['6','Music and words','What tempo in BPM does Cambridge credit in Question 6?',['96 BPM','128 BPM','160 BPM'],1,'128 BPM is the credited result. Tap the main pulse and count beats over a fixed time window if you are estimating by ear.'],
 ['12(a)','Stage and screen','Which family plays the theme asked about in Question 12(a)?',['Woodwind','Brass','Strings'],1,'Brass is the credited family. In a family-identification question, naming the right family earns the mark.'],
 ['16','Classical','Which articulation is credited for the passage specified in Question 16?',['Tenuto','Slurred','Staccato'],2,'The notes in the referenced passage are detached. Look for dots above or below the notes and compare the played note lengths.'],
 ['18','Classical','Which device is credited for the bars specified in Question 18?',['Repetition','Ascending sequence','Imitation'],0,'Cambridge credits repetition. Sequence requires the pattern to be restated at a different pitch level.'],
 ['19','Score reading','What is the full interval name for the bracket in Question 19?',['Minor sixth','Major sixth','Major seventh'],1,'Cambridge awards one mark for sixth and the quality mark only if the interval number is correct. Count letter names inclusively before checking semitones.'],
 ['22(a)','Dance','Which instrument is credited in Question 22(a)?',['Piano accordion','Bandoneón','Concert flute'],1,'Cambridge specifies bandoneón. Use the course’s tango recordings to recognise the distinction from a generic accordion answer.'],
 ['24','Small ensemble','Which melody instrument is credited in Question 24?',['Sitar','Sarod','Tanpura'],1,'Cambridge credits sarod. Compare authentic sarod and sitar examples from the Hindustani instrument source.'],
 ['28','Baroque','Which combination gives both credited answers for Question 28?',['Oboe and episode','Flute and coda','Violin and ritornello'],0,'The credited solo instrument is oboe, and the structural term is episode. Cambridge marks the two subparts separately.']
];
const writingPrompts=[
 ['15 · 3 marks','Open Cambridge Question 15, listen and compare the two indicated passages.',
  ['The earlier melody returns.','It is an octave lower.','The violin takes the melody.','The flute answers imitatively.','The bass remains unchanged.'],
  'The melody returns an octave lower in the violin. The flute adds an imitative answer.'],
 ['22(b) · 2 marks','Use Cambridge Question 22(b). Explain how the instrument you identified makes its sound.',
  ['It has button controls.','There are keyboards at both ends.','Moving the bellows forces air through the instrument.','The air makes free reeds vibrate.'],
  'The player works the bellows to push air through free reeds. Buttons select the notes.'],
 ['25 · 9 marks','Use the three sections in Cambridge Question 25. Name each section and describe the roles of pulse, drone and the tabla.',
  ['Ālāp: free-time exploration of the rāga, with melody and drone.','Jōr: a clear pulse emerges while the tabla is still absent.','Gat: a composed instrumental theme, with metre and the tabla articulating the tāla.'],
  'Give the name and two distinct credited observations for each part. Use the official mark scheme for the maximum marks and alternate wording.'],
 ['31 · 6 marks','Open Cambridge Question 31. Describe the sound, the build-up and what changes when the drop arrives.',
  ['Identify a synthesised lead and repetition.','Describe rising pitch in the sampled voice or synth riser.','Describe increasing drum subdivision.','Explain how the drop restores the printed idea and adds a bass note on each beat.'],
  'A repeated synth motif is joined by drums. The drum strokes shorten and rising layers build tension. At the drop the motif returns with a steady bass note on each beat. Cambridge marks the description as a whole.']
];
function examCoachPage(){
 return exploreShell('examcoach','<section class="panel"><h2>Cambridge 0410 · 2026 specimen</h2><p>Open the paper and play the corresponding extract. The numbered checks below cover selected skills from this paper. Use the complete printed questions and insert where required.</p><div class="row">'+
 ext(sources.specimen[1],'Question paper')+ext(camAudio,'Official audio')+ext(sources.papers[1],'Past papers and specimen materials')+ext(camMark,'Official mark scheme')+'</div></section>'+
 '<div class="coach-tabs row"><button data-coach="check" aria-pressed="true">Quick checks</button><button class="secondary" data-coach="write" aria-pressed="false">Written answers</button><a class="button secondary" href="#mock">Try a longer listening set</a><button class="secondary" id="coach-new">New question set</button><a href="#review">Question Bank</a></div><div id="coach-content"></div>');
}
function setupExamCoach(){
 const root=document.querySelector('#coach-content');
 const tabs=document.querySelector('.coach-tabs');
 let coachMode='check',coachSet=0;
 function draw(mode){
  if(mode==='write'){
   root.innerHTML=writingPrompts.slice(coachSet*2,coachSet*2+2).map(([id,prompt,points,model],i)=>'<section class="panel coach-question"><h3>Question '+id+'</h3><p>'+prompt+'</p><label for="coach-write-'+i+'">Your draft</label><textarea id="coach-write-'+i+'"></textarea><details><summary>Compare with the marking points</summary><p><strong>Model response</strong> '+model+'</p><fieldset><legend>Tick the ideas you conveyed</legend>'+points.map(point=>'<label class="coach-tick"><input type="checkbox"> '+point+'</label>').join('')+'</fieldset><p class="small muted">Use this checklist for feedback, then apply the official mark scheme to award your marks.</p><label>My mark <select data-coach-grade="'+i+'"><option value="">Choose</option>'+range(Number(id.match(/(\d+) marks/)[1])+1).map(n=>'<option value="'+n+'">'+n+'</option>').join('')+'</select></label><p role="status" id="coach-mark-status-'+i+'"></p></details></section>').join('');
   return;
  }
  root.innerHTML=coachQuestions.slice(coachSet*4,coachSet*4+4).map(([number,topic,question,choices],i)=>'<section class="panel coach-question"><p class="eyebrow">Question '+number+' · '+topic+'</p><h3>'+question+'</h3><div class="answers">'+choices.map((choice,j)=>'<button data-check="'+i+'" data-choice="'+j+'" aria-pressed="false">'+choice+'</button>').join('')+'</div><div id="coach-feedback-'+i+'" class="feedback" aria-live="polite"></div></section>').join('');
 }
 tabs.onclick=e=>{
  if(!e.target.dataset.coach)return;
  tabs.querySelectorAll('button').forEach(button=>{button.classList.toggle('secondary',button!==e.target);button.setAttribute('aria-pressed',String(button===e.target));});
  coachMode=e.target.dataset.coach;
  draw(coachMode);
 };
 document.querySelector('#coach-new').onclick=()=>{coachSet=1-coachSet;draw(coachMode);};
 root.onchange=e=>{
  const select=e.target.closest('[data-coach-grade]');
  if(!select||select.value==='')return;
  const i=Number(select.dataset.coachGrade);
  const [id,prompt,points,model]=writingPrompts[coachSet*2+i];
  const response=root.querySelector('#coach-write-'+i).value.trim();
  const status=root.querySelector('#coach-mark-status-'+i);
  if(!response){select.value='';status.textContent='Write an answer before recording your self-mark.';return;}
  recordAttempt('Paper 1 coach',prompt,response,Number(select.value),Number(id.match(/(\d+) marks/)[1]),[model,...points].join(' '),true);
  status.textContent='Saved to your Question Bank.';
 };
 root.onclick=e=>{
  const button=e.target.closest('[data-check]');
  if(!button)return;
  const [,,prompt,choices,correct,reason]=coachQuestions[coachSet*4+Number(button.dataset.check)];
  recordAttempt("Paper 1 coach",prompt,choices[Number(button.dataset.choice)],Number(Number(button.dataset.choice)===correct),1,choices[correct]+". "+reason);
  button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  root.querySelector('#coach-feedback-'+button.dataset.check).textContent=(Number(button.dataset.choice)===correct?'Correct. ':'Correct answer: '+choices[correct]+'. ')+reason;
 };
 draw('check');
}
