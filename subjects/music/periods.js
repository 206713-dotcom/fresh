const periodRooms=[
 {id:'baroque',label:'Baroque',years:'c. 1600–1750',venue:'An intimate court chamber',recording:'era-b',credit:'bachRecording',mix:0,instrument:'harpsichord',lesson:'baroque',
 title:'Bach · Italian Concerto in F, BWV 971 · I',intro:'Sit close enough to hear the pluck of the strings. The opening is played by one harpsichordist, yet the contrast between fuller writing and lighter textures evokes a concerto’s change of forces.',
 cues:['First listen. Follow the bright attacks and the way the phrase groups its notes.','Second listen. Listen for changes in density and register that suggest a dialogue.','At the keyboard. Play the bass notes below steadily while a partner invents a short melody above them.'],
 part:'Bass foundation',pattern:['C','G','F','G','C'],midi:[48,43,41,43,48],spacing:.85},
 {id:'classical',label:'Classical',years:'c. 1750–1820',venue:'A Viennese music salon',recording:'era-c',credit:'classicalRecording',mix:1,instrument:'piano',lesson:'classical',
 title:'Mozart · Eine kleine Nachtmusik, K. 525 · I',intro:'Listen from a small room, where phrase endings and changes in articulation stand out. The recording is a string performance. The separate piano-trio simulation demonstrates another Classical texture.',
 cues:['First listen. Hear how the string players make the energetic opening sound like a single gesture.','Second listen. Compare the opening’s decisive shape with the lighter writing later in the extract.','At the keyboard. Play low–high–middle–high twice. Keep it even and soft enough for a melody to sit above it.'],
 part:'Alberti bass',pattern:['C','G','E','G','C','G','E','G'],midi:[48,55,52,55,48,55,52,55],spacing:.4},
 {id:'romantic',label:'Romantic',years:'Nineteenth century',venue:'A large concert hall',recording:'era-r',credit:'romanticRecording',mix:2,instrument:'horn',lesson:'romantic',
 title:'Smetana · Vltava, from Má vlast',intro:'Imagine the perspective shifting from a small current to a broad river. This excerpt starts within the piece, so use changes in melodic breadth, register and orchestral density to follow the scene.',
 cues:['First listen. Pick out the running notes and follow them as the texture fills.','Second listen. Trace the broad river melody through the more active accompaniment.','At the keyboard. Shape this original phrase into one musical breath. Keep the first notes connected and let the final note settle.'],
 part:'Lyrical phrasing',pattern:['E','G','B','C','B','G','E'],midi:[64,67,71,72,71,67,64],spacing:.66}
];
let selectedPeriod=0;
function periodPage(){
 return exploreShell('eras','<div class="row period-tabs" aria-label="Choose a musical period">'+periodRooms.map((room,i)=>'<button class="secondary" data-period="'+i+'" aria-pressed="'+(i===selectedPeriod)+'">'+room.label+'</button>').join('')+'</div><div id="period-room"></div><p class="small muted">The rooms are imagined settings inspired by each period. The performance recordings and the original play-along exercises are identified separately.</p>');
}
function setupPeriods(){
 const root=document.querySelector('#period-room');
 const tabs=document.querySelector('.period-tabs');
 function draw(){
  stopExploration();stopSound();
  const room=periodRooms[selectedPeriod];
  root.innerHTML='<section class="period-scene scene-'+room.id+'"><div><p class="eyebrow">'+room.years+'</p><h2>'+room.venue+'</h2><p>'+room.intro+'</p></div></section>'+
   '<div class="period-workbench"><section class="panel"><p class="eyebrow">Listen from the room</p><h2>'+room.title+'</h2><button id="period-play">▶ Play the performance</button><div class="clip-player" id="period-audio"></div><p id="period-status" class="small muted" role="status"></p><ol class="listening-guide">'+room.cues.map(cue=>'<li>'+cue+'</li>').join('')+'</ol><p class="small">'+listeningLink(room.credit)+'</p></section>'+
   '<section class="panel"><p class="eyebrow">Try the playing technique</p><h2>'+room.part+'</h2><p>Play the example, then tap the individual notes or try the pattern on your instrument.</p>'+
   '<div class="row period-keys">'+room.pattern.map((note,i)=>'<button type="button" class="secondary" data-period-note="'+i+'" aria-label="Play '+note+', note '+(i+1)+'">'+note+'</button>').join('')+'</div>'+
   '<div class="row"><button id="period-pattern">▶ Hear the pattern</button><button class="secondary" id="period-stop">Stop audio</button></div><p id="audio-status" class="small muted" role="status"></p>'+
   '<div class="period-links"><a href="#ensembles" id="period-mix">Open this era’s ensemble mix</a><a href="#instruments" id="period-instrument">Inspect the '+instruments[room.instrument][0].toLowerCase()+'</a><a href="#'+room.lesson+'">Read the chapter</a></div></section></div>';
  const status=root.querySelector('#period-status');
  const player=root.querySelector('#period-audio');
  root.querySelector('#period-play').onclick=()=>{stopSound();playRoomAudio(room.recording,status,player,room.title);};
  root.querySelector('#period-pattern').onclick=()=>{stopExploration();status.textContent='';play(room.midi.map(note=>[note]),room.spacing);};
  root.querySelector('#period-stop').onclick=()=>{stopExploration();stopSound();status.textContent='Playback stopped.';root.querySelector('#audio-status').textContent='';};
  root.querySelectorAll('[data-period-note]').forEach(button=>button.onclick=()=>{
   stopExploration();status.textContent='';play([[room.midi[Number(button.dataset.periodNote)]]],1.6);
  });
  root.querySelector('#period-mix').onclick=()=>{selectedRoom=room.mix;};
  root.querySelector('#period-instrument').onclick=()=>{selectedInstrument=room.instrument;};
 }
 tabs.onclick=e=>{
  const button=e.target.closest('[data-period]');
  if(!button)return;
  selectedPeriod=Number(button.dataset.period);
  tabs.querySelectorAll('button').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  draw();
 };
 draw();
}
