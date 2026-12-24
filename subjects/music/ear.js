// Score Room's Ear gym (#ear) and Theory desk (#desk). Every sound is a recorded note from sound.js.
const EAR_KEY='score-room-ear';
const KB_HINT=matchMedia('(hover: hover)').matches?'Press a key, or use your computer keys A to K.':'Tap a key.';
function readEar(){try{return JSON.parse(localStorage.getItem(EAR_KEY))||{};}catch{return {};}}
function saveEar(v){try{localStorage.setItem(EAR_KEY,JSON.stringify(v));}catch{}}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const V={I:[48,64,67,72],ii:[50,62,65,69],IV:[41,65,69,72],V:[43,62,67,71],V7:[43,65,67,71],vi:[45,64,69,72]};
const INTERVALS=[['Minor 2nd',1,'Tense and close, like a shudder.'],['Major 2nd',2,'One step of a scale.'],['Minor 3rd',3,'Three semitones: the darker third of a minor chord.'],['Major 3rd',4,'Four semitones: the bright third of a major chord.'],['Perfect 4th',5,'Five semitones: open and strong, often heard rising at the start of a tune.'],['Tritone',6,'Six semitones, half an octave: unstable and restless.'],['Perfect 5th',7,'Seven semitones: hollow and open, the sound of a drone.'],['Minor 6th',8,'Eight semitones: wide and yearning.'],['Major 6th',9,'Nine semitones: wide and warm.'],['Minor 7th',10,'Ten semitones: wants to fall back.'],['Major 7th',11,'Eleven semitones: one step short of an octave, very tense.'],['Octave',12,'Twelve semitones: the same letter, higher.']];
const TIMBRES={piano:['Struck by hammers: a clear attack that slowly fades.',[60,64,67,72,67,64,60]],harpsichord:['Plucked by quills: a bright, twangy attack that dies away fast.',[60,64,67,72,67,64,60]],violin:['Bowed: a sustained, singing tone, high and bright.',[67,71,74,79,74,71,67]],cello:['Bowed and low: rich and warm, in the tenor and bass range.',[48,52,55,60,55,52,48]],flute:['Air blown across a hole: breathy and pure, no reed buzz.',[72,76,79,84,79,76,72]],clarinet:['A single reed: smooth and round, hollow in the low register.',[58,62,65,70,65,62,58]],trumpet:['Brass: bright, powerful, with a clear buzzy edge.',[60,64,67,72,67,64,60]],guitar:['Plucked nylon strings: soft attack, gentle decay.',[52,56,59,64,59,56,52]],sitar:['Plucked with a buzzing bridge and sympathetic strings: a twangy, ringing tone.',[60,62,64,67,69,67,64]]};
const L8=[0,1,2,3,4,5,6,7];
const SCALES=[['Major',[0,2,4,5,7,9,11,12],'Bright. Semitones between 3–4 and 7–8.',L8],['Natural minor',[0,2,3,5,7,8,10,12],'Darker: lowered 3rd, 6th and 7th.',L8],['Harmonic minor',[0,2,3,5,7,8,11,12],'Minor with a raised 7th: listen for the wide gap between 6 and 7.',L8],['Pentatonic',[0,2,4,7,9,12],'Only five notes and no semitones.',[0,1,2,4,5,7]],['Chromatic',[0,1,2,3,4,5,6,7,8,9,10,11,12],'Every semitone in turn.'],['Whole tone',[0,2,4,6,8,10,12],'Only whole steps: dreamy, no clear home.',[0,1,2,3,4,5,7]]];
const whiteKey=(a,b)=>{let m;do m=rnd(a,b);while(SR.SHARP[m%12].length>1);return m;};

