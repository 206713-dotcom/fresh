const compositionKey='score-room-melody-v1';
const lengths={1:'Quaver',2:'Crotchet',3:'Dotted crotchet',4:'Minim',6:'Dotted minim',8:'Semibreve'};
const pitches=['C4','D4','E4','F4','G4','A4','B4','C5'];
const accidentals={'0':'Natural','1':'Sharp','-1':'Flat'};
const maximumUnits=64;
function compositionDefaults(){
 return {title:'',tempo:96,notes:[]};
}
function readComposition(){
 try{
  const saved=JSON.parse(localStorage.getItem(compositionKey));
  if(saved&&Array.isArray(saved.notes)&&saved.notes.every(n=>n&&Object.hasOwn(lengths,n.units)&&Number.isInteger(n.units)&&Number.isInteger(n.pitch)&&n.pitch>=-1&&n.pitch<8&&[-1,0,1].includes(n.accidental))&&typeof saved.title==='string'&&Number.isInteger(saved.tempo)&&saved.tempo>=40&&saved.tempo<=220){
   let used=0;
   for(const note of saved.notes){
    if(note.units>remainingInBar(used)||used+note.units>maximumUnits)return compositionDefaults();
    used+=note.units;
   }
   return saved;
  }
 }catch{}
 return compositionDefaults();
}
function remainingInBar(units){
 return 8-units%8;
}
function composePage(){
 return '<article class="inner compose-studio"><p class="eyebrow">Composition studio</p><h1>Write your score</h1><p class="lede">Write on a treble and bass grand staff, add instrument parts, and hear them together.</p>'+
 '<section class="panel"><div class="compose-fields"><label>Title<input id="piece-title" maxlength="80" placeholder="Untitled score"></label><label>Tempo (crotchets per minute)<input id="piece-tempo" type="number" required min="40" max="220" step="1"></label></div>'+
 '<div class="row compose-controls"><label for="add-voice">Add instrument</label><select id="add-voice">'+Object.entries(scoreSounds).map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('')+'</select><button class="secondary" id="add-part">Add part</button></div><div id="part-tabs" class="row"></div>'+
 '<div class="row compose-controls"><label for="duration">Duration</label><select id="duration">'+Object.entries(lengths).map(([value,label])=>'<option value="'+value+'" '+(value==='2'?'selected':'')+'>'+label+'</option>').join('')+'</select>'+
 '<label for="alteration">Accidental</label><select id="alteration"><option value="0">Natural</option><option value="1">Sharp</option><option value="-1">Flat</option></select><label><input type="checkbox" id="chord-mode"> Add to last note as chord</label></div><div id="score-pitches" class="row pitch-keys"></div>'+
 '<p id="compose-status" class="small muted" role="status"></p></section>'+
 '<section class="panel"><div class="row compose-play"><h2 id="score-heading">Your score</h2><button id="melody-play">▶ Play score</button><button id="melody-stop" class="secondary">Stop</button><button id="melody-undo" class="secondary">Undo entry</button></div>'+
 '<p id="audio-status" class="small muted" aria-live="polite"></p><div id="written-score" class="multi-score" aria-labelledby="score-heading"></div></section>'+
 '<section class="panel"><h2>Score files</h2><p>Your current score autosaves in this browser. Save a Score Room file to reopen or share it.</p><div class="row"><button class="secondary" id="score-export">Export score file</button><label>Import Score Room file <input id="score-import" type="file" accept=".json,application/json"></label></div><p id="score-file-status" role="status"></p></section></article>';
}
const scoreSounds={piano:'Piano',harpsichord:'Harpsichord',violin:'Violin',viola:'Viola',cello:'Cello',flute:'Flute',clarinet:'Clarinet',trumpet:'Trumpet',guitar:'Classical guitar',sitar:'Sitar'};
const scoreProjectKey='score-room-score-v2';
function validEvent(event){
 return event&&Number.isInteger(event.units)&&Number.isInteger(event.pitch)&&event.pitch>=-1&&event.pitch<=7&&Object.hasOwn(lengths,event.units)&&[-1,0,1].includes(event.accidental)&&
 (!event.chord||(event.pitch>=0&&Array.isArray(event.chord)&&event.chord.length<=5&&event.chord.every(note=>note&&Number.isInteger(note.pitch)&&note.pitch>=0&&note.pitch<=7&&[-1,0,1].includes(note.accidental))));
}
function validProject(piece){
 return piece&&typeof piece.title==='string'&&piece.title.length<=80&&Number.isInteger(piece.tempo)&&piece.tempo>=40&&piece.tempo<=220&&Array.isArray(piece.parts)&&piece.parts.length>=2&&piece.parts.length<=8&&
 piece.parts.every((part,i)=>{
  if(!part||!Object.hasOwn(scoreSounds,part.sound)||!['treble','bass'].includes(part.clef)||!Array.isArray(part.notes))return false;
  if(i<2&&(part.sound!=='piano'||part.clef!==(i===0?'treble':'bass')))return false;
  let used=0;
  return part.notes.every(note=>{
   if(!validEvent(note)||note.units>remainingInBar(used))return false;
   used+=note.units;
   return used<=maximumUnits;
  });
 });
}
function readProject(){
 try{const saved=JSON.parse(localStorage.getItem(scoreProjectKey));if(validProject(saved))return saved;}catch{}
 const old=readComposition();
 return {title:old.title,tempo:old.tempo,parts:[{sound:'piano',clef:'treble',notes:old.notes},{sound:'piano',clef:'bass',notes:[]}]};
}
function pitchName(pitch, accidental, clef='treble'){
 const name=pitches[pitch];
 return name[0]+({1:'♯','-1':'♭',0:''})[accidental]+String(Number(name[1])-(clef==='bass'?1:0));
}
function printedEvent(event,x,altered,clef,stem=true){
 const {pitch,units,accidental}=event;
 const dot=units===3||units===6;
 if(pitch===-1){
  const shapes={1:'𝄾',2:'𝄽',3:'𝄽',4:'𝄼',6:'𝄼',8:'𝄻'};
  return '<text class="clef" x="'+x+'" y="61" text-anchor="middle" font-size="46" fill="currentColor">'+shapes[units]+'</text>'+
   (dot?'<circle cx="'+(x+13)+'" cy="57" r="2" fill="currentColor"/>':'');
 }
 const y=(clef==='bass'?66:96)-pitch*6;
 const stemUp=y>=60;
 const stemX=x+(stemUp?7:-7);
 const stemEnd=y+(stemUp?-28:28);
 const mark=accidental===(altered[pitches[pitch]]||0)?'':({1:'♯','-1':'♭',0:'♮'})[accidental];
 altered[pitches[pitch]]=accidental;
 const flag=units===1?'<path d="M '+stemX+' '+stemEnd+' q 7 '+(stemUp?8:-8)+' 11 '+(stemUp?11:-11)+' q 5 '+(stemUp?6:-6)+' 1 '+(stemUp?12:-12)+' q 1 '+(stemUp?-8:8)+' -12 '+(stemUp?-16:16)+'" fill="currentColor"/>':'';
 return (y===96||y===24?line(x-12,y,x+12,y):'')+
  (mark?'<text x="'+(x-23)+'" y="'+(y+5)+'" font-size="20" fill="currentColor">'+mark+'</text>':'')+
  '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(units===8?9:7.3)+'" ry="4.8" transform="rotate(-17 '+x+' '+y+')" fill="'+(units>=4?'#faf6e9':'currentColor')+'" stroke="currentColor" stroke-width="2"/>'+
  (units===8||!stem?'':line(stemX,y,stemX,stemEnd))+(stem?flag:'')+
  (dot?'<circle cx="'+(x+13)+'" cy="'+(pitch%2===0?y-5:y)+'" r="2" fill="currentColor"/>':'');
}
function scoreBars(notes){
 const bars=[[]];
 let used=0;
 for(const event of notes){
  if(used&&used%8===0)bars.push([]);
  bars.at(-1).push(event);
  used+=event.units;
 }
 return bars;
}
function scoreStaff(bar,clef){
 let offset=0;
 const altered={};
 const description=bar.map(event=>lengths[event.units]+' '+(event.pitch<0?'rest':[event,...(event.chord||[])].map(note=>pitchName(note.pitch,note.accidental,clef)).join(' + ')));
 const events=bar.map(event=>{
  const x=110+offset*45;
  const glyph=printedEvent(event,x,altered,clef)+(event.chord||[]).map(note=>printedEvent({...note,units:event.units},x+(Math.abs(note.pitch-event.pitch)===1?6:0),altered,clef,false)).join('');
  offset+=event.units;
  return glyph;
 }).join('');
 return '<svg class="staff" viewBox="0 0 470 118" role="img" aria-label="'+htmlEscape(description.join(', ')||'Empty bar')+'">'+
 range(5).map(n=>line(15,36+n*12,454,36+n*12)).join('')+line(454,36,454,84)+
 '<text class="clef" x="22" y="'+(clef==='bass'?82.4:86)+'" font-size="53" fill="currentColor">'+(clef==='bass'?'𝄢':'𝄞')+'</text><g font-family="Georgia,serif" font-weight="700" font-size="29.4" text-anchor="middle"><text x="70" y="58">4</text><text x="70" y="82">4</text></g>'+events+'</svg>';
}
function setupComposition(){
 let piece=readProject(),active=0;
 const title=document.querySelector('#piece-title'),tempo=document.querySelector('#piece-tempo');
 const tabs=document.querySelector('#part-tabs'),keys=document.querySelector('#score-pitches');
 const status=document.querySelector('#compose-status'),audioStatus=document.querySelector('#audio-status');
 const output=document.querySelector('#written-score');
 const playControl=document.querySelector('#melody-play'),undo=document.querySelector('#melody-undo');
 const alteration=document.querySelector('#alteration'),addPart=document.querySelector('#add-part');
 const partName=(part,i)=>i===0?'Piano · right hand':i===1?'Piano · left hand':scoreSounds[part.sound]+' · part '+(i-1);
 function save(){
  try{localStorage.setItem(scoreProjectKey,JSON.stringify(piece));}
  catch{status.textContent+=' Browser storage is unavailable.';}
 }
 function refreshKeys(part,full){
  keys.innerHTML=pitches.map((_,i)=>'<button type="button" data-pitch="'+i+'" '+(full&&!document.querySelector('#chord-mode').checked?'disabled':'')+'>'+pitchName(i,Number(alteration.value),part.clef)+'</button>').join('')+
   '<button type="button" class="secondary" data-pitch="-1" '+(full?'disabled':'')+'>Add rest</button>';
 }
 function update(message=''){
  const part=piece.parts[active],used=part.notes.reduce((sum,event)=>sum+event.units,0);
  status.textContent=(message?message+' ':'')+(used>=maximumUnits?'This part has eight full bars.':remainingInBar(used)+'/8 quavers available in bar '+(Math.floor(used/8)+1)+'.');
  tabs.innerHTML=piece.parts.map((item,i)=>'<button class="secondary" data-score-part="'+i+'" aria-pressed="'+(i===active)+'">'+partName(item,i)+'</button>').join('');
  refreshKeys(part,used>=maximumUnits);
  const bars=piece.parts.map(item=>scoreBars(item.notes));
  output.innerHTML=range(Math.max(...bars.map(b=>b.length))).map(i=>'<div class="score-measure"><p class="eyebrow">Bar '+(i+1)+'</p>'+piece.parts.map((item,j)=>'<div class="score-staff-row '+(j===1?'left-hand':'')+'"><span>'+partName(item,j)+'</span>'+scoreStaff(bars[j][i]||[],item.clef)+'</div>').join('')+'</div>').join('');
  document.querySelector('#score-heading').textContent=piece.title.trim()||'Your score';
  playControl.disabled=!piece.parts.some(item=>item.notes.some(note=>note.pitch>=0));
  undo.disabled=!part.notes.length;
  addPart.disabled=piece.parts.length>=8;
 }
 function loadFields(){title.value=piece.title;tempo.value=piece.tempo;update();}
 title.oninput=()=>{piece.title=title.value;document.querySelector('#score-heading').textContent=piece.title.trim()||'Your score';save();};
 tempo.onchange=()=>{if(tempo.validity.valid){piece.tempo=tempo.valueAsNumber;save();}else tempo.value=piece.tempo;};
 alteration.onchange=()=>update();
 document.querySelector('#chord-mode').onchange=()=>update();
 tabs.onclick=e=>{
  const item=e.target.closest('[data-score-part]');
  if(!item)return;
  active=Number(item.dataset.scorePart);update();
  tabs.querySelector('[data-score-part="'+active+'"]').focus();
 };
 addPart.onclick=()=>{
  if(piece.parts.length>=8)return;
  const sound=document.querySelector('#add-voice').value,clef=sound==='cello'?'bass':'treble';
  piece.parts.push({sound,clef,notes:[]});active=piece.parts.length-1;update('Part added.');save();
 };
 keys.onclick=e=>{
  const button=e.target.closest('[data-pitch]');
  if(!button)return;
  const pitch=Number(button.dataset.pitch),units=Number(document.querySelector('#duration').value);
  const accidental=pitch<0?0:Number(alteration.value),part=piece.parts[active];
  if(pitch>=0&&document.querySelector('#chord-mode').checked){
   const last=part.notes.at(-1);
   if(!last||last.pitch<0){status.textContent='Enter a note before adding pitches to a chord.';return;}
   last.chord||=[];
   if(last.chord.length>=5||[last,...last.chord].some(note=>note.pitch===pitch)){status.textContent='Choose a different note or finish this chord.';return;}
   last.chord.push({pitch,accidental});
  }else{
   const used=part.notes.reduce((sum,n)=>sum+n.units,0);
   if(units>remainingInBar(used)||used+units>maximumUnits){status.textContent='This duration crosses the barline. Choose a shorter value.';return;}
   part.notes.push({pitch,units,accidental});
  }
  update('Entry added.');save();keys.querySelector('[data-pitch="'+pitch+'"]')?.focus();
 };
 undo.onclick=()=>{
  const notes=piece.parts[active].notes,last=notes.at(-1);
  if(last?.chord?.length)last.chord.pop();else notes.pop();
  stopSound();audioStatus.textContent='';update('Last entry removed.');save();
 };
 playControl.onclick=()=>{
  if(!tempo.validity.valid){tempo.reportValidity();return;}
  const frames=[];
  for(const part of piece.parts){
   let start=0;
   for(const event of part.notes){
    if(event.pitch>=0){
     frames[start]||=[];
     for(const note of [event,...(event.chord||[])]){
      const midi=(part.clef==='bass'?48:60)+semitones[note.pitch%7]+(note.pitch===7?12:0)+note.accidental;
      frames[start].push({midi,units:event.units,sound:part.sound});
     }
    }
    start+=event.units;
   }
  }
  if(frames.length)play(frames,30/tempo.valueAsNumber);
 };
 document.querySelector('#melody-stop').onclick=()=>{stopSound();audioStatus.textContent='Playback stopped.';};
 document.querySelector('#score-export').onclick=()=>{
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob([JSON.stringify(piece,null,2)],{type:'application/json'}));
  link.href=url;link.download='score-room-score.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 document.querySelector('#score-import').onchange=async e=>{
  const file=e.target.files[0],message=document.querySelector('#score-file-status');
  if(!file)return;
  try{
   if(file.size>300000)throw Error();
   const imported=JSON.parse(await file.text());
   if(!validProject(imported))throw Error();
   stopSound();audioStatus.textContent='';piece=imported;active=0;loadFields();save();message.textContent='Score imported.';
  }catch{message.textContent='This file is not a valid Score Room score.';}
  e.target.value='';
 };
 loadFields();
}
