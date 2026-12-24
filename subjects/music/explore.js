const explorePages={
 review:['My Question Bank','Find past answers, compare feedback and revisit missed marks.'],
 explore:['Explore','Choose a room and listen, compare or play.'],
 eras:['Period rooms','Step into three musical settings, listen from the room and try a playing technique.'],
 mock:['Exam-style listening','Work through longer listening questions with marks, answer space and a marking guide.'],
 instruments:['Instrument gallery','Find each part on a labelled drawing, turn the 3D model and compare timbres.'],
 ensembles:['Ensemble studio','Mix the parts yourself. Isolate one instrument, then hear how the parts work together.'],
 challenges:['Listening challenges','Identify a timbre, place a piece in an era and explain the evidence you heard.'],
 examcoach:['Paper 1 coach','Use Cambridge’s specimen materials alongside original drills and guided marking.'],
 repertoire:['Sheet music library','Find sheet music and shortlist solo and ensemble repertoire for Component 2.']
};
const roomCards=[
 ['eras','♬','Baroque · Classical · Romantic'],
 ['mock','✎','Four extracts · 43 marks'],
 ['instruments','♬','37 instruments · Rotatable models'],
 ['ensembles','◉','7 mixes · Solo, mute and balance parts'],
 ['challenges','◈','Mystery timbres · Era and style'],
 ['examcoach','✦','Official specimen · Worked feedback'],
 ['repertoire','▤','Grades 1–6 · Solo and ensemble scores']
];
let exploreAudio;
let mixerStop;
let playbackRevision=0;
let selectedInstrument='violin';
let selectedRoom=0;
function stopExploration(){
 playbackRevision++;
 if(exploreAudio){exploreAudio.pause();exploreAudio=null;}
 if(mixerStop){mixerStop();mixerStop=null;}
}
function ext(url,label){
 return '<a href="'+htmlEscape(url)+'" target="_blank" rel="noopener">'+htmlEscape(label)+'</a>';
}
function listeningLink(key){
 const [label,url]=listeningLinks[key];
 return ext(url,label);
}
function explorationHome(){
 return '<section class="explore-hero"><div><p class="eyebrow">Score Room · Interactive studios</p><h1>Explore by ear.</h1><p>Turn a harpsichord around, take apart an ensemble mix, and test how much you can hear in an unfamiliar extract.</p><a class="button" href="#eras">Visit the period rooms</a></div>'+
 '<div class="explore-orbit" aria-hidden="true"><span></span><span></span><span></span><strong>𝄞</strong></div></section><div class="room-grid">'+roomCards.map(([id,icon,meta])=>
 '<a class="room-card" href="#'+id+'"><span class="room-icon" aria-hidden="true">'+icon+'</span><span class="eyebrow">'+meta+'</span><h2>'+explorePages[id][0]+'</h2><p>'+explorePages[id][1]+'</p></a>').join('')+
 '<a class="room-card" href="#lab"><span class="room-icon" aria-hidden="true">♪</span><span class="eyebrow">Pitch · Rhythm · Harmony</span><h2>Listening lab</h2><p>Practise notation, scales, cadences, metre and clave.</p></a></div>';
}
function exploreShell(id,content){
 return '<article class="explore-inner"><a href="#explore" class="small">Explore all rooms</a><p class="eyebrow">Score Room · Interactive studios</p><h1>'+explorePages[id][0]+'</h1><p class="lede">'+explorePages[id][1]+'</p>'+content+'</article>';
}
function instrumentPage(){
 const families=[...new Set(Object.values(instruments).map(i=>i[1]))];
 return exploreShell('instruments','<div class="gallery-controls row"><label for="instrument-family">Family or tradition</label><select id="instrument-family"><option value="">All instruments</option>'+families.map(f=>'<option>'+f+'</option>').join('')+
 '</select><label for="instrument-search">Search</label><input type="search" id="instrument-search" placeholder="e.g. erhu"></div>'+
 '<div class="gallery-layout"><div class="instrument-list" aria-label="Instruments" id="instrument-list"></div><div id="instrument-detail"></div></div><p class="small muted">Each demo is marked as a real recording, recorded notes, or a sampled approximation. The linked demonstrations let you hear the instrument in context. '+ext('audio/credits.txt','Sample credits')+'</p>');
}
function playRoomAudio(id,status,container,label){
 stopExploration();
 const version=playbackRevision;
 const player=new Audio('https://junyi-chai.github.io/fresh-media/subjects/music/audio/'+id+'.mp3');
 if(container){
  player.controls=true;
  player.setAttribute('aria-label',label||'Audio example');
  container.replaceChildren(player);
 }
 exploreAudio=player;
 player.addEventListener('ended',()=>{if(version===playbackRevision)status.textContent='Example finished.';});
 player.play().then(()=>{if(version===playbackRevision)status.textContent='Playing example…';}).catch(()=>{
  if(version===playbackRevision)status.textContent='Playback could not start. Try playing the example again.';
 });
}
function setupInstruments(){
 const buttons=document.querySelector('#instrument-list');
 const details=document.querySelector('#instrument-detail');
 const family=document.querySelector('#instrument-family');
 const query=document.querySelector('#instrument-search');
 function drawDetail(){
  stopExploration();
  const [name,group,parts,description,link,model]=instruments[selectedInstrument];
  const recording=galleryRecordings[selectedInstrument];
  const scan=instrumentScans[selectedInstrument];
  const reference=selectedInstrument==='violin';
  const backdrop=group==='Hindustani'||group==='Chinese sizhu'?3:model==='keyboard'?0:2;
  const collection=constructionReferences[selectedInstrument];
  const type=galleryReferenceOnly.has(selectedInstrument)?'Collection reference':recording==='iowa'?'Recorded instrument notes':recording?'Real performance excerpt':'Sampled approximation';
  const modelHtml='<section class="gallery-model gallery-backdrop-'+backdrop+'"><div class="viewer-label"><strong>'+name+'</strong><span>Drag to orbit · Arrow keys also work</span></div><canvas width="880" height="450" tabindex="0" aria-label="'+name+' model. Use arrow keys to rotate."></canvas><div class="row model-tools"><button data-view="turn">Rotate</button><button data-view="tilt">Tilt</button><button data-view="zoom">Zoom</button><button data-view="reset">Reset view</button></div></section>';
  // the drawn atlas picture comes first when there is one; the 3D model opens on request
  const drawn=typeof atlasCard==='function'&&atlasCard(selectedInstrument,name,group);
  details.innerHTML=(drawn||modelHtml)+
   (scan?'<section class="panel specimen-box"><div class="row"><button class="secondary" data-specimen="scan">View detailed 3D specimen</button>'+(reference?'<button class="secondary" data-specimen="photo">View reference photo</button>':'')+'</div><div id="specimen-view"></div><p class="small">'+ext(scan[2],scan[1])+'</p></section>':'')+
   '<section class="panel instrument-caption"><p class="eyebrow">'+group+' · '+type+'</p><h2>'+name+'</h2><p>'+description+'</p><p class="small"><strong>Look for</strong> '+parts+'</p><div class="row">'+(galleryReferenceOnly.has(selectedInstrument)?'':'<button id="instrument-play">▶ Hear '+name.toLowerCase()+'</button>')+listeningLink(link)+'</div><div class="clip-player"></div><p class="small muted room-status" role="status"></p>'+(recording?'<p class="small">'+listeningLink(recording)+'</p>':'')+(collection?'<p class="small">'+ext(collection[1],collection[0])+'</p>':'')+'</section>';
  if(drawn){
   const open=details.querySelector('[data-model3d]');
   if(open)open.onclick=()=>{details.querySelector('.atlas-card').outerHTML=modelHtml;mountModel(details.querySelector('canvas'),model);};
  }else mountModel(details.querySelector('canvas'),model);
  if(reference){
   details.querySelector('#specimen-view').innerHTML='<figure><img src="images/violin-reference.webp" alt="Wooden violin and bow viewed at an angle"><figcaption>Violin reference photograph</figcaption></figure>';
  }
  const playControl=details.querySelector('#instrument-play');
  if(playControl)playControl.onclick=()=>playRoomAudio(selectedInstrument,details.querySelector('.room-status'),details.querySelector('.clip-player'),name+' audio');
  details.querySelectorAll('[data-specimen]').forEach(button=>button.onclick=()=>{
   const target=details.querySelector('#specimen-view');
   if(button.dataset.specimen==='photo'){
    target.innerHTML='<figure><img src="images/violin-reference.webp" alt="Reference photograph of a wooden violin and bow viewed from an angle"><figcaption>Your violin reference</figcaption></figure>';
   }else{
    target.innerHTML='<iframe title="'+htmlEscape(scan[1])+'" src="https://sketchfab.com/models/'+scan[0]+'/embed" loading="lazy" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe><p class="small">Drag to rotate in the viewer. '+ext(scan[2],'Open the model at its source')+'</p>';
   }
  });
 }
 function filter(){
  const available=Object.entries(instruments).filter(([,v])=>(!family.value||v[1]===family.value)&&v.slice(0,4).join(' ').toLowerCase().includes(query.value.trim().toLowerCase()));
  if(!available.length){
   buttons.innerHTML='<p>No instruments match.</p>';
   details.innerHTML='';stopExploration();return;
  }
  if(!available.some(([id])=>id===selectedInstrument))selectedInstrument=available[0][0];
  buttons.innerHTML=available.map(([id,v])=>'<button class="secondary" data-instrument="'+id+'" aria-pressed="'+(id===selectedInstrument)+'">'+v[0]+'</button>').join('');
  drawDetail();
 }
 buttons.onclick=e=>{
  const button=e.target.closest('[data-instrument]');
  if(!button)return;
  selectedInstrument=button.dataset.instrument;
  buttons.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
  drawDetail();
 };
 family.onchange=filter;query.oninput=filter;filter();
}
function ensemblePage(){
 return exploreShell('ensembles','<div class="row gallery-controls"><label for="room-select">Choose the ensemble</label><select id="room-select">'+rooms.map((r,i)=>'<option value="'+i+'" '+(i===selectedRoom?'selected':'')+'>'+r[1]+'</option>').join('')+'</select></div><section id="mix-room"></section>');
}
let mixerContext;
const stemBuffers=new Map();
async function loadStem(id){
 if(!stemBuffers.has(id)){
  const pending=fetch('https://junyi-chai.github.io/fresh-media/subjects/music/audio/'+id+'.mp3').then(response=>{
   if(!response.ok)throw Error('Audio unavailable');
   return response.arrayBuffer();
  }).then(data=>mixerContext.decodeAudioData(data)).catch(error=>{stemBuffers.delete(id);throw error;});
  stemBuffers.set(id,pending);
 }
 return stemBuffers.get(id);
}
const roomResponses=new Map();
function mixerRoomResponse(space){
 if(roomResponses.has(space))return roomResponses.get(space);
 const hall=space==='hall',seconds=hall?2.3:.75,rate=mixerContext.sampleRate;
 const impulse=mixerContext.createBuffer(2,Math.round(rate*seconds),rate);
 let seed=hall?1874:1750;
 for(let channel=0;channel<2;channel++){
  const data=impulse.getChannelData(channel);
  const reflections=hall?[.031,.049,.073,.11,.148]:[.012,.024,.039,.058,.081];
  reflections.forEach((time,i)=>{
   data[Math.round((time+channel*.003)*rate)]=(.55/(i+1))*(i%2?-.8:1);
  });
  for(let i=Math.round(rate*.04);i<data.length;i++){
   seed=(1664525*seed+1013904223)>>>0;
   const noise=(seed/4294967296-.5)*.064;
   data[i]+=noise*Math.exp(-6*i/data.length);
  }
 }
 roomResponses.set(space,impulse);
 return impulse;
}
function setupEnsembles(){
 const selector=document.querySelector('#room-select');
 const root=document.querySelector('#mix-room');
 function draw(){
  stopExploration();
  const [prefix,title,area,instruction,ids,link]=rooms[selectedRoom];
  root.innerHTML='<div class="mix-stage mix-scene-'+prefix+'"><div><p class="eyebrow">'+area+'</p><h2>'+title+'</h2><p>'+instruction+'</p><div class="row"><button id="mix-play">▶ Play ensemble</button><button class="secondary" id="mix-stop">Stop</button></div><p class="small" id="mix-status" role="status"></p></div><div class="stage-rings" aria-hidden="true">♫</div></div>'+
   '<div class="stage-seats" aria-label="Instrument positions in this mix">'+ids.map((id,i)=>'<button class="secondary" data-seat="'+i+'" aria-pressed="false" aria-label="Solo '+instruments[id][0]+'"><span aria-hidden="true">♪</span>'+instruments[id][0]+'</button>').join('')+'</div>'+
   '<div class="mix-tracks">'+ids.map((id,i)=>'<div class="panel"><h3>'+instruments[id][0]+'</h3><label class="mix-volume">Volume <input type="range" min="0" max="100" value="70" data-volume="'+i+'"></label><div class="row"><button class="secondary" data-mute="'+i+'" aria-pressed="false">Mute</button><button class="secondary" data-solo="'+i+'" aria-pressed="false">Solo</button></div></div>').join('')+'</div>'+
   '<p>Continue with a real performance or demonstration. '+listeningLink(link)+'</p><p class="small muted">Original study arrangements. Some orchestral parts use recorded instrument notes. The world-music rooms illustrate ensemble roles with simplified parts.</p>';
  const status=root.querySelector('#mix-status');
  const scene=root.querySelector('.mix-stage');
  scene.firstElementChild.insertAdjacentHTML('beforeend','<label class="mix-space">Acoustic perspective <select id="mix-space"><option value="close">Close microphone</option><option value="chamber">Small chamber</option><option value="hall">Large hall</option></select></label><p class="small">Room reflections are simulated. Compare the same mix with different acoustics.</p>');
  const space=root.querySelector('#mix-space');
  space.value=prefix==='r'?'hall':['b','c'].includes(prefix)?'chamber':'close';
  let activeSpace;
  space.onchange=()=>activeSpace?.();
  const stagePan={violin:-.60,viola:-.19,cello:.51,bass:.68,harpsichord:.26,piano:.29,flute:-.34,oboe:-.08,clarinet:.24,horn:-.42,trumpet:.45,timpani:.63};
  const tracks=ids.map((id,i)=>({mute:false,solo:false,volume:.7,gain:null,pan:stagePan[id]??(i/(ids.length-1)-.5)*1.1}));
  const seatLabels=['Left of centre','Centre','Right of centre'];
  root.querySelectorAll('[data-seat]').forEach((button,i)=>{
   const pan=tracks[i].pan;
   const label=seatLabels[pan<-.15?0:pan>.15?2:1];
   button.insertAdjacentHTML('beforeend','<small>'+label+'</small>');
  });
  const referenceAudio={b:['era-b','Bach · Italian Concerto'],c:['era-c','Mozart · Eine kleine Nachtmusik'],r:['era-r','Smetana · Vltava']}[prefix];
  if(referenceAudio){
   root.insertAdjacentHTML('beforeend','<section class="panel mix-reference"><h3>Compare with a real performance</h3><p>Listen for the balance, articulation and phrasing in a recording from this period.</p><button class="secondary" id="mix-reference-play">▶ '+referenceAudio[1]+'</button><div class="clip-player"></div><p role="status" class="small"></p></section>');
   const comparison=root.querySelector('.mix-reference');
   comparison.querySelector('button').onclick=()=>{
    status.textContent='';
    playRoomAudio(referenceAudio[0],comparison.querySelector('[role="status"]'),comparison.querySelector('.clip-player'),referenceAudio[1]);
   };
  }
  function adjust(){
   const anySolo=tracks.some(t=>t.solo);
   tracks.forEach(track=>{
    const value=(track.mute||(anySolo&&!track.solo))?0:track.volume/Math.sqrt(tracks.length);
    if(track.gain)track.gain.gain.setTargetAtTime(value,mixerContext.currentTime,.035);
   });
  }
  root.querySelectorAll('[data-volume]').forEach(input=>input.oninput=()=>{tracks[input.dataset.volume].volume=Number(input.value)/100;adjust();});
  function toggleTrack(key,i){
   const track=tracks[i];
   track[key]=!track[key];
   root.querySelector('[data-'+key+'="'+i+'"]').setAttribute('aria-pressed',String(track[key]));
   if(key==='solo')root.querySelector('[data-seat="'+i+'"]').setAttribute('aria-pressed',String(track.solo));
   adjust();
  }
  root.querySelectorAll('[data-seat]').forEach(button=>button.onclick=()=>toggleTrack('solo',button.dataset.seat));
  ['mute','solo'].forEach(key=>root.querySelectorAll('[data-'+key+']').forEach(button=>button.onclick=()=>{
   toggleTrack(key,button.dataset[key]);
  }));
  root.querySelector('#mix-stop').onclick=()=>{
   stopExploration();
   root.querySelector('.mix-reference [role=status]')?.replaceChildren();
   status.textContent='Playback stopped.';
  };
  root.querySelector('#mix-play').onclick=async()=>{
   stopExploration();
   const version=playbackRevision;
   root.querySelector('.mix-reference [role=status]')?.replaceChildren();
   status.textContent='Loading parts…';
   try{
    const Audio=window.AudioContext||window.webkitAudioContext;
    mixerContext ||= new Audio();
    const startAudio=mixerContext.resume();
    const buffers=await Promise.all(ids.map(id=>loadStem(prefix+'-'+id)));
    await startAudio;
    if(version!==playbackRevision)return;
    const start=mixerContext.currentTime+.08;
    let remaining=buffers.length;
    const bus=mixerContext.createDynamicsCompressor();
    bus.threshold.value=-17;
    bus.knee.value=15;
    bus.ratio.value=2.4;
    bus.attack.value=.018;
    bus.release.value=.24;
    const dry=mixerContext.createGain(),wet=mixerContext.createGain();
    const room=mixerContext.createConvolver();
    bus.connect(dry).connect(mixerContext.destination);
    bus.connect(room).connect(wet).connect(mixerContext.destination);
    const changeRoom=()=>{
     const mode=space.value;
     if(mode!=='close')room.buffer=mixerRoomResponse(mode);
     dry.gain.setTargetAtTime(mode==='hall'?.78:mode==='chamber'?.90:1,mixerContext.currentTime,.03);
     wet.gain.setTargetAtTime(mode==='hall'?.36:mode==='chamber'?.22:0,mixerContext.currentTime,.03);
    };
    activeSpace=changeRoom;
    changeRoom();
    const players=buffers.map((buffer,i)=>{
     const source=mixerContext.createBufferSource(),gain=mixerContext.createGain();
     source.buffer=buffer;
     gain.gain.value=0;
     source.connect(gain);
     const pan=mixerContext.createStereoPanner?.();
     if(pan){pan.pan.value=tracks[i].pan;gain.connect(pan).connect(bus);}
     else gain.connect(bus);
     tracks[i].gain=gain;
     source.onended=()=>{
      source.disconnect();gain.disconnect();pan?.disconnect();
      if(tracks[i].gain===gain)tracks[i].gain=null;
      remaining--;
      if(!remaining){
       if(activeSpace===changeRoom)activeSpace=null;
       bus.disconnect();
       setTimeout(()=>{room.disconnect();dry.disconnect();wet.disconnect();},2400);
      }
      if(!remaining&&version===playbackRevision){status.textContent='Playback finished.';mixerStop=null;}
     };
     return source;
    });
    adjust();
    players.forEach(player=>player.start(start));
    mixerStop=()=>{
     wet.gain.setTargetAtTime(0,mixerContext.currentTime,.012);
     dry.gain.setTargetAtTime(0,mixerContext.currentTime,.012);
     players.forEach(player=>{try{player.stop(mixerContext.currentTime+.07);}catch{}});
     const player=root.querySelector('.mix-reference audio');
     if(player)player.pause();
    };
    status.textContent='Playing · Adjust the parts as you listen.';
   }catch{if(version===playbackRevision)status.textContent='Audio could not start. Try again.';}
  };
 }
 selector.onchange=()=>{selectedRoom=Number(selector.value);draw();};
 draw();
}
