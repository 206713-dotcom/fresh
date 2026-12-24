/* =====================================================================
   EXPERIMENTS: A Level chemicals, ions, reactions and apparatus;
   equations on the bench; and the IGCSE / AS / A Level experiment
   picker that sets up the apparatus and runs the method by itself.
   Loaded after ext.js. Uses the globals from core.js, app.js and
   chemicals.js, and window.LabX from ext.js.
   ===================================================================== */
(function(){'use strict';
try{
const X=window.LabX,CHEM=X.CHEM,ION=X.ION,RX=X.RX,EQ=window.LabEQ||{};
const R=o=>RX.push(o);
const Tf=E=>2**((E.T-20)/10),SA=n=>Math.cbrt(n*n);
const hasC=(it,id)=>(it.contents||[]).some(e=>e.c===id&&e.a>1e-7);

/* ---------------- A Level ions ---------------- */
Object.assign(ION,{
  Co2:{n:'[Co(H₂O)₆]²⁺',ab:{pos:2},M:58.9,col:'#e2577a',tm:10},
  CoCl4:{n:'[CoCl₄]²⁻',ab:{neg:2},M:200.7,col:'#1534c9',tm:80},
  CuCl4:{n:'[CuCl₄]²⁻',ab:{neg:2},M:205.4,col:'#b9c80f',tm:40},
  FePh:{n:'iron(III)–phenol complex',ab:{pos:3},M:150,col:'#5b1684',tm:900},
  VO2p:{n:'VO₂⁺ (V +5)',ab:{pos:1},M:83,col:'#f3c412',tm:40},
  VO2:{n:'VO²⁺ (V +4)',ab:{pos:2},M:67,col:'#1d5fd6',tm:40},
  V3:{n:'V³⁺ (V +3)',ab:{pos:3},M:51,col:'#21913a',tm:40},
  V2:{n:'V²⁺ (V +2)',ab:{pos:2},M:51,col:'#6c2aa6',tm:40}});

ION.FeSCN&&(ION.FeSCN.tm=300);
/* ---------------- A Level chemicals ---------------- */
CHEM_CATS.push(['a2','A Level']);
ch('hclconc',{n:'Concentrated hydrochloric acid',f:'HCl (conc)',st:'aq',conc:10,cat:'a2',col:'#e9f0f4',haz:['C','I'],ab:{neg:10},look:'colourless, fuming',
  note:'About 10 mol dm⁻³. A large excess of Cl⁻ ligands: Cu²⁺ → yellow-green [CuCl₄]²⁻; pink [Co(H₂O)₆]²⁺ → blue [CoCl₄]²⁻. Adding water reverses it.'});
CHEM.hclconc.ion={H:1,Cl:1};
ch('cocl2',{n:'Cobalt(II) chloride solution',f:'CoCl₂',st:'aq',conc:0.5,cat:'a2',col:'#e2577a',tv:5,haz:['T'],ab:{pos:1,neg:1},look:'pink solution',
  note:'Pink [Co(H₂O)₆]²⁺. With concentrated HCl it turns blue ([CoCl₄]²⁻): the forward reaction is endothermic, so heating also makes it bluer.'});
CHEM.cocl2.ion={Co2:1,Cl:2};
ch('vanadate',{n:'Acidified ammonium vanadate(V)',f:'NH₄VO₃ / H⁺',st:'aq',conc:0.1,cat:'a2',col:'#f3c412',tv:4,haz:['T'],ab:{pos:0.1,neg:2.0},look:'yellow solution',
  note:'Vanadium(V) as yellow VO₂⁺. Zinc in acid reduces it step by step: yellow VO₂⁺ (+5) → blue VO²⁺ (+4) → green V³⁺ (+3) → violet V²⁺ (+2). The green seen first is yellow + blue mixed.'});
CHEM.vanadate.ion={VO2p:1,H:19,SO4:10};
ch('phenol',{n:'Phenol solution',f:'C₆H₅OH',st:'aq',conc:0.5,cat:'a2',col:'#f2efe6',haz:['T','C'],look:'colourless solution',M:94,
  note:'Phenol reacts with bromine water without a catalyst (the OH group activates the ring): white precipitate of 2,4,6-tribromophenol. Neutral FeCl₃ gives a violet colour.'});
ch('ethcl',{n:'Ethanoyl chloride',f:'CH₃COCl',st:'l',cat:'a2',col:'#f1f1e8',haz:['F','C'],look:'colourless fuming liquid',M:78.5,dens:1.1,bp:51,imm:false,
  note:'An acyl chloride. Reacts vigorously with cold water (steamy HCl fumes, ethanoic acid), with alcohols (esters, no catalyst needed) and with ammonia (amides).'});
/* hidden products */
ch('cui',{n:'Copper(I) iodide',f:'CuI',st:'s',cat:'_p',M:190.4,col:'#efe3c8',ppt:true,look:'off-white precipitate'});
ch('tbp',{n:'2,4,6-tribromophenol',f:'C₆H₂Br₃OH',st:'s',cat:'_p',M:330.8,col:'#f8f6ee',ppt:true,look:'white precipitate'});
ch('cooh2',{n:'Cobalt(II) hydroxide',f:'Co(OH)₂',st:'s',cat:'_p',M:92.9,col:'#4a68c2',ppt:true,look:'blue precipitate'});

/* ---------------- A Level reactions ---------------- */
/* ligand exchange as an equilibrium: the share of the chloro complex follows [Cl⁻] (and temperature for cobalt) */
const sig=(c,c50,k)=>1/(1+Math.exp(-(c-c50)*k));
function ligand(id,aq,cx,c50,k,obsF,obsB,eqF){
  const want=E=>{const tot=E.n(aq)+E.n(cx);return tot*sig(E.c('Cl'),typeof c50==='function'?c50(E):c50,k)-E.n(cx);};
  R({id:id+'-f',r:{[aq]:1,Cl:4},p:{[cx]:1},max:E=>Math.max(0,want(E)-1e-9),when:E=>want(E)>(E.n(aq)+E.n(cx))*0.08+1e-9,obs:obsF,eq:eqF});
  R({id:id+'-b',r:{[cx]:1},p:{[aq]:1,Cl:4},max:E=>Math.max(0,-want(E)-1e-9),when:E=>-want(E)>(E.n(aq)+E.n(cx))*0.08+1e-9,obs:obsB,eq:eqF});}
ligand('cucl4','Cu2','CuCl4',5.5,1.6,'Yellow-green: chloride ions replace the water ligands, forming [CuCl₄]²⁻ (the colour goes from 6- to 4-coordinate).',
  'Adding water pushes the equilibrium back: the blue [Cu(H₂O)₆]²⁺ returns.','[Cu(H₂O)₆]²⁺(aq) + 4Cl⁻(aq) ⇌ [CuCl₄]²⁻(aq) + 6H₂O(l)');
ligand('cocl4','Co2','CoCl4',E=>E.T>=45?3.6:6.4,1.8,'Turns blue: [CoCl₄]²⁻ forms. (The forward reaction is endothermic, so it is bluer when hot.)',
  'Turns pink again: [Co(H₂O)₆]²⁺ is favoured (more water, or colder).','[Co(H₂O)₆]²⁺(aq) + 4Cl⁻(aq) ⇌ [CoCl₄]²⁻(aq) + 6H₂O(l)   ΔH > 0');
R({id:'cu-i',r:{Cu2:2,I:4},p:{cui:2,I2:1},obs:'An off-white precipitate of copper(I) iodide forms in a brown solution of iodine.',eq:'2Cu²⁺(aq) + 4I⁻(aq) → 2CuI(s) + I₂(aq)'});
R({id:'ppt-cooh2',r:{Co2:1,OH:2},strong:['OH'],p:{cooh2:1},obs:'Blue precipitate of cobalt(II) hydroxide.',eq:'[Co(H₂O)₆]²⁺(aq) + 2OH⁻(aq) → Co(OH)₂(H₂O)₄(s) + 2H₂O(l)'});
/* vanadium: zinc reduces one oxidation state at a time */
[['VO2p','VO2',2,4,'The yellow turns green (yellow + blue), then blue: V(+5) → V(+4).','2VO₂⁺(aq) + 4H⁺(aq) + Zn(s) → 2VO²⁺(aq) + Zn²⁺(aq) + 2H₂O(l)'],
 ['VO2','V3',2,4,'Blue → green: V(+4) → V(+3).','2VO²⁺(aq) + 4H⁺(aq) + Zn(s) → 2V³⁺(aq) + Zn²⁺(aq) + 2H₂O(l)'],
 ['V3','V2',2,0,'Green → violet: V(+3) → V(+2).','2V³⁺(aq) + Zn(s) → 2V²⁺(aq) + Zn²⁺(aq)']]
.forEach(([a,b,n,h,obs,eq],i)=>R({id:'v-'+i,r:{zn:1,[a]:n,...(h?{H:h}:{})},p:{Zn2:1,[b]:n},when:E=>i===0||E.n(['VO2p','VO2'][i-1])<1e-6,
  rate:E=>0.6*SA(E.n('zn'))*E.c(a)*Tf(E)*(i===2?0.5:1),obs,eq}));
/* phenol */
R({id:'phenol-br',r:{phenol:1,Br2:3},p:{tbp:1,H:3,Br:3},obs:'Bromine water is decolourised and a white precipitate forms (2,4,6-tribromophenol). No catalyst needed: the OH group activates the ring.',
  eq:'C₆H₅OH(aq) + 3Br₂(aq) → C₆H₂Br₃OH(s) + 3HBr(aq)'});
R({id:'phenol-fe',r:{phenol:1,Fe3:1},p:{FePh:1},obs:'A violet colour: the test for phenol with neutral iron(III) chloride.',eq:'6C₆H₅OH + Fe³⁺ → [Fe(OC₆H₅)₆]³⁻ + 6H⁺   (violet complex)'});
/* acyl chlorides */
R({id:'ethcl-w',r:{ethcl:1},p:{ethanoicM:1,H:0.7,Cl:0.7,hclg:0.3},when:E=>E.wet,obs:'A vigorous reaction: steamy, misty fumes of hydrogen chloride. Ethanoic acid is left in solution.',
  eq:'CH₃COCl(l) + H₂O(l) → CH₃COOH(aq) + HCl(g)',dh:-95});
R({id:'ethcl-oh',r:{ethcl:1,ethanol:1},p:{ethylethanoate:1,hclg:1},when:E=>!E.wet,obs:'Fizzing and misty HCl fumes; a fruity smell of ethyl ethanoate. No acid catalyst or heat is needed.',
  eq:'CH₃COCl + CH₃CH₂OH → CH₃COOCH₂CH₃ + HCl(g)',dh:-60});

{const r=RX.find(x=>x.id==='fe-scn');if(r){const K=150,tgt=E=>{const V=E.V,a=(E.n('Fe3')+E.n('FeSCN'))/V,b=(E.n('SCN')+E.n('FeSCN'))/V,s=a+b+1/K;return (s-Math.sqrt(Math.max(0,s*s-4*a*b)))/2*V-E.n('FeSCN');};
  r.max=E=>Math.max(0,tgt(E));r.when=E=>tgt(E)>1e-9;
  R({id:'fe-scn-b',r:{FeSCN:1},p:{Fe3:1,SCN:1},max:E=>Math.max(0,-tgt(E)),when:E=>-tgt(E)>1e-9});}}
/* equations onto every rule (built-in and the ones above) */
RX.forEach(r=>{if(!r.note&&!r.eq&&EQ[r.id])r.eq=EQ[r.id];});

/* ---------------- A Level apparatus ---------------- */
const E0={zinc:['Zn2',-0.76,2,'Zn²⁺(aq) + 2e⁻ ⇌ Zn(s)','Zn(s)','Zn²⁺(aq)'],copper:['Cu2',0.34,2,'Cu²⁺(aq) + 2e⁻ ⇌ Cu(s)','Cu(s)','Cu²⁺(aq)'],
  iron:['Fe2',-0.44,2,'Fe²⁺(aq) + 2e⁻ ⇌ Fe(s)','Fe(s)','Fe²⁺(aq)'],silver:['Ag',0.80,1,'Ag⁺(aq) + e⁻ ⇌ Ag(s)','Ag(s)','Ag⁺(aq)'],
  magnesium:['Mg2',-2.37,2,'Mg²⁺(aq) + 2e⁻ ⇌ Mg(s)','Mg(s)','Mg²⁺(aq)'],lead:['Pb2',-0.13,2,'Pb²⁺(aq) + 2e⁻ ⇌ Pb(s)','Pb(s)','Pb²⁺(aq)'],
  nickel:['Ni2',-0.25,2,'Ni²⁺(aq) + 2e⁻ ⇌ Ni(s)','Ni(s)','Ni²⁺(aq)']};
const ED=REG.electrode;
ED.variants.push({id:'zinc',label:'(zinc)',w:12,h:150,mass:40,col:'#a9b4bd'},{id:'iron',label:'(iron)',w:12,h:150,mass:40,col:'#6e6a66'},
  {id:'silver',label:'(silver)',w:10,h:150,mass:40,col:'#d8dde1'},{id:'magnesium',label:'(magnesium ribbon)',w:6,h:150,mass:5,col:'#c9ccd0'},
  {id:'lead',label:'(lead)',w:12,h:150,mass:60,col:'#7d8590'},{id:'nickel',label:'(nickel)',w:12,h:150,mass:40,col:'#b9b49c'});
ED.readout=it=>[['Type',{graphite:'inert',platinum:'inert (for ion/ion couples)',copper:'copper: Cu²⁺/Cu',zinc:'zinc: Zn²⁺/Zn',iron:'iron: Fe²⁺/Fe',silver:'silver: Ag⁺/Ag',magnesium:'magnesium: Mg²⁺/Mg',lead:'lead: Pb²⁺/Pb',nickel:'nickel: Ni²⁺/Ni'}[variantOf(it).id]]];
{const c=(ED.controls||[]).find(k=>k.key==='term');if(c&&!c.options.some(o=>o[0]==='V'))c.options.push(['V','To voltmeter']);}
ED.tip='Graphite and platinum are inert. A copper anode dissolves in electrolysis. For a cell, dip a metal into a solution of its own ions, wire it "To voltmeter", and join the two beakers with a salt bridge.';
register({id:'voltmeter',name:'High-resistance voltmeter',cat:'electric',tags:['surface-ok'],z:4,w:96,h:74,mass:400,defaults:{},
  draw(w,h,it){const v=it.state.v,t=v==null?'– – –':(v>=0?'+':'')+v.toFixed(2);
    return `<rect class="g-darkm" x="0" y="0" width="${w}" height="${h}" rx="7"/><rect x="9" y="9" width="${w-18}" height="30" rx="3" style="fill:#13261a;stroke:#0b140e"/>
      <text x="${w/2}" y="31" text-anchor="middle" style="font:700 17px ui-monospace,monospace;fill:#7dff9a">${t} V</text>
      <circle cx="22" cy="${h-16}" r="7" style="fill:#d23b3b;stroke:#7a1c1c"/><circle cx="${w-22}" cy="${h-16}" r="7" style="fill:#25282b;stroke:#000"/>
      <text x="22" y="${h-12}" text-anchor="middle" style="font:700 10px sans-serif;fill:#fff">+</text><text x="${w-22}" y="${h-12}" text-anchor="middle" style="font:700 10px sans-serif;fill:#fff">−</text>`;},
  readout:it=>[['Reading',it.state.v==null?'no cell':((it.state.v>=0?'+':'')+it.state.v.toFixed(2)+' V')],['Positive electrode',it.state.pos||'–'],['Status',it.state.msg||'']],
  use:'Measures the e.m.f. of a cell. It draws almost no current, so the reading is the cell potential.',
  tip:'Set two electrodes to "To voltmeter". Each electrode must dip into a solution of its own ions, and the two solutions must be joined by a salt bridge.'});
register({id:'saltbridge',name:'Salt bridge',cat:'electric',tags:[],z:7,w:180,h:120,mass:30,
  draw(w,h){const d=`M14,${h} L14,24 Q14,10 28,10 L${w-28},10 Q${w-14},10 ${w-14},24 L${w-14},${h}`;
    return `<path d="${d}" style="fill:none;stroke:#e9e2c8;stroke-width:13;stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:#cdbf8f;stroke-width:9;stroke-linecap:round;stroke-dasharray:2 3"/>`;},
  use:'Filter paper soaked in saturated KNO₃. Lets ions move between the two half-cells to complete the circuit without mixing the solutions.',
  tip:'Drop it so one leg dips into each beaker.'});

/* ---------------- electrochemical cell ---------------- */
function inLiquid(p,c){const {w}=dims(c);if(!isContainer(c)||Math.abs(p.x-c.x)>w/2-1||!(p.y<c.y))return false;const A=X.analyse(c);return A.V>0&&p.y>liquidTopWorld(c);}
const contAt=p=>items.find(c=>isContainer(c)&&inLiquid(p,c));
function potential(el,c){const ions=X.sampleIons(c),V=Math.max(1e-6,X.analyse(c).Vaq/1000),cc=k=>Math.max(1e-6,(ions[k]||0)/V),lg=Math.log10;
  const m=E0[el.variant];if(m){const [ion,e0,n,half,red,ox]=m;return {E:e0+0.059/n*lg(cc(ion)),half,red,ox,n,weak:!(ions[ion]>1e-7)};}
  if(ions.MnO4>1e-7)return {E:1.51,half:'MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O',n:5};
  if(ions.Cr2O7>1e-7)return {E:1.33,half:'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O',n:6};
  if(ions.Fe3>1e-7||ions.Fe2>1e-7)return {E:0.77+0.059*lg(cc('Fe3')/cc('Fe2')),half:'Fe³⁺(aq) + e⁻ ⇌ Fe²⁺(aq)',red:'Fe²⁺(aq)',ox:'Fe³⁺(aq)',n:1};
  if(ions.Cl2>1e-7)return {E:1.36,half:'Cl₂ + 2e⁻ ⇌ 2Cl⁻',n:2};
  if(ions.Br2>1e-7)return {E:1.09,half:'Br₂ + 2e⁻ ⇌ 2Br⁻',n:2};
  if(ions.I2>1e-7)return {E:0.54,half:'I₂ + 2e⁻ ⇌ 2I⁻',n:2};
  if(ions.FeCN63>1e-7||ions.FeCN64>1e-7)return {E:0.36+0.059*lg(cc('FeCN63')/cc('FeCN64')),half:'[Fe(CN)₆]³⁻ + e⁻ ⇌ [Fe(CN)₆]⁴⁻',n:1};
  if(ions.VO2p>1e-7)return {E:1.00,half:'VO₂⁺ + 2H⁺ + e⁻ ⇌ VO²⁺ + H₂O',n:1};
  return null;}
const gcd=(a,b)=>b?gcd(b,a%b):a,co=n=>n===1?'':n;
function cellTick(){let dirty=false;
  for(const vm of items.filter(i=>i.type==='voltmeter')){let v=null,msg='',pos='';
    const els=items.filter(e=>e.type==='electrode'&&e.state.term==='V');
    if(els.length<2)msg='Wire two electrodes "To voltmeter".';
    else{const [a,b]=els,ca=contAt({x:a.x,y:a.y-6}),cb=contAt({x:b.x,y:b.y-6});
      if(!ca||!cb)msg='Both electrodes must dip into a solution.';
      else if(ca===cb){v=0;msg='Both electrodes are in the same solution: no cell.';}
      else{const br=items.find(s=>{if(s.type!=='saltbridge')return false;const {w}=dims(s),L={x:s.x-w/2+14,y:s.y-4},Rr={x:s.x+w/2-14,y:s.y-4};
          return (inLiquid(L,ca)&&inLiquid(Rr,cb))||(inLiquid(L,cb)&&inLiquid(Rr,ca));});
        const pa=potential(a,ca),pb=potential(b,cb);
        if(!pa||!pb)msg='An inert electrode needs a redox couple (for example Fe³⁺/Fe²⁺) in its solution.';
        else if(!br){v=0;msg='No salt bridge: the circuit is not complete, so the reading is zero.';}
        else{const [P,N,Pe,Ne,Pc]=pa.E>=pb.E?[pa,pb,a,b,ca]:[pb,pa,b,a,cb];v=P.E-N.E;pos=nameOf(Pe);const r2=x=>(x>=0?'+':'')+x.toFixed(2);
          msg='E(cell) = E(+) − E(−) = ('+r2(P.E)+') − ('+r2(N.E)+') = '+r2(v)+' V';
          let eq='(+) '+P.half+'   (−) '+N.half;
          if(P.red&&N.red){const l=P.n*N.n/gcd(P.n,N.n),kp=l/P.n,kn=l/N.n;eq=`${co(kn)}${N.red} + ${co(kp)}${P.ox} → ${co(kn)}${N.ox} + ${co(kp)}${P.red}`;}
          if(vm.state.eqKey!==eq){vm.state.eqKey=eq;X.note(Pc,'Cell: the '+(variantOf(Pe)?.id||'')+' electrode is positive (reduction happens there). '+msg,eq);}}}}
    v=v==null?null:Math.round(v*100)/100;
    if(vm.state.v!==v||vm.state.msg!==msg){vm.state.v=v;vm.state.msg=msg;vm.state.pos=pos;dirty=true;}}
  if(dirty)renderStage();}
setInterval(cellTick,400);

/* ---------------- equations and wires drawn on the bench ---------------- */
const svgEl=document.getElementById('stage');
let gEq=document.getElementById('lEq');if(!gEq){gEq=document.createElementNS('http://www.w3.org/2000/svg','g');gEq.id='lEq';svgEl.appendChild(gEq);}
const escS=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function drawEq(){let s='';const fs=Math.max(11,13/view.s),fe=8.6/view.s;/* fe: equation labels, about 8.6 px on screen whatever the zoom */
  for(const vm of items.filter(i=>i.type==='voltmeter')){const {w,h}=dims(vm);
    items.filter(e=>e.type==='electrode'&&e.state.term==='V').slice(0,2).forEach((e,i)=>{const P=potentialSide(vm,e,i),tx=vm.x-w/2+(P?22:w-22),ty=vm.y-16,eh=dims(e).h;
      s+=`<path d="M${tx},${ty} C${tx},${ty-90} ${e.x},${e.y-eh-80} ${e.x},${e.y-eh+4}" style="fill:none;stroke:${P?'#d23b3b':'#25282b'};stroke-width:2.2;opacity:.85"/>`;});}
  /* names of tubes standing in a rack (the normal labels hide them) */
  for(const t of items){if(!t.state.tag||!t.mount)continue;const p=byId(t.mount.pid);if(!p||p.type!=='rack')continue;const fz=fs*0.78,tw=t.state.tag.length*fz*0.56+8;
    s+=`<g class="tubetag"><rect x="${t.x-tw/2}" y="${t.y-46}" width="${tw}" height="${fz+6}" rx="4"/><text x="${t.x}" y="${t.y-46+fz+1}" text-anchor="middle" style="font-size:${fz}px">${escS(t.state.tag)}</text></g>`;}
  const tags=[];
  for(const c of items){if(!c.state.eq||!isContainer(c)||!(c.contents||[]).length)continue;const {h}=dims(c);let y=c.y-h-14;
    items.filter(k=>k.mount&&k.mount.pid===c.id).forEach(k=>{y=Math.min(y,k.y-dims(k).h-12);});
    const t=c.state.eq,wpx=t.length*fe*0.54+12;tags.push({c,t,w:wpx,x:c.x,y,top:c.y-h,T:c.state.eqT||0});}
  /* place every label where it covers no apparatus and no other label: just above its container if free,
     otherwise higher up or to either side, with a dotted leader back to the container */
  const H=fe+7,boxes=items.map(k=>{const d=dims(k);return {x0:k.x-d.w/2-3,x1:k.x+d.w/2+3,y0:k.y-d.h-3,y1:k.y+3};}),placed=[];
  const hit=(x,y,w)=>{const x0=x-w/2,x1=x+w/2,y0=y-H,y1=y;return boxes.some(b=>x0<b.x1&&x1>b.x0&&y0<b.y1&&y1>b.y0)||placed.some(o=>x0<o.x+o.w/2+4&&x1>o.x-o.w/2-4&&y0<o.y+4&&y1>o.y-H-4);};
  tags.sort((a,b)=>b.T-a.T);
  for(const g of tags){const cw=dims(g.c).w,cand=[];
    for(let k=0;k<14;k++){const y=g.y-k*(H+5);cand.push([g.x,y]);if(k<8){cand.push([g.x-cw/2-g.w/2-10,g.top+H+k*(H+5)-k*2*(H+5)]);cand.push([g.x+cw/2+g.w/2+10,g.top+H+k*(H+5)-k*2*(H+5)]);}}
    const f=cand.find(([x,y])=>!hit(x,y,g.w))||cand[cand.length-1];g.x0=g.x;g.x=f[0];g.y=f[1];placed.push(g);}
  for(const g of placed){const ty=g.y-H/2,lead=Math.abs(g.x-g.x0)>2||g.y<g.top-H-12;
    s+=`<g class="eqlab" data-eq="${escS(g.t)}" data-cid="${g.c.id}">${lead?`<path d="M${g.x0===g.x?g.x:g.x+(g.x0>g.x?g.w/2:-g.w/2)},${ty} L${g.x0},${g.top-3}" class="eqlead"/>`:''}<rect x="${g.x-g.w/2}" y="${g.y-H}" width="${g.w}" height="${H}" rx="${H/2}"/><text x="${g.x}" y="${g.y-H/2+fe*0.36}" text-anchor="middle" style="font-size:${fe}px">${escS(g.t)}</text></g>`;}
  if(gEq._s!==s){gEq.innerHTML=s;gEq._s=s;}}
function potentialSide(vm,e,i){/* the + lead goes to the electrode with the higher potential */
  const els=items.filter(k=>k.type==='electrode'&&k.state.term==='V');if(els.length<2||!vm.state.pos)return i===0;return nameOf(e)===vm.state.pos&&els.indexOf(e)===els.findIndex(k=>nameOf(k)===vm.state.pos);}
renderStage=(f=>function(){f.apply(this,arguments);try{drawEq();}catch(e){}})(renderStage);
renderLabels=(f=>function(){f.apply(this,arguments);try{drawEq();}catch(e){}})(renderLabels);
/* overlapping labels in a rack: only the newest shows above each tube, so stagger them */
const st=document.createElement('style');st.textContent=`
.g-liquid{opacity:1!important}
#lEq .eqlab rect{fill:#fffdf6;stroke:#d9a520;stroke-width:1.2;opacity:.96}
#lEq .tubetag rect{fill:#fff;stroke:rgba(0,0,0,.25);stroke-width:.8}#lEq .tubetag text{fill:#222;font-weight:700;font-family:ui-sans-serif,system-ui,sans-serif}
#lEq .eqlead{stroke:#d9a520;stroke-width:1.2;stroke-dasharray:3 3;fill:none}
#lEq .eqlab text{fill:#3a2a00;font-family:ui-sans-serif,system-ui,sans-serif;font-weight:600}
@media (prefers-color-scheme:dark){#lEq .eqlab rect{fill:#2a2410;stroke:#d9a520}#lEq .tubetag rect{fill:#fff;stroke:rgba(0,0,0,.25);stroke-width:.8}#lEq .tubetag text{fill:#222;font-weight:700;font-family:ui-sans-serif,system-ui,sans-serif}
#lEq .eqlead{stroke:#d9a520;stroke-width:1.2;stroke-dasharray:3 3;fill:none}
#lEq .eqlab text{fill:#ffe9a8}}
.x-eq{display:block;margin-top:4px;padding:4px 8px;border-radius:8px;background:rgba(217,165,32,.12);border:1px solid rgba(217,165,32,.45);font-weight:600;font-size:12.5px;line-height:1.45}
.xp{display:flex;flex-direction:column;gap:10px}
.xp-h{display:flex;align-items:center;justify-content:space-between;gap:8px}
.xp-h b{font-size:15px}
.xp-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:var(--panel-2,rgba(127,127,127,.08));padding:4px;border-radius:12px}
.xp-seg button{border:0;border-radius:9px;padding:8px 4px;font:inherit;font-weight:700;font-size:12.5px;cursor:pointer;background:transparent;color:inherit}
.xp-seg button[aria-pressed=true]{background:var(--accent,#2f6fd6);color:#fff}
.xp-topic{border:1px solid var(--line,rgba(127,127,127,.25));border-radius:12px;overflow:hidden}
.xp-topic>summary{list-style:none;cursor:pointer;padding:10px 12px;font-weight:700;font-size:13px;display:flex;justify-content:space-between;gap:8px}
.xp-topic>summary::-webkit-details-marker{display:none}
.xp-topic>summary span{opacity:.6;font-weight:600}
.xp-topic[open]>summary{border-bottom:1px solid var(--line,rgba(127,127,127,.2))}
.xp-ex{padding:9px 12px;display:flex;flex-direction:column;gap:6px;border-top:1px dashed var(--line,rgba(127,127,127,.18))}
.xp-ex:first-of-type{border-top:0}
.xp-ex b{font-size:13px}.xp-ex p{margin:0;font-size:12px;opacity:.8;line-height:1.4}
.xp-go{align-self:flex-start;border:0;border-radius:9px;padding:6px 12px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;background:var(--accent,#2f6fd6);color:#fff}
.xp-go.sec{background:transparent;color:inherit;border:1px solid var(--line,rgba(127,127,127,.35))}
.xp-steps{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;counter-reset:s}
.xp-steps li{counter-increment:s;display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.4;padding:7px 9px;border-radius:10px;background:var(--panel-2,rgba(127,127,127,.07))}
.xp-steps li::before{content:counter(s);flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:800;background:rgba(127,127,127,.2)}
.xp-steps li.done::before{content:'✓';background:#2e9d58;color:#fff}
.xp-steps li.now{outline:2px solid var(--accent,#2f6fd6)}
.xp-steps li>span{min-width:0}
.xp-d{display:block;margin-top:5px;padding-top:5px;border-top:1px dashed rgba(127,127,127,.28);font-size:11.5px;line-height:1.5;opacity:.82;font-weight:400}
.xp-steps li.done .xp-d{display:none}
.xp-steps li.now .xp-d{opacity:1}
.xp-steps li button{margin-left:auto;flex:none;border:1px solid var(--line,rgba(127,127,127,.35));background:transparent;color:inherit;border-radius:7px;font:inherit;font-size:11px;padding:2px 7px;cursor:pointer}
.xp-eqs{display:flex;flex-direction:column;gap:5px}
.xp-row{display:flex;gap:6px;flex-wrap:wrap}
.xp-tag{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(127,127,127,.15)}
details.xp-how>summary{cursor:pointer;font-weight:700;font-size:12.5px;opacity:.8}`;
document.head.appendChild(st);

/* ---------------- bench builder ---------------- */
const F=FLOOR;
const tag=(it,t)=>{if(t)it.state.tag=t;return it;};
Object.values(REG).forEach(d=>{const orig=d.nameFn;d.nameFn=it=>it.state&&it.state.tag?it.state.tag:(orig?orig(it):d.name+(variantOf(it)?' '+variantOf(it).label:''));});
function add(type,x,y,o={}){const it=newItem(type,o.variant);it.x=x;it.y=y??F;Object.assign(it.state,o.state||{});items.push(it);layout();if(y!=null)settle(it);
  (o.fill||[]).forEach(([c,a])=>X.addTo(it,c,a));tag(it,o.tag);return it;}
const B={
  add,
  bottle(id,x){return add('reagent',x,null,{state:{chem:id,pour:defPour(CHEM[id])}});},
  rack(x,list){const r=add('rack',x,null);const out=list.map((t,i)=>{if(!t)return null;const [type,fill,tg]=t;return add(type,x-75+22+i*26.5,F-30,{fill,tag:tg});});return [r,...out.filter(Boolean)];},
  heat(x,vessel='beaker',o={}){const b=add('bunsen',x,null,{state:{lit:false,air:'open'}});add('tripod',x,null);add('gauze',x,F-130);
    const v=add(vessel,x,F-137,o);return {bunsen:b,v};},
  clamp(type,x,bottom,o={}){const d=REG[type],tmp=newItem(type,o.variant),{h}=dims(tmp),jy=bottom-h*0.62;
    add('clamp',x-30,null,{state:{clampH:Math.max(0.08,Math.min(0.95,(F-12-jy)/360))}});return add(type,x,bottom,o);},
  /* a delivery tube in the neck of src, leading into a new tube clamped so the gas goes in */
  gas(src,destType='boilingtube',o={}){const {h}=dims(src);const d=add('delivery',src.x+62,src.y-h+9);
    const end={x:d.x-dims(d).w/2+dims(d).w-6,y:d.y-20};let dest=null;
    if(destType==='syringe'){add('clamp',end.x-100-30+60,null,{state:{clampH:Math.max(0.08,(F-12-(end.y+16-16))/360)}});dest=add('syringe',end.x-100+100,end.y+16);}
    else if(destType){const tmp=newItem(destType),dh=dims(tmp).h,bottom=Math.min(F,end.y+dh-30);dest=B.clamp(destType,end.x,bottom,o);}
    return {d,dest,end};},
  zero(bur){const e=bur.contents&&bur.contents[0];if(!e)return bur;const r1=buretteReading(bur);e.a-=5;const r2=buretteReading(bur);e.a+=5;if(r1==null||r2==null)return bur;
    e.a=Math.max(1,e.a+r1/((r2-r1)/5));return bur;},
  bath(wb,type,x,o){return add(type,x,wb.y-dims(wb).h+14,o);},
  electrode(x,bottom,variant,term){return add('electrode',x,bottom,{variant,state:{term}});}};

/* ---------------- step actions ---------------- */
let run=null;
const S={
  pour(c,id,amt,msg){const got=X.pourChem(c,id,amt);X.react(c,0);commit();renderAll();
    toast(msg||`Added ${CHEM[id].st==='s'?amt+' g':amt<0.5?'a few drops':amt+' cm³'} of ${CHEM[id].n.toLowerCase()} to ${nameOf(c)}.`);return got;},
  tap(bur,v){const t=containerBelow(bur);if(!t)return;const got=X.transfer(bur,t,v,true);X.react(t,0);commit();renderAll();
    const r=buretteReading(bur);toast(`Ran ${got.toFixed(1)} cm³ from the burette into ${nameOf(t)}.`+(r!=null?` Burette reads ${r.toFixed(2)} cm³.`:''));},
  move(it,x,y){it.mount=null;it.x=x;it.y=y;layout();settle(it);commit();renderAll();},
  set(it,k,v){it.state[k]=v;commit();renderAll();},
  light(b,air='open'){b.state.lit=true;b.state.air=air;commit();renderAll();toast(`Bunsen lit (${air==='closed'?'yellow, safety flame':'blue flame'}).`);},
  speed(v){X.setSpeed(v);const bt=document.getElementById('bSpeed');if(bt){bt.textContent='Time ×'+v;bt.setAttribute('aria-pressed',v>1);}},
  probeAt(type,c,o={}){const it=add(type,c.x,c.y,o);const {w}=dims(it),{h}=dims(c);it.x=c.x+w/2-10;it.y=(c.state.flip?c.y:c.y-h)-2;layout();X.probe(it);commit();renderAll();return it;},
  flame(tube,b){const L=add('nichrome',tube.x,tube.y);const {w}=dims(L);L.x=tube.x-(w/2-5.5);L.y=tube.y-6;X.probe(L);
    const bh=dims(b).h;L.x=b.x-(w/2-5.5);L.y=b.y-bh-26;layout();X.probe(L);commit();renderAll();return L;},
  ph(meter,c){const A=X.analyse(c);toast(`pH meter: pH = ${A.pH==null?'–':A.pH.toFixed(2)}`);X.note(c,`pH = ${A.pH==null?'–':A.pH.toFixed(2)}`);},
  cool(c){c.state.temp=20;commit();renderAll();},
  unplug(d){if(!d||!d.mount)return;d.mount=null;d.x+=150;d.y=F;layout();commit();renderAll();toast('Delivery tube taken out of the limewater.');}};

/* lift the delivery tube out as soon as the limewater has gone milky */
function watchMilky(k){const t0=Date.now(),iv=setInterval(()=>{if(!k.lw||!k.d||Date.now()-t0>30000){clearInterval(iv);return;}if(LabX.analyse(k.lw).cloud>0.3){clearInterval(iv);S.unplug(k.d);}},60);timers.push(iv);}
/* ---------------- the experiments ---------------- */
const TUBE='testtube',BT='boilingtube';
const EXP=[];const E=(stage,topic,o)=>EXP.push({stage,topic,...o});

/* ===== IGCSE ===== */
E('igcse','Experimental techniques',{id:'crystal',t:'Crystallisation of copper(II) sulfate',aim:'Evaporate water from copper(II) sulfate solution to make it saturated, then let crystals form.',
  build(){const {bunsen,v}=B.heat(400,'basin');X.addTo(v,'cuso4aq',40);tag(v,'Evaporating basin · CuSO₄(aq)');B.bottle('cuso4aq',600);return {bunsen,v};},
  steps:[{t:'Light the Bunsen (blue flame) under the evaporating basin.',do:k=>{S.light(k.bunsen);S.speed(20);},wait:7000},
    {t:'Heat until the solution is about one third of its volume (saturated), then stop heating.',do:k=>{k.bunsen.state.lit=false;commit();renderAll();toast('Bunsen turned off. Leave the saturated solution to cool: crystals form.');S.speed(1);}}]});
E('igcse','Acids, bases and salts',{id:'titr',t:'Acid–alkali titration (HCl and NaOH)',aim:'Find the volume of NaOH that exactly neutralises 25.0 cm³ of HCl, using phenolphthalein.',
  build(){add('clamp',200,null,{state:{clampH:0.62}});const f=add('conical',230,null,{variant:'250',fill:[['hcl',25]],tag:'Conical flask · 25.0 cm³ HCl'});add('tile',230,null);
    const bur=B.zero(add('burette',230,505,{fill:[['naoh',50]],tag:'Burette · NaOH'}));B.bottle('phph',420);B.bottle('naoh',520);B.bottle('hcl',620);return {f,bur};},
  steps:[{t:'Add 3 drops of phenolphthalein to the HCl in the flask (colourless in acid).',do:k=>S.pour(k.f,'phph',0.15)},
    {t:'Run in 20 cm³ of NaOH quickly while swirling (rough titre).',do:k=>S.tap(k.bur,20)},
    {t:'Add 4.5 cm³ more, then go drop by drop near the end point.',do:k=>S.tap(k.bur,4.5)},
    {t:'One drop at a time…',do:k=>S.tap(k.bur,0.4)},
    {t:'The first drop that turns the solution permanently pale pink is the end point. Read the burette.',do:k=>S.tap(k.bur,0.15)}]});
E('igcse','Acids, bases and salts',{id:'salt',t:'Making copper(II) sulfate from copper(II) oxide',aim:'React an insoluble base with warm dilute sulfuric acid to make a soluble salt.',
  build(){const {bunsen,v}=B.heat(420,'beaker',{variant:'100'});X.addTo(v,'h2so4',30);tag(v,'Beaker · dilute H₂SO₄');B.bottle('cuo',600);add('spatula',700,null);return {bunsen,v};},
  steps:[{t:'Warm the dilute sulfuric acid gently.',do:k=>{S.light(k.bunsen,'closed');S.speed(3);},wait:3000},
    {t:'Add copper(II) oxide a spatula at a time, stirring, until some black solid is left (excess, so all the acid is used).',do:k=>S.pour(k.v,'cuo',1.5),wait:4000},
    {t:'More copper(II) oxide: the solution turns blue.',do:k=>S.pour(k.v,'cuo',1.5),wait:4000},
    {t:'Filter off the excess CuO, then crystallise the blue filtrate.',do:k=>{k.bunsen.state.lit=false;S.speed(1);commit();renderAll();}}]});
E('igcse','Acids, bases and salts',{id:'co2',t:'Acid + carbonate: testing for carbon dioxide',aim:'Marble chips react with hydrochloric acid; bubble the gas through limewater.',
  build(){const src=B.clamp(BT,330,F-60,{});tag(src,'Boiling tube · marble chips');const g=B.gas(src,BT,{fill:[['limewater',12]],tag:'Limewater'});return {src,lw:g.dest,d:g.d};},
  steps:[{t:'Put some marble chips in the boiling tube.',do:k=>S.pour(k.src,'caco3',2)},
    {t:'Add dilute hydrochloric acid and fit the delivery tube quickly.',do:k=>{S.pour(k.src,'hcl',10);watchMilky(k);},wait:4000},
    {t:'The limewater turns milky (CO₂). Lift the delivery tube out (too much CO₂ would make it clear again).',do:k=>S.unplug(k.d)}]});
E('igcse','Chemical reactions',{id:'thio',t:'Rate: sodium thiosulfate and acid (“disappearing cross”)',aim:'Time how long it takes for the sulfur precipitate to hide a cross under the flask.',
  build(){add('tile',420,null);const f=add('conical',420,F-6,{variant:'250',fill:[['thio',40]],tag:'Conical flask · Na₂S₂O₃(aq)'});add('stopclock',560,null);B.bottle('hcl',660);return {f};},
  steps:[{t:'Add 10 cm³ of dilute HCl and start the stop clock.',do:k=>{S.pour(k.f,'hcl',10);S.speed(5);},wait:6000},
    {t:'The solution goes cloudy yellow (sulfur). Stop the clock when the cross disappears. Warmer or more concentrated = faster.',do:()=>S.speed(1)}]});
E('igcse','Chemical reactions',{id:'h2o2',t:'Catalyst: decomposition of hydrogen peroxide',aim:'Manganese(IV) oxide speeds up the breakdown of H₂O₂; test the gas with a glowing splint.',
  build(){const t=B.clamp(BT,420,F-60,{fill:[['h2o2',15]],tag:'Boiling tube · H₂O₂(aq)'});return {t};},
  steps:[{t:'Add a little manganese(IV) oxide (catalyst).',do:k=>S.pour(k.t,'mno2',0.5),wait:2500},
    {t:'Hold a glowing splint in the mouth of the tube.',do:k=>S.probeAt('splint',k.t,{state:{fire:'glowing'}})}]});
E('igcse','Chemical reactions',{id:'mgsyr',t:'Rate: magnesium + acid into a gas syringe',aim:'Collect the hydrogen made and measure its volume over time.',
  build(){const src=B.clamp(BT,300,F-40,{fill:[['hcl',15]],tag:'Boiling tube · HCl(aq)'});const g=B.gas(src,'syringe');add('stopclock',560,null);return {src,syr:g.dest};},
  steps:[{t:'Drop in a piece of magnesium ribbon, fit the bung and start timing.',do:k=>{S.pour(k.src,'mg',0.1);S.speed(5);},wait:7000},
    {t:'Read the gas syringe every 10 s. Then test the gas: a lit splint gives a squeaky pop (hydrogen).',do:k=>{S.speed(1);}}]});
E('igcse','Chemical reactions',{id:'cuco3',t:'Thermal decomposition of copper(II) carbonate',aim:'Heat green copper(II) carbonate; the gas turns limewater milky.',
  build(){const b=add('bunsen',330,null,{state:{lit:false}});const src=B.clamp(BT,330,F-150,{fill:[['cuco3',0.6]],tag:'Boiling tube · CuCO₃'});const g=B.gas(src,BT,{fill:[['limewater',12]],tag:'Limewater'});return {b,src,d:g.d,lw:g.dest};},
  steps:[{t:'Heat the copper(II) carbonate strongly.',do:k=>{S.light(k.b);S.speed(2);watchMilky(k);},wait:9000},
    {t:'Green → black (CuO), and the limewater turns milky. Take the delivery tube out of the limewater before you stop heating (suck-back).',do:k=>{S.speed(1);S.unplug(k.d);k.b.state.lit=false;commit();renderAll();}}]});
E('igcse','Energetics',{id:'neutT',t:'Temperature rise in neutralisation',aim:'Measure the temperature change when HCl and NaOH react in an insulated cup.',
  build(){const c=add('polycup',420,null,{fill:[['hcl',25]],tag:'Polystyrene cup · 25 cm³ HCl'});const th=add('thermometer',420,F-6);B.bottle('naoh',560);return {c};},
  steps:[{t:'Record the starting temperature of the acid.',do:k=>toast(`Start: ${(k.c.state.temp??20).toFixed(1)} °C`)},
    {t:'Add 25 cm³ of NaOH(aq), stir, and record the highest temperature.',do:k=>{S.pour(k.c,'naoh',25);setTimeout(()=>toast(`Highest temperature: ${(k.c.state.temp??20).toFixed(1)} °C — exothermic.`),900);}}]});
E('igcse','Electrochemistry',{id:'elcu',t:'Electrolysis of copper(II) sulfate (graphite electrodes)',aim:'Copper forms at the cathode; oxygen at the anode.',
  build(){const v=add('beaker',460,null,{variant:'250',fill:[['cuso4aq',150]],tag:'Beaker · CuSO₄(aq)'});const pp=add('powerpack',660,null,{state:{on:false,volts:6}});
    const a=B.electrode(440,F-12,'graphite','+');const c=B.electrode(482,F-12,'graphite','-');return {pp};},
  steps:[{t:'Switch the power supply on (6 V).',do:k=>{S.set(k.pp,'on',true);S.speed(20);},wait:7000},
    {t:'Pink-brown copper coats the cathode; bubbles of oxygen at the anode; the blue fades.',do:()=>S.speed(1)}]});
E('igcse','Electrochemistry',{id:'brine',t:'Electrolysis of concentrated sodium chloride (brine)',aim:'Hydrogen at the cathode, chlorine at the anode; test chlorine with damp litmus.',
  build(){const v=add('beaker',460,null,{variant:'250',fill:[['naclaq',150]],tag:'Beaker · NaCl(aq)'});const pp=add('powerpack',660,null,{state:{on:false,volts:6}});
    B.electrode(440,F-12,'graphite','+');B.electrode(482,F-12,'graphite','-');return {pp,v};},
  steps:[{t:'Switch on (6 V).',do:k=>{S.set(k.pp,'on',true);S.speed(5);},wait:5000},
    {t:'Hold damp blue litmus paper above the anode: it turns red, then is bleached (chlorine).',do:k=>{S.speed(1);S.probeAt('indpaper',k.v,{variant:'blue'});}}]});
E('igcse','Electrochemistry',{id:'pbbr',t:'Electrolysis of molten lead(II) bromide',aim:'An ionic compound conducts only when molten: lead at the cathode, bromine at the anode.',
  build(){const {bunsen,v}=B.heat(460,'basin');X.addTo(v,'pbbr2',12);tag(v,'Basin · PbBr₂(s)');const pp=add('powerpack',660,null,{state:{on:true,volts:6}});
    B.electrode(440,F-142,'graphite','+');B.electrode(480,F-142,'graphite','-');return {bunsen,pp};},
  steps:[{t:'The power is on but the solid does not conduct. Heat it until it melts.',do:k=>{S.light(k.bunsen);S.speed(20);},wait:8000},
    {t:'Molten: grey lead at the cathode and red-brown bromine vapour at the anode (fume cupboard!).',do:()=>S.speed(1)}]});
E('igcse','Metals',{id:'react',t:'Reactivity series: metals in dilute acid',aim:'Compare how fast magnesium, zinc, iron and copper react with hydrochloric acid.',
  build(){const [r,a,b,c,d]=B.rack(420,[[TUBE,[['hcl',6]],'Mg'],[TUBE,[['hcl',6]],'Zn'],[TUBE,[['hcl',6]],'Fe'],[TUBE,[['hcl',6]],'Cu']]);return {a,b,c,d};},
  steps:[{t:'Add a piece of each metal to its tube.',do:k=>{S.pour(k.a,'mg',0.05);S.pour(k.b,'zn',0.3);S.pour(k.c,'fe',0.3);S.pour(k.d,'cu',0.3);S.speed(5);},wait:6000},
    {t:'Mg fizzes fastest, then Zn, then Fe (slow). Cu: no reaction — it is below hydrogen.',do:()=>S.speed(1)}]});
E('igcse','Metals',{id:'disp',t:'Displacement: zinc in copper(II) sulfate',aim:'A more reactive metal displaces a less reactive one from its salt solution.',
  build(){const [r,a,b]=B.rack(420,[[BT,[['cuso4aq',12]],'CuSO₄ + Zn'],null,[BT,[['cuso4aq',12]],'CuSO₄ + Mg']]);return {a,b};},
  steps:[{t:'Add zinc powder to one tube and magnesium to the other.',do:k=>{S.pour(k.a,'zn',1);S.pour(k.b,'mg',0.4);S.speed(20);},wait:7000},
    {t:'Pink-brown copper forms, the blue fades and the tubes get warm.',do:()=>S.speed(1)}]});
E('igcse','Metals',{id:'g1',t:'Group 1 metals with water',aim:'Lithium, sodium and potassium react with water to form hydrogen and an alkaline solution.',
  build(){const [a,b,c]=[['Li',330],['Na',500],['K',670]].map(([t,x])=>add('beaker',x,null,{variant:'250',fill:[['water',150],['ui',2]],tag:'Water + UI · '+t}));return {a,b,c};},
  steps:[{t:'Drop a small piece of each metal into water with universal indicator.',do:k=>{S.pour(k.a,'li',0.05);S.pour(k.b,'na',0.05);S.pour(k.c,'k',0.05);S.speed(5);},wait:6000},
    {t:'Reactivity increases down the group; the indicator turns purple (alkali hydroxide).',do:()=>S.speed(1)}]});
E('igcse','The Periodic Table',{id:'halo',t:'Halogen displacement reactions',aim:'A more reactive halogen displaces a less reactive halide from solution.',
  build(){const [r,a,b,c]=B.rack(420,[[TUBE,[['kbr',4]],'KBr + Cl₂'],[TUBE,[['ki',4]],'KI + Cl₂'],[TUBE,[['ki',4]],'KI + Br₂']]);B.bottle('clwater',620);B.bottle('brwater',720);return {a,b,c};},
  steps:[{t:'Add chlorine water to KBr(aq): orange (bromine).',do:k=>S.pour(k.a,'clwater',3)},
    {t:'Add chlorine water to KI(aq): brown (iodine).',do:k=>S.pour(k.b,'clwater',3)},
    {t:'Add bromine water to KI(aq): brown (iodine). Reactivity: Cl₂ > Br₂ > I₂.',do:k=>S.pour(k.c,'brwater',3)}]});
E('igcse','Chemical analysis',{id:'cat',t:'Testing for cations with sodium hydroxide',aim:'Identify Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺ and Al³⁺ by the colour of their hydroxide precipitates.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['cuso4aq',3]],'Cu²⁺'],[TUBE,[['feso4',3]],'Fe²⁺'],[TUBE,[['fecl3',3]],'Fe³⁺'],[TUBE,[['znso4',3]],'Zn²⁺'],[TUBE,[['alsulf',3]],'Al³⁺']]);B.bottle('naoh',620);return {t};},
  steps:[{t:'Add a few drops of NaOH(aq) to each.',do:k=>k.t.forEach(x=>S.pour(x,'naoh',1,'A few drops of NaOH added to each tube.'))},
    {t:'Now add NaOH in excess: Zn(OH)₂ and Al(OH)₃ dissolve (amphoteric); the others stay.',do:k=>k.t.forEach(x=>S.pour(x,'naoh',5,'Excess NaOH added.'))}]});
E('igcse','Chemical analysis',{id:'catnh3',t:'Testing for cations with aqueous ammonia',aim:'Ammonia tells Zn²⁺ from Al³⁺, and gives deep blue with Cu²⁺.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['cuso4aq',3]],'Cu²⁺'],[TUBE,[['znso4',3]],'Zn²⁺'],[TUBE,[['alsulf',3]],'Al³⁺']]);return {t};},
  steps:[{t:'Add a few drops of aqueous ammonia.',do:k=>k.t.forEach(x=>S.pour(x,'nh3aq',1,'A few drops of NH₃(aq) added.'))},
    {t:'Add excess ammonia: Cu(OH)₂ → deep blue solution; Zn(OH)₂ dissolves; Al(OH)₃ stays.',do:k=>k.t.forEach(x=>S.pour(x,'nh3aq',6,'Excess NH₃(aq) added.'))}]});
E('igcse','Chemical analysis',{id:'hal',t:'Testing for halide ions',aim:'Acidify with nitric acid, then add silver nitrate: white, cream or yellow precipitate.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['naclaq',3]],'Cl⁻'],[TUBE,[['kbr',3]],'Br⁻'],[TUBE,[['ki',3]],'I⁻']]);return {t};},
  steps:[{t:'Acidify each with dilute nitric acid.',do:k=>k.t.forEach(x=>S.pour(x,'hno3',1,'Acidified with HNO₃.'))},
    {t:'Add aqueous silver nitrate.',do:k=>k.t.forEach(x=>S.pour(x,'agno3',1,'Silver nitrate added.'))}]});
E('igcse','Chemical analysis',{id:'sulf',t:'Testing for sulfate and carbonate ions',aim:'Sulfate: acidify, add barium nitrate — white precipitate. Carbonate: fizzes with acid.',
  build(){const [r,a,b]=B.rack(420,[[TUBE,[['na2so4',3]],'SO₄²⁻'],[TUBE,[['na2co3aq',3]],'CO₃²⁻']]);return {a,b};},
  steps:[{t:'Acidify both with dilute HCl. The carbonate fizzes (CO₂).',do:k=>{S.pour(k.a,'hcl',1.5);S.pour(k.b,'hcl',3);}},
    {t:'Add barium nitrate solution: white precipitate of BaSO₄ only with sulfate.',do:k=>{S.pour(k.a,'bano3',1);S.pour(k.b,'bano3',1);}}]});
E('igcse','Chemical analysis',{id:'flame',t:'Flame tests',aim:'Metal ions give characteristic flame colours.',
  build(){const b=add('bunsen',660,null,{state:{lit:true,air:'open'}});const [r,...t]=B.rack(400,[[TUBE,[['naclaq',3]],'Na⁺'],[TUBE,[['koh',3]],'K⁺'],[TUBE,[['cacl2',3]],'Ca²⁺'],[TUBE,[['cuso4aq',3]],'Cu²⁺'],[TUBE,[['bacl2',3]],'Ba²⁺']]);return {b,t};},
  steps:[0,1,2,3,4].map(i=>({t:['Dip the clean nichrome loop in Na⁺, then hold it in the blue flame.','K⁺ (lilac).','Ca²⁺ (orange-red).','Cu²⁺ (blue-green).','Ba²⁺ (apple green).'][i],
    do:k=>{items.filter(x=>x.type==='nichrome').forEach(x=>items.splice(items.indexOf(x),1));S.flame(k.t[i],k.b);},wait:2600}))});
E('igcse','Chemical analysis',{id:'nh4',t:'Testing for ammonium ions',aim:'Warm with NaOH(aq): ammonia gas turns damp red litmus blue.',
  build(){const b=add('bunsen',420,null,{state:{lit:false,air:'half'}});const t=B.clamp(BT,420,F-150,{fill:[['nh4claq',6]],tag:'Boiling tube · NH₄Cl(aq)'});return {b,t};},
  steps:[{t:'Add aqueous sodium hydroxide.',do:k=>S.pour(k.t,'naoh',5)},
    {t:'Warm gently.',do:k=>{S.light(k.b,'half');S.speed(5);},wait:6000},
    {t:'Hold damp red litmus at the mouth: it turns blue (NH₃).',do:k=>{S.speed(1);S.probeAt('indpaper',k.t,{variant:'red'});}}]});
E('igcse','Organic chemistry',{id:'alkene',t:'Bromine water: alkane vs alkene',aim:'Alkenes decolourise bromine water; alkanes do not.',
  build(){const [r,a,b]=B.rack(420,[[TUBE,[['brwater',4]],'Hexane'],[TUBE,[['brwater',4]],'Hexene']]);return {a,b};},
  steps:[{t:'Add hexane to the first tube and shake.',do:k=>S.pour(k.a,'hexane',1)},
    {t:'Add hexene to the second tube and shake: orange → colourless.',do:k=>S.pour(k.b,'hexene',1)}]});

/* ===== AS LEVEL ===== */
E('as','Group 2',{id:'g2oh',t:'Solubility of Group 2 hydroxides',aim:'Add NaOH to Mg²⁺, Ca²⁺, Sr²⁺ and Ba²⁺: less precipitate down the group.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['mgcl2',3]],'Mg²⁺'],[TUBE,[['cacl2',3]],'Ca²⁺'],[TUBE,[['srcl2',3]],'Sr²⁺'],[TUBE,[['bacl2',3]],'Ba²⁺']]);return {t};},
  steps:[{t:'Add 3 cm³ of NaOH(aq) to each.',do:k=>k.t.forEach(x=>S.pour(x,'naoh',3,'NaOH added to each tube.'))},
    {t:'Heavy white precipitate with Mg²⁺, slight with Ca²⁺, very slight with Sr²⁺, none with Ba²⁺: hydroxide solubility increases down Group 2.',do:()=>{}}]});
E('as','Group 2',{id:'g2so4',t:'Solubility of Group 2 sulfates',aim:'Add dilute sulfuric acid: more precipitate down the group.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['mgcl2',3]],'Mg²⁺'],[TUBE,[['cacl2',3]],'Ca²⁺'],[TUBE,[['srcl2',3]],'Sr²⁺'],[TUBE,[['bacl2',3]],'Ba²⁺']]);return {t};},
  steps:[{t:'Add 3 cm³ of dilute H₂SO₄ to each.',do:k=>k.t.forEach(x=>S.pour(x,'h2so4',3,'H₂SO₄ added to each tube.'))},
    {t:'No precipitate with Mg²⁺; more precipitate going to Ba²⁺: sulfate solubility decreases down Group 2.',do:()=>{}}]});
E('as','Group 2',{id:'g2co3',t:'Thermal stability of Group 2 carbonates',aim:'MgCO₃ decomposes easily; CaCO₃ needs much stronger heating. Bigger cation = less polarising = more stable.',
  build(){const b=add('bunsen',330,null,{state:{lit:false}});const src=B.clamp(BT,330,F-150,{fill:[['mgco3',0.5]],tag:'Boiling tube · MgCO₃'});const g=B.gas(src,BT,{fill:[['limewater',12]],tag:'Limewater'});return {b,d:g.d,lw:g.dest};},
  steps:[{t:'Heat the magnesium carbonate and time how long the limewater takes to go milky.',do:k=>{S.light(k.b);S.speed(2);watchMilky(k);},wait:9000},
    {t:'Take the delivery tube out, stop heating. With CaCO₃, SrCO₃ and BaCO₃ it takes longer and longer (BaCO₃ hardly decomposes in a Bunsen flame).',do:k=>{S.speed(1);S.unplug(k.d);k.b.state.lit=false;commit();renderAll();}}]});
E('as','Group 17',{id:'agnh3',t:'Silver halides and ammonia',aim:'Confirm Cl⁻, Br⁻ and I⁻: solubility of the precipitates in dilute and concentrated ammonia.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['naclaq',2],['hno3',1]],'AgCl'],[TUBE,[['nabraq',2],['hno3',1]],'AgBr'],[TUBE,[['ki',2],['hno3',1]],'AgI']]);return {t};},
  steps:[{t:'Add silver nitrate to each: white, cream, yellow.',do:k=>k.t.forEach(x=>S.pour(x,'agno3',1,'AgNO₃ added.'))},
    {t:'Add dilute ammonia: only AgCl dissolves.',do:k=>k.t.forEach(x=>S.pour(x,'nh3aq',4,'Dilute NH₃ added.'))},
    {t:'Add concentrated ammonia: AgBr dissolves too; AgI never does.',do:k=>k.t.forEach(x=>S.pour(x,'nh3conc',3,'Concentrated NH₃ added (fume cupboard).'))}]});
E('as','Group 17',{id:'conch',t:'Solid halides with concentrated sulfuric acid',aim:'HCl only with NaCl; Br₂ + SO₂ with NaBr; I₂ + H₂S with NaI: reducing power I⁻ > Br⁻ > Cl⁻.',
  build(){const [r,...t]=B.rack(420,[[BT,[['nacls',1]],'NaCl'],null,[BT,[['nabrs',1]],'NaBr'],null,[BT,[['nais',1]],'NaI']]);return {t:t.filter(Boolean)};},
  steps:[{t:'Add a few drops of concentrated sulfuric acid to each (fume cupboard).',do:k=>{k.t.forEach(x=>S.pour(x,'h2so4conc',0.5,'Concentrated H₂SO₄ added.'));S.speed(5);},wait:5000},
    {t:'NaCl: misty HCl fumes. NaBr: orange-brown Br₂ and SO₂. NaI: purple I₂ vapour, black solid, smell of H₂S.',do:()=>S.speed(1)}]});
E('as','Redox & volumetric analysis',{id:'mno4fe',t:'Titration: manganate(VII) with iron(II)',aim:'MnO₄⁻ is self-indicating: the end point is the first permanent pale pink.',
  build(){add('clamp',200,null,{state:{clampH:0.62}});const f=add('conical',230,null,{variant:'250',fill:[['feso4',5],['h2so4',20],['water',15]],tag:'Conical · Fe²⁺ + H₂SO₄'});add('tile',230,null);
    const bur=B.zero(add('burette',230,505,{fill:[['kmno4t',50]],tag:'Burette · KMnO₄'}));return {f,bur};},
  steps:[{t:'Run in manganate(VII): the purple disappears at once (Fe²⁺ reduces it).',do:k=>S.tap(k.bur,15)},
    {t:'Keep adding, more slowly…',do:k=>S.tap(k.bur,8)},
    {t:'Drop by drop near the end point.',do:k=>S.tap(k.bur,1.8)},
    {t:'First permanent pale pink: the end point (about 25 cm³).',do:k=>S.tap(k.bur,0.3)}]});
E('as','Redox & volumetric analysis',{id:'iodo',t:'Iodine–thiosulfate titration',aim:'Iodate(V) + excess iodide makes iodine; titrate it with thiosulfate, starch near the end.',
  build(){add('clamp',200,null,{state:{clampH:0.62}});const f=add('conical',230,null,{variant:'250',fill:[['kio3',10],['ki',10],['h2so4',0.7],['water',10]],tag:'Conical · IO₃⁻ + I⁻ + H⁺'});add('tile',230,null);
    const bur=B.zero(add('burette',230,505,{fill:[['thio01',50]],tag:'Burette · Na₂S₂O₃'}));B.bottle('starch',420);return {f,bur};},
  steps:[{t:'The flask is brown: iodine has been made.',do:k=>X.react(k.f,0)},
    {t:'Run in thiosulfate until the colour is pale straw.',do:k=>S.tap(k.bur,9)},
    {t:'Add starch: blue-black.',do:k=>S.pour(k.f,'starch',1)},
    {t:'Add thiosulfate drop by drop…',do:k=>S.tap(k.bur,2.8)},
    {t:'…until the blue-black just disappears (about 12 cm³).',do:k=>S.tap(k.bur,0.3)}]});
E('as','Reaction kinetics',{id:'clock',t:'Iodine clock reaction',aim:'Peroxide slowly makes iodine; thiosulfate removes it until it runs out, then starch suddenly turns blue-black.',
  build(){const b=add('beaker',420,null,{variant:'250',fill:[['ki',25],['h2so4',3],['water',10],['thio01',5],['starch',2]],tag:'Beaker · KI + H⁺ + S₂O₃²⁻ + starch'});add('stopclock',580,null);return {b};},
  steps:[{t:'Add hydrogen peroxide and start the clock.',do:k=>{S.pour(k.b,'h2o2',10);S.speed(5);},wait:9000},
    {t:'Suddenly blue-black: all the thiosulfate is used up. 1/t is a measure of the initial rate.',do:()=>S.speed(1)}]});
E('as','Equilibria',{id:'fescn',t:'Le Chatelier: iron(III) thiocyanate',aim:'Adding more Fe³⁺ or SCN⁻ shifts the equilibrium right: deeper blood-red.',
  build(){const [r,a,b,c]=B.rack(420,[[TUBE,[['water',6]],'Control'],[TUBE,[['water',6]],'+ Fe³⁺'],[TUBE,[['water',6]],'+ SCN⁻']]);return {a,b,c};},
  steps:[{t:'Add a little FeCl₃ and KSCN to each: orange-red [Fe(SCN)]²⁺ (an equilibrium mixture).',do:k=>[k.a,k.b,k.c].forEach(x=>{X.addTo(x,'fecl3',0.025);S.pour(x,'kscn',0.12,'Fe³⁺ and SCN⁻ added.');})},
    {t:'Add more FeCl₃ to tube 2 and more KSCN to tube 3: both go deeper blood-red (equilibrium shifts right).',do:k=>{S.pour(k.b,'fecl3',0.4);S.pour(k.c,'kscn',0.8);}}]});
E('as','Equilibria',{id:'cobalt',t:'Le Chatelier: cobalt(II) chloride and temperature',aim:'[Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O, ΔH > 0.',
  build(){const wb=add('waterbath',640,null,{state:{temp:80}});const [r,a]=B.rack(380,[[BT,[['cocl2',5]],'CoCl₂(aq)']]);return {a,wb};},
  steps:[{t:'Add concentrated HCl a little at a time: pink → violet.',do:k=>S.pour(k.a,'hclconc',4)},
    {t:'Put the tube in the hot water bath (80 °C): blue — heat favours the endothermic forward reaction.',do:k=>{S.move(k.a,k.wb.x,k.wb.y-dims(k.wb).h+14);S.speed(5);},wait:6000},
    {t:'Add water: pink again (equilibrium shifts left).',do:k=>{S.speed(1);S.pour(k.a,'water',12);}}]});
E('as','Alcohols',{id:'oxal',t:'Oxidising alcohols with acidified dichromate(VI)',aim:'Primary and secondary alcohols turn it green; tertiary alcohols do not.',
  build(){const wb=add('waterbath',460,null,{state:{temp:70}});const tubes=['ethanol','propan2ol','mepropan2ol'].map((a,i)=>{const t=B.bath(wb,TUBE,430+i*30,{fill:[['dichrom',3]],tag:['Primary','Secondary','Tertiary'][i]});return t;});return {tubes};},
  steps:[{t:'Add ethanol (1°), propan-2-ol (2°) and 2-methylpropan-2-ol (3°), and warm in the water bath.',do:k=>{['ethanol','propan2ol','mepropan2ol'].forEach((a,i)=>S.pour(k.tubes[i],a,1));S.speed(5);},wait:8000},
    {t:'1° and 2°: orange → green (Cr³⁺). 3°: stays orange.',do:()=>S.speed(1)}]});
E('as','Hydrocarbons',{id:'alkmn',t:'Alkenes with acidified manganate(VII)',aim:'C=C decolourises purple manganate(VII) (oxidation to a diol).',
  build(){const [r,a,b]=B.rack(420,[[TUBE,[['kmno4',3]],'Hexane'],[TUBE,[['kmno4',3]],'Cyclohexene']]);return {a,b};},
  steps:[{t:'Add hexane: stays purple.',do:k=>S.pour(k.a,'hexane',1)},{t:'Add cyclohexene: purple → colourless.',do:k=>S.pour(k.b,'cyclohexene',1)}]});
E('as','Carbonyl compounds',{id:'tollens',t:'Tollens’ reagent: aldehyde vs ketone',aim:'Aldehydes reduce [Ag(NH₃)₂]⁺ to a silver mirror; ketones do not.',
  build(){const wb=add('waterbath',460,null,{state:{temp:60}});const a=B.bath(wb,TUBE,440,{fill:[['tollens',3]],tag:'Ethanal'});const b=B.bath(wb,TUBE,480,{fill:[['tollens',3]],tag:'Propanone'});return {a,b};},
  steps:[{t:'Add ethanal and propanone and warm in the water bath.',do:k=>{S.pour(k.a,'ethanal',0.5);S.pour(k.b,'propanone',0.5);S.speed(5);},wait:8000},{t:'Silver mirror with ethanal only.',do:()=>S.speed(1)}]});
E('as','Carbonyl compounds',{id:'fehling',t:'Fehling’s solution: aldehyde vs ketone',aim:'Aldehydes reduce blue Cu²⁺ to a red-brown Cu₂O precipitate.',
  build(){const wb=add('waterbath',460,null,{state:{temp:85}});const a=B.bath(wb,TUBE,440,{fill:[['fehling',3]],tag:'Ethanal'});const b=B.bath(wb,TUBE,480,{fill:[['fehling',3]],tag:'Propanone'});return {a,b};},
  steps:[{t:'Add ethanal and propanone and heat in a hot water bath.',do:k=>{S.pour(k.a,'ethanal',0.5);S.pour(k.b,'propanone',0.5);S.speed(5);},wait:8000},{t:'Blue → red-brown precipitate with ethanal; propanone stays blue.',do:()=>S.speed(1)}]});
E('as','Carbonyl compounds',{id:'dnph',t:'2,4-DNPH: testing for C=O',aim:'Aldehydes and ketones give an orange precipitate; alcohols do not.',
  build(){const [r,...t]=B.rack(420,[[TUBE,[['dnph',3]],'Ethanal'],[TUBE,[['dnph',3]],'Propanone'],[TUBE,[['dnph',3]],'Ethanol']]);return {t};},
  steps:[{t:'Add a few drops of each compound.',do:k=>['ethanal','propanone','ethanol'].forEach((c,i)=>S.pour(k.t[i],c,0.3))},{t:'Orange precipitate with ethanal and propanone only.',do:()=>{}}]});
E('as','Carbonyl compounds',{id:'iodo2',t:'Triiodomethane (iodoform) test',aim:'CH₃CO– or CH₃CH(OH)– groups give a yellow precipitate of CHI₃ with alkaline iodine.',
  build(){const wb=add('waterbath',460,null,{state:{temp:50}});const t=['ethanol','propanone','propan1ol'].map((c,i)=>B.bath(wb,TUBE,430+i*30,{fill:[['alkiodine',4]],tag:['Ethanol','Propanone','Propan-1-ol'][i]}));return {t};},
  steps:[{t:'Add each compound to alkaline iodine and warm.',do:k=>{['ethanol','propanone','propan1ol'].forEach((c,i)=>S.pour(k.t[i],c,0.4));S.speed(5);},wait:7000},{t:'Yellow precipitate (antiseptic smell) with ethanol and propanone, not propan-1-ol.',do:()=>S.speed(1)}]});
E('as','Halogenoalkanes',{id:'hydro',t:'Rates of hydrolysis of halogenoalkanes',aim:'C–I hydrolyses fastest (weakest bond): AgI appears first, then AgBr, then AgCl.',
  build(){const wb=add('waterbath',460,null,{state:{temp:50}});const t=['chlorobutane','bromobutane','iodobutane'].map((c,i)=>B.bath(wb,TUBE,430+i*30,{fill:[['ethanol',2],['agno3',2]],tag:['C–Cl','C–Br','C–I'][i]}));return {t};},
  steps:[{t:'Add 1-chloro-, 1-bromo- and 1-iodobutane at the same time and start timing.',do:k=>{['chlorobutane','bromobutane','iodobutane'].forEach((c,i)=>S.pour(k.t[i],c,0.3));S.speed(20);},wait:9000},
    {t:'Yellow AgI first, cream AgBr later, white AgCl last.',do:()=>S.speed(1)}]});
E('as','Carboxylic acids & esters',{id:'ester',t:'Making an ester',aim:'Ethanoic acid + ethanol with a concentrated H₂SO₄ catalyst, warmed.',
  build(){const wb=add('waterbath',460,null,{state:{temp:70}});const t=B.bath(wb,BT,460,{fill:[['ethanoic',3],['ethanol',3]],tag:'Ethanoic acid + ethanol'});return {t};},
  steps:[{t:'Add a few drops of concentrated sulfuric acid (catalyst) and warm.',do:k=>{S.pour(k.t,'h2so4conc',0.3);S.speed(20);},wait:8000},
    {t:'Pour into sodium carbonate solution and smell carefully: fruity (ethyl ethanoate).',do:()=>S.speed(1)}]});

/* ===== A LEVEL ===== */
const cell=(m1,s1,m2,s2,o={})=>()=>{const a=add('beaker',330,null,{variant:'100',fill:[[s1,60]],tag:o.t1});const b=add('beaker',590,null,{variant:'100',fill:[[s2,60]],tag:o.t2});
  B.electrode(312,F-8,m1,'V');B.electrode(608,F-8,m2,'V');const vm=add('voltmeter',460,F-250);REG.saltbridge.w=180;const sb=add('saltbridge',460,null);sb.y=F-300;sb.x=760;
  return {a,b,vm,sb};};
const dropBridge=k=>{k.sb.y=F-12;sbFit(k);layout();commit();renderAll();toast('Salt bridge in place: the circuit is complete.');};
function sbFit(k){/* stretch the bridge so one leg dips into each beaker, beside the electrodes */const span=k.b.x-k.a.x;REG.saltbridge.w=Math.max(120,span+4);k.sb.x=(k.a.x+k.b.x)/2;}
E('a2','Electrochemistry',{id:'daniell',t:'Zinc–copper cell (Daniell cell)',aim:'Zn | Zn²⁺ ‖ Cu²⁺ | Cu: E°cell = 0.34 − (−0.76) = +1.10 V.',
  build:cell('zinc','znso4','copper','cuso4aq',{t1:'ZnSO₄(aq)',t2:'CuSO₄(aq)'}),
  steps:[{t:'Dip zinc in ZnSO₄(aq) and copper in CuSO₄(aq), both wired to the voltmeter: reading 0 V (no salt bridge).',do:k=>{cellTick();toast('0.00 V: no salt bridge yet.');},wait:1800},
    {t:'Add the salt bridge (KNO₃): the reading jumps to about +1.10 V. Copper is the positive electrode.',do:k=>dropBridge(k)}]});
E('a2','Electrochemistry',{id:'cuag',t:'Copper–silver cell',aim:'Cu | Cu²⁺ ‖ Ag⁺ | Ag: E°cell = 0.80 − 0.34 = +0.46 V.',
  build:cell('copper','cuso4aq','silver','agno3',{t1:'Cu²⁺(aq)',t2:'Ag⁺(aq)'}),
  steps:[{t:'Join the half-cells with the salt bridge.',do:k=>dropBridge(k)},{t:'Silver is positive (Ag⁺ is reduced); copper is oxidised.',do:()=>{}}]});
E('a2','Electrochemistry',{id:'fecell',t:'Ion/ion half-cell: Fe³⁺/Fe²⁺ with platinum',aim:'A platinum electrode in Fe³⁺ + Fe²⁺, against Zn²⁺/Zn: about +1.53 V.',
  build(){const k=cell('zinc','znso4','platinum','fecl3',{t1:'Zn²⁺(aq)',t2:'Fe³⁺ + Fe²⁺ (equal conc.)'})();X.addTo(k.b,'feso4',60);k.b.state.tag='Fe³⁺ + Fe²⁺';return k;},
  steps:[{t:'Join with the salt bridge.',do:k=>dropBridge(k)},{t:'Fe³⁺ is reduced at the platinum (+); zinc is oxidised (−).',do:()=>{}}]});
E('a2','Electrochemistry',{id:'nernst',t:'Effect of concentration on E (Nernst)',aim:'Diluting the Cu²⁺ makes E(Cu²⁺/Cu) less positive, so the cell e.m.f. falls.',
  build:cell('zinc','znso4','copper','cuso4aq',{t1:'Zn²⁺(aq)',t2:'Cu²⁺(aq)'}),
  steps:[{t:'Join with the salt bridge: about +1.10 V.',do:k=>dropBridge(k),wait:2000},
    {t:'Pour away most of the CuSO₄ and dilute it with water (×10): the e.m.f. drops by about 0.03 V.',do:k=>{const e=k.b.contents.find(x=>x.c==='cuso4aq');if(e)e.a=6;X.addTo(k.b,'water',54);commit();renderAll();cellTick();toast('Cu²⁺ diluted ten times. E = E° + (0.059/2) log[Cu²⁺].');}}]});
E('a2','Transition elements',{id:'cucl4',t:'Ligand exchange: copper(II) with chloride ions',aim:'[Cu(H₂O)₆]²⁺ (blue) + 4Cl⁻ ⇌ [CuCl₄]²⁻ (yellow-green) + 6H₂O.',
  build(){const [r,a]=B.rack(420,[[BT,[['cuso4aq',3]],'Cu²⁺(aq)']]);B.bottle('hclconc',620);return {a};},
  steps:[{t:'Add concentrated HCl a little at a time: blue → green → yellow-green.',do:k=>S.pour(k.a,'hclconc',3),wait:1500},{t:'More concentrated HCl.',do:k=>S.pour(k.a,'hclconc',5),wait:1500},
    {t:'Add water: back to blue (equilibrium shifts left).',do:k=>S.pour(k.a,'water',14)}]});
E('a2','Transition elements',{id:'cunh3',t:'Ligand exchange: copper(II) with ammonia',aim:'Pale blue Cu(OH)₂ first, then deep blue [Cu(NH₃)₄(H₂O)₂]²⁺ in excess ammonia.',
  build(){const [r,a]=B.rack(420,[[BT,[['cuso4aq',3]],'Cu²⁺(aq)']]);return {a};},
  steps:[{t:'Add a few drops of ammonia: pale blue precipitate.',do:k=>S.pour(k.a,'nh3aq',1)},{t:'Add excess ammonia: deep blue solution.',do:k=>S.pour(k.a,'nh3aq',10)}]});
E('a2','Transition elements',{id:'cobaltA',t:'Cobalt(II) complexes',aim:'Pink [Co(H₂O)₆]²⁺: blue precipitate with OH⁻; blue [CoCl₄]²⁻ with concentrated HCl.',
  build(){const [r,a,b]=B.rack(420,[[BT,[['cocl2',3]],'+ NaOH'],null,[BT,[['cocl2',3]],'+ conc. HCl']]);return {a,b};},
  steps:[{t:'Add NaOH(aq): blue precipitate of Co(OH)₂.',do:k=>S.pour(k.a,'naoh',2)},{t:'Add concentrated HCl: pink → blue [CoCl₄]²⁻ (tetrahedral).',do:k=>S.pour(k.b,'hclconc',9)}]});
E('a2','Transition elements',{id:'vanad',t:'Oxidation states of vanadium',aim:'Zinc in acid reduces V(+5) yellow → V(+4) blue → V(+3) green → V(+2) violet.',
  build(){const c=add('conical',420,null,{variant:'250',fill:[['vanadate',60]],tag:'Conical · VO₂⁺ (yellow)'});return {c};},
  steps:[{t:'Add zinc powder and swirl. Watch the colours change one after another.',do:k=>{S.pour(k.c,'zn',3);S.speed(5);},wait:12000},
    {t:'Keep it stoppered (cotton wool): air re-oxidises V²⁺.',do:()=>S.speed(1)}]});
E('a2','Transition elements',{id:'cui',t:'Copper(II) and iodide: estimating copper',aim:'2Cu²⁺ + 4I⁻ → 2CuI + I₂; then titrate the iodine with thiosulfate.',
  build(){add('clamp',200,null,{state:{clampH:0.62}});const f=add('conical',230,null,{variant:'250',fill:[['cuso4aq',2],['water',8]],tag:'Conical · Cu²⁺(aq)'});add('tile',230,null);
    const bur=B.zero(add('burette',230,505,{fill:[['thio01',50]],tag:'Burette · Na₂S₂O₃'}));return {f,bur};},
  steps:[{t:'Add excess potassium iodide: off-white CuI precipitate in brown iodine.',do:k=>S.pour(k.f,'ki',20)},
    {t:'Titrate with thiosulfate until pale.',do:k=>S.tap(k.bur,8)},{t:'Add starch: blue-black.',do:k=>S.pour(k.f,'starch',1)},{t:'Drop by drop…',do:k=>S.tap(k.bur,1.8)},{t:'…until the blue-black just disappears (about 10 cm³).',do:k=>S.tap(k.bur,0.3)}]});
E('a2','Transition elements',{id:'cr',t:'Chromium(III): amphoteric hydroxide',aim:'Green Cr³⁺ gives grey-green Cr(OH)₃, which dissolves in excess OH⁻ to dark green [Cr(OH)₆]³⁻.',
  build(){const [r,a]=B.rack(420,[[BT,[['crsulf',3]],'Cr³⁺(aq)']]);return {a};},
  steps:[{t:'Add a few drops of NaOH(aq).',do:k=>S.pour(k.a,'naoh',1)},{t:'Add excess NaOH(aq).',do:k=>S.pour(k.a,'naoh',8)}]});
E('a2','Acid–base equilibria',{id:'phcurve',t:'pH curve: weak acid + strong base',aim:'Follow pH while NaOH is added to ethanoic acid; at half-neutralisation pH = pKa ≈ 4.76.',
  build(){add('clamp',200,null,{state:{clampH:0.62}});const f=add('beaker',230,null,{variant:'250',fill:[['ethanoic',25]],tag:'Beaker · 25 cm³ CH₃COOH'});const m=add('phmeter',420,null);
    const bur=B.zero(add('burette',230,505,{fill:[['naoh',50]],tag:'Burette · NaOH'}));return {f,bur,m};},
  steps:[{t:'Read the pH of the acid.',do:k=>S.ph(k.m,k.f)},{t:'Add 12.5 cm³ (half-way): pH = pKa.',do:k=>{S.tap(k.bur,12.5);S.ph(k.m,k.f);}},
    {t:'Add up to 24.5 cm³.',do:k=>{S.tap(k.bur,12);S.ph(k.m,k.f);}},{t:'25.0 cm³: equivalence point (pH above 7: ethanoate is basic).',do:k=>{S.tap(k.bur,0.5);S.ph(k.m,k.f);}},
    {t:'Excess base (30 cm³).',do:k=>{S.tap(k.bur,5);S.ph(k.m,k.f);}}]});
E('a2','Arenes & phenol',{id:'phbr',t:'Phenol with bromine water',aim:'No catalyst needed: white precipitate of 2,4,6-tribromophenol.',
  build(){const [r,a]=B.rack(420,[[BT,[['phenol',3]],'Phenol(aq)']]);return {a};},
  steps:[{t:'Add bromine water drop by drop: decolourised, white precipitate.',do:k=>S.pour(k.a,'brwater',10)}]});
E('a2','Arenes & phenol',{id:'phfe',t:'Phenol with iron(III) chloride',aim:'A violet colour shows a phenol.',
  build(){const [r,a]=B.rack(420,[[BT,[['phenol',3],['water',3]],'Phenol(aq)']]);return {a};},
  steps:[{t:'Add a few drops of neutral iron(III) chloride.',do:k=>S.pour(k.a,'fecl3',0.4)}]});
E('a2','Acyl chlorides',{id:'acylw',t:'Ethanoyl chloride with water',aim:'Vigorous hydrolysis: misty HCl fumes; the Cl⁻ then gives AgCl with silver nitrate.',
  build(){const t=B.clamp(BT,420,F-60,{fill:[['water',6]],tag:'Boiling tube · water'});return {t};},
  steps:[{t:'Add a few drops of ethanoyl chloride (fume cupboard).',do:k=>S.pour(k.t,'ethcl',0.5)},
    {t:'Add silver nitrate: white AgCl precipitate.',do:k=>S.pour(k.t,'agno3',2)}]});
E('a2','Acyl chlorides',{id:'acyle',t:'Ethanoyl chloride with ethanol',aim:'Acyl chlorides make esters quickly at room temperature, with no catalyst.',
  build(){const t=B.clamp(BT,420,F-60,{fill:[['ethanol',3]],tag:'Boiling tube · dry ethanol'});return {t};},
  steps:[{t:'Add ethanoyl chloride.',do:k=>S.pour(k.t,'ethcl',1)},{t:'Fruity smell of ethyl ethanoate; misty HCl fumes.',do:()=>{}}]});

const STAGES=[['igcse','IGCSE'],['as','AS Level'],['a2','A Level']];
/* ---------------- running an experiment ---------------- */
let cur=null,stage='igcse',openTopic=null,timers=[];
function clearTimers(){timers.forEach(clearTimeout);timers=[];}
function load(id){const ex=EXP.find(e=>e.id===id);if(!ex)return;clearTimers();S.speed(1);REG.saltbridge.w=180;
  items=[];nextId=1;selId=null;let ctx={};try{ctx=ex.build()||{};}catch(e){console.error('build',id,e);}
  layout();commit();renderAll();fit();cur={ex,ctx,done:-1};paint();
  play(0);}
function doStep(i){if(!cur||!cur.ex.steps[i])return;try{cur.ex.steps[i].do(cur.ctx);}catch(e){console.error('step',cur.ex.id,i,e);}cur.done=Math.max(cur.done,i);paint();}
function play(i){if(!cur)return;const ex=cur.ex;if(i>=ex.steps.length){paint();return;}
  timers.push(setTimeout(()=>{doStep(i);play(i+1);},i===0?900:(ex.steps[i-1].wait||2200)));}
/* ---------------- right-hand panel ---------------- */
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function eqList(){const out=[];items.forEach(c=>(c.state.log||[]).forEach(l=>{if(l.eq&&!out.includes(l.eq))out.push(l.eq);}));return out;}
function panelHTML(){
  if(cur){const ex=cur.ex,eqs=eqList();return `<div class="xp">
    <div class="xp-h"><button class="xp-go sec" data-xp="back" type="button">← All experiments</button><span class="xp-tag">${STAGES.find(s=>s[0]===ex.stage)[1]} · ${escH(ex.topic)}</span></div>
    <div><b style="font-size:15px">${escH(ex.t)}</b><p style="margin:6px 0 0;font-size:12.5px;opacity:.85;line-height:1.45">${escH(ex.aim)}</p></div>
    <ol class="xp-steps">${ex.steps.map((s,i)=>`<li class="${i<=cur.done?'done':''}${i===cur.done+1?' now':''}"><span>${escH(s.t)}${s.d?`<small class="xp-d">${escH(s.d)}</small>`:''}</span>${i>cur.done?`<button type="button" data-xp="step" data-i="${i}">Do</button>`:''}</li>`).join('')}</ol>
    <div class="xp-row"><button class="xp-go" data-xp="replay" type="button">↻ Run again</button><button class="xp-go sec" data-xp="clear" type="button">Clear bench</button></div>
    ${eqs.length?`<div class="i-sec"><div class="i-lab">Equations</div><div class="xp-eqs">${eqs.map(q=>`<span class="x-eq">${escH(q)}</span>`).join('')}</div></div>`:''}
    <p class="tip" style="font-size:12px;opacity:.75;margin:0">Click any piece of apparatus to see its contents and "What you see". Click empty bench to come back here.</p></div>`;}
  const list=EXP.filter(e=>e.stage===stage),topics=[...new Set(list.map(e=>e.topic))];
  return `<div class="xp"><div class="xp-h"><b>Experiments</b><span class="xp-tag">${EXP.length} set-ups</span></div>
    <div class="xp-seg" role="group" aria-label="Level">${STAGES.map(([k,n])=>`<button type="button" data-xp="stage" data-s="${k}" aria-pressed="${k===stage}">${n}</button>`).join('')}</div>
    <p style="margin:0;font-size:12px;opacity:.75">Pick a topic, then “View experiment”: the apparatus is set up for you and the method runs by itself.</p>
    ${topics.map(t=>{const xs=list.filter(e=>e.topic===t);return `<details class="xp-topic"${openTopic===stage+t?' open':''} data-t="${escH(stage+t)}"><summary>${escH(t)}<span>${xs.length}</span></summary>
      ${xs.map(e=>`<div class="xp-ex"><b>${escH(e.t)}</b><p>${escH(e.aim)}</p><button class="xp-go" type="button" data-xp="go" data-id="${e.id}">View experiment</button></div>`).join('')}</details>`;}).join('')}
    <details class="xp-how"><summary>How to use the bench yourself</summary><div class="xp-howbody"></div></details></div>`;}
let howHTML='';
function paint(){if(sel())return;const el=document.getElementById('insp');if(!el)return;
  const open=el.querySelector('details.xp-how')?.open;el.innerHTML=panelHTML();const hb=el.querySelector('.xp-howbody');if(hb){hb.innerHTML=howHTML;if(open)el.querySelector('details.xp-how').open=true;}}
renderInspector=(f=>function(){f.apply(this,arguments);if(!sel()){const el=document.getElementById('insp');const tmp=el.innerHTML;if(!el.querySelector('.xp'))howHTML=tmp;paint();}})(renderInspector);
document.getElementById('insp').addEventListener('toggle',e=>{const d=e.target;if(d.classList?.contains('xp-topic')&&d.open)openTopic=d.dataset.t;},true);
document.getElementById('insp').addEventListener('click',e=>{const b=e.target.closest('[data-xp]');if(!b)return;const a=b.dataset.xp;
  if(a==='stage'){stage=b.dataset.s;paint();}
  else if(a==='go')load(b.dataset.id);
  else if(a==='back'){cur=null;clearTimers();paint();}
  else if(a==='replay'&&cur)load(cur.ex.id);
  else if(a==='clear'){clearTimers();cur=null;items=[];selId=null;commit();renderAll();paint();}
  else if(a==='step'){doStep(+b.dataset.i);}});
/* keep the equation list fresh while a demo runs */
setInterval(()=>{if(cur&&!sel()){const n=eqList().length;if(n!==cur.nEq){cur.nEq=n;paint();}}},700);
window.LabExp={EXP,load,doStep,get cur(){return cur}};
{const b=document.querySelector('.brand span');if(b)b.textContent='IGCSE, AS & A Level apparatus · reactions · experiments';}
try{renderShelf();}catch(e){}
renderInspector();
/* opened from a Quilio lecture: lab/#exp=<id> sets that experiment up straight away */
{const m=/^#exp=([\w-]+)/.exec(location.hash);if(m&&EXP.some(e=>e.id===m[1])){stage=EXP.find(e=>e.id===m[1]).stage;setTimeout(()=>load(m[1]),400);}}
}catch(e){console.error('Experiments layer failed',e);}
})();
