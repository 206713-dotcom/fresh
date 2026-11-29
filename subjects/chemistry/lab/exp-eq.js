/* =====================================================================
   CHEMICAL EQUATIONS for every reaction rule in the bench engine.
   Shown with the observation ("White precipitate…  ➜  Ag⁺ + Cl⁻ → AgCl")
   and above the container on the bench.
   ===================================================================== */
(function(){
const EQ={
 'neut':'H⁺(aq) + OH⁻(aq) → H₂O(l)',
 'co3h':'CO₃²⁻(aq) + H⁺(aq) → HCO₃⁻(aq)',
 'hco3h':'HCO₃⁻(aq) + H⁺(aq) → H₂O(l) + CO₂(g)',
 'lime':'Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l)',
 'co2oh':'CO₂(g) + 2OH⁻(aq) → CO₃²⁻(aq) + H₂O(l)',
 'limeX':'CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq)',
 'acid-ag2o':'Ag₂O(s) + 2H⁺(aq) → 2Ag⁺(aq) + H₂O(l)',
 'zn-xs':'Zn(OH)₂(s) + 2OH⁻(aq) → [Zn(OH)₄]²⁻(aq)',
 'al-xs':'Al(OH)₃(s) + OH⁻(aq) → [Al(OH)₄]⁻(aq)',
 'cr-xs':'Cr(OH)₃(s) + 3OH⁻(aq) → [Cr(OH)₆]³⁻(aq)',
 'cu-nh3':'Cu(OH)₂(s) + 4NH₃(aq) → [Cu(NH₃)₄]²⁺(aq) + 2OH⁻(aq)',
 'zn-nh3':'Zn(OH)₂(s) + 4NH₃(aq) → [Zn(NH₃)₄]²⁺(aq) + 2OH⁻(aq)',
 'ppt-agcl':'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
 'ppt-agbr':'Ag⁺(aq) + Br⁻(aq) → AgBr(s)',
 'ppt-agi':'Ag⁺(aq) + I⁻(aq) → AgI(s)',
 'ppt-ag2o':'2Ag⁺(aq) + 2OH⁻(aq) → Ag₂O(s) + H₂O(l)',
 'ag2o-nh3':'Ag₂O(s) + 4NH₃(aq) + H₂O(l) → 2[Ag(NH₃)₂]⁺(aq) + 2OH⁻(aq)',
 'agcl-nh3':'AgCl(s) + 2NH₃(aq) → [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq)',
 'agbr-nh3':'AgBr(s) + 2NH₃(aq) → [Ag(NH₃)₂]⁺(aq) + Br⁻(aq)',
 'nh4-oh':'NH₄⁺(aq) + OH⁻(aq) → NH₃(g) + H₂O(l)',
 'cl-br':'Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)',
 'cl-i':'Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)',
 'br-i':'Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)',
 'mno4-fe':'MnO₄⁻(aq) + 8H⁺(aq) + 5Fe²⁺(aq) → Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l)',
 'mno4-fe-noacid':'MnO₄⁻(aq) + 3Fe²⁺(aq) + 2H₂O(l) → MnO₂(s) + 3Fe³⁺(aq) + 4OH⁻(aq)',
 'cr-fe':'Cr₂O₇²⁻(aq) + 14H⁺(aq) + 6Fe²⁺(aq) → 2Cr³⁺(aq) + 6Fe³⁺(aq) + 7H₂O(l)',
 'i2-thio':'I₂(aq) + 2S₂O₃²⁻(aq) → 2I⁻(aq) + S₄O₆²⁻(aq)',
 'io3-i':'IO₃⁻(aq) + 5I⁻(aq) + 6H⁺(aq) → 3I₂(aq) + 3H₂O(l)',
 'mno4-so2':'2MnO₄⁻(aq) + 5SO₂(aq) + 2H₂O(l) → 2Mn²⁺(aq) + 5SO₄²⁻(aq) + 4H⁺(aq)',
 'cr-so2':'Cr₂O₇²⁻(aq) + 3SO₂(aq) + 2H⁺(aq) → 2Cr³⁺(aq) + 3SO₄²⁻(aq) + H₂O(l)',
 'fe-scn':'Fe³⁺(aq) + SCN⁻(aq) ⇌ [Fe(SCN)]²⁺(aq)',
 'h2o2-i':'H₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → I₂(aq) + 2H₂O(l)',
 'thio-acid':'S₂O₃²⁻(aq) + 2H⁺(aq) → S(s) + SO₂(g) + H₂O(l)',
 'h2o2-mno2':'2H₂O₂(aq) → 2H₂O(l) + O₂(g)   (MnO₂ catalyst)',
 'heat-mgno3s':'2Mg(NO₃)₂(s) → 2MgO(s) + 4NO₂(g) + O₂(g)',
 'heat-bano3s':'2Ba(NO₃)₂(s) → 2BaO(s) + 4NO₂(g) + O₂(g)',
 'heat-nano3s':'2NaNO₃(s) → 2NaNO₂(s) + O₂(g)',
 'heat-nahco3':'2NaHCO₃(s) → Na₂CO₃(s) + H₂O(g) + CO₂(g)',
 'heat-cuso4p':'CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)',
 'heat-nh4cls':'NH₄Cl(s) ⇌ NH₃(g) + HCl(g)',
 'heat-iodine':'I₂(s) → I₂(g)',
 'burn-mg':'2Mg(s) + O₂(g) → 2MgO(s)',
 'burn-cu':'2Cu(s) + O₂(g) → 2CuO(s)',
 'burn-s':'S(s) + O₂(g) → SO₂(g)',
 'conc-cl':'NaCl(s) + H₂SO₄(l) → NaHSO₄(s) + HCl(g)',
 'conc-br':'2HBr(g) + H₂SO₄(l) → Br₂(g) + SO₂(g) + 2H₂O(l)',
 'conc-i':'8HI(g) + H₂SO₄(l) → 4I₂(s) + H₂S(g) + 4H₂O(l)',
 'p4o10':'P₄O₁₀(s) + 6H₂O(l) → 4H₃PO₄(aq)',
 'alcl3':'AlCl₃(s) + 6H₂O(l) → [Al(H₂O)₆]³⁺(aq) + 3Cl⁻(aq)',
 'crack':'C₁₀H₂₂(l) → C₈H₁₈(l) + C₂H₄(g)   (hot Al₂O₃ catalyst)'};
/* acids with carbonates, oxides, hydroxides and metals */
const CARB={caco3:['CaCO₃','Ca²⁺'],caco3p:['CaCO₃','Ca²⁺'],caco3p2:['CaCO₃','Ca²⁺'],cuco3:['CuCO₃','Cu²⁺'],znco3:['ZnCO₃','Zn²⁺'],mgco3:['MgCO₃','Mg²⁺'],srco3:['SrCO₃','Sr²⁺'],baco3:['BaCO₃','Ba²⁺'],baco3p:['BaCO₃','Ba²⁺']};
for(const k in CARB){const [f,i]=CARB[k];EQ['acid-'+k]=`${f}(s) + 2H⁺(aq) → ${i}(aq) + H₂O(l) + CO₂(g)`;
  if(k!=='caco3p2'&&k!=='baco3p')EQ['heat-'+k]=`${f}(s) → ${f.replace('CO₃','O')}(s) + CO₂(g)`;}
Object.assign(EQ,{'acid-cuo':'CuO(s) + 2H⁺(aq) → Cu²⁺(aq) + H₂O(l)','acid-mgo':'MgO(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂O(l)','acid-zno':'ZnO(s) + 2H⁺(aq) → Zn²⁺(aq) + H₂O(l)',
 'acid-al2o3':'Al₂O₃(s) + 6H⁺(aq) → 2Al³⁺(aq) + 3H₂O(l)','acid-fe2o3':'Fe₂O₃(s) + 6H⁺(aq) → 2Fe³⁺(aq) + 3H₂O(l)'});
[['cuoh2','Cu',2],['feoh2','Fe',2],['feoh3','Fe',3],['znoh2','Zn',2],['aloh3','Al',3],['croh3','Cr',3],['mgoh2','Mg',2],['caoh2p','Ca',2],['sroh2p','Sr',2],['mnoh2','Mn',2]].forEach(([k,m,z])=>{
  const sup={2:'²⁺',3:'³⁺'}[z],sub={2:'₂',3:'₃'}[z];
  EQ['acid-'+k]=`${m}(OH)${sub}(s) + ${z}H⁺(aq) → ${m}${sup}(aq) + ${z}H₂O(l)`;
  EQ['ppt-'+k]=`${m}${sup}(aq) + ${z}OH⁻(aq) → ${m}(OH)${sub}(s)`;});
[['mg','Mg','Mg²⁺'],['zn','Zn','Zn²⁺'],['fe','Fe','Fe²⁺'],['ca','Ca','Ca²⁺'],['sr','Sr','Sr²⁺'],['ba','Ba','Ba²⁺']].forEach(([k,m,i])=>EQ['acid-'+k]=`${m}(s) + 2H⁺(aq) → ${i}(aq) + H₂(g)`);
EQ['acid-al']='2Al(s) + 6H⁺(aq) → 2Al³⁺(aq) + 3H₂(g)';
[['na','Na'],['k','K'],['li','Li']].forEach(([k,m])=>EQ['water-'+k]=`2${m}(s) + 2H₂O(l) → 2${m}OH(aq) + H₂(g)`);
[['ca','Ca'],['sr','Sr'],['ba','Ba'],['mg','Mg']].forEach(([k,m])=>EQ['water-'+k]=`${m}(s) + 2H₂O(l) → ${m}(OH)₂(aq) + H₂(g)`);
Object.assign(EQ,{'disp-mg-Cu2':'Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)','disp-zn-Cu2':'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)','disp-fe-Cu2':'Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)',
 'disp-al-Cu2':'2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s)','disp-cu-Ag':'Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)','disp-zn-Ag':'Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s)',
 'disp-mg-Ag':'Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s)','disp-mg-Zn2':'Mg(s) + Zn²⁺(aq) → Mg²⁺(aq) + Zn(s)','disp-mg-Fe2':'Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s)','disp-zn-Fe2':'Zn(s) + Fe²⁺(aq) → Zn²⁺(aq) + Fe(s)',
 'ppt-baso4':'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)','ppt-srso4':'Sr²⁺(aq) + SO₄²⁻(aq) → SrSO₄(s)','ppt-caso4':'Ca²⁺(aq) + SO₄²⁻(aq) → CaSO₄(s)',
 'ppt-baco3p':'Ba²⁺(aq) + CO₃²⁻(aq) → BaCO₃(s)','ppt-caco3p2':'Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s)','ppt-cuco3':'Cu²⁺(aq) + CO₃²⁻(aq) → CuCO₃(s)',
 'ppt-znco3':'Zn²⁺(aq) + CO₃²⁻(aq) → ZnCO₃(s)','ppt-mgco3':'Mg²⁺(aq) + CO₃²⁻(aq) → MgCO₃(s)'});
/* organic */
const ALK={hexene:['C₆H₁₂','C₆H₁₂Br₂','C₆H₁₂(OH)₂'],cyclohexene:['C₆H₁₀','C₆H₁₀Br₂','C₆H₁₀(OH)₂'],c2h4:['CH₂=CH₂','CH₂BrCH₂Br','CH₂(OH)CH₂(OH)'],alkeneg:['CₙH₂ₙ','CₙH₂ₙBr₂','CₙH₂ₙ(OH)₂']};
for(const k in ALK){const [a,b,d]=ALK[k],st=k==='c2h4'||k==='alkeneg'?'g':'l';EQ['br-'+k]=`${a}(${st}) + Br₂(aq) → ${b}`;EQ['mno4-'+k]=`${a} + [O] + H₂O → ${d}`;}
const OX={ethanol:'CH₃CH₂OH + [O] → CH₃CHO + H₂O',propan1ol:'CH₃CH₂CH₂OH + [O] → CH₃CH₂CHO + H₂O',butan1ol:'CH₃(CH₂)₃OH + [O] → CH₃(CH₂)₂CHO + H₂O',
  propan2ol:'CH₃CH(OH)CH₃ + [O] → CH₃COCH₃ + H₂O',ethanal:'CH₃CHO + [O] → CH₃COOH',propanal:'CH₃CH₂CHO + [O] → CH₃CH₂COOH'};
for(const k in OX){EQ['cr-'+k]=OX[k]+'   (Cr₂O₇²⁻ → Cr³⁺)';EQ['mn-'+k]=OX[k]+'   (MnO₄⁻ → Mn²⁺)';}
const ALD={ethanal:['CH₃CHO','CH₃COO⁻'],propanal:['CH₃CH₂CHO','CH₃CH₂COO⁻'],glucose:['RCHO (glucose)','RCOO⁻']};
for(const k in ALD){const [a,c]=ALD[k];EQ['tol-'+k]=`${a} + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → ${c} + 2Ag(s) + 4NH₃ + 2H₂O`;
  EQ['feh-'+k]=EQ['ben-'+k]=`${a} + 2Cu²⁺ + 5OH⁻ → ${c} + Cu₂O(s) + 3H₂O`;}
EQ['dnph-ethanal']='CH₃CHO + 2,4-DNPH → orange 2,4-dinitrophenylhydrazone(s) + H₂O';
EQ['dnph-propanal']='CH₃CH₂CHO + 2,4-DNPH → orange 2,4-dinitrophenylhydrazone(s) + H₂O';
EQ['dnph-propanone']='CH₃COCH₃ + 2,4-DNPH → orange 2,4-dinitrophenylhydrazone(s) + H₂O';
EQ['iod-ethanal']='CH₃CHO + 3I₂ + 4OH⁻ → CHI₃(s) + HCOO⁻ + 3I⁻ + 3H₂O';
EQ['iod-propanone']='CH₃COCH₃ + 3I₂ + 4OH⁻ → CHI₃(s) + CH₃COO⁻ + 3I⁻ + 3H₂O';
EQ['iod-ethanol']='CH₃CH₂OH → CH₃CHO (oxidised by I₂), then CH₃CHO + 3I₂ + 4OH⁻ → CHI₃(s) + HCOO⁻ + 3I⁻ + 3H₂O';
EQ['iod-propan2ol']='CH₃CH(OH)CH₃ → CH₃COCH₃ (oxidised by I₂), then → CHI₃(s) + CH₃COO⁻';
const ROH={ethanol:['CH₃CH₂OH','CH₃CH₂'],methanol:['CH₃OH','CH₃'],propan1ol:['CH₃CH₂CH₂OH','CH₃CH₂CH₂'],propan2ol:['(CH₃)₂CHOH','(CH₃)₂CH'],butan1ol:['CH₃(CH₂)₃OH','CH₃(CH₂)₃'],mepropan2ol:['(CH₃)₃COH','(CH₃)₃C']};
for(const k in ROH){const [a,r]=ROH[k];EQ['na-'+k]=`2${a} + 2Na → 2${r}O⁻Na⁺ + H₂(g)`;EQ['pcl5-'+k]=`${a} + PCl₅ → ${r}Cl + POCl₃ + HCl(g)`;}
EQ['pcl5-ethanoic']='CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl(g)';
EQ['pcl5-water']='PCl₅ + H₂O → POCl₃ + 2HCl(g)';
EQ['est-ethanoic-ethanol']=EQ['est-ethanoicM-ethanol']='CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O';
EQ['est-ethanoic-methanol']='CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O';
EQ['est-ethanoic-propan1ol']='CH₃COOH + CH₃CH₂CH₂OH ⇌ CH₃COOCH₂CH₂CH₃ + H₂O';
const RX={iodobutane:['CH₃(CH₂)₃I','I⁻','KI'],bromobutane:['CH₃(CH₂)₃Br','Br⁻','KBr'],chlorobutane:['CH₃(CH₂)₃Cl','Cl⁻','KCl'],bromomeprop:['(CH₃)₃CBr','Br⁻','KBr']};
for(const k in RX){const [a,x,kx]=RX[k],alc=k==='bromomeprop'?'(CH₃)₃COH':'CH₃(CH₂)₃OH',ene=k==='bromomeprop'?'(CH₃)₂C=CH₂':'CH₃CH₂CH=CH₂';
  EQ['hyd-'+k]=`${a} + H₂O → ${alc} + H⁺ + ${x}   (then Ag⁺ + ${x} → Ag${x.replace('⁻','')}(s))`;EQ['eli-'+k]=`${a} + KOH (ethanol) → ${ene} + ${kx} + H₂O`;}
window.LabEQ=EQ;
/* electrolysis half-equations, matched from the observation text */
window.LabXE={half(c,a){const C=c||'',A=a||'';
  const hc=/lead/i.test(C)?'Pb²⁺ + 2e⁻ → Pb(l)':/silver/i.test(C)?'Ag⁺ + e⁻ → Ag(s)':/copper/i.test(C)?'Cu²⁺(aq) + 2e⁻ → Cu(s)':/hydrogen/i.test(C)?'2H⁺(aq) + 2e⁻ → H₂(g)':'';
  const ha=/bromine vapour/i.test(A)?'2Br⁻ → Br₂(g) + 2e⁻':/copper anode/i.test(A)?'Cu(s) → Cu²⁺(aq) + 2e⁻':/chlorine/i.test(A)?'2Cl⁻(aq) → Cl₂(g) + 2e⁻':/bromine/i.test(A)?'2Br⁻(aq) → Br₂(aq) + 2e⁻':/iodine/i.test(A)?'2I⁻(aq) → I₂(aq) + 2e⁻':/oxygen/i.test(A)?'4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻':'';
  return [hc&&'Cathode (−): '+hc,ha&&'Anode (+): '+ha];}};
})();