const DRILLS={
 intervals:{name:'Intervals',sub:'Two notes: how far apart?',make(level){
  const pool=level==='all'?INTERVALS:INTERVALS.filter(i=>[2,4,5,7,12].includes(i[1]));
  const [name,semi,why]=SR.pick(pool),root=whiteKey(55,65),num={1:1,2:1,3:2,4:2,5:3,6:3,7:4,8:5,9:5,10:6,11:6,12:7}[semi],up=SR.spellUp(root,semi,num);
  return {prompt:'Name the interval',opts:SR.shuffle(pool.map(p=>p[0])),answer:name,why:SR.spell(root).label+' up '+semi+' semitone'+(semi>1?'s':'')+' to '+up.label+'. '+why,
   ev:[{t:0,midi:root,dur:.8},{t:.85,midi:root+semi,dur:.8},{t:1.9,midi:[root,root+semi],dur:1.4}],show:[{midi:root},up]};
 }},
 chords:{name:'Chords',sub:'Major, minor, diminished or augmented?',make(){
  const q=SR.pick([['Major',[0,4,7],'A major third with a minor third on top: bright and stable.'],['Minor',[0,3,7],'A minor third with a major third on top: darker but stable.'],['Diminished',[0,3,6],'Two minor thirds: tense and squeezed.'],['Augmented',[0,4,8],'Two major thirds: unsettled and stretched.']]);
  const r=whiteKey(55,64),notes=q[1].map(x=>r+x);
  return {prompt:'What kind of chord?',opts:['Major','Minor','Diminished','Augmented'],answer:q[0],why:q[2],ev:[...notes.map((m,i)=>({t:i*.4,midi:m,dur:.5})),{t:1.4,midi:notes,dur:1.6}],show:q[1].map((x,i)=>SR.spellUp(r,x,i*2)),chord:true};
 }},
 cadences:{name:'Cadences',sub:'How does the phrase end?',make(){
  const ends={'Perfect':[['V7','I'],'V–I: the dominant falls home to the tonic. It sounds finished.'],'Imperfect':[['ii','V'],'It stops on V, the dominant. It sounds unfinished, like a comma.'],'Plagal':[['IV','I'],'IV–I: the “Amen” ending, softer than a perfect cadence.'],'Interrupted':[['V','vi'],'V goes to vi instead of I: a surprise, minor-sounding ending.']};
  const k=SR.pick(Object.keys(ends)),tr=SR.pick([0,2,-2,5,-5]),seq=['I','vi',...ends[k][0]];
  return {prompt:'Name the cadence at the end',opts:Object.keys(ends),answer:k,why:ends[k][1],ev:seq.map((c,i)=>({t:i*1.05,midi:V[c].map(m=>m+tr),dur:i===3?1.8:1.05,vol:.6}))};
 }},
 metre:{name:'Metre',sub:'Count the beats in a bar',make(){
  const m=SR.pick([['Simple duple (2/4)',2,2,'Two beats, each splitting into two: ONE-and two-and.'],['Simple triple (3/4)',3,2,'Three beats, each splitting into two: the waltz feel.'],['Simple quadruple (4/4)',4,2,'Four beats, with a lighter accent on beat 3.'],['Compound duple (6/8)',2,3,'Two dotted-crotchet beats, each splitting into three: ONE-two-three FOUR-five-six.']]);
  const [name,beats,div,why]=m,ev=[],sub=div===3?.2:.27;
  for(let bar=0;bar<4;bar++)for(let b=0;b<beats;b++)for(let d=0;d<div;d++){
   const t=((bar*beats+b)*div+d)*sub;
   ev.push({t,midi:76,dur:.1,inst:'woodblock',vol:d?.22:b?.5:.95,cents:b||d?0:400});
   if(!b&&!d)ev.push({t,midi:SR.pick([43,48]),dur:sub*beats*div,inst:'piano',vol:.45});
  }
  return {prompt:'Which metre?',opts:['Simple duple (2/4)','Simple triple (3/4)','Simple quadruple (4/4)','Compound duple (6/8)'],answer:name,why,ev};
 }},
 timbre:{name:'Instruments',sub:'Which instrument is playing?',make(){
  const keys=Object.keys(TIMBRES),inst=SR.pick(keys),[why,notes]=TIMBRES[inst];
  const opts=SR.shuffle([inst,...SR.shuffle(keys.filter(k=>k!==inst)).slice(0,3)]).map(k=>SR.names[k]);
  return {prompt:'Name the instrument',opts,answer:SR.names[inst],why,ev:notes.map((m,i)=>({t:i*.34,midi:m,dur:i===notes.length-1?1.2:.42,inst,vol:.62}))};
 }},
 texture:{name:'Texture',sub:'How do the parts fit together?',make(){
  const tr=rnd(-3,3),tune=[64,67,69,72,69,67,64,62,60].map(m=>m+tr),ev=[];
  const k=SR.pick(['Monophonic','Homophonic','Polyphonic','Heterophonic']);
  const line=(n,step,inst,t0=0,vol=.5)=>n.forEach((m,i)=>ev.push({t:t0+i*step,midi:m,dur:step*1.05,inst,vol}));
  if(k==='Monophonic')line(tune,.42,SR.pick(['flute','violin']));
  if(k==='Homophonic'){line(tune,.42,'flute');[[48,55],[53,57],[48,52],[43,50],[48,55]].forEach((c,i)=>ev.push({t:i*.84,midi:c.map(m=>m+tr),dur:.84,inst:'piano',vol:.45}));}
  if(k==='Polyphonic'){line(tune,.42,'flute');line(tune.map(m=>m-12),.42,'cello',1.26,.55);}
  if(k==='Heterophonic'){line(tune,.42,'violin');tune.forEach((m,i)=>{ev.push({t:i*.42+.03,midi:m+12,dur:.2,inst:'flute',vol:.35});if(i%2)ev.push({t:i*.42+.24,midi:m+14,dur:.18,inst:'flute',vol:.3});});}
  const why={Monophonic:'Just one line, with no accompaniment.',Homophonic:'A tune on top with chords moving underneath it.',Polyphonic:'The tune enters again lower, overlapping itself: two independent lines (imitation).',Heterophonic:'Two instruments play the same tune at once, one decorating it.'}[k];
  return {prompt:'Name the texture',opts:['Monophonic','Homophonic','Polyphonic','Heterophonic'],answer:k,why,ev};
 }},
 scales:{name:'Scales',sub:'Major, minor or something else?',make(){
  const [name,steps,why,letters]=SR.pick(SCALES),root=whiteKey(57,64);
  return {prompt:'Name the scale',opts:SCALES.map(s=>s[0]),answer:name,why,ev:steps.map((s,i)=>({t:i*.32,midi:root+s,dur:.42})),show:letters?steps.map((s,i)=>SR.spellUp(root,s,letters[i])):null};
 }}
};

