// Score Room's worked examples: a few bars of notation with a Play button inside each chapter's notes, and
// "Which one did you hear?" on the same music. Loaded only when a chapter opens (see examplesSetup in app.js).
// The music is in examples-data.js. One line of text gives both the engraving and the sound, so they always match;
// test/examples.js checks that bars add up, chord labels fit their chords and every note is in its instrument's range.
//
// A box: {v:[variants], q:[names in the quiz], ask:'question', note:'a line above it'}
// A variant: {n:'name', cap:'what to notice', key:±n sharps or flats, time:'4/4', bpm, bpmTo (tempo changes evenly to it),
//   pick:beats of a first part-bar, group:[beats] (beaming), order:[bars in the order played, from 0], rep:[[from,to]] (repeat signs),
//   volta:{bar:'1.'}, hide:true (leave resting staves out of a line), sound:semitones (a transposing part), echo/chorus (effects), minor:true, parts:[{i:instrument, c:clef, name, v:volume, m:'music'}]}
// Music: notes and chords with a length, bars split by |, e.g. C5:q  F#4:e.  C4+E4+G4:h  r:q  R (a bar's rest).
//   Lengths w h q e s t, a dot after for dotted, a 3 after for triplets. b, # and d (half-flat) are always written, whatever the key signature.
//   Drums use x (on the line), y (above, high) and o (below, low).
// Marks after a comma: st ac ten mc (articulation), ( and ) slur, ~ tie, tr mor turn (ornaments), gr=D5 acciaccatura, ap=D5 appoggiatura,
//   trem, gliss, fer (pause), @p (dynamic), < > ! (hairpin start and end), u:text under, o:text over, b:text … /b bracket. _ is a space.
const EXK=(()=>{
'use strict';
const NAT=[0,2,4,5,7,9,11],LET='CDEFGAB',LEN={w:4,h:2,q:1,e:.5,s:.25,t:.125};
const SH=[3,0,4,1,5,2,6],FL=[6,2,5,1,4,0,3],BOT={treble:30,bass:18,alto:24};
const ACC={'-2':'𝄫','-1':'♭','0':'♮','1':'♯','2':'𝄪'},DYN={ppp:.1,pp:.15,p:.23,mp:.33,mf:.45,f:.6,ff:.78,fff:.9,sfz:.85,fp:.7};
const near=(a,b)=>Math.abs(a-b)<1e-6,esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ksAcc=(sig,li)=>sig>0?(SH.indexOf(li)<sig?1:0):sig<0?(FL.indexOf(li)<-sig?-1:0):0;

// ------------------------------------------------------------------ reading the music
function note(t){
 const m=/^([A-G])(##|bb|#|b|d)?(-?\d)$/.exec(t);if(!m)throw Error('note '+t);
 const li=LET.indexOf(m[1]),acc={'#':1,b:-1,'##':2,bb:-2,d:-.5}[m[2]]||0,oct=+m[3],nat=12*(oct+1)+NAT[li];
 return {step:oct*7+li,acc,midi:acc===-.5?nat:nat+acc,cents:acc===-.5?-50:0};
}
const barLen=v=>{const [n,d]=(v.time||'4/4').split('/').map(Number);return n*4/d;};
function read(text,v){
 const full=barLen(v);
 return text.trim().split('|').map((b,bi)=>{
  let at=0;
  return b.trim().split(/\s+/).map(tok=>{
   if(tok==='R'){const d=bi===0&&v.pick?v.pick:full;const n={rest:true,whole:true,d,w:d,at};at+=d;return n;}
   const ms=tok.split(','),head=ms.shift(),k=head.indexOf(':'),m=/^([whqest])(\.)?(3)?$/.exec(head.slice(k+1));
   if(k<0||!m)throw Error('token '+tok);
   const w=LEN[m[1]]*(m[2]?1.5:1),d=m[3]?w*2/3:w,p=head.slice(0,k);
   const n={w,d,at,tup:!!m[3],mk:{}};at+=d;
   if(p==='r')n.rest=true;
   else if(/^[xyo]$/.test(p))n.ns=[{drum:p}];
   else n.ns=p.split('+').map(note).sort((a,b)=>a.step-b.step);
   ms.forEach(x=>{const [,key,val]=/^([a-z/]+)[:=](.+)$/.exec(x)||[null,x,true];n.mk[key[0]==='@'?'dyn':key]=key[0]==='@'?x.slice(1):typeof val==='string'?val.replace(/_/g,' '):val;});
   return n;
  });
 });
}
const cache=new WeakMap();
function bars(v){if(!cache.has(v))cache.set(v,v.parts.map(p=>read(p.m,v)));return cache.get(v);}
function groupsOf(v){
 if(v.group)return v.group;
 const [n,d]=(v.time||'4/4').split('/').map(Number);
 return d===8&&n%3===0?Array(n/3).fill(1.5):Array(Math.ceil(n*4/d)).fill(1);
}

// ------------------------------------------------------------------ engraving
const L=(x1,y1,x2,y2,w=1)=>'<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="currentColor" stroke-width="'+w+'"/>';
const T=(x,y,t,size,o='')=>'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-size="'+size.toFixed(1)+'" fill="currentColor" '+o+'>'+t+'</text>';
const wide=(t,g)=>String(t).length*g*.68;
// one variant drawn to fit `width` pixels, as many bars on a line as fit
function draw(v,width){
 const g=width<460?7.6:8.6,all=bars(v),nb=all[0].length,sig=v.key||0,drums=all.map((_,i)=>v.parts[i].c==='drum');
 const beats=groupsOf(v),named=v.parts.some(p=>p.name);
 const headW=first=>{const pitched=drums.some(d=>!d);return g*(pitched?sig?4.5:4.1:3)+(pitched?Math.abs(sig)*g*.95+(sig?g*.4:0):0)+(first&&v.time!==null?g*2.5:0)+g*.6;};
 // the natural width of each bar: one slice for each moment something starts
 const slices=Array.from({length:nb},(_,b)=>{
  const ts=[...new Set(all.flatMap(p=>p[b].map(n=>+n.at.toFixed(5))))].sort((a,c)=>a-c),end=all[0][b].reduce((s,n)=>s+n.d,0);
  const sl=ts.map((t,i)=>({t,pre:g*(!i&&b&&(v.rep||[]).some(r=>r[0]===b)?2.2:.35),w:g*(1.45+2.15*Math.sqrt((ts[i+1]??end)-t))}));
  all.forEach((p,pi)=>{
   const cur={};
   p[b].forEach(n=>{
    const s=sl.find(x=>near(x.t,+n.at.toFixed(5)));n.sl=s;
    if(n.rest||drums[pi])return;
    let c=0;const used=[];
    n.ns.forEach(h=>{const have=h.step in cur?cur[h.step]:ksAcc(sig,((h.step%7)+7)%7);h.show=have!==h.acc?h.acc:null;if(h.show!==null){cur[h.step]=h.acc;h.col=used.filter(u=>Math.abs(u-h.step)<6).length;used.push(h.step);c=Math.max(c,h.col+1);}});
    s.pre=Math.max(s.pre,(s.pre>g*2?g*1.8:0)*(s.t?0:1)+g*.35+c*g*1.15+(n.mk.gr||n.mk.ap?g*2.1:0));
   });
   // room for words and chord names
   for(const row of ['u','o']){
    const tagged=p[b].filter(n=>!n.rest&&n.mk[row]);
    tagged.forEach((n,i)=>{
     const nx=tagged[i+1],from=sl.indexOf(n.sl),to=nx?sl.indexOf(nx.sl):sl.length;
     const have=sl.slice(from,to).reduce((a,x)=>a+x.w+x.pre,0),need=(wide(n.mk[row],g)+(nx?wide(nx.mk[row],g):0))/2+g*.7;
     if(have<need)sl[to-1].w+=need-have;
    });
   }
  });
  return {sl,w:sl.reduce((a,x)=>a+x.w+x.pre,0)+g*.9};
 });
 // break into systems
 const sys=[];let i=0;
 while(i<nb){
  let w=headW(!sys.length),j=i;
  while(j<nb&&(j===i||(w+slices[j].w-headW(!sys.length))*.86+headW(!sys.length)<=width-g)){w+=slices[j].w;j++;}
  sys.push({a:i,b:j,w});i=j;
 }
 // do not leave a single bar alone on the last line when the line before can spare one
 const z=sys.length;if(z>1&&sys[z-1].b-sys[z-1].a===1&&sys[z-2].b-sys[z-2].a>2){sys[z-2].b--;sys[z-1].a--;const w=x=>headW(x===sys[0])+slices.slice(x.a,x.b).reduce((a,y)=>a+y.w,0);sys[z-2].w=w(sys[z-2]);sys[z-1].w=w(sys[z-1]);}
 const svg=sys.map((S,si)=>system(S,si));
 return svg.join('');

 function system(S,si){
  const first=si===0,h0=headW(first),nat=S.w-h0,room=width-g*.8-h0;
  let k=room/nat;const lastOne=S.b===nb;if(k>1.75||(lastOne&&sys.length===1&&k>1.45))k=lastOne&&sys.length===1?1.45:Math.min(k,1.75);
  // a crowded bar is squeezed, then the whole line is drawn a little smaller
  if(k<1){const pre=slices.slice(S.a,S.b).reduce((a,y)=>a+y.sl.reduce((c,z)=>c+z.pre,0),0);k=Math.max(.62,(room-pre)/(nat-pre));}
  const K=k;
  let x=h0;const barX=[];
  for(let b=S.a;b<S.b;b++){const x0=x;slices[b].sl.forEach(s=>{const stretch=K<1?s.pre+s.w*K:(s.w+s.pre)*K;s.x=x+s.pre+g*.7+(K>1?(stretch-s.w-s.pre)*.12:0);x+=stretch;});x+=g*.9*K;barX.push([x0,x]);}
  const W=x+g*.8;
  let out='',y0=0;const tops=[];
  // with hide:true a part that rests for a whole line is left out of it, as in a printed score
  const rests=all.map(p=>v.hide&&p.slice(S.a,S.b).every(b=>b.every(n=>n.rest)));
  all.forEach((p,pi)=>{
   if(rests[pi])return;
   const r=staff(p,pi,S,barX,first,W);
   const oy=y0-r.min;tops.push([oy,oy+4*g,drums[pi]]);
   out+='<g transform="translate(0 '+oy.toFixed(1)+')">'+r.s+'</g>';
   y0=oy+r.max+(pi<all.length-1?g*1.1:0);
  });
  // barlines join the staves
  const A=tops[0],Z=tops[tops.length-1],lineY=(t,end)=>t[2]?t[0]+g*(end?3:1):t[end?1:0];
  let bl='';
  if(tops.length>1)bl+=L(g*.6,lineY(A),g*.6,lineY(Z,true),1.1);
  barX.forEach(([,e],q)=>{
   const b=S.a+q,last=b===nb-1,ends=(v.rep||[]).some(r=>r[1]===b),starts=(v.rep||[]).some(r=>r[0]===b+1);
   if(last||ends){
    bl+='<rect x="'+(e-g*.4).toFixed(1)+'" y="'+lineY(A).toFixed(1)+'" width="'+g*.42+'" height="'+(lineY(Z,true)-lineY(A)).toFixed(1)+'" fill="currentColor"/>'+L(e-g*.85,lineY(A),e-g*.85,lineY(Z,true),1);
    if(ends)tops.forEach(t=>[1.5,2.5].forEach(d=>bl+='<circle cx="'+(e-g*1.4).toFixed(1)+'" cy="'+(t[0]+g*d).toFixed(1)+'" r="'+g*.18+'" fill="currentColor"/>'));
   }else bl+=L(e,lineY(A),e,lineY(Z,true),1);
   if((starts||(v.rep||[]).some(r=>r[0]===b&&r[0]>0&&q===0))&&!(starts&&b+1>=S.b)){
    const sx=starts?e:barX[0][0]-g*.3;
    bl+='<rect x="'+sx.toFixed(1)+'" y="'+lineY(A).toFixed(1)+'" width="'+g*.42+'" height="'+(lineY(Z,true)-lineY(A)).toFixed(1)+'" fill="currentColor"/>';
    tops.forEach(t=>[1.5,2.5].forEach(d=>bl+='<circle cx="'+(sx+g*1.05).toFixed(1)+'" cy="'+(t[0]+g*d).toFixed(1)+'" r="'+g*.18+'" fill="currentColor"/>'));
   }
  });
  return '<svg class="ex-sys" viewBox="0 0 '+W.toFixed(1)+' '+y0.toFixed(1)+'" style="max-width:'+Math.ceil(W)+'px" aria-hidden="true">'+bl+out+'</svg>';
 }

 function staff(p,pi,S,barX,first,W){
  const drum=drums[pi],clef=v.parts[pi].c||'treble',bot=drum?0:BOT[clef],mid=bot+4,Y=st=>4*g-(st-bot)*g/2;
  const end=barX[barX.length-1][1];
  let s='',min=drum?g*.6:-g*.6,max=drum?g*3.4:4*g+g*.6;
  const see=(a,b)=>{min=Math.min(min,a);max=Math.max(max,b);};
  if(drum)s+=L(g*.6,2*g,end,2*g,1);else for(let i=0;i<5;i++)s+=L(g*.6,i*g,end,i*g,.8);
  let hx=g*1;
  if(drum){s+='<rect x="'+g*1.3+'" y="'+g+'" width="'+g*.4+'" height="'+2*g+'" fill="currentColor"/><rect x="'+g*2.1+'" y="'+g+'" width="'+g*.4+'" height="'+2*g+'" fill="currentColor"/>';hx=drums.every(Boolean)?g*3:g*(sig?4.5:4.1)+Math.abs(sig)*g*.95+(sig?g*.4:0);}
  else{
   s+=T(hx,g*({treble:4.17,bass:3.87,alto:4.21})[clef],({treble:'\u{1D11E}',bass:'\u{1D122}',alto:'\u{1D121}'})[clef],g*4.42,'class="clef"');
   see(clef==='treble'?-g*1.5:0,clef==='treble'?g*5.6:4*g);
   hx=g*(sig?4.5:4.1);
   for(let i=0;i<Math.abs(sig);i++){const base=({treble:[38,35,39,36,33,37,34],bass:[24,21,25,22,19,23,20],alto:[31,28,32,29,26,30,27]}),fb=({treble:[34,37,33,36,32,35,31],bass:[20,23,19,22,18,21,17],alto:[27,30,26,29,25,28,24]});s+=T(hx+i*g*.95,Y((sig>0?base:fb)[clef][i])+g*.45,sig>0?'♯':'♭',g*1.9,'class="acc"');}
   hx+=Math.abs(sig)*g*.95+(sig?g*.4:0);
  }
  if(first&&v.time!==null){const [n,d]=(v.time||'4/4').split('/');s+=T(hx+g*1,g*1.84,n,g*2.45,'class="ts" text-anchor="middle"')+T(hx+g*1,g*3.84,d,g*2.45,'class="ts" text-anchor="middle"');see(0,4.1*g);}
  // notes
  const placed=[];
  for(let b=S.a;b<S.b;b++)p[b].forEach((n,ni)=>placed.push({n,b,ni,x:n.sl.x,id:pi+'.'+b+'.'+ni}));
  const body=new Map(placed.map(q=>[q,'']));
  const add=(q,t)=>body.set(q,body.get(q)+t);
  // beams: notes shorter than a beat, joined inside their beat
  const gs=[];
  for(let b=S.a;b<S.b;b++){
   const off=b===0&&v.pick?barLen(v)-v.pick:0;let G=null;
   placed.filter(q=>q.b===b).forEach(q=>{
    let e=0,gi=0;while(gi<beats.length-1&&q.n.at+off>=e+beats[gi]-1e-6)e+=beats[gi++];
    const can=!q.n.rest&&q.n.w<1-1e-6&&q.n.at+off+q.n.d<=e+beats[gi]+1e-6;
    if(can&&G&&G.gi===gi)G.q.push(q);else{G=can?{gi,q:[q]}:null;if(G)gs.push(G);}
   });
  }
  const inG=new Map();gs.forEach(G=>{if(G.q.length>1)G.q.forEach(q=>inG.set(q,G));});
  const lo=n=>n.ns[0].step,hi=n=>n.ns[n.ns.length-1].step,upFor=ns=>{const a=Math.min(...ns.map(lo)),b=Math.max(...ns.map(hi));return mid-a>=b-mid&&!(mid-a===b-mid&&ns.length===1&&a===mid);};
  const dY=h=>h.drum==='x'?2*g:h.drum==='y'?1.05*g:2.95*g,hY=h=>drum?dY(h):Y(h.step);
  gs.forEach(G=>{
   if(G.q.length<2)return;
   G.up=drum||upFor(G.q.map(q=>q.n));
   const sx=q=>q.x+(G.up?g*.6:-g*.6),tip=q=>{const ys=q.n.ns.map(hY);return G.up?Math.min(...ys)-g*3:Math.max(...ys)+g*3;};
   const A=G.q[0],Z=G.q[G.q.length-1],run=sx(Z)-sx(A);let slope=(tip(Z)-tip(A))/run;const lim=g*.9/run;slope=Math.max(-lim,Math.min(lim,slope*.6));
   let c=G.up?Infinity:-Infinity;G.q.forEach(q=>{const y=tip(q)-slope*(sx(q)-sx(A));c=G.up?Math.min(c,y):Math.max(c,y);});
   if(!drum)c=G.up?Math.min(c,2*g-Math.min(0,slope*run)):Math.max(c,2*g-Math.max(0,slope*run));
   G.at=q=>c+slope*(sx(q)-sx(A));G.sx=sx;
  });
  placed.forEach(q=>{
   const n=q.n,x=q.x;
   if(n.rest){
    let rx=x;if(n.whole&&placed.filter(z=>z.b===q.b).length===1){const [a,b]=barX[q.b-S.a];rx=(a+b)/2;}
    add(q,restSvg(n.whole?4:n.w,rx));q.top=g;q.low=3*g;return;
   }
   const G=inG.get(q),up=G?G.up:drum||upFor([n]);q.up=up;
   const ys=n.ns.map(hY),yT=Math.min(...ys),yB=Math.max(...ys);
   let t='';
   // ledger lines
   if(!drum){for(let st=bot-2;st>=lo(n);st-=2)t+=L(x-g*1.05,Y(st),x+g*1.05,Y(st),.9);for(let st=bot+10;st<=hi(n);st+=2)t+=L(x-g*1.05,Y(st),x+g*1.05,Y(st),.9);}
   // heads: a second sits on the other side of the stem
   let prev=null;const order=up?n.ns:[...n.ns].reverse();
   order.forEach(h=>{const shift=!drum&&prev&&Math.abs(prev.step-h.step)===1&&!prev.sh;h.sh=shift;prev=h;
    const hx=x+(shift?(up?1:-1)*g*1.2:0),y=hY(h),hollow=n.w>=2-1e-6;
    t+='<ellipse cx="'+hx.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+(n.w>=4-1e-6?g*.76:g*.65)+'" ry="'+g*.46+'" transform="rotate(-18 '+hx.toFixed(1)+' '+y.toFixed(1)+')" '+(hollow?'fill="none" stroke="currentColor" stroke-width="'+g*.17+'"':'fill="currentColor"')+'/>';
    if(near(n.w,.375)||near(n.w,.75)||near(n.w,1.5)||near(n.w,3))t+='<circle cx="'+(x+g*1.15+(order.some(z=>z.sh)&&up?g*1.1:0)).toFixed(1)+'" cy="'+(y-(!drum&&(h.step-bot)%2===0?g*.5:0)).toFixed(1)+'" r="'+g*.17+'" fill="currentColor"/>';
    if(h.show!==null&&h.show!==undefined)t+=accSvg(x-g*(1.95+(h.col||0)*1.1),y,h.show);
   });
   const sx=x+(up?g*.6:-g*.6);let sy=null;
   if(n.w<4-1e-6){
    sy=G?G.at(q):up?yT-g*3.2:yB+g*3.2;
    if(!G&&!drum)sy=up?Math.min(sy,2*g):Math.max(sy,2*g);
    t+=L(sx,up?yB:yT,sx,sy,1.15);
    if(!G&&n.w<1-1e-6){const f=n.w<=.1875+1e-6?3:n.w<=.375+1e-6?2:1;for(let i=0;i<f;i++){const fy=sy+(up?1:-1)*i*g*.8;t+='<path d="M'+sx.toFixed(1)+' '+fy.toFixed(1)+'c'+g*.2+' '+(up?1:-1)*g*1.2+' '+g*1.5+' '+(up?1:-1)*g*1.4+' '+g*.95+' '+(up?1:-1)*g*2.7+'" fill="none" stroke="currentColor" stroke-width="1.4"/>';}}
   }
   if(n.mk.trem){const mx=n.w<4-1e-6?sx:x,my=n.w<4-1e-6?(up?yT-g*1.7:yB+g*1.7):yT-g*1.8;[-.55,0,.55].forEach(d=>t+='<path d="M'+(mx-g*.6)+' '+(my+d*g+g*.25)+'l'+g*1.2+' '+-g*.5+'" stroke="currentColor" stroke-width="'+g*.26+'"/>');}
   // small notes before the main one
   const gr=n.mk.gr||n.mk.ap;
   if(gr){const h=note(gr),gx=x-g*(2.05+Math.max(0,...n.ns.map(z=>z.show!==null&&z.show!==undefined?1.1:0))),gy=Y(h.step),ka=ksAcc(sig,((h.step%7)+7)%7);
    for(let st=bot+10;st<=h.step;st+=2)t+=L(gx-g*.7,Y(st),gx+g*.7,Y(st),.8);for(let st=bot-2;st>=h.step;st-=2)t+=L(gx-g*.7,Y(st),gx+g*.7,Y(st),.8);
    t+='<ellipse cx="'+gx+'" cy="'+gy+'" rx="'+g*.42+'" ry="'+g*.31+'" transform="rotate(-18 '+gx+' '+gy+')" fill="currentColor"/>'+L(gx+g*.38,gy,gx+g*.38,gy-g*2.2,.9)+'<path d="M'+(gx+g*.38)+' '+(gy-g*2.2)+'c'+g*.1+' '+g*.7+' '+g*.9+' '+g*.8+' '+g*.6+' '+g*1.6+'" fill="none" stroke="currentColor" stroke-width="1"/>'+(n.mk.gr?L(gx-g*.35,gy-g*.75,gx+g*1.1,gy-g*1.75,1):'');
    if(ka!==h.acc)t+=accSvg(gx-g*1.2,gy,h.acc,.7);
    see(gy-g*2.4,gy+g*.5);}
   // articulation on the notehead side
   const side=drum||!up?-1:1;let ay=side<0?yT-g*1.05:yB+g*1.05;
   const snap=y=>drum?y:side<0?Math.min(y,Math.abs(y/g-Math.round(y/g))<.2&&y>0&&y<4*g?y-g*.5:y):Math.max(y,Math.abs(y/g-Math.round(y/g))<.2&&y>0&&y<4*g?y+g*.5:y);
   if(n.mk.st){ay=snap(ay);t+='<circle cx="'+x+'" cy="'+ay+'" r="'+g*.2+'" fill="currentColor"/>';ay+=side*g*.8;}
   if(n.mk.ten){ay=snap(ay);t+=L(x-g*.6,ay,x+g*.6,ay,g*.2);ay+=side*g*.8;}
   if(n.mk.ac&&drum)ay=sy-g*.7;if(n.mk.ac){ay=side<0?Math.min(ay,-g*.5):Math.max(ay,4.5*g);t+='<path d="M'+(x-g*.65)+' '+(ay-g*.35)+'l'+g*1.3+' '+g*.35+'l'+-g*1.3+' '+g*.35+'" fill="none" stroke="currentColor" stroke-width="1.3"/>';ay+=side*g*.9;}
   q.top=Math.min(yT-g*.5,sy??1e9,ay-(side<0?0:1e9)<yT?ay+g*.4:1e9);q.low=Math.max(yB+g*.5,sy??-1e9,side>0&&ay>yB+g*1.1?ay-g*.4:-1e9);
   q.yT=yT;q.yB=yB;
   // ornaments and pauses above the staff
   let oy=Math.min(q.top,-g*.2)-g*.5;
   if(n.mk.tr){t+=T(x,oy,'tr',g*1.7,'class="orn" text-anchor="middle"');oy-=g*1.5;q.top=oy+g*.4;}
   if(n.mk.mor){t+='<path d="M'+(x-g*1)+' '+(oy-g*.1)+'l'+g*.5+' '+-g*.6+'l'+g*.5+' '+g*.6+'l'+g*.5+' '+-g*.6+'l'+g*.5+' '+g*.6+'" fill="none" stroke="currentColor" stroke-width="'+g*.24+'" stroke-linejoin="bevel"/>';oy-=g*1.3;q.top=oy+g*.4;}
   if(n.mk.turn){t+='<path d="M'+(x-g*.75)+' '+(oy-g*.25)+'a'+g*.36+' '+g*.36+' 0 1 1 '+g*.7+' '+-g*.1+'q'+g*.25+' '+g*.75+' '+g*.75+' '+g*.25+'a'+g*.36+' '+g*.36+' 0 1 0 '+-g*.6+' '+-g*.45+'" fill="none" stroke="currentColor" stroke-width="'+g*.22+'"/>';oy-=g*1.4;q.top=oy+g*.4;}
   if(n.mk.fer){t+='<path d="M'+(x-g*1.1)+' '+oy+'a'+g*1.1+' '+g*1.1+' 0 0 1 '+g*2.2+' 0" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="'+x+'" cy="'+(oy-g*.25)+'" r="'+g*.2+'" fill="currentColor"/>';oy-=g*1.7;q.top=oy+g*.4;}
   see(q.top,q.low);
   add(q,t);
  });
  // beams
  gs.forEach(G=>{
   if(G.q.length<2)return;
   const th=g*.46,dy=G.up?1:-1,xs=G.q.map(G.sx),seg=(x1,x2,off)=>{const A=G.q[0],at=x=>G.at(A)+(G.at(G.q[G.q.length-1])-G.at(A))*(x-xs[0])/(xs[xs.length-1]-xs[0])+dy*off;s+='<path d="M'+x1.toFixed(1)+' '+at(x1).toFixed(1)+'L'+x2.toFixed(1)+' '+at(x2).toFixed(1)+'v'+dy*th+'L'+x1.toFixed(1)+' '+(at(x1)+dy*th).toFixed(1)+'z" fill="currentColor"/>';};
   seg(xs[0]-.5,xs[xs.length-1]+.5,0);
   [[.375,1],[.1875,2]].forEach(([lim,lv])=>G.q.forEach((q,i)=>{
    if(q.n.w>lim+1e-6)return;const nx=G.q[i+1],pv=G.q[i-1],off=lv*g*.75;
    if(nx&&nx.n.w<=lim+1e-6)seg(xs[i]-.5,xs[i+1]+.5,off);
    else if(!(pv&&pv.n.w<=lim+1e-6))pv?seg(xs[i]-g*1,xs[i],off):seg(xs[i],xs[i]+g*1,off);
   }));
  });
  // triplets
  for(let b=S.a;b<S.b;b++){let run=[],sum=0;placed.filter(q=>q.b===b).forEach(q=>{
   if(!q.n.tup){run=[];sum=0;return;}
   run.push(q);sum+=q.n.d;const unit=Math.min(...run.map(z=>z.n.w));
   if(run.length>1&&near(sum,unit*2)){
    const A=run[0],Z=run[run.length-1],G=inG.get(A),beamed=G&&run.every(z=>inG.get(z)===G),ups=run.filter(z=>!z.n.rest),up=ups.every(z=>z.up);
    const y=up?Math.min(...ups.map(z=>z.top))-g*.5:Math.max(...ups.map(z=>z.low))+g*1.4,mx=(A.x+Z.x)/2;
    s+=T(mx,y,'3',g*1.45,'class="tup" text-anchor="middle"');
    if(!beamed){const by=y-g*.5;s+=L(A.x-g*.6,by,mx-g*.7,by)+L(mx+g*.7,by,Z.x+g*.6,by)+L(A.x-g*.6,by,A.x-g*.6,by+(up?1:-1)*g*.5)+L(Z.x+g*.6,by,Z.x+g*.6,by+(up?1:-1)*g*.5);}
    see(y-g*1.2,y+g*.2);ups.forEach(z=>{if(up)z.top=Math.min(z.top,y-g*1.1);else z.low=Math.max(z.low,y+g*.2);});
    run=[];sum=0;
   }
  });}
  // ties and slurs, cut at the end of a line
  const flat=[];p.forEach((bar,b)=>bar.forEach((n,ni)=>flat.push({n,b,q:placed.find(q=>q.b===b&&q.ni===ni)})));
  const arc=(x1,y1,x2,y2,up)=>{const h=(up?-1:1)*Math.min(g*1.7,g*.55+(x2-x1)*.09);s+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'C'+(x1+(x2-x1)*.25).toFixed(1)+' '+(y1+h*1.25).toFixed(1)+' '+(x1+(x2-x1)*.75).toFixed(1)+' '+(y2+h*1.25).toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'C'+(x1+(x2-x1)*.75).toFixed(1)+' '+(y2+h*1.25-g*.22*Math.sign(h)*-1).toFixed(1)+' '+(x1+(x2-x1)*.25).toFixed(1)+' '+(y1+h*1.25-g*.22*Math.sign(h)*-1).toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1)+'z" fill="currentColor" stroke="currentColor" stroke-width=".5"/>';see(Math.min(y1,y2)+Math.min(0,h),Math.max(y1,y2)+Math.max(0,h));};
  flat.forEach((f,i)=>{
   if(f.n.mk?.['~']&&f.q){const t=flat[i+1];f.n.ns.forEach((h,k)=>{const up=f.n.ns.length>1?k>=f.n.ns.length/2:!f.q.up,y=hY(h)+(up?-1:1)*g*.55;arc(f.q.x+g*.5,y,t?.q?t.q.x-g*.5:end-g*.3,y,up);});}
   else if(f.n.mk?.['~']===undefined&&i&&flat[i-1].n.mk?.['~']&&!flat[i-1].q&&f.q)f.n.ns.forEach((h,k)=>{const up=f.n.ns.length>1?k>=f.n.ns.length/2:!f.q.up,y=hY(h)+(up?-1:1)*g*.55;arc(f.q.x-g*2,y,f.q.x-g*.5,y,up);});
  });
  let open=null;const spans=[];flat.forEach(f=>{if(f.n.mk?.['('])open=f;if(f.n.mk?.[')']&&open){spans.push([open,f]);open=null;}});
  spans.forEach(([a,z])=>{
   const ins=flat.slice(flat.indexOf(a),flat.indexOf(z)+1).filter(f=>f.q&&!f.n.rest);if(!ins.length)return;
   const up=!ins.every(f=>f.q.up),x1=a.q?a.q.x:ins[0].q.x-g*2,x2=z.q?z.q.x:end-g*.3;
   const yA=q=>up?Math.min(q.up?q.top:q.yT-g*.8,q.yT-g*.8):q.yB+g*.8,y1=yA(ins[0].q),y2=yA(ins[ins.length-1].q);
   // clear the notes between
   let push=0;ins.forEach(f=>{const t=(f.q.x-x1)/Math.max(1,x2-x1),line=y1+(y2-y1)*t,b=Math.sin(Math.PI*Math.min(1,Math.max(0,t)))*Math.min(g*1.5,g*.5+(x2-x1)*.08);push=up?Math.min(push,yA(f.q)-(line-b)):Math.max(push,yA(f.q)-(line+b));});
   arc(x1,y1+push,x2,y2+push,up);ins.forEach(f=>{if(up)f.q.top=Math.min(f.q.top,y1+push-g);else f.q.low=Math.max(f.q.low,y1+push+g);});
  });
  placed.forEach((q,i)=>{if(q.n.mk?.gliss&&placed[i+1]&&!placed[i+1].n.rest){const z=placed[i+1];s+=L(q.x+g*.9,(q.yT+q.yB)/2+(z.yT<q.yT?-1:1)*g*.2,z.x-g*(z.n.ns[0].show!=null?2.4:1),(z.yT+z.yB)/2,1.4);}});
  // rows of words: over (chords, labels), brackets above that, dynamics then words under
  let up=min;
  if(placed.some(q=>q.n.mk?.o)){const y=Math.min(up,0)-g*.5;placed.forEach(q=>{if(q.n.mk?.o)s+=T(q.x,y,esc(q.n.mk.o),g*1.4,'class="wd" text-anchor="middle"');});see(y-g*1.3,0);up=min;}
  if(v.volta&&pi===0){let any=false;const y=up-g*2;for(let b=S.a;b<S.b;b++)if(v.volta[b]){any=true;const [a,e]=barX[b-S.a];s+=L(a+g*.3,y,e-g*.5,y)+L(a+g*.3,y,a+g*.3,y+g*1.6)+T(a+g*.8,y+g*1.4,v.volta[b],g*1.3,'class="wd"');}if(any)see(y-g*.3,0);up=min;}
  let bo=null;const brs=[];flat.forEach(f=>{if(f.n.mk?.b)bo=f;if(f.n.mk?.['/b']&&bo){brs.push([bo,f]);bo=null;}});
  const vis=brs.filter(([a,z])=>flat.slice(flat.indexOf(a),flat.indexOf(z)+1).some(f=>f.q));
  if(vis.length){const y=up-g*1;vis.forEach(([a,z])=>{const ins=flat.slice(flat.indexOf(a),flat.indexOf(z)+1).filter(f=>f.q),x1=ins[0].q.x-g*.9,x2=ins[ins.length-1].q.x+g*.9;
    s+='<path class="br" d="M'+x1.toFixed(1)+' '+(y+g*.55).toFixed(1)+'v'+-g*.55+'H'+x2.toFixed(1)+'v'+g*.55+'" fill="none" stroke-width="1.6"/>'+(a.q?'<text class="brt" x="'+x1.toFixed(1)+'" y="'+(y-g*.5).toFixed(1)+'" font-size="'+g*1.45+'">'+esc(a.n.mk.b)+'</text>':'');});see(y-g*1.9,0);up=min;}
  if(named&&v.parts[pi].name&&(first||v.hide)){s+='<text class="pn" x="'+g*1.1+'" y="'+(up-g*.5).toFixed(1)+'" font-size="'+g*1.4+'">'+esc(v.parts[pi].name)+'</text>';see(up-g*1.8,0);}
  if(flat.some(f=>f.q&&f.n.mk&&(f.n.mk.dyn||f.n.mk['<']||f.n.mk['>']||f.n.mk['!']))||hairOpen(flat,S)){
   const y=Math.max(max,drum?0:4*g)+g*1.7;
   placed.forEach(q=>{if(q.n.mk?.dyn)s+=T(q.x-g*.2,y,q.n.mk.dyn,g*1.95,'class="dy" text-anchor="middle"');});
   let h=null;flat.forEach(f=>{if(h&&(f.n.mk?.['!']||f.n.mk?.dyn)){hair(h.a,f,h.k,y);h=null;}const kk=f.n.mk?.['<']?'<':f.n.mk?.['>']?'>':null;if(kk)h={a:f,k:kk};});if(h)hair(h.a,flat[flat.length-1],h.k,y);
   see(0,y+g*.6);
  }
  function hair(a,z,k,y){
   const ins=flat.slice(flat.indexOf(a),flat.indexOf(z)+1).filter(f=>f.q);if(ins.length<1||(ins.length===1&&!a.q))return;
   const x1=a.q?a.q.x+(a.n.mk.dyn?g*1.6:0):ins[0].q.x-g,x2=z.q?z.q.x-(z.n.mk.dyn?g*1.5:-g*.4):end-g*.6,o=g*.65,m=y-g*.5;if(x2-x1<g)return;
   const s0=a.q?0:.4,s1=z.q?1:.6,A=k==='<'?s0:1-s0,Z=k==='<'?s1:1-s1;
   s+=L(x1,m-o*A,x2,m-o*Z,1.1)+L(x1,m+o*A,x2,m+o*Z,1.1);
  }
  if(placed.some(q=>q.n.mk?.u)){const y=max+g*1.6;placed.forEach(q=>{if(q.n.mk?.u)s+=T(q.x,y,esc(q.n.mk.u),g*1.45,'class="wd" text-anchor="middle"');});see(0,y+g*.6);}
  s+=placed.map(q=>'<g class="ex-n" data-n="'+q.id+'">'+body.get(q)+'</g>').join('');
  return {s,min:min-g*.4,max:max+g*.4};
 }
 function hairOpen(flat,S){let h=false,hit=false;flat.forEach(f=>{if(h&&f.q)hit=true;if(f.n.mk?.['<']||f.n.mk?.['>'])h=true;if(f.n.mk?.['!']||f.n.mk?.dyn&&!f.n.mk['<']&&!f.n.mk['>'])h=false;});return hit;}
 function accSvg(x,y,a,k=1){
  if(a===-.5)return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale(-1 1)">'+T(-g*1.05*k,g*.45*k,'♭',g*1.9*k,'class="acc"')+'</g>';
  return T(x,y+g*.45*k,ACC[a],g*1.9*k,'class="acc"');
 }
 function restSvg(w,x){
  const m=2*g;let s;
  if(w>=4-1e-6||w===3&&false)s='<rect x="'+(x-g*.6)+'" y="'+g+'" width="'+g*1.2+'" height="'+g*.5+'" fill="currentColor"/>';
  else if(w>=2-1e-6)s='<rect x="'+(x-g*.6)+'" y="'+(m-g*.5)+'" width="'+g*1.2+'" height="'+g*.5+'" fill="currentColor"/>';
  else if(w>=1-1e-6)s='<path d="M'+(x-g*.3)+' '+g*.6+'l'+g*.75+' '+g+'l-'+g*.6+' '+g*.8+'l'+g*.7+' '+g*.9+'c-'+g*.9+'-'+g*.35+'-'+g*1.1+' '+g*.35+'-'+g*.35+' '+g+'" fill="none" stroke="currentColor" stroke-width="'+g*.22+'" stroke-linejoin="round"/>';
  else{const two=w<.5-1e-6;s='';for(let i=0;i<(two?2:1);i++){const dy=i*g*.95,dx=-i*g*.25;s+='<circle cx="'+(x-g*.3+dx)+'" cy="'+(g*1.55+dy)+'" r="'+g*.25+'" fill="currentColor"/><path d="M'+(x-g*.3+dx)+' '+(g*1.75+dy)+'q'+g*.5+' '+g*.15+' '+(g*.8)+'-'+g*.35+'" fill="none" stroke="currentColor" stroke-width="1.3"/>';}s+=L(x+g*.5,g*1.4,x-g*(two?.25:.1),g*(two?3.9:3.1),1.3);}
  if(near(w,3)||near(w,1.5)||near(w,.75))s+='<circle cx="'+(x+g*1)+'" cy="'+g*1.5+'" r="'+g*.17+'" fill="currentColor"/>';
  return s;
 }
}

// ------------------------------------------------------------------ playing
// the sounds of a variant, in seconds, from the same notes that are drawn
function sound(v,{shift=0,light=null}={}){
 const all=bars(v),nb=all[0].length,starts=[];let t=0;
 const len=b=>all[0][b].reduce((s,n)=>s+n.d,0),order=v.order||Array.from({length:nb},(_,i)=>i);
 order.forEach(b=>{starts.push([b,t]);t+=len(b);});
 const total=t,b0=v.bpm||88,b1=v.bpmTo||b0;
 const sec=x=>near(b0,b1)?x*60/b0:60*total/(b1-b0)*Math.log((b0+(b1-b0)*x/total)/b0);
 const ev=[],down=(st)=>{const li=((st%7)+7)%7,o=(st-li)/7;return 12*(o+1)+NAT[li]+ksAcc(v.key||0,li);};
 all.forEach((p,pi)=>{
  const P=v.parts[pi],inst=P.i||'piano',gain=(P.v||1);
  const drum=P.c==='drum';
  const seq=starts.flatMap(([b,s])=>p[b].map((n,ni)=>({n,at:s+n.at,id:pi+'.'+b+'.'+ni})));
  let level=DYN.mf,hair=null;
  const vols=seq.map((q,i)=>{
   const m=q.n.mk||{};let now=level;
   if(m.dyn){now=DYN[m.dyn]??level;if(m.dyn==='fp')level=DYN.p;else if(m.dyn!=='sfz')level=now;hair=null;}
   if(m['!']&&hair){level=hair.to;now=level;hair=null;}
   if(hair){now=hair.from+(hair.to-hair.from)*(q.at-hair.at)/Math.max(.01,hair.end-hair.at);}
   if(m['<']||m['>']){const z=seq.slice(i+1).find(x=>x.n.mk&&(x.n.mk['!']||x.n.mk.dyn))||seq[seq.length-1],to=z.n.mk?.dyn?DYN[z.n.mk.dyn]:m['<']?Math.min(.8,level*2.6):Math.max(.12,level*.35);hair={from:level,to,at:q.at,end:z.at};if(z===seq[seq.length-1]&&!z.n.mk?.dyn&&!z.n.mk?.['!'])hair.end=z.at;}
   return Math.min(.95,now*gain*(m.ac?1.4:1));
  });
  let held=0;
  seq.forEach((q,i)=>{
   const n=q.n,m=n.mk||{};if(n.rest)return;
   const a=sec(q.at),e=sec(q.at+n.d),vol=vols[i];
   const put=(at,dur,h,vv=vol,mid=h.midi)=>{
    if(drum)ev.push({t:at,midi:60,dur:.3,inst,vol:vv*(h.drum==='o'?1.15:1),cents:h.drum==='o'?-1900:h.drum==='y'?700:0,id:q.id});
    else ev.push({t:at,midi:mid+shift+(v.sound||0),dur,inst,vol:vv,cents:h.cents||0,id:q.id});
   };
   if(held>0){held--;if(light)ev.push({t:a,ghost:true,dur:e-a,id:q.id});return;}
   // a tie: one long sound
   let end=e;if(m['~']){let j=i;while(seq[j].n.mk?.['~']&&seq[j+1]){j++;end=sec(seq[j].at+seq[j].n.d);held++;}}
   let dur=(end-a)*(m.fer?1.6:m.st?.42:m.ten?1:inst==='piano'||inst==='harpsichord'||inst==='sitar'||inst==='guitar'?1:.96),at=a;
   if(m.fer)dur=Math.max(dur,1.2);
   const h=n.ns[n.ns.length-1],up=!drum&&down(h.step+1),lo=!drum&&down(h.step-1);
   if(m.trem){const st=.075;for(let x=0;x<dur-.02;x+=st)n.ns.forEach(z=>put(a+x,st*1.6,z,vol*.85));return;}
   if(m.tr){const st=.095,k=Math.max(2,Math.floor((dur*.8)/st/2)*2);for(let x=0;x<k;x++)put(a+x*st,st*1.25,h,vol,x%2?h.midi:up);put(a+k*st,dur-k*st,h);return;}
   if(m.mor){put(a,.1,h);put(a+.09,.1,h,vol,up);put(a+.18,dur-.18,h);return;}
   if(m.turn){const st=Math.min(dur/4,.17);[up,h.midi,lo].forEach((z,x)=>put(a+x*st,st*1.05,h,vol,z));put(a+3*st,dur-3*st,h);return;}
   if(m.gr){const z=note(m.gr);put(a,.07,z,vol*.9);at=a+.06;dur-=.06;}
   if(m.ap){const z=note(m.ap),half=dur*(near(n.w,.75)||near(n.w,1.5)||near(n.w,3)?2/3:.5);put(a,half,z,Math.min(.95,vol*1.15));at=a+half;dur-=half;}
   if(m.gliss&&seq[i+1]&&!seq[i+1].n.rest){const to=seq[i+1].n.ns[seq[i+1].n.ns.length-1].midi,k=Math.abs(to-h.midi),dir=Math.sign(to-h.midi),hold=dur*.35;put(a,hold,h);for(let x=1;x<k;x++)put(a+hold+(dur-hold)*(x-1)/(k-1),(dur-hold)/(k-1)*1.3,h,vol*.8,h.midi+dir*x);return;}
   n.ns.forEach(z=>put(at,dur,z,vol/Math.sqrt(n.ns.length)));
  });
 });
 if(v.echo){const add=ev.filter(e=>!e.ghost).flatMap(e=>[1,2,3].map(k=>({...e,id:null,t:e.t+k*v.echo*60/b0,vol:e.vol*Math.pow(.5,k)})));ev.push(...add);}
 if(v.chorus){const add=ev.filter(e=>!e.ghost).flatMap(e=>[[-14,.02],[13,.035]].map(([c,dt])=>({...e,id:null,t:e.t+dt,cents:(e.cents||0)+c,vol:e.vol*.7})));ev.push(...add);}
 return ev.sort((a,b)=>a.t-b.t);
}

// ------------------------------------------------------------------ on the page
let playing=null;
function halt(){if(!playing)return;const p=playing;playing=null;p.btn.classList.remove('on');p.btn.innerHTML=p.label;p.root.querySelectorAll('.ex-n.on').forEach(x=>x.classList.remove('on'));}
function start(root,btn,v,o={}){
 const again=playing&&playing.btn===btn;SR.stop();halt();if(again)return;
 const me=playing={btn,root,label:btn.innerHTML};btn.classList.add('on');btn.innerHTML='<i aria-hidden="true">■</i> Stop';
 const lit=o.quiet?null:root.querySelector('.ex-sheet'),ev=sound(v,{shift:o.shift||0,light:!!lit});
 const list=ev.map(e=>e.ghost?{...e,midi:60,vol:0,inst:'piano'}:e);
 if(lit)list.forEach(e=>{if(e.id)e.on=()=>{const el=lit.querySelector('[data-n="'+e.id+'"]');if(!el)return;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),Math.max(90,e.dur*1000));};});
 SR.play(list,{onEnd:()=>{if(playing===me){halt();o.end?.();}}}).then(ok=>{if(!ok&&playing===me)halt();});
}
// how far a piece may be moved up or down and stay in every instrument's range
const RANGE={piano:[33,96],harpsichord:[41,88],violin:[55,98],viola:[48,86],cello:[36,74],flute:[60,94],clarinet:[50,89],trumpet:[54,82],guitar:[40,82],sitar:[48,82]};
function shiftFor(v){
 if(v.fixed||v.parts.every(p=>p.c==='drum'))return 0;
 const ok=[-3,-2,-1,0,1,2,3].filter(s=>sound(v).every(e=>{const r=RANGE[e.inst];return !r||(e.midi+s>=r[0]&&e.midi+s<=r[1]);}));
 return ok[Math.floor(Math.random()*ok.length)]||0;
}
const label=v=>'Notation for “'+v.n.replace(/<[^>]+>/g,'')+'”, '+(v.parts.map(p=>p.name||p.i||'piano').join(', '))+'. '+v.cap.replace(/<[^>]+>/g,'');
function box(B){
 const el=document.createElement('div');el.className='ex';let at=0,quiz=null;
 const many=B.v.length>1,quizzes=(B.q||[]).map(n=>B.v.find(v=>v.n===n));
 el.innerHTML='<p class="ex-h"><span>See it and hear it</span></p>'+(B.note?'<p class="ex-note">'+B.note+'</p>':'')+(many?'<div class="ex-tabs" role="group" aria-label="Choose an example">'+B.v.map((v,i)=>'<button type="button" data-ex="'+i+'" aria-pressed="'+(i===0)+'">'+v.n+'</button>').join('')+'</div>':'')+
  '<div class="ex-view"><div class="ex-sheet" role="img"></div><p class="ex-cap"></p></div><div class="ex-row"><button type="button" class="ex-play"><i aria-hidden="true">▶</i> Play</button>'+(quizzes.length?'<button type="button" class="ex-ask secondary">Test your ear</button>':'')+'</div><div class="ex-quiz" hidden></div>';
 const sheet=el.querySelector('.ex-sheet'),view=el.querySelector('.ex-view'),Q=el.querySelector('.ex-quiz'),play=el.querySelector('.ex-play'),ask=el.querySelector('.ex-ask');
 const paint=()=>{const w=sheet.clientWidth-2;if(w<80||el._w===w+':'+at)return;el._w=w+':'+at;sheet.innerHTML=draw(B.v[at],w);sheet.setAttribute('aria-label',label(B.v[at]));};
 const show=i=>{at=i;el.querySelectorAll('.ex-tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));el.querySelector('.ex-cap').innerHTML=B.v[i].cap;paint();};
 const round=()=>{
  let v;do{v=quizzes[Math.floor(Math.random()*quizzes.length)];}while(quizzes.length>2&&quiz.last===v);
  quiz.v=v;quiz.last=v;quiz.shift=shiftFor(v);quiz.done=false;
  Q.innerHTML='<p class="ex-q"><b>'+(B.ask||'Which one did you hear?')+'</b><span>'+(quiz.n?quiz.r+' of '+quiz.n+' right':'')+'</span></p><div class="ex-row"><button type="button" class="ex-again"><i aria-hidden="true">▶</i> Play it</button></div><div class="ex-opts">'+quizzes.map(x=>'<button type="button" data-pick="'+x.n+'">'+x.n+'</button>').join('')+'</div><div class="ex-fb" aria-live="polite"></div>';
 };
 el._paint=paint;
 el.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ex!==undefined){SR.stop();halt();show(+b.dataset.ex);return;}
  if(b===play){start(el,b,B.v[at]);return;}
  if(b===ask){
   SR.stop();halt();
   if(quiz){quiz=null;Q.hidden=true;view.hidden=false;play.hidden=false;const tb=el.querySelector('.ex-tabs');if(tb)tb.hidden=false;ask.textContent='Test your ear';show(at);return;}
   quiz={n:0,r:0};view.hidden=true;play.hidden=true;const tb=el.querySelector('.ex-tabs');if(tb)tb.hidden=true;Q.hidden=false;ask.textContent='Back to the notation';round();start(el,Q.querySelector('.ex-again'),quiz.v,{quiet:true,shift:quiz.shift});return;
  }
  if(b.classList.contains('ex-again')){start(el,b,quiz.v,{quiet:true,shift:quiz.shift});return;}
  if(b.classList.contains('ex-next')){SR.stop();halt();round();const p=Q.querySelector('.ex-again');p.focus({preventScroll:true});start(el,p,quiz.v,{quiet:true,shift:quiz.shift});return;}
  if(b.dataset.pick&&!quiz.done){
   const ok=b.dataset.pick===quiz.v.n;quiz.done=true;quiz.n++;if(ok)quiz.r++;
   Q.querySelectorAll('[data-pick]').forEach(x=>{x.disabled=true;if(x.dataset.pick===quiz.v.n)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
   Q.querySelector('.ex-q span').textContent=quiz.r+' of '+quiz.n+' right';
   Q.querySelector('.ex-fb').innerHTML='<p class="'+(ok?'good':'bad')+'"><b>'+(ok?'Right.':'It was: '+quiz.v.n+'.')+'</b> '+(quiz.v.tell||quiz.v.cap)+'</p><button type="button" class="ex-next">Next one</button>';
  }
 });
 show(0);
 return el;
}
let boxes=[],ro=null;
function mount(main,id){
 const D=typeof EX_DATA!=='undefined'&&EX_DATA[id];if(!D)return;
 boxes=[];ro?.disconnect();ro=new ResizeObserver(es=>es.forEach(e=>e.target._paint()));
 Object.entries(D).forEach(([i,list])=>{const card=main.querySelector('#lesson-section-'+i);if(!card||card.querySelector('.ex'))return;list.forEach(B=>{const el=box(B);card.append(el);el._paint();ro.observe(el);boxes.push(el);});});
}
return {mount,halt,_t:{read,bars,sound,draw,barLen,RANGE,note}};
})();
