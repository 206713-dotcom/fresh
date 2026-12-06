// Score Room simulations: the orchestra, sound waves, a beat lab, textures, a form builder and a chord looper.
// Nothing animates or schedules unless the student presses play; leaving the page stops everything (simCleanup).
let SIM_CLEAN=[];
function simCleanup(){SIM_CLEAN.forEach(f=>{try{f();}catch{}});SIM_CLEAN=[];}
const SIMS=(()=>{
 const $=s=>document.querySelector(s);
 const later=(f,ms)=>{const id=setTimeout(f,ms);SIM_CLEAN.push(()=>clearTimeout(id));return id;};
 const ITAL=b=>typeof tempoName==='function'?tempoName(b):'';
 // A steady scheduler for loops: calls step(i, when) a little ahead of time, so the beat never drifts.
 function looper(stepLen,step){
  let i=0,next=SR.now()+.08,on=true;
  const tick=()=>{if(!on)return;const lim=SR.now()+.12;while(next<lim){step(i,next);next+=stepLen();i++;}};
  const id=setInterval(tick,25);tick();
  const stop=()=>{on=false;clearInterval(id);};
  SIM_CLEAN.push(stop);
  return stop;
 }
 // Call f when the audio clock reaches `when` (for lighting things up in time with the sound).
 const at=(when,f)=>later(f,Math.max(0,(when-SR.now())*1000));
 const head=(t,lede,extra='')=>'<div class="sim-head"><h1>'+t+'</h1><p class="lede">'+lede+'</p>'+extra+'</div>';

 // ---------------------------------------------------------------- 1. the orchestra
 const FAM={strings:['Strings','#d1566c','Bowed or plucked strings. The largest family and the core of the orchestra.'],woodwind:['Woodwind','#2a9a74','Air through a tube, set vibrating by an edge (flute) or a reed (oboe, clarinet, bassoon).'],brass:['Brass','#cf8d12','Lips buzz into a cup-shaped mouthpiece; valves or a slide change the length of the tube.'],percussion:['Percussion','#6a5fd6','Struck, shaken or scraped. Timpani have definite pitch; cymbals and triangle do not.']};
 // [id, name, family, recording, sample instrument, range lo-hi (MIDI), how it makes its sound, its usual role, [r1,r2,a1,a2]]
 const ORCH=[
  ['vn1','First violins','strings','violin','violin',[55,103],'A bow drawn across four strings tuned G D A E, or plucked (pizzicato).','Usually the main melody. The leader of the orchestra sits at the front desk.',[60,150,180,124]],
  ['vn2','Second violins','strings','violin','violin',[55,96],'The same instrument as the firsts, playing a different part.','Harmony and inner lines, sometimes doubling the firsts an octave lower.',[60,150,124,90]],
  ['va','Violas','strings','viola','viola',[48,88],'A little larger than the violin, strings C G D A. Reads the alto clef.','Inner harmony with a warm, darker tone.',[60,150,90,58]],
  ['vc','Cellos','strings','cello','cello',[36,76],'Held between the knees, strings C G D A an octave below the viola. Bass clef.','The bass line with the double basses, and rich tenor melodies.',[60,150,58,0]],
  ['db','Double basses','strings','bass',null,[28,60],'The largest string instrument. It sounds an octave lower than written.','The foundation under the harmony; often pizzicato in jazz.',[150,250,40,0]],
  ['fl','Flutes','woodwind','flute','flute',[60,96],'Air blown across an edge, with no reed. The piccolo plays an octave higher.','Agile, bright melodies and decoration.',[150,200,124,90]],
  ['ob','Oboes','woodwind','oboe',null,[58,91],'A double reed: two blades of cane vibrate against each other.','Plaintive, slightly nasal solos. It gives the A the orchestra tunes to.',[150,200,90,58]],
  ['cl','Clarinets','woodwind','clarinet','clarinet',[50,94],'A single reed on a mouthpiece. Usually in B♭, so a transposing instrument.','Smooth melodies over a wide range, with a dark low register (chalumeau).',[200,250,124,90]],
  ['bn','Bassoons','woodwind','bassoon',null,[34,75],'A long double-reed tube folded in two.','The bass of the woodwind: it can sound comic or mournful.',[200,250,90,58]],
  ['hn','Horns','brass','horn',null,[34,77],'Lips buzz into a coiled tube with valves; the hand in the bell shapes the tone. In F.','Mellow, noble calls that blend with both woodwind and brass.',[150,250,180,124]],
  ['tp','Trumpets','brass','trumpet','trumpet',[54,82],'Buzzing lips and three valves. Often in B♭.','Bright fanfares, and the top of the brass at climaxes.',[250,300,124,96]],
  ['tb','Trombones','brass','trombone',null,[40,72],'A slide changes the length of the tube, so it can glide (glissando).','Powerful harmony and solemn chorales.',[250,300,96,68]],
  ['tu','Tuba','brass','tuba',null,[28,58],'The largest brass instrument, with valves.','The bass of the brass section.',[250,300,68,42]],
  ['ti','Timpani','percussion','timpani',null,[40,57],'Kettle drums tuned to definite pitches with pedals, played with soft sticks.','Rolls, accents, and the tonic and dominant notes under the harmony.',[300,345,124,90]],
  ['cy','Cymbals','percussion','cymbals',null,null,'Two brass plates clashed together, or one struck with a stick.','Crashes at climaxes; a quiet roll can shimmer.',[300,345,90,66]],
  ['tr','Triangle','percussion','triangle',null,null,'A steel bar bent into a triangle and struck with a metal beater.','A bright ring above the whole orchestra.',[300,345,66,42]]
 ];
 const CX=350,CY=372;
 const pt=(r,a)=>[CX+r*Math.cos(a*Math.PI/180),CY-r*Math.sin(a*Math.PI/180)];
 function sector([r1,r2,a1,a2]){
  const g=1.2,[x1,y1]=pt(r1,a1-g),[x2,y2]=pt(r2,a1-g),[x3,y3]=pt(r2,a2+g),[x4,y4]=pt(r1,a2+g);
  return 'M'+x1+' '+y1+'L'+x2+' '+y2+'A'+r2+' '+r2+' 0 0 1 '+x3+' '+y3+'L'+x4+' '+y4+'A'+r1+' '+r1+' 0 0 0 '+x1+' '+y1+'Z';
 }
 function orchestraSvg(){
  return '<svg class="orch" viewBox="0 0 700 392" role="group" aria-label="Seating plan of a symphony orchestra">'+
   ORCH.map(([id,n,f,,,,,,geo])=>{const [r1,r2,a1,a2]=geo,[tx,ty]=pt((r1+r2)/2,(a1+a2)/2),short=n.replace(/^First /,'1st ').replace(/^Second /,'2nd ').replace('Double basses','Basses');
    return '<g class="seat" data-seat="'+id+'" tabindex="0" role="button" aria-label="'+n+'" style="--c:'+FAM[f][1]+'"><path d="'+sector(geo)+'"/><text x="'+tx+'" y="'+(ty+4)+'" text-anchor="middle">'+short+'</text></g>';}).join('')+
   '<g class="podium"><rect x="'+(CX-22)+'" y="'+(CY-18)+'" width="44" height="22" rx="5"/><text x="'+CX+'" y="'+(CY+20)+'" text-anchor="middle">Conductor</text></g></svg>';
 }
 function rangeBar(r){
  if(!r)return '<p class="small muted">Untuned: no definite pitch.</p>';
  const lo=21,hi=108,w=v=>((v-lo)/(hi-lo)*100).toFixed(1);
  return '<div class="range"><div class="range-track"><i style="left:'+w(r[0])+'%;width:'+(w(r[1])-w(r[0]))+'%"></i><b style="left:'+w(60)+'%"></b></div><div class="range-lbl"><span>'+SR.spell(r[0],true).label+'</span><span>middle C</span><span>'+SR.spell(r[1]).label+'</span></div></div>';
 }
 const orchestra={name:'The orchestra',sub:'Click any section to hear it and see its range',
  page:()=>head('The orchestra','A symphony orchestra laid out as it sits on stage. Click a section to hear a recording, see its range and how it makes its sound. Then test yourself.')+
   '<div class="sim orch-sim"><div class="orch-main"><div class="fam-keys">'+Object.entries(FAM).map(([k,[n,c]])=>'<button type="button" data-fam="'+k+'" style="--c:'+c+'">'+n+'</button>').join('')+'</div>'+orchestraSvg()+'</div>'+
   '<aside class="orch-info" id="orch-info" aria-live="polite"><p class="kicker">Pick a section</p><h2>Who sits where</h2><p>Strings sit at the front, closest to the conductor. Woodwind are in the middle, brass behind them and percussion at the back: the loudest instruments sit furthest away.</p><button type="button" class="button" id="orch-quiz">Quiz: which section is playing?</button></aside></div>',
  setup(){
   const info=$('#orch-info'),player=new Audio();player.preload='none';
   SIM_CLEAN.push(()=>{player.pause();player.src='';});
   let quiz=null,score=[0,0];
   const svgEl=$('.orch');
   const mark=(ids,cls)=>svgEl.querySelectorAll('.seat').forEach(g=>g.classList.toggle(cls,ids.includes(g.dataset.seat)));
   const playRec=rec=>{player.pause();player.src=SR.MEDIA+rec+'.mp3';player.currentTime=0;player.play().catch(()=>{});};
   const show=id=>{
    const [,n,f,rec,inst,range,how,role]=ORCH.find(o=>o[0]===id);
    mark([id],'on');
    info.innerHTML='<p class="kicker" style="--hue:'+FAM[f][1]+'">'+FAM[f][0]+'</p><h2>'+n+'</h2><p><b>How it sounds:</b> '+how+'</p><p><b>Its job:</b> '+role+'</p>'+rangeBar(range)+
     '<div class="row"><button type="button" class="button" data-rec="'+rec+'">▶ Recording</button>'+(inst?'<button type="button" class="secondary" data-scale="'+inst+'" data-lo="'+range[0]+'" data-hi="'+range[1]+'">Low to high</button>':'')+'</div><button type="button" class="sr-link" id="orch-quiz">Quiz: which section is playing?</button>';
    playRec(rec);
   };
   const ask=()=>{
    const pool=ORCH.filter((o,i,a)=>a.findIndex(x=>x[3]===o[3])===i);
    quiz=SR.pick(pool);mark([],'on');
    info.innerHTML='<p class="kicker">Quiz · '+score[0]+' / '+score[1]+'</p><h2>Which section is playing?</h2><p>Listen, then click its place in the orchestra.</p><div class="row"><button type="button" class="button" data-rec="'+quiz[3]+'">▶ Play again</button><button type="button" class="secondary" id="orch-quiz-end">Stop the quiz</button></div>';
    playRec(quiz[3]);
   };
   svgEl.addEventListener('click',e=>{
    const g=e.target.closest('[data-seat]');if(!g)return;
    if(!quiz)return show(g.dataset.seat);
    const o=ORCH.find(x=>x[0]===g.dataset.seat),ok=o[3]===quiz[3];score[1]++;if(ok)score[0]++;
    const right=ORCH.filter(x=>x[3]===quiz[3]).map(x=>x[0]);mark(right,'on');
    info.innerHTML='<p class="kicker">Quiz · '+score[0]+' / '+score[1]+'</p><h2 class="'+(ok?'good':'bad')+'">'+(ok?'Yes: ':'Not quite: it was ')+quiz[1].toLowerCase()+'</h2><p>'+quiz[7]+'</p><div class="row"><button type="button" class="button" id="orch-next">Next sound</button><button type="button" class="secondary" id="orch-quiz-end">Stop the quiz</button></div>';
    if(!ok&&typeof recordAttempt==='function')recordAttempt('Orchestra quiz','Which section is playing?',o[1],0,1,'It was '+quiz[1]+'.');
   });
   svgEl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.closest('[data-seat]')?.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
   $('.fam-keys').addEventListener('click',e=>{const b=e.target.closest('[data-fam]');if(!b)return;const k=b.dataset.fam;quiz=null;mark(ORCH.filter(o=>o[2]===k).map(o=>o[0]),'on');info.innerHTML='<p class="kicker" style="--hue:'+FAM[k][1]+'">Family</p><h2>'+FAM[k][0]+'</h2><p>'+FAM[k][2]+'</p><ul class="plain">'+ORCH.filter(o=>o[2]===k).map(o=>'<li><button type="button" class="sr-link" data-show="'+o[0]+'">'+o[1]+'</button></li>').join('')+'</ul>';});
   info.addEventListener('click',e=>{
    const t=e.target;
    if(t.closest('[data-rec]'))playRec(t.closest('[data-rec]').dataset.rec);
    if(t.closest('[data-show]'))show(t.closest('[data-show]').dataset.show);
    if(t.closest('[data-scale]')){const b=t.closest('[data-scale]'),lo=+b.dataset.lo,hi=+b.dataset.hi;player.pause();const notes=[];for(let m=lo;m<=hi;m+=m<hi-12?3:2)notes.push(m);SR.play(notes.slice(0,16).map((m,i)=>({t:i*.18,midi:m,dur:.3,inst:b.dataset.scale,vol:.5})));}
    if(t.id==='orch-quiz'||t.id==='orch-next')ask();
    if(t.id==='orch-quiz-end'){quiz=null;player.pause();mark([],'on');info.innerHTML='<p class="kicker">Quiz finished</p><h2>'+score[0]+' out of '+score[1]+'</h2><p>Click any section to explore it again.</p><button type="button" class="button" id="orch-quiz">Try again</button>';score=[0,0];}
   });
  }};

 // ---------------------------------------------------------------- 2. sound waves
 const WAVES={sine:['Pure tone','Only the fundamental: a tuning fork or a whistle.',[1],[1]],triangle:['Soft and hollow','Odd harmonics, fading fast: close to a flute.',[1,0,1/9,0,1/25,0,1/49,0],[1,1,-1,1,1,1,-1,1]],square:['Hollow and reedy','Odd harmonics only: close to a clarinet in its low register.',[1,0,1/3,0,1/5,0,1/7,0],[1,1,1,1,1,1,1,1]],saw:['Bright and buzzy','Every harmonic: close to a bowed violin or a trumpet.',[1,1/2,1/3,1/4,1/5,1/6,1/7,1/8],[1,1,1,1,1,1,1,1]]};
 const REAL=[['flute','Flute'],['clarinet','Clarinet'],['violin','Violin'],['trumpet','Trumpet'],['piano','Piano']];
 const noteOf=f=>{const m=Math.round(69+12*Math.log2(f/440));return [m,SR.spell(m).label];};
 const waves={name:'Sound waves',sub:'Pitch, loudness and timbre you can see',
  page:()=>head('Sound waves','Every sound is a wave. Higher pitch means a higher frequency, louder means a bigger amplitude, and timbre comes from the mix of harmonics. Change one at a time and listen.')+
   '<div class="sim wave-sim"><div class="wave-view"><canvas id="wave-c" width="800" height="300" aria-label="Waveform"></canvas><p class="wave-read" id="wave-read"></p><canvas id="spec-c" width="800" height="180" aria-label="Harmonics"></canvas></div>'+
   '<div class="wave-ctl"><button type="button" class="button" id="wave-play" aria-pressed="false">▶ Play tone</button>'+
   '<div class="seg" id="wave-type">'+Object.entries(WAVES).map(([k,w],i)=>'<button type="button" data-w="'+k+'"'+(i?'':' aria-pressed="true"')+'>'+w[0]+'</button>').join('')+'</div><p class="small" id="wave-say"></p>'+
   '<label>Pitch (frequency) <input type="range" id="wave-f" min="110" max="880" value="220" step="1"></label><label>Loudness (amplitude) <input type="range" id="wave-v" min="0" max="100" value="60"></label>'+
   '<fieldset class="harm"><legend>Build a timbre: the first eight harmonics</legend><div id="harm">'+Array.from({length:8},(_,i)=>'<label><input type="range" min="0" max="100" value="'+(i?0:100)+'" data-h="'+i+'" aria-label="Harmonic '+(i+1)+'" orient="vertical"><span>'+(i+1)+'</span></label>').join('')+'</div></fieldset>'+
   '<div class="real"><p class="small muted">Compare a real instrument at this pitch (live spectrum):</p><div class="row">'+REAL.map(([k,n])=>'<button type="button" class="secondary" data-real="'+k+'">'+n+'</button>').join('')+'</div></div></div></div>',
  setup(){
   const wc=$('#wave-c'),sc=$('#spec-c'),wx=wc.getContext('2d'),sx=sc.getContext('2d'),read=$('#wave-read'),fR=$('#wave-f'),vR=$('#wave-v');
   let amps=[1,0,0,0,0,0,0,0],signs=[1,1,1,1,1,1,1,1],osc=null,gain=null,live=0,raf=0;
   const css=getComputedStyle(document.body),ink=css.getPropertyValue('--ink').trim()||'#13204a',acc=css.getPropertyValue('--accent').trim()||'#3f51d6';
   const draw=()=>{
    const f=+fR.value,v=+vR.value/100,W=wc.width,H=wc.height,cyc=f/110*1.5;
    wx.clearRect(0,0,W,H);wx.strokeStyle='rgba(20,30,80,.12)';wx.lineWidth=1;wx.beginPath();wx.moveTo(0,H/2);wx.lineTo(W,H/2);wx.stroke();
    const tot=amps.reduce((a,b)=>a+b,0)||1;
    wx.strokeStyle=acc;wx.lineWidth=3;wx.beginPath();
    for(let x=0;x<=W;x+=2){const ph=x/W*cyc*2*Math.PI;let y=0;amps.forEach((a,i)=>y+=signs[i]*a*Math.sin((i+1)*ph));wx[x?'lineTo':'moveTo'](x,H/2-y/tot*v*H*.44);}
    wx.stroke();
    const [m,nm]=noteOf(f);
    read.innerHTML='<b>'+f+' Hz</b> · nearest note '+nm+' · one cycle lasts '+(1000/f).toFixed(2)+' ms · amplitude '+Math.round(v*100)+'%';
    if(!live)drawSpec(null);
   };
   const drawSpec=an=>{
    const W=sc.width,H=sc.height;sx.clearRect(0,0,W,H);
    sx.fillStyle='rgba(20,30,80,.55)';sx.font='13px Jost, sans-serif';
    if(an){
     const d=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(d);const ny=SR.context().sampleRate/2,maxF=4000,n=Math.floor(d.length*maxF/ny);
     sx.fillStyle=acc;for(let i=0;i<n;i++){const h=d[i]/255*(H-24);sx.fillRect(i/n*W,H-20-h,Math.max(1,W/n-.5),h);}
     sx.fillStyle='rgba(20,30,80,.55)';[0,1000,2000,3000,4000].forEach(f=>sx.fillText(f+' Hz',f/maxF*W+(f?-40:2),H-4));
     return;
    }
    const f=+fR.value,bw=W/9;
    amps.forEach((a,i)=>{const h=a*(H-40);sx.fillStyle=acc;sx.globalAlpha=.85;sx.fillRect(bw*(i+.6),H-22-h,bw*.5,h);sx.globalAlpha=1;sx.fillStyle='rgba(20,30,80,.6)';sx.fillText((f*(i+1))+' Hz',bw*(i+.55),H-6);});
   };
   const wave=()=>{const c=SR.context(),real=new Float32Array(9),imag=new Float32Array(9);amps.forEach((a,i)=>imag[i+1]=a*signs[i]);return c.createPeriodicWave(real,imag);};
   const setSliders=()=>document.querySelectorAll('[data-h]').forEach(r=>r.value=Math.round(amps[+r.dataset.h]*100));
   const update=()=>{draw();if(osc){const c=SR.context();osc.frequency.setTargetAtTime(+fR.value,c.currentTime,.02);gain.gain.setTargetAtTime(+vR.value/100*.35,c.currentTime,.03);osc.setPeriodicWave(wave());}};
   const stopTone=()=>{if(!osc)return;const c=SR.context();gain.gain.setTargetAtTime(0,c.currentTime,.03);const o=osc;setTimeout(()=>{try{o.stop();}catch{}},150);osc=null;$('#wave-play').textContent='▶ Play tone';$('#wave-play').setAttribute('aria-pressed','false');};
   SIM_CLEAN.push(()=>{stopTone();cancelAnimationFrame(raf);});
   $('#wave-play').onclick=()=>{
    if(osc)return stopTone();
    const c=SR.context();c.resume?.();osc=c.createOscillator();gain=c.createGain();gain.gain.value=0;osc.setPeriodicWave(wave());osc.frequency.value=+fR.value;osc.connect(gain).connect(SR.out());osc.start();
    gain.gain.setTargetAtTime(+vR.value/100*.35,c.currentTime,.03);
    $('#wave-play').textContent='■ Stop';$('#wave-play').setAttribute('aria-pressed','true');
   };
   $('#wave-type').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const w=WAVES[b.dataset.w];amps=Array.from({length:8},(_,i)=>w[2][i]||0);signs=Array.from({length:8},(_,i)=>w[3][i]||1);document.querySelectorAll('#wave-type button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));$('#wave-say').textContent=w[1];setSliders();update();};
   $('#harm').oninput=e=>{const r=e.target.closest('[data-h]');if(!r)return;amps[+r.dataset.h]=r.value/100;document.querySelectorAll('#wave-type button').forEach(x=>x.setAttribute('aria-pressed','false'));$('#wave-say').textContent='Your own mix of harmonics.';update();};
   fR.oninput=update;vR.oninput=update;
   document.querySelector('.real').onclick=e=>{
    const b=e.target.closest('[data-real]');if(!b)return;stopTone();
    const [m]=noteOf(+fR.value),an=SR.analyser();SR.note(Math.max(48,Math.min(84,m)),b.dataset.real,2,.7);
    live=performance.now();cancelAnimationFrame(raf);
    const loop=()=>{drawSpec(an);if(performance.now()-live<2200)raf=requestAnimationFrame(loop);else{live=0;drawSpec(null);}};loop();
   };
   $('#wave-say').textContent=WAVES.sine[1];
   draw();
  }};

 // ---------------------------------------------------------------- 3. beat lab
 const METRES={'2/4':[2,4,'Simple duple'],'3/4':[3,4,'Simple triple'],'4/4':[4,4,'Simple quadruple'],'6/8':[2,3,'Compound duple'],'5/4':[5,2,'Irregular: 3 + 2'],'7/8':[7,1,'Irregular: 2 + 2 + 3']};
 const ROWS=[['hat','Hi-hat'],['wood','Woodblock'],['clave','Clave'],['snare','Snare'],['kick','Bass drum']];
 // preset: [name, metre, bars, tempo, {row:[steps]}, what to listen for]
 const BEATS=[
  ['Rock beat','4/4',1,104,{hat:[0,2,4,6,8,10,12,14],snare:[4,12],kick:[0,7,8]},'Backbeat: the snare hits beats 2 and 4 while the hi-hat keeps quavers.'],
  ['Four on the floor','4/4',1,124,{hat:[2,6,10,14],kick:[0,4,8,12],snare:[4,12]},'Dance music: the bass drum on every beat, the hi-hat on the off-beats.'],
  ['Son clave (3–2)','4/4',2,100,{clave:[0,3,6,20,24],kick:[0,8,16,24],hat:[0,4,8,12,16,20,24,28]},'The Cuban clave: three notes, then two. Its syncopation holds salsa together.'],
  ['Habanera','2/4',2,80,{kick:[0,3,4,6,8,11,12,14],wood:[0,4,8,12]},'Dotted quaver, semiquaver, two quavers: the rhythm of Bizet’s Habanera and the tango.'],
  ['March','2/4',2,112,{kick:[0,8],snare:[4,6,7,12,14,15],hat:[0,4,8,12]},'Strong–weak, strong–weak: two beats in a bar for marching feet.'],
  ['Waltz','3/4',2,150,{kick:[0,12],snare:[4,8,16,20]},'Oom–pah–pah: a strong first beat and two lighter ones.'],
  ['Jig','6/8',2,116,{kick:[0,3,6,9],hat:[0,1,2,3,4,5,6,7,8,9,10,11],wood:[0,6]},'Compound time: two dotted-crotchet beats, each split into three quavers.'],
  ['Five beats','5/4',2,170,{kick:[0,10],snare:[6,16],hat:[0,2,4,6,8,10,12,14,16,18],wood:[0,6,10,16]},'Five crotchets grouped 3 + 2, as in a famous jazz piece in 5/4.'],
  ['Balkan 7/8','7/8',2,260,{kick:[0,7],snare:[4,11],clave:[0,2,4,7,9,11]},'Irregular metre: seven quavers grouped 2 + 2 + 3, so the last beat feels longer.'],
  ['Empty grid','4/4',1,100,{},'Click squares to build your own rhythm.']
 ];
 let noiseBuf=null;
 function drum(kind,when,accent=1){
  const c=SR.context();if(!c)return;const out=SR.out();
  if(kind==='clave'||kind==='wood'){SR.hit(kind==='clave'?76:72,kind==='clave'?'clave':'woodblock',when,.2,.5*accent);return;}
  if(!noiseBuf){noiseBuf=c.createBuffer(1,c.sampleRate*.4,c.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const g=c.createGain();g.connect(out);
  if(kind==='kick'){const o=c.createOscillator();o.frequency.setValueAtTime(140,when);o.frequency.exponentialRampToValueAtTime(42,when+.14);g.gain.setValueAtTime(.95*accent,when);g.gain.exponentialRampToValueAtTime(.001,when+.4);o.connect(g);o.start(when);o.stop(when+.42);SR.track(o);return;}
  const n=c.createBufferSource();n.buffer=noiseBuf;const f=c.createBiquadFilter();
  if(kind==='snare'){f.type='highpass';f.frequency.value=1200;g.gain.setValueAtTime(.55*accent,when);g.gain.exponentialRampToValueAtTime(.001,when+.18);const o=c.createOscillator(),og=c.createGain();o.type='triangle';o.frequency.value=190;og.gain.setValueAtTime(.35*accent,when);og.gain.exponentialRampToValueAtTime(.001,when+.08);o.connect(og).connect(out);o.start(when);o.stop(when+.1);SR.track(o);}
  else{f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(.28*accent,when);g.gain.exponentialRampToValueAtTime(.001,when+.05);}
  n.connect(f).connect(g);n.start(when);n.stop(when+.25);SR.track(n);
 }
 const beats={name:'Beat lab',sub:'Build rhythms in any metre and hear them loop',
  page:()=>head('Beat lab','Metre is how beats group into bars. Pick a pattern, listen to where the accents fall, then click the grid to change it. Each column is one subdivision; the darker lines mark the beats.')+
   '<div class="sim beat-sim"><div class="beat-top"><button type="button" class="button" id="beat-play">▶ Play</button><label>Pattern <select id="beat-preset">'+BEATS.map((b,i)=>'<option value="'+i+'">'+b[0]+' · '+b[1]+'</option>').join('')+'</select></label><label>Time <select id="beat-metre">'+Object.keys(METRES).map(k=>'<option>'+k+'</option>').join('')+'</select></label><label class="tempo">Tempo <input type="range" id="beat-bpm" min="50" max="280" value="104"><b id="beat-bpm-n"></b></label></div>'+
   '<p class="beat-say" id="beat-say"></p><div class="beat-grid" id="beat-grid"></div><p class="small muted" id="beat-metre-say"></p></div>',
  setup(){
   let metre='4/4',bars=1,grid={},stopLoop=null;
   const sel=$('#beat-preset'),ms=$('#beat-metre'),bpm=$('#beat-bpm'),g=$('#beat-grid');
   const shape=()=>{const [b,s]=METRES[metre];return {beats:b,sub:s,steps:b*s*bars};};
   const groupStart=i=>{const {sub}=shape();if(metre==='7/8'){const p=i%7;return p===0||p===2||p===4;}return i%sub===0;};
   const beatNo=i=>{const {sub}=shape();if(metre==='7/8'){const p=i%7;return p===0?1:p===2?2:p===4?3:0;}return i%sub===0?(i/sub)%METRES[metre][0]+1:0;};
   const draw=()=>{
    const {steps}=shape();
    g.style.setProperty('--steps',steps);
    g.innerHTML='<span></span>'+Array.from({length:steps},(_,i)=>'<span class="cnt'+(groupStart(i)?' beat':'')+'">'+(beatNo(i)||'·')+'</span>').join('')+
     ROWS.map(([k,n])=>'<b>'+n+'</b>'+Array.from({length:steps},(_,i)=>'<button type="button" data-r="'+k+'" data-i="'+i+'" class="'+(groupStart(i)?'beat ':'')+(grid[k]?.includes(i)?'on':'')+'" aria-label="'+n+', step '+(i+1)+'" aria-pressed="'+!!grid[k]?.includes(i)+'"></button>').join('')).join('');
    const [b,s,txt]=METRES[metre];$('#beat-metre-say').textContent=metre+': '+txt+(s===3?'. Each beat is a dotted crotchet, split into three quavers.':metre==='7/8'?'.':'. '+b+' beats in a bar.');
   };
   const load=i=>{const [,m,b,t,pat,say]=BEATS[i];metre=m;bars=b;grid=JSON.parse(JSON.stringify(pat));bpm.value=t;ms.value=m;$('#beat-say').textContent=say;tempoLbl();draw();};
   const tempoLbl=()=>{$('#beat-bpm-n').textContent=bpm.value+' bpm · '+ITAL(+bpm.value);};
   const stepLen=()=>{const {sub}=shape();return 60/+bpm.value/(metre==='7/8'?1:sub)*(metre==='7/8'?.5:1);};
   const stop=()=>{stopLoop?.();stopLoop=null;$('#beat-play').textContent='▶ Play';g.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));};
   SIM_CLEAN.push(()=>{stopLoop?.();});
   $('#beat-play').onclick=()=>{
    if(stopLoop)return stop();
    SR.context()?.resume?.();$('#beat-play').textContent='■ Stop';
    stopLoop=looper(stepLen,(n,when)=>{
     const {steps}=shape(),i=n%steps,first=beatNo(i)===1;
     ROWS.forEach(([k])=>{if(grid[k]?.includes(i))drum(k,when,first?1:groupStart(i)?.8:.6);});
     at(when,()=>{g.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));g.querySelectorAll('[data-i="'+i+'"]').forEach(x=>x.classList.add('now'));});
    });
   };
   g.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;const k=b.dataset.r,i=+b.dataset.i;grid[k]||=[];const on=grid[k].includes(i);grid[k]=on?grid[k].filter(x=>x!==i):[...grid[k],i];b.classList.toggle('on',!on);b.setAttribute('aria-pressed',String(!on));if(!on&&!stopLoop)drum(k,SR.now()+.01);};
   sel.onchange=()=>load(+sel.value);
   ms.onchange=()=>{metre=ms.value;const {steps}=shape();bars=steps<10?2:1;grid={};$('#beat-say').textContent='An empty bar of '+metre+'. The counts above show where the beats fall.';draw();};
   bpm.oninput=tempoLbl;
   load(0);
  }};

 // ---------------------------------------------------------------- 4. texture
 const SATB=[[76,67,60,48],[77,69,60,53],[79,71,62,55],[79,72,64,48],[81,72,64,57],[77,69,62,50],[74,71,67,43],[72,67,64,48]];
 const BEAT=.62;
 const FJ=[[60,1],[62,1],[64,1],[60,1],[60,1],[62,1],[64,1],[60,1],[64,1],[65,1],[67,2],[64,1],[65,1],[67,2]];
 const PENTA=[[67,1],[69,1],[72,2],[69,1],[67,1],[64,2],[62,1],[64,1],[67,2],[64,1],[62,1],[60,2]];
 const seq=(mel,shift=0,start=0,len=BEAT)=>{let t=start;return mel.map(([m,d])=>{const n=[t,d*len*.97,m+shift];t+=d*len;return n;});};
 const TEXTURES={
  mono:{name:'Monophonic',words:'One melody line, no harmony: plainchant, a solo folk song, unison singing.',parts:()=>[{n:'Melody',inst:'flute',c:'#3f51d6',notes:SATB.map((c,i)=>[i*BEAT,BEAT*.97,c[0]])}]},
  drone:{name:'Melody and drone',words:'A melody over a held note or fifth: Medieval music, bagpipes, the tanpura in Indian classical music.',parts:()=>[{n:'Melody',inst:'violin',c:'#3f51d6',notes:seq(PENTA,0,0,.42)},{n:'Drone',inst:'cello',c:'#59607a',notes:[[0,PENTA.reduce((a,b)=>a+b[1],0)*.42,48],[0,PENTA.reduce((a,b)=>a+b[1],0)*.42,55]]}]},
  homo:{name:'Homophonic',words:'All the parts move together in the same rhythm, as chords: a hymn or chorale. Also called chordal.',parts:()=>['Soprano','Alto','Tenor','Bass'].map((n,p)=>({n,inst:'piano',c:['#3f51d6','#2a9a74','#cf8d12','#d1566c'][p],notes:SATB.map((c,i)=>[i*BEAT,BEAT*.97,c[p]])}))},
  mel:{name:'Melody and accompaniment',words:'A clear tune on top, supported by chords below: most songs, and the Classical style with its Alberti bass.',parts:()=>[{n:'Melody',inst:'violin',c:'#3f51d6',notes:SATB.map((c,i)=>[i*BEAT,BEAT*.97,c[0]])},{n:'Accompaniment',inst:'piano',c:'#2a9a74',notes:SATB.flatMap((c,i)=>[c[3]+12,c[1]-12+(c[1]-12<c[3]+12?12:0),c[2],c[1]-12+(c[1]-12<c[3]+12?12:0)].map((m,j)=>[i*BEAT+j*BEAT/4,BEAT/4*.95,m]))}]},
  poly:{name:'Polyphonic (imitative)',words:'Several independent melodies at once. Here each voice enters with the same tune, a round: imitation and canon are contrapuntal.',parts:()=>[0,1,2].map(v=>({n:'Voice '+(v+1),inst:['flute','clarinet','cello'][v],c:['#3f51d6','#2a9a74','#d1566c'][v],notes:seq(FJ,[12,0,-12][v],v*4*.4,.4)}))},
  het:{name:'Heterophonic',words:'Two or more versions of the same melody at once, one decorated: Chinese sizhu, folk fiddle and voice, gamelan.',parts:()=>{const plain=seq(PENTA,0,0,.42),orn=[];plain.forEach(([t,d,m],i)=>{if(i%3===1&&d>.3){orn.push([t,d/2,m+2],[t+d/2,d/2,m]);}else orn.push([t,d,m+12]);});return [{n:'Melody',inst:'violin',c:'#3f51d6',notes:plain},{n:'Decorated',inst:'flute',c:'#cf8d12',notes:orn}];}}
 };
 const texture={name:'Textures',sub:'See how the parts fit together, then mute them',
  page:()=>head('Textures','Texture is how many layers there are and how they relate. Each picture is a piano roll: time runs left to right, higher notes sit higher. Press a part’s name to mute it.')+
   '<div class="sim tex-sim"><div class="seg" id="tex-mode">'+Object.entries(TEXTURES).map(([k,t],i)=>'<button type="button" data-t="'+k+'"'+(i?'':' aria-pressed="true"')+'>'+t.name+'</button>').join('')+'</div>'+
   '<div class="tex-body"><div class="roll-wrap"><svg class="roll" id="tex-roll" viewBox="0 0 800 260" preserveAspectRatio="none"></svg><i class="playhead" id="tex-head"></i></div><aside><h2 id="tex-name"></h2><p id="tex-words"></p><div class="parts" id="tex-parts"></div><button type="button" class="button" id="tex-play">▶ Play</button></aside></div></div>',
  setup(){
   let mode='mono',parts=[],muted=new Set(),playing=false;
   const roll=$('#tex-roll'),headEl=$('#tex-head');
   const total=()=>Math.max(...parts.flatMap(p=>p.notes.map(([t,d])=>t+d)));
   const draw=()=>{
    const all=parts.flatMap(p=>p.notes.map(n=>n[2])),lo=Math.min(...all)-2,hi=Math.max(...all)+2,T=total(),H=260,W=800,rh=Math.max(4,Math.min(14,H/(hi-lo)));
    let s='';for(let m=lo;m<=hi;m++)if(m%12===0)s+='<line x1="0" x2="800" y1="'+(H-(m-lo)/(hi-lo)*H)+'" y2="'+(H-(m-lo)/(hi-lo)*H)+'" class="cline"/>';
    parts.forEach((p,pi)=>{s+='<g class="'+(muted.has(pi)?'mute':'')+'" fill="'+p.c+'">'+p.notes.map(([t,d,m])=>'<rect x="'+(t/T*W)+'" y="'+(H-(m-lo)/(hi-lo)*H-rh/2)+'" width="'+Math.max(3,d/T*W-1.5)+'" height="'+rh+'" rx="'+Math.min(4,rh/2)+'"/>').join('')+'</g>';});
    roll.innerHTML=s;
    $('#tex-parts').innerHTML=parts.map((p,i)=>'<button type="button" data-p="'+i+'" style="--c:'+p.c+'" aria-pressed="'+!muted.has(i)+'">'+p.n+'<small>'+SR.names[p.inst]+'</small></button>').join('');
   };
   const set=k=>{mode=k;const t=TEXTURES[k];parts=t.parts();muted=new Set();$('#tex-name').textContent=t.name;$('#tex-words').textContent=t.words;stop();draw();};
   const stop=()=>{SR.stop();playing=false;headEl.style.transition='none';headEl.style.transform='translateX(0)';headEl.classList.remove('on');$('#tex-play').textContent='▶ Play';};
   SIM_CLEAN.push(()=>{});
   $('#tex-mode').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;document.querySelectorAll('#tex-mode button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));set(b.dataset.t);};
   $('#tex-parts').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const i=+b.dataset.p;muted.has(i)?muted.delete(i):muted.add(i);const was=playing;draw();if(was){stop();go();}};
   const go=()=>{
    const ev=parts.flatMap((p,pi)=>muted.has(pi)?[]:p.notes.map(([t,d,m])=>({t,midi:m,dur:d,inst:p.inst,vol:.5})));
    if(!ev.length)return;const T=total();
    ev.push({t:0,midi:60,dur:.01,vol:0,on:()=>{headEl.classList.add('on');headEl.style.transition='none';headEl.style.transform='translateX(0)';requestAnimationFrame(()=>{headEl.style.transition='transform '+T+'s linear';headEl.style.transform='translateX('+headEl.parentElement.clientWidth+'px)';});}});
    playing=true;$('#tex-play').textContent='■ Stop';
    SR.play(ev,{onEnd:stop});
   };
   $('#tex-play').onclick=()=>playing?stop():go();
   set('mono');
  }};

 // ---------------------------------------------------------------- 5. form builder
 const FB_PRE=[['Binary','AB'],['Ternary','ABA'],['Rondo','ABACA'],['Theme and variations','AVWX'],['Arch','ABCBA'],['Strophic','AAA']];
 const form={name:'Form builder',sub:'Arrange sections and hear the shape',
  page:()=>head('Form builder','Add sections to the timeline and play it: a new letter means new music, the same letter means it returns. Click a section in the timeline to take it out.')+
   '<div class="sim form-sim"><div class="row" id="fb-add">'+['A','B','C','V'].map(k=>'<button type="button" class="blk" data-add="'+k+'" style="--c:'+LETTER_COL[k]+'">+ '+(k==='V'?'A varied (A¹)':k)+'</button>').join('')+'</div>'+
   '<div class="fb-line" id="fb-line" aria-live="polite"></div><p class="fb-name" id="fb-name"></p>'+
   '<div class="row"><button type="button" class="button" id="fb-play">▶ Play the form</button><button type="button" class="secondary" id="fb-clear">Clear</button></div>'+
   '<p class="small muted">Or start from a form:</p><div class="row">'+FB_PRE.map(([n,b])=>'<button type="button" class="chip" data-pre="'+b+'">'+n+'</button>').join('')+'</div></div>',
  setup(){
   let line='ABA';
   const el=$('#fb-line');
   const name=()=>{const f=FORMS.find(f=>f.blocks===line)||(line==='ABCBA'?{name:'Arch form',d:'Sections mirror around a centre: A B C B A. Used by Bartók.'}:null);return f?'<b>'+f.name+'.</b> '+f.d:line.length?'Not a standard form, but you can still hear how it returns'+(new Set(line).size<line.length?' to earlier music.':'… it never does: that is through-composed.'):'Add sections above.';};
   const draw=()=>{el.innerHTML=[...line].map((b,i)=>'<button type="button" data-i="'+i+'" style="--c:'+LETTER_COL[b]+'" aria-label="Remove section '+(i+1)+'">'+LETTER_NAME[b]+'</button>').join('')||'<span class="muted">Empty</span>';$('#fb-name').innerHTML=name();};
   $('#fb-add').onclick=e=>{const b=e.target.closest('[data-add]');if(b&&line.length<9){line+=b.dataset.add;draw();}};
   el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;line=line.slice(0,i)+line.slice(i+1);SR.stop();draw();};
   document.querySelector('.form-sim').addEventListener('click',e=>{const p=e.target.closest('[data-pre]');if(p){line=p.dataset.pre;SR.stop();draw();}});
   $('#fb-clear').onclick=()=>{line='';SR.stop();draw();};
   $('#fb-play').onclick=()=>{if(!line)return;const spans=[...el.children];SR.play(formEvents(line,i=>spans.forEach((s,j)=>s.classList.toggle('now',i===j))),{onEnd:()=>spans.forEach(s=>s.classList.remove('now'))});};
   draw();
  }};

 // ---------------------------------------------------------------- 6. chord looper
 const QUAL={maj:[[0,4,7],''],min:[[0,3,7],'m'],dim:[[0,3,6],'°'],dom7:[[0,4,7,10],'7']};
 const NUM={major:{I:[0,0,'maj'],ii:[2,1,'min'],iii:[4,2,'min'],IV:[5,3,'maj'],V:[7,4,'maj'],V7:[7,4,'dom7'],vi:[9,5,'min'],'vii°':[11,6,'dim']},minor:{i:[0,0,'min'],'ii°':[2,1,'dim'],III:[3,2,'maj'],iv:[5,3,'min'],V:[7,4,'maj'],V7:[7,4,'dom7'],VI:[8,5,'maj'],VII:[10,6,'maj']}};
 const KEYS=[['C major',60,'major',0],['G major',55,'major',1],['D major',62,'major',2],['F major',53,'major',-1],['B♭ major',58,'major',-2],['A minor',57,'minor',0],['E minor',52,'minor',1],['D minor',62,'minor',-1]];
 const PROGS=[['Pop: I–V–vi–IV','major',['I','V','vi','IV']],['Perfect cadence: I–IV–V–I','major',['I','IV','V7','I']],['Doo-wop: I–vi–IV–V','major',['I','vi','IV','V']],['Jazz: ii–V–I','major',['ii','V7','I','I']],['Interrupted: I–IV–V–vi','major',['I','IV','V','vi']],['Plagal: I–IV–I','major',['I','IV','I','I']],['Canon: I–V–vi–iii–IV–I–IV–V','major',['I','V','vi','iii','IV','I','IV','V']],['Andalusian: i–VII–VI–V','minor',['i','VII','VI','V']],['Minor: i–iv–V–i','minor',['i','iv','V7','i']]];
 const STYLES=[['block','Block chords'],['arp','Arpeggios'],['alberti','Alberti bass'],['waltz','Waltz (oom–pah–pah)'],['strum','Strummed']];
 const CAD=(a,b,mode)=>{const V=x=>x==='V'||x==='V7',I=x=>x==='I'||x==='i';if(V(a)&&I(b))return 'Perfect cadence (V–I): sounds finished.';if((a==='IV'||a==='iv')&&I(b))return 'Plagal cadence (IV–I): the “Amen” ending.';if(V(a)&&(b==='vi'||b==='VI'))return 'Interrupted cadence (V–vi): a surprise.';if(V(b))return 'Imperfect cadence (… –V): sounds unfinished.';return '';};
 const chords={name:'Chord looper',sub:'Loop progressions, hear cadences, improvise on top',
  page:()=>head('Chord looper','Choose a key and a progression, pick how it is played, and let it loop. The chord’s notes light up on the keyboard: play them on top to improvise a melody that fits.')+
   '<div class="sim chord-sim"><div class="beat-top"><button type="button" class="button" id="ch-play">▶ Play</button><label>Key <select id="ch-key">'+KEYS.map((k,i)=>'<option value="'+i+'">'+k[0]+'</option>').join('')+'</select></label><label>Progression <select id="ch-prog"></select></label><label>Style <select id="ch-style">'+STYLES.map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select></label><label>Sound <select id="ch-inst"><option value="piano">Piano</option><option value="harpsichord">Harpsichord</option><option value="guitar">Guitar</option></select></label><label class="tempo">Tempo <input type="range" id="ch-bpm" min="50" max="160" value="96"><b id="ch-bpm-n"></b></label></div>'+
   '<div class="ch-slots" id="ch-slots"></div><div class="ch-now"><div id="ch-staff"></div><div><h2 id="ch-name">Press play</h2><p id="ch-cad" class="small"></p></div></div><div id="ch-kb"></div><p class="small muted">'+(matchMedia('(hover:hover)').matches?'Use the keyboard or the letter keys A–K to play along. ':'')+'Lit keys belong to the chord now sounding.</p></div>',
  setup(){
   let key=KEYS[0],prog=['I','V','vi','IV'],cur=-1,stopLoop=null;
   const ps=$('#ch-prog'),bpm=$('#ch-bpm');
   const fillProgs=()=>{const list=PROGS.filter(p=>p[1]===key[2]);ps.innerHTML=list.map((p,i)=>'<option value="'+i+'">'+p[0]+'</option>').join('');prog=[...list[0][2]];};
   const chordOf=num=>{const [semi,deg,q]=NUM[key[2]][num],root=key[1]+semi,r=root>66?root-12:root;const flats=key[3]<0||(key[2]==='minor'&&key[3]<=0&&(semi===3||semi===8||semi===10));return {num,root:r,notes:QUAL[q][0].map(x=>r+x),q,flats};};
   const nameOf=c=>{const sp=SR.spell(c.root,c.flats);return sp.name+QUAL[c.q][1];};
   const spelled=c=>c.notes.map((m,i)=>{const s=SR.spellUp(c.root,m-c.root,i*2,c.flats);return {step:s.step,acc:s.acc,midi:m,label:s.label};});
   const slots=()=>{$('#ch-slots').innerHTML=prog.map((n,i)=>'<label class="'+(i===cur?'now':'')+'"><select data-s="'+i+'" aria-label="Chord '+(i+1)+'">'+Object.keys(NUM[key[2]]).map(x=>'<option'+(x===n?' selected':'')+'>'+x+'</option>').join('')+'</select><span>'+nameOf(chordOf(n))+'</span></label>').join('');};
   const kb=SR.keyboard($('#ch-kb'),{from:innerWidth<600?60:48,to:innerWidth<600?79:84,inst:()=>$('#ch-inst').value,keysFor:matchMedia('(hover:hover)').matches?SR.computerKeys(72):null});
   const lit=new Set();
   const show=i=>{
    cur=i;const c=chordOf(prog[i]);
    lit.forEach(m=>$('#ch-kb').querySelector('[data-midi="'+m+'"]')?.classList.remove('tone'));lit.clear();
    for(let m=48;m<=84;m++)if(c.notes.some(n=>(n-m)%12===0)){$('#ch-kb').querySelector('[data-midi="'+m+'"]')?.classList.add('tone');lit.add(m);}
    $('#ch-name').textContent=nameOf(c)+' · '+prog[i];
    $('#ch-staff').innerHTML=SR.staff({clef:'treble',notes:spelled(c),chord:true,key:key[3],width:200,gap:9});
    $('#ch-cad').textContent=CAD(prog[(i-1+prog.length)%prog.length],prog[i],key[2]);
    document.querySelectorAll('#ch-slots label').forEach((l,j)=>l.classList.toggle('now',j===i));
   };
   const beatLen=()=>60/+bpm.value;
   const stop=()=>{stopLoop?.();stopLoop=null;$('#ch-play').textContent='▶ Play';};
   SIM_CLEAN.push(()=>stopLoop?.());
   const voice=(c,style,when,inst)=>{
    const b=beatLen(),bass=c.root-12,up=c.notes,beatsPer=style==='waltz'?3:4;
    const h=(m,t,d,v=.42)=>SR.hit(m,inst,when+t*b,d*b,v);
    if(style==='block'){h(bass,0,beatsPer,.5);up.forEach(m=>h(m,0,beatsPer*.95,.3));}
    if(style==='arp'){h(bass,0,4,.45);const a=[up[0],up[1],up[2],up[0]+12];[...a,...a.slice().reverse()].forEach((m,i)=>h(m,i/2,.6,.36));}
    if(style==='alberti'){const [r,t,f]=[up[0],up[1],up[2]];[r,f,t,f,r,f,t,f].forEach((m,i)=>h(m,i/2,.5,.34));h(bass,0,4,.4);}
    if(style==='waltz'){h(bass,0,1,.5);[1,2].forEach(t=>up.forEach(m=>h(m+12,t,.6,.26)));}
    if(style==='strum'){[0,1,1.5,2.5,3].forEach((t,k)=>[bass,...up].forEach((m,j)=>h(m,t+j*.03*(k%2?-1:1)+(k%2?.12:0),.9,k?.24:.32)));}
   };
   $('#ch-play').onclick=()=>{
    if(stopLoop)return stop();
    SR.context()?.resume?.();const inst=$('#ch-inst').value;SR.warm(inst);
    $('#ch-play').textContent='■ Stop';
    stopLoop=looper(()=>beatLen()*($('#ch-style').value==='waltz'?3:4),(n,when)=>{const i=n%prog.length,c=chordOf(prog[i]);voice(c,$('#ch-style').value,when,$('#ch-inst').value);at(when,()=>show(i));});
   };
   $('#ch-key').onchange=e=>{const was=key[2];key=KEYS[+e.target.value];if(was!==key[2])fillProgs();slots();if(cur>=0)show(Math.min(cur,prog.length-1));};
   ps.onchange=()=>{prog=[...PROGS.filter(p=>p[1]===key[2])[+ps.value][2]];cur=-1;slots();};
   $('#ch-slots').onchange=e=>{const s=e.target.closest('[data-s]');if(!s)return;prog[+s.dataset.s]=s.value;slots();};
   $('#ch-inst').onchange=e=>SR.warm(e.target.value);
   const lbl=()=>$('#ch-bpm-n').textContent=bpm.value+' bpm';bpm.oninput=lbl;lbl();
   const map=SR.computerKeys(72),inv=Object.fromEntries(Object.entries(map).map(([m,k])=>[k.toLowerCase(),+m]));
   if(window.__srKey)removeEventListener('keydown',window.__srKey);
   const onKey=window.__srKey=e=>{if(location.hash!=='#sim-chords')return;if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const m=inv[e.key.toLowerCase()];if(m!=null)kb.press(m);};
   addEventListener('keydown',onKey);
   fillProgs();slots();show(0);cur=-1;$('#ch-cad').textContent='';document.querySelectorAll('#ch-slots label').forEach(l=>l.classList.remove('now'));$('#ch-name').textContent=nameOf(chordOf(prog[0]))+' · '+prog[0];
  }};

 return {'sim-orchestra':orchestra,'sim-waves':waves,'sim-beats':beats,'sim-texture':texture,'sim-form':form,'sim-chords':chords};
})();

