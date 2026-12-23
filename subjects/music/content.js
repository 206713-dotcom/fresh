// Score Room reference pages: the notation guide (drawn), forms as diagrams you can play,
// and the composing, performing and exam-technique guides.

// ------------------------------------------------------------------ drawing kit for small notation pictures
const D={
 line:(x1,y1,x2,y2,w=1.2,c='currentColor')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>',
 staff:(x1,x2,top,gap=8)=>Array.from({length:5},(_,i)=>D.line(x1,top+i*gap,x2,top+i*gap,.8)).join(''),
 // a note: kind = 1 semibreve, 2 minim, 4 crotchet, 8 quaver, 16 semiquaver; stems up
 note(x,y,kind,{flag=true,dot=false,stem=30,col='currentColor'}={}){
  const hollow=kind<=2;
  let s='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(kind===1?7.4:6.4)+'" ry="4.6" transform="rotate(-20 '+x+' '+y+')" fill="'+(hollow?'none':col)+'" stroke="'+col+'" stroke-width="'+(hollow?2:0)+'"/>';
  if(kind>1)s+=D.line(x+5.6,y-1,x+5.6,y-stem,1.4,col);
  if(flag&&kind>=8)for(let f=0;f<(kind===16?2:1);f++)s+='<path d="M'+(x+5.6)+' '+(y-stem+f*7)+'q9 7 6 18" fill="none" stroke="'+col+'" stroke-width="1.6"/>';
  if(dot)s+='<circle cx="'+(x+11)+'" cy="'+(y-1)+'" r="1.9" fill="'+col+'"/>';
  return s;
 },
 beam:(x1,x2,y,n=1)=>Array.from({length:n},(_,i)=>'<path d="M'+(x1+5.6)+' '+(y+i*6)+'H'+(x2+5.6)+'" stroke="currentColor" stroke-width="4"/>').join(''),
 rest(x,mid,kind){ // mid = y of the middle staff line, gap 8
  if(kind===1)return '<rect x="'+(x-6)+'" y="'+(mid-8)+'" width="12" height="4.5" fill="currentColor"/>';
  if(kind===2)return '<rect x="'+(x-6)+'" y="'+(mid-4.5)+'" width="12" height="4.5" fill="currentColor"/>';
  if(kind===4)return '<path d="M'+(x-2)+' '+(mid-13)+'l5 6-4 5 5 6q-6-2-5 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>';
  const tail=kind===16?2:1;let s=D.line(x+3,mid-6,x-2,mid+10,1.6);
  for(let i=0;i<tail;i++)s+='<circle cx="'+(x-3)+'" cy="'+(mid-6+i*7)+'" r="2.4" fill="currentColor"/>'+'<path d="M'+(x-3)+' '+(mid-4+i*7)+'q4 1 6-2" fill="none" stroke="currentColor" stroke-width="1.5"/>';
  return s;
 },
 text:(x,y,t,size=12,anchor='middle',extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="currentColor" '+extra+'>'+t+'</text>'
};
const svg=(w,h,body,label)=>'<svg class="pic" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+body+'</svg>';

function picTree(){
 const rows=[[1,1],[2,2],[4,4],[8,8],[16,16]],W=560,names=['Semibreve · 4 beats','Minim · 2 beats','Crotchet · 1 beat','Quaver · ½ beat','Semiquaver · ¼ beat'];
 let s='';
 rows.forEach(([kind,n],r)=>{
  const y=34+r*52,x0=170,span=W-x0-30;
  s+=D.text(10,y+4,names[r],13,'start','class="lbl"');
  const xs=Array.from({length:n},(_,i)=>x0+span*(i+.5)/n-3);
  if(kind>=8){
   for(let g=0;g<n;g+=kind===8?2:4){const grp=xs.slice(g,g+(kind===8?2:4));grp.forEach(x=>s+=D.note(x,y,kind,{flag:false,stem:26}));s+=D.beam(grp[0],grp[grp.length-1],y-26,kind===16?2:1);}
  }else xs.forEach(x=>s+=D.note(x,y,kind,{stem:26}));
  s+='<rect x="'+x0+'" y="'+(y+9)+'" width="'+span+'" height="3" rx="1.5" fill="var(--c,#4253c9)" opacity=".18"/>';
 });
 return svg(W,290,s,'Note value tree: one semibreve equals two minims, four crotchets, eight quavers or sixteen semiquavers');
}
function picRests(){
 const k=[[1,'Semibreve rest','hangs below line 4'],[2,'Minim rest','sits on line 3'],[4,'Crotchet rest','1 beat'],[8,'Quaver rest','½ beat'],[16,'Semiquaver rest','¼ beat']];
 let s=D.staff(10,550,20);
 k.forEach(([kind,n,d],i)=>{const x=60+i*108;s+=D.rest(x,36,kind)+D.text(x,82,n,11.5)+D.text(x,97,d,10.5,'middle','class="sub"');});
 return svg(560,104,s,'Rests for each note value');
}
function picDots(){
 let s=D.staff(10,550,24);
 s+=D.note(50,48,2,{dot:true})+D.text(60,98,'dotted minim = 3 beats',11);
 s+=D.text(150,52,'=',18)+D.note(190,48,2)+'<path d="M196 54q18 9 36 0" fill="none" stroke="currentColor" stroke-width="1.4"/>'+D.note(236,48,4)+D.text(213,98,'tied: 2 + 1',11);
 s+=D.note(330,44,4,{flag:false,stem:26})+D.note(358,44,4,{flag:false,stem:26})+D.note(386,44,4,{flag:false,stem:26});
 s+=D.beam(330,386,18)+'<path d="M334 12v-5h20M370 7h20v5" fill="none" stroke="currentColor"/>'+D.text(362,11,'3',11,'middle','font-style="italic" font-weight="600"');
 s+=D.text(362,98,'triplet: 3 in the time of 2',11);
 s+=D.note(470,48,4,{dot:true})+D.note(500,48,8)+D.text(488,98,'dotted crotchet + quaver',11);
 return svg(560,108,s,'Dotted notes, ties and triplets');
}
function picDynamics(){
 const lv=['ppp','pp','p','mp','mf','f','ff','fff'];
 let s='';
 lv.forEach((d,i)=>{const h=10+i*9,x=24+i*66;s+='<rect x="'+(x-18)+'" y="'+(100-h)+'" width="36" height="'+h+'" rx="4" fill="var(--c,#4253c9)" opacity="'+(.25+i*.09)+'"/>'+D.text(x,122,d,17,'middle','font-style="italic" font-weight="600" font-family="Georgia,serif"');});
 s+='<path d="M20 146L150 136M20 146L150 156" stroke="currentColor" stroke-width="1.6" fill="none"/>'+D.text(85,172,'crescendo (cresc.)',11);
 s+='<path d="M260 136L390 146L260 156" stroke="currentColor" stroke-width="1.6" fill="none"/>'+D.text(325,172,'diminuendo (dim.)',11);
 s+=D.text(470,152,'sfz  fp',17,'middle','font-style="italic" font-weight="600" font-family="Georgia,serif"')+D.text(470,172,'sudden accent · loud then soft',11);
 return svg(560,182,s,'Dynamics from ppp to fff, with hairpins');
}
function picArticulation(){
 const items=[['staccato','short, detached',(x,y)=>'<circle cx="'+x+'" cy="'+(y+12)+'" r="2" fill="currentColor"/>'],['accent','stressed',(x,y)=>'<path d="M'+(x-7)+' '+(y+10)+'l14 4-14 4" fill="none" stroke="currentColor" stroke-width="1.5"/>'],['tenuto','held full length',(x,y)=>D.line(x-6,y+13,x+6,y+13,2)],['fermata','pause',(x,y)=>'<path d="M'+(x-10)+' '+(y-38)+'a10 10 0 0 1 20 0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="'+x+'" cy="'+(y-40)+'" r="1.8" fill="currentColor"/>'],['trill','quick notes',(x,y)=>D.text(x+2,y-38,'tr',15,'middle','font-style="italic" font-weight="700" font-family="Georgia,serif"')+'<path d="M'+(x+12)+' '+(y-42)+'q3-4 6 0t6 0 6 0" fill="none" stroke="currentColor"/>'],['acciaccatura','crushed note',(x,y)=>'<g transform="translate('+(x-14)+' '+(y-6)+') scale(.62)">'+D.note(0,0,8,{stem:24})+D.line(-4,-10,14,-22,1.4)+'</g>'],['slur','smooth, legato',(x,y)=>'<path d="M'+(x-4)+' '+(y+10)+'q22 14 44 0" fill="none" stroke="currentColor" stroke-width="1.5"/>'+D.note(x+40,y-4,4)]];
 let s='';
 items.forEach(([n,d,mark],i)=>{const x=40+i*76,y=60;s+=D.staff(x-26,x+30+(n==='slur'?40:0),36,6)+D.note(x,y,4,{stem:24})+mark(x,y)+D.text(x+(n==='slur'?18:0),110,n,11.5)+D.text(x+(n==='slur'?18:0),124,d,10,'middle','class="sub"');});
 return svg(580,132,s,'Articulation marks and ornaments');
}
function picRepeats(){
 const box=(x,w,t,c)=>'<rect x="'+x+'" y="30" width="'+w+'" height="34" rx="6" fill="'+c+'" opacity=".9"/>'+D.text(x+w/2,52,t,13,'middle','fill="#fff" font-weight="600"');
 let s=box(10,80,'A','#4253c9')+box(94,80,'B','#c0405e');
 s+=D.line(198,26,198,68,3)+D.line(192,26,192,68,1)+'<circle cx="184" cy="40" r="2.4" fill="currentColor"/><circle cx="184" cy="54" r="2.4" fill="currentColor"/>';
 s+=D.text(110,90,'repeat sign: play A B twice',11);
 s+='<path d="M220 26v-8h80v8" fill="none" stroke="currentColor"/>'+D.text(230,16,'1.',11,'start')+box(220,80,'ending 1','#7a5bd0')+'<path d="M306 26v-8h80" fill="none" stroke="currentColor"/>'+D.text(316,16,'2.',11,'start')+box(306,80,'ending 2','#219a7f');
 s+=D.text(303,90,'first- and second-time bars',11);
 s+=D.text(470,46,'D.C. al Fine',13,'middle','font-style="italic" font-weight="600"')+D.text(470,66,'D.S. al Coda  𝄋  𝄌',13,'middle','font-style="italic"')+D.text(470,90,'go back to the start (D.C.) or the sign (D.S.)',10.5);
 return svg(580,100,s,'Repeat signs, first and second time bars, D.C. and D.S.');
}
function picTempo(){
 const t=[['Grave',30],['Largo',45],['Adagio',66],['Andante',80],['Moderato',100],['Allegretto',112],['Allegro',132],['Vivace',150],['Presto',180]];
 let s='<rect x="20" y="40" width="540" height="10" rx="5" fill="url(#tg)"/><defs><linearGradient id="tg"><stop offset="0" stop-color="#9fb2f0"/><stop offset="1" stop-color="#e0692c"/></linearGradient></defs>';
 t.forEach(([n,b],i)=>{const x=20+(b-30)/150*540;s+=D.line(x,34,x,56,1.5)+D.text(x,i%2?80:12,n,12,'middle','font-style="italic" font-weight="600"')+D.text(x,i%2?94:27,'≈'+b,10,'middle','class="sub"');});
 return svg(580,100,s,'Tempo markings from Grave to Presto, with approximate beats per minute');
}
function picClefs(){
 let s='';
 [['treble','\u{1D11E}',[['E4','F5'],'Lines E G B D F · spaces F A C E']],['bass','\u{1D122}',[['G2','A3'],'Lines G B D F A · spaces A C E G']],['alto','\u{1D121}',[['F3','G4'],'Middle line is middle C (viola)']]].forEach(([n,g,[[lo,hi],txt]],i)=>{
  const x=10+i*190;s+=D.staff(x,x+170,24,9)+'<text class="clef" x="'+(x+4)+'" y="'+(24+9*({treble:4.17,bass:3.87,alto:4.21}[n]))+'" font-size="40" fill="currentColor">'+g+'</text>'+D.text(x+85,90,n[0].toUpperCase()+n.slice(1)+' clef',13,'middle','font-weight="600"')+D.text(x+85,106,txt,10.5,'middle','class="sub"');
 });
 return svg(580,114,s,'Treble, bass and alto clefs');
}
// [id, title, short text, picture, demo]
const NOTATION=[
 ['values','Note values','A semibreve lasts four crotchet beats; each value below is half the one above.',picTree,'values'],
 ['rests','Rests','Every note value has a rest of the same length: silence you count.',picRests],
 ['dots','Dots, ties and triplets','A dot adds half the note’s value. A tie joins two notes of the same pitch into one sound. A triplet fits three notes into the time of two.',picDots,'dots'],
 ['clefs','Clefs and the staff','The clef tells you which line is which note. Treble for high parts, bass for low, alto for the viola.',picClefs],
 ['time','Time signatures','The top number counts beats in a bar; the bottom says what kind of note is a beat. In compound time (6/8, 9/8, 12/8) each beat is a dotted crotchet split into three.',null,'time'],
 ['dynamics','Dynamics','How loud or soft. Italian abbreviations from pianissimo to fortissimo, with hairpins for gradual changes.',picDynamics,'dynamics'],
 ['articulation','Articulation and ornaments','How each note starts, how long it lasts and how it is decorated.',picArticulation,'articulation'],
 ['tempo','Tempo markings','Italian words for speed, from very slow to very fast. Metronome marks give exact beats per minute.',picTempo,'tempo'],
 ['repeats','Repeats and road maps','Signs that send you back, so a score can be shorter than the music.',picRepeats]
];
const TIMES=[['2/4','Simple duple','2 crotchet beats','March',[2,2]],['3/4','Simple triple','3 crotchet beats','Waltz, minuet',[3,2]],['4/4','Simple quadruple','4 crotchet beats','Most pop and rock',[4,2]],['6/8','Compound duple','2 dotted-crotchet beats','Jig, lullaby',[2,3]],['9/8','Compound triple','3 dotted-crotchet beats','Slip jig',[3,3]],['12/8','Compound quadruple','4 dotted-crotchet beats','Blues shuffle',[4,3]],['5/4','Irregular','5 crotchet beats (3+2)','Film and jazz',[5,2]]];
function notationDemo(k,arg){
 const ev=[],c=(t,m=72,d=.2,v=.55,inst='piano')=>ev.push({t,midi:m,dur:d,inst,vol:v});
 if(k==='values'){const n=[1,2,4,8,16][arg],step=2.4/n;for(let i=0;i<n;i++)c(i*step,60+[0,4,7,12][i%4],step*.95,.55);for(let b=0;b<4;b++)ev.push({t:b*.6,midi:76,dur:.08,inst:'woodblock',vol:.35});}
 if(k==='dots'){[[0,1.2],[1.2,.4],[1.6,.6],[2.2,.2],[2.4,.4],[2.8,.4]].forEach(([t,d],i)=>c(t,[64,62,60,62,64,64][i],d*.95));}
 if(k==='time'){const [beats,div]=TIMES[arg][4],sub=div===3?.2:.28;for(let bar=0;bar<3;bar++)for(let b=0;b<beats;b++)for(let d=0;d<div;d++){const t=((bar*beats+b)*div+d)*sub;ev.push({t,midi:76,dur:.08,inst:'woodblock',vol:d?.22:b?.5:.95,cents:b||d?0:400});if(!b&&!d)c(t,48,sub*beats*div,.4);}}
 if(k==='dynamics'){['ppp','pp','p','mp','mf','f','ff','fff'].forEach((_,i)=>c(i*.45,[60,64,67][i%3],.42,.06+i*.075));}
 if(k==='articulation'){[0,.3,.6,.9].forEach((t,i)=>c(t,60+[0,2,4,5][i],.08));[1.5,1.8,2.1,2.4].forEach((t,i)=>c(t,60+[0,2,4,5][i],.32,.5,'violin'));c(3,67,.2);for(let i=0;i<12;i++)c(3.2+i*.07,i%2?69:67,.08);c(4.1,67,.8);}
 if(k==='tempo'){const bpm=arg;for(let i=0;i<8;i++)c(i*60/bpm,i%4?64:72,.15,.5);}
 SR.play(ev);
}
function notationPage(){
 return '<article class="inner sr-page"><h1>Notation guide</h1><p class="lede">Everything printed on a score that Paper 1 can ask you to read or name, drawn out. Press ▶ to hear it.</p>'+
 '<nav class="sr-tabs" aria-label="Notation topics">'+NOTATION.map(n=>'<a data-jump href="#nt-'+n[0]+'">'+n[1]+'</a>').join('')+'</nav>'+
 NOTATION.map(([id,t,d,pic,demo])=>'<section class="ref-card" id="nt-'+id+'"><div class="ref-head"><h2>'+t+'</h2>'+(demo&&!['values','time','tempo'].includes(demo)?'<button type="button" data-nt="'+demo+'">▶ Hear it</button>':'')+'</div><p>'+d+'</p>'+(pic?'<div class="pic-wrap">'+pic()+'</div>':'')+
  (id==='values'?'<div class="row">'+['Semibreve','Minims','Crotchets','Quavers','Semiquavers'].map((n,i)=>'<button type="button" class="secondary" data-nt="values" data-arg="'+i+'">▶ '+n+'</button>').join('')+'</div><p class="small muted">The click marks each crotchet beat, so you hear how the bar is divided.</p>':'')+
  (id==='time'?'<div class="time-grid">'+TIMES.map((x,i)=>'<button type="button" data-nt="time" data-arg="'+i+'"><b>'+x[0].replace('/','<i>/</i>')+'</b><strong>'+x[1]+'</strong><span>'+x[2]+'</span><small>'+x[3]+'</small></button>').join('')+'</div>':'')+
  (id==='tempo'?'<div class="row tempo-row"><label class="small">Hear a tempo <input type="range" id="tempo-bpm" min="40" max="180" value="100"></label><b id="tempo-name">Moderato · 100 bpm</b><button type="button" data-nt="tempo">▶ Play</button></div>':'')+
  '</section>').join('')+'</article>';
}
function tempoName(b){return b<45?'Largo':b<60?'Larghetto':b<76?'Adagio':b<92?'Andante':b<108?'Moderato':b<120?'Allegretto':b<156?'Allegro':b<168?'Vivace':'Presto';}
function setupNotation(){
 const r=document.querySelector('#tempo-bpm'),n=document.querySelector('#tempo-name');
 r?.addEventListener('input',()=>n.textContent=tempoName(+r.value)+' · '+r.value+' bpm');
 document.querySelector('.sr-page').addEventListener('click',e=>{const b=e.target.closest('[data-nt]');if(!b)return;notationDemo(b.dataset.nt,b.dataset.nt==='tempo'?+r.value:+b.dataset.arg);});
}

// ------------------------------------------------------------------ forms
const FORMS=[
 {id:'binary',name:'Binary form',shape:'A B',blocks:'AB',d:'Two sections, often both repeated. B usually starts in a new key and returns home.',where:'Baroque dances: allemande, courante, gigue.'},
 {id:'ternary',name:'Ternary form',shape:'A B A',blocks:'ABA',d:'A first section, a contrasting middle and the first section again. The return makes the piece feel complete.',where:'Da capo arias, minuet and trio, many songs.'},
 {id:'rondo',name:'Rondo',shape:'A B A C A',blocks:'ABACA',d:'A main theme keeps returning between contrasting episodes.',where:'Last movements of Classical concertos and sonatas.'},
 {id:'variations',name:'Theme and variations',shape:'A A¹ A² A³',blocks:'AVWX',d:'A theme, then versions of it changed in rhythm, harmony, key, texture or instruments.',where:'Mozart’s variations on “Ah vous dirai-je, Maman”.'},
 {id:'ritornello',name:'Ritornello form',shape:'R S R S R',blocks:'RSRSR',d:'The full orchestra’s ritornello returns, often shortened or in new keys, between solo episodes.',where:'Baroque concertos, like Vivaldi’s Spring.'},
 {id:'sonata',name:'Sonata form',shape:'Exposition · Development · Recapitulation',blocks:'ABDAB',d:'Two subjects in contrasting keys, a development that works them through other keys, and a recapitulation with both in the tonic.',where:'First movements of Classical symphonies, sonatas and quintets, like Mozart’s K. 452.'},
 {id:'strophic',name:'Strophic',shape:'A A A',blocks:'AAA',d:'The same music for every verse of the words.',where:'Hymns, folk songs, many Schubert songs.'},
 {id:'through',name:'Through-composed',shape:'A B C D',blocks:'ABCD',d:'New music all the way through, following the story of the words.',where:'Schubert’s Erlkönig, art songs, film cues.'},
 {id:'verse',name:'Verse–chorus',shape:'Verse · Chorus · Bridge',blocks:'ACACBC',d:'Verses with changing words alternate with a repeated chorus; a bridge or middle eight brings contrast.',where:'Pop songs and musicals, like A Million Dreams.'},
 {id:'ground',name:'Ground bass',shape:'Bass repeats; music above changes',blocks:'GGGG',d:'A short bass line repeats throughout while the melody and harmony above it vary.',where:'Purcell’s Dido’s Lament; Pachelbel’s Canon.'},
 {id:'blues',name:'12-bar blues',shape:'I I I I · IV IV I I · V IV I I',blocks:'LLL',d:'Twelve bars on chords I, IV and V that repeat for each chorus, with a swung or shuffle rhythm.',where:'Blues, rock and roll, jazz.'},
 {id:'minuet',name:'Minuet and trio',shape:'Minuet · Trio · Minuet',blocks:'ATA',d:'A ternary dance in 3/4: the trio is lighter, and the minuet returns without its repeats.',where:'Third movements of Classical symphonies.'}
];
// Short phrases each letter plays in the demos: [melody (MIDI, null = rest)] over [chords]
const PHR={
 A:[[64,64,65,67,67,65,64,62],[[48,55,60],[43,55,59]]],
 B:[[67,69,71,72,71,69,67,null],[[43,50,55],[38,50,54]]],
 C:[[69,72,71,69,68,69,71,null],[[45,52,57],[40,52,56]]],
 D:[[67,66,67,69,70,69,67,65],[[43,50,58],[41,48,57]]],
 V:[[64,62,64,65,67,69,67,65,64,62,60,62],[[48,55,60],[43,55,59]]],
 W:[[52,52,53,55,55,53,52,50],[[48,52,55],[43,47,50]]],
 X:[[76,76,77,79,79,77,76,74],[[60,64,67],[55,59,62]]],
 R:[[76,76,74,72,71,72,74,76],[[52,59,64],[47,54,59]]],
 S:[[83,81,83,84,83,81,79,78],[[64,71],[59,66]]],
 T:[[72,72,74,76,76,74,72,71],[[53,57,60],[48,55,60]]],
 G:[[null,72,71,69,67,69,71,72],[[48],[43]]],
 L:[[67,70,67,72,67,70,67,null],[[48,52,55,58],[48,52,55,58]]]
};
const LETTER_COL={A:'#4253c9',B:'#c0405e',C:'#219a7f',D:'#e0692c',V:'#6f7fe0',W:'#2b3a9a',X:'#93a0ff',R:'#c98a1c',S:'#7a5bd0',T:'#2f86c9',G:'#59607a',L:'#3d62d6'};
const LETTER_NAME={A:'A',B:'B',C:'C',D:'Dev.',V:'A¹',W:'A²',X:'A³',R:'Rit.',S:'Solo',T:'Trio',G:'Ground',L:'12 bars'};
function formEvents(blocks,onBlock){
 const ev=[],step=.3;let t=0;
 [...blocks].forEach((b,bi)=>{
  if(b==='L'){const prog=[0,0,0,0,5,5,0,0,7,5,0,0];prog.forEach((r,i)=>{const at=t+i*.8;ev.push({t:at,midi:[48+r,52+r,55+r,58+r],dur:.75,vol:.42});ev.push({t:at,midi:36+r,dur:.75,vol:.45});[0,.53].forEach(o=>ev.push({t:at+o,midi:76,dur:.06,inst:'woodblock',vol:.3}));});ev.push({t,midi:76,dur:.01,inst:'woodblock',vol:0,on:()=>onBlock(bi)});t+=12*.8+.2;return;}
  const [mel,ch]=PHR[b],len=mel.length*step,inst=b==='S'?'violin':b==='R'?'violin':'piano';
  ev.push({t,midi:mel.find(x=>x)||60,dur:.01,vol:0,on:()=>onBlock(bi)});
  mel.forEach((m,i)=>m&&ev.push({t:t+i*step,midi:m,dur:step*.95,inst,vol:.55}));
  if(b==='G')for(let r=0;r<2;r++)[48,47,45,43].forEach((m,i)=>ev.push({t:t+(r*4+i)*step*.5*2/2,midi:m,dur:step,vol:.45,inst:'cello'}));
  else ch.forEach((c,i)=>ev.push({t:t+i*len/ch.length,midi:c,dur:len/ch.length*.95,vol:.35}));
  t+=len+.25;
 });
 return ev;
}
function formsPage(){
 return '<article class="inner sr-page"><h1>Forms and structure</h1><p class="lede">The shape of a piece: which sections there are and when they come back. Each picture plays: the coloured block lights up as you hear it.</p>'+
 '<p><a class="button secondary" href="#sim-form">Build your own in the Form builder</a></p>'+
 '<div class="form-grid">'+FORMS.map(f=>'<section class="form-card" id="fm-'+f.id+'"><h2>'+f.name+'</h2><p class="shape">'+f.shape+'</p><div class="blocks" data-blocks="'+f.blocks+'">'+[...f.blocks].map(b=>'<span style="--c:'+LETTER_COL[b]+';flex:'+(b==='L'?3:b==='D'?1.4:1)+'">'+LETTER_NAME[b]+'</span>').join('')+'</div><p>'+f.d+'</p><p class="small muted">'+f.where+'</p><button type="button" class="secondary" data-form="'+f.blocks+'">▶ Hear the shape</button></section>').join('')+'</div></article>';
}
function setupForms(){
 document.querySelector('.form-grid').addEventListener('click',e=>{
  const b=e.target.closest('[data-form]');if(!b)return;
  const spans=[...b.closest('.form-card').querySelectorAll('.blocks span')];
  document.querySelectorAll('.blocks span').forEach(s=>s.classList.remove('now'));
  SR.play(formEvents(b.dataset.form,i=>spans.forEach((s,j)=>s.classList.toggle('now',i===j))),{onEnd:()=>spans.forEach(s=>s.classList.remove('now'))});
 });
}

// ------------------------------------------------------------------ composing
const COMPOSE_STEPS=[
 ['Know what you submit','Two contrasting compositions. Composition 1 needs a full staff-notation score and a recording. Composition 2 needs a recording and a brief you write, set in one of Areas 4–7, with either a timed commentary on Cambridge’s template or suitable notation (staff notation, a lead sheet with the melody and chord symbols, or the tradition’s own, such as cipher notation for the guzheng) and a statement linking the piece to your brief. Check the current syllabus and its update with your teacher before you submit.'],
 ['Choose a brief that suits you','Pick forces you can hear performed or realise well: a piano piece, a duet, a song, a dance track. Write the brief as who it is for, what it should do and any limits (length, instruments, mood).'],
 ['Start from one idea','A four-bar melody, a riff, a chord progression or a rhythm. Play it many ways: faster, slower, in minor, inverted, in another instrument. One strong idea developed well beats five unrelated ones.'],
 ['Plan the structure','Choose a form before you write the middle: ternary (ABA), rondo, verse–chorus, theme and variations. Mark where the climax goes and where the music should relax.'],
 ['Write the harmony','Use chords I, IV and V for strong cadences, vi and ii for colour, and a modulation (to the dominant or relative minor) for contrast. End sections with cadences that match their job: imperfect to keep going, perfect to finish.'],
 ['Shape the melody','Mostly stepwise with a few leaps, a clear high point, balanced phrases and some repetition. Use sequence, imitation and ornamentation to develop it.'],
 ['Use the instruments well','Write in each instrument’s comfortable range. Vary texture: solo, melody and accompaniment, counterpoint, tutti. Change timbre and register to mark new sections.'],
 ['Add detail and check','Tempo, dynamics, articulation and phrasing on every part. Play it back, listen as an examiner, fix weak bars, and make sure the score matches the recording.']
];
const DEVICES=[['Sequence','Repeat a phrase higher or lower.'],['Imitation','Pass the idea to another part.'],['Ostinato or riff','A repeating pattern that holds a section together.'],['Pedal','A held bass note under changing chords for tension.'],['Modulation','Move to a new key for contrast.'],['Inversion and augmentation','Turn the idea upside down, or double its note lengths.'],['Syncopation','Accents off the beat for energy.'],['Countermelody','A second tune against the first.'],['Dynamic contrast','Sudden or gradual changes to shape phrases.'],['Change of texture','Thin to thick, or the other way, to build or release.']];
const BRIEFS=[['Area 4 · Music and words','A song for a school assembly about leaving home, for solo voice and piano, strophic with a final verse that modulates.'],['Area 5 · Music for dance','A 90-second tango for violin, piano and bass, with a marcado accompaniment and a contrasting legato middle section.'],['Area 6 · Small ensemble','A piece for three players that uses heterophony on a pentatonic melody, inspired by sizhu.'],['Area 7 · Stage and screen','A two-minute cue for a chase scene in a game, built from layers that can be added as the danger grows.']];
function composingPage(){
 return '<article class="inner sr-page"><h1>Composing guide</h1><p class="lede">Component 3 is 30% of the grade: two contrasting pieces, 50 marks. Work through these eight steps, and use the tools to try ideas by ear.</p>'+
 '<div class="row"><a class="button" href="#compose">Open the score writer</a><a class="button secondary" href="#sim-chords">Chord looper</a><a class="button secondary" href="#sim-beats">Beat lab</a><a class="button secondary" href="#sim-form">Form builder</a></div>'+
 '<ol class="steps">'+COMPOSE_STEPS.map(([h,t],i)=>'<li id="st-composing-'+(i+1)+'"><h2>'+h+'</h2><p>'+t+'</p></li>').join('')+'</ol>'+
 '<section class="ref-card"><h2>Ten devices to develop an idea</h2><dl class="two">'+DEVICES.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl></section>'+
 '<section class="ref-card"><h2>Example briefs for Composition 2</h2><ul class="briefs">'+BRIEFS.map(([a,b])=>'<li><strong>'+a+'</strong><span>'+b+'</span></li>').join('')+'</ul><p class="small muted">Examples to show the level of detail. Write your own with your teacher.</p></section>'+
 '<section class="ref-card"><h2>Before you submit</h2><ul class="checks">'+['Both pieces contrast in style, mood or forces','A clear structure you can name','At least one modulation or a deliberate change of tonality','Cadences that end phrases and sections','Each instrument written in its range','Dynamics, tempo and articulation on every part','The score and the recording match','Your brief and commentary or statement link the piece to its area'].map(c=>'<li>'+c+'</li>').join('')+'</ul></section></article>';
}

// ------------------------------------------------------------------ performing
const PERFORM_STEPS=[
 ['Know what you submit','A solo performance and a performance with others. Each part should last at least two minutes, and together they should last no longer than ten. Each final piece is recorded as one unedited take.'],
 ['Choose music that shows you well','A piece you can play accurately and expressively beats a harder one you stumble through. Pick contrasting pieces that show your technique, tone and musical feeling. Agree the choice with your teacher.'],
 ['Learn it in sections','Slow practice first, with a metronome. Mark tricky bars, fix them one at a time, then join sections. Raise the tempo in small steps.'],
 ['Make it musical','Follow every dynamic, articulation and tempo marking, then shape phrases: where does each one go, and where does it breathe?'],
 ['Play with others','In the ensemble piece your part must fit the group: listen, balance, start and end together, and follow whoever leads.'],
 ['Record well','Choose a quiet room, test the recording level, warm up, and record several complete takes. Submit the best single take without edits.']
];
function performingPage(){
 return '<article class="inner sr-page"><h1>Performing guide</h1><p class="lede">Component 2 is 30% of the grade, 50 marks, recorded during the course. Six steps from choosing pieces to the final take.</p>'+
 '<div class="row"><a class="button" href="#repertoire">Find sheet music</a><a class="button secondary" href="#desk">Theory desk</a></div>'+
 '<ol class="steps">'+PERFORM_STEPS.map(([h,t],i)=>'<li id="st-performing-'+(i+1)+'"><h2>'+h+'</h2><p>'+t+'</p></li>').join('')+'</ol>'+
 '<section class="ref-card"><h2>A practice session that works</h2><dl class="two">'+[['5 min','Warm up: scales and long notes in the key of your piece.'],['10 min','The hardest four bars, slowly, then a little faster.'],['10 min','One section with every marking in place.'],['5 min','Play the whole piece without stopping, as if recording.']].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl></section></article>';
}

// ------------------------------------------------------------------ exam technique
const TECHNIQUE=[
 ['How Paper 1 works','About 1 hour 15 minutes, 70 marks, eight extracts covering all seven areas. Seven extracts have multiple-choice and short-answer questions; one has a longer descriptive question. Each extract is played several times, so use every hearing for a different job.'],
 ['Read the command word','Identify or name: one word or phrase is enough. Describe: say what you hear, with detail. Compare: give similarities or differences, linking both extracts in each point. Explain: say what happens and why or how.'],
 ['Use the elements as a checklist','Melody, harmony and tonality, rhythm and metre, tempo, dynamics, texture, timbre and instruments, structure. For a description, try to say something specific about at least four of them.'],
 ['Write points examiners can tick','One precise feature per point, with where it happens. “The strings play pizzicato in the second phrase” earns a mark; “it sounds happy” does not.'],
 ['Plan each hearing','First hearing: answer what you are sure of and note the instruments. Second: listen for the details asked. Third and later: check, and add evidence to longer answers.'],
 ['Avoid the common slips','Naming the instrument family instead of the instrument, mixing up texture words, writing “fast” when the question asks for a tempo marking, and leaving blanks: a sensible guess can score.']
];
const COMMANDS=[['Identify / Name','A short, precise answer.','Identify the cadence. → Perfect.'],['Describe','Detail of what you hear.','Describe the texture. → Homophonic: a violin melody over sustained chords in the lower strings.'],['Compare','Similarities or differences, both pieces in each point.','Extract A is in triple metre, while Extract B is in compound duple.'],['Explain','What and why or how.','The horns play loud calls, which suggest the hunting scene.'],['Suggest','A sensible idea backed by evidence.','Probably Romantic: a large orchestra and chromatic harmony.']];
function techniquePage(){
 const [weak,ok,strong]=['It is a happy and exciting piece of music with lots of instruments.','The tempo is fast and the music is in a major key. The texture is thick.','Allegro tempo in a major key. A solo violin plays rapid semiquaver runs over sustained chords in the strings and harpsichord continuo. The texture thins to the soloist alone, then the full orchestra returns forte with the opening theme (ritornello).'];
 return '<article class="inner sr-page"><h1>Exam technique</h1><p class="lede">Paper 1 rewards precise listening written down precisely. Six habits, the command words, and the same answer written three ways.</p>'+
 '<ol class="steps">'+TECHNIQUE.map(([h,t],i)=>'<li id="st-technique-'+(i+1)+'"><h2>'+h+'</h2><p>'+t+'</p></li>').join('')+'</ol>'+
 '<section class="ref-card"><h2>Command words</h2><div class="cmd-table">'+COMMANDS.map(([w,m,e])=>'<div><b>'+w+'</b><span>'+m+'</span><em>'+e+'</em></div>').join('')+'</div></section>'+
 '<section class="ref-card"><h2>Describe the music you hear (6 marks): three answers</h2><div class="answers3"><div class="a-weak"><b>Scores little</b><p>'+weak+'</p><small>Opinions, no musical features.</small></div><div class="a-ok"><b>Scores some</b><p>'+ok+'</p><small>Correct but general: which instruments, and where?</small></div><div class="a-good"><b>Scores well</b><p>'+strong+'</p><small>Precise terms, located, covering several elements.</small></div></div><p class="small muted">An original illustration of the difference, not an official mark scheme.</p></section>'+
 '<div class="row"><a class="button" href="#mock">Try exam-style listening</a><a class="button secondary" href="#examcoach">Paper 1 coach</a></div></article>';
}
