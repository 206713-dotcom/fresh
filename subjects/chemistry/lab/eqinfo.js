/* =====================================================================
   EQUATION NAMES: tap an equation label on the bench and a slim panel
   opens at the top of the bench with the reaction's exact name, its type
   and the full equation.
   ===================================================================== */
(function(){
const M={Mg:'magnesium',Zn:'zinc',Fe:'iron',Ca:'calcium',Sr:'strontium',Ba:'barium',Na:'sodium',K:'potassium',Li:'lithium',Al:'aluminium',Cu:'copper',Ag:'silver',Pb:'lead',Cr:'chromium',Ni:'nickel'};
const ions={Cu2:'copper(II)',Ag:'silver',Zn2:'zinc',Fe2:'iron(II)',Pb2:'lead(II)',Ni2:'nickel(II)',Sn2:'tin(II)'};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ALC={ethanol:'ethanol',methanol:'methanol',propan1ol:'propan-1-ol',propan2ol:'propan-2-ol',butan1ol:'butan-1-ol',butan2ol:'butan-2-ol',mepropan2ol:'2-methylpropan-2-ol',ethanal:'ethanal',propanal:'propanal',glucose:'glucose',propanone:'propanone'};
const nice=k=>ALC[k]||k.replace(/([a-z])(\d)/g,'$1-$2');
const FIX={
 neut:['Neutralisation: acid + alkali → water','Neutralisation'],
 co3h:['Carbonate ion + acid (first step): hydrogencarbonate forms','Acid–base'],
 hco3h:['Hydrogencarbonate + acid → carbon dioxide (effervescence)','Acid–base'],
 lime:['Limewater test for carbon dioxide (calcium carbonate turns it milky)','Test'],
 co2oh:['Carbon dioxide absorbed by an alkali','Acid–base'],
 limeX:['Excess carbon dioxide clears limewater (calcium hydrogencarbonate)','Acid–base'],
 'acid-ag2o':['Silver oxide dissolving in acid','Acid–base'],
 'zn-xs':['Zinc hydroxide dissolving in excess sodium hydroxide (zincate ion): amphoteric','Complex formation'],
 'al-xs':['Aluminium hydroxide dissolving in excess sodium hydroxide (aluminate ion): amphoteric','Complex formation'],
 'cr-xs':['Chromium(III) hydroxide dissolving in excess sodium hydroxide: amphoteric','Complex formation'],
 'cu-nh3':['Ligand exchange: tetraamminecopper(II) forms (deep blue)','Ligand exchange'],
 'zn-nh3':['Zinc hydroxide dissolving in excess ammonia (tetraamminezinc)','Complex formation'],
 'ppt-agcl':['Halide test: silver chloride precipitate (white)','Precipitation'],
 'ppt-agbr':['Halide test: silver bromide precipitate (cream)','Precipitation'],
 'ppt-agi':['Halide test: silver iodide precipitate (yellow)','Precipitation'],
 'ppt-ag2o':['Silver oxide precipitate (brown)','Precipitation'],
 'ag2o-nh3':['Tollens’ reagent forms: diamminesilver(I) ion','Complex formation'],
 'agcl-nh3':['Silver chloride dissolving in ammonia (diamminesilver(I))','Complex formation'],
 'agbr-nh3':['Silver bromide dissolving in concentrated ammonia','Complex formation'],
 'nh4-oh':['Ammonium ion test: ammonia released by an alkali','Acid–base'],
 'cl-br':['Halogen displacement: chlorine displaces bromine','Redox · displacement'],
 'cl-i':['Halogen displacement: chlorine displaces iodine','Redox · displacement'],
 'br-i':['Halogen displacement: bromine displaces iodine','Redox · displacement'],
 'mno4-fe':['Redox titration: manganate(VII) oxidises iron(II) in acid','Redox'],
 'mno4-fe-noacid':['Manganate(VII) and iron(II) without enough acid (brown MnO₂)','Redox'],
 'cr-fe':['Dichromate(VI) oxidises iron(II)','Redox'],
 'i2-thio':['Iodine–thiosulfate titration reaction','Redox'],
 'io3-i':['Iodate(V) oxidises iodide in acid (iodine released)','Redox'],
 'mno4-so2':['Sulfur dioxide decolourises acidified manganate(VII)','Redox'],
 'cr-so2':['Sulfur dioxide turns acidified dichromate(VI) green','Redox'],
 'fe-scn':['Thiocyanate test for iron(III): blood-red complex (equilibrium)','Equilibrium'],
 'h2o2-i':['Hydrogen peroxide oxidises iodide (iodine clock)','Redox'],
 'thio-acid':['Thiosulfate + acid: sulfur precipitate (disappearing cross)','Disproportionation'],
 'h2o2-mno2':['Catalytic decomposition of hydrogen peroxide','Decomposition'],
 'heat-mgno3s':['Thermal decomposition of magnesium nitrate','Thermal decomposition'],
 'heat-bano3s':['Thermal decomposition of barium nitrate','Thermal decomposition'],
 'heat-nano3s':['Thermal decomposition of sodium nitrate','Thermal decomposition'],
 'heat-nahco3':['Thermal decomposition of sodium hydrogencarbonate','Thermal decomposition'],
 'heat-cuso4p':['Dehydration of hydrated copper(II) sulfate (blue → white)','Dehydration'],
 'heat-nh4cls':['Thermal dissociation of ammonium chloride (reversible)','Equilibrium'],
 'heat-iodine':['Sublimation of iodine','Change of state'],
 'burn-mg':['Combustion of magnesium (oxidation)','Combustion'],
 'burn-cu':['Oxidation of copper by heating in air','Oxidation'],
 'burn-s':['Combustion of sulfur','Combustion'],
 'conc-cl':['Concentrated sulfuric acid + sodium chloride: hydrogen chloride fumes','Acid–base'],
 'conc-br':['Hydrogen bromide reduces concentrated sulfuric acid','Redox'],
 'conc-i':['Hydrogen iodide reduces concentrated sulfuric acid (to H₂S)','Redox'],
 p4o10:['Phosphorus(V) oxide reacts with water: phosphoric acid','Hydrolysis'],
 alcl3:['Hydration and hydrolysis of aluminium chloride','Hydrolysis'],
 crack:['Catalytic cracking of decane','Cracking'],
 'pcl5-water':['Phosphorus(V) chloride reacts with water','Hydrolysis'],
 'pcl5-ethanoic':['Phosphorus(V) chloride + ethanoic acid: acyl chloride forms','Substitution']};
function byId(id){if(FIX[id])return FIX[id];let m;
  if((m=/^acid-(\w+)$/.exec(id))){const k=m[1];if(/co3/.test(k))return['Acid + metal carbonate → salt + water + carbon dioxide','Acid–base'];
    if(/oh\d|oh$/.test(k))return['Acid + metal hydroxide → salt + water (neutralisation)','Neutralisation'];
    if(/o\d?$|o3$/.test(k)&&k.length>2)return['Acid + metal oxide → salt + water (neutralisation)','Neutralisation'];
    if(M[cap(k)])return[`Reaction of ${M[cap(k)]} with an acid → salt + hydrogen`,'Redox'];}
  if((m=/^heat-(\w+)$/.exec(id))&&/co3/.test(m[1]))return['Thermal decomposition of a metal carbonate','Thermal decomposition'];
  if((m=/^ppt-(\w+)$/.exec(id))){const k=m[1];if(/so4/.test(k))return[`Precipitation of ${k.replace('so4','').replace(/^ba/,'barium').replace(/^sr/,'strontium').replace(/^ca/,'calcium')} sulfate${/^ba/.test(k)?' (sulfate test)':''}`,'Precipitation'];
    if(/co3/.test(k))return['Precipitation of a metal carbonate','Precipitation'];
    if(/oh/.test(k)){const s=cap(k.replace(/oh\d?.*/,''));return[`Hydroxide test: ${M[s]||s} hydroxide precipitate`,'Precipitation'];}}
  if((m=/^water-(\w+)$/.exec(id)))return[`Reaction of ${M[cap(m[1])]||m[1]} with water → hydroxide + hydrogen`,'Redox'];
  if((m=/^disp-(\w+)-(\w+)$/.exec(id)))return[`Metal displacement: ${M[cap(m[1])]||m[1]} displaces ${ions[m[2]]||m[2]}`,'Redox · displacement'];
  if((m=/^br-(\w+)$/.exec(id)))return[`Bromine water test: addition of bromine to ${nice(m[1])} (orange → colourless)`,'Electrophilic addition'];
  if((m=/^mno4-(\w+)$/.exec(id)))return[`Oxidation of ${nice(m[1])} by manganate(VII) (diol forms)`,'Oxidation'];
  if((m=/^cr-(\w+)$/.exec(id)))return[`Oxidation of ${nice(m[1])} by acidified dichromate(VI)`,'Oxidation'];
  if((m=/^mn-(\w+)$/.exec(id)))return[`Oxidation of ${nice(m[1])} by acidified manganate(VII)`,'Oxidation'];
  if((m=/^tol-(\w+)$/.exec(id)))return[`Tollens’ silver mirror test with ${nice(m[1])}`,'Oxidation · test'];
  if((m=/^feh-(\w+)$/.exec(id)))return[`Fehling’s test with ${nice(m[1])} (brick-red Cu₂O)`,'Oxidation · test'];
  if((m=/^ben-(\w+)$/.exec(id)))return[`Benedict’s test with ${nice(m[1])} (brick-red Cu₂O)`,'Oxidation · test'];
  if((m=/^dnph-(\w+)$/.exec(id)))return[`2,4-DNPH test for a carbonyl group (${nice(m[1])})`,'Condensation · test'];
  if((m=/^iod-(\w+)$/.exec(id)))return[`Triiodomethane (iodoform) test with ${nice(m[1])}`,'Test'];
  if((m=/^na-(\w+)$/.exec(id)))return[`Sodium + ${nice(m[1])} → sodium alkoxide + hydrogen`,'Redox'];
  if((m=/^pcl5-(\w+)$/.exec(id)))return[`PCl₅ test for an –OH group (${nice(m[1])}): steamy HCl`,'Substitution'];
  if(/^est-/.test(id))return['Esterification: carboxylic acid + alcohol ⇌ ester + water','Condensation'];
  if((m=/^hyd-(\w+)$/.exec(id)))return[`Hydrolysis of ${m[1].replace('meprop','-2-methylpropane').replace(/^(\w+?)(butane|propane)/,'$1$2')} (silver nitrate test)`,'Nucleophilic substitution'];
  if((m=/^eli-(\w+)$/.exec(id)))return[`Elimination from ${m[1]} with ethanolic KOH`,'Elimination'];
  return null;}
function byText(eq){const t=eq||'';
  if(/^Cathode/.test(t))return['Electrolysis: reduction at the cathode (half-equation)','Electrolysis'];
  if(/^Anode/.test(t))return['Electrolysis: oxidation at the anode (half-equation)','Electrolysis'];
  if(/^Cell/i.test(t))return['Electrochemical cell reaction','Redox'];
  if(/O₂\(g\)/.test(t.split('→')[0]||'')&&/CO₂/.test(t.split('→')[1]||''))return['Combustion','Combustion'];
  if(/e⁻/.test(t))return['Half-equation','Redox'];
  if(/⇌/.test(t))return['Reversible reaction (dynamic equilibrium)','Equilibrium'];
  if(/H⁺/.test(t)&&/H₂O/.test(t))return['Acid–base reaction','Acid–base'];
  if(/\(s\)\s*$/.test(t.split('→')[1]||''))return['Precipitation','Precipitation'];
  return['Chemical reaction','Reaction'];}
let REV=null;
function nameOf(eq){
  if(!REV){REV=new Map();const E=window.LabEQ||{};for(const k in E)if(!REV.has(E[k]))REV.set(E[k],k);}
  const id=REV.get(eq);return (id&&byId(id))||byText(eq);}

/* the slim panel */
const st=document.createElement('style');st.textContent=`
#lEq .eqlab{cursor:pointer;pointer-events:all}
#lEq .eqlab:hover rect{stroke-width:2;filter:drop-shadow(0 1px 3px rgba(217,165,32,.6))}
#lEq .eqlab.sel rect{fill:#fff3c4;stroke:#b07a00;stroke-width:2}
.eqbar{position:absolute;left:50%;top:46px;z-index:30;transform:translate(-50%,-8px);opacity:0;pointer-events:none;width:min(780px,calc(100% - 20px));display:flex;align-items:center;gap:10px;
  padding:7px 8px 7px 12px;border-radius:12px;background:var(--panel,#fff);border:1px solid rgba(217,165,32,.6);box-shadow:0 10px 28px -10px rgba(0,0,0,.35);transition:opacity .18s,transform .18s}
.eqbar.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
.eqbar .eqk{flex:none;padding:3px 8px;border-radius:999px;background:rgba(217,165,32,.16);color:#8a5a00;font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.eqbar .eqt{min-width:0;flex:1;display:flex;flex-direction:column;gap:1px}
.eqbar b{font-size:13px;line-height:1.3}
.eqbar code{font:600 12px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--muted,#555);overflow-wrap:anywhere}
.eqbar button{flex:none;width:28px;height:28px;border:0;border-radius:8px;background:rgba(127,127,127,.12);color:inherit;font-size:15px;cursor:pointer}
@media (prefers-color-scheme:dark){.eqbar .eqk{color:#ffd77a}}
@media (max-width:640px){.eqbar{top:40px;padding:6px 6px 6px 10px}.eqbar .eqk{display:none}.eqbar b{font-size:12px}.eqbar code{font-size:11px}}`;
document.head.appendChild(st);
function init(){
  const stage=document.querySelector('section.stage'),g=document.getElementById('lEq');if(!stage||!g)return false;
  const bar=document.createElement('div');bar.className='eqbar';bar.setAttribute('role','status');bar.innerHTML='<span class="eqk"></span><span class="eqt"><b></b><code></code></span><button type="button" aria-label="Close">×</button>';
  stage.appendChild(bar);let cur='',tm=0;
  const close=()=>{bar.classList.remove('on');cur='';g.querySelectorAll('.eqlab.sel').forEach(n=>n.classList.remove('sel'));};
  bar.querySelector('button').addEventListener('click',close);
  g.addEventListener('pointerdown',e=>{if(e.target.closest('.eqlab'))e.stopPropagation();});
  g.addEventListener('click',e=>{const l=e.target.closest('.eqlab');if(!l)return;e.stopPropagation();const eq=l.dataset.eq||'';
    if(cur===eq&&bar.classList.contains('on')){close();return;}
    const [name,kind]=nameOf(eq);cur=eq;bar.querySelector('.eqk').textContent=kind;bar.querySelector('b').textContent=name;bar.querySelector('code').textContent=eq;bar.classList.add('on');
    g.querySelectorAll('.eqlab').forEach(n=>n.classList.toggle('sel',n.dataset.eq===eq));
    clearTimeout(tm);tm=setTimeout(close,12000);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  return true;}
if(!init())window.addEventListener('DOMContentLoaded',init);
window.LabEqName=nameOf;
})();
