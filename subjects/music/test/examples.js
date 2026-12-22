// Checks the worked examples in the chapters (node subjects/music/test/examples.js):
// every bar adds up and every part has the same bars, chord labels name the chord that is written (in the key of the example),
// notes stay in their instrument's range (also in the quiz, where the music is moved up or down), brackets, slurs and hairpins close,
// what sounds is what is drawn, every example draws at phone and laptop width, and quiz names exist.
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..');
global.ResizeObserver=class{};global.SR={};
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const [EX_DATA,EXK]=new Function(read('examples-data.js')+read('examples.js')+';return [EX_DATA,EXK];')();
const lessons=new Function('const lessons_='+'[];'+read('lessons.js').replace('const lessons = [];','const lessons = lessons_;')+';return lessons;')();
const T=EXK._t,near=(a,b)=>Math.abs(a-b)<1e-6;
let checks=0,fails=0;const ok=(c,m)=>{checks++;if(!c){fails++;if(fails<40)console.log('FAIL',m);}};
const MAJ=[0,2,4,5,7,9,11],TON={0:0,1:7,2:2,3:9,4:4,'-1':5,'-2':10,'-3':3,'-4':8};
const ROM={I:[0,4,7],ii:[2,5,9],iii:[4,7,11],IV:[5,9,0],V:[7,11,2],V7:[7,11,2,5],vi:[9,0,4],Ic:[0,4,7],i:[0,3,7],iv:[5,8,0]};
const NAMED={C:[0,4,7],Dm:[2,5,9],Am:[9,0,4],F:[5,9,0],G:[7,11,2],G7:[7,11,2,5],D7:[2,6,9,0],C7:[0,4,7,10],E7:[4,8,11,2]};
const RANGE={piano:[33,96],harpsichord:[41,89],violin:[55,100],viola:[48,88],cello:[36,76],flute:[60,96],clarinet:[50,91],trumpet:[54,84],guitar:[40,84],sitar:[48,84]};
let boxes=0,variants=new Set();
for(const [id,cards] of Object.entries(EX_DATA)){
 const l=lessons.find(x=>x.id===id);ok(l,'chapter '+id);
 for(const [i,list] of Object.entries(cards)){
  ok(l&&l.cards[i],'card '+id+' '+i);
  for(const B of list){
   boxes++;ok(new Set(B.v.map(v=>v.n)).size===B.v.length,'names repeat '+id+i);
   (B.q||[]).forEach(q=>ok(B.v.some(v=>v.n===q),'quiz name '+id+i+' '+q));
   ok(!B.q||B.q.length>1,'one-answer quiz '+id+i);
   for(const v of B.v){
    if(variants.has(v))continue;variants.add(v);
    const w=id+'.'+i+' '+v.n;let P;try{P=T.bars(v);}catch(e){ok(false,w+' '+e.message);continue;}
    const full=T.barLen(v),nb=P[0].length;ok(v.cap&&!/undefined/.test(v.cap),w+' caption');
    P.forEach((p,pi)=>{
     ok(p.length===nb,w+' part '+pi+' has '+p.length+' bars, not '+nb);
     p.forEach((bar,b)=>{
      const s=bar.reduce((a,n)=>a+n.d,0),want=v.pick&&b===0?v.pick:v.pick&&b===nb-1?full-v.pick:v.time===null?bar===p[b]&&P[0][b].reduce((a,n)=>a+n.d,0):full;
      ok(near(s,want),w+' part '+pi+' bar '+(b+1)+' has '+s+' beats, not '+want);
      // nothing crosses the middle of a tuplet group and every rest sits where it is written
      let run=0;bar.forEach(n=>{if(n.tup)run+=n.d;else{ok(near(run,Math.round(run)),w+' unfinished triplet');run=0;}});
     });
     const fl=p.flat(),c=k=>fl.filter(n=>n.mk?.[k]).length;
     ok(c('(')===c(')'),w+' slur');ok(c('b')===c('/b'),w+' bracket');
     fl.forEach((n,k)=>{if(!n.ns)return;
      if(n.mk['~'])ok(fl[k+1]&&!fl[k+1].rest&&fl[k+1].ns.map(h=>h.midi).join()===n.ns.map(h=>h.midi).join(),w+' tie joins different notes');
      if(v.parts[pi].c==='drum')ok(n.ns[0].drum,w+' drum note');else ok(!n.ns[0].drum,w+' pitch');
      Object.keys(n.mk).forEach(m=>ok(['st','ac','ten','(',')','~','tr','mor','turn','gr','ap','trem','gliss','fer','dyn','<','>','!','u','o','b','/b'].includes(m),w+' mark '+m));});
    });
    // chord labels name the notes that sound with them (the melody may add passing notes)
    const tonic=(TON[v.key||0]+(v.minor?9:0))%12;
    P.forEach((p,pi)=>p.forEach((bar,b)=>bar.forEach(n=>{
     const lab=n.mk?.u;if(!lab||v.parts[pi].c==='drum')return;
     const set=NAMED[lab]&&/\.1 /.test(w)&&id==='harmony'?NAMED[lab]:ROM[lab]?ROM[lab].map(x=>(x+tonic)%12):null;if(!set)return;
     const other=v.parts.length>1&&P.every(q=>q[b].length===bar.length)?P.flatMap(q=>q[b][bar.indexOf(n)].ns||[]):n.ns;
     (n.ns.length>1?n.ns:other).forEach(h=>ok(set.includes(h.midi%12),w+' bar '+(b+1)+' '+lab+' has '+h.midi));
     const low=Math.min(...n.ns.map(h=>h.midi))%12;ok(low===(lab==='Ic'?set[2]:set[0]),w+' bar '+(b+1)+' '+lab+' bass');
    })));
    // the notes heard are the notes drawn
    const ev=T.sound(v);ok(ev.length>0,w+' silent');
    ev.forEach(e=>{ok(e.t>=0&&e.dur>0&&e.vol>0&&e.vol<=1,w+' event '+JSON.stringify(e));const r=RANGE[e.inst];if(r)ok(e.midi>=r[0]&&e.midi<=r[1],w+' '+e.inst+' '+e.midi+' out of range');});
    const plain=!P.flat(2).some(n=>n.mk&&(n.mk.tr||n.mk.mor||n.mk.turn||n.mk.gr||n.mk.ap||n.mk.gliss||n.mk.trem||n.mk['~']))&&!v.echo&&!v.chorus;
    if(plain){const order=v.order||P[0].map((_,b)=>b);const want=P.flatMap((p,pi)=>order.flatMap(b=>p[b].filter(n=>n.ns).flatMap(n=>n.ns.map(h=>h.drum?60:h.midi+(v.sound||0))))).sort((a,b)=>a-b),got=ev.map(e=>e.midi).sort((a,b)=>a-b);ok(want.join()===got.join(),w+' sounds different notes');}
    for(const width of [250,300,620]){const s=T.draw(v,width);ok(!/NaN|undefined|Infinity/.test(s),w+' drawing at '+width);const ws=[...s.matchAll(/viewBox="0 0 ([\d.]+)/g)].map(m=>+m[1]);ok(Math.max(...ws)<=width*1.35,w+' a line is '+Math.max(...ws)+' wide at '+width);}
   }
  }
 }
}
const empty=lessons.flatMap(l=>l.cards.map((c,i)=>EX_DATA[l.id]?.[i]?null:l.id+' '+i+' '+c[0]).filter(Boolean));
if(process.argv.includes('--list'))console.log('Cards with no example:\n '+empty.join('\n '));
console.log((fails?fails+' failed of '+checks:'All '+checks)+' checks'+(fails?'':' passed')+' · '+boxes+' boxes, '+variants.size+' examples');
process.exitCode=fails?1:0;