// Little pictures for the simulation cards
const SIM_ART={
 'sim-orchestra':'<path d="M20 88a80 80 0 0 1 160 0" fill="none" stroke="#d1566c" stroke-width="16" opacity=".85"/><path d="M44 88a56 56 0 0 1 112 0" fill="none" stroke="#2a9a74" stroke-width="12" opacity=".85"/><path d="M8 88a92 92 0 0 1 184 0" fill="none" stroke="#cf8d12" stroke-width="6" stroke-dasharray="14 6" opacity=".85"/><rect x="90" y="78" width="20" height="10" rx="3" fill="#13204a"/>',
 'sim-waves':'<path d="M0 50q12-40 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0" fill="none" stroke="#3f51d6" stroke-width="3"/><path d="M0 50q6-20 12 0t13 0 12 0 13 0 12 0 13 0 12 0 13 0 12 0 13 0 12 0 13 0 12 0 13 0 12 0 13 0" fill="none" stroke="#d1566c" stroke-width="2" opacity=".7"/><g fill="#3f51d6" opacity=".35">'+[60,34,22,15,11,8,6].map((h,i)=>'<rect x="'+(18+i*24)+'" y="'+(96-h*.4)+'" width="12" height="'+(h*.4)+'"/>').join('')+'</g>',
 'sim-beats':'<g>'+Array.from({length:16},(_,i)=>[0,1,2].map(r=>'<rect x="'+(8+i*11.5)+'" y="'+(18+r*24)+'" width="9" height="18" rx="2" fill="'+(([[0,4,8,12],[4,12],[0,2,4,6,8,10,12,14]][r].includes(i))?['#3f51d6','#d1566c','#2a9a74'][r]:'rgba(19,32,74,.1)')+'"/>').join('')).join('')+'</g>',
 'sim-texture':'<g>'+[[10,'#3f51d6'],[34,'#2a9a74'],[58,'#cf8d12'],[82,'#d1566c']].map(([y,c],p)=>Array.from({length:6},(_,i)=>'<rect x="'+(10+i*30)+'" y="'+(y-4+((i*7+p*3)%9)-4)+'" width="26" height="7" rx="3" fill="'+c+'"/>').join('')).join('')+'</g>',
 'sim-form':'<g font-family="Jost,sans-serif" font-size="18" fill="#fff" text-anchor="middle">'+[['A','#4253c9'],['B','#c0405e'],['A','#4253c9'],['C','#219a7f'],['A','#4253c9']].map(([l,c],i)=>'<rect x="'+(6+i*38)+'" y="34" width="34" height="34" rx="7" fill="'+c+'"/><text x="'+(23+i*38)+'" y="57">'+l+'</text>').join('')+'</g>',
 'sim-chords':'<g>'+Array.from({length:14},(_,i)=>'<rect x="'+(6+i*13.4)+'" y="20" width="12.4" height="64" rx="2" fill="'+([0,2,4,7,9,11].includes(i)?'#ffd27a':'#fff')+'" stroke="rgba(19,32,74,.3)"/>').join('')+[1,2,4,5,6,8,9,11,12].map(i=>'<rect x="'+(i*13.4-1.5)+'" y="20" width="8" height="38" rx="1.5" fill="#13204a"/>').join('')+'</g>'
};
function simsPage(){
 return '<article class="hub-page"><p class="kicker">Score Room · Listen</p><h1>Simulations</h1><p class="lede">Six workbenches for the ideas Paper 1 asks about. Each one plays as soon as you press, and stops when you leave.</p>'+
  '<div class="sim-cards">'+Object.entries(SIMS).map(([k,v])=>'<a href="#'+k+'"><svg viewBox="0 0 200 100" aria-hidden="true">'+SIM_ART[k]+'</svg><strong>'+v.name+'</strong><small>'+v.sub+'</small></a>').join('')+'</div></article>';
}
