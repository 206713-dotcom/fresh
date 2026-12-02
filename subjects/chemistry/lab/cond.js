/* =====================================================================
   CONDITIONS: a Conditions tab (temperature, pressure, catalyst, UV,
   spark) for the selected vessel, a high-pressure autoclave, and
   real-world reactions that only run when their conditions are met.
   Loaded after exp.js. Uses the globals from core.js, app.js and
   chemicals.js, and window.LabX from ext.js.
   ===================================================================== */
(function(){'use strict';
try{
const X=window.LabX,CHEM=X.CHEM,RX=X.RX,R=o=>RX.push(o);
const now=()=>Date.now();
const has=(it,id,min=1e-9)=>(it.contents||[]).some(e=>(e.c===id||CHEM[e.c]?.is===id)&&e.a>min);
const amt=(it,q)=>X.amt(it,q,{solid:true});
const escH=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

/* ---------------- new chemicals ---------------- */
CHEM_CATS.push(['cats','Catalysts'],['beyond','Beyond the syllabus']);
const g=(id,n,f,M,col,haz,note,look)=>ch(id,{n,f,st:'g',cat:'gas',M,col,haz,note,look:look||'colourless gas'});
g('n2','Nitrogen','N₂',28,'#e8eef5',['L'],'About 78% of air. Very unreactive (strong N≡N triple bond): it needs an iron catalyst, high temperature and high pressure to make ammonia, or a spark (lightning) to make NO.');
g('co','Carbon monoxide','CO',28,'#eef0f2',['T','F'],'Toxic, colourless, odourless. A reducing agent: in the blast furnace it reduces iron(III) oxide to iron. Made from carbon + CO₂ above about 800 °C.');
g('no','Nitrogen monoxide','NO',30,'#f2f2f2',['T','O'],'Colourless, but turns brown at once in air: 2NO + O₂ → 2NO₂. Made by the Ostwald process (NH₃ + O₂ over Pt/Rh) or by sparks/lightning in air.');
g('c2h6','Ethane','C₂H₆',30,'#eef3f7',['F'],'An alkane: does not decolourise bromine water. Made by hydrogenating ethene over a nickel catalyst.');
g('ch3cl','Chloromethane','CH₃Cl',50.5,'#eef3f7',['F','H'],'Made from methane and chlorine in UV light (free-radical substitution).');
g('so3','Sulfur trioxide','SO₃',80,'#f6f6f6',['C'],'Made in the Contact process. Dissolved in concentrated H₂SO₄ to make oleum, then diluted to sulfuric acid.','white fumes');
ch('hno3conc',{n:'Concentrated nitric acid',f:'HNO₃ (conc)',st:'aq',conc:16,cat:'acid',col:'#f6f1dc',haz:['C','O'],dens:1.4,look:'colourless to pale yellow, fuming',
  note:'An oxidising acid. Copper reacts with it (brown NO₂ gas) even though copper is below hydrogen. With concentrated H₂SO₄ it nitrates benzene (keep below 55 °C).'});
const so=(id,n,f,M,col,cat,o,note,look)=>ch(id,{n,f,st:'s',cat,M,col,haz:o.haz||['L'],...o,note,look});
const li=(id,n,f,M,o,note,look)=>ch(id,{n,f,st:'l',cat:o.cat||'beyond',M,col:o.col||'#eef3f7',haz:o.haz||['L'],...o,note,look:look||'colourless liquid'});
/* catalysts you can add to a vessel (or choose in the Conditions tab) */
so('fecat','Iron catalyst (promoted)','Fe/K₂O',55.8,'#4a4d52','cats',{},'Haber process catalyst: porous iron with K₂O and Al₂O₃ promoters. Without it, N₂ and H₂ do not react at a useful rate at any temperature.','dark grey pellets');
so('v2o5','Vanadium(V) oxide','V₂O₅',181.9,'#e0a020','cats',{haz:['T']},'Contact process catalyst (works from about 400 °C): 2SO₂ + O₂ ⇌ 2SO₃.','orange-yellow powder');
so('ni','Nickel powder','Ni',58.7,'#8b8f8a','cats',{haz:['T']},'Hydrogenation catalyst (about 150 °C): alkenes + H₂ → alkanes; vegetable oils → margarine. Also used for steam reforming and the Sabatier reaction.','grey powder');
so('pt','Platinum–rhodium gauze','Pt/Rh',195,'#d5d8dc','cats',{},'Ostwald process catalyst (about 900 °C): 4NH₃ + 5O₂ → 4NO + 6H₂O. Also catalyses hydrogenation at room temperature.','fine silver mesh');
so('pdc','Palladium on carbon','Pd/C',106,'#26282b','cats',{haz:['F']},'Very active hydrogenation catalyst: works at room temperature and pressure.','black powder');
so('h3po4s','Phosphoric acid on silica','H₃PO₄/SiO₂',98,'#e8e4d6','cats',{haz:['C']},'Catalyst for hydrating ethene to ethanol (about 300 °C, 60 atm).','pale beads');
so('cuzno','Cu/ZnO/Al₂O₃ pellets','Cu/ZnO',80,'#6a5a4a','cats',{},'Methanol synthesis catalyst (about 250 °C, 50–100 atm): CO + 2H₂ ⇌ CH₃OH.','brown-grey pellets');
so('ziegler','Ziegler–Natta catalyst','TiCl₄/Al(C₂H₅)₃',190,'#7a5a9a','cats',{haz:['F','C']},'Polymerises ethene at low pressure and about 60 °C to HDPE (high-density poly(ethene)).','violet-brown solid');
so('yeast','Dried yeast','yeast',100,'#d9c29a','cats',{},'Contains zymase enzymes. Ferments glucose to ethanol and CO₂ between about 20 and 45 °C, without oxygen. Above about 50 °C the enzymes are denatured for good.','pale brown granules');
/* reactants beyond the syllabus */
so('kclo3','Potassium chlorate(V)','KClO₃',122.6,'#f4f4f2','beyond',{haz:['O','H']},'Heated alone it gives oxygen only above about 400 °C. Mixed with a little MnO₂ (catalyst) it gives oxygen from about 150 °C.','white crystals');
so('nh4cr','Ammonium dichromate','(NH₄)₂Cr₂O₇',252,'#f07818','beyond',{haz:['T','O','E']},'The "volcano": once heated to about 180 °C it decomposes by itself, throwing out sparks and green chromium(III) oxide. (Toxic: demo only, in a fume cupboard.)','orange crystals');
li('glycerol','Glycerol (propane-1,2,3-triol)','C₃H₅(OH)₃',92,{dens:1.26,bp:290},'Made by hydrolysing fats. A few drops on solid potassium manganate(VII) catch fire by themselves after a short delay.','colourless, syrupy liquid');
li('benzene','Benzene','C₆H₆',78,{dens:0.88,bp:80,imm:true,haz:['F','T']},'Arene. With concentrated HNO₃ and concentrated H₂SO₄ (catalyst) below 55 °C it is nitrated to nitrobenzene; hotter, a second NO₂ group goes on.');
li('nitrobenzene','Nitrobenzene','C₆H₅NO₂',123,{dens:1.2,bp:211,imm:true,col:'#f2e08a',haz:['T'],cat:'_p'},'Pale yellow oily liquid that smells of almonds.','pale yellow oil');
li('cyclohexane','Cyclohexane','C₆H₁₂',84,{dens:0.78,bp:81,imm:true,haz:['F'],cat:'_p'},'Made by hydrogenating cyclohexene (or benzene).');
const pp=(id,n,f,M,col,look,o={})=>ch(id,{n,f,st:'s',cat:'_p',M,col,haz:['L'],look,...o});
pp('dinitrob','1,3-dinitrobenzene','C₆H₄(NO₂)₂',168,'#f4e9a8','pale yellow crystals');
pp('kcls','Potassium chloride','KCl',74.6,'#f4f4f2','white solid');
pp('cr2o3','Chromium(III) oxide','Cr₂O₃',152,'#3f7a3a','green powder');
pp('soap','Soap (sodium stearate)','C₁₇H₃₅COONa',306,'#f4f1e6','white solid');
pp('polyethene','Poly(ethene)','(C₂H₄)ₙ',28,'#f7f7f2','white waxy solid');
pp('hardfat','Hardened fat (margarine)','saturated fat',890,'#f3e3a1','pale yellow solid');
pp('fes','Iron(II) sulfide','FeS',87.9,'#3a3a3a','black solid');
pp('fecl3s','Iron(III) chloride (anhydrous)','FeCl₃',162.2,'#6b3a1c','brown-black solid');
pp('ali3','Aluminium iodide','AlI₃',407.7,'#e8d9b0','off-white solid');
pp('mn2o3','Manganese(III) oxide','Mn₂O₃',157.9,'#3b2a2a','brown-black solid');
pp('k2co3s','Potassium carbonate','K₂CO₃',138.2,'#f4f4f2','white solid');
pp('fe3o4','Iron(II,III) oxide','Fe₃O₄',231.5,'#2c2c2e','black solid');

/* ---------------- vessels and their limits ---------------- */
const GLASS=new Set(['beaker','conical','testtube','boilingtube','rbf','volflask','gasjar','sepfunnel','cylinder']);
function limits(it){
  if(it.type==='autoclave')return {T:[-40,1000],P:[0.05,2500],kind:'Steel autoclave'};
  if(['crucible','basin'].includes(it.type))return {T:[-20,1200],P:[1,1],kind:'Porcelain (open)'};
  if(GLASS.has(it.type))return {T:[-40,600],P:[0.1,2],kind:'Borosilicate glass'};
  return {T:[-20,250],P:[1,1],kind:'Open vessel'};}
const condOf=it=>it.state.cond||(it.state.cond={on:false,T:20,P:1,cat:null,uv:false});
const effP=it=>it.state.cond?.on?it.state.cond.P:1;
const TT=it=>it.state.temp??20;

/* catalysts: chosen in the Conditions tab, or present in the vessel */
const CAT={fe:['Iron (Fe)',['fecat','fe']],v2o5:['V₂O₅',['v2o5']],ni:['Nickel',['ni']],pt:['Pt/Rh gauze',['pt']],pdc:['Pd/C',['pdc']],
  h3po4:['H₃PO₄ on silica',['h3po4s']],cuzno:['Cu/ZnO/Al₂O₃',['cuzno']],al2o3:['Al₂O₃ (zeolite)',['al2o3']],mno2:['MnO₂',['mno2']],
  ziegler:['Ziegler–Natta',['ziegler']],yeast:['Yeast (enzymes)',['yeast']],h2so4:['Conc. H₂SO₄',['h2so4conc']]};
const CATPICK=['fe','v2o5','ni','pt','pdc','h3po4','cuzno','al2o3','mno2','ziegler'];
const catOn=(it,k)=>it.state.cond?.cat===k||(CAT[k]?.[1]||[]).some(id=>has(it,id))&&!(k==='yeast'&&it.state.yeastDead);
const sparkOn=it=>(it.state.spark||0)>now();
const uvOn=it=>!!it.state.cond?.uv;

const fix=o=>({...o});

/* ---------------- the reactions ---------------- */
const CR=[];
const fmtT=t=>Math.round(t)+' °C';
const fmtP=p=>p>=100?Math.round(p)+' atm':p>=10?p.toFixed(0)+' atm':p>=1?(+p.toFixed(1))+' atm':(+p.toFixed(2))+' atm';
/* need: T:[min,max] (or fn(it)), P:[min,max], cat:'id' | ['id',…], fire:{spark,uv,T}, wet, dry, reag:[id,label], nocat:'id', o2:true, delay:ms */
function reqs(sp,it){const out=[],T=TT(it),P=effP(it),n=sp.need||{};
  if(n.T){const [a,b]=typeof n.T==='function'?n.T(it):n.T;const ok=(a==null||T>=a)&&(b==null||T<=b);
    out.push({ic:'T',ok,txt:a!=null&&b!=null?`${fmtT(a)} – ${fmtT(b)}`:a!=null?`≥ ${fmtT(a)}`:`≤ ${fmtT(b)}`,now:fmtT(T)});}
  if(n.P){const [a,b]=n.P;const ok=(a==null||P>=a*0.999)&&(b==null||P<=b*1.001);out.push({ic:'P',ok,txt:a!=null&&b!=null?`${fmtP(a)} – ${fmtP(b)}`:a!=null?`≥ ${fmtP(a)}`:`≤ ${fmtP(b)}`,now:fmtP(P)});}
  if(n.cat){const cs=[].concat(n.cat),ok=cs.some(k=>catOn(it,k));out.push({ic:'cat',ok,txt:'Catalyst: '+cs.map(k=>CAT[k][0]).join(' or ')});}
  if(n.nocat){const ok=!catOn(it,n.nocat);out.push({ic:'cat',ok,txt:'No '+CAT[n.nocat][0]+' (otherwise you get NO)'});}
  if(n.reag)out.push({ic:'reag',ok:has(it,n.reag[0]),txt:n.reag[1]});
  if(n.fire){const f=n.fire,ok=(f.spark&&sparkOn(it))||(f.uv&&uvOn(it))||(f.T!=null&&T>=f.T),bits=[];if(f.spark)bits.push('a spark');if(f.uv)bits.push('UV light');if(f.T!=null)bits.push('≥ '+fmtT(f.T));
    out.push({ic:'fire',ok,txt:'Start: '+bits.join(' or ')});}
  if(n.wet)out.push({ic:'wet',ok:X.analyse(it).Vaq>0.05,txt:n.wet===true?'Water present':n.wet});
  if(n.dry)out.push({ic:'dry',ok:X.analyse(it).Vaq<0.5,txt:'Dry (no water)'});
  if(n.o2)out.push({ic:'o2',ok:has(it,'o2'),txt:n.o2===true?'O₂ present':n.o2});
  if(n.noO2)out.push({ic:'o2',ok:!has(it,'o2'),txt:'No oxygen (anaerobic)'});
  if(n.alive)out.push({ic:'cat',ok:!it.state.yeastDead,txt:'Enzymes not denatured'});
  if(n.delay){const t0=it.state.mixT?.[sp.id];out.push({ic:'time',ok:!!t0&&now()-t0>n.delay,txt:`Wait ~${Math.round(n.delay/1000)} s after mixing`});}
  if(n.custom)out.push(n.custom(it));
  return out;}
const allOk=(sp,it)=>reqs(sp,it).every(q=>q.ok);
const lim=(it,r)=>{let m=Infinity;for(const q in r)m=Math.min(m,amt(it,q)/r[q]);return m;};
const present=(it,r)=>Object.keys(r).every(q=>amt(it,q)>1e-9);

/* gas-phase equilibrium: ΔG° = ΔH° − TΔS°, Kp = exp(−ΔG°/RT) (pressures in atm) */
function eqTarget(sp,it){const Tk=Math.max(150,TT(it)+273.15),lnK=-(sp.eqm.dH*1000-Tk*sp.eqm.dS)/(8.314*Tk),P=effP(it);
  const nu={};for(const q in sp.r)nu[q]=-sp.r[q];for(const q in sp.p)nu[q]=(nu[q]||0)+sp.p[q];
  const n0={};let N0=0;for(const q in nu){n0[q]=Math.max(0,amt(it,q));N0+=n0[q];}
  (it.contents||[]).forEach(e=>{if(CHEM[e.c]?.st==='g'&&!(e.c in nu))N0+=e.a;});
  const dn=Object.values(nu).reduce((s,v)=>s+v,0);let lo=-Infinity,hi=Infinity;
  for(const q in nu){if(nu[q]<0)hi=Math.min(hi,n0[q]/-nu[q]);else lo=Math.max(lo,-n0[q]/nu[q]);}
  if(!(hi>lo))return {xi:0,lnK};
  const f=x=>{const N=Math.max(1e-30,N0+dn*x);let s=0;for(const q in nu)s+=nu[q]*Math.log(Math.max(1e-30,(n0[q]+nu[q]*x))/N*P);return s-lnK;};
  let a=lo,b=hi;for(let i=0;i<70;i++){const m=(a+b)/2;if(f(m)>0)b=m;else a=m;}
  const xi=(a+b)/2,N=N0+dn*xi,yEq={};for(const q in nu)yEq[q]=(n0[q]+nu[q]*xi)/Math.max(1e-30,N);
  return {xi,lnK,yEq,y0:Object.fromEntries(Object.keys(nu).map(q=>[q,n0[q]/Math.max(1e-30,N0)]))};}

const fxHook=[];
function spec(o){o.r=fix(o.r);o.p=fix(o.p);CR.push(o);
  const k=o.k||0.08,Tmin=()=>{const t=o.need?.T;return t?(typeof t==='function'?t(null)[0]:t[0])??20:20;};
  const boost=E=>Math.min(8,2**((E.T-Tmin())/60));
  const obs=(E,x)=>{const s=E.it.state;s.mixT=s.mixT||{};fxHook.forEach(f=>f(E.it,o,x));
    if(o.eqm){const t=s.eqNote||(s.eqNote={});if(now()-(t[o.id]||0)<6000)return '';t[o.id]=now();}return o.obs;};
  if(!o.eqm){R({id:'cx-'+o.id,r:o.r,p:o.p,dh:o.dh,solid:Object.keys(o.r),when:E=>allOk(o,E.it),
      rate:E=>k*boost(E)*Math.sqrt(Math.max(1,effP(E.it)))*lim(E.it,o.r)+2e-7,obs,eq:o.eq});return;}
  R({id:'cx-'+o.id,r:o.r,p:o.p,dh:o.dh,when:E=>allOk(o,E.it),max:E=>{const t=eqTarget(o,E.it);return t.xi>lim(E.it,o.r)*0.002+1e-9?t.xi:0;},
    rate:E=>k*boost(E)*Math.abs(eqTarget(o,E.it).xi)+2e-8,obs,eq:o.eq});
  R({id:'cx-'+o.id+'-b',r:o.p,p:o.r,dh:-o.dh,when:E=>allOk(o,E.it),max:E=>{const t=eqTarget(o,E.it);return -t.xi>lim(E.it,o.p)*0.002+1e-9?-t.xi:0;},
    rate:E=>k*boost(E)*Math.abs(eqTarget(o,E.it).xi)+2e-8,obs:(E,x)=>{fxHook.forEach(f=>f(E.it,o,x));const t=E.it.state.eqNote||(E.it.state.eqNote={});if(now()-(t[o.id+'b']||0)<6000)return '';t[o.id+'b']=now();return o.back||'The equilibrium shifts back to the left.';},eq:o.eq});}

/* --- industrial equilibria --- */
spec({id:'haber',name:'Haber process',r:{n2:1,h2:3},p:{nh3:2},eqm:{dH:-92.4,dS:-198.3},dh:-92,k:0.12,
  need:{T:[350,650],cat:'fe'},eq:'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = −92 kJ mol⁻¹',
  obs:'Ammonia forms over the iron catalyst until equilibrium is reached. Higher pressure or lower temperature gives more NH₃ (Le Chatelier).',
  back:'Some ammonia breaks down again: the equilibrium moves left (lower pressure or higher temperature).',
  why:'Exothermic and 4 mol gas → 2 mol gas: high pressure and low temperature favour NH₃, but below ~350 °C the iron catalyst is too slow. Industry uses ~450 °C and ~200 atm as a compromise (about 15% conversion per pass).'});
spec({id:'contact',name:'Contact process',r:{so2:2,o2:1},p:{so3:2},eqm:{dH:-197.8,dS:-188},dh:-198,k:0.15,
  need:{T:[400,650],cat:'v2o5'},eq:'2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   ΔH = −198 kJ mol⁻¹',
  obs:'White fumes of sulfur trioxide form over the V₂O₅ catalyst. About 99% conversion even at 1–2 atm.',back:'Some SO₃ splits back into SO₂ and O₂.',
  why:'Equilibrium already lies well to the right at ~450 °C, so only 1–2 atm is used. Below ~400 °C V₂O₅ does not work.'});
spec({id:'hydration',name:'Hydration of ethene',r:{c2h4:1,steam:1},p:{ethanol:1},eqm:{dH:-45.9,dS:-125.6},dh:-46,k:0.1,
  need:{T:[250,400],cat:'h3po4'},eq:'C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g)',
  obs:'Ethanol forms over the phosphoric acid catalyst. Only a few % reacts per pass; unreacted ethene is recycled.',back:'Some ethanol breaks back down into ethene and steam.',
  why:'Industry: 300 °C, 60–70 atm, H₃PO₄ catalyst. Higher pressure pushes the equilibrium right (2 mol gas → 1).'});
spec({id:'methanol',name:'Methanol synthesis',r:{co:1,h2:2},p:{methanol:1},eqm:{dH:-90.6,dS:-219},dh:-91,k:0.1,
  need:{T:[200,350],cat:'cuzno'},eq:'CO(g) + 2H₂(g) ⇌ CH₃OH(g)',
  obs:'Methanol forms over the Cu/ZnO catalyst.',back:'Some methanol decomposes back to CO and H₂.',why:'About 250 °C and 50–100 atm over Cu/ZnO/Al₂O₃.'});
spec({id:'reform',name:'Steam reforming',r:{ch4:1,steam:1},p:{co:1,h2:3},eqm:{dH:206,dS:214.6},dh:206,k:0.1,
  need:{T:[600,1000],cat:'ni'},eq:'CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g)   ΔH = +206 kJ mol⁻¹',
  obs:'Methane and steam react over nickel to make hydrogen (the H₂ for the Haber process).',back:'Some CO and H₂ turn back into methane and steam.',
  why:'Endothermic and makes more gas molecules: high temperature (~800 °C) and low pressure favour the products.'});

/* --- catalysed one-way reactions --- */
spec({id:'ostwald',name:'Ostwald process',r:{nh3:4,o2:5},p:{no:4,steam:6},dh:-226,k:1.5,need:{T:[750,1000],cat:'pt'},
  eq:'4NH₃(g) + 5O₂(g) → 4NO(g) + 6H₂O(g)',obs:'The Pt/Rh gauze glows red hot as ammonia is oxidised to nitrogen monoxide (first step in making nitric acid).',fx:'glow',
  why:'Without platinum, ammonia burns to N₂ instead. About 900 °C and a few atm.'});
spec({id:'nh3burn',name:'Ammonia burning (no catalyst)',r:{nh3:4,o2:3},p:{n2:2,steam:6},dh:-317,k:1.2,need:{T:[650,null],nocat:'pt'},
  eq:'4NH₃(g) + 3O₂(g) → 2N₂(g) + 6H₂O(g)',obs:'Ammonia burns in oxygen with a pale yellow flame, giving nitrogen (not NO: there is no catalyst).',fx:'fire'});
spec({id:'no-o2',name:'NO + O₂',r:{no:2,o2:1},p:{no2:2},dh:-57,k:2,need:{T:[null,500]},eq:'2NO(g) + O₂(g) → 2NO₂(g)',
  obs:'The colourless nitrogen monoxide turns brown at once: nitrogen dioxide.'});
spec({id:'sabatier',name:'Sabatier reaction',r:{co2:1,h2:4},p:{ch4:1,steam:2},dh:-41,k:0.3,need:{T:[250,550],cat:'ni'},
  eq:'CO₂(g) + 4H₂(g) → CH₄(g) + 2H₂O(g)',obs:'Carbon dioxide is turned into methane over nickel (used on the International Space Station).'});
const hydT=it=>it&&(catOn(it,'pdc')||catOn(it,'pt'))?[15,null]:[140,null];
spec({id:'hyd-ethene',name:'Hydrogenation of ethene',r:{c2h4:1,h2:1},p:{c2h6:1},dh:-137,k:0.6,need:{T:hydT,cat:['ni','pdc','pt']},
  eq:'C₂H₄(g) + H₂(g) → C₂H₆(g)',obs:'Ethene adds hydrogen over the catalyst: ethane (an alkane) forms.',
  why:'Nickel needs about 150 °C; palladium or platinum work at room temperature.'});
spec({id:'hyd-hexene',name:'Hydrogenation of hex-1-ene',r:{hexene:1,h2:1},p:{hexane:1},dh:-126,k:0.4,need:{T:hydT,cat:['ni','pdc','pt']},
  eq:'C₆H₁₂(l) + H₂(g) → C₆H₁₄(l)',obs:'Hex-1-ene is hydrogenated to hexane: it no longer decolourises bromine water.'});
spec({id:'hyd-chx',name:'Hydrogenation of cyclohexene',r:{cyclohexene:1,h2:1},p:{cyclohexane:1},dh:-118,k:0.4,need:{T:hydT,cat:['ni','pdc','pt']},
  eq:'C₆H₁₀(l) + H₂(g) → C₆H₁₂(l)',obs:'Cyclohexene takes up hydrogen: cyclohexane forms.'});
spec({id:'margarine',name:'Hardening vegetable oil',r:{vegoil:1,h2:3},p:{hardfat:1},dh:-360,k:0.15,need:{T:[140,220],P:[2,null],cat:'ni'},
  eq:'unsaturated oil (C=C) + H₂ → saturated fat (margarine)',obs:'The oil takes up hydrogen and sets to a soft solid fat when cool: margarine.',
  why:'Nickel catalyst, about 150 °C and a few atm of hydrogen.'});
spec({id:'ldpe',name:'Poly(ethene) (LDPE)',r:{c2h4:1},p:{polyethene:1},dh:-93,k:0.3,need:{T:[150,300],P:[1000,null],o2:'Trace of O₂ (initiator)'},
  eq:'n C₂H₄ → –(CH₂–CH₂)ₙ–',obs:'At very high pressure a trace of oxygen starts free-radical addition polymerisation: white, waxy low-density poly(ethene).'});
spec({id:'hdpe',name:'Poly(ethene) (HDPE)',r:{c2h4:1},p:{polyethene:1},dh:-93,k:0.3,need:{T:[20,150],cat:'ziegler'},
  eq:'n C₂H₄ → –(CH₂–CH₂)ₙ–',obs:'The Ziegler–Natta catalyst links ethene into long unbranched chains at low pressure: high-density poly(ethene).'});
spec({id:'deh-al',name:'Dehydration of ethanol (Al₂O₃)',r:{ethanol:1},p:{c2h4:1,steam:1},dh:45,k:0.15,need:{T:[300,null],cat:'al2o3'},
  eq:'C₂H₅OH(g) → C₂H₄(g) + H₂O(g)',obs:'Ethanol vapour over hot aluminium oxide loses water: ethene is made.'});
spec({id:'deh-h2so4',name:'Dehydration of ethanol (conc. H₂SO₄)',r:{ethanol:1},p:{c2h4:1,water:1},dh:45,k:0.08,need:{T:[170,null],reag:['h2so4conc','Excess conc. H₂SO₄']},
  eq:'C₂H₅OH → C₂H₄ + H₂O',obs:'Hot concentrated sulfuric acid removes water from ethanol: ethene gas is given off.'});
spec({id:'kclo3-cat',name:'KClO₃ with MnO₂',r:{kclo3:2},p:{kcls:2,o2:3},dh:-78,k:0.2,need:{T:[150,null],dry:1,cat:'mno2'},
  eq:'2KClO₃(s) → 2KCl(s) + 3O₂(g)',obs:'With MnO₂ as a catalyst, oxygen comes off at a much lower temperature.',why:'The catalyst lowers the activation energy: ~150 °C instead of ~400 °C.'});
spec({id:'kclo3',name:'KClO₃ alone',r:{kclo3:2},p:{kcls:2,o2:3},dh:-78,k:0.1,need:{T:[400,null],dry:1},
  eq:'2KClO₃(s) → 2KCl(s) + 3O₂(g)',obs:'The chlorate melts, then gives off oxygen (relights a glowing splint).'});
spec({id:'ferment',name:'Fermentation',r:{glucose:1},p:{ethanol:2,co2:2},dh:-70,k:0.012,need:{T:[20,45],cat:'yeast',wet:1,noO2:1,alive:1},
  eq:'C₆H₁₂O₆(aq) → 2C₂H₅OH(aq) + 2CO₂(g)',obs:'Bubbles of carbon dioxide rise steadily: yeast is fermenting the glucose to ethanol.',
  why:'Enzymes in yeast work best at about 35 °C. Too cold: very slow. Above ~50 °C they are denatured. Oxygen must be kept out, or the yeast respires aerobically instead.'});
spec({id:'nitration',name:'Nitration of benzene',r:{benzene:1,hno3conc:1},p:{nitrobenzene:1,water:1},dh:-117,k:0.06,need:{T:[20,55],reag:['h2so4conc','Conc. H₂SO₄ (catalyst)']},
  eq:'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O',obs:'A pale yellow oil of nitrobenzene forms (it smells of almonds).',why:'The nitrating mixture makes NO₂⁺. Kept below 55 °C so only one nitro group goes on.'});
spec({id:'dinitration',name:'Dinitration',r:{nitrobenzene:1,hno3conc:1},p:{dinitrob:1,water:1},dh:-110,k:0.05,need:{T:[60,null],reag:['h2so4conc','Conc. H₂SO₄ (catalyst)']},
  eq:'C₆H₅NO₂ + HNO₃ → C₆H₄(NO₂)₂ + H₂O',obs:'Too hot: a second nitro group goes on, giving yellow crystals of 1,3-dinitrobenzene.'});

/* --- started by a spark, UV light or heat --- */
spec({id:'h2o2burn',name:'Hydrogen + oxygen',r:{h2:2,o2:1},p:{water:2},dh:-484,k:5,need:{fire:{spark:1,T:570}},fx:'boom',
  eq:'2H₂(g) + O₂(g) → 2H₂O(g)',obs:'BANG! The hydrogen–oxygen mixture explodes, leaving water droplets.'});
spec({id:'ch4burn',name:'Methane combustion',r:{ch4:1,o2:2},p:{co2:1,steam:2},dh:-890,k:4,need:{fire:{spark:1,T:580}},fx:'boom',
  eq:'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)',obs:'The methane–oxygen mixture ignites with a whoomph: carbon dioxide and water.'});
spec({id:'c2h4burn',name:'Ethene combustion',r:{c2h4:1,o2:3},p:{co2:2,steam:2},dh:-1411,k:4,need:{fire:{spark:1,T:490}},fx:'boom',
  eq:'C₂H₄(g) + 3O₂(g) → 2CO₂(g) + 2H₂O(g)',obs:'Ethene burns explosively in oxygen.'});
spec({id:'h2cl2',name:'Hydrogen + chlorine',r:{h2:1,cl2:1},p:{hclg:2},dh:-185,k:5,need:{fire:{spark:1,uv:1,T:300}},fx:'boom',
  eq:'H₂(g) + Cl₂(g) → 2HCl(g)',obs:'In UV light (or with a spark) the mixture explodes; the yellow-green colour vanishes. Hydrogen chloride forms.',
  why:'In the dark at room temperature nothing happens. UV light splits Cl₂ into radicals and starts a chain reaction.'});
spec({id:'ch4cl2',name:'Chlorination of methane',r:{ch4:1,cl2:1},p:{ch3cl:1,hclg:1},dh:-99,k:0.25,need:{fire:{uv:1,T:400}},
  eq:'CH₄ + Cl₂ → CH₃Cl + HCl   (UV light)',obs:'In UV light the yellow-green chlorine colour fades: free-radical substitution makes chloromethane and HCl.',
  why:'No reaction in the dark. UV light breaks Cl–Cl bonds (initiation), then a chain of propagation steps follows.'});
spec({id:'n2o2',name:'Nitrogen + oxygen',r:{n2:1,o2:1},p:{no:2},dh:180,k:0.06,need:{fire:{spark:1,T:1500}},fx:'zap',
  eq:'N₂(g) + O₂(g) → 2NO(g)',obs:'Each spark (like lightning, or a hot car engine) makes a little nitrogen monoxide.'});
spec({id:'nh4cl',name:'Ammonia + hydrogen chloride',r:{nh3:1,hclg:1},p:{nh4cls:1},dh:-176,k:3,need:{T:[null,300]},
  eq:'NH₃(g) + HCl(g) → NH₄Cl(s)',obs:'A dense white smoke of ammonium chloride forms where the two gases meet.'});

/* --- heating solids / dramatic reactions --- */
spec({id:'thermite',name:'Thermite reaction',r:{fe2o3:1,al:2},p:{al2o3:1,fe:2},dh:-852,k:2.5,
  need:{dry:1,custom:it=>{const T=TT(it),ok=T>=1200||(has(it,'mg')&&T>=640);return {ic:'fire',ok,txt:'Start: ≥ 1200 °C, or a burning Mg ribbon fuse (≥ 640 °C)',now:fmtT(T)};}},fx:'boom',
  eq:'Fe₂O₃(s) + 2Al(s) → Al₂O₃(s) + 2Fe(l)',obs:'A blinding white-hot reaction throws out sparks: molten iron forms (about 2500 °C).',
  why:'Very exothermic, but needs a lot of energy to start (high activation energy), so a burning magnesium fuse is used.'});
spec({id:'fes',name:'Iron + sulfur',r:{fe:1,sulfur:1},p:{fes:1},dh:-100,k:0.6,need:{dry:1,T:[350,null]},fx:'glow',
  eq:'Fe(s) + S(s) → FeS(s)',obs:'Once started the mixture glows red and the glow spreads through it by itself (exothermic): black iron(II) sulfide.'});
spec({id:'nacl',name:'Sodium + chlorine',r:{na:2,cl2:1},p:{nacls:2},dh:-822,k:1.5,need:{T:[98,null]},fx:'fire',
  eq:'2Na(s) + Cl₂(g) → 2NaCl(s)',obs:'Molten sodium burns in chlorine with a bright yellow flame, leaving white sodium chloride.'});
spec({id:'fecl3',name:'Iron + chlorine',r:{fe:2,cl2:3},p:{fecl3s:2},dh:-800,k:0.8,need:{T:[250,null]},fx:'glow',
  eq:'2Fe(s) + 3Cl₂(g) → 2FeCl₃(s)',obs:'Hot iron wool glows in chlorine; brown fumes of iron(III) chloride form (Fe³⁺, not Fe²⁺: chlorine is a strong oxidiser).'});
spec({id:'ali3',name:'Aluminium + iodine',r:{al:2,iodine:3},p:{ali3:2},dh:-600,k:0.5,need:{wet:'A drop of water (catalyst)'},fx:'fire',
  eq:'2Al(s) + 3I₂(s) → 2AlI₃(s)',obs:'After a moment the water drop sets it off: clouds of purple iodine vapour, then flames.',
  why:'Dry, nothing happens. A drop of water catalyses the reaction, which then heats itself.'});
spec({id:'mgco2',name:'Magnesium in carbon dioxide',r:{mg:2,co2:1},p:{mgo:2,carbon:1},dh:-810,k:1,need:{T:[640,null]},fx:'fire',
  eq:'2Mg(s) + CO₂(g) → 2MgO(s) + C(s)',obs:'Burning magnesium keeps burning in carbon dioxide! White MgO and black specks of carbon form.'});
spec({id:'mgsteam',name:'Magnesium + steam',r:{mg:1,steam:1},p:{mgo:1,h2:1},dh:-360,k:0.6,need:{T:[400,null]},fx:'fire',
  eq:'Mg(s) + H₂O(g) → MgO(s) + H₂(g)',obs:'Hot magnesium burns in steam with a white glow; hydrogen is given off (it can be lit at the end of the tube).'});
spec({id:'festeam',name:'Iron + steam',r:{fe:3,steam:4},p:{fe3o4:1,h2:4},dh:-151,k:0.2,need:{T:[500,null]},
  eq:'3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g)',obs:'Red-hot iron reacts with steam: black Fe₃O₄ and hydrogen.'});
spec({id:'cuoh2',name:'Reducing CuO with hydrogen',r:{cuo:1,h2:1},p:{cu:1,steam:1},dh:-87,k:0.5,need:{T:[200,null],dry:1},fx:'glow',
  eq:'CuO(s) + H₂(g) → Cu(s) + H₂O(g)',obs:'The black copper(II) oxide glows and turns pink-brown (copper); water condenses further along.'});
spec({id:'cuoc',name:'Reducing CuO with carbon',r:{cuo:2,carbon:1},p:{cu:2,co2:1},dh:79,k:0.2,need:{T:[600,null],dry:1},
  eq:'2CuO(s) + C(s) → 2Cu(s) + CO₂(g)',obs:'The black powder turns pink-brown: carbon is more reactive than copper and takes its oxygen.'});
spec({id:'cburn',name:'Carbon burning',r:{carbon:1,o2:1},p:{co2:1},dh:-394,k:0.6,need:{T:[400,null]},fx:'glow',
  eq:'C(s) + O₂(g) → CO₂(g)',obs:'The charcoal glows brightly in oxygen: carbon dioxide forms.'});
spec({id:'cco2',name:'Carbon + carbon dioxide',r:{carbon:1,co2:1},p:{co:2},dh:172,k:0.3,need:{T:[800,null]},
  eq:'C(s) + CO₂(g) → 2CO(g)',obs:'Above about 800 °C carbon reduces CO₂ to carbon monoxide (as in a blast furnace).'});
spec({id:'blast',name:'Blast furnace reduction',r:{fe2o3:1,co:3},p:{fe:2,co2:3},dh:-25,k:0.4,need:{T:[500,null]},fx:'glow',
  eq:'Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)',obs:'Carbon monoxide reduces the iron(III) oxide: grey iron forms.'});
spec({id:'dichromate',name:'Ammonium dichromate volcano',r:{nh4cr:1},p:{cr2o3:1,n2:1,steam:4},dh:-315,k:0.7,need:{T:[180,null],dry:1},fx:'sparks',
  eq:'(NH₄)₂Cr₂O₇(s) → Cr₂O₃(s) + N₂(g) + 4H₂O(g)',obs:'Once lit it keeps going by itself, spitting orange sparks and growing a pile of fluffy green chromium(III) oxide.'});
spec({id:'sugar',name:'Sugar + conc. sulfuric acid',r:{sucrose:1},p:{carbon:12,steam:11},dh:-220,k:0.25,need:{reag:['h2so4conc','Conc. H₂SO₄ (dehydrating agent)']},fx:'smoke',
  eq:'C₁₂H₂₂O₁₁(s) → 12C(s) + 11H₂O(g)',obs:'The sugar turns yellow, brown, then black; a steaming column of carbon rises out of the container.'});
spec({id:'glycerol',name:'KMnO₄ + glycerol',r:{kmno4s:14,glycerol:4},p:{k2co3s:7,mn2o3:7,co2:5,steam:16},dh:-1200,k:1,need:{delay:8000},fx:'fire',
  eq:'14KMnO₄ + 4C₃H₅(OH)₃ → 7K₂CO₃ + 7Mn₂O₃ + 5CO₂ + 16H₂O',obs:'After a short wait it starts to smoke, then bursts into violet-tinged flames!'});
spec({id:'cuhno3c',name:'Copper + conc. nitric acid',r:{cu:1,hno3conc:4},p:{Cu2:1,no2:2,water:2},dh:-100,k:0.08,need:{},
  eq:'Cu(s) + 4HNO₃(conc) → Cu(NO₃)₂(aq) + 2NO₂(g) + 2H₂O(l)',obs:'Vigorous fizzing: choking brown nitrogen dioxide. The solution turns green, then blue (copper(II) nitrate).'});
spec({id:'cuhno3d',name:'Copper + dilute nitric acid',r:{cu:3,H:8,NO3:2},p:{Cu2:3,no:2,water:4},dh:-120,k:0.015,need:{T:[15,null]},
  eq:'3Cu(s) + 8H⁺(aq) + 2NO₃⁻(aq) → 3Cu²⁺(aq) + 2NO(g) + 4H₂O(l)',obs:'Slow fizzing: colourless NO, which turns brown at the mouth of the tube. The solution slowly turns blue.'});
spec({id:'cuh2so4',name:'Copper + hot conc. sulfuric acid',r:{cu:1,h2so4conc:2},p:{Cu2:1,so2:1,water:2},dh:-30,k:0.05,need:{T:[130,null]},
  eq:'Cu(s) + 2H₂SO₄(conc) → CuSO₄ + SO₂(g) + 2H₂O',obs:'Hot concentrated acid attacks copper: choking sulfur dioxide; a blue-white solid forms.'});
spec({id:'soap',name:'Saponification',r:{vegoil:1,OH:3},p:{soap:3,glycerol:1},dh:-60,k:0.04,need:{T:[70,null],wet:1},
  eq:'fat + 3NaOH → 3 soap (sodium salts) + glycerol',obs:'The oil layer disappears as it is hydrolysed: soap and glycerol form.'});
spec({id:'rust',name:'Rusting',r:{fe:4},p:{feoh3:4},dh:-200,k:0.0006,need:{wet:1,
  custom:it=>{const A=X.analyse(it),ok=(!it.state.cond?.on||has(it,'o2'))&&!has(it,'vegoil')&&!has(it,'paraffin')&&(A.pH==null||A.pH>5)&&X.amt(it,'Cu2')<1e-6&&X.amt(it,'Ag')<1e-6;return {ic:'o2',ok,txt:'Oxygen from the air (no oil layer)'};}},
  eq:'4Fe(s) + 3O₂(g) + 6H₂O(l) → 4Fe(OH)₃(s)  (rust)',obs:'Orange-brown rust slowly forms on the iron.',why:'Needs both water and oxygen. Salt speeds it up; an oil layer stops it.'});
spec({id:'h2o2cat',name:'H₂O₂ on a catalyst',r:{h2o2:1},p:{water:0.02,o2:0.5},dh:0,k:0.25,
  need:{custom:it=>{const k=it.state.cond?.cat,ok=['mno2','pt','pdc'].includes(k)&&!has(it,'mno2');return {ic:'cat',ok,txt:'Catalyst bed: MnO₂, Pt or Pd'};}},
  eq:'2H₂O₂(aq) → 2H₂O(l) + O₂(g)',obs:'Rapid fizzing on the catalyst: oxygen.'});

/* rust is faster in salty water */
{const r=RX.find(x=>x.id==='cx-rust'),r0=r.rate;r.rate=E=>r0(E)*(E.n('Na')>1e-4&&E.n('Cl')>1e-4?4:1);}

/* remember when reactants were first mixed (for the delayed ones) and kill yeast when it gets too hot */
setInterval(()=>{for(const it of X.items){if(!it.contents?.length)continue;const s=it.state;
  for(const sp of CR){if(!sp.need?.delay)continue;if(present(it,sp.r)){s.mixT=s.mixT||{};if(!s.mixT[sp.id])s.mixT[sp.id]=now();}else if(s.mixT?.[sp.id])delete s.mixT[sp.id];}
  if(!s.yeastDead&&(has(it,'yeast')||s.cond?.cat==='yeast')&&TT(it)>50){s.yeastDead=1;X.note?.(it,'Too hot: the enzymes in the yeast have been denatured. Fermentation has stopped for good.');}}},500);

/* ---------------- the crucible can now hold solids ---------------- */
{const D=REG.crucible,d0=D.draw;D.liquid=(w,h)=>({d:`M5,12 L8.8,${h-1} L${w-8.8},${h-1} L${w-5},12 Z`,top:12,bottom:h-1});
  D.draw=(w,h,it,c)=>{let s=d0(w,h,it,c);const sol=(it.contents||[]).filter(e=>CHEM[e.c]&&CHEM[e.c].st!=='g'&&e.a>1e-6);
    if(sol.length&&!it.state.lid){const e=sol[sol.length-1],col=e.col||CHEM[e.c].col||'#ccc',T=it.state.temp??20,k=Math.max(0,Math.min(1,(T-350)/700));
      s+=`<ellipse cx="${w/2}" cy="12.4" rx="${w/2-6}" ry="2.6" style="fill:${col};stroke:rgba(0,0,0,.25);stroke-width:.4"/>`;
      sol.slice(0,-1).forEach((z,i)=>{s+=`<circle cx="${(w/2-7+i*6)%(w-14)+7}" cy="12.2" r="1.3" style="fill:${z.col||CHEM[z.c].col}"/>`;});
      if(k>0)s+=`<ellipse cx="${w/2}" cy="12.4" rx="${w/2-6}" ry="2.6" style="fill:#ff8a2a;opacity:${(0.3+0.6*k).toFixed(2)}"/>`;}
    return s;};}

/* ---------------- the autoclave ---------------- */
FULL.autoclave=()=>400;
register({id:'autoclave',name:'Autoclave (high-pressure reactor)',cat:'heat',tags:['container'],z:5,w:100,h:176,mass:4200,defaults:{},
  draw(w,h,it){const P=it.state.cond?.on?it.state.cond.P:1,T=it.state.temp??20,cx=w/2,top=44,bot=h-12,wy0=74,wy1=bot-40;
    const ang=-130+260*Math.min(1,Math.log10(Math.max(1,P))/Math.log10(2500)),glow=Math.max(0,Math.min(1,(T-80)/600));
    const nx=cx+Math.cos((ang-90)*Math.PI/180)*11,ny=19+Math.sin((ang-90)*Math.PI/180)*11;
    const coil=glow>0?`rgb(${Math.round(184+71*glow)},${Math.round(115+40*glow)},${Math.round(51-20*glow)})`:'#b87333';
    let s=`<rect class="g-darkm" x="${cx-34}" y="${bot}" width="68" height="10" rx="2.5"/><rect class="g-darkm" x="${cx-40}" y="${h-3}" width="80" height="3" rx="1.5"/>`;
    s+=`<path class="g-metal" fill-rule="evenodd" d="M10,${top+8} Q10,${top} 18,${top} L${w-18},${top} Q${w-10},${top} ${w-10},${top+8} L${w-10},${bot-8} Q${w-10},${bot} ${w-18},${bot} L18,${bot} Q10,${bot} 10,${bot-8} Z M26,${wy0+5} Q26,${wy0} 31,${wy0} L${w-31},${wy0} Q${w-26},${wy0} ${w-26},${wy0+5} L${w-26},${wy1-5} Q${w-26},${wy1} ${w-31},${wy1} L31,${wy1} Q26,${wy1} 26,${wy1-5} Z"/>`;
    s+=`<rect x="23.5" y="${wy0-2.5}" width="${w-47}" height="${wy1-wy0+5}" rx="6" style="fill:none;stroke:#59626b;stroke-width:3"/>`;
    for(const [x,y] of [[23.5,wy0-2.5],[w-23.5,wy0-2.5],[23.5,wy1+2.5],[w-23.5,wy1+2.5]])s+=`<circle cx="${x}" cy="${y}" r="1.6" style="fill:#dfe3e6;stroke:#4b535b;stroke-width:.5"/>`;
    s+=`<rect x="27" y="${wy0+1}" width="${w-54}" height="${wy1-wy0-2}" rx="4" style="fill:rgba(190,215,235,.14)"/><path d="M31,${wy0+5} L31,${wy1-6}" style="stroke:rgba(255,255,255,.7);stroke-width:2.2;stroke-linecap:round"/><path d="M36,${wy0+5} L36,${wy0+26}" style="stroke:rgba(255,255,255,.45);stroke-width:1.2;stroke-linecap:round"/>`;
    for(let i=0;i<3;i++)s+=`<rect x="7" y="${wy1+8+i*7}" width="${w-14}" height="5" rx="2.5" style="fill:${coil};stroke:#6f4126;stroke-width:.7"/>`;
    if(glow>0)s+=`<rect x="4" y="${wy1+5}" width="${w-8}" height="25" rx="10" style="fill:rgba(255,110,30,${(0.12+0.35*glow).toFixed(2)})"/>`;
    s+=`<rect class="g-darkm" x="5" y="${top-9}" width="${w-10}" height="11" rx="2.5"/>`;
    for(let i=0;i<7;i++)s+=`<circle cx="${11+i*(w-22)/6}" cy="${top-3.5}" r="2.2" style="fill:#dfe3e6;stroke:#4b535b;stroke-width:.6"/>`;
    s+=`<rect class="g-metal" x="${cx-5}" y="31" width="10" height="5"/><rect class="g-metal" x="${cx+10}" y="27" width="16" height="4" rx="1"/><circle cx="${cx+27}" cy="29" r="3.2" style="fill:#c4473e;stroke:#7a2722;stroke-width:.6"/>`;
    s+=`<circle cx="${cx}" cy="19" r="15.5" style="fill:#3b434b"/><circle class="g-face" cx="${cx}" cy="19" r="13.5"/>`;
    for(let i=0;i<=10;i++){const a=(-130+26*i-90)*Math.PI/180;s+=`<line x1="${(cx+Math.cos(a)*10.8).toFixed(2)}" y1="${(19+Math.sin(a)*10.8).toFixed(2)}" x2="${(cx+Math.cos(a)*12.8).toFixed(2)}" y2="${(19+Math.sin(a)*12.8).toFixed(2)}" style="stroke:#444;stroke-width:${i%5?0.5:0.9}"/>`;}
    const ra=a=>(a-90)*Math.PI/180;s+=`<path d="M${(cx+Math.cos(ra(78))*11.7).toFixed(2)},${(19+Math.sin(ra(78))*11.7).toFixed(2)} A11.7,11.7 0 0 1 ${(cx+Math.cos(ra(130))*11.7).toFixed(2)},${(19+Math.sin(ra(130))*11.7).toFixed(2)}" style="fill:none;stroke:#d64545;stroke-width:1.8"/>`;
    s+=`<line x1="${cx}" y1="19" x2="${nx.toFixed(2)}" y2="${ny.toFixed(2)}" style="stroke:#c0392b;stroke-width:1.3;stroke-linecap:round"/><circle cx="${cx}" cy="19" r="1.8" style="fill:#333"/>`;
    s+=`<text x="${cx}" y="28.5" text-anchor="middle" style="font:700 3.8px var(--f-num);fill:#333">${P>=100?Math.round(P):(+P.toFixed(1))} atm</text>`;
    s+=`<rect class="g-device" x="${cx-16}" y="${bot-14}" width="32" height="11" rx="2"/><rect x="${cx-14}" y="${bot-12.3}" width="28" height="7.6" rx="1.2" style="fill:#14261a"/><text x="${cx}" y="${bot-6.6}" text-anchor="middle" style="font:700 5.6px var(--f-num);fill:${glow>0?'#ff9a4a':'#7dff9a'}">${Math.round(T)}°C</text>`;
    return s;},
  liquid(w,h){const y1=h-52;return {d:`M27,75 L${w-27},75 L${w-27},${y1-1} L27,${y1-1} Z`,top:76,bottom:y1-1};},
  readout:it=>{const c=it.state.cond||{};return [['Temperature',(it.state.temp??20).toFixed(0)+' °C'],['Pressure',c.on?fmtP(c.P):'1 atm (control off)'],['Catalyst',c.cat?CAT[c.cat][0]:'none']];},
  use:'A thick steel vessel for reactions at high pressure (up to 2500 atm) and high temperature, with a sight glass, heater band and pressure gauge.',
  tip:'Select it, then open the Conditions tab to set the temperature, pressure and catalyst bed. Gases stay inside.'});

/* ---------------- Conditions tab ---------------- */
const css=document.createElement('style');css.textContent=`
.tabs .tab{flex:1}
#condPane{overflow:auto;padding:10px 12px 18px;display:flex;flex-direction:column;gap:12px;font-size:13px}
#condPane[hidden]{display:none}
.cp-v{display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line);border-radius:12px;background:linear-gradient(180deg,var(--accent-soft),transparent)}
.cp-v b{font-size:13.5px;display:block}.cp-v small{color:var(--muted);font-size:11.5px}
.cp-v .ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--panel);border:1px solid var(--line);flex:none;font-size:18px}
.cp-sec{display:flex;flex-direction:column;gap:7px}
.cp-sec>h4{margin:0;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);display:flex;justify-content:space-between;align-items:center}
.cp-sw{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;border:1px solid var(--line);border-radius:10px;font-weight:600;font-size:12.5px}
.cp-sw i{width:34px;height:20px;border-radius:20px;background:var(--line);position:relative;flex:none;transition:background .2s}
.cp-sw i:after{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .2s}
.cp-sw[aria-pressed="true"]{border-color:var(--accent)}.cp-sw[aria-pressed="true"] i{background:var(--accent)}.cp-sw[aria-pressed="true"] i:after{left:16px}
.cp-sw:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.cp-dial{border:1px solid var(--line);border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:6px}
.cp-dial.off{opacity:.5}
.cp-dial .row{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.cp-dial .lab{font-weight:600;font-size:12.5px}
.cp-dial .val{font:700 17px var(--f-num);font-variant-numeric:tabular-nums}
.cp-dial .now{font-size:11px;color:var(--muted)}
.cp-dial input[type=range]{width:100%;accent-color:var(--accent);margin:0}
.cp-dial .lim{display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);font-family:var(--f-num)}
.cp-t .val{color:#d2551f}.cp-p .val{color:#2f6fd0}
.cp-cats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
.cp-cat{all:unset;cursor:pointer;box-sizing:border-box;padding:7px 8px;border:1px solid var(--line);border-radius:9px;font-size:11.5px;font-weight:600;line-height:1.2;display:flex;align-items:center;gap:6px}
.cp-cat:hover{border-color:var(--muted)}.cp-cat[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft);color:var(--accent)}
.cp-cat .dot{width:10px;height:10px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.25)}
.cp-row{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.cp-btn{all:unset;cursor:pointer;box-sizing:border-box;text-align:center;padding:9px 8px;border-radius:10px;border:1px solid var(--line);font-weight:700;font-size:12.5px}
.cp-btn:hover{border-color:var(--muted)}.cp-btn[aria-pressed="true"]{background:#6c3fd1;border-color:#6c3fd1;color:#fff;box-shadow:0 0 18px rgba(130,80,255,.55)}
.cp-btn.spark{background:linear-gradient(180deg,#ffd84d,#ffb000);border-color:#e0a000;color:#3a2a00}
.cp-btn.spark:active{transform:scale(.97)}
.cp-note{font-size:11.5px;color:var(--muted);margin:0}
.cp-warn{font-size:11.5px;color:var(--danger);background:var(--danger-soft);border-radius:8px;padding:6px 8px;margin:0}
.cp-rx{border:1px solid var(--line);border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:6px;background:var(--panel)}
.cp-rx.run{border-color:#2f9e57;box-shadow:0 0 0 3px rgba(47,158,87,.12)}
.cp-rx .hd{display:flex;justify-content:space-between;gap:6px;align-items:baseline}
.cp-rx .hd b{font-size:12.5px}.cp-rx .st{font-size:10.5px;font-weight:700;white-space:nowrap;padding:2px 7px;border-radius:20px;background:var(--line)}
.cp-rx.run .st{background:#2f9e57;color:#fff}.cp-rx.wait .st{background:#f3d7a6;color:#6b4300}.cp-rx.done .st{background:var(--accent-soft);color:var(--accent)}
.cp-rx .eqn{font-family:var(--f-num);font-size:11px;line-height:1.4;color:var(--ink);word-break:break-word}
.cp-req{display:flex;flex-wrap:wrap;gap:4px}
.cp-req span{font-size:10.5px;font-weight:600;padding:2px 7px;border-radius:20px;border:1px solid}
.cp-req .y{color:#23784a;border-color:#9fd5b4;background:rgba(47,158,87,.08)}.cp-req .n{color:#b3382f;border-color:#efb3ad;background:rgba(207,63,54,.07)}
.cp-bar{height:7px;border-radius:7px;background:var(--line);overflow:hidden;position:relative}
.cp-bar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#3a5bc7,#7a6cf0);border-radius:7px;transition:width .4s}
.cp-bar b{position:absolute;top:-2px;bottom:-2px;width:2px;background:#d64545}
.cp-why{font-size:11px;color:var(--muted);margin:0}
.cp-rec{display:flex;flex-direction:column;gap:5px}
.cp-rec button{all:unset;cursor:pointer;box-sizing:border-box;display:flex;justify-content:space-between;gap:8px;align-items:center;padding:7px 9px;border:1px solid var(--line);border-radius:9px;font-size:12px;font-weight:600}
.cp-rec button:hover{border-color:var(--accent);background:var(--accent-soft)}
.cp-rec button small{font-weight:500;color:var(--muted);font-size:10.5px;text-align:right}
.cp-empty{border:1px dashed var(--line);border-radius:12px;padding:16px 12px;text-align:center;color:var(--muted);font-size:12.5px}`;
document.head.appendChild(css);

const tabs=$('#tabEq').parentElement;tabs.insertAdjacentHTML('beforeend','<button class="tab" id="tabCo" role="tab" type="button" aria-selected="false">Conditions</button>');
const pal=document.querySelector('.pal');pal.insertAdjacentHTML('beforeend','<div id="condPane" hidden></div>');
const pane=$('#condPane');let condTab=false,paneFor=null;
function showCond(on){condTab=on;$('#tabCo').setAttribute('aria-selected',on);pane.hidden=!on;$('#shelf').hidden=on;$('#search').hidden=on;
  if(on){$('#tabEq').setAttribute('aria-selected',false);$('#tabCh').setAttribute('aria-selected',false);$('#shelfnote').hidden=true;paneFor=undefined;paint();}}
$('#tabCo').onclick=()=>showCond(true);
['#tabEq','#tabCh'].forEach(s=>$(s).addEventListener('click',()=>showCond(false)));

const ICON={beaker:'🧪',autoclave:'🛢️',crucible:'🏺',basin:'🥣'};
const pmap=(v,a,b)=>a*Math.pow(b/a,v/1000),pinv=(P,a,b)=>Math.round(1000*Math.log(P/a)/Math.log(b/a));
const CATCOL={fe:'#4a4d52',v2o5:'#e0a020',ni:'#8b8f8a',pt:'#d5d8dc',pdc:'#26282b',h3po4:'#e8e4d6',cuzno:'#6a5a4a',al2o3:'#f2f2ee',mno2:'#2a2522',ziegler:'#7a5a9a'};
const RECIPES=[
  ['haber','Haber process','autoclave',[['n2',0.01],['h2',0.03]],'N₂ + 3H₂'],
  ['contact','Contact process','autoclave',[['so2',0.02],['o2',0.01]],'2SO₂ + O₂'],
  ['ostwald','Ostwald process','autoclave',[['nh3',0.008],['o2',0.012]],'NH₃ + O₂'],
  ['hydration','Ethanol from ethene','autoclave',[['c2h4',0.01],['steam',0.01]],'C₂H₄ + H₂O'],
  ['reform','Steam reforming','autoclave',[['ch4',0.01],['steam',0.01]],'CH₄ + H₂O'],
  ['methanol','Methanol synthesis','autoclave',[['co',0.01],['h2',0.02]],'CO + 2H₂'],
  ['hyd-ethene','Hydrogenation','autoclave',[['c2h4',0.01],['h2',0.01]],'C₂H₄ + H₂'],
  ['ldpe','Poly(ethene)','autoclave',[['c2h4',0.02],['o2',0.0002]],'C₂H₄ (+ trace O₂)'],
  ['h2cl2','H₂ + Cl₂ explosion','gasjar',[['h2',0.004],['cl2',0.004]],'needs UV or a spark'],
  ['h2o2burn','H₂ + O₂ explosion','gasjar',[['h2',0.004],['o2',0.002]],'needs a spark'],
  ['ch4cl2','Chlorinating methane','gasjar',[['ch4',0.004],['cl2',0.004]],'needs UV'],
  ['n2o2','Lightning (N₂ + O₂)','gasjar',[['n2',0.008],['o2',0.002]],'spark it several times'],
  ['thermite','Thermite','crucible',[['fe2o3',4],['al',1.4],['mg',0.05]],'Mg fuse included'],
  ['fes','Iron + sulfur','crucible',[['fe',1.4],['sulfur',0.8]],'heat it'],
  ['kclo3-cat','KClO₃ + MnO₂','boilingtube',[['kclo3',1.2],['mno2',0.2]],'compare without MnO₂'],
  ['dichromate','Dichromate volcano','crucible',[['nh4cr',2]],'heat to start'],
  ['ferment','Fermentation','conical',[['water',100],['glucose',5],['yeast',1]],'keep at ~35 °C'],
  ['nitration','Nitrating benzene','rbf',[['h2so4conc',10],['hno3conc',8],['benzene',6]],'keep below 55 °C'],
  ['glycerol','KMnO₄ + glycerol','crucible',[['kmno4s',3],['glycerol',1]],'wait…'],
  ['cuhno3c','Cu + conc. HNO₃','boilingtube',[['cu',0.3],['hno3conc',4]],'brown gas'],
  ['ali3','Al + I₂ (+ water)','crucible',[['al',0.3],['iodine',2]],'add a drop of water'],
  ['margarine','Making margarine','autoclave',[['vegoil',10],['h2',0.04]],'oil + H₂'],
  ['_kno3','KNO₃ solubility','beaker',[['water',50],['kno3s',40]],'warm until it all dissolves, then cool'],
  ['_recr','Recrystallising benzoic acid','beaker',[['water',50],['benzoic',1]],'dissolve hot, crystals on cooling'],
  ['_gold','Golden rain (PbI₂)','boilingtube',[['water',20],['pbno3s',0.04],['kis',0.04]],'heat to dissolve, then cool'],
  ['_cl2','Making chlorine','boilingtube',[['mno2',1],['hclconc',5]],'warm it to about 50 °C'],
  ['_prus','Prussian blue (Fe³⁺ test)','testtube',[['fecl3',2],['k4fecn6',2]],'instant'],
  ['_cold','Cold pack','beaker',[['water',50],['nh4no3',20]],'watch the temperature'],
  ['_azo','Azo dye','boilingtube',[['phenylamine',0.5],['hclconc',2],['water',5]],'cool below 10 °C, add NaNO₂, then alkaline phenol']];

function vesselFor(kind){const cur=sel();if(cur&&isContainer(cur)&&cur.type===kind&&!(cur.contents||[]).length)return cur;
  return Lab.add(kind,null,it=>{if(kind==='conical'||kind==='beaker')it.variant='250';if('lid' in it.state)it.state.lid=false;});}
function loadRecipe(r){const [id,name,kind,adds]=r;const c=vesselFor(kind);
  adds.forEach(([chem,a])=>{if(CHEM[chem])X.pourChem(c,chem,a);});selId=c.id;commit();renderAll();showCond(true);
  toast(`${name}: reactants loaded. Now set the conditions.`);}

function cardFor(sp,it){const q=reqs(sp,it),ok=q.every(x=>x.ok);let st,cls,bar='';
  if(sp.eqm){const t=eqTarget(sp,it),pk=Object.keys(sp.p)[0],y=t.y0?.[pk]??0,ye=t.yEq?.[pk]??0;
    const run=ok&&Math.abs(t.xi)>lim(it,t.xi>0?sp.r:sp.p)*0.002+1e-9;st=!ok?'Waiting':run?(t.xi>0?'Reacting →':'← Shifting back'):'At equilibrium';cls=!ok?'wait':run?'run':'done';
    bar=`<div class="cp-bar" title="${escH(CHEM[pk].f)} in the gas mixture"><i style="width:${(100*y).toFixed(1)}%"></i>${ok?`<b style="left:calc(${(100*ye).toFixed(1)}% - 1px)"></b>`:''}</div>
      <p class="cp-why">${escH(CHEM[pk].f)}: <b>${(100*y).toFixed(1)}%</b> of the gas now${ok?` · equilibrium here: <b>${(100*ye).toFixed(1)}%</b> (red line)`:''}</p>`;}
  else{const can=present(it,sp.r);st=!can?'Used up':ok?'Reacting':'Waiting';cls=!can?'done':ok?'run':'wait';}
  return `<div class="cp-rx ${cls}"><div class="hd"><b>${escH(sp.name)}</b><span class="st">${st}</span></div><div class="eqn">${escH(sp.eq)}</div>
    <div class="cp-req">${q.map(x=>`<span class="${x.ok?'y':'n'}">${x.ok?'✓':'✗'} ${escH(x.txt)}${x.now&&!x.ok?` (now ${escH(x.now)})`:''}</span>`).join('')||'<span class="y">✓ No special conditions</span>'}</div>${bar}
    ${sp.why?`<p class="cp-why">${escH(sp.why)}</p>`:''}</div>`;}
function rxList(it){return CR.filter(sp=>present(it,sp.r)||(sp.eqm&&present(it,sp.p))||(sp.need?.delay&&present(it,sp.r)))
  .filter((sp,i,a)=>!(sp.id==='kclo3'&&a.some(z=>z.id==='kclo3-cat'&&catOn(it,'mno2'))));}

function paint(force){if(!condTab)return;const it=sel(),c0=it&&isContainer(it)?it:null;
  const key=c0?c0.id:'none';
  if(force||paneFor!==key){paneFor=key;pane.innerHTML=c0?controls(c0):`<div class="cp-empty"><b>Select a vessel on the bench</b><br>(flask, test tube, crucible, gas jar or the autoclave) to set its conditions.</div>`+recipes();bindRanges();}
  live(c0);}
function controls(it){const c=condOf(it),L=limits(it);if(c.T<L.T[0]||c.T>L.T[1])c.T=Math.max(L.T[0],Math.min(L.T[1],c.T));if(c.P<L.P[0]||c.P>L.P[1])c.P=Math.max(L.P[0],Math.min(L.P[1],c.P));
  const pfix=L.P[0]===L.P[1];
  return `<div class="cp-v"><span class="ic">${ICON[it.type]||'⚗️'}</span><div><b>${escH(nameOf(it))}</b><small>${escH(L.kind)} · up to ${L.T[1]} °C${pfix?'':', '+fmtP(L.P[1])}</small></div></div>
  <div class="cp-sec"><h4>Control <span id="cpTnow"></span></h4>
    <button class="cp-sw" id="cpOn" aria-pressed="${!!c.on}" type="button"><span>Hold temperature${pfix?'':' & pressure'} (sealed)</span><i></i></button>
    <div class="cp-dial cp-t ${c.on?'':'off'}"><div class="row"><span class="lab">Temperature</span><span class="val" id="cpTv">${fmtT(c.T)}</span></div>
      <input type="range" id="cpT" min="${L.T[0]}" max="${L.T[1]}" step="5" value="${c.T}" aria-label="Temperature setpoint" ${c.on?'':'disabled'}>
      <div class="lim"><span>${L.T[0]} °C</span><span class="now" id="cpTn"></span><span>${L.T[1]} °C</span></div></div>
    ${pfix?`<p class="cp-note">Open porcelain can't be pressurised: it stays at 1 atm. Use the autoclave for high pressure.</p>`:
    `<div class="cp-dial cp-p ${c.on?'':'off'}"><div class="row"><span class="lab">Pressure</span><span class="val" id="cpPv">${fmtP(c.P)}</span></div>
      <input type="range" id="cpP" min="0" max="1000" step="1" value="${pinv(c.P,L.P[0],L.P[1])}" aria-label="Pressure" ${c.on?'':'disabled'}>
      <div class="lim"><span>${fmtP(L.P[0])}</span><span>${fmtP(L.P[1])}</span></div></div>
      ${it.type!=='autoclave'?`<p class="cp-note">Glassware can only take about 2 atm. For industrial pressures, use the autoclave (Equipment → Heating).</p>`:''}`}
    ${c.on?'':`<p class="cp-note">Off: the vessel is open to the air at 1 atm, and its temperature comes from your Bunsen burner, water bath or hot plate.</p>`}</div>
  <div class="cp-sec"><h4>Catalyst bed</h4><div class="cp-cats">
    <button class="cp-cat" data-cat="" aria-pressed="${!c.cat}" type="button"><span class="dot" style="background:transparent"></span>None</button>
    ${CATPICK.map(k=>`<button class="cp-cat" data-cat="${k}" aria-pressed="${c.cat===k}" type="button"><span class="dot" style="background:${CATCOL[k]}"></span>${escH(CAT[k][0])}</button>`).join('')}</div>
    <p class="cp-note" id="cpInCat"></p></div>
  <div class="cp-sec"><h4>Energy to start a reaction</h4><div class="cp-row">
    <button class="cp-btn" id="cpUV" aria-pressed="${!!c.uv}" type="button">☀︎ UV lamp</button><button class="cp-btn spark" id="cpSpark" type="button">⚡ Spark</button></div></div>
  <div class="cp-sec"><h4>What can react in here</h4><div id="cpRx"></div></div>${recipes()}`;}
function recipes(){return `<div class="cp-sec"><h4>Try a real reaction</h4><p class="cp-note">Loads the reactants only. Finding the right conditions is up to you.</p>
  <div class="cp-rec">${RECIPES.map((r,i)=>`<button type="button" data-rec="${i}">${escH(r[1])}<small>${escH(r[4])}</small></button>`).join('')}</div></div>`;}
function live(it){if(!it)return;const c=condOf(it),T=TT(it);
  const tn=$('#cpTn');if(tn)tn.textContent=`now ${fmtT(T)}`;const tn2=$('#cpTnow');if(tn2)tn2.textContent=`${fmtT(T)} · ${fmtP(effP(it))}`;
  const inC=$('#cpInCat');if(inC){const k=Object.keys(CAT).filter(k=>k!=='yeast'&&k!=='h2so4'&&CAT[k][1].some(id=>has(it,id)));inC.textContent=k.length?`Also in the vessel: ${k.map(z=>CAT[z][0]).join(', ')}`:'';}
  const box=$('#cpRx');if(box){const L=rxList(it);const h=L.length?L.map(sp=>cardFor(sp,it)).join(''):`<div class="cp-empty">Nothing in here needs special conditions yet.<br>Add reactants, or load one of the reactions below.</div>`;if(box.dataset.h!==h){box.innerHTML=h;box.dataset.h=h;}}}
function bindRanges(){const it=sel();if(!it)return;const c=condOf(it),L=limits(it);
  const t=$('#cpT');if(t)t.oninput=()=>{c.T=+t.value;$('#cpTv').textContent=fmtT(c.T);};
  const p=$('#cpP');if(p)p.oninput=()=>{{const v=pmap(+p.value,L.P[0],L.P[1]);c.P=v>=100?Math.round(v/10)*10:v>=10?Math.round(v):v>=1?Math.round(v*10)/10:Math.round(v*100)/100;}$('#cpPv').textContent=fmtP(c.P);renderStage();};
  [t,p].forEach(x=>x&&(x.onchange=()=>{commit();renderStage();}));}
pane.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rec!=null){loadRecipe(RECIPES[+b.dataset.rec]);return;}
  const it=sel();if(!it||!isContainer(it))return;const c=condOf(it);
  if(b.id==='cpOn'){c.on=!c.on;if(c.on&&Math.abs(c.T-20)<1)c.T=Math.round(TT(it)/5)*5;if(!c.on){c.P=1;}toast(c.on?'Sealed: temperature and pressure are now held at the setpoints.':'Control off: the vessel is open to the air.');}
  else if(b.dataset.cat!=null){c.cat=b.dataset.cat||null;if(c.cat)toast(`${CAT[c.cat][0]} catalyst bed fitted.`);}
  else if(b.id==='cpUV'){c.uv=!c.uv;}
  else if(b.id==='cpSpark'){it.state.spark=now()+1600;fxSpark(it);X.react(it,0.05);}
  commit();renderStage();paint(true);});
setInterval(()=>{if(condTab){const ae=document.activeElement;if(ae&&ae.type==='range'&&pane.contains(ae)){live(sel());return;}paint();}},350);

/* ---------------- effects for the drawing layer (fx.js picks these up) ---------------- */
function fxSpark(it){(window.LabFX?.spark||(()=>{}))(it);}
fxHook.push((it,sp,x)=>{if(sp.fx&&window.LabFX)window.LabFX.burst(it,sp.fx);});
window.LabCond={CR,reqs,allOk,condOf,effP,catOn,CAT,limits,uvOn,sparkOn};

}catch(e){console.error('Conditions extension failed',e);}
})();