let ear={drill:'intervals',level:'easy',q:null,answered:false,right:0,asked:0,streak:0};
function earPage(){
 const best=readEar();
 return '<article class="inner sr-page sr-gym"><h1>Ear gym</h1><p class="lede">Paper 1 is a listening paper, so train your ears. Pick a drill, press play, then answer. Each sound is a recorded instrument.</p>'+
 '<div class="sr-gym-grid"><nav class="sr-drills" aria-label="Drills">'+Object.entries(DRILLS).map(([k,d])=>'<button type="button" data-drill="'+k+'" aria-pressed="'+(k===ear.drill)+'"><strong>'+d.name+'</strong><span>'+d.sub+'</span>'+(best[k]?'<em>Best streak '+best[k]+'</em>':'')+'</button>').join('')+'</nav>'+
 '<section class="sr-stage" aria-live="polite"><div class="sr-stage-top"><h2 id="ear-prompt"></h2><div id="ear-level"></div></div><button type="button" class="sr-play" id="ear-play" aria-label="Play the example"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><p class="small muted" id="ear-hint">Press play. You can play it as many times as you like.</p>'+
 '<div class="sr-opts" id="ear-opts"></div><div id="ear-feedback"></div><div class="row sr-stage-foot"><span id="ear-score" class="small"></span><button type="button" class="secondary" id="ear-next">Next question</button></div></section></div>'+
 '<p class="small muted">Wrong answers go to your <a href="#review">Question Bank</a>, so you can review them later.</p><p class="small sr-gym-more">Ready for whole pieces? The <a href="#aural">Listening workshop</a> asks Paper 1’s question types: complete the rhythm, fill in notes, spot the bar, name the cadence, key and device.</p></article>';
}
function setupEar(){
 const $=s=>document.querySelector(s);
 function draw(){
  const d=DRILLS[ear.drill];
  ear.q=d.make(ear.level);ear.answered=false;
  $('#ear-prompt').textContent=ear.q.prompt;
  $('#ear-level').innerHTML=ear.drill==='intervals'?'<label class="small"><input type="checkbox" id="ear-all" '+(ear.level==='all'?'checked':'')+'> All intervals</label>':'';
  $('#ear-opts').innerHTML=ear.q.opts.map(o=>'<button type="button" class="secondary" data-ans="'+SR.esc(o)+'">'+SR.esc(o)+'</button>').join('');
  $('#ear-feedback').innerHTML='';
  $('#ear-next').hidden=true;
  score();
 }
 function score(){$('#ear-score').textContent=ear.asked?ear.right+' of '+ear.asked+' right'+(ear.streak>1?' · streak '+ear.streak:''):'';}
 function play(){
  const b=$('#ear-play');b.classList.add('on');
  SR.play(ear.q.ev,{onEnd:()=>b.classList.remove('on')});
 }
 const root=$('.sr-gym');
 root.addEventListener('click',e=>{
  const t=e.target.closest('button,input');if(!t)return;
  if(t.dataset.drill){ear.drill=t.dataset.drill;ear.streak=0;root.querySelectorAll('[data-drill]').forEach(b=>b.setAttribute('aria-pressed',String(b===t)));SR.stop();draw();return;}
  if(t.id==='ear-all'){ear.level=t.checked?'all':'easy';draw();return;}
  if(t.id==='ear-play'){play();return;}
  if(t.id==='ear-next'){draw();play();return;}
  if(t.dataset.ans!==undefined&&!ear.answered){
   ear.answered=true;ear.asked++;
   const ok=t.dataset.ans===ear.q.answer;
   if(ok){ear.right++;ear.streak++;const b=readEar();if(ear.streak>(b[ear.drill]||0)){b[ear.drill]=ear.streak;saveEar(b);}}else ear.streak=0;
   root.querySelectorAll('[data-ans]').forEach(b=>{b.disabled=true;if(b.dataset.ans===ear.q.answer)b.classList.add('right');else if(b===t)b.classList.add('wrong');});
   $('#ear-feedback').innerHTML='<div class="sr-fb '+(ok?'ok':'no')+'"><strong>'+(ok?'Right: ':'It was ')+SR.esc(ear.q.answer)+'.</strong> '+SR.esc(ear.q.why)+'</div>'+(ear.q.show?SR.staff({notes:ear.q.show,chord:!!ear.q.chord,width:ear.q.show.length>3?460:300,showNames:true}):'');
   if(!ok&&typeof recordAttempt==='function')try{recordAttempt('Ear gym · '+DRILLS[ear.drill].name,ear.q.prompt,t.dataset.ans,0,1,ear.q.answer+'. '+ear.q.why);}catch{}
   $('#ear-next').hidden=false;$('#ear-next').focus();
   score();
  }
 });
 draw();
}

