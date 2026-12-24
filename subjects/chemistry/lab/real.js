/* =====================================================================
   REAL LAB BEHAVIOUR
   1. Solubility: every soluble solid dissolves at a real rate, only up
      to its real solubility at the current temperature (g per 100 g
      water, 0–100 °C). Excess stays as solid; a solution that cools or
      evaporates past saturation grows crystals; sparingly soluble salts
      (PbI₂, PbCl₂, Ag₂SO₄ …) precipitate and re-dissolve with temperature.
      Heat of solution is taken in or given out as it dissolves.
   2. More solid reagents (KNO₃, KI, K₂Cr₂O₇, FeSO₄, Pb(NO₃)₂, AgNO₃ …)
      and more real reactions (redox, amphoteric metals, chlorine
      preparation, hexacyanoferrates, lead chemistry, azo dyes …).
   Loaded after cond.js; the tick in ext.js calls LabSol.step().
   ===================================================================== */
(function(){'use strict';
try{
const X=window.LabX,CHEM=X.CHEM,ION=X.ION,RX=X.RX,R=o=>RX.push(o);
const now=()=>Date.now();
const has=(it,id,min=1e-9)=>(it.contents||[]).some(e=>(e.c===id||CHEM[e.c]?.is===id)&&e.a>min);

/* ---------- new ions ---------- */
Object.assign(ION,{
  FeCN64:{n:'[Fe(CN)₆]⁴⁻',ab:{neg:4},M:211.9,col:'#ece08c',tm:4},
  FeCN63:{n:'[Fe(CN)₆]³⁻',ab:{neg:3},M:211.9,col:'#e3a92a',tm:40},
  diazo:{n:'C₆H₅N₂⁺',ab:{pos:1},M:105.1},
  ClO3:{n:'ClO₃⁻',ab:{neg:1},M:83.5},
  Ni2:{n:'Ni²⁺',ab:{pos:2},M:58.7,col:'#5fbf6a',tm:6}});

/* ---------- new solid reagents (jars) ---------- */
const sj=(id,n,f,M,col,ion,o,note,look)=>ch(id,{n,f,st:'s',cat:'as',M,col,ion,haz:o.haz||['L'],...o,note,look});
sj('kno3s','Potassium nitrate','KNO₃',101.1,'#f6f6f4',{K:1,NO3:1},{haz:['O']},'Solubility rises steeply with temperature (13 g at 0 °C, 246 g at 100 °C per 100 g water): the classic solubility-curve salt. Dissolving it is endothermic. Heated strongly it melts and gives off oxygen.','white crystals');
sj('kis','Potassium iodide','KI',166,'#f6f6f4',{K:1,I:1},{},'Very soluble. Dissolving it cools the water. Iodine is much more soluble in KI solution than in water (forms I₃⁻).','white crystals');
sj('k2cr2o7s','Potassium dichromate(VI)','K₂Cr₂O₇',294.2,'#e2611a',{K:2,Cr2O7:1},{haz:['T','O','E'],acol:'#f08a24'},'Orange oxidising agent. Acidified, it turns green when it oxidises alcohols, Fe²⁺ or SO₂.','orange crystals');
sj('feso4s','Iron(II) sulfate crystals','FeSO₄·7H₂O',278,'#9fd6a8',{Fe2:1,SO4:1},{haz:['H']},'Pale green crystals. In air the solution slowly turns yellow-brown as Fe²⁺ is oxidised to Fe³⁺.','pale green crystals');
sj('znso4s','Zinc sulfate crystals','ZnSO₄·7H₂O',287.6,'#f6f6f4',{Zn2:1,SO4:1},{haz:['H']},'White, very soluble.','white crystals');
sj('mgso4s','Magnesium sulfate (Epsom salts)','MgSO₄·7H₂O',246.5,'#f6f6f4',{Mg2:1,SO4:1},{},'Soluble Group 2 sulfate (solubility falls down the group: BaSO₄ is insoluble).','white crystals');
sj('na2so4s','Sodium sulfate','Na₂SO₄',142,'#f6f6f4',{Na:2,SO4:1},{},'Odd solubility curve: rises to a maximum at 32 °C, then falls slightly.','white powder');
sj('pbno3s','Lead(II) nitrate','Pb(NO₃)₂',331.2,'#f6f6f4',{Pb2:1,NO3:2},{haz:['T','O','E']},'Soluble lead salt (toxic). With KI: yellow PbI₂ that dissolves in hot water and comes back as glittering "golden rain" on cooling. Heated: crackles, brown NO₂, yellow PbO.','white crystals');
sj('agno3s','Silver nitrate','AgNO₃',169.9,'#f6f6f4',{Ag:1,NO3:1},{haz:['C','O','E']},'Very soluble. Stains skin black. Heated strongly it gives silver, NO₂ and oxygen.','colourless crystals');
sj('cucl2s','Copper(II) chloride crystals','CuCl₂·2H₂O',170.5,'#3fa58c',{Cu2:1,Cl:2},{haz:['H','E'],acol:'#36a29b'},'Concentrated solutions are green ([CuCl₄]²⁻ and Cu²⁺ together); dilute ones are blue.','blue-green crystals');
sj('cocl2s','Cobalt(II) chloride crystals','CoCl₂·6H₂O',237.9,'#c0395f',{Co2:1,Cl:2},{haz:['T','H']},'Pink crystals and pink solution; turns blue with concentrated HCl or when the water is driven off (test for water).','pink-red crystals');
sj('nh42so4s','Ammonium sulfate','(NH₄)₂SO₄',132.1,'#f6f6f4',{NH4:2,SO4:1},{},'Fertiliser. Warmed with NaOH it gives ammonia (turns damp red litmus blue).','white crystals');
sj('kohs','Potassium hydroxide pellets','KOH',56.1,'#f6f6f4',{K:1,OH:1},{haz:['C']},'Dissolving it is very exothermic.','white pellets');
sj('thios','Sodium thiosulfate crystals','Na₂S₂O₃·5H₂O',248.2,'#f6f6f4',{Na:2,S2O3:1},{},'Dissolving it is strongly endothermic (the solution goes cold).','colourless crystals');
sj('kscns','Potassium thiocyanate','KSCN',97.2,'#f6f6f4',{K:1,SCN:1},{haz:['H']},'With Fe³⁺: blood-red [Fe(SCN)]²⁺.','colourless crystals');
sj('nicl2s','Nickel(II) chloride crystals','NiCl₂·6H₂O',237.7,'#4fae5c',{Ni2:1,Cl:2},{haz:['T','H']},'Green crystals and green solution.','green crystals');
sj('urea','Urea','CO(NH₂)₂',60.1,'#f6f6f4',null,{},'Very soluble; dissolving it is endothermic (used in instant cold packs).','white crystals');
sj('saltac','2-hydroxybenzoic acid (salicylic acid)','C₇H₆O₃',138.1,'#f6f6f4',null,{haz:['H']},'Barely soluble in cold water, much more in hot: recrystallise it from hot water. Gives a purple colour with FeCl₃ (phenol group).','white needles');
sj('naphthalene','Naphthalene','C₁₀H₈',128.2,'#f6f6f4',null,{haz:['F','H']},'Insoluble in water. Melts at 80 °C (use it to plot a cooling curve).','white flakes');
/* products */
const pp=(id,n,f,M,col,look,o={})=>ch(id,{n,f,st:'s',cat:'_p',M,col,haz:['L'],look,ppt:1,...o});
pp('pbi2','Lead(II) iodide','PbI₂',461,'#f2c418','bright yellow precipitate',{ion:{Pb2:1,I:2},cw:3});
pp('pbcl2','Lead(II) chloride','PbCl₂',278.1,'#f6f6f4','white precipitate',{ion:{Pb2:1,Cl:2}});
pp('pbso4','Lead(II) sulfate','PbSO₄',303.3,'#f6f6f4','white precipitate',{ion:{Pb2:1,SO4:1}});
pp('pbco3','Lead(II) carbonate','PbCO₃',267.2,'#f6f6f4','white precipitate',{ion:{Pb2:1,CO3:1}});
pp('ag2so4','Silver sulfate','Ag₂SO₄',311.8,'#f6f6f4','white crystals',{ion:{Ag:2,SO4:1}});
pp('ag2co3','Silver carbonate','Ag₂CO₃',275.7,'#efe6b0','pale yellow precipitate',{ion:{Ag:2,CO3:1}});
pp('caf2','Calcium fluoride','CaF₂',78.1,'#f6f6f4','white precipitate',{ion:{Ca2:1,F:2}});
pp('pbo','Lead(II) oxide','PbO',223.2,'#e9c13a','yellow solid',{ppt:0});
pp('kno2s','Potassium nitrite','KNO₂',85.1,'#f6f2df','pale yellow solid',{ppt:0,ion:{K:1,NO2:1}});
pp('prussian','Prussian blue','Fe₄[Fe(CN)₆]₃',859,'#1c3a8f','deep blue precipitate',{cw:15});
pp('turnbull','Turnbull’s blue','Fe₃[Fe(CN)₆]₂',591,'#1a3484','dark blue precipitate',{cw:15});
pp('fe2fecn6','Iron(II) hexacyanoferrate(II)','Fe₂[Fe(CN)₆]',323.6,'#cfe0f2','pale blue-white precipitate');
pp('cufecn6','Copper(II) hexacyanoferrate(II)','Cu₂[Fe(CN)₆]',339,'#7a2e1c','red-brown precipitate',{cw:6});
pp('azodye','4-hydroxyazobenzene (azo dye)','C₆H₅N=NC₆H₄OH',198.2,'#f07a12','bright orange precipitate',{cw:4});
pp('nidmg','Nickel dimethylglyoximate','Ni(dmg)₂',288.9,'#e0364c','strawberry-red precipitate',{cw:4});
/* solutions */
const sol=(id,n,f,conc,col,ion,o,note,look)=>ch(id,{n,f,st:'aq',conc,cat:'reag',col,ion,haz:o.haz||['L'],...o,note,look:look||'solution'});
sol('k4fecn6','Potassium hexacyanoferrate(II)','K₄[Fe(CN)₆]',0.1,'#f1e9a8',{K:4,FeCN64:1},{ab:{pos:0.4}},'Fe³⁺ gives a deep Prussian blue precipitate; Cu²⁺ a red-brown one; Fe²⁺ a pale blue-white one.','pale yellow solution');
sol('k3fecn6','Potassium hexacyanoferrate(III)','K₃[Fe(CN)₆]',0.1,'#e9b43a',{K:3,FeCN63:1},{ab:{pos:0.3}},'Fe²⁺ gives a dark Turnbull’s blue precipitate; Fe³⁺ only a brown solution.','yellow-orange solution');
sol('dmg','Dimethylglyoxime (in ethanol)','DMG',0.1,'#f2f2ee',null,{haz:['F']},'Ni²⁺ in slightly alkaline (ammonia) solution: strawberry-red precipitate.','colourless solution');
ch('phenylamine',{n:'Phenylamine (aniline)',f:'C₆H₅NH₂',st:'l',cat:'beyond',M:93.1,dens:1.02,bp:184,col:'#f3e3b4',haz:['T'],look:'pale yellow oily liquid',
  note:'Below 10 °C with NaNO₂ and HCl it forms a benzenediazonium salt; added to alkaline phenol this gives an orange azo dye. Above 10 °C the diazonium salt decomposes (N₂ bubbles).'});
CHEM_CATS.push(['qa','Qualitative analysis reagents']);
['k4fecn6','k3fecn6','dmg','kscns'].forEach(k=>CHEM[k].cat='qa');

/* ion maps for earlier solids that dissolve */
const IM={nh4cr:{NH4:2,Cr2O7:1},kcls:{K:1,Cl:1},k2co3s:{K:2,CO3:1},fecl3s:{Fe3:1,Cl:3},kclo3:{K:1,ClO3:1},iodine:{I2:1},pbbr2:{Pb2:1,Br:2},nano2s:{Na:1,NO2:1}};
for(const k in IM)if(CHEM[k])CHEM[k].ion=IM[k];

/* ---------- solubility data: g of the solid per 100 g water at 0, 20, 40, 60, 80, 100 °C ----------
   (hydrated salts: grams of the hydrate). Sources: standard solubility tables (CRC Handbook). */
const S={
  nacls:[35.7,35.9,36.4,37.1,38,39.2], cuso4p:[22.4,32.4,44.6,62.6,86,118], cuso4a:[14.3,20.7,28.5,40,55,75.4],
  na2co3s:[7,21.5,48.5,46,43.9,45.5], nahco3:[6.9,9.6,12.7,16.4,19.7,23.6], naohs:[42,109,129,174,313,347],
  nh4cls:[29.4,37.2,45.8,55.3,65.6,77.3], kmno4s:[2.8,6.4,12.6,22.1,30,35], nabrs:[80.2,90.8,105.8,116,118,121],
  nais:[159,178,205,257,295,302], mgno3s:[62,69.5,79,85,91,100], bano3s:[4.95,9.02,14.1,20.4,27.2,34.4],
  nano3s:[73,88,104,124,148,180], nh4no3:[118,192,297,421,580,871], cacl2s:[59.5,74.5,128,137,147,159],
  nano2s:[71.4,84.5,98.4,116,133,160], kcls:[28,34.2,40.1,45.8,51.3,56.3], k2co3s:[105,111,117,127,140,156],
  fecl3s:[74.4,91.8,150,300,500,535], nh4cr:[18.2,35.6,58.5,86,115,156], kclo3:[3.3,7.3,13.9,23.8,37.6,56.3],
  iodine:[0.014,0.029,0.056,0.1,0.2,0.45], pbbr2:[0.45,0.97,1.53,2.36,3.34,4.75],
  kno3s:[13.3,31.6,63.9,110,169,246], kis:[128,144,162,176,192,206], k2cr2o7s:[4.7,12.3,26.3,45.6,73,102],
  feso4s:[28.5,48.5,73.5,100,80,57], znso4s:[74,96,125,134,126,108], mgso4s:[45,69,91,112,114,103],
  na2so4s:[4.9,19.5,48.8,45.3,43.7,42.5], pbno3s:[37.5,54.3,72.1,91.6,111,133], agno3s:[122,216,311,440,585,733],
  cucl2s:[87,93,103,114,125,140], cocl2s:[80,97,127,172,179,194], nh42so4s:[70.6,75.4,81,88,95.3,103],
  kohs:[97,112,134,154,178,178], thios:[82,110,160,323,370,390], kscns:[177,217,265,310,360,400], nicl2s:[95,113,135,158,170,180],
  /* sparingly soluble: these also precipitate from solution, and some come back when heated */
  pbi2:[0.044,0.068,0.12,0.19,0.3,0.41], pbcl2:[0.67,0.99,1.45,1.98,2.62,3.34], pbso4:[0.003,0.0044,0.0056,0.0065,0.0075,0.0085],
  pbco3:[0.0001,0.0001,0.0001,0.0001,0.0001,0.0001], ag2so4:[0.57,0.8,0.98,1.15,1.3,1.41], ag2co3:[0.0032,0.0032,0.0035,0.004,0.0045,0.005],
  caf2:[0.0016,0.0016,0.0017,0.0018,0.0019,0.002], kno2s:[279,306,329,348,376,410],
  /* molecular solids: dissolve as molecules */
  glucose:[54,91,162,215,260,300], sucrose:[179,201,238,287,362,487], urea:[67,108,167,251,400,733],
  benzoic:[0.17,0.29,0.56,1.2,2.7,5.9], benzoicimp:[0.17,0.29,0.56,1.2,2.7,5.9], aspirin:[0.15,0.3,0.6,1.2,2.5,5],
  saltac:[0.12,0.2,0.4,0.9,2.2,7.5], soap:[0.1,0.3,1,4,8,12]};
/* heat of solution, kJ per mol dissolved (+ = takes in heat, the water cools) */
const DH={naohs:-44.5,nh4cls:14.8,cuso4a:-66.5,cuso4p:11.5,nacls:3.9,na2co3s:-26.7,nahco3:16.7,nh4no3:25.7,cacl2s:-82.8,kmno4s:43.6,
  glucose:11,sucrose:5.4,nabrs:-0.6,nais:-7.5,kno3s:34.9,kis:20.3,k2cr2o7s:69,feso4s:12,znso4s:17.8,mgso4s:16.1,na2so4s:-2.4,pbno3s:37.7,
  agno3s:22.6,cocl2s:8,nh42so4s:6.6,urea:15.4,kohs:-57.6,thios:47.4,kscns:24.2,kcls:17.2,k2co3s:-30,fecl3s:-150,kclo3:41.4,nh4cr:50,nano3s:20.5,mgno3s:-90,bano3s:40.4,nano2s:13.9};
/* faster as powder, slower as big crystals */
const RATE={cuso4p:0.45,kmno4s:0.5,naohs:0.6,kohs:0.6,caco3:1,feso4s:0.6,znso4s:0.6,mgso4s:0.6,cocl2s:0.6,nicl2s:0.6,cucl2s:0.6,thios:0.6,sucrose:0.7,
  benzoic:0.8,saltac:0.8,aspirin:0.8,iodine:0.4,nacls:1.2,glucose:1.2,urea:1.2};
const NOCRYS=new Set(['cuso4a','naohs','kohs','cacl2s','fecl3s','nh4cr','k2co3s','nh4no3','kscns','iodine','agno3s','pbbr2']); /* these do not grow back as crystals from solution here */
const sAt=(id,T)=>{const a=S[id],t=Math.max(0,Math.min(100,T)),i=Math.min(4,Math.floor(t/20)),f=(t-i*20)/20;return a[i]+(a[i+1]-a[i])*f;};

/* the engine owns these now: stop the old instant dissolving */
const IONIC=[],MOLEC=[];
for(const id in S){const C=CHEM[id];if(!C)continue;C.sol=0;C.solE=1;if(C.ion)IONIC.push(id);else MOLEC.push(id);}
/* a dissolved twin for each molecular solid: travels with the liquid, never shows as solid, and counts as the same substance */
for(const id of MOLEC){const C=CHEM[id];ch(id+'_d',{...C,id:id+'_d',cat:'_p',sol:1,solE:0,is:id,n:C.n+' (dissolved)'});}

/* CaO slakes to Ca(OH)₂, which is only slightly soluble (lime water) */
CHEM.cao.sol=0;
R({id:'slake',r:{cao:1},p:{caoh2p:1},dh:-65,when:E=>E.A.Vaq>0.2,rate:E=>0.5*E.n('cao',{solid:true})+1e-7,solid:['cao'],
  obs:'The quicklime hisses and gets hot as it reacts with water (slaking): calcium hydroxide, which only slightly dissolves.'});
/* Ca(OH)₂ / Sr(OH)₂ dissolve back up to the same limit the precipitation rule leaves */
const PPTS={caoh2p:[0.02,74.1,{Ca2:1,OH:2}],sroh2p:[0.06,121.6,{Sr2:1,OH:2}],caso4:[0.015,136.1,{Ca2:1,SO4:1}],mgco3:[0.004,84.3,{Mg2:1,CO3:1}]};

/* ---------- the engine, called every tick for each container ---------- */
const warned=new WeakMap(),lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
function say(it,key,msg){const w=warned.get(it)||{};if(now()-(w[key]||0)<15000)return;w[key]=now();warned.set(it,w);X.note(it,msg);}
const NOTSOLVENT=['h2so4conc','hno3conc','kohethanol'];
function step(c,dt){if(!(dt>0))return;const A=X.analyse(c),Vw=A.Vaq-(c.contents||[]).reduce((s,e)=>s+(NOTSOLVENT.includes(e.c)?e.a:0),0),T=c.state.temp??20,cs=c.contents;if(!cs)return;
  const kT=(1+Math.max(0,T-20)/25)*(c.state.cond?.stir?3:1);let changed=false;
  /* no water: dissolved molecules come out as solid */
  if(Vw<0.02){for(const e of cs){const C=CHEM[e.c];if(C&&C.is&&C.st==='s'&&e.a>0){const s=cs.find(z=>z.c===C.is);if(s)s.a+=e.a;else cs.push({c:C.is,a:e.a});e.a=0;changed=true;}}
    if(changed)X.cleanup(c);return;}
  const L=()=>X.loose(c);
  for(const id of IONIC){const C=CHEM[id],ions=C.ion,M=C.M;
    const solid=cs.find(e=>e.c===id&&e.a>1e-9);
    if(!solid&&(NOCRYS.has(id)||Object.keys(ions).some(k=>!(X.amt(c,k)>1e-9))))continue;
    let D=Infinity;for(const k in ions)D=Math.min(D,X.amt(c,k)/ions[k]);
    let Smol=sAt(id,T)*Vw/100/M;
    if(id==='iodine')Smol+=X.amt(c,'I')*0.9;                     /* I₂ + I⁻ ⇌ I₃⁻ */
    const sparing=S[id][1]<1.5;
    if(solid&&D<Smol*0.999){
      const left=solid.a/M,room=Smol-D;let dm=Math.min(left,room)*(1-Math.exp(-0.32*kT*(RATE[id]||1)*dt));
      if(left-dm<1e-7||left<2e-6)dm=Math.min(left,room);if(!(dm>0))continue;
      solid.a-=dm*M;const l=L();for(const k in ions)l.ions[k]=(l.ions[k]||0)+dm*ions[k];l.m=(l.m||0)+dm*M;
      if(DH[id])X.addHeat(c,-DH[id]*1000*dm);changed=true;
      if(solid.a<1e-7&&!sparing)say(c,'d'+id,`The ${lc(C.n)} has all dissolved.`);
      else if(D+dm>=Smol*0.995&&solid.a>0.01)say(c,'s'+id,`The solution is saturated: no more ${lc(C.n)} will dissolve at ${Math.round(T)} °C. Warm it, or add more water.`);}
    else if(!NOCRYS.has(id)&&D>Smol*1.02+1e-7){
      const dm=(D-Smol)*(1-Math.exp(-(sparing?4:0.3)*dt));if(!(dm>1e-9))continue;
      for(const k in ions)X.take(c,k,dm*ions[k]);const l=X.loose(c);l.m=(l.m||0)-dm*M;
      const s=cs.find(e=>e.c===id);if(s)s.a+=dm*M;else cs.push({c:id,a:dm*M});
      if(DH[id])X.addHeat(c,DH[id]*1000*dm);changed=true;
      if(!sparing)say(c,'c'+id,`Crystals of ${lc(C.n)} start to form: the solution has become supersaturated.`);}}
  for(const id in PPTS){const [solM,M,ions]=PPTS[id],solid=cs.find(e=>e.c===id&&e.a>1e-9);if(!solid)continue;
    let D=Infinity;for(const k in ions)D=Math.min(D,X.amt(c,k)/ions[k]);if(!isFinite(D))D=0;
    const cap=solM*Vw/1000;if(D<cap*0.98){const dm=Math.min(solid.a/M,cap-D)*(1-Math.exp(-0.3*kT*dt));if(dm>1e-10){solid.a-=dm*M;const l=X.loose(c);for(const k in ions)l.ions[k]=(l.ions[k]||0)+dm*ions[k];l.m=(l.m||0)+dm*M;changed=true;}}}
  for(const id of MOLEC){const C=CHEM[id],M=C.M,solid=cs.find(e=>e.c===id&&e.a>1e-9),tw=cs.find(e=>e.c===id+'_d');
    const D=tw?tw.a/M:0,Smol=sAt(id,T)*Vw/100/M;
    if(solid&&D<Smol*0.999){const left=solid.a/M,room=Smol-D;let dm=Math.min(left,room)*(1-Math.exp(-0.3*kT*(RATE[id]||1)*dt));
      if(left-dm<1e-7)dm=Math.min(left,room);if(!(dm>0))continue;
      solid.a-=dm*M;if(tw)tw.a+=dm*M;else cs.push({c:id+'_d',a:dm*M});if(DH[id])X.addHeat(c,-DH[id]*1000*dm);changed=true;
      if(solid.a<1e-7)say(c,'d'+id,`The ${lc(C.n)} has all dissolved.`);
      else if(D+dm>=Smol*0.995&&solid.a>0.01)say(c,'s'+id,`Saturated: no more ${lc(C.n)} dissolves at ${Math.round(T)} °C.`);}
    else if(tw&&D>Smol*1.02){const dm=(D-Smol)*(1-Math.exp(-0.3*dt));tw.a-=dm*M;const s=cs.find(e=>e.c===id);if(s)s.a+=dm*M;else cs.push({c:id,a:dm*M});
      if(DH[id])X.addHeat(c,DH[id]*1000*dm);changed=true;say(c,'c'+id,`Crystals of ${lc(C.n)} form as the solution cools or evaporates.`);}}
  if(changed)X.cleanup(c);}
window.LabSol={step,S,sAt,DH};

/* ---------- more real reactions ---------- */
const wet=E=>E.A.Vaq>0.2,cc=(E,q)=>E.c(q),V=E=>E.V;
const Tf=E=>Math.pow(2,((E.T??20)-20)/10);
/* redox in solution */
R({id:'fe3-i',r:{Fe3:2,I:2},p:{Fe2:2,I2:1},dh:-10,when:wet,rate:E=>4*cc(E,'Fe3')*cc(E,'I')*V(E)*Tf(E)+1e-9,
  obs:'The solution turns brown: Fe³⁺ oxidises iodide ions to iodine.',eq:'2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂'});
R({id:'cl2-fe2',r:{Cl2:1,Fe2:2},p:{Fe3:2,Cl:2},dh:-150,when:wet,rate:E=>20*cc(E,'Cl2')*cc(E,'Fe2')*V(E)+1e-9,
  obs:'The pale green solution turns yellow-brown: chlorine oxidises Fe²⁺ to Fe³⁺.',eq:'Cl₂ + 2Fe²⁺ → 2Cl⁻ + 2Fe³⁺'});
R({id:'br2-fe2',r:{Br2:1,Fe2:2},p:{Fe3:2,Br:2},dh:-60,when:wet,rate:E=>8*cc(E,'Br2')*cc(E,'Fe2')*V(E)+1e-9,
  obs:'The orange bromine colour fades and the solution turns yellow-brown (Fe³⁺).',eq:'Br₂ + 2Fe²⁺ → 2Br⁻ + 2Fe³⁺'});
R({id:'h2o2-fe2',r:{h2o2:1,Fe2:2,H:2},p:{Fe3:2,water:2},dh:-200,when:wet,rate:E=>3*cc(E,'h2o2')*cc(E,'Fe2')*V(E)*Tf(E)+1e-9,
  obs:'Hydrogen peroxide oxidises the pale green Fe²⁺ to yellow-brown Fe³⁺.',eq:'H₂O₂ + 2Fe²⁺ + 2H⁺ → 2Fe³⁺ + 2H₂O'});
R({id:'cu-fe3',r:{cu:1,Fe3:2},p:{Cu2:1,Fe2:2},dh:-80,when:wet,rate:E=>0.03*cc(E,'Fe3')*Math.min(1,E.n('cu')*40)*Tf(E)+1e-10,solid:['cu'],
  obs:'The copper is slowly eaten away (this is how circuit boards are etched); the solution turns green-blue.',eq:'Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺'});
R({id:'fe-fe3',r:{fe:1,Fe3:2},p:{Fe2:3},dh:-100,when:wet,rate:E=>0.03*cc(E,'Fe3')*Math.min(1,E.n('fe')*40)*Tf(E)+1e-10,solid:['fe'],
  obs:'The yellow-brown Fe³⁺ turns pale green Fe²⁺ as the iron reduces it.',eq:'Fe + 2Fe³⁺ → 3Fe²⁺'});
R({id:'zn-pb',r:{zn:1,Pb2:1},p:{pbmetal:1,Zn2:1},dh:-90,when:wet,rate:E=>0.02*cc(E,'Pb2')*Math.min(1,E.n('zn')*40)*Tf(E)+1e-10,solid:['zn'],
  obs:'Shiny grey crystals of lead grow on the zinc (a "lead tree").',eq:'Zn + Pb²⁺ → Zn²⁺ + Pb'});
/* amphoteric metals in hot alkali */
R({id:'zn-oh',r:{zn:1,OH:2},strong:['OH'],p:{ZnOH4:1,h2:1},dh:-50,when:E=>wet(E)&&E.T>40&&cc(E,'OH')>0.5,rate:E=>0.0002*cc(E,'OH')*Math.min(1,E.n('zn')*20)*Tf(E),solid:['zn'],
  obs:'Zinc slowly fizzes in hot sodium hydroxide: hydrogen, and colourless zincate ions (zinc is amphoteric).',eq:'Zn + 2OH⁻ + 2H₂O → [Zn(OH)₄]²⁻ + H₂'});
R({id:'al-oh',r:{al:2,OH:2},strong:['OH'],p:{AlOH4:2,h2:3},dh:-830,when:E=>wet(E)&&cc(E,'OH')>0.3,rate:E=>0.0004*cc(E,'OH')*Math.min(1,E.n('al')*30)*Tf(E),solid:['al'],
  obs:'After a short delay (the oxide layer has to dissolve) the aluminium fizzes vigorously and gets hot: hydrogen is given off.',eq:'2Al + 2OH⁻ + 6H₂O → 2[Al(OH)₄]⁻ + 3H₂'});
/* making chlorine */
R({id:'mno2-hcl',r:{mno2:1,hclconc:4},p:{Mn2:1,Cl:2,cl2:1,water:2},dh:40,solid:['mno2'],when:E=>E.T>=45,rate:E=>0.002*Math.min(1,E.n('mno2')*20)*Tf(E)*Math.min(1,cc(E,'hclconc')/6),
  obs:'Warm concentrated HCl with MnO₂: choking yellow-green chlorine is given off.',eq:'MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O'});
R({id:'mno4-hcl',r:{MnO4:2,hclconc:16},p:{Mn2:2,Cl:10,cl2:5,water:8},dh:-50,rate:E=>2*cc(E,'MnO4')*V(E)*Math.min(1,cc(E,'hclconc')/4)+1e-9,
  obs:'Even cold, the purple colour vanishes and yellow-green chlorine gas bubbles off.',eq:'2MnO₄⁻ + 16HCl → 2Mn²⁺ + 10Cl⁻ + 5Cl₂ + 8H₂O'});
/* ammonia from an ammonium salt and slaked lime (dry, heated) */
R({id:'nh4-lime',r:{nh4cls:2,caoh2p:1},p:{cacl2s:1,nh3:2,steam:2},dh:80,solid:['nh4cls','caoh2p'],when:E=>E.A.Vaq<0.5&&E.T>=80,rate:E=>0.003*Math.min(E.n('nh4cls',{solid:true}),E.n('caoh2p',{solid:true}))*20*Tf(E)/8+1e-9,
  obs:'A pungent gas comes off that turns damp red litmus blue: ammonia.',eq:'2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O'});
/* anhydrous copper(II) sulfate + water: the test for water */
R({id:'cuso4-hyd',r:{cuso4a:1},p:{cuso4p:1},dh:-78,solid:['cuso4a'],when:E=>E.n('water')>1e-5,rate:E=>Math.min(E.n('cuso4a',{solid:true}),E.n('water')/5)*2+1e-9,
  obs:E=>'The white powder turns blue and gets warm: water is present.',eq:'CuSO₄ (white) + 5H₂O → CuSO₄·5H₂O (blue)'});
{const r=RX[RX.length-1],o0=r.obs;r.obs=(E,x)=>{const w=E.it.contents.find(e=>e.c==='water');if(w)w.a=Math.max(0,w.a-5*18*x);return o0(E,x);};}
/* hexacyanoferrates (qualitative analysis) */
R({id:'prussian',r:{Fe3:4,FeCN64:3},p:{prussian:1},rate:E=>200*cc(E,'Fe3')*cc(E,'FeCN64')*V(E)+1e-8,obs:'A deep Prussian blue precipitate: Fe³⁺ is present.',eq:'4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃'});
R({id:'turnbull',r:{Fe2:3,FeCN63:2},p:{turnbull:1},rate:E=>200*cc(E,'Fe2')*cc(E,'FeCN63')*V(E)+1e-8,obs:'A dark blue precipitate (Turnbull’s blue): Fe²⁺ is present.',eq:'3Fe²⁺ + 2[Fe(CN)₆]³⁻ → Fe₃[Fe(CN)₆]₂'});
R({id:'fe2-fecn64',r:{Fe2:2,FeCN64:1},p:{fe2fecn6:1},rate:E=>100*cc(E,'Fe2')*cc(E,'FeCN64')*V(E)+1e-8,obs:'A pale blue-white precipitate that slowly darkens in air: Fe²⁺.'});
R({id:'cu-fecn64',r:{Cu2:2,FeCN64:1},p:{cufecn6:1},rate:E=>100*cc(E,'Cu2')*cc(E,'FeCN64')*V(E)+1e-8,obs:'A red-brown precipitate: Cu²⁺ is present.'});
R({id:'fe3-fecn63',note:'No precipitate, just a brown solution: Fe³⁺ (not Fe²⁺).',when:E=>E.n('Fe3')>1e-6&&E.n('FeCN63')>1e-6});
/* nickel + DMG */
R({id:'ni-dmg',r:{Ni2:1,dmg:2},p:{nidmg:1},when:E=>(E.A.pH??7)>6.5,rate:E=>100*cc(E,'Ni2')*cc(E,'dmg')*V(E)+1e-8,obs:'A strawberry-red precipitate: Ni²⁺ is present.'});
R({id:'ni-dmg-acid',note:'No red precipitate yet: DMG needs slightly alkaline conditions. Add a little ammonia.',when:E=>E.n('Ni2')>1e-6&&E.n('dmg')>1e-6&&(E.A.pH??7)<=6.5});
R({id:'ppt-nioh2',r:{Ni2:1,OH:2},strong:['OH'],p:{nioh2:1},obs:'Pale green precipitate of nickel(II) hydroxide.'});
pp('nioh2','Nickel(II) hydroxide','Ni(OH)₂',92.7,'#9fd59a','pale green precipitate');
R({id:'nioh2-nh3',r:{nioh2:1,NH3:6},p:{NiNH3:1,OH:2},obs:'The green precipitate dissolves in excess ammonia: blue-violet solution ([Ni(NH₃)₆]²⁺).'});
ION.NiNH3={n:'[Ni(NH₃)₆]²⁺',ab:{pos:2},M:160.9,col:'#6d6fd6',tm:8};
/* diazotisation and coupling (below 10 °C) */
R({id:'diazo',r:{phenylamine:1,NO2:1,H:2},p:{diazo:1,water:2},dh:-50,when:E=>wet(E)&&E.T<=10,rate:E=>0.5*Math.min(E.n('phenylamine'),E.n('NO2'))+1e-9,
  obs:'A benzenediazonium salt forms in the cold solution (nothing visible yet). Keep it below 10 °C!',eq:'C₆H₅NH₂ + HNO₂ + H⁺ → C₆H₅N₂⁺ + 2H₂O'});
R({id:'diazo-dec',r:{diazo:1},p:{n2:1,H:1},dh:-70,when:E=>E.T>10,rate:E=>0.05*E.n('diazo')*Tf(E),obs:'The diazonium salt decomposes: bubbles of nitrogen, and phenol forms. It must be kept below 10 °C.'});
R({id:'azo',r:{diazo:1},p:{azodye:1},when:E=>(E.A.pH??7)>8&&has(E.it,'phenol'),rate:E=>50*cc(E,'diazo')*V(E)+1e-9,
  obs:'A bright orange precipitate forms at once: an azo dye (diazonium coupling with phenol in alkaline solution).',eq:'C₆H₅N₂⁺ + C₆H₅O⁻ → C₆H₅N=NC₆H₄OH'});
/* heating solid nitrates and chlorate */
[['kno3s',400,{kno2s:1,o2:0.5},'The potassium nitrate melts, then gives off oxygen (relights a glowing splint). No brown gas: Group 1 nitrate.'],
 ['pbno3s',470,{pbo:1,no2:2,o2:0.5},'The crystals crackle (decrepitate), brown nitrogen dioxide is given off, and yellow lead(II) oxide is left.'],
 ['agno3s',440,{agmirror:1,no2:1,o2:0.5},'Brown NO₂ and oxygen are given off and shiny grey silver is left.'],
 ['feso4s',90,{},'The pale green crystals lose their water and turn white; stronger heating gives red-brown Fe₂O₃ and choking SO₂/SO₃.'],
 ['cocl2s',100,{},'The pink crystals turn blue as they lose water of crystallisation.']]
.forEach(([id,T,p,obs])=>{if(!Object.keys(p).length){R({id:'heatnote-'+id,note:obs,when:E=>has(E.it,id)&&E.A.Vaq<0.5&&E.T>=T});return;}
  R({id:'heat2-'+id,r:{[id]:1},p,solid:[id],when:E=>E.A.Vaq<0.5&&E.T>=T,rate:E=>0.02*E.n(id,{solid:true})*(1+(E.T-T)/120)+1e-9,dh:120,obs});});

/* concentrated H₂SO₄ attacks solid halides directly (no water needed) */
for(const [id,k] of [['conc-cl','Cl'],['conc-br','Br'],['conc-i','I']]){const r=RX.find(x=>x.id===id);if(!r)continue;r.solid=[k];const r0=r.rate;r.rate=E=>r0(E)*Math.max(1,E.n(k,{solid:true})/Math.max(E.n(k),1e-5));}

/* has() inside ext.js and cond.js must also see dissolved molecular twins */
X.hasAny=has;

}catch(e){console.error('Realism extension failed',e);}
})();