// ------------------------------------------------------------------ Theory desk
const KEYS=[['C',0,0],['G',7,1],['D',2,2],['A',9,3],['E',4,4],['B',11,5],['F♯',6,6],['D♭',1,-5],['A♭',8,-4],['E♭',3,-3],['B♭',10,-2],['F',5,-1]];
const MINORS=['A','E','B','F♯','C♯','G♯','D♯','B♭','F','C','G','D'];
const DEG=[['I',0,'maj'],['ii',2,'min'],['iii',4,'min'],['IV',5,'maj'],['V',7,'maj'],['vi',9,'min'],['vii°',11,'dim']];
let desk={clef:'treble',key:0,quiz:null,qRight:0,qAsked:0};
function deskPage(){
 return '<article class="inner sr-page sr-desk"><h1>Theory desk</h1><p class="lede">Play the keyboard and watch the note land on the staff. Then build chords in any key and find key signatures on the circle of fifths.</p>'+
 '<section class="panel sr-desk-staff"><div class="row"><h2>Keyboard and staff</h2><label class="small">Clef <select id="desk-clef"><option value="treble">Treble</option><option value="bass">Bass</option><option value="alto">Alto</option></select></label><button type="button" class="secondary" id="desk-quiz">Name that note</button></div>'+
 '<div id="desk-staff"></div><p id="desk-read" class="sr-read" aria-live="polite">'+KB_HINT+'</p><div id="desk-kb"></div></section>'+
 '<section class="panel"><div class="row"><h2>Chords in a key</h2><label class="small">Key <select id="desk-key">'+KEYS.map(([n],i)=>'<option value="'+i+'">'+n+' major</option>').join('')+'</select></label></div>'+
 '<div class="sr-degrees" id="desk-deg"></div><div class="row" id="desk-cad">'+['Perfect','Imperfect','Plagal','Interrupted'].map(c=>'<button type="button" class="secondary" data-cad="'+c+'">'+c+' cadence</button>').join('')+'</div><div id="desk-chord"></div></section>'+
 '<section class="panel sr-circle-wrap"><h2>Circle of fifths</h2><p class="muted">Clockwise adds a sharp; anticlockwise adds a flat. The inner ring shows each relative minor.</p><div class="sr-circle-grid"><div id="desk-circle"></div><div id="desk-sig"></div></div></section></article>';
}
function circleSvg(sel){
 const R=150,cx=170,cy=170;
 return '<svg viewBox="0 0 340 340" class="sr-circle" role="group" aria-label="Circle of fifths">'+KEYS.map(([n,,sig],i)=>{
  const a=(i*30-90)*Math.PI/180,x=cx+Math.cos(a)*R*.8,y=cy+Math.sin(a)*R*.8,xi=cx+Math.cos(a)*R*.5,yi=cy+Math.sin(a)*R*.5;
  return '<g class="'+(i===sel?'on':'')+'" data-key="'+i+'" tabindex="0" role="button" aria-label="'+n+' major, '+(sig?Math.abs(sig)+(sig>0?' sharp':' flat')+(Math.abs(sig)>1?'s':''):'no sharps or flats')+'"><circle cx="'+x+'" cy="'+y+'" r="25"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle">'+n+'</text><text class="mi" x="'+xi+'" y="'+(yi+5)+'" text-anchor="middle">'+MINORS[i]+'m</text></g>';
 }).join('')+'<circle cx="'+cx+'" cy="'+cy+'" r="'+(R*.3)+'" class="hub"/></svg>';
}
function setupDesk(){
 const $=s=>document.querySelector(s);
 const narrow=innerWidth<620,from=narrow?60:48,to=narrow?76:84;
 const read=$('#desk-read');
 let recent=[];
 const draw=()=>{$('#desk-staff').innerHTML=SR.staff({clef:desk.clef,notes:recent.map(m=>({midi:m})),width:520,showNames:!desk.quiz,highlight:recent.length-1});};
 const kb=SR.keyboard($('#desk-kb'),{from,to,keysFor:SR.computerKeys(60),onPlay:m=>{
  if(desk.quiz){
   const ok=m%12===desk.quiz%12;desk.qAsked++;if(ok)desk.qRight++;
   read.innerHTML=(ok?'<strong>Right.</strong> ':'<strong>Not quite.</strong> ')+'That was '+SR.spell(desk.quiz).label+'. '+desk.qRight+' of '+desk.qAsked+'.';
   if(ok)setTimeout(nextQuiz,700);
   return;
  }
  recent=[...recent,m].slice(-6);draw();
  const sp=SR.spell(m);read.innerHTML='<strong>'+sp.label+'</strong>'+(sp.acc?' (or '+SR.spell(m,true).label+')':'')+(m===60?' · middle C':'')+' · '+Math.round(440*2**((m-69)/12))+' Hz';
 }});
 function nextQuiz(){
  const pool={treble:[60,79],bass:[40,60],alto:[50,69]}[desk.clef];
  let m;do m=rnd(pool[0],pool[1]);while(SR.SHARP[m%12].length>1);
  desk.quiz=m;recent=[m];draw();read.textContent='Which note is this? Press it on the keyboard.';
 }
 $('#desk-quiz').onclick=()=>{
  if(desk.quiz){desk.quiz=null;$('#desk-quiz').textContent='Name that note';recent=[];draw();read.textContent=KB_HINT;return;}
  $('#desk-quiz').textContent='Stop the quiz';desk.qRight=desk.qAsked=0;nextQuiz();
 };
 $('#desk-clef').value=desk.clef;
 $('#desk-clef').onchange=e=>{desk.clef=e.target.value;if(desk.quiz)nextQuiz();else draw();};
 draw();
 // computer keys play the keyboard while this page is open
 const map=SR.computerKeys(60),inv=Object.fromEntries(Object.entries(map).map(([m,k])=>[k.toLowerCase(),+m]));
 if(window.__srKey)removeEventListener('keydown',window.__srKey);
 const onKey=window.__srKey=e=>{if(location.hash!=='#desk')return;if(e.repeat||e.metaKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const m=inv[e.key.toLowerCase()];if(m!=null&&m>=from&&m<=to)kb.press(m);};
 addEventListener('keydown',onKey);
 // chords
 const tonic=k=>60+KEYS[k][1]-(KEYS[k][1]>6?12:0);
 const parts=deg=>{const [,semi,q]=DEG[deg];return [semi,semi+(q==='maj'?4:3),semi+(q==='dim'?6:7)];};
 const chordOf=(deg,k)=>parts(deg).map(s=>tonic(k)+s);
 // spelled by letters in the key, so B♭ major's IV is E♭, not D♯
 const spelled=(deg,k)=>parts(deg).map((s,i)=>SR.spellUp(tonic(k),s,deg+i*2,KEYS[k][2]<0));
 const pc=n=>n.label.replace(/-?\d+$/,'');
 const showChord=(deg,label)=>{
  const sp=spelled(deg,desk.key),notes=sp.map(n=>n.midi);
  $('#desk-chord').innerHTML='<p class="sr-read"><strong>'+label+'</strong> · '+sp.map(pc).join(' ')+'</p>'+SR.staff({notes:sp.map(n=>({...n,acc:''})),chord:true,width:260,key:KEYS[desk.key][2]});
  notes.forEach(m=>{kb.light(m,true);setTimeout(()=>kb.light(m,false),900);});
 };
 const drawDeg=()=>{$('#desk-deg').innerHTML=DEG.map(([n],i)=>{const r=pc(spelled(i,desk.key)[0]),q=DEG[i][2];return '<button type="button" data-deg="'+i+'"><strong>'+n+'</strong><span>'+r+(q==='min'?'m':q==='dim'?'°':'')+'</span></button>';}).join('');};
 $('#desk-key').value=desk.key;
 $('#desk-key').onchange=e=>{desk.key=+e.target.value;drawDeg();$('#desk-chord').innerHTML='';drawCircle();};
 drawDeg();
 const root=$('.sr-desk');
 root.addEventListener('click',e=>{
  const d=e.target.closest('[data-deg]');
  if(d){const c=chordOf(+d.dataset.deg,desk.key);SR.play([{t:0,midi:c,dur:1.4,vol:.6}]);showChord(+d.dataset.deg,DEG[d.dataset.deg][0]);return;}
  const c=e.target.closest('[data-cad]');
  if(c){
   const pair={Perfect:[4,0],Imperfect:[1,4],Plagal:[3,0],Interrupted:[4,5]}[c.dataset.cad],seq=[0,5,...pair];
   SR.play(seq.map((g,i)=>({t:i*1,midi:[...chordOf(g,desk.key),chordOf(g,desk.key)[0]-12],dur:i===3?1.6:1,vol:.6,on:i>=2?()=>showChord(g,DEG[g][0]+(i===3?' ('+c.dataset.cad.toLowerCase()+' cadence: '+DEG[pair[0]][0]+'–'+DEG[pair[1]][0]+')':'')):null})));
  }
  const s=e.target.closest('[data-scale]');
  if(s){const k=KEYS[desk.key],r=60+k[1]-(k[1]>6?12:0),st=s.dataset.scale==='major'?[0,2,4,5,7,9,11,12]:[-3,-1,0,2,4,5,8,9];SR.play(st.map((x,i)=>({t:i*.34,midi:r+x,dur:.45})));}
 });
 // circle
 function drawCircle(){
  $('#desk-circle').innerHTML=circleSvg(desk.key);
  const [n,pc,sig]=KEYS[desk.key],acc=sig>0?['F♯','C♯','G♯','D♯','A♯','E♯'].slice(0,sig):['B♭','E♭','A♭','D♭','G♭'].slice(0,-sig);
  $('#desk-sig').innerHTML='<h3>'+n+' major · '+MINORS[desk.key]+' minor</h3>'+SR.staff({key:sig,width:260})+'<p>'+(sig?Math.abs(sig)+(sig>0?' sharp':' flat')+(Math.abs(sig)>1?'s':'')+': '+acc.join(' '):'No sharps or flats')+'.</p><div class="row"><button type="button" data-scale="major">▶ '+n+' major scale</button><button type="button" class="secondary" data-scale="minor">▶ '+MINORS[desk.key]+' harmonic minor</button></div>';
 }
 const pickKey=g=>{desk.key=+g.dataset.key;$('#desk-key').value=desk.key;drawDeg();drawCircle();$('#desk-chord').innerHTML='';};
 $('#desk-circle').addEventListener('click',e=>{const g=e.target.closest('[data-key]');if(g)pickKey(g);});
 $('#desk-circle').addEventListener('keydown',e=>{const g=e.target.closest('[data-key]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pickKey(g);$('#desk-circle [data-key="'+g.dataset.key+'"]').focus();}});
 drawCircle();
}
